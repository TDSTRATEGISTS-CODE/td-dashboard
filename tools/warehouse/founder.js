// Founder-dashboard clients (Harvaza): the Amazon headline is ONE market in the dashboard currency (UK, £), and a second
// market (US) is shown beside it in its own currency ($), never converted or summed. Pure, unit-tested with made-up data.
// Built per period (mtd/may/3m/6m): the headline fields (rev, spend, TACoS, ROAS, AOV, charts) from the headline market;
// mktRows (UK £, US $, Total = UK); and dateRanges[p].sec.overviewActuals (UK/US sales, orders, units, CVR),
// .products (cards + UK/US table) and .advertising (ad metric tiles). The founder pages (forecast, P&L, stock, loan) and
// the top-level revTrend / Buy Box stay with the monthly rebake.
'use strict';
const { mergeDays, sum, windows, periodFields, fmt } = require('./build');

function marketSum(rows, win) { return sum(rows, win.from, win.to); }
const cvrColour = (c) => (!Number.isFinite(c) ? 'amber' : c >= 0.08 ? 'green' : c >= 0.03 ? 'amber' : 'red');

// facts: { [marketKey]: { days, ads, adsStart } }; cfg.markets[0] = headline market (dashboard currency),
// cfg.markets[1] = side market with its own symbol (m.symbol), sales only.
function buildFounderOverlay({ cfg, existing, facts }) {
  const [H, S] = cfg.markets;
  const ex = existing || {}, exDR = ex.dateRanges || {};
  const rowsH = mergeDays(facts[H.key].days, facts[H.key].ads || [], facts[H.key].adsStart);
  const rowsS = mergeDays(facts[S.key].days, [], null);
  const asOf = [rowsH[rowsH.length - 1].date, rowsS[rowsS.length - 1].date].sort()[0];
  const rh = rowsH.filter((r) => r.date <= asOf), rs = rowsS.filter((r) => r.date <= asOf);
  const { W, P } = windows(asOf, cfg);
  const FH = fmt(cfg.symbol), FS = fmt(S.symbol);
  const out = { asOf, adsStart: facts[H.key].adsStart || null, dateRanges: {} };

  for (const key of cfg.periods) {
    const win = W[key]; if (!win) continue;
    const exP = exDR[key] || exDR.may || {};
    const o = periodFields(key, rh, cfg, exP, win, P[key] || null, out.adsStart, null);
    const h = marketSum(rh, win), s = marketSum(rs, win);
    const tac = h.rev > 0 ? h.adSpend / h.rev : NaN;
    const roas = h.adSpend > 0 ? h.adSales / h.adSpend : NaN, acos = h.adSales > 0 ? h.adSpend / h.adSales : NaN;
    const cvrH = h.sessions > 0 ? h.sessUnits / h.sessions : NaN, cvrS = s.sessions > 0 ? s.sessUnits / s.sessions : NaN;
    const aovH = h.orders > 0 ? h.rev / h.orders : NaN, aovS = s.orders > 0 ? s.rev / s.orders : NaN;
    const lbl = win.short;
    // Headline text as the hand-baked file words it.
    o.revS = H.label + ' actual'; o.spendS = 'ACOS ' + FH.pct(acos);
    o.tacosAdS = FH.money(h.adSpend) + ' spend'; o.roasAdS = FH.money(h.adSales) + ' ad sales';
    o.aovS = H.code + ' · ' + h.orders + ' orders';
    if (Array.isArray(exP.mktRows)) {
      o.mktRows = exP.mktRows.map((r) => {
        const n = r.slice();
        if (r[0] === H.code || /total/i.test(String(r[0]))) { n[3] = FH.money(h.adSpend); n[6] = FH.money(h.rev); n[8] = FH.pct(tac); }
        else if (r[0] === S.code) { n[6] = FS.money(s.rev); }
        return n;
      });
    }
    const prev = P[key] ? { h: marketSum(rh, P[key]), s: marketSum(rs, P[key]) } : null;
    const vs = (cur, p, F) => (p && p > 0 ? (cur >= p ? '▲' : '▼') + ' vs ' + F.money(p) + ' ' + P[key].short : lbl);
    const dc = (cur, p) => (p && p > 0 ? (cur >= p ? 'du' : 'dd') : 'df');
    const orders = { bar: '#3B6D11', lbl: 'Orders', val: String(h.orders + s.orders), dCls: 'df', d: H.code + ' ' + h.orders + ' · ' + S.code + ' ' + s.orders, s: lbl };
    const units = { bar: '#C8A84B', lbl: 'Units', val: String(h.units + s.units), dCls: 'df', d: H.code + ' ' + h.units + ' · ' + S.code + ' ' + s.units, s: lbl };
    const exSec = exP.sec || {};
    o.sec = {
      overviewActuals: {
        ...((exSec.overviewActuals) || {}),
        kpis: [
          { bar: '#2C3420', lbl: H.code + ' Sales', val: FH.money(h.rev), dCls: dc(h.rev, prev && prev.h.rev), d: vs(h.rev, prev && prev.h.rev, FH), s: H.label },
          { bar: '#1e4fa0', lbl: S.code + ' Sales', val: FS.money(s.rev), dCls: dc(s.rev, prev && prev.s.rev), d: vs(s.rev, prev && prev.s.rev, FS), s: S.label },
          orders, units,
        ],
        cvr: [
          { label: H.label, flag: H.flag, pct: Number.isFinite(cvrH) ? Math.round(cvrH * 100) : 0, valText: FH.pct(cvrH), color: cvrColour(cvrH) },
          { label: S.label, flag: S.flag, pct: Number.isFinite(cvrS) ? Math.round(cvrS * 100) : 0, valText: FS.pct(cvrS), color: cvrColour(cvrS) },
        ],
      },
      products: {
        ...((exSec.products) || {}),
        kpis: [
          { bar: '#2C3420', lbl: H.code + ' Sales', val: FH.money(h.rev), dCls: dc(h.rev, prev && prev.h.rev), d: vs(h.rev, prev && prev.h.rev, FH), s: lbl },
          orders, { ...units, bar: '#1e4fa0' },
          { bar: '#C8A84B', lbl: 'AOV (' + H.code + ')', val: Number.isFinite(aovH) ? FH.money2(aovH) : '—', dCls: 'df', d: lbl, s: S.code + ' ' + (Number.isFinite(aovS) ? FS.money2(aovS) : '—') },
        ],
        table: [
          { flag: H.flag, name: H.label, revenue: FH.money(h.rev), units: String(h.units), orders: String(h.orders), cvr: FH.pct(cvrH), cvrCls: !Number.isFinite(cvrH) ? 'bb' : cvrH >= 0.08 ? 'bg' : cvrH >= 0.03 ? 'ba' : 'br', aov: Number.isFinite(aovH) ? FH.money2(aovH) : '—' },
          { flag: S.flag, name: S.label, revenue: FS.money(s.rev), units: String(s.units), orders: String(s.orders), cvr: FS.pct(cvrS), cvrCls: !Number.isFinite(cvrS) ? 'bb' : cvrS >= 0.08 ? 'bg' : cvrS >= 0.03 ? 'ba' : 'br', aov: Number.isFinite(aovS) ? FS.money2(aovS) : '—' },
        ],
      },
      advertising: {
        ...((exSec.advertising) || {}),
        metrics: [
          { lbl: 'Total Spend', val: FH.money(h.adSpend), id: 'a-spend' },
          { lbl: 'Ad Sales', val: FH.money(h.adSales) },
          { lbl: 'ACOS', val: FH.pct(acos), color: !Number.isFinite(acos) ? undefined : acos <= 0.3 ? 'green' : acos <= 0.6 ? 'amber' : 'red' },
          { lbl: 'TACOS', val: FH.pct(tac), id: 'a-tacos' },
          { lbl: 'ROAS', val: Number.isFinite(roas) ? roas.toFixed(2) + '×' : '—', id: 'a-roas' },
          { lbl: 'Avg. CPC', val: h.clicks > 0 ? FH.money2(h.adSpend / h.clicks) : '—' },
        ],
      },
    };
    if (key === 'mtd') o.sectionFallback = 'may';
    out.dateRanges[key] = o;
  }
  return out;
}

module.exports = { buildFounderOverlay };
