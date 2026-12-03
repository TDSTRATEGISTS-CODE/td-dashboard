// Inventory page from the warehouse stock snapshot. Made-up data only.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildInventory } = require('../inventory');

const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const sales = (asin, perDay, from, to) => { const out = []; for (let d = from; d <= to; d = addDays(d, 1)) out.push({ date: d, asin, units: perDay }); return out; };
const cat = (date, asin, quantity, extra = {}) => ({ date, asin, short_title: 'Item ' + asin.slice(-1), title: null, fulfillment: 'FBA', quantity, out_of_stock_since: null, ...extra });
const today = '2026-12-02', asOf = '2026-12-01';

const one = { markets: [{ key: 'uk', stockLabel: 'UK' }] };
const ukFacts = { uk: {
  catalog: [cat('2026-12-02', 'A00000000A', 300), cat('2026-12-02', 'A00000000B', 10), cat('2026-12-02', 'A00000000C', 0, { out_of_stock_since: '2026-11-20' }),
    cat('2026-12-02', 'A00000000D', 0), cat('2026-12-02', 'A00000000E', 50), cat('2026-12-02', 'A00000000P', null)],
  asinDaily: [...sales('A00000000A', 2, '2026-10-01', '2026-11-30'), ...sales('A00000000B', 1, '2026-10-01', '2026-11-30'),
    ...sales('A00000000C', 1, '2026-10-01', '2026-11-19'), ...sales('A00000000E', 2, '2026-11-01', '2026-11-30')],
} };

test('inventory: cover from 30 days of sales; OOS sellers and low cover flagged; dormant and parent listings left out', () => {
  const { inventory: I } = buildInventory({ cfg: one, facts: ukFacts, existing: {}, asOf, today });
  assert.deepEqual(I.stock.map((s) => [s.name, s.units, s.days]), [['Item C', '0 units', 'OOS'], ['Item B', '10 units', '~10 days'], ['Item E', '50 units', '~25 days'], ['Item A', '300 units', '~150 days']]);
  assert.deepEqual(I.restock.map((r) => [r.level, r.title]), [['red', 'Item C — stock-up now'], ['red', 'Item B — stock-up this week'], ['amber', 'Item E — stock-up soon']]);
  assert.equal(I.restock[0].sub, 'A00000000C · out of stock since 20 Nov · sold 50 in the 90 days before');
  assert.deepEqual(I.kpis.map((k) => [k.lbl, k.val]), [['In Stock', '3'], ['Units on Hand', '360'], ['Stock-up Watch', '3'], ['Out of Stock', '1']]);
  assert.equal(I.kpis[0].s, 'stock as of 2 Dec');
  assert.ok(!JSON.stringify(I).match(/reorder|order this week|order soon/i));
});

test('inventory: a baked Buy Box tile is kept; nothing to stock-up shows a green line', () => {
  const f = { uk: { catalog: [cat('2026-12-02', 'A00000000A', 300)], asinDaily: sales('A00000000A', 2, '2026-10-01', '2026-11-30') } };
  const bb = { bar: 'green', lbl: 'Buy Box (Oct)', val: '95%' };
  const { inventory: I } = buildInventory({ cfg: one, facts: f, existing: { sections: { inventory: { kpis: [{ lbl: 'In Stock' }, bb] } } }, asOf, today });
  assert.deepEqual(I.kpis[3], bb);
  assert.deepEqual(I.restock.map((r) => r.level), ['green']);
});

test('inventory: a missing or stale stock snapshot keeps the baked page', () => {
  assert.equal(buildInventory({ cfg: one, facts: { uk: { catalog: [], asinDaily: [] } }, existing: {}, asOf, today }).inventory, null);
  const old = { uk: { catalog: [cat('2026-11-25', 'A00000000A', 5)], asinDaily: [] } };
  assert.match(buildInventory({ cfg: one, facts: old, existing: {}, asOf, today }).note, /kept baked: stock snapshot from 2026-11-25/);
});

