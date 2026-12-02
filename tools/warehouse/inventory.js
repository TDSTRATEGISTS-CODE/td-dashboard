// Inventory page from the TDS Data Warehouse: stock on hand from the latest product_catalog_daily snapshot (loaded every
// morning by the Commerce Load from MerchantSpring's product list) and days of cover from the last 30 days of units sold
// (total_sales_daily). Builds sections.inventory {kpis, stock, restock} and, for multi-market clients, the *ByMarket
// versions. Pure: unit-tested with made-up data.
//
// Stock pools: markets that sell from one stock (AMACX: one EU FBM pool for DE/FR/ES/IT; NKV: UK and Ireland share the UK
// FBA stock) are one pool: stock = the pool's quantity once (not added up per market), sales = all the pool's markets.
// Wording follows CLAUDE.md "Inventory wording": stock-up, never order/reorder.
'use strict';

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dShort = (iso) => +iso.slice(8, 10) + ' ' + MON[+iso.slice(5, 7) - 1];
const num = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v));
const int = (n) => Math.round(n).toLocaleString('en-GB');

const RED_DAYS = 14, AMBER_DAYS = 30; // cover under 14 days: stock-up this week; under 30: stock-up soon
const RELEVANT_DAYS = 180; // an out-of-stock product counts only if it sold in this many days (else dormant/delisted)
const MAX_STOCK_ROWS = 12;

// facts: { [marketKey]: { catalog: [{date, asin, short_title, title, fulfillment, quantity, out_of_stock_since}], asinDaily } }
// asOf: the build's data date. today: the run date (a catalog older than 3 days is stale: the baked page is kept).
function poolSummary(pool, cfg, facts, asOf, today) {
  const ms = pool.map((k) => cfg.markets.find((m) => m.key === k)).filter(Boolean);
  const cats = ms.map((m) => (facts[m.key] && facts[m.key].catalog) || []);
  if (cats.some((c) => !c.length)) return { stale: 'no stock snapshot for ' + ms.map((m) => m.stockLabel || m.code || m.key).join('/') };
  const date = cats.map((c) => c.reduce((x, r) => (r.date > x ? r.date : x), '')).sort()[0];
  if (date < addDays(today, -3)) return { stale: 'stock snapshot from ' + date };
  const label = ms.map((m) => m.stockLabel || m.code || '').join(' ').trim();
  const items = new Map();
  for (const c of cats) for (const r of c) {
    if (r.quantity === null || r.quantity === undefined) continue; // parent listings carry no stock
    const it = items.get(r.asin) || { asin: r.asin, name: r.short_title || r.title || r.asin, qty: 0, ful: new Set(), oosSince: null, u30: 0, u90: 0, u180: 0 };
    it.qty = Math.max(it.qty, num(r.quantity)); // pooled: the same stock seen from each market, counted once
    String(r.fulfillment || '').split(',').filter(Boolean).forEach((f) => it.ful.add(f));
    if (r.out_of_stock_since && (!it.oosSince || r.out_of_stock_since < it.oosSince)) it.oosSince = String(r.out_of_stock_since).slice(0, 10);
    items.set(r.asin, it);
  }
  // Sales up to the last day the product sales hold (they lag the account totals by a day).
  for (const m of ms) {
    const ad = (facts[m.key] && facts[m.key].asinDaily) || [];
    const to = ad.reduce((x, r) => (r.date > x ? r.date : x), '') || asOf;
    for (const r of ad) {
      const it = items.get(r.asin); if (!it) continue;
      const u = num(r.units);
      if (r.date > addDays(to, -30)) it.u30 += u;
      if (r.date > addDays(to, -90)) it.u90 += u;
      if (r.date > addDays(to, -RELEVANT_DAYS)) it.u180 += u;
    }
  }
  const list = [...items.values()].filter((it) => it.qty > 0 || it.u180 > 0).map((it) => {
    const cover = it.u30 > 0 ? it.qty / (it.u30 / 30) : null;
    const level = it.qty === 0 ? 'oos' : cover !== null && cover < RED_DAYS ? 'red' : cover !== null && cover < AMBER_DAYS ? 'amber' : 'green';
    return { ...it, ful: [...it.ful].sort(), cover, level, pool: label };
  });
  return { date, label, list };
}

const RANK = { oos: 0, red: 1, amber: 2, green: 3 };
const order = (a, b) => RANK[a.level] - RANK[b.level] || (a.level === 'green' ? b.u30 - a.u30 : (a.cover ?? -1) - (b.cover ?? -1)) || a.name.localeCompare(b.name);
const coverText = (c) => (c === null ? '—' : '~' + int(c) + ' days');

