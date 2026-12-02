// Multi-market generator (NKV shape: UK + Ireland sales-only + USA). Made-up data only.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildMultiOverlay, buckets } = require('../multi');

const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
function makeDays(from, to, perDay) { const out = []; for (let d = from; d <= to; d = addDays(d, 1)) out.push({ date: d, ...perDay(d) }); return out; }

const cfg = {
  symbol: '£', periods: ['mtd', 'may', '3m', '6m', '12m'], ytd: true,
  markets: [
    { key: 'uk', code: 'UK', flag: 'gb', profileId: 'a', fx: 1 },
    { key: 'irl', code: 'IRL', flag: 'ie', profileId: 'MS-1', fx: 0.5 },
    { key: 'usa', code: 'USA', flag: 'us', profileId: 'b', fx: 0.8 },
  ],
};
// UK £100/day (3 orders, 4 units, 10 sessions), Ads API from 1 Sep: £20 spend / £50 sales a day.
// IRL €10/day, no ads. USA $50/day from 1 Jun, Ads API from 1 Sep: $10 spend / $0 sales. Data to 20 Nov 2026 (IRL to 21 Nov).
const uk = { days: makeDays('2025-08-01', '2026-11-20', () => ({ sales: 100, orders: 3, units: 4, sessions: 10, ms_ad_spend: 20, ms_ad_sales: 50 })),
  ads: makeDays('2026-09-01', '2026-11-20', () => ({ ad_type: 'SP', spend: 20, sales: 50, impressions: 100, clicks: 4 })), adsStart: '2026-09-01',
  campaigns: makeDays('2026-09-01', '2026-11-20', () => ({ ad_type: 'SP', campaign_id: 1, name: 'Brand Defense', status: 'ENABLED', spend: 20, sales: 50, clicks: 4 })) };
const irl = { days: makeDays('2025-10-01', '2026-11-21', () => ({ sales: 10, orders: 1, units: 1, sessions: null })), ads: [], adsStart: null, campaigns: [] };
const usa = { days: makeDays('2025-10-01', '2026-11-20', (d) => (d >= '2026-06-01' ? { sales: 50, orders: 2, units: 2, sessions: null, ms_ad_spend: 10, ms_ad_sales: 0 } : { sales: 0, orders: 0, units: 0, sessions: null })),
  ads: makeDays('2026-09-01', '2026-11-20', () => ({ ad_type: 'SP', spend: 10, sales: 0, impressions: 50, clicks: 1 })), adsStart: '2026-09-01',
  campaigns: makeDays('2026-09-01', '2026-11-20', () => ({ ad_type: 'SP', campaign_id: 1, name: 'Hair Growth', status: 'ENABLED', spend: 10, sales: 0, clicks: 1 })) };
const existing = { dateRanges: { may: {
  tacosS: 'Target <20%',
  mktRows: [['UK', 'gb', '—', '£0', 'bb', 'x', '£0', 'ba', '0%'], ['IRL', 'ie', '—', '£0', 'bb', 'Early stage · no ads', '£0', 'bb', '—'], ['USA', 'us', '—', '£0', 'bb', 'x', '£0', 'ba', '0%'], ['NLD', 'nl', '€0', '€0', 'bb', 'Early launch', '€0', 'bb', '—'], ['Total', null, '—', '£0', 'bb', 'All', '£0', 'ba', '0%']],
  marketKpis: { irl: { tacosS: 'No ads yet' }, uk: { adBudget: '£1,000', imprS: 'vs 127k Sep' } },
} }, sections: { products: { tableByPeriod: { may: [{ name: 'United Kingdom', flag: 'gb' }, { name: 'Ireland', flag: 'ie' }, { name: 'United States', flag: 'us' }] }, prevMonth: { groups: { all: [] } } }, charts: { months: ['Sep', 'Oct'], revTarget: [300, 620] } } };

const o = buildMultiOverlay({ cfg, existing, facts: { uk, irl, usa } });