test('inventory: a pooled stock is counted once, its markets\' sales add up; per-market pages per pool', () => {
  const cfg = { markets: [{ key: 'de', code: 'DE' }, { key: 'fr', code: 'FR' }, { key: 'us', code: 'US' }], stockPools: [['de', 'fr'], ['us']] };
  const facts = {
    de: { catalog: [cat('2026-12-02', 'A00000000A', 60, { fulfillment: 'FBM' })], asinDaily: sales('A00000000A', 1, '2026-11-01', '2026-11-30') },
    fr: { catalog: [cat('2026-12-02', 'A00000000A', 60, { fulfillment: 'FBM' })], asinDaily: sales('A00000000A', 1, '2026-11-01', '2026-11-30') },
    us: { catalog: [cat('2026-12-01', 'A00000000Z', 5)], asinDaily: sales('A00000000Z', 1, '2026-11-01', '2026-11-30') },
  };
  const { inventory: I } = buildInventory({ cfg, facts, existing: {}, asOf, today });
  assert.deepEqual(I.stock.map((s) => [s.name, s.units, s.days, s.note]), [['Item Z', '5 units', '~5 days', 'A00000000Z · US · sold 30 in 30 days'], ['Item A', '60 units', '~30 days', 'A00000000A · DE FR · sold 60 in 30 days']]);
  assert.equal(I.restock[0].title, 'Item Z — US — stock-up this week');
  assert.equal(I.kpisByMarket.fr, I.kpisByMarket.de);
  assert.deepEqual(I.restockByMarket.de.map((r) => r.level), ['green']); // 30 days of cover: not under 30
  assert.equal(I.kpisByMarket.us[1].val, '5');
  assert.equal(I.kpis[0].s, 'stock as of 1 Dec'); // the older of the pools' snapshots
});

test('inventory: per-client stock-up days; an OOS product that sold before it ran out stays, a dormant one is listed as dropped', () => {
  const r = buildInventory({ cfg: { ...one, stockUpDays: [30, 60] }, facts: ukFacts, existing: {}, asOf, today });
  assert.deepEqual(r.inventory.restock.map((x) => x.level), ['red', 'red', 'red']); // C OOS; B ~10 and E ~25 days now under 30; A ~150 days fine
  assert.deepEqual(r.dropped, ['A00000000D']);
});

test('inventory: products delisted in every market of their pool (SKU List) or superseded are left off the page', () => {
  const cfg = { markets: [{ key: 'de', code: 'DE' }, { key: 'fr', code: 'FR' }], stockPools: [['de', 'fr']], superseded: ['A00000000S'] };
  const c = (asin, q) => cat('2026-12-02', asin, q);
  const facts = { de: { catalog: [c('A00000000A', 50), c('A00000000L', 29), c('A00000000H', 10), c('A00000000S', 0)], asinDaily: sales('A00000000S', 1, '2026-11-01', '2026-11-30') },
    fr: { catalog: [c('A00000000A', 50), c('A00000000L', 29), c('A00000000H', 10)], asinDaily: [] } };
  const skuStatus = { A00000000L: { de: 'De-Listed', fr: "Don't List" }, A00000000H: { de: 'De-Listed', fr: 'Active' } };
  const r = buildInventory({ cfg, facts, existing: {}, asOf, today, skuStatus });
  assert.deepEqual(r.delisted.sort(), ['A00000000L', 'A00000000S']);
  assert.deepEqual(r.inventory.stock.map((x) => x.name).sort(), ['Item A', 'Item H']); // still Active in FR: kept
  assert.equal(r.inventory.kpis[1].val, '60');
});

test('isGoneStatus: De-Listed / Don\'t List count as gone; Inactive is an issue, not gone; Active, OOS and blank are live', () => {
  const { isGoneStatus, isInactiveStatus } = require('../inventory');
  assert.deepEqual(['De-Listed', 'Don’t List', 'INACTIVE', 'Active', 'OOS', '', 'To List'].map(isGoneStatus), [true, true, false, false, false, false, false]);
  assert.deepEqual(['Inactive', ' INACTIVE ', 'De-Listed', 'Active'].map(isInactiveStatus), [true, true, false, false]);
});

