# Abimax — monthly Amazon re-bake (Routine prompt)

You are running the **Abimax monthly Amazon re-bake** as an autonomous Claude Code routine. Work end-to-end
without asking for confirmation. This is an **auto-publish + notify** setup: when every self-check passes, publish
straight to `main` (it's live) and log the run; only fall back to a human review gate if something fails.

Abimax is the simplest client: **Amazon-only, single US marketplace, USD**. There is no Shopify, no founder
forecast, and no multi-market currency handling — so this is a lean re-bake of one channel.

## ⚠️ Scope from 29 Nov 2026 — the TDS Data Warehouse builds most of this file DAILY. Read first; it overrides the rest.

Abimax's numbers are rebuilt every day by the td-dashboard "Warehouse build" GitHub Action (`tools/warehouse/run.js`,
08:41 UTC) and written as one block between `WAREHOUSE-START/END` markers at the end of `clients/abimax/data.js`. That
block wins over anything above it. So this monthly rebake must NOT pull or rebuild (it would be overwritten — wasted tokens):
- `dateRanges.*` headline KPIs, `mktRows`, `revChart`/`adChart`/`revBreakChart`, `campaignMix`, `dateRanges.mtd`;
- `sections.products.kpisByPeriod` / `tableByPeriod` / `groupsByPeriod` sales, units, ad spend, TACoS, and `prevMonth`;
- `sections.advertising.campaignsByPeriod` for `may` (Last Month) and `mtd`;
- per-period Ad Metrics tiles and the Overview conversion card (`dateRanges[p].sec.advertising.metrics`, `sec.overview.cvr`);
- `sections.inventory` `kpis` / `stock` / `restock` (and their `*ByMarket` versions): built daily from the warehouse stock
  snapshot since 2 Dec 2026 (`tools/warehouse/inventory.js`, Ryan) — don't pull or rebuild inventory;
- skip the `getSalesByPeriod` / `getSalesByProduct` revenue pulls and the revenue cross-check below — they only fed those.

This rebake still owns (pull and bake as before): the **Amazon P&L** (`getStoreProfitAndLoss`), **per-product session CVR and OOS rate** in `groupsByPeriod[p].all[].cvr/cvrCls/oosRate/oosCls`
(the warehouse keeps these where the product name matches), the **campaign lists for `3m`/`6m`** (windows that start
before the Ads API history, 26 Aug 2026; once `3m` starts on or after it the warehouse builds that list too), the
Overview Buy Box bars, and the top-of-file comment.

Rules: **keep the WAREHOUSE block exactly as it is at the end of the file** (rebuild only the hand-baked part above it);
**do not change `reportPeriodLabel`** (it now reads "Monthly Report · numbers updated daily"); still bump `APP_VER`.
Self-check gates and reconciliation checks apply only to the sections this rebake still owns.

## What to do

Re-bake `clients/abimax/data.js` from MerchantSpring for the latest fully-closed month. The detailed MerchantSpring
pull sequence is documented in **`tools/new-client-setup.prompt.md` → "2. Pull the real actuals"** — read that and
follow the same tools/order (`getChannels` → `calculateDateEpoch` → `getSalesByPeriod` → `getSalesByProduct` →
`getStoreProfitAndLoss`). This file is the trigger + guardrails specific to the monthly refresh.

## Target month

The **latest fully-closed calendar month**. If today is 2026-09-05, the target month is **August 2026**. Recompute
the MerchantSpring period epochs each run with `calculateDateEpoch` in timezone **`America/Los_Angeles`**. The
`data.js` object key **`may`** is the "Last Month" slot — keep the key literally `may`; only update its
`label`/`shortLabel`. Periods: `may` = last month · `3m` = trailing 3 · `6m` = **Since Launch** (Mar 2026 → end of
last month; launch-to-date — keep the key `6m` and the "Since Launch" label). No `12m`.

## Key facts (also in the new-client runbook)

- **MerchantSpring:** channel **`106785689`**, merchant **`A267LLT9LT0HS9 @ ATVPDKIKX0DER`**, Amazon US, native
  **USD ($)**, timezone `America/Los_Angeles`.
- **Files you hand-edit:** `clients/abimax/data.js` (the baked snapshot), `clients/abimax/config.js`
  (`reportPeriodLabel` → `'<Mon YYYY> · Monthly Report'`), and `index.html` (bump `APP_VER` — new bake date +
  letter). Repo root *is* the dashboard folder. A data-only refresh needs **no proxy redeploy**.
- **DO NOT bake `sections.overview.tasksSpec` / `flagsSpec` / `completedSpec`** — those are served **live** by
  `abimax-sheet-proxy.gs` from the project tracker (`overlay:'sections'`). Refresh only the MerchantSpring-derived
  overview cards: **`overview.cvr`, `overview.stockWarn`, `overview.buyBox`** (the baked tasks/flags/completed are
  just the offline fallback — leave them).
