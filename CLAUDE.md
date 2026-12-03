# td-dashboard — agent notes

## AMACX (and any client) monthly data re-bake — do not skip these

`clients/<client>/data.js` is a baked snapshot; the browser never calls MerchantSpring or the
Google Sheet directly. Whenever a rebake changes `clients/<client>/data.js`, the same commit
**must also**:

1. **Bump `APP_VER` in `index.html`** (top of the inline `<script>` block, e.g.
   `var APP_VER = '2026-07-06';`). `config.js`/`data.js`/`app.js` are all loaded with `?v=APP_VER`
   as a cache-buster — GitHub Pages ignores repo cache headers and caps `index.html` at a ~10-min
   browser cache, so if `APP_VER` doesn't change, browsers keep serving the *old* `data.js` at the
   unchanged URL even though the file content on GitHub is new. Skipping this step means the
   rebake is invisible to users until their cache happens to expire on its own.
2. **Update `clients/<client>/config.js`'s `client.reportPeriodLabel`** to the new month/year
   (e.g. `'June 2026 · Monthly Report'`) if that client sets one — it's a hardcoded string shown
   directly in the dashboard header, not derived from `data.js`.

A task prompt for a scheduled rebake may say "do not modify index.html/config.js" meaning *don't
restructure them* — that instruction does **not** override the two mechanical bumps above, which
are a required, inseparable part of shipping a rebake. See `README.md` → "Re-baking AMACX" →
step 10 for the full agent runbook this codifies.

Without both of these, "commit the new data.js" is an incomplete, silently-broken rebake: the
data changes in the repo but nothing changes on screen for the client.

## AMACX "Last Month" lookback toggle — the yoy{} block needs its own pull every rebake

`clients/amacx/data.js` → `dateRanges.may.yoy` bakes the Same-Period-Last-Year comparison shown by
the Prior Period / Same Period Last Year toggle (see README.md → "Re-baking AMACX" → step 1). It is
**not derived from `$M`** — it comes from a *separate* MerchantSpring pull (this month vs the same
calendar month last year) and does not advance on its own when `$M` is refreshed for the new month.

**Every AMACX rebake that updates `may` must also refresh `dateRanges.may.yoy`** (top-level EU +
`marketKpis.{de,fr,es,it}`), or the YoY comparison silently goes stale — showing last month's
YoY delta as if it were this month's, with no visual sign anything is wrong. Only bake fields that
reconcile against MerchantSpring's other reports (currently Revenue/Ad Spend/TACOS/ROAS); leave a
metric's `yoy` fields out entirely rather than baking an unreconciled number — `app.js`'s `lb()`
helper shows "YoY data pending" for anything missing, which is honest, whereas a wrong number isn't.

This is the same category of mistake as skipping the `APP_VER` bump above: the rebake looks
complete (data.js changed, commit pushed) but the client-visible feature is quietly wrong.

## AMACX Netherlands (NLD) is not live — do not pull it in the monthly rebake

NLD is **not a live market** for AMACX. Do not call MerchantSpring for the NLD channel
(`75880695` / `A1O4H4W8GP4BN2 @ A1805IZSGTT6HS`) as part of the routine monthly pull —
not sales, not ads, not inventory, not Buy Box. `README.md`'s channel table still lists it;
treat that row as informational only, not an instruction to include it every month.

As of the July 2026 rebake, MerchantSpring has **zero product rows** registered for this
channel for any month since February 2026 — this isn't "early-launch, zero sales," it's an
empty/stalled feed, so a monthly pull for it wastes a report cycle and returns nothing usable.
`data.js` already treats NLD as excluded from live actuals (`€0` row in `mktRows`, absent from
`marketKpis`, absent from `sections.inventory.kpisByMarket`) — keep it that way rather than
re-adding pulls for it out of habit because the channel table names it alongside DE/FR/ES/IT.

If NLD ever goes live again, that's a deliberate decision someone will need to make explicitly
(and update this note + the README table accordingly) — don't infer it from the data changing.

## AMACX rebake scope — `dateRanges` is NOT the whole file; five more spots key off the same month

The August 2026 rebake updated `dateRanges` (headline KPIs, mktRows, Buy Box, the campaigns list)
and shipped as if that were a complete rebake. It wasn't: the Products page, the campaign-type pie,
and the trend chart all still showed July for two weeks before anyone noticed. **A scheduled rebake
task prompt that only mentions "core actuals" or "headline KPIs" does not narrow this scope** — the
prompt describes what to *pull*, not which baked sections are allowed to go stale. Every one of the
spots below reads its own period key (`may`/`3m`/`6m`/`12m`) off the same underlying MerchantSpring
actuals and **must be advanced in the same commit** as `dateRanges`, or the dashboard is internally
inconsistent (headline card says August, everything below it still says July):

