# Weekly Dashboard Overview Cards (Notion + warehouse stock → client dashboards) — runbook

**This file is the runbook the scheduled routine `Weekly · ALL · Dashboard Overview` executes.** It
refreshes the three Overview cards on every client dashboard switched on in **section 5 (client config)**.
When this runbook changes, edit this file (via git); the trigger prompt just points here.

**The three cards** (in `clients/<folder>/data.js` → `sections.overview`):
- `healthMgmtSpec`: Account Health Management
- `adsStrategySpec`: Advertising & Marketing Strategy
- `stockWarn`: Logistics & Operations (card title set by `stockWarn.title`)

**Runs:** Thursday 08:56 UK (`CRON_TZ=Europe/London 56 8 * * 4`), after Solei has approved each client's
**Client Notes** task. Approval = that task's Approval status reads `Approved — Solei, <date>`. (From 5 Nov 2026
this replaces Coogan's Done on the review as the gate: the Tuesday draft step copies the latest review's notes
whether or not it is Done. See Notion: SOP — Ops — Client Notes Review.) **Publishes straight to `main` — no PR.**

**Connectors needed:** Notion (read only). Stock comes from the repo (the daily warehouse build), so Google Drive is no
longer needed for this routine (the weekly SKU sync files were dropped as the stock source on 3 Dec 2026).

---

## 1. For each client with `Overview: On` in section 5

Work through the clients one at a time. A problem with one client never blocks the others: skip it,
note why in the run report, and carry on.

### 1a. Read the sources
1. **Client Notes (source for the health and ads cards):** open the client's **Client Notes task** (link in
   section 5; a sub-task of `<Client> — Client Communications`).
   - **Check its Approval status.** Only `Approved — Solei, <date>` is approved for the client. `Awaiting Solei`
     or an approval older than 10 days means the notes are not approved (see 1b).
   - Read its **Account Health** section (open lines + Done lines) for `healthMgmtSpec` and its **Advertising**
     section (lines + Done lines) for `adsStrategySpec`. These are the only source for those two cards. Use the
     wording exactly as approved; do not go back to the review or the Ad Strategy task for wording.
2. **Inventory notes:** the Account Health section may carry an inventory line (🔴/⚠️ Inventory). It goes to
   `stockWarn`, not `healthMgmtSpec` (section 2). For stock context, the client's latest Account Health Review
   (Notion) may still be read, but never for wording of the two approved cards.
3. **What's next:** open the client's **Monthly SOP** and read the week block for next week
   (Week 1 = 1st–5th, then Weeks 2–4).