- **Wording:** in `stockWarn` / `restock` / inventory-KPI copy use **"stock-up"**, never "order"/"reorder"
  (e.g. "stock-up soon", "Stock-up Watch") — see `CLAUDE.md` → "Inventory wording". After the rebake,
  `grep -niE 'order this week|order soon|order now|reorder' clients/abimax/data.js` must be clean.
- **Executive tier — the Amazon P&L is ACTIVE and per-timeline (upgraded Sep 2026).** `config.hiddenPages` is
  `['keywords','amazonpnl']` (the real `pnl` page renders; the paywall gate is hidden) — **never re-add `'pnl'`**, or
  the client loses their P&L. Rebuild the P&L each run **per window** from `getStoreProfitAndLoss`
  (`profitabilityView:'settled'`, `includeTax`, `America/Los_Angeles`):
    - **Use `settled`, NOT accrual/"deferred"** — accrual returns ~$0 for the Mar–Apr launch months; settled has the
      full launch-to-date history. The endpoint is **31-day-capped**, so pull each month and **sum** for 3m/6m.
    - `sections.pnl.statement` = the latest month ("Last Month"); `dateRanges['3m'].sec.pnl` = trailing-3;
      `dateRanges['6m'].sec.pnl` = Since-Launch (Mar → last month). Each statement keeps its own `fixedLabel` so the
      page re-renders per period; keep the summary/margin/mkt/groups shape **and the `caveat` line**
      (the settled-basis "recent ~2 weeks may be understated" note shown above the statement) on each.
    - Net revenue = MerchantSpring `totalRevenue`, Total expenses = `totalExpenses`, Profit = the difference.
      Itemized rows won't always foot to the top-line (known gap) — fine. "Ad spend (console)" in Metrics is the
      order-date `getSalesByPeriod` figure (cross-reference), not the settlement ad line.
- **Sections to refresh:** `dateRanges` (may/3m/6m — headline KPIs, `mktRows`, `revChart`/`adChart`/`revBreakChart`,
  `campaignMix`, **plus the per-window `sec.pnl` on `3m`/`6m`**), and `sections.{advertising, inventory, products,
  pnl}` + the three MerchantSpring overview cards.
- **Advertising campaigns** are per-ASIN Sponsored Products: **spend + CPC are real** per-SKU (product report);
  **ad-sales are allocated** from the channel-attributed total by spend share (keep the existing comment). Headline
  `adSales`/`ACOS`/`ROAS`/`TACOS` come from `getSalesByPeriod` (channel-attributed, self-consistent).