1. **`sections.products.kpisByPeriod`** and **`.tableByPeriod`** — Orders/AOV/ASP and the per-market
   revenue table, for `may`/`3m`/`6m`/`12m`. No new pull needed: every number here is already sitting
   in `dateRanges[period].marketKpis` once that's rebaked (rev/units/orders/aov) — ASP is just
   `revenue/units`. Propagate, don't skip because "it's the same data" — it lives in a separate
   object and does not update itself.
2. **`sections.products.groupsByPeriod`** (Sales-by-Product-Group, 15 groups × 5 scopes) — needs its
   own `salesByProduct` pull **per rolling window** (not per month): request the report with
   `fromDate`/`toDate` spanning the whole window directly (e.g. `2026-06-01`–`2026-08-31` for `3m`)
   rather than trying to stitch monthly pulls together — one report per market per window (4×4=16
   total across `may`/`3m`/`6m`/`12m`), joined to the sheet's SKU→Group map (product master table,
   column B `PARENT-*` labels matched by ASIN). The group map is a static reference table and will
   not have every ASIN (new launches, superseded variants) — check for unmatched rows with nonzero
   `totalSales` each time and extend the map rather than silently dropping their revenue; a match
   rate of "sum of groups ≈ the already-baked headline revenue for that window" is the sanity check.
3. **`sections.advertising.campaignMixByPeriod`** (SP/SB/SD pie) — same shape as #2 but from the
   `campaigns` report: one pull per market per rolling window (`fromDate`/`toDate` = the window),
   aggregate `cost`/`attributed_sales` by `ad_type`.
4. **`sections.charts`** (trailing-6-month trend) — drop the oldest month, append the new one, for
   `months`, `revTarget` (sheet's Revenue Target row), `rev`, `adSpend` (all precise from the same
   `$M`-equivalent monthly actuals used for `dateRanges`), and `adTacos` (recompute as
   `adSpend/rev`, don't carry forward a stale value). `adSales` for the new month should come from
   the same `campaigns` report totals already pulled for the headline card; the older 5 months can
   stay as previously baked.
5. The **`'2025'` key** in both `groupsByPeriod` and `campaignMixByPeriod` is frozen (matches
   `dateRanges['2025']`) — never touch it on a monthly rebake, same rule as the FY2025 dateRanges block.

✅ Before calling a rebake done, grep the whole `clients/<client>/data.js` for the *previous* month's
name (e.g. `grep -c 'Jul 2026'` after an August rebake) — zero hits (aside from genuine historical
"OOS since" / "as of" dates) is the actual finish line, not "dateRanges validates."

## Inventory wording — "stock-up", never "order" / "reorder" (applies to EVERY client, every rebake)

Client-facing restock and stock-warning text uses the house term **"stock-up"** — never "order" or
"reorder". The client doesn't place the purchase orders, so "order this week" / "reorder soon" reads
wrong. **You (the agent) write this copy on every rebake**, so it's on you to keep the wording — the
monthly rebakes keep silently reintroducing "reorder" because it's the natural phrasing. Whenever you
regenerate these, use "stock-up":

- `sections.overview.stockWarn` items → **"stock-up soon" / "stock-up now"** (not "reorder soon")
- `sections.inventory.restock` items + the restock-priority subs → **"stock-up this week / soon / within N weeks"** (not "order this week" / "reorder within N weeks")
- inventory KPI tiles → **"Stock-up Watch"** (not "Reorder Watch"), **"Stock-up advised / urgent"** (not "Reorder …")

Leave genuine non-restock uses of "order" alone: Supplier-PO **"Order By"** dates, order-date /
"Orders" sales language, and capital-cost **"reorder"** nouns (e.g. Harvaza "Label MOQ + reorder").
✅ After a rebake, `grep -niE 'order this week|order soon|order now|reorder' clients/<client>/data.js`
should return only those legitimate cases — any "reorder soon"/"order this week" is a wording bug.


## Overview cards are baked WEEKLY from Notion + warehouse stock (AMACX, Abimax, Balance 8, NKV on; Harvaza not covered)

For any client whose `config.js` has `overviewSource: 'notion'`, the Overview's three cards — Account
Health Management (`sections.overview.healthMgmtSpec`), Advertising & Marketing Strategy
(`adsStrategySpec`) and Logistics & Operations (`stockWarn`, title set by `stockWarn.title`) — are owned
by the shared routine `Weekly · ALL · Dashboard Overview`, runbook `tools/weekly-overview.routine.md`
(Thursdays 08:56 UK; health + ads cards only update once that client's latest Account Health Review is
marked **Done** in Notion; publishes straight to `main`, no PR). Since 3 Dec 2026 the Logistics card copies the daily
warehouse stock-up list (`sections.inventory.restock`), not the weekly SKU sync. **Monthly rebakes must not overwrite
these three blocks.** Max 7 items per card; inventory topics live only on Logistics & Operations. Which
clients are switched on, and each client's Notion pages, SKU sync files and stock basis (AMACX = one
pooled EU FBM stock, so an OOS SKU is "OOS all markets"; others per market) live in the runbook's
section 5 — switch a client on there, not by hand. Revert a client = `overviewSource: 'sheet'` +
`APP_VER` bump + `Overview: Off` in the runbook.