4. **Stock:** read the client's warehouse-built Inventory page from the repo, after `git pull` on `main` (the
   "Warehouse build" Action runs daily at 07:47, 08:41, 10:13 and 13:29 UTC, so the 07:47 build is in before this
   routine). Evaluate `clients/<folder>/data.js` in node with a stub `window` (e.g. `vm.runInContext`) and read
   `DASHBOARD_DATA.sections.inventory`:
   - `restock[]`: the stock-up list, already built by `tools/warehouse/inventory.js` from the latest
     `product_catalog_daily` snapshot (MerchantSpring product list, loaded daily) and the last 30 days of units sold:
     out-of-stock products (`red`, "— stock-up now", sub "out of stock since <d Mon>"), low cover (`red` "stock-up
     this week" / `amber` "stock-up soon"), Inactive listings, or one `green` "No stock-up needed" line.
     Discontinued products (SKU List De-Listed / Don't List in every market of the pool), superseded ASINs and
     dormant products (no sale in the 90 days before running out) are already left out.
   - `kpis[0].s` = `'stock as of <d Mon>'`: the snapshot date.
   - Why not the SKU sync: on 3 Dec 2026 the 30 Nov sync still showed four AMACX products at 0 since a 23 Nov
     stock-sync fault while Seller Central and the warehouse had them in stock. One daily source keeps the Overview
     and Inventory pages in agreement.
   - Where the client config lists a **SKU List** source, read it too (for the mismatch report only).

### 1b. Gates
- **Client Notes not Approved, or approval more than 10 days old:** don't touch `healthMgmtSpec` or
  `adsStrategySpec` (they keep last week's approved content). Still refresh `stockWarn` (factual stock
  data, no approval needed). Report "<Client>: Client Notes <status / approval date>; health and ads not updated".
- **Warehouse stock missing or stale** (no `WAREHOUSE-START` block, no `sections.inventory.restock`, or the
  `stock as of` date more than 3 days before the run): leave `stockWarn` as it is and say so.
- **First run for a client** (its `config.js` doesn't yet have `overviewSource: 'notion'`): only go
  ahead if its Client Notes task is Approved. Then bake all three cards and set `overviewSource: 'notion'` in
  `clients/<folder>/config.js` in the same commit. If not Done, skip the client entirely this week.
- If nothing changed for a client, leave its files alone.

## 2. Build the three specs

Item shape: `{level, title, sub}`.

| level | meaning |
|---|---|
| `red` | 🔴 in Notes for client, or: account at risk, money at risk, past due (`sub` starts `In progress · `) |
| `amber` | ⚠️ in Notes for client, or: below target, being worked on (`sub` starts `In progress · `) |
| `muted` | next up (`sub` starts `Next up · `) |
| `green` | done (`sub` starts `Done <d Mon> · `) — **exactly the 2 most recent per card** (fewer only if fewer exist in the last 30 days) |

**`healthMgmtSpec`**
- Use the "Notes for client" lines, as written — **filter out inventory / stock topics** (Area
  `Inventory`, or anything about OOS, stock-up dates or stock levels): those go to `stockWarn` instead.
  Compliance notes (including blocked listings) stay here. Leave out ✅ notes (healthy, nothing to act on)
  unless the card would otherwise be empty.
- The note `🔴 **IT** · Account Health · <text>` becomes title `Italy — Account Health` and sub
  `In progress · <text>` (first letter lower-cased). `ACCT` becomes `All markets`.
- **Max 5 open items:** every 🔴 first, then ⚠️ in the order written. List dropped notes in the report.
- Then the 2 most recent **Resolved** items as green `Done <d Mon> · …` lines.
- `badge` = `'<n> open'` (red + amber count), or `'All healthy'` when none. `subLabel` = `'Weekly review · <review date>'`.

**`adsStrategySpec`**
- If the Advertising task has a **"Notes for Client"** section (top of the task page), use those lines as
  written. Their format is `**<Topic>:** <text>` (e.g. `**Cherry Juice+:** launched with dedicated
  campaigns in France, Spain and Italy on 7 Oct. Germany to follow.`) → title `<Topic>`, sub = the text.
  Set the level from what the note says: something completed with a date → `green`, sub starting
  `Done <d Mon> · `; something under way → `amber`, `In progress · `; something planned → `muted`,
  `Next up · `; a standing fact (e.g. how stock is handled) → `muted` with no prefix. Notes are
  client-approved, so keep their wording and figures (including any ACoS they quote).
  If a note covers a stock topic, it still belongs here (it's about advertising) unless it names an
  out-of-stock SKU — then fold it into `stockWarn` as for health notes.
- Otherwise build open / next-up items yourself from the task's status, the unticked approved lines in
  the Ads Action Plan and the next SOP advertising items (`muted`).
- Then the 2 most recent done actions (ticked Ads Action Plan lines or Weekly log "Done") as green
  `Done <d Mon> · …` lines. Group per-market actions of the same change into one line (e.g.
  `Cherry Juice+ campaigns launched` · `Done 7 Oct · France, Spain & Italy`).
- `badge` = a 2–3 word headline. `subLabel` = `'Weekly review · <latest log date>'`.

**`stockWarn` — Logistics & Operations** (from the warehouse stock, section 1a step 4)
- `title: '&#128230; Logistics &amp; Operations'`.
- **Items = `sections.inventory.restock` as built, keeping each item's `level`, `title` and `sub` word for word**
  (same order: Inactive listings, OOS, stock-up this week, stock-up soon, lowest cover first), so the Overview card
  and the Inventory page say the same thing. Thresholds are the Inventory page's (`stockUpDays` in
  `tools/warehouse/clients.js`; default stock-up this week under 14 days cover, soon under 30).
  - **OOS-only clients** (client config says so, e.g. AMACX FBM): keep only the OOS and Inactive-listing items.
  - If nothing is left, use the warehouse's green `No stock-up needed` line (or, for OOS-only clients, a green
    `All products in stock` line, sub `stock as of <d Mon>`).
- **Inventory notes from the approved Client Notes** (moved out of `healthMgmtSpec`): if the note is about a product
  already listed, fold its ask into that item's `sub` (e.g. `· a stock-up is being prepared`); otherwise add it as its
  own item, keeping its 🔴/⚠️ level. Approved inventory **Done** lines (e.g. a shipment received) go at the bottom as
  green `Done <d Mon> · …` — unless the warehouse stock now contradicts them (e.g. "back in stock" but OOS again):
  then leave the Done line off and report it.
- **SKU List mismatches** (where a SKU List source exists): list every `mismatch: true` row in the report under
  "SKU List fixes for Coogan", with what each column says.
- **Max 7 items:** drop `amber` (highest cover first) beyond 7, never an OOS item; list what you dropped in the report.
- **`stockWarn.shipping` (Avg shipping per order strip):** owned by the client's **monthly rebake**
  (it needs MerchantSpring). When you rewrite the `stockWarn` block, **copy `shipping` across unchanged**,
  including the comment above it.
- `badge` = `'<n> stock-up · <m> OOS'` (OOS-only clients: `'<m> OOS SKUs'`), or `'All in stock'`.
  `subLabel` = `'Stock · <stock basis> · <stock as of date, d Mon YYYY>'`.

**Order and size (all cards):** red → amber → muted → green (the 2 Done lines always at the bottom).
**Max 7 items per card.** Trim muted before open; never drop below 2 Done lines.

**Wording rules (client-facing):**
- "Notes for client" lines are already client-approved: keep their wording, numbers and risk level.
- Anything you write yourself:
  - One market per item unless it genuinely applies to every market (`All markets — …`).
  - No internal notes: no "UNACTIONED", "escalate", "HOLD", "WATCH", "needs Ryan", run numbers, ACoS /
    TACoS / margins, tool or permission errors, Perpetua or MerchantSpring mechanics, staff names, blame.
  - Exact numbers only, with the target where there is one. Never invent a number.
- Stock: always "stock-up", never "order", "restock" or "reorder" ("restock date" → "stock-up date").
- Escape single quotes for the JS string literal (`\'`).

## 3. Write, check, publish to main (once, for all clients)

1. Work on `main` (pull first). For each client, replace only the blocks it's allowed to update this run
   in `clients/<folder>/data.js`, and update the source comment above them (page titles, sync dates).
2. If anything changed for any client: bump `APP_VER` in `index.html` to today's date (cache-buster; see
   CLAUDE.md). Without it clients keep seeing last week's cards.
3. Checks, which must all pass — **if one fails for a client, revert that client's files and report it**:
   - `node --check clients/<folder>/data.js` (and `config.js` if changed)
   - `grep -niE 'order this week|order soon|order now|reorder|restock' clients/<folder>/data.js`: no new
     hits in the three blocks
   - No item presents a market the client config marks as not live
   - Every Account Health and Advertising item traces to a line on an **Approved** Client Notes task
4. One commit to `main`, message `Overview cards — <d Mon YYYY> (<clients updated>)`, and push
   (`git push origin main`). This is the authorised publish step. Touch nothing outside
   `clients/*/data.js`, `clients/*/config.js` (first-run switch only) and `index.html`.
5. Run report (the session's final message, sent as a push notification), per client in 3–4 short lines:
   what was published (or why not), open health items and OOS SKUs, SKU List fixes for Coogan, any notes
   dropped by the 7-item limit.

## 4. Switching a client on or off

- **On:** set `Overview: On` in its block below and create its Client Notes task (Notion: SOP — Ops — Client
  Notes Review). The next Thursday run bakes its cards (only if that task is Approved) and flips its `config.js` to `overviewSource: 'notion'`. Check any layout note in the block first.
- **Off / revert:** set `overviewSource: 'sheet'` in `clients/<folder>/config.js`, bump `APP_VER`, and set
  `Overview: Off` here. The sheet's Project Scope cards come back.

## 5. Client config

### AMACX
| Field | Value |
|---|---|
| Overview | **On** (live since 12 Oct 2026) |
| Dashboard folder | `clients/amacx` |
| Markets | DE, FR, ES, IT · **NLD is not live** — never show it |
| Client Notes task (approved source) | https://app.notion.com/p/40fd3da051228116bf7df4243df7a3a8 |
| Account Health parent task | https://app.notion.com/p/3e5d3da051228054b583d449b7c849a5 |
| Advertising task | https://app.notion.com/p/399d3da051228051a0a7cc400c7b774e (AMACX Advertising) |
| Monthly SOP | https://app.notion.com/p/349d3da05122803eacc5ee7b997942c7 |
| Stock basis | **Pooled** EU FBM stock → every OOS SKU is "OOS all markets" |
| Stock-up thresholds | **OOS only** (FBM, AMACX controls its own stock): keep only OOS / Inactive items |
| Shipping strip | Yes — owned by the monthly AMACX rebake; carry `stockWarn.shipping` over unchanged |
| SKU List | `https://script.google.com/macros/s/AKfycbzKVf_ujq00IHmfVbbqGKfE-Gl4niA6w7yG8QyGou6xkNAl2nSdKMDcxlJBAa_ZTYLeWQ/exec?rebake=1` → `skuList[]` (`de/fr/es/it` status, `euStock`, `oos`, `mismatch`) |
| Superseded | Hydro Tabs 3-pack (B0CCJWBX6W, B0CCJWLKTM, B0CCJW62HZ) — set in `tools/warehouse/clients.js` |
| Layout note | — |

### Abimax
| Field | Value |
|---|---|
| Overview | **On** (from 12 Oct 2026 — first bake on the first Thursday its review is Done) |
| Dashboard folder | `clients/abimax` |
| Markets | US |
| Client Notes task (approved source) | https://app.notion.com/p/40fd3da051228184beb9d00f091dc6fc |
| Account Health parent task | https://app.notion.com/p/3e5d3da051228184ba65f127069cd0a5 |
| Advertising task | https://app.notion.com/p/399d3da0512280b197adc4418abc5e9f |
| Monthly SOP | https://app.notion.com/p/2b7d3da0512280a5b53af9f0788d0e81 |
| Stock basis | Per market (US only, FBA) |
| Stock-up thresholds | Inventory page's: this week < 30 days cover · soon < 60 (`stockUpDays` in `tools/warehouse/clients.js`) |
| SKU List | — |
| Superseded | — |
| Layout note | — |

### Balance 8
| Field | Value |
|---|---|
| Overview | **On** (from 12 Oct 2026 — first bake on the first Thursday its review is Done) |
| Dashboard folder | `clients/balance8` |
| Markets | UK |
| Client Notes task (approved source) | https://app.notion.com/p/40fd3da051228141ab05d7913a5404db |
| Account Health parent task | https://app.notion.com/p/3e5d3da0512281fda711ec3cc1000d46 |
| Advertising task | https://app.notion.com/p/3c0d3da0512280968ed2fb99af06d7f2 |
| Monthly SOP | https://app.notion.com/p/3a3d3da051228085a495eafafcdd6e7a |
| Stock basis | Per market (UK only, FBA) |
| Stock-up thresholds | Inventory page's default: this week < 14 days cover · soon < 30 |
| SKU List | — |
| Superseded | — |
| Layout note | Client notes say stock is inbound after the Oct 2026 re-engagement; OOS items are expected until it lands |

### NKV (Naikav Global)
| Field | Value |
|---|---|
| Overview | **On** (from 12 Oct 2026 — first bake on the first Thursday its review is Done) |
| Dashboard folder | `clients/nkv` |
| Markets | UK, US (IRL early-stage) |
| Client Notes task (approved source) | https://app.notion.com/p/40fd3da051228107bb33e4e2607eaecb |
| Account Health parent task | https://app.notion.com/p/3e5d3da05122819ca0e6c0d790f4a9d9 |
| Advertising task | https://app.notion.com/p/399d3da0512280aea9e5d96fdbf82901 (NKV UK; US has no ads task yet) |
| Monthly SOP | https://app.notion.com/p/341d3da0512281098d22d1d6a3657cd3 |
| Stock basis | **Per market** (FBA); UK and Ireland share the UK stock (warehouse titles say "UK IRL") |
| Stock-up thresholds | Inventory page's default: this week < 14 days cover · soon < 30 |
| SKU List | — |
| Superseded | — |
| Layout note | Stock card sits in the Buy Box slot (`layout.stockToBuyBoxSlot`) and keeps its "FBA Stock Warnings" relabel; the top grid shows the other 2 cards side by side (2-column grid, added 12 Oct 2026). |

### Not covered
- **Harvaza:** founder dashboard layout; tasks and milestones already come from Notion via its proxy.
- **HSB, VH Life:** no client dashboard.

## 6. Change log

- **03 Dec 2026 (Ryan):** Logistics & Operations card now built from the daily warehouse stock (the Inventory page's
  `sections.inventory.restock`, `tools/warehouse/inventory.js`) instead of the weekly MerchantSpring SKU sync files in
  Drive. Trigger: the 30 Nov sync showed four AMACX products out of stock since a 23 Nov stock-sync fault while Seller
  Central had them in stock. Stock-up thresholds now match the Inventory page (Abimax 30/60 days, others 14/30).
- **05 Nov 2026 (later):** the Tuesday draft now pulls the latest Account Health Review even if still pending, so
  Solei can edit every section before this bake; her approval is the only gate.
- **05 Nov 2026:** health and ads cards now bake from each client's Client Notes task (Notion, under
  `<Client> — Client Communications`), approved by Solei, instead of directly from the Done Account Health
  Review and the Ad Strategy task. Done on the review now only gates the Tuesday draft step. Stock card
  unchanged (SKU sync, no approval). Harvaza and HSB not covered.