- **Products page is now period-aware (added 19 Oct 2026) — refresh all three periods every rebake.**
  `sections.products.{kpisByPeriod,tableByPeriod,groupsByPeriod}` (each keyed `may`/`3m`/`6m`; kpis/groups
  additionally keyed `.all`) are what app.js reads first — before this, every date-range selection on Products
  showed May's numbers (e.g. "Since Launch" claiming only the latest month's revenue). Keep the flat
  `kpis`/`table`/`groups` fields in sync with `may` as the fallback, same as the dateRanges pattern elsewhere.
  - `table`/`tableByPeriod`: revenue/units from `getSalesByProduct` summed across all 5 tracked SKUs (excl.
    `B0GLPPDS1M`, unlaunched) — must equal that period's already-baked headline `rev`. `cvr` here is
    MARKET-level session CVR = total units ÷ total sessions (from the same `trafficAndConversion` pull below).
  - `groupsByPeriod`: per-SKU `sales`/`units`/`adSpend`/`tacos` straight from `getSalesByProduct`
    (`tacos`/`tacosCls` bands: bg<20% / ba 20–40% / br>40%). The `groupsByPeriod[period].all` sum must equal
    that period's `tableByPeriod[period]` revenue **exactly** — use largest-remainder rounding across the 5 rows
    if whole-dollar rounding doesn't land on the total (don't let each row round independently and drift by $1–2).
  - **Per-product session CVR** — `getSalesByProduct` has no per-SKU session count, only ad-click data. Pull
    `generateReport(report_type:'trafficAndConversion', view:'skus', channelId:'106785689',
    merchantId:'A267LLT9LT0HS9 @ ATVPDKIKX0DER')` per period window, fetch the CSV from its `downloadUrl`
    directly (not `readSummarizedReport`'s AI summary — it only gives aggregates), and read `unitsPerSession`
    straight off as the CVR percentage. Thresholds: `cvrCls` ≥10% `'bg'`, 4–9.99% `'ba'`, <4% `'br'`. Note: this
    report's own `orderedRevenue` column runs ~5–8% off `getSalesByProduct`'s `totalSales` for the same SKU/
    period (different revenue basis) — use it ONLY for `sessions`/`unitsPerSession`, never for revenue/units.
- **`revBreakChart`** (stacked monthly bars) is derived: per month Ad-attributed = ad sales, Organic = gross
  revenue − ad sales; series `#404935` (Ad) / `#a7ab90` (Organic).
- **Currency note:** all figures are `$`, but the shared trend-chart axis formatter (`moneyK`) hardcodes `€` — a
  known template limit; do not "fix" it in data.js.
- **No lookback-basis toggle (Prior Period / Same Period Last Year — see AMACX/NKV) for Abimax.** The store launched
  on Amazon US in **March 2026**, so there is no Same-Month-Last-Year baseline at all until this rebake is refreshing
  **April 2027** (May 2027 for `may`="Last Month" specifically). Don't add `config.lookbackOptions` / a `dateRanges.may.yoy`
  block before then — there's nothing valid to compare against. Re-check once the "Since Launch" (`6m`) window has run
  a full 12 months.
- **Validate before committing** (throws on any JS error):
  ```bash
  node -e "global.window={}; require('./clients/abimax/config.js'); require('./clients/abimax/data.js'); \
    const d=window.DASHBOARD_DATA.dateRanges, S=window.DASHBOARD_DATA.sections, c=window.DASHBOARD_CONFIG; \
    if((c.hiddenPages||[]).indexOf('pnl')!==-1) throw new Error('P&L is gated — remove pnl from hiddenPages (Executive)'); \
    (c.dateRangeOptions||[]).forEach(o=>{if(!d[o.value]) throw new Error('missing period '+o.value); \
      const b=d[o.value].revBreakChart; if(b){var a=b.series[0].values.reduce((x,y)=>x+y,0), \
      org=b.series[1].values.reduce((x,y)=>x+y,0); console.log(o.value,'ad',a,'organic',org,'gross',a+org);} \
      const pnl=(d[o.value].sec&&d[o.value].sec.pnl)||S.pnl, st=pnl.statement; \
      if(!st||!st.fixedLabel) throw new Error('missing per-timeline P&L statement for '+o.value); \
      if(!pnl.summary||!pnl.summary[2]) throw new Error('missing pnl.summary for '+o.value); \
      console.log('  P&L',o.value,'→',st.fixedLabel.split(String.fromCharCode(183))[0].trim(),pnl.summary[2].val);}); \
    ['may','3m','6m'].forEach(function(p){ \
      var g=S.products.groupsByPeriod[p].all.reduce((x,r)=>x+parseFloat(String(r.sales).replace(/[\$,]/g,''))||0,0); \
      var t=parseFloat(String(S.products.tableByPeriod[p][0].revenue).replace(/[\$,]/g,'')); \
      console.log(p,'products groups sum',g,'vs table revenue',t,g===t?'OK':'MISMATCH'); }); \
    console.log('shape OK →', d[c.defaultPeriod].label, d[c.defaultPeriod].rev)"
  ```
  The groups-vs-table reconciliation (`MISMATCH`) is a hard stop, same as the revBreak check below — it's exactly
  the class of bug the 19 Oct 2026 Products fix was for.
  Sanity-check: TACOS never >100%, ROAS plausible (Abimax runs efficient — ~5–7×), no negative/blank revenue,
  every MoM delta present.

## Self-check gate (decides publish vs review)

Before publishing, ALL of these must pass. Treat any failure as a hard stop:

1. **Connector present** — the MerchantSpring connector is attached and its tools return data. If missing, do not
   guess or fabricate numbers.
2. **Every expected pull returned data** — no period came back null/empty.
3. **`node` shape/syntax check passes** (prints `shape OK`).
4. **revBreak reconciles** — for `may`/`3m`/`6m`, `Σ ad + Σ organic` equals that period's gross revenue, and
   `Σ ad` equals the period ad sales.
5. **Sanity pass is clean** — TACOS never >100%, ROAS plausible, no negative/blank revenue, every MoM delta
   present, and no single headline metric swings >60% month-over-month without an obvious cause (a big swing is the
   "plausible but wrong" case a human should see — treat it as a failure and route to review).

## Deliverable

**On a clean pass — auto-publish (no human gate):**
- Commit `clients/abimax/data.js` + `clients/abimax/config.js` (`reportPeriodLabel`) + `index.html` (`APP_VER`
  bump) and **push directly to `main`**. If the push to `main` is rejected, fall back to the failure path below
  (open a PR) rather than leaving the work unpublished.
- **Notify:** add a comment to GitHub issue **`tdstrategists-code/td-dashboard` #21 "Abimax monthly re-bake — run
  log"** with the target month's **revenue / ad spend / TACOS / ROAS / orders / reorder-watch SKU count, each vs
  the prior month**, and a `✅ validations passed — published to main` line. Keep it to a few lines.

**On any failure — do NOT touch `main`:**
- Do not push partial or suspect data. Commit what you have to a `claude/`-prefixed branch and open a **draft PR**
  titled `Abimax monthly re-bake — <Mon YYYY> (NEEDS REVIEW)` explaining exactly which self-check failed.
- Also comment on issue **#21** with a one-line `⚠️ needs review` summary + the draft PR link.

Never merge a PR yourself. The auto-publish path skips PRs entirely; the failure path always leaves a human gate.

**Guard — weekly Overview cards:** if `clients/abimax/config.js` has `overviewSource: 'notion'`, the three
Overview cards (`sections.overview.healthMgmtSpec`, `adsStrategySpec`, `stockWarn`) are owned by the
weekly routine (`tools/weekly-overview.routine.md`). Don't overwrite them in this rebake.
