// Multi-market clients (NKV: UK + Ireland + USA). Pure, unit-tested with made-up data.
// Each market's daily facts are converted to the dashboard currency at the client's fixed rates (cfg.markets[].fx, the
// same static rates the hand-baked file uses), then:
//   - dateRanges[p] headline = all markets summed (same fields as a single-market build);
//   - dateRanges[p].marketKpis[market] = the same fields for one market; mktRows per market + Total;
//   - dateRanges.may.yoy = Last Month vs the same month a year earlier (All Markets + each market with a prior-year base);
//   - sections.chartsByPeriod[p] = the market trend charts (daily / weekly / monthly, per market);
//   - sections.products.tableByPeriod[p] = Performance by Market rows; prevMonth.table for the ▲/▼ arrows;
//   - sections.advertising.campaignsByPeriod[p] for windows the Ads API covers in every advertised market.
// Product KPI cards and brand groups stay with the monthly rebake (brand-level; Month to Date shows Last Month's).
'use strict';
const { mergeDays, sum, windows, periodFields, fmt, campaignMix, helpers: H } = require('./build');
const { marketRow, campaignRows } = require('./sections');

const MONEY = { days: ['sales', 'ms_ad_spend', 'ms_ad_sales'], ads: ['spend', 'sales'], campaigns: ['spend', 'sales'] };
const scale = (rows, fields, fx) => rows.map((r) => { const o = { ...r }; for (const f of fields) if (o[f] !== null && o[f] !== undefined) o[f] = Number(o[f]) * fx; return o; });
function convert(f, fx) {
  return { ...f, days: scale(f.days || [], MONEY.days, fx), ads: scale(f.ads || [], MONEY.ads, fx), campaigns: scale(f.campaigns || [], MONEY.campaigns, fx) };
}

// Sum merged day rows across markets. Sessions: sum of the markets that report traffic that day (null if none).
function combine(lists) {
  const by = new Map();
  for (const rows of lists) for (const r of rows) {
    const c = by.get(r.date) || { date: r.date, rev: 0, orders: 0, units: 0, adSpend: 0, adSales: 0, impressions: 0, clicks: 0, sessions: null, types: null, apiAds: false };
    c.rev += r.rev; c.orders += r.orders; c.units += r.units; c.adSpend += r.adSpend; c.adSales += r.adSales;
    c.impressions += r.impressions || 0; c.clicks += r.clicks || 0;
    if (r.sessions !== null && r.sessions !== undefined) c.sessions = (c.sessions || 0) + r.sessions;
    if (r.types) { c.types = c.types || {}; for (const [k, v] of Object.entries(r.types)) { const t = c.types[k] || (c.types[k] = { spend: 0, sales: 0 }); t.spend += v.spend; t.sales += v.sales; } }
    c.apiAds = c.apiAds || r.apiAds;
    by.set(r.date, c);
  }
  return [...by.values()].sort((a, b) => a.date.localeCompare(b.date));
}

const compact = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(Math.round(n)));
const MK_FIELDS = ['rev', 'adSales', 'spend', 'tacos', 'roas', 'tacosAd', 'roasAd', 'aov'];
function pickKpis(o) {
  const out = {};
  for (const f of MK_FIELDS) for (const sfx of ['', 'D', 'C', 'S']) if (o[f + sfx] !== undefined) out[f + sfx] = o[f + sfx];
  return out;
}
// A market with no ad spend in the window: no TACoS/ROAS, and keep the hand-baked wording ("No ads yet").
function noAds(k, ex) {
  const e = ex || {};
  Object.assign(k, { tacos: '—', tacosAd: '—', roas: '—', roasAd: '—', tacosC: 'df', tacosAdC: 'df', roasC: 'df', roasAdC: 'df',
    tacosD: '', tacosAdD: '', roasD: '', roasAdD: '', spendD: '', spendC: 'df', adSalesD: '', adSalesC: 'df',
    tacosS: e.tacosS || 'No ad spend', spendS: 'No ad spend', adSalesS: 'No ad spend' });
  return k;
}