test('multi: data date is the last day every market holds; markets converted and summed', () => {
  assert.equal(o.asOf, '2026-11-20');
  const m = o.dateRanges.may; // October 2026: UK 3,100 + IRL 31×10×0.5 = 155 + USA 31×50×0.8 = 1,240
  assert.equal(m.label, 'October 2026');
  assert.deepEqual([m.rev, m.marketKpis.uk.rev, m.marketKpis.irl.rev, m.marketKpis.usa.rev], ['£4,495', '£3,100', '£155', '£1,240']);
  assert.deepEqual([m.spend, m.marketKpis.usa.spend], ['£868', '£248']); // UK 620 + USA 31×10×0.8
  assert.equal(m.marketKpis.uk.tacos, '20.0%');
});

test('multi: a market with no ad spend shows no TACoS/ROAS and keeps the baked wording', () => {
  const k = o.dateRanges.may.marketKpis.irl;
  assert.deepEqual([k.tacos, k.roas, k.tacosS, k.spendS], ['—', '—', 'No ads yet', 'No ad spend']);
  const rows = o.dateRanges.may.mktRows;
  assert.deepEqual(rows.map((r) => [r[0], r[3], r[6], r[8]]), [['UK', '£620', '£3,100', '20.0%'], ['IRL', '£0', '£155', '—'], ['USA', '£248', '£1,240', '20.0%'], ['NLD', '€0', '€0', '—'], ['Total', '£868', '£4,495', '19.3%']]);
});

test('multi: Year to Date window, Month to Date falls back to Last Month for monthly-only cards', () => {
  assert.equal(o.dateRanges['6m'].label, 'Year to Date · Jan–Oct 2026');
  assert.equal(o.dateRanges['6m'].revD, 'year-to-date total');
  assert.equal(o.dateRanges.mtd.sectionFallback, 'may');
  assert.equal(o.dateRanges.mtd.marketKpis.uk.rev, '£2,000');
});

test('multi: YoY only where a prior-year base exists and is not too thin (UK; not IRL at £155, not USA at £0)', () => {
  const y = o.dateRanges.may.yoy; // Oct 2025: UK 3,100 + IRL 155 + USA 0 → Oct 2026 4,495
  assert.equal(y.revS, 'vs £3,255 Oct 2025');
  assert.equal(y.revD, '▲ 38.1% YoY');
  assert.deepEqual(Object.keys(y.marketKpis).sort(), ['uk']);
  assert.equal(y.adSalesD, undefined); // Oct 2025 MerchantSpring vs Oct 2026 Ads API: not compared
  assert.equal(y.marketKpis.uk.revD, '▲ 0.0% YoY');
});

test('multi: charts per period and market (daily / weekly / monthly), products table, prevMonth, campaigns', () => {
  const C = o.sections.chartsByPeriod;
  assert.equal(C.may.grain, 'day'); assert.equal(C.may.rev.uk.length, 31); assert.equal(C.may.rev.all[0], 100 + 5 + 40);
  assert.equal(C['3m'].grain, 'week'); assert.equal(C['12m'].grain, 'month'); assert.equal(C['12m'].months.length, 12);
  assert.equal(C.may.adTacos.uk[0], 20);
  const t = o.sections.products.tableByPeriod.may;
  assert.deepEqual(t.map((r) => [r.name, r.revenue, r.orders, r.aov]), [['United Kingdom', '£3,100', '93', '£33.33'], ['Ireland', '£155', '31', '£5.00'], ['United States', '£1,240', '62', '£20.00']]);
  assert.equal(t[0].cvr, '40.0%'); assert.equal(t[1].cvr, '—');
  assert.equal(o.sections.products.prevMonth.table[0].revenue, '£3,000'); // September
  assert.deepEqual(o.sections.products.prevMonth.groups, { all: [] }); // the rebake's brand groups are kept
  const camp = o.sections.advertising.campaignsByPeriod.may;
  assert.deepEqual(camp.map((c) => [c.name, c.spend]), [['UK · Brand Defense', '£620'], ['USA · Hair Growth', '£248']]);
  assert.equal(o.sections.advertising.campaignsByPeriod['3m'], undefined); // Aug–Oct starts before the Ads API history
});

