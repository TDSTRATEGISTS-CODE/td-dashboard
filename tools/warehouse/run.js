#!/usr/bin/env node
/* Warehouse generator (Notion: "Digital Dashboard Live Data — Data Warehouse — Project Plan").
   Rebuilds the number fields of clients/<client>/data.js (dateRanges.may / 3m / 12m / mtd) from the TDS Data Warehouse
   and writes them as one block between WAREHOUSE-START/END markers at the end of the file. The hand-baked file above
   the block is not changed: commentary, P&L, products, stock and the weekly Notion overview cards stay as they are.
   Remove the block to fall back to the hand-baked numbers.

   Usage:  node tools/warehouse/run.js <client> [--dry-run]
     --dry-run  read the warehouse and print hand-baked vs warehouse figures per period; write nothing.
   Without --dry-run it writes data.js and bumps APP_VER in index.html (CLAUDE.md rule). */
'use strict';
const fs = require('fs'), path = require('path');
const { buildOverlay } = require('./build');
const { buildMultiOverlay } = require('./multi');
const { buildFounderOverlay } = require('./founder');
const { fetchFacts } = require('./fetch');
const { buildInventory, isGoneStatus, isInactiveStatus } = require('./inventory');
const CLIENTS = require('./clients');

const ROOT = path.join(__dirname, '..', '..');
const START = '/* WAREHOUSE-START', END = '/* WAREHOUSE-END */';

// data.js assigns window.DASHBOARD_DATA, so a stand-in window is set while it loads and removed straight after:
// Google's auth library treats any global `window` as a browser and then fails ("fetchImpl is not a function").
function loadData(file) {
  global.window = {};
  try {
    delete require.cache[require.resolve(file)];
    require(file);
    return global.window.DASHBOARD_DATA;
  } finally {
    delete global.window;
  }
}
function stripBlock(text) {
  const a = text.indexOf('\n' + START), b = text.indexOf(END);
  return a >= 0 && b > a ? text.slice(0, a) + text.slice(b + END.length + 1) : text;
}
function blockFor(overlay) {
  const meta = { asOf: overlay.asOf, productsTo: overlay.productsTo || null, adsApiFrom: overlay.adsStart, builtAt: new Date().toISOString(), source: 'TDS Data Warehouse (BigQuery amazon_ads)' };
  return '\n' + START + ' — numbers from the TDS Data Warehouse, data to ' + overlay.asOf + '; see tools/warehouse/run.js */\n' +
    '(function () { var D = window.DASHBOARD_DATA; if (!D || !D.dateRanges) return;\n' +
    '  var O = ' + JSON.stringify(overlay.dateRanges) + ';\n' +
    // A hand rebake's dateRanges[k].sec can carry its own keys (e.g. pnl, *ByMarket) that this build
    // never supplies; O[k].sec only ever has advertising/overview. A plain Object.assign of O[k] onto
    // dateRanges[k] would replace .sec wholesale and silently delete those hand-baked keys, so .sec is
    // merged one level deeper instead of replaced.
    '  Object.keys(O).forEach(function (k) {\n' +
    '    var cur = D.dateRanges[k] || {}, incomingSec = O[k].sec, oldSec = cur.sec;\n' +
    '    D.dateRanges[k] = Object.assign(cur, O[k]);\n' +
    '    if (incomingSec) D.dateRanges[k].sec = Object.assign({}, oldSec || {}, incomingSec);\n' +
    '  });\n' +
    '  var S = ' + JSON.stringify(overlay.sections || {}) + '; D.sections = D.sections || {};\n' +
    '  Object.keys(S).forEach(function (sec) { var T = D.sections[sec] = D.sections[sec] || {};\n' +
    '    Object.keys(S[sec]).forEach(function (k) { T[k] = /ByPeriod$/.test(k) ? Object.assign(T[k] || {}, S[sec][k]) : S[sec][k]; }); });\n' +
    '  D.warehouse = ' + JSON.stringify(meta) + '; })();\n' + END + '\n';
}
const n = (s) => (typeof s === 'string' ? Number(s.replace(/[^0-9.\-]/g, '')) : NaN);
function compare(oldD, overlay) {
  const lines = [];
  for (const [k, v] of Object.entries(overlay.dateRanges)) {
    const o = (oldD.dateRanges || {})[k];
    lines.push(`\n${k} · ${v.label} (data to ${v.dataTo})`);
    const row = (tag, oo, vv) => { for (const f of ['rev', 'spend', 'adSales', 'tacos', 'roas', 'aov']) {
      const a = oo ? oo[f] : undefined, b = vv[f];
      const diff = a !== undefined && n(a) ? ((n(b) - n(a)) / n(a)) * 100 : null;
      lines.push(`  ${tag}${f.padEnd(8)} hand-baked ${String(a ?? '—').padEnd(10)} warehouse ${String(b).padEnd(10)} ${diff === null ? '' : (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%'}${diff !== null && Math.abs(diff) > 1 ? '  ⚠ over 1%' : ''}`);
    } };
    row(v.marketKpis ? 'all ' : '', o, v);
    if (v.marketKpis) for (const [m, mk] of Object.entries(v.marketKpis)) row(m.padEnd(4), o && o.marketKpis && o.marketKpis[m], mk);
    if (v.yoy) lines.push(`  yoy      ${v.yoy.revD} (${v.yoy.revS}) · markets: ${Object.keys(v.yoy.marketKpis || {}).join(', ') || 'none'}`);
  }
  if (overlay.sections && overlay.sections.products && overlay.sections.products.groupsByPeriod) { // sanity check: product rows should add up to the headline revenue (products lag a day)
    const P = overlay.sections.products, A = overlay.sections.advertising;
    lines.push(`\nProducts (data to ${overlay.productsTo || '—'}) and campaigns per period:`);
    for (const k of Object.keys(P.groupsByPeriod)) {
      const g = P.groupsByPeriod[k].all, sumP = g.reduce((t, r) => t + n(r.sales), 0);
      const head = n(overlay.dateRanges[k] && overlay.dateRanges[k].rev);
      lines.push(`  ${k.padEnd(4)} ${g.length} products, product sales ${Math.round(sumP)} vs headline ${Math.round(head)}` +
        `${head ? ' (' + (((sumP - head) / head) * 100).toFixed(1) + '%)' : ''} · campaigns ${A.campaignsByPeriod[k] ? A.campaignsByPeriod[k].length : 'kept baked (before Ads API history)'}`);
    }
  }
  return lines.join('\n');
}