// Buckets for a trend chart: days, 7-day weeks (remainder under 4 days joins the last week) or calendar months.
function buckets(from, to, grain) {
  const out = [];
  if (grain === 'day') for (let d = from; d <= to; d = H.addDays(d, 1)) out.push({ from: d, to: d });
  else if (grain === 'week') {
    const starts = []; for (let d = from; d <= to; d = H.addDays(d, 7)) starts.push(d);
    if (starts.length > 1 && H.addDays(starts[starts.length - 1], 3) > to) starts.pop();
    starts.forEach((d, i) => out.push({ from: d, to: i === starts.length - 1 ? to : H.addDays(starts[i + 1], -1) }));
  } else for (let m = H.monthOf(from); m <= H.monthOf(to); m = H.addMonths(m, 1)) out.push({ from: m + '-01', to: H.lastDay(m) < to ? H.lastDay(m) : to, m });
  return out;
}
function marketCharts(key, win, rowsBy) {
  const grain = key === 'mtd' || key === 'may' ? 'day' : key === '3m' ? 'week' : 'month';
  const bs = buckets(win.from, win.to, grain);
  const every = grain === 'day' ? 5 : 2, last = bs.length - 1;
  const lbl = (b, i) => (grain === 'month' ? H.mShort(b.m) : i === 0 || i === last || (i % every === 0 && last - i >= every) ? +b.from.slice(8) + ' ' + H.MON[+b.from.slice(5, 7) - 1] : '');
  const C = { months: bs.map(lbl), grain, subtitle: (grain === 'day' ? 'Daily' : grain === 'week' ? 'Weekly' : 'Monthly') + ' · ' + win.short, rev: {}, adSpend: {}, adSales: {}, adTacos: {} };
  for (const [m, rows] of Object.entries(rowsBy)) {
    const s = bs.map((b) => sum(rows, b.from, b.to));
    C.rev[m] = s.map((x) => Math.round(x.rev)); C.adSpend[m] = s.map((x) => Math.round(x.adSpend));
    C.adSales[m] = s.map((x) => Math.round(x.adSales)); C.adTacos[m] = s.map((x) => (x.rev > 0 ? Math.round((x.adSpend / x.rev) * 1000) / 10 : 0));
  }
  return C;
}

// Monthly revenue targets baked by the rebake (sections.charts.months/revTarget, short month names) spread over the
// chart's buckets (per day for daily charts, per week for weekly ones). None if any month in the window has no target.
function targetSeries(key, win, charts) {
  if (!charts || !Array.isArray(charts.revTarget) || !Array.isArray(charts.months)) return null;
  const T = Object.fromEntries(charts.months.map((mn, i) => [mn, Number(charts.revTarget[i])]));
  const grain = key === 'mtd' || key === 'may' ? 'day' : key === '3m' ? 'week' : 'month';
  const days = (ym) => +H.lastDay(ym).slice(8);
  const out = [];
  for (const b of buckets(win.from, win.to, grain)) {
    let t = 0;
    for (let d = b.from; d <= b.to; d = H.addDays(d, 1)) {
      const ym = H.monthOf(d), v = T[H.mShort(ym)];
      if (!Number.isFinite(v)) return null;
      t += v / days(ym);
    }
    out.push(Math.round(t));
  }
  return out;
}