test('inventory: an Inactive listing keeps its stock measured and is flagged first on the page', () => {
  const cfg = { markets: [{ key: 'uk', code: 'UK' }, { key: 'irl', code: 'IRL' }, { key: 'usa', code: 'USA' }], stockPools: [['uk', 'irl'], ['usa']] };
  const c = (asin, q) => cat('2026-12-02', asin, q);
  const facts = { uk: { catalog: [c('A00000000A', 300), c('A00000000I', 40)], asinDaily: [...sales('A00000000A', 2, '2026-10-01', '2026-11-30'), ...sales('A00000000I', 1, '2026-10-01', '2026-11-30')] },
    irl: { catalog: [c('A00000000A', 300), c('A00000000I', 40)], asinDaily: [] }, usa: { catalog: [c('A00000000U', 20)], asinDaily: sales('A00000000U', 1, '2026-11-01', '2026-11-30') } };
  const skuStatus = { A00000000I: { uk: 'Inactive', irl: 'Inactive', usa: "Don't List" }, A00000000A: { uk: 'Active', irl: 'Active' } };
  const r = buildInventory({ cfg, facts, existing: {}, asOf, today, skuStatus });
  assert.deepEqual(r.inventory.restock[0], { level: 'red', title: 'Item I — UK IRL — listing inactive', sub: 'A00000000I · Inactive on the SKU List (UK/IRL), usually a compliance hold · 40 units in stock' });
  assert.equal(r.inventory.kpis[1].val, '360'); // still counted in Units on Hand
  assert.match(r.inventory.stock.find((x) => x.name === 'Item I').note, /listing inactive in UK\/IRL$/);
  assert.equal(r.inventory.restockByMarket.uk[0].title, 'Item I — listing inactive');
  assert.equal(r.inventory.restockByMarket.usa[0].title, 'Item U — stock-up soon'); // the US pool has no flag
});

test('inventory: a recent seller missing from the stock snapshot counts as out of stock (MerchantSpring leaves some out)', () => {
  const f = { uk: {
    catalog: [cat('2026-12-02', 'A00000000A', 300)],
    asinDaily: [...sales('A00000000A', 2, '2026-10-01', '2026-11-30'), { date: '2026-11-08', asin: 'A00000000M', units: 1 }, { date: '2026-06-01', asin: 'A00000000O', units: 3 }],
    names: { A00000000M: 'Item M' },
  } };
  const { inventory: I } = buildInventory({ cfg: one, facts: f, existing: {}, asOf, today });
  assert.deepEqual(I.restock.map((r) => [r.level, r.title]), [['red', 'Item M — stock-up now']]);
  assert.equal(I.restock[0].sub, 'A00000000M · out of stock (not in the stock list) · last sold 8 Nov · sold 1 in the 90 days before');
  assert.deepEqual(I.kpis.map((k) => [k.lbl, k.val]), [['In Stock', '1'], ['Units on Hand', '300'], ['Stock-up Watch', '1'], ['Out of Stock', '1']]);
  const gone = buildInventory({ cfg: one, facts: f, existing: {}, asOf, today, skuStatus: { A00000000M: { uk: 'De-Listed' } } });
  assert.deepEqual(gone.delisted, ['A00000000M']);
});

test('inventory: SKU List statuses come from the catalog (listing_status), incl. stock-less rows for products MerchantSpring left out', () => {
  const f = { uk: {
    catalog: [cat('2026-12-02', 'A00000000A', 300, { listing_status: 'Active' }), cat('2026-12-02', 'A00000000G', 20, { listing_status: 'De-Listed' }),
      cat('2026-12-02', 'A00000000I', 15, { listing_status: 'Inactive' }), cat('2026-12-02', 'A00000000M', null, { listing_status: 'De-Listed' }),
      cat('2026-12-02', 'A00000000N', null, { listing_status: 'Active' })],
    asinDaily: [...sales('A00000000A', 2, '2026-10-01', '2026-11-30'), { date: '2026-11-08', asin: 'A00000000M', units: 1 }, { date: '2026-11-09', asin: 'A00000000N', units: 2 }],
    names: { A00000000N: 'Item N' },
  } };
  const r = buildInventory({ cfg: one, facts: f, existing: {}, asOf, today });
  assert.deepEqual(r.delisted.sort(), ['A00000000G', 'A00000000M']);
  assert.deepEqual(r.inventory.restock.map((x) => x.title), ['Item I — listing inactive', 'Item N — stock-up now']);
  // a proxy status only fills markets the catalog has no status for
  const r2 = buildInventory({ cfg: one, facts: f, existing: {}, asOf, today, skuStatus: { A00000000A: { uk: 'De-Listed' }, A00000000N: { uk: 'De-Listed' } } });
  assert.ok(!r2.delisted.includes('A00000000A'));
});