## Apps Script proxies — prefer a small extra .gs file when adding something new

Guidance, not a hard rule. In Oct 2026 pasting the full 837-line AMACX `Code.gs` kept truncating at
~86–100 lines ("SyntaxError: Unexpected end of input", save blocked, deploy dialog errored). The cause
wasn't pinned down (likely the copy source rather than Apps Script); the live proxy survived only
because the broken paste never saved.

- **Adding new behaviour** (a new endpoint, a new tab parser, an override): default to a **new, short
  file** Ryan adds via Files › + › Script (e.g. `tools/amacx-proxy-skulist.gs` → `SkuList.gs`). All
  `.gs` files share one global scope and load in file-list order, so a function declared in a file
  **below** `Code.gs` replaces the one in `Code.gs`. Name the overriding file in a header comment.
- **Wide or structural changes:** pasting the whole file is fine and sometimes cleaner — but give a
  paste check ("ends at ~line N with …") and the GitHub **"Copy raw file"** link as the copy source,
  and fall back to the small-file approach if it truncates.
- Either way: keep the repo copies identical to what's live; test locally (concatenate the files, run in
  node with mocked `SpreadsheetApp`/`ContentService`); hand-over ends with Ctrl+S (orange dot gone) →
  **Deploy › Manage deployments › pencil › New version** (never "New deployment" — new URL).

## Products-table month-on-month arrows — run `tools/bake-prev-month.js` on every rebake (all clients)

The Products page tables (Performance by Market + Sales by Product Group) show small green/red ▲/▼ vs the previous
month on the Last Month (`may`) slot. They read `sections.products.prevMonth`, appended to the end of
`clients/<client>/data.js` between `PREV-MONTH-START/END` markers. A rebake replaces `data.js`, so **in the same commit**:
`git show <this-month's-rebake-parent>:clients/<client>/data.js > /tmp/prev.js` (the file from just BEFORE the rebake) then
`node tools/bake-prev-month.js <client> /tmp/prev.js`. If you skip it the arrows silently disappear (or compare against a
stale month). Higher is better except Ad Spend and TACOS (lower is better); metrics with no comparable value show no arrow.

## Warehouse-built numbers (Balance 8 from 22 Nov 2026; Abimax and NKV from 29 Nov; AMACX and Harvaza from 30 Nov) — keep the WAREHOUSE block

For clients marked `live` in `tools/warehouse/clients.js` (Balance 8, Abimax, NKV, AMACX, Harvaza), `dateRanges.*` (incl. `mtd`) numbers are rebuilt
**daily** from the TDS Data Warehouse (BigQuery `amazon_ads`) by the "Warehouse build" GitHub Action (07:47, 08:41, 10:13, 13:29 UTC), as one
block between `WAREHOUSE-START/END` markers at the end of `data.js` (`tools/warehouse/run.js`; plan: Notion *Digital
Dashboard Live Data — Data Warehouse — Project Plan*). A monthly rebake of these clients still owns everything else
(products, P&L, campaigns, commentary) but **must keep that block at the end of the file** (or the numbers fall back to the
hand-baked ones until the next daily build). Don't hand-edit numbers inside the block: the next build overwrites them.

## Inventory page is warehouse-built too (all five clients, from 2 Dec 2026)

`sections.inventory` `kpis` / `stock` / `restock` (and `*ByMarket`) come from the same daily WAREHOUSE block
(`tools/warehouse/inventory.js`): stock from the latest `product_catalog_daily` snapshot (Commerce Load), cover from the last
30 days of units sold, shared stock pools counted once (AMACX EU, NKV UK + Ireland), products delisted in every market of
their pool (AMACX SKU List via its sheet proxy) or superseded left out. Monthly rebakes don't touch inventory. When a SKU is
replaced, keep the old SKU as a **hidden row with De-Listed statuses** next to the new one in the SKU List (Ryan, 2 Dec 2026):
per ASIN, any live row wins, so the old row never hides the product.
SKU List statuses (Ryan, 2 Dec 2026) come with the daily catalog (`listing_status`, loaded by the Commerce Load from each client's
SKU List; AMACX's sheet proxy only fills gaps): **De-Listed / Don't List** =
gone, left off the page and its stock no longer measured (when every market of its stock pool says so); **Inactive** = an
issue (usually compliance): stock still measured and the listing flagged at the top of the stock-up list. A product that
sold in the last 90 days but is missing from MerchantSpring's stock list counts as out of stock (MerchantSpring leaves
some out-of-stock SKUs off its one-day list). Not affected: the Overview Logistics card (weekly
routine), NKV supplier POs and Harvaza Stock & COGS (sheet proxies).