// Last Month vs the same calendar month a year earlier (only for scopes with a prior-year base).
function yoyFields(rows, win, F, adsStart, cfg, minBase) {
  const y = (iso) => String(+iso.slice(0, 4) - 1) + iso.slice(4);
  const pm = H.monthOf(y(win.from)), pw = { from: pm + '-01', to: H.lastDay(pm) };
  if (!rows.length || rows[0].date > pw.from) return null; // no full prior-year month in the warehouse
  const s = sum(rows, win.from, win.to), p = sum(rows, pw.from, pw.to);
  const sameSource = !adsStart || pw.from >= adsStart || win.to < adsStart;
  if (!(p.rev > (minBase || 0))) return null; // README: skip a prior-year base that is missing or too thin to trust
  const lab = H.mShort(pm) + ' ' + pm.slice(0, 4);
  const pctD = (a, b) => (b > 0 ? (a >= b ? '▲ ' : '▼ ') + Math.abs(((a - b) / b) * 100).toFixed(1) + '% YoY' : '');
  const o = {
    revD: pctD(s.rev, p.rev), revC: s.rev >= p.rev ? 'du' : 'dd', revS: 'vs ' + F.money(p.rev) + ' ' + lab,
  };
  if (p.adSpend > 0) {
    const t = s.rev > 0 ? s.adSpend / s.rev : NaN, pt = p.adSpend / p.rev;
    const rb = (x) => (cfg && cfg.roasBasis === 'revenue' ? x.rev : x.adSales) / x.adSpend;
    const r = s.adSpend > 0 ? rb(s) : NaN, pr = rb(p);
    Object.assign(o, {
      spendD: pctD(s.adSpend, p.adSpend), spendC: s.adSpend > p.adSpend ? 'dd' : 'du', spendS: 'vs ' + F.money(p.adSpend) + ' ' + lab,
    });
    // Ad sales a year ago come from MerchantSpring, this year's from the Ads API (different attribution): only compare
    // when both years use the same source (CLAUDE.md: leave unreconciled YoY fields out; the page shows "YoY data pending").
    if (sameSource) Object.assign(o, { adSalesD: pctD(s.adSales, p.adSales), adSalesC: s.adSales >= p.adSales ? 'du' : 'dd', adSalesS: 'vs ' + F.money(p.adSales) + ' ' + lab });
    if (Number.isFinite(t)) { const d = (t - pt) * 100; Object.assign(o, { tacosD: (d >= 0 ? '▲ ' : '▼ ') + Math.abs(d).toFixed(1) + 'pp vs ' + lab, tacosC: d > 0 ? 'dd' : 'du' }); o.tacosAdD = o.tacosD; o.tacosAdC = o.tacosC; }
    if (Number.isFinite(r)) { const d = r - pr; Object.assign(o, { roasD: (d >= 0 ? '▲ ' : '▼ ') + Math.abs(d).toFixed(2) + '× vs ' + lab, roasC: d >= 0 ? 'du' : 'dd' }); o.roasAdD = o.roasD; o.roasAdC = o.roasC; }
  }
  return o;
}