test('buckets: 7-day weeks with a short remainder joined to the last week; months cut at the window end', () => {
  assert.deepEqual(buckets('2026-08-01', '2026-08-31', 'week').map((b) => b.from + '..' + b.to), ['2026-08-01..2026-08-07', '2026-08-08..2026-08-14', '2026-08-15..2026-08-21', '2026-08-22..2026-08-31']);
  assert.deepEqual(buckets('2026-01-01', '2026-02-10', 'month').map((b) => b.to), ['2026-01-31', '2026-02-10']);
});

test('multi: market cards keep baked extras, recompute orders/CVR/impressions/CPC/CTR and budget use; no stale MoM text', () => {
  const k = o.dateRanges.may.marketKpis.uk; // Oct: 93 orders, 124 units, 310 sessions, 3,100 impressions, 124 clicks, £620 spend
  assert.deepEqual([k.orders, k.ordersS, k.cvr, k.impr, k.cpc, k.ctr, k.adBudget, k.util, k.imprS], ['93', '124 units', '40.0%', '3k', '£5.00', '4.00%', '£1,000', '62%', '']);
});

test('multi: ad-type pie per market for windows inside the Ads API history', () => {
  const cm = o.sections.advertising.campaignMixByPeriod;
  assert.deepEqual(Object.keys(cm).sort(), ['may', 'mtd']);
  assert.deepEqual(Object.keys(cm.may).sort(), ['all', 'uk', 'usa']);
  assert.equal(cm.may.uk.slices[0].name, 'Sponsored Products');
});

test('multi: revenue target spread over the chart buckets where every month has a baked target', () => {
  const C = o.sections.chartsByPeriod;
  assert.equal(C.may.revTarget.length, 31); assert.equal(C.may.revTarget[0], 20); // £620 / 31 days
  assert.equal(C.mtd.revTarget, undefined); // November has no baked target
  assert.equal(C['3m'].revTarget, undefined); // August has no baked target
});

test('multi: ROAS basis revenue (AMACX) and a market forced to MerchantSpring ad figures', () => {
  const cfg2 = { ...cfg, roasBasis: 'revenue', markets: cfg.markets.map((m) => (m.key === 'usa' ? { ...m, adsSource: 'ms' } : m)) };
  const o2 = buildMultiOverlay({ cfg: cfg2, existing, facts: { uk, irl, usa } });
  assert.equal(o2.dateRanges.may.marketKpis.uk.roas, '5.00×'); // £3,100 revenue ÷ £620 spend
  assert.equal(o2.dateRanges.may.marketKpis.usa.spend, '£248'); // MerchantSpring $10/day × 31 × 0.78 (same as the Ads API here)
  assert.deepEqual(Object.keys(o2.sections.advertising.campaignMixByPeriod.may).sort(), ['all', 'uk']); // usa no longer counted as Ads API
});

test('multi: adsFrom moves a market to Ads API figures only from that day', () => {
  const cfg3 = { ...cfg, markets: cfg.markets.map((m) => (m.key === 'uk' ? { ...m, adsFrom: '2026-10-15' } : m)) };
  const o3 = buildMultiOverlay({ cfg: cfg3, existing, facts: { uk, irl, usa } });
  // Oct: 14 days MerchantSpring (£20/day spend, £50 sales) + 17 days Ads API (same £20 spend) -> spend unchanged, ads start moves
  assert.equal(o3.dateRanges.may.marketKpis.uk.spend, '£620');
  assert.equal(o3.adsStart, '2026-10-15');
});

test('multi: Sponsored Display rows count in spend and show as their own pie slice', () => {
  const sd = makeDays('2026-10-01', '2026-10-31', () => ({ ad_type: 'SD', spend: 1, sales: 0, impressions: 10, clicks: 0 }));
  const o4 = buildMultiOverlay({ cfg, existing, facts: { uk: { ...uk, ads: [...uk.ads, ...sd] }, irl, usa } });
  assert.equal(o4.dateRanges.may.marketKpis.uk.spend, '£651'); // £620 SP + £31 SD
  assert.deepEqual(o4.sections.advertising.campaignMixByPeriod.may.uk.slices.map((s) => s.name), ['Sponsored Products', 'Sponsored Display']);
});
