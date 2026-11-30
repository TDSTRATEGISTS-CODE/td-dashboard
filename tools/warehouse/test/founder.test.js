// Founder dashboard build (Harvaza shape: UK headline in £, US beside it in $, never summed). Made-up data only.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildFounderOverlay } = require('../founder');

const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
function makeDays(from, to, perDay) { const out = []; for (let d = from; d <= to; d = addDays(d, 1)) out.push({ date: d, ...perDay(d) }); return out; }
const cfg = { symbol: '£', periods: ['mtd', 'may', '3m', '6m'], ytd: true, founder: true, markets: [
  { key: 'uk', code: 'UK', flag: 'gb', label: 'Amazon UK' }, { key: 'us', code: 'US', flag: 'us', label: 'Amazon US', symbol: '$' }] };
const uk = { days: makeDays('2026-01-01', '2026-11-28', () => ({ sales: 50, orders: 2, units: 2, sessions: 20, ms_ad_spend: 10, ms_ad_sales: 30 })),
  ads: makeDays('2026-09-01', '2026-11-28', () => ({ ad_type: 'SP', spend: 10, sales: 30, impressions: 100, clicks: 5 })), adsStart: '2026-09-01' };
const us = { days: makeDays('2026-01-01', '2026-11-27', () => ({ sales: 12, orders: 1, units: 1, sessions: 25 })), ads: [], adsStart: null };
const existing = { dateRanges: { may: { mktRows: [['UK', 'gb', '£0', '£0', 'br', 'x', '£0', 'ba', '0%'], ['US', 'us', '$0', '$0', 'bg', '—', '$0', 'bg', '—'], ['Total', '', '£0', '£0', 'br', 'x', '£0', 'ba', '0%']] },
  '3m': { sec: { pnl: { keep: true }, products: { note: 'kept' } } } } };
const o = buildFounderOverlay({ cfg, existing, facts: { uk, us } });

test('founder: headline is UK only in £; US is beside it in $ and never summed', () => {
  assert.equal(o.asOf, '2026-11-27');
  const m = o.dateRanges.may; // October: UK 31 × £50; US 31 × $12
  assert.deepEqual([m.rev, m.spend, m.aov, m.aovS, m.revS], ['£1,550', '£310', '£25.00', 'UK · 62 orders', 'Amazon UK actual']);
  assert.deepEqual(m.mktRows.map((r) => [r[0], r[3], r[6], r[8]]), [['UK', '£310', '£1,550', '20.0%'], ['US', '$0', '$372', '—'], ['Total', '£310', '£1,550', '20.0%']]);
});

test('founder: overview, products and ad tiles per period', () => {
  const s = o.dateRanges.may.sec;
  assert.deepEqual(s.overviewActuals.kpis.map((k) => k.val), ['£1,550', '$372', '93', '93']);
  assert.equal(s.overviewActuals.kpis[2].d, 'UK 62 · US 31');
  assert.equal(s.overviewActuals.kpis[0].d, '▲ vs £1,500 Sep'); // Sep has 30 days
  assert.deepEqual(s.overviewActuals.cvr.map((c) => c.valText), ['10.0%', '4.0%']);
  assert.deepEqual(s.products.table.map((r) => [r.name, r.revenue, r.aov]), [['Amazon UK', '£1,550', '£25.00'], ['Amazon US', '$372', '$12.00']]);
  assert.deepEqual(s.advertising.metrics.map((x) => x.val), ['£310', '£930', '33.3%', '20.0%', '3.00×', '£2.00']);
});

test('founder: Year to Date window, Month to Date falls back to Last Month, baked extras kept', () => {
  assert.equal(o.dateRanges['6m'].label, 'Year to Date · Jan–Oct 2026');
  assert.equal(o.dateRanges.mtd.sectionFallback, 'may');
  assert.equal(o.dateRanges['3m'].sec.products.note, 'kept');
});