// facts: { [marketKey]: { days, ads, adsStart, campaigns } } in each market's own currency.
function buildMultiOverlay({ cfg, existing, facts }) {
  const F = fmt(cfg.symbol);
  const ex = existing || {}, exDR = ex.dateRanges || {}, exS = ex.sections || {};
  const conv = {}, rowsBy = {};
  // adsSource 'ms' on a market: use MerchantSpring's ad columns for every day (its Ads API pull is incomplete).
  // adsFrom on a market: Ads API figures only from that day (earlier rows were incomplete and are past Amazon's retention).
  const mStart = (m) => {
    if (m.adsSource === 'ms') return null;
    const s = facts[m.key] && facts[m.key].adsStart;
    return s && m.adsFrom && m.adsFrom > s ? m.adsFrom : s;
  };
  for (const m of cfg.markets) {
    const f = facts[m.key];
    if (!f || !f.days || !f.days.length) throw new Error(`No account_sales_daily rows for ${m.key}`);
    conv[m.key] = convert(f, m.fx || 1);
    rowsBy[m.key] = mergeDays(conv[m.key].days, conv[m.key].ads, mStart(m));
  }
  // Data date = the last day every market holds, so the markets add up to the same days.
  const asOf = cfg.markets.map((m) => rowsBy[m.key][rowsBy[m.key].length - 1].date).sort()[0];
  for (const k of Object.keys(rowsBy)) rowsBy[k] = rowsBy[k].filter((r) => r.date <= asOf);
  const all = combine(Object.values(rowsBy));
  const adMarkets = cfg.markets.filter((m) => mStart(m));
  const adsStart = adMarkets.length ? adMarkets.map((m) => mStart(m)).sort().slice(-1)[0] : null; // covered in every advertised market
  const { W, P } = windows(asOf, cfg);

  const out = { asOf, adsStart, dateRanges: {}, sections: { products: { tableByPeriod: {} }, advertising: { campaignsByPeriod: {} }, chartsByPeriod: {} } };
  const exTable = ((exS.products && exS.products.tableByPeriod && exS.products.tableByPeriod.may) || (exS.products && exS.products.table) || []);
  const rowFor = (m, win) => {
    const exRow = exTable.find((r) => r.flag === m.flag) || { name: m.code, flag: m.flag };
    return marketRow(win, { symbol: cfg.symbol, days: conv[m.key].days }, exRow);
  };
  for (const key of cfg.periods) {
    const win = W[key]; if (!win) continue;
    const exP = exDR[key] || exDR.may || {};
    const o = periodFields(key, all, cfg, exP, win, P[key] || null, adsStart, exS);
    const exMK = exP.marketKpis || {};
    o.marketKpis = {};
    const perMkt = {};
    for (const m of cfg.markets) {
      const om = periodFields(key, rowsBy[m.key], cfg, exMK[m.key] || exP, win, P[key] || null, mStart(m), null);
      const s = sum(rowsBy[m.key], win.from, win.to);
      perMkt[m.key] = s;
      const k = s.adSpend > 0 ? pickKpis(om) : noAds(pickKpis(om), exMK[m.key]);
      // Fields some clients' market cards also show (AMACX): recomputed for the window; budget kept from the baked file.
      const sameKey = ((exDR[key] && exDR[key].marketKpis) || {})[m.key] || {};
      const extra = {
        orders: String(s.orders), ordersS: s.units + ' units',
        cvr: s.sessions > 0 ? F.pct(s.sessUnits / s.sessions) : '—', cvrS: '',
        impr: compact(s.impressions), imprD: '', imprC: 'df', imprS: '',
        cpc: s.clicks > 0 ? F.money2(s.adSpend / s.clicks) : '—', cpcD: '', cpcC: 'df', cpcS: '',
        ctr: s.impressions > 0 ? ((s.clicks / s.impressions) * 100).toFixed(2) + '%' : '—', ctrD: '', ctrC: 'df', ctrS: '',
      };
      if (sameKey.adBudget) { const b = Number(String(sameKey.adBudget).replace(/[^0-9.]/g, '')); if (b > 0) extra.util = Math.round((s.adSpend / b) * 100) + '%'; }
      o.marketKpis[m.key] = { ...sameKey, ...k, ...extra };
    }
    const tot = sum(all, win.from, win.to);
    if (Array.isArray(exP.mktRows)) {
      o.mktRows = exP.mktRows.map((r) => {
        const m = cfg.markets.find((x) => x.code === r[0]);
        if (!m && !/total/i.test(String(r[0]))) return r; // a market this build does not cover (e.g. AMACX NLD): unchanged
        const s = m ? perMkt[m.key] : tot; const n = r.slice();
        n[3] = F.money(s.adSpend); n[6] = F.money(s.rev); n[8] = s.adSpend > 0 && s.rev > 0 ? F.pct(s.adSpend / s.rev) : '—';
        return n;
      });
    }
    if (key === 'may') {
      const y = yoyFields(all, win, F, adsStart, cfg);
      if (y) {
        y.marketKpis = {};
        for (const m of cfg.markets) { const ym = yoyFields(rowsBy[m.key], win, F, mStart(m), cfg, cfg.yoyMinBase || 250); if (ym && sum(rowsBy[m.key], win.from, win.to).rev > 0) y.marketKpis[m.key] = ym; }
        o.yoy = y;
      }
    }
    out.dateRanges[key] = o;
    out.sections.chartsByPeriod[key] = marketCharts(key, win, { all, ...rowsBy });
    const tg = targetSeries(key, win, exS.charts);
    if (tg) out.sections.chartsByPeriod[key].revTarget = tg;
    out.sections.products.tableByPeriod[key] = cfg.markets.map((m) => rowFor(m, win));
    if (adsStart && win.from >= adsStart) {
      const mixAll = campaignMix(tot, F, true);
      if (mixAll) {
        const cm = { all: mixAll };
        for (const m of adMarkets) { const mm = campaignMix(perMkt[m.key], F, true); if (mm) cm[m.key] = mm; }
        (out.sections.advertising.campaignMixByPeriod = out.sections.advertising.campaignMixByPeriod || {})[key] = cm;
      }
      const camps = adMarkets.flatMap((m) => conv[m.key].campaigns.map((c) => ({ ...c, campaign_id: m.key + ':' + c.campaign_id, name: m.code + ' · ' + (c.name || '') })));
      out.sections.advertising.campaignsByPeriod[key] = campaignRows(win, { symbol: cfg.symbol, campaigns: camps });
    }
  }
  if (P.may) { // ▲/▼ on the Products market table compare against the month before Last Month; brand groups keep the rebake's
    const prev = (exS.products && exS.products.prevMonth) || {};
    out.sections.products.prevMonth = { ...prev, table: cfg.markets.map((m) => { const r = rowFor(m, P.may); return Object.fromEntries(Object.entries(r).filter(([, v]) => typeof v !== 'object')); }) };
  }
  return out;
}

module.exports = { buildMultiOverlay, combine, convert, buckets, yoyFields };