function pageFor(list, date, { tag, buyBox }) {
  const sorted = list.slice().sort(order);
  const where = (it) => (tag ? ' — ' + it.pool : '');
  const inStock = list.filter((x) => x.qty > 0), oos = list.filter((x) => x.level === 'oos');
  const watch = list.filter((x) => x.level !== 'green');
  const ful = [...new Set(list.flatMap((x) => x.ful))].sort();
  const lowest = inStock.filter((x) => x.cover !== null).sort((a, b) => a.cover - b.cover)[0];
  const asOf = 'stock as of ' + dShort(date);
  const kpis = [
    { bar: oos.length ? 'amber' : 'green', lbl: 'In Stock', val: String(inStock.length), dCls: oos.length ? 'df' : 'du', d: 'products · ' + oos.length + ' OOS', s: asOf },
    { bar: '#404935', lbl: 'Units on Hand', val: int(inStock.reduce((t, x) => t + x.qty, 0)), dCls: 'df', d: (ful.join(' + ') || 'stock') + ' total', s: 'across ' + inStock.length + ' products' },
    { bar: watch.some((x) => x.level !== 'amber') ? 'red' : watch.length ? 'amber' : 'green', lbl: 'Stock-up Watch', val: String(watch.length),
      dCls: watch.length ? 'df' : 'du', ...(watch.length ? { dColor: watch.some((x) => x.level !== 'amber') ? 'red' : 'amber' } : {}),
      d: watch.length ? 'OOS or under ' + AMBER_DAYS + ' days cover' : 'none flagged', s: lowest ? 'lowest cover ' + coverText(lowest.cover) + ' (' + lowest.name + ')' : '—' },
    buyBox || { bar: oos.length ? 'red' : 'green', lbl: 'Out of Stock', val: String(oos.length), dCls: oos.length ? 'dd' : 'du', d: 'selling products', s: 'sold in the last 6 months' },
  ];
  const stock = sorted.slice(0, MAX_STOCK_ROWS).map((it) => {
    const dot = it.level === 'oos' || it.level === 'red' ? 'dr' : it.level === 'amber' ? 'da' : 'dg';
    const note = it.asin + ' · ' + it.pool + ' · ' + (it.level === 'oos' ? 'out of stock' + (it.oosSince ? ' since ' + dShort(it.oosSince) : '') : 'sold ' + it.u30 + ' in 30 days');
    const row = { dot, name: it.name, note, units: int(it.qty) + ' units', days: it.level === 'oos' ? 'OOS' : coverText(it.cover) };
    if (it.level === 'oos') Object.assign(row, { unitsColor: 'red', daysColor: 'red' });
    else if (it.level !== 'green') row.unitsColor = it.level;
    return row;
  });
  const restock = sorted.filter((it) => it.level !== 'green').map((it) => {
    if (it.level === 'oos') return { level: 'red', title: it.name + where(it) + ' — stock-up now', sub: it.asin + ' · out of stock' + (it.oosSince ? ' since ' + dShort(it.oosSince) : '') + ' · sold ' + it.u90 + ' in the last 90 days' };
    const when = it.level === 'red' ? 'stock-up this week' : 'stock-up soon';
    return { level: it.level, title: it.name + where(it) + ' — ' + when, sub: it.asin + ' · ' + coverText(it.cover) + ' cover · ' + int(it.qty) + ' units · selling ' + it.u30 + '/30 days' };
  });
  if (!restock.length) restock.push({ level: 'green', title: 'No stock-up needed', sub: 'every selling product has ' + AMBER_DAYS + '+ days of cover · ' + asOf });
  return { kpis, stock, restock };
}

// Returns { inventory, note } — inventory null (baked page kept) when any pool's stock snapshot is missing or stale.
function buildInventory({ cfg, facts, existing, asOf, today }) {
  const pools = cfg.stockPools || cfg.markets.map((m) => [m.key]);
  const sums = pools.map((p) => poolSummary(p, cfg, facts, asOf, today));
  const stale = sums.find((s) => s.stale);
  if (stale) return { inventory: null, note: 'kept baked: ' + stale.stale };
  const exInv = (existing && existing.sections && existing.sections.inventory) || {};
  const buyBox = (exInv.kpis || []).find((k) => /^Buy Box/i.test(k.lbl || '')) || null;
  const date = sums.map((s) => s.date).sort()[0];
  const multi = cfg.markets.length > 1;
  const inv = pageFor(sums.flatMap((s) => s.list), date, { tag: multi, buyBox });
  if (multi) {
    for (const k of ['kpisByMarket', 'stockByMarket', 'restockByMarket']) inv[k] = {};
    pools.forEach((p, i) => {
      const pg = pageFor(sums[i].list, sums[i].date, { tag: false, buyBox });
      for (const m of p) { inv.kpisByMarket[m] = pg.kpis; inv.stockByMarket[m] = pg.stock; inv.restockByMarket[m] = pg.restock; }
    });
  }
  const n = sums.reduce((t, s) => t + s.list.length, 0);
  return { inventory: inv, note: n + ' products, stock as of ' + date + ' · ' + inv.restock.filter((r) => r.level !== 'green').length + ' to stock-up' };
}

module.exports = { buildInventory, RED_DAYS, AMBER_DAYS };