// Per-market listing statuses from the client's SKU List tab, via its sheet proxy (public read-only Apps Script web app,
// the same one the weekly Overview routine reads). Optional: on any error the page is built without them.
const rank = (v) => (isGoneStatus(v) ? 0 : isInactiveStatus(v) ? 1 : 2);
async function readSkuStatus(cfg) {
  if (!cfg.skuListUrl) return { map: null, note: 'none configured' };
  try {
    const res = await fetch(cfg.skuListUrl, { redirect: 'follow', signal: AbortSignal.timeout(60000) });
    const j = await res.json();
    if (!Array.isArray(j.skuList) || !j.skuList.length) return { map: null, note: 'no rows (' + (j.error || 'empty') + '); built without statuses' };
    const map = {};
    // Several rows per ASIN (an old SKU kept as a hidden De-Listed row next to its replacement; FBA and FBM SKUs): per
    // market the strongest status wins: live (Active, OOS, ...) over Inactive over gone, so an old row never hides the product.
    for (const r of j.skuList) {
      if (!/^[A-Z0-9]{10}$/.test(r.asin || '')) continue;
      const cur = map[r.asin] || (map[r.asin] = {});
      for (const m of cfg.markets) { const v = r[m.key]; if (cur[m.key] === undefined || rank(v) > rank(cur[m.key])) cur[m.key] = v; }
    }
    return { map, note: Object.keys(map).length + ' ASINs with statuses' };
  } catch (e) { return { map: null, note: 'not read (' + e.message + '); built without statuses' }; }
}

async function main() {
  const dry = process.argv.includes('--dry-run');
  const arg = process.argv[2];
  // --live: every client marked live in clients.js (the daily schedule); otherwise one named client.
  const list = arg === '--live' ? Object.keys(CLIENTS).filter((c) => CLIENTS[c].live) : [arg];
  for (const client of list) await buildClient(client, dry);
}

async function buildClient(client, dry) {
  const cfg = CLIENTS[client];
  if (!cfg) throw new Error(`Unknown client "${client}". Known: ${Object.keys(CLIENTS).join(', ')}`);
  const file = path.join(ROOT, 'clients', client, 'data.js');
  const text = fs.readFileSync(file, 'utf8');
  const tmp = path.join(require('os').tmpdir(), `wh-${client}-base.js`);
  fs.writeFileSync(tmp, stripBlock(text));
  const base = loadData(tmp);

  const { BigQuery } = require('@google-cloud/bigquery');
  const today = new Date().toISOString().slice(0, 10);
  const from = new Date(Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 15, 1)).toISOString().slice(0, 10);
  const bq = new BigQuery({ projectId: 'tds-amazon-ads' });
  let overlay, factsAll = null, factsOne = null;
  if (cfg.markets.length > 1) { // multi-market (NKV): one read per market, converted and combined in multi.js
    const facts = factsAll = {};
    for (const m of cfg.markets) facts[m.key] = await fetchFacts({ ...cfg, markets: [m] }, from, today, bq);
    overlay = cfg.founder ? buildFounderOverlay({ cfg, existing: base, facts }) : buildMultiOverlay({ cfg, existing: base, facts });
    for (const m of cfg.markets) console.log(`${client} ${m.key}: ${facts[m.key].days.length} days (${facts[m.key].days[0]?.date}..${facts[m.key].days.slice(-1)[0]?.date}), Ads API from ${facts[m.key].adsStart || 'n/a'}, fx ${m.fx || 1}`);
    console.log(`${client}: built to ${overlay.asOf} (last day every market holds)`);
  } else {
    const facts = factsOne = await fetchFacts(cfg, from, today, bq);
    overlay = buildOverlay({ cfg, existing: base, ...facts });
    console.log(`${client}: ${facts.days.length} days (${facts.days[0]?.date}..${overlay.asOf}), Ads API from ${facts.adsStart || 'n/a'}`);
  }
  // Inventory page (inventory.js): built and printed for every client; written only where clients.js sets inventory:true.
  const skuStatus = await readSkuStatus(cfg);
  const inv = buildInventory({ cfg, facts: cfg.markets.length > 1 ? factsAll : { [cfg.markets[0].key]: factsOne }, existing: base, asOf: overlay.asOf, today, skuStatus: skuStatus.map });
  console.log(`${client} SKU List: ${skuStatus.note}`);
  console.log(`${client} inventory: ${inv.note}${cfg.inventory ? '' : ' (not written: inventory is off for this client)'}`);
  if (inv.inventory) for (const r of inv.inventory.restock) console.log(`  ${r.level.padEnd(5)} ${r.title} · ${r.sub}`);
  if (inv.inventory && dry) { // full product list (asin | pool | level | stock | units 30d | cover | OOS since | name) and dormant ASINs left out
    for (const l of inv.items) console.log('  item ' + l);
    console.log('  dormant (zero stock, no sales in the 90 days before): ' + (inv.dropped.join(', ') || 'none'));
    console.log('  left out as delisted / superseded: ' + (inv.delisted.join(', ') || 'none'));
  }
  if (inv.inventory && cfg.inventory) (overlay.sections = overlay.sections || {}).inventory = inv.inventory;
  console.log(compare(base, overlay));
  if (dry) { console.log('\n--dry-run: nothing written'); return; }

  fs.writeFileSync(file, stripBlock(text).replace(/\s*$/, '\n') + blockFor(overlay));
  const idx = path.join(ROOT, 'index.html');
  const ver = new Date().toISOString().slice(0, 16).replace('T', '.').replace(':', '');
  fs.writeFileSync(idx, fs.readFileSync(idx, 'utf8').replace(/var APP_VER = '[^']*';/, `var APP_VER = '${ver}';`));
  console.log(`\nWrote clients/${client}/data.js (data to ${overlay.asOf}); APP_VER ${ver}`);
}

if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { stripBlock, blockFor, compare, loadData };
