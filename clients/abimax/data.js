/* Abimax — client data (window.DASHBOARD_DATA).
   ACTUALS: MerchantSpring MCP, pulled 05 Dec 2026 (channel 106785689, seller A267LLT9LT0HS9),
   Amazon US, native USD. Single brand: "Magnostream" magnetic water descalers. The store launched on
   Amazon US in March 2026 (first sale Mar 2026) — so "Since Launch" (6m key = Mar–Nov) is the widest window.
   dataSource.type is 'appsScript' (overlay:'sections' — live Overview scope board only).

   ⚠️ SCOPE (from 29 Nov 2026): headline KPIs, mktRows, charts, campaign mix, Products sales/units/ad spend,
   the Last-Month / 3-month campaign lists, Ad Metrics tiles, Overview CVR and the whole Inventory page are
   rebuilt DAILY by the WAREHOUSE block at the end of this file, which wins over anything above it. The
   dateRanges headline fields below are the pre-warehouse October fallback and are deliberately not rebuilt
   monthly (see tools/abimax-monthly-rebake.prompt.md). The Overview health/ads/logistics cards are the weekly
   Notion routine's (config.overviewSource:'notion'). This November rebake refreshed only what it owns: the
   per-timeline Amazon P&L, per-product session CVR/OOS rate (now carried by ASIN), the Since-Launch campaign
   list, the Buy Box bars/headline and this comment.

   Monthly actuals (getSalesByPeriod, interval M, America/Los_Angeles):
     Mar  $4,190.91 · 36 ord · 41 u · 367 sess · BuyBox 86.5% · no ads
     Apr  $1,666.95 · 17 ord · 18 u · 391 sess · BuyBox 93.2% · spend $196.70 · adSales $318.50 · ACOS 61.8% · TACOS 11.8%
     May  $5,365.67 · 58 ord · 65 u · 1,118 sess · BuyBox 98.4% · spend $404.08 · adSales $2,773.50 · ACOS 14.6% · TACOS 7.5%
     Jun  $7,393.72 · 54 ord · 55 u · 1,351 sess · BuyBox 99.1% · spend $758.86 · adSales $4,636.00 · ACOS 16.4% · TACOS 10.3%
     Jul  $4,311.39 · 33 ord · 35 u · 1,351 sess · BuyBox 98.9% · spend $978.59 · adSales $2,960.95 · ACOS 33.0% · TACOS 22.7%
     Aug  $3,793.27 · 34 ord · 35 u · 1,522 sess · BuyBox 99.4% · spend $1,140.53 · adSales $2,571.82 · ACOS 44.4% · TACOS 30.1%
     Sep  $5,003.35 · 46 ord · 47 u · 1,678 sess · BuyBox 99.7% · spend $1,356.80 · adSales $2,813.70 · ACOS 48.2% · TACOS 27.1%
     Oct  $4,785.13 · 40 ord · 42 u · 1,626 sess · BuyBox 99.6% · spend $1,318.83 · adSales $1,951.89 · ACOS 67.6% · TACOS 27.6%
     Nov  $5,284.86 · 50 ord · 55 u · 1,307 sess · BuyBox 98.8% · spend $1,054.74 · adSales $2,207.05 · ACOS 47.8% · TACOS 20.0%
   (Warehouse November, as shown on the dashboard: revenue $5,285 · 52 orders · spend $1,058 · ad sales $2,324 ·
   TACOS 20.0% · ROAS 2.20× — small ad-attribution and order-count differences vs MerchantSpring.)

   Nov 2026 read: revenue ▲10.4% MoM ($4,785 → $5,285) on ad spend ▼19.8% ($1,319 → $1,058); TACOS improved
   27.6% → 20.0% but is still above the <15% target. Magnostream Pro ads were paused on 29 Oct and Pro still sold
   9 units / $2,158 on $14 of spend. Pack of 1 (Single) now carries 90% of spend: $947 for $1,131 attributed
   sales (ACOS 83.7%) — the main inefficiency. Session CVR rose to 4.2% (Oct 2.6%) on fewer sessions (1,307 vs
   1,626). Buy Box 98.8% (Oct 99.6%); Pack of 2 dipped to 93.0%.
   P&L Nov (settled): net rev $3,050 · expenses $2,627 · profit $423 (13.9%; Oct $879, 18.7%). Settled revenue
   lags order-date sales by ~$2.2k this month (late-month Black Friday skew) — expect some of it in December.

   ⚠️ Warehouse issue (not fixed here — the daily build owns it): the warehouse's per-product Products rows add up
   to ~$310 MORE than the headline revenue in every window (Nov $5,594 vs $5,285). MerchantSpring's per-product
   report ties exactly; the warehouse's November month-close rows overstate Pro (~$2,358 vs $2,158) and Pack of 3
   (~$404 vs $284).

   NOTE: the shared app.js trend-chart axis formatter (moneyK) hardcodes '€' — KPI cards/tables here
   are all in $, but the two trend-chart Y-axes will display '€' until the template adds a currency
   option (same known limitation noted in NKV's data.js). */
window.DASHBOARD_DATA = {
  dateRanges: {
  // ===== Last Month — pre-warehouse October 2026 fallback (the WAREHOUSE block overrides it with November) =====
  'may': {
    label: 'October 2026', shortLabel: 'October 2026',
    rev: '$4,785', revD: '▼ 4.4% MoM', revC: 'dd', revS: 'vs $5,003 September',
    adSales: '$1,952', adSalesD: '▼ 30.6% MoM', adSalesC: 'dd', adSalesS: '40.8% of revenue',
    tacos: '27.6%', tacosD: '▲ 0.5pp vs September', tacosC: 'dd', tacosS: 'Target <15%',
    roas: '1.48×', roasD: '▼ 0.59× vs September', roasC: 'dd', roasS: '40 orders · AOV $120',
    spend: '$1,320', spendD: '▼ 2.7% MoM', spendC: 'du', spendS: 'vs $1,357 September · efficiency down',
    tacosAd: '27.6%', tacosAdD: '▲ 0.5pp vs September', tacosAdC: 'dd', tacosAdS: 'Target <15%',
    roasAd: '1.48×', roasAdD: '▼ 0.59× vs September', roasAdC: 'dd', roasAdS: '$4,785 revenue',
    aov: '$120', aovD: '▲ 10.0% MoM', aovC: 'du', aovS: '40 orders Oct',
    mktRows: [
      ['Amazon US','us','$1,600','$1,320','bg','▼ $280 under','$4,785','br','27.6%'],
      ['Total US',null,'$1,600','$1,320','bg','82% utilised','$4,785','br','27.6%']
    ],
    revBreakChart: { max: 8000, yTicks: ['$8k','$6k','$4k','$2k','$0'], xLabels: ['Oct'],
      series: [ { color:'#404935', values:[1952] }, { color:'#a7ab90', values:[2833] } ],
      legend: [ { name:'Ad sales', color:'#404935' }, { name:'Organic', color:'#a7ab90' } ] },
    revChart: { max:8000, yTicks:['$8k','$6k','$4k','$2k','$0'], xLabels:['May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[5366,7394,4311,3793,5003,4785],main:true,area:true}, {color:'#a7ab90',values:[404,759,981,1141,1357,1320],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    adChart: { max:8000, yTicks:['$8k','$6k','$4k','$2k','$0'], xLabels:['May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[5366,7394,4311,3793,5003,4785],main:true,area:true}, {color:'#a7ab90',values:[404,759,981,1141,1357,1320],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:100,sales:'$2.0k',acos:'67.6%'} ] },
  },
  // ===== Last 3 Months — headline fields are the pre-warehouse Aug–Oct fallback; sec.pnl below is Sep–Nov =====
  '3m': {
    label: 'Aug–Oct 2026', shortLabel: 'Aug–Oct 2026',
    rev: '$13,582', revD: '3-month actuals', revC: 'du', revS: 'Aug $3,793 · Sep $5,003 · Oct $4,785',
    adSales: '$7,337', adSalesD: '3-month total', adSalesC: 'df', adSalesS: '54.0% of revenue',
    tacos: '28.1%', tacosD: '3-month blended', tacosC: 'df', tacosS: 'Target <15%',
    roas: '1.92×', roasD: '3-month avg', roasC: 'df', roasS: '120 orders · AOV $113',
    spend: '$3,817', spendD: '3-month total', spendC: 'df', spendS: 'Aug $1,141 · Sep $1,357 · Oct $1,320',
    tacosAd: '28.1%', tacosAdD: '3-month blended', tacosAdC: 'df', tacosAdS: 'Well above Jun-and-earlier levels',
    roasAd: '1.92×', roasAdD: '3-month avg', roasAdC: 'df', roasAdS: '$13,582 revenue',
    aov: '$113', aovD: '3-month avg', aovC: 'df', aovS: '120 orders total',
    mktRows: [
      ['Amazon US','us','$4,200','$3,817','bg','▼ $383 under','$13,582','br','28.1%'],
      ['Total US',null,'$4,200','$3,817','bg','91% utilised','$13,582','br','28.1%']
    ],
    revBreakChart: { max: 8000, yTicks: ['$8k','$6k','$4k','$2k','$0'], xLabels: ['Aug','Sep','Oct'],
      series: [ { color:'#404935', values:[2572,2814,1952] }, { color:'#a7ab90', values:[1221,2189,2833] } ],
      legend: [ { name:'Ad sales', color:'#404935' }, { name:'Organic', color:'#a7ab90' } ] },
    revChart: { max:8000, yTicks:['$8k','$6k','$4k','$2k','$0'], xLabels:['Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[3793,5003,4785],main:true,area:true}, {color:'#a7ab90',values:[1141,1357,1320],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    adChart: { max:8000, yTicks:['$8k','$6k','$4k','$2k','$0'], xLabels:['Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[3793,5003,4785],main:true,area:true}, {color:'#a7ab90',values:[1141,1357,1320],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:100,sales:'$7.3k',acos:'52.0%'} ] },
    // Amazon P&L for the 3-month window (Sep+Oct+Nov settled, each pulled 5 Dec 2026 and summed — see sections.pnl note on basis).
    sec: { pnl: {
      summary: [ {val:'$11,285',lbl:'Net Revenue',color:'brand'}, {val:'$9,259',lbl:'Total Costs',color:'red'}, {val:'$2,026',lbl:'Net Profit',color:'green'} ],
      margin: { pct:'18.0%', pctColor:'red', note:'Sep–Nov 2026 (3-month) · financial basis (MerchantSpring, settled) · US channel', rows:[
        {lbl:'Net Revenue', val:'$11,285'},
        {lbl:'Advertising', val:'-$3,874', color:'red'},
        {lbl:'Selling & Shipping Fees', val:'-$1,247', color:'red'},
        {lbl:'COGS', val:'-$4,124', color:'red'},
        {lbl:'Other adjustments', val:'-$15', color:'red'},
        {lbl:'Net Profit', val:'$2,026', color:'green', strong:true}
      ] },
      mkt: [
        {name:'United States',flag:'us',revenue:'$11,285',adspend:'$3,874',net:'$2,026',netColor:'green',margin:'18.0%',marginCls:'br'}
      ],
      statement: {
        fixedLabel: 'Sep–Nov 2026 (3-month) · financial basis (MerchantSpring, settled)',
        caveat: 'Settled (cash) basis — Amazon settles orders on a ~2-week lag, so the most recent ~2 weeks may be understated until settlement completes.',
        groups:[
          { header:'Income', rows:[
            {lbl:'Product sales', amount:'$14,009', pct:'124.1%', unit:'$97.29'},
            {lbl:'Refunds & returns', amount:'-$2,188', pct:'-19.4%', unit:'-$15.19'},
            {lbl:'Promotions & coupons', amount:'-$42', pct:'-0.4%', unit:'-$0.29'},
            {lbl:'Reimbursements & other income', amount:'$326', pct:'2.9%', unit:'$2.26'},
            {lbl:'Net revenue', amount:'$11,285', pct:'100.0%', unit:'$78.37', total:true}
          ] },
          { header:'Expenses', rows:[
            {lbl:'Advertising (settlement)', amount:'$3,874', pct:'34.3%', unit:'$26.90'},
            {lbl:'Selling fees', amount:'$341', pct:'3.0%', unit:'$2.37'},
            {lbl:'Shipping & fulfilment fees', amount:'$906', pct:'8.0%', unit:'$6.29'},
            {lbl:'Cost of goods', amount:'$4,124', pct:'36.5%', unit:'$28.64'},
            {lbl:'Refund/return handling', amount:'$15', pct:'0.1%', unit:'$0.10'},
            {lbl:'Total expenses', amount:'$9,259', pct:'82.0%', unit:'$64.30', total:true}
          ] },
          { header:'Profit', rows:[
            {lbl:'PROFIT', amount:'$2,026', pct:'18.0%', unit:'$14.07', total:true, profit:true},
            {lbl:'Profit %', amount:'18.0%', accent:'red'}
          ] },
          { header:'Metrics', rows:[
            {lbl:'TACOS % (console)', amount:'24.8%'},
            {lbl:'Ad spend (console)', amount:'$3,734'}
          ] }
        ]
      }
    } },
  },
  // ===== Since Launch — headline fields are the pre-warehouse Mar–Oct fallback; sec.pnl below is Mar–Nov =====
  '6m': {
    label: 'Since Launch · Mar–Oct 2026', shortLabel: 'Since Launch',
    rev: '$36,510', revD: 'Since launch (Mar–Oct)', revC: 'du', revS: 'first sale Mar 2026',
    adSales: '$18,026', adSalesD: 'launch-to-date', adSalesC: 'df', adSalesS: '49.4% of revenue',
    tacos: '16.9%', tacosD: 'launch blended', tacosC: 'df', tacosS: 'ads live from Apr',
    roas: '2.93×', roasD: 'launch avg', roasC: 'df', roasS: '318 orders · AOV $115',
    spend: '$6,155', spendD: 'launch-to-date', spendC: 'df', spendS: 'ads started Apr 2026',
    tacosAd: '16.9%', tacosAdD: 'launch blended', tacosAdC: 'df', tacosAdS: 'Aug–Oct efficiency dipped',
    roasAd: '2.93×', roasAdD: 'launch avg', roasAdC: 'df', roasAdS: '$36,510 revenue',
    aov: '$115', aovD: 'launch avg', aovC: 'df', aovS: '318 orders total',
    mktRows: [
      ['Amazon US','us','$6,700','$6,155','bg','▼ $545 under','$36,510','ba','16.9%'],
      ['Total US',null,'$6,700','$6,155','bg','92% utilised','$36,510','ba','16.9%']
    ],
    revBreakChart: { max: 8000, yTicks: ['$8k','$6k','$4k','$2k','$0'], xLabels: ['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'],
      series: [ { color:'#404935', values:[0,318,2773,4636,2961,2572,2814,1952] }, { color:'#a7ab90', values:[4191,1349,2593,2758,1350,1221,2189,2833] } ],
      legend: [ { name:'Ad sales', color:'#404935' }, { name:'Organic', color:'#a7ab90' } ] },
    revChart: { max:8000, yTicks:['$8k','$6k','$4k','$2k','$0'], xLabels:['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[4191,1667,5366,7394,4311,3793,5003,4785],main:true,area:true}, {color:'#a7ab90',values:[0,197,404,759,981,1141,1357,1320],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    adChart: { max:8000, yTicks:['$8k','$6k','$4k','$2k','$0'], xLabels:['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[4191,1667,5366,7394,4311,3793,5003,4785],main:true,area:true}, {color:'#a7ab90',values:[0,197,404,759,981,1141,1357,1320],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:100,sales:'$18.0k',acos:'34.1%'} ] },
    // Amazon P&L for the Since-Launch window (Mar–Nov settled, every month re-pulled 5 Dec 2026; Mar–Oct still sums
    // to the prior bake's $29,460 net revenue, so no restatement). Settled captures the Mar–Apr launch months.
    sec: { pnl: {
      summary: [ {val:'$32,510',lbl:'Net Revenue',color:'brand'}, {val:'$22,387',lbl:'Total Costs',color:'red'}, {val:'$10,123',lbl:'Net Profit',color:'green'} ],
      margin: { pct:'31.1%', pctColor:'green', note:'Since Launch · Mar–Nov 2026 · financial basis (MerchantSpring, settled) · US channel', rows:[
        {lbl:'Net Revenue', val:'$32,510'},
        {lbl:'Advertising', val:'-$7,072', color:'red'},
        {lbl:'Selling & Shipping Fees', val:'-$4,382', color:'red'},
        {lbl:'COGS', val:'-$10,893', color:'red'},
        {lbl:'Other adjustments', val:'-$41', color:'red'},
        {lbl:'Net Profit', val:'$10,123', color:'green', strong:true}
      ] },
      mkt: [
        {name:'United States',flag:'us',revenue:'$32,510',adspend:'$7,072',net:'$10,123',netColor:'green',margin:'31.1%',marginCls:'bg'}
      ],
      statement: {
        fixedLabel: 'Since Launch · Mar–Nov 2026 · financial basis (MerchantSpring, settled)',
        caveat: 'Settled (cash) basis — Amazon settles orders on a ~2-week lag, so the most recent ~2 weeks may be understated until settlement completes.',
        groups:[
          { header:'Income', rows:[
            {lbl:'Product sales', amount:'$38,972', pct:'119.9%', unit:'$99.16'},
            {lbl:'Refunds & returns', amount:'-$3,733', pct:'-11.5%', unit:'-$9.50'},
            {lbl:'Promotions & coupons', amount:'-$1,289', pct:'-4.0%', unit:'-$3.28'},
            {lbl:'Reimbursements & other income', amount:'$835', pct:'2.6%', unit:'$2.12'},
            {lbl:'Net revenue', amount:'$32,510', pct:'100.0%', unit:'$82.72', total:true}
          ] },
          { header:'Expenses', rows:[
            {lbl:'Advertising (settlement)', amount:'$7,072', pct:'21.8%', unit:'$17.99'},
            {lbl:'Selling fees', amount:'$1,998', pct:'6.1%', unit:'$5.08'},
            {lbl:'Shipping & fulfilment fees', amount:'$2,384', pct:'7.3%', unit:'$6.07'},
            {lbl:'Cost of goods', amount:'$10,893', pct:'33.5%', unit:'$27.72'},
            {lbl:'Refund/return handling', amount:'$41', pct:'0.1%', unit:'$0.10'},
            {lbl:'Total expenses', amount:'$22,387', pct:'68.9%', unit:'$56.96', total:true}
          ] },
          { header:'Profit', rows:[
            {lbl:'PROFIT', amount:'$10,123', pct:'31.1%', unit:'$25.76', total:true, profit:true},
            {lbl:'Profit %', amount:'31.1%', accent:'green'}
          ] },
          { header:'Metrics', rows:[
            {lbl:'TACOS % (console)', amount:'17.3%'},
            {lbl:'Ad spend (console)', amount:'$7,212'}
          ] }
        ]
      }
    } },
  },
  },

  // ---- Deep-page content (rendered once at boot; November 2026 snapshot) ----
  sections: {
    overview: {
      // Static fallback — served live by tools/abimax-sheet-proxy.gs (overlay:'sections') when the
      // proxy is reachable; DO NOT edit tasks/flags/completed during a re-bake (see CLAUDE.md /
      // tools/abimax-monthly-rebake.prompt.md). Left byte-for-byte unchanged from the prior bake.
      tasksSpec: { badge: 'Launch scale-up', items: [
        {text:'Scale Sponsored Products — Magnostream Pro', sub:'Advertising · Upcoming'},
        {text:'A+ Content across descaler range', sub:'Listings · Upcoming'},
        {text:'Review-generation programme (Vine)', sub:'Reputation · Upcoming', active:false},
        {text:'Restock Magnostream Pro + Pack of 3', sub:'Supply · Upcoming', active:false}
      ] },
      flagsSpec: { badge: '3 in progress', items: [
        {level:'amber', title:'Magnostream Pro — low FBA cover', sub:'B0GGRJKS2D · ~30 days · stock-up soon'},
        {level:'amber', title:'Ad spend scaling — hold ACOS <20%', sub:'Spend +88% MoM · ACOS 16.4%'},
        {level:'muted', title:'Parent-child variation family', sub:'Consolidating 5 ASINs under one listing'}
      ] },
      completedSpec: { badge: '4 completed', items: [
        {text:'Amazon US FBA launch live', sub:'Completed · Mar 2026'},
        {text:'5-SKU Magnostream range live', sub:'Completed'},
        {text:'Sponsored Products campaigns active', sub:'Completed · Apr 2026'},
        {text:'Buy Box 99% featured-offer rate', sub:'Completed'}
      ] },
      // Featured-offer (Buy Box) — Nov 2026 per-listing rates from the trafficAndConversion report (skus view,
      // by ASIN, pulled 5 Dec 2026); channel-level headline 98.8% from getSalesByPeriod (Oct 99.6%).
      // Pack of 2 dipped to 93.0% (Oct 100%) — the only listing below ~99%.
      buyBox: [
        {label:'Magnostream Single', pct:99.3, valText:'99.3%', color:'green'},
        {label:'Magnostream Pro', pct:100, valText:'100%', color:'green'},
        {label:'Magnostream Pack of 3', pct:99, valText:'99.0%', color:'green'},
        {label:'Magnostream Pack of 2', pct:93, valText:'93.0%', color:'amber'}
      ],
      buyBoxHeadline: { pctTxt:'98.8%', delta:'▼ 0.8pp vs October', deltaCls:'dd' },
      cvr: { val:'4.2%', note:'November 2026 · 1,307 sessions', sub:'US · session conversion' },
      // FBA stock warnings = real MerchantSpring product report (qty + days-cover per ASIN, 05 Oct 2026).
      // All 5 live ASINs are under ~150 days cover; Pack of 3 (42d) is the most urgent.
      // ---- Overview cards — baked WEEKLY (config.overviewSource:'notion'; runbook tools/weekly-overview.routine.md) ----
      // First baked 12 Oct 2026 (review used as approved for this run by Ryan's instruction). The sheet-era
      // tasksSpec / flagsSpec / completedSpec above are ignored while overviewSource is 'notion'.
      // healthMgmtSpec ← "Abimax — Client Notes (dashboard & reports)" task › Account Health (Approved — Solei, 16 Dec 2026; based on the 14 Dec 2026 Account Health Review, still pending);
      //                  includes the ✅ Healthy line for US (SOP rule). ⚠️ US Inventory note (Pack of 1 / Pro cover) folded into stockWarn.
      // adsStrategySpec ← same task › Advertising (fixed format: Overall, Best seller, Conversion, Flags, Budget + 2 Done).
      // stockWarn      ← warehouse stock (sections.inventory.restock, stock as of 15 Dec 2026; thresholds < 30 / < 60 days). Runbook change 3 Dec 2026.
      //                  Approved inventory note ("the next stock-up is under review (first week of Jan if urgent)") folded into both items.
      //                  Magno-PRO-002 (0 stock since 19 Feb, no sales) and the Bundle (no sale since 20 Sep) left off.
      healthMgmtSpec: { badge:'1 open', subLabel:'Weekly review · 14 Dec 2026', items:[
        {level:'amber',title:'US — Sales',sub:'In progress · sales eased after the Black Friday weeks (−31% vs the 4-week average, 6–12 Dec); traffic is monitored weekly'},
        {level:'green',title:'US — Account Health',sub:'Healthy · all metrics within Amazon\'s targets'},
        {level:'green',title:'US — Packs 1–3 back at standard prices',sub:'Done 7 Dec · $59 / $110 / $150'},
        {level:'green',title:'US — Black Friday deal ended',sub:'Done 30 Nov'}
      ] },
      adsStrategySpec: { badge:'TACoS under goal', subLabel:'Weekly review · 15 Dec 2026', items:[
        {level:'amber',title:'US — Flags',sub:'In progress · Magnostream Pro ads remain paused (since 29 Oct) and Pro kept selling without them (14 Nov–13 Dec); Magnostream ad costs above target are under review'},
        {level:'muted',title:'US — Overall',sub:'TACoS 19.3% (4 weeks to 1 Dec) against a 25% goal, on $5,265 total sales'},
        {level:'muted',title:'US — Best seller',sub:'Magnostream Pro, $2,093 from 8 units (14 Nov–13 Dec, incl. tax)'},
        {level:'muted',title:'US — Conversion',sub:'2.6% US session conversion (October 2026, 1,626 sessions)'},
        {level:'muted',title:'US — Budget',sub:'December budget $1,000; $222 spent (1–14 Dec)'},
        {level:'green',title:'US — brand-defence bid lowered on a target that had not sold',sub:'Done 12 Dec'},
        {level:'green',title:'US — non-selling search blocked on Magnostream ads',sub:'Done 4 Dec'}
      ] },
      stockWarn: { title:'&#128230; Logistics &amp; Operations', badge:'2 stock-up · 0 OOS', subLabel:'Stock · US FBA stock · 15 Dec 2026', items:[
        {level:'amber',title:'Magnostream Pro Magnetic Water Softener System — stock-up soon',sub:'B0GGRJKS2D · ~43 days cover · 13 units · selling 9/30 days · the next stock-up is under review (first week of Jan if urgent)'},
        {level:'amber',title:'Magnostream Magnetic Water Descaler · Pack of 1 — stock-up soon',sub:'B0GLT2LYKY · ~53 days cover · 51 units · selling 29/30 days · the next stock-up is under review (first week of Jan if urgent)'}
      ] }
    },
    // P&L is ACTIVE for Abimax (Executive tier, Sep 2026) — full MerchantSpring financial P&L, built
    // PER TIMELINE. This top-level sections.pnl is the "Last Month" (November) statement; the 3-month
    // (Sep–Nov) and Since-Launch (Mar–Nov) statements live on dateRanges['3m'].sec.pnl /
    // dateRanges['6m'].sec.pnl. Each carries its own fixedLabel so the page re-renders per period.
    // Basis: getStoreProfitAndLoss, profitabilityView 'settled' (cash basis), includeTax, pulled per
    // month then summed for the multi-month windows (the endpoint is 31-day-capped). SETTLED is used,
    // not accrual/"deferred": MerchantSpring's accrual P&L has no data for the Mar–Apr launch months
    // (returns ~$0), whereas settled has the complete launch-to-date history (Mar sales $4,186 ties to
    // the $4,191 order-date figure). Settled is settlement-timed, so a month's P&L revenue won't tie
    // exactly to that month's order-date sales KPI shown elsewhere — expected for a cash-basis P&L.
    // MerchantSpring's own totalRevenue/totalExpenses drive the summary + totals; itemized rows don't
    // always foot to the top-line (a known MerchantSpring gap). "Ad spend (console)" in Metrics is the
    // order-date figure from the Advertising page, shown for cross-reference. Nov 2026 (settled):
    // sales $3,578 · refunds -$417 · net rev $3,050 · ad(settlement) $1,290 · selling $56 · shipping $246
    // · COGS $1,028 · handling $6 · net profit $423 (13.9%; Oct $879, 18.7%). Settled Nov revenue ($3,050) is well
    // below order-date Nov sales ($5,285) — settlement lag after a late-month (Black Friday) sales skew; expect
    // part of it to land in December's settled P&L.
    pnl: {
      summary: [ {val:'$3,050',lbl:'Net Revenue',color:'brand'}, {val:'$2,627',lbl:'Total Costs',color:'red'}, {val:'$423',lbl:'Net Profit',color:'green'} ],
      margin: { pct:'13.9%', pctColor:'red', note:'November 2026 (30-day) · financial basis (MerchantSpring, settled) · US channel', rows:[
        {lbl:'Net Revenue', val:'$3,050'},
        {lbl:'Advertising', val:'-$1,290', color:'red'},
        {lbl:'Selling & Shipping Fees', val:'-$302', color:'red'},
        {lbl:'COGS', val:'-$1,028', color:'red'},
        {lbl:'Other adjustments', val:'-$6', color:'red'},
        {lbl:'Net Profit', val:'$423', color:'green', strong:true}
      ] },
      mkt: [
        {name:'United States',flag:'us',revenue:'$3,050',adspend:'$1,290',net:'$423',netColor:'green',margin:'13.9%',marginCls:'br'}
      ],
      statement: {
        fixedLabel: 'November 2026 (1–30) · financial basis (MerchantSpring, settled)',
        caveat: 'Settled (cash) basis — Amazon settles orders on a ~2-week lag, so the most recent ~2 weeks may be understated until settlement completes.',
        groups:[
          { header:'Income', rows:[
            {lbl:'Product sales', amount:'$3,578', pct:'117.3%', unit:'$65.05'},
            {lbl:'Refunds & returns', amount:'-$417', pct:'-13.7%', unit:'-$7.58'},
            {lbl:'Promotions & coupons', amount:'-$10', pct:'-0.3%', unit:'-$0.19'},
            {lbl:'Reimbursements & other income', amount:'$105', pct:'3.5%', unit:'$1.91'},
            {lbl:'Net revenue', amount:'$3,050', pct:'100.0%', unit:'$55.45', total:true}
          ] },
          { header:'Expenses', rows:[
            {lbl:'Advertising (settlement)', amount:'$1,290', pct:'42.3%', unit:'$23.46'},
            {lbl:'Selling fees', amount:'$56', pct:'1.8%', unit:'$1.02'},
            {lbl:'Shipping & fulfilment fees', amount:'$246', pct:'8.1%', unit:'$4.47'},
            {lbl:'Cost of goods', amount:'$1,028', pct:'33.7%', unit:'$18.69'},
            {lbl:'Refund/return handling', amount:'$6', pct:'0.2%', unit:'$0.12'},
            {lbl:'Total expenses', amount:'$2,627', pct:'86.1%', unit:'$47.76', total:true}
          ] },
          { header:'Profit', rows:[
            {lbl:'PROFIT', amount:'$423', pct:'13.9%', unit:'$7.69', total:true, profit:true},
            {lbl:'Profit %', amount:'13.9%', accent:'red'}
          ] },
          { header:'Metrics', rows:[
            {lbl:'TACOS % (console)', amount:'20.0%'},
            {lbl:'Ad spend (console)', amount:'$1,058'}
          ] }
        ]
      }
    },
    advertising: {
      // November 2026 ad totals — static fallback only: the per-period Ad Metrics tiles come from the daily WAREHOUSE
      // block (dateRanges[p].sec.advertising.metrics), so these mirror its November figures (spend $1,058 · ad sales
      // $2,324 → ACOS 45.5% · ROAS 2.20×). MerchantSpring's own channel report (getSalesByPeriod, 5 Dec 2026) reads
      // spend $1,054.74 · ad sales $2,207.05 · ACOS 47.8% — same direction, small attribution-window difference.
      metrics: [
        {lbl:'Total Spend',  val:'$1,058', id:'a-spend'},
        {lbl:'Ad Sales',     val:'$2,324', color:'brand'},
        {lbl:'ACOS',         val:'45.5%',  color:'amber', id:'a-tacos'},
        {lbl:'ROAS',         val:'2.20×',  color:'amber', id:'a-roas'},
        {lbl:'Impressions',  val:'136.1K'},
        {lbl:'Avg. CPC',     val:'$1.20'}
      ],
      // No budget sheet for Abimax yet — the monthly ad budget is the one recorded in Notion (Abimax Client Notes ›
      // Advertising: "November budget $1,600"), tracked vs the real actual. Goes live if/when an Apps Script budget
      // proxy is added.
      budgets: {
        subLabel: 'November 2026 · budget vs actual',
        headers: ['Monthly Budget','November Actual','Variance','Utilisation'],
        rows: [
          {name:'United States', flag:'us', cells:['$1,600','$1,058','▼ $542 under','66%']},
          {name:'Total', total:true,        cells:['$1,600','$1,058','▼ $542 under','66%']}
        ]
      },
      // Forward ad budget. The earlier mechanical +$200/month plan ($1,800 Nov) was not what ran — Notion records a
      // $1,600 November budget — so Dec/Jan are held at $1,600 [TO CONFIRM — Ryan] rather than projecting increases.
      forecast: [
        {month:'Dec', budget:'$1,600', pct:100, tacos:'<15%', tacosColor:'amber', roas:'—', opacity:0.7},
        {month:'Jan', budget:'$1,600', pct:100, tacos:'<15%', tacosColor:'amber', roas:'—', opacity:0.6}
      ],
      // Campaign lists. Last Month and Last 3 Months (Sep–Nov, inside the Ads API history from 26 Aug 2026) are
      // real per-campaign rows built daily by the WAREHOUSE block (campaignsByPeriod.may / ['3m']). Since Launch
      // (Mar–Nov) starts before that history, so this rebake bakes it per ASIN from MerchantSpring getSalesByProduct
      // (Mar–Nov 2026, pulled 5 Dec 2026): spend, CPC, sales, ACOS and ROAS are REAL per-SKU actuals, not allocated.
      // Σ spend ($7,210) foots to the headline ($7,212); Σ sales ($11,584) does NOT foot to the channel-attributed
      // headline Ad Sales ($20,873) — MerchantSpring's per-product and channel ad-attribution reports disagree (as in
      // every month since Aug); headline metrics remain the channel-attributed figures. Magnostream Pro ads paused
      // since 29 Oct (Notion Client Notes); the Bundle has never been advertised. The flat `campaigns` list mirrors it.
      campaignsByPeriod: {
        '6m': [
          {name:'US · Magnostream Pack of 1 — SP (per ASIN)',type:'Sponsored Products',spend:'$3,797',sales:'$6,113',acos:'62.1%',acosCls:'br',roas:'1.61×',cpc:'$0.99',status:'Active',statusCls:'bg'},
          {name:'US · Magnostream Pro — SP (per ASIN)',type:'Sponsored Products',spend:'$2,911',sales:'$4,115',acos:'70.7%',acosCls:'br',roas:'1.41×',cpc:'$1.09',status:'Paused',statusCls:'ba'},
          {name:'US · Magnostream Pack of 2 — SP (per ASIN)',type:'Sponsored Products',spend:'$267',sales:'$584',acos:'45.7%',acosCls:'ba',roas:'2.19×',cpc:'$1.16',status:'Active',statusCls:'bg'},
          {name:'US · Magnostream Pack of 3 — SP (per ASIN)',type:'Sponsored Products',spend:'$235',sales:'$772',acos:'30.4%',acosCls:'ba',roas:'3.29×',cpc:'$1.23',status:'Active',statusCls:'bg'}
        ]
      },
      campaigns: [
        {name:'US · Magnostream Pack of 1 — SP (per ASIN)',type:'Sponsored Products',spend:'$3,797',sales:'$6,113',acos:'62.1%',acosCls:'br',roas:'1.61×',cpc:'$0.99',status:'Active',statusCls:'bg'},
        {name:'US · Magnostream Pro — SP (per ASIN)',type:'Sponsored Products',spend:'$2,911',sales:'$4,115',acos:'70.7%',acosCls:'br',roas:'1.41×',cpc:'$1.09',status:'Paused',statusCls:'ba'},
        {name:'US · Magnostream Pack of 2 — SP (per ASIN)',type:'Sponsored Products',spend:'$267',sales:'$584',acos:'45.7%',acosCls:'ba',roas:'2.19×',cpc:'$1.16',status:'Active',statusCls:'bg'},
        {name:'US · Magnostream Pack of 3 — SP (per ASIN)',type:'Sponsored Products',spend:'$235',sales:'$772',acos:'30.4%',acosCls:'ba',roas:'3.29×',cpc:'$1.23',status:'Active',statusCls:'bg'}
      ]
    },
    inventory: {
      // Real FBA stock snapshot from the MerchantSpring product report (qty + days-cover per ASIN, 05 Nov
      // 2026). 5 live ASINs. Stock-up watch = under ~90 days cover (Pro, Pack of 2, Single); none under 45
      // days. The Bundle has no days-cover figure (no sale since 20 Sep). No dispatch-rate source → the
      // Dispatch card auto-hides (app.js).
      kpis: [
        {bar:'green',lbl:'In Stock',val:'5',dCls:'df',d:'ASINs · 0 OOS',s:'all live ASINs in stock'},
        {bar:'#404935',lbl:'Units on Hand',val:'92',dCls:'dd',d:'FBA total',s:'across 5 SKUs · 128 in Sep'},
        {bar:'red',lbl:'Stock-up Watch',val:'3',dCls:'dd',d:'stock-up soon / now',s:'0 urgent · Pro lowest (49d)'},
        {bar:'green',lbl:'Buy Box (Nov)',val:'98.8%',dCls:'dd',d:'featured-offer %',s:'vs 99.6% Oct'}
      ],
      stock: [
        {dot:'da',name:'Magnostream Pro — Heavy-Duty Descaler',note:'B0GGRJKS2D · US · top revenue SKU',units:'13 units',days:'~49 days',unitsColor:'amber'},
        {dot:'da',name:'Magnostream Pack of 2',note:'B0GLPQ6YZ4 · US',units:'9 units',days:'~54 days',unitsColor:'amber'},
        {dot:'da',name:'Magnostream Single Descaler',note:'B0GLT2LYKY · US · best seller by units',units:'56 units',days:'~76 days',unitsColor:'amber'},
        {dot:'dg',name:'Magnostream Pack of 3',note:'B0GLPWZCRV · US',units:'12 units',days:'~120 days'},
        {dot:'da',name:'Magnostream Multi-Unit Bundle',note:'B0GH7YKPZJ · US · slow mover (no sale since 20 Sep)',units:'2 units',days:'n/a',unitsColor:'amber'}
      ],
      restock: [
        {level:'amber', title:'Magnostream Pro — stock-up soon', sub:'B0GGRJKS2D · ~49 days cover · 13 units · top revenue SKU'},
        {level:'amber', title:'Magnostream Pack of 2 — stock-up soon', sub:'B0GLPQ6YZ4 · ~54 days cover · 9 units'},
        {level:'amber', title:'Magnostream Single — stock-up soon', sub:'B0GLT2LYKY · ~76 days cover · 56 units · best-seller by units'}
      ]
    },
    products: {
      // KPIs + by-market table + groups below are the static (last-month) fallback. kpisByPeriod/tableByPeriod/
      // groupsByPeriod are what app.js reads first — and the daily WAREHOUSE block at the end of this file replaces
      // their sales/units/ad-spend each day. What this monthly rebake still owns here is per-product session CVR and
      // OOS rate: the warehouse carries cvr/cvrCls/oosRate/oosCls forward from these rows, matched by ASIN (hence the
      // asin field on every row, added Nov 2026 — without it the warehouse showed "—" for every product's CVR).
      // Per-product CVR = units ÷ sessions from generateReport(trafficAndConversion, view:'skus'), pulled 5 Dec 2026
      // per window (thresholds ≥10% green, 4–9.99% amber, <4% red). OOS rate 0% for every live SKU in every window
      // (no stock-out recorded; inventory page shows all 5 in stock). B0GLPPDS1M (unlaunched variant) excluded.
      // Sales/units/adSpend/TACOS here are MerchantSpring getSalesByProduct (5 Dec 2026), largest-remainder rounded so
      // each period's Σ equals its headline revenue exactly. November: the Multi-Unit Bundle sold nothing (last sale
      // 20 Sep), so it is not listed for the last-month view.
      kpis: [
        {bar:'#404935',lbl:'Active SKUs',val:'4',dCls:'df',d:'sold in Nov',s:'4 of 5 tracked SKUs sold'},
        {bar:'var(--green)',lbl:'Top Product Rev.',val:'$2,158',dCls:'dd',d:'Magnostream Pro',s:'41% of Nov sales'},
        {bar:'var(--blue)',lbl:'Orders (Nov)',val:'52',dCls:'du',d:'▲ 30.0% MoM',s:'40 orders Oct'},
        {bar:'var(--amber)',lbl:'ASP',val:'$96',dCls:'dd',d:'▼ 15.8% MoM',s:'per unit'}
      ],
      kpisByPeriod: {
        may: { all: [
          {bar:'#404935',lbl:'Active SKUs',val:'4',dCls:'df',d:'sold in Nov',s:'4 of 5 tracked SKUs sold'},
          {bar:'var(--green)',lbl:'Top Product Rev.',val:'$2,158',dCls:'dd',d:'Magnostream Pro',s:'41% of Nov sales'},
          {bar:'var(--blue)',lbl:'Orders (Nov)',val:'52',dCls:'du',d:'▲ 30.0% MoM',s:'40 orders Oct'},
          {bar:'var(--amber)',lbl:'ASP',val:'$96',dCls:'dd',d:'▼ 15.8% MoM',s:'per unit'}
        ] },
        '3m': { all: [
          {bar:'#404935',lbl:'Active SKUs',val:'5',dCls:'df',d:'sold in Sep–Nov',s:'all 5 tracked SKUs sold'},
          {bar:'var(--green)',lbl:'Top Product Rev.',val:'$6,498',dCls:'df',d:'Magnostream Pro',s:'43% of 3-month sales'},
          {bar:'var(--blue)',lbl:'Orders (3m)',val:'138',dCls:'df',d:'3-month total',s:'Sep 46 · Oct 40 · Nov 52'},
          {bar:'var(--amber)',lbl:'ASP',val:'$105',dCls:'df',d:'3-month ASP',s:'per unit'}
        ] },
        '6m': { all: [
          {bar:'#404935',lbl:'Active SKUs',val:'5',dCls:'df',d:'sold since launch',s:'all 5 tracked SKUs sold'},
          {bar:'var(--green)',lbl:'Top Product Rev.',val:'$16,777',dCls:'df',d:'Magnostream Pro',s:'40% of launch-to-date sales'},
          {bar:'var(--blue)',lbl:'Orders (6m)',val:'372',dCls:'df',d:'launch-to-date',s:'Mar–Nov 2026'},
          {bar:'var(--amber)',lbl:'ASP',val:'$106',dCls:'df',d:'launch ASP',s:'per unit'}
        ] }
      },
      table: [
        {name:'United States',flag:'us',revenue:'$5,285',units:'55',orders:'52',cvr:'4.2%',cvrCls:'ba',aov:'$101.63'}
      ],
      // Market-level (session) CVR = units ÷ sessions summed across the 5 tracked SKUs from the same
      // trafficAndConversion pull: may 55/1,305=4.2%, 3m 144/4,608=3.1%, 6m 393/10,656=3.7%.
      tableByPeriod: {
        may: [ {name:'United States',flag:'us',revenue:'$5,285',units:'55',orders:'52',cvr:'4.2%',cvrCls:'ba',aov:'$101.63'} ],
        '3m': [ {name:'United States',flag:'us',revenue:'$15,073',units:'144',orders:'138',cvr:'3.1%',cvrCls:'br',aov:'$109.23'} ],
        '6m': [ {name:'United States',flag:'us',revenue:'$41,795',units:'393',orders:'372',cvr:'3.7%',cvrCls:'br',aov:'$112.35'} ]
      },
      // November 2026 sales by product (MerchantSpring getSalesByProduct, US channel). % = share of November
      // product sales (Σ = $5,285, ties to headline revenue).
      groups: [
        {name:'Magnostream Pro Magnetic Water Softener System',asin:'B0GGRJKS2D',sales:'$2,158',units:9,pct:'41%',adSpend:'$14',tacos:'0.6%',tacosCls:'bg',cvr:'3.9%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
        {name:'Magnostream Magnetic Water Descaler · Pack of 1',asin:'B0GLT2LYKY',sales:'$1,801',units:33,pct:'34%',adSpend:'$947',tacos:'52.6%',tacosCls:'br',cvr:'3.6%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
        {name:'Magnostream Magnetic Water Descaler · Pack of 2',asin:'B0GLPQ6YZ4',sales:'$1,042',units:11,pct:'20%',adSpend:'$44',tacos:'4.2%',tacosCls:'bg',cvr:'12.1%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
        {name:'Magnostream Magnetic Water Descaler · Pack of 3',asin:'B0GLPWZCRV',sales:'$284',units:2,pct:'5%',adSpend:'$51',tacos:'17.9%',tacosCls:'bg',cvr:'2.6%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
      ],
      groupsByPeriod: {
        may: { all: [
          {name:'Magnostream Pro Magnetic Water Softener System',asin:'B0GGRJKS2D',sales:'$2,158',units:9,pct:'41%',adSpend:'$14',tacos:'0.6%',tacosCls:'bg',cvr:'3.9%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 1',asin:'B0GLT2LYKY',sales:'$1,801',units:33,pct:'34%',adSpend:'$947',tacos:'52.6%',tacosCls:'br',cvr:'3.6%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 2',asin:'B0GLPQ6YZ4',sales:'$1,042',units:11,pct:'20%',adSpend:'$44',tacos:'4.2%',tacosCls:'bg',cvr:'12.1%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 3',asin:'B0GLPWZCRV',sales:'$284',units:2,pct:'5%',adSpend:'$51',tacos:'17.9%',tacosCls:'bg',cvr:'2.6%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
        ] },
        '3m': { all: [
          {name:'Magnostream Pro Magnetic Water Softener System',asin:'B0GGRJKS2D',sales:'$6,498',units:24,pct:'43%',adSpend:'$1,248',tacos:'19.2%',tacosCls:'bg',cvr:'1.4%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 1',asin:'B0GLT2LYKY',sales:'$4,238',units:83,pct:'28%',adSpend:'$2,180',tacos:'51.4%',tacosCls:'br',cvr:'3.6%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 2',asin:'B0GLPQ6YZ4',sales:'$2,076',units:22,pct:'14%',adSpend:'$160',tacos:'7.7%',tacosCls:'bg',cvr:'8.1%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 3',asin:'B0GLPWZCRV',sales:'$1,881',units:14,pct:'12%',adSpend:'$143',tacos:'7.6%',tacosCls:'bg',cvr:'5.8%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Multi-Unit Bundle · Water Descalers',asin:'B0GH7YKPZJ',sales:'$380',units:1,pct:'3%',adSpend:'$0',tacos:'0.0%',tacosCls:'bg',cvr:'3.2%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
        ] },
        '6m': { all: [
          {name:'Magnostream Pro Magnetic Water Softener System',asin:'B0GGRJKS2D',sales:'$16,777',units:56,pct:'40%',adSpend:'$2,911',tacos:'17.3%',tacosCls:'bg',cvr:'1.5%',cvrCls:'br',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 1',asin:'B0GLT2LYKY',sales:'$13,746',units:248,pct:'33%',adSpend:'$3,797',tacos:'27.6%',tacosCls:'ba',cvr:'4.4%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 3',asin:'B0GLPWZCRV',sales:'$5,339',units:37,pct:'13%',adSpend:'$235',tacos:'4.4%',tacosCls:'bg',cvr:'6.7%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Magnetic Water Descaler · Pack of 2',asin:'B0GLPQ6YZ4',sales:'$5,134',units:50,pct:'12%',adSpend:'$267',tacos:'5.2%',tacosCls:'bg',cvr:'8.0%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'Magnostream Multi-Unit Bundle · Water Descalers',asin:'B0GH7YKPZJ',sales:'$799',units:2,pct:'2%',adSpend:'$0',tacos:'0.0%',tacosCls:'bg',cvr:'2.0%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
        ] }
      }
    }
  }
};

/* PREV-MONTH-START — month-on-month comparison rows for the Products tables (September 2026); see tools/bake-prev-month.js */
(function () { var P = window.DASHBOARD_DATA && window.DASHBOARD_DATA.sections && window.DASHBOARD_DATA.sections.products;
  if (P) P.prevMonth = {"table":[{"name":"United States","flag":"us","revenue":"$5,003","units":"47","orders":"46","cvr":"2.8%","cvrCls":"br","aov":"$108.77"}],"groups":{"all":[{"name":"Magnostream Pro — Heavy-Duty","sales":"$1,562","units":5,"pct":"31%","adSpend":"$632","tacos":"40.5%","tacosCls":"br","cvr":"0.6%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Single","sales":"$1,304","units":26,"pct":"26%","adSpend":"$593","tacos":"45.4%","tacosCls":"br","cvr":"4.0%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Pack of 3","sales":"$1,276","units":10,"pct":"25%","adSpend":"$57","tacos":"4.4%","tacosCls":"bg","cvr":"11.2%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Pack of 2","sales":"$480","units":5,"pct":"10%","adSpend":"$76","tacos":"15.8%","tacosCls":"bg","cvr":"4.6%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Multi-Unit Bundle","sales":"$381","units":1,"pct":"8%","adSpend":"$0","tacos":"0.0%","tacosCls":"bg","cvr":"9.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"}]}}; })();
/* PREV-MONTH-END */

/* WAREHOUSE-START — numbers from the TDS Data Warehouse, data to 2026-12-15; see tools/warehouse/run.js */
(function () { var D = window.DASHBOARD_DATA; if (!D || !D.dateRanges) return;
  var O = {"mtd":{"label":"Month to date (1–15 Dec 2026)","shortLabel":"1–15 Dec","dataTo":"2026-12-15","rev":"$1,450","revD":"▼ 30.2% vs 1–15 Nov","revC":"dd","revS":"vs $2,076 1–15 Nov","adSales":"$321","adSalesD":"22.1% of revenue","adSalesC":"df","adSalesS":"$320 spend → $321 ad sales · ad sales still settling (up to 14 days)","spend":"$320","spendD":"▼ 37.6% vs 1–15 Nov ($513)","spendC":"du","spendS":"vs $513 1–15 Nov","tacos":"22.1%","tacosD":"▼ 2.6pp vs 1–15 Nov (24.7%)","tacosC":"du","tacosS":"Target <15%","roas":"1.00×","roasD":"▼ from 2.10× 1–15 Nov","roasC":"dd","roasS":"ad sales still settling (up to 14 days)","tacosAd":"22.1%","tacosAdD":"▼ 2.6pp vs 1–15 Nov (24.7%)","tacosAdC":"du","tacosAdS":"Target <15%","roasAd":"1.00×","roasAdD":"ACOS 99.7%","roasAdC":"dd","roasAdS":"ad sales still settling (up to 14 days)","aov":"$103.59","aovD":"AOV (per order)","aovC":"df","aovS":"14 orders · ASP $103.59","mktRows":[["Amazon US","us","$1,600","$320","bg","▼ $280 under","$1,450","br","22.1%"],["Total US",null,"$1,600","$320","bg","82% utilised","$1,450","br","22.1%"]],"revChart":{"max":500,"yTicks":["$500","$375","$250","$125","$0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","","","","","15 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · 1–15 Dec","series":[{"color":"#404935","values":[0,126,0,0,127,117,0,64,64,218,380,57,0,0,297],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[32,18,15,20,17,29,17,12,23,16,23,25,25,27,22],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":500,"yTicks":["$500","$375","$250","$125","$0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","","","","","15 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · 1–15 Dec","series":[{"color":"#404935","values":[0,126,0,0,127,117,0,64,64,218,380,57,0,0,297],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[32,18,15,20,17,29,17,12,23,16,23,25,25,27,22],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":2000,"yTicks":["$2k","$1.5k","$1k","$500","$0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[321]},{"color":"#a7ab90","values":[1129]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"$321","acos":"99.7%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"$320","id":"a-spend"},{"lbl":"Ad Sales","val":"$321","color":"brand"},{"lbl":"ACOS","val":"99.7%","color":"red","id":"a-tacos"},{"lbl":"ROAS","val":"1.00×","color":"red","id":"a-roas"},{"lbl":"Impressions","val":"48.6K"},{"lbl":"Avg. CPC","val":"$1.17"}]},"overview":{"cvr":{"val":"3.3%","note":"Month to date (1–15 Dec 2026) · 424 sessions","sub":"US · session conversion"}}},"sectionFallback":"may"},"may":{"label":"November 2026","shortLabel":"Nov 2026","dataTo":"2026-11-30","rev":"$5,538","revD":"▲ 15.7% vs Oct","revC":"du","revS":"vs $4,785 Oct","adSales":"$2,442","adSalesD":"44.1% of revenue","adSalesC":"df","adSalesS":"$1,056 spend → $2,442 ad sales","spend":"$1,056","spendD":"▼ 19.9% vs Oct ($1,319)","spendC":"du","spendS":"vs $1,319 Oct","tacos":"19.1%","tacosD":"▼ 8.5pp vs Oct (27.6%)","tacosC":"du","tacosS":"Target <15%","roas":"2.31×","roasD":"▲ from 1.69× Oct","roasC":"du","roasS":"55 units · ASP $100.69","tacosAd":"19.1%","tacosAdD":"▼ 8.5pp vs Oct (27.6%)","tacosAdC":"du","tacosAdS":"Target <15%","roasAd":"2.31×","roasAdD":"ACOS 43.3%","roasAdC":"du","roasAdS":"$5,538 revenue","aov":"$104.49","aovD":"AOV (per order)","aovC":"df","aovS":"53 orders · ASP $100.69","mktRows":[["Amazon US","us","$1,600","$1,056","bg","▼ $280 under","$5,538","br","19.1%"],["Total US",null,"$1,600","$1,056","bg","82% utilised","$5,538","br","19.1%"]],"revChart":{"max":1000,"yTicks":["$1k","$750","$500","$250","$0"],"xLabels":["1 Nov","","","","","6 Nov","","","","","11 Nov","","","","","16 Nov","","","","","21 Nov","","","","","","","","","30 Nov"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Nov 2026","series":[{"color":"#404935","values":[0,217,56,58,57,0,277,434,320,109,0,0,435,56,57,0,115,63,506,50,49,0,138,0,135,611,335,311,738,410],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[29,20,24,23,33,43,30,46,37,28,44,42,34,34,44,30,40,28,33,25,35,39,43,41,27,32,40,39,47,44],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":1000,"yTicks":["$1k","$750","$500","$250","$0"],"xLabels":["1 Nov","","","","","6 Nov","","","","","11 Nov","","","","","16 Nov","","","","","21 Nov","","","","","","","","","30 Nov"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Nov 2026","series":[{"color":"#404935","values":[0,217,56,58,57,0,277,434,320,109,0,0,435,56,57,0,115,63,506,50,49,0,138,0,135,611,335,311,738,410],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[29,20,24,23,33,43,30,46,37,28,44,42,34,34,44,30,40,28,33,25,35,39,43,41,27,32,40,39,47,44],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":4000,"yTicks":["$4k","$3k","$2k","$1k","$0"],"xLabels":["Nov"],"series":[{"color":"#404935","values":[2442]},{"color":"#a7ab90","values":[3096]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"$2,442","acos":"43.3%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"$1,056","id":"a-spend"},{"lbl":"Ad Sales","val":"$2,442","color":"brand"},{"lbl":"ACOS","val":"43.3%","color":"amber","id":"a-tacos"},{"lbl":"ROAS","val":"2.31×","color":"amber","id":"a-roas"},{"lbl":"Impressions","val":"136.0K"},{"lbl":"Avg. CPC","val":"$1.20"}]},"overview":{"cvr":{"val":"4.2%","note":"November 2026 · 1,307 sessions","sub":"US · session conversion"}}}},"3m":{"label":"Sep–Nov 2026","shortLabel":"Sep–Nov 2026","dataTo":"2026-11-30","rev":"$15,327","revD":"3-month total","revC":"df","revS":"Sep $5,003 · Oct $4,785 · Nov $5,538","adSales":"$7,730","adSalesD":"3-month total","adSalesC":"df","adSalesS":"50.4% of revenue","spend":"$3,732","spendD":"3-month total","spendC":"df","spendS":"Sep $1,357 · Oct $1,319 · Nov $1,056","tacos":"24.3%","tacosD":"3-month blended","tacosC":"dd","tacosS":"Target <15%","roas":"2.07×","roasD":"3-month avg","roasC":"df","roasS":"144 units · ASP $106.43","tacosAd":"24.3%","tacosAdD":"3-month blended","tacosAdC":"dd","tacosAdS":"Target <15%","roasAd":"2.07×","roasAdD":"ACOS 48.3%","roasAdC":"df","roasAdS":"$15,327 revenue","aov":"$110.26","aovD":"3-month AOV","aovC":"df","aovS":"139 orders total · ASP $106.43","mktRows":[["Amazon US","us","$4,200","$3,732","bg","▼ $383 under","$15,327","br","24.3%"],["Total US",null,"$4,200","$3,732","bg","91% utilised","$15,327","br","24.3%"]],"revChart":{"max":4000,"yTicks":["$4k","$3k","$2k","$1k","$0"],"xLabels":["1 Sep","","15 Sep","","29 Sep","","13 Oct","","27 Oct","","10 Nov","","24 Nov"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Sep–Nov 2026","series":[{"color":"#404935","values":[890,1167,1828,894,1100,1145,1906,680,396,1202,657,921,2541],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[232,330,404,289,399,293,343,251,183,237,257,244,270],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"adChart":{"max":4000,"yTicks":["$4k","$3k","$2k","$1k","$0"],"xLabels":["1 Sep","","15 Sep","","29 Sep","","13 Oct","","27 Oct","","10 Nov","","24 Nov"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Sep–Nov 2026","series":[{"color":"#404935","values":[890,1167,1828,894,1100,1145,1906,680,396,1202,657,921,2541],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[232,330,404,289,399,293,343,251,183,237,257,244,270],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"revBreakChart":{"max":4000,"yTicks":["$4k","$3k","$2k","$1k","$0"],"xLabels":["Sep","Oct","Nov"],"series":[{"color":"#404935","values":[3064,2224,2442]},{"color":"#a7ab90","values":[1939,2561,3096]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"$7,730","acos":"48.3%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"$3,732","id":"a-spend"},{"lbl":"Ad Sales","val":"$7,730","color":"brand"},{"lbl":"ACOS","val":"48.3%","color":"amber","id":"a-tacos"},{"lbl":"ROAS","val":"2.07×","color":"amber","id":"a-roas"},{"lbl":"Impressions","val":"484.7K"},{"lbl":"Avg. CPC","val":"$1.13"}]},"overview":{"cvr":{"val":"3.1%","note":"Sep–Nov 2026 · 4,611 sessions","sub":"US · session conversion"}}}},"6m":{"label":"Since Launch · Mar–Nov 2026","shortLabel":"Since Launch","dataTo":"2026-11-30","rev":"$42,048","revD":"since-launch total","revC":"df","revS":"peak Jun 26 $7,394","adSales":"$20,991","adSalesD":"since-launch total","adSalesC":"df","adSalesS":"49.9% of revenue","spend":"$7,211","spendD":"since-launch total","spendC":"df","spendS":"over 9 months","tacos":"17.1%","tacosD":"since-launch blended","tacosC":"dd","tacosS":"ads live from Apr","roas":"2.91×","roasD":"since-launch avg","roasC":"df","roasS":"393 units · ASP $106.99","tacosAd":"17.1%","tacosAdD":"since-launch blended","tacosAdC":"dd","tacosAdS":"ads live from Apr","roasAd":"2.91×","roasAdD":"ACOS 34.4%","roasAdC":"df","roasAdS":"$42,048 revenue","aov":"$112.73","aovD":"since-launch AOV","aovC":"df","aovS":"373 orders total · ASP $106.99","mktRows":[["Amazon US","us","$6,700","$7,211","bg","▼ $545 under","$42,048","ba","17.1%"],["Total US",null,"$6,700","$7,211","bg","92% utilised","$42,048","ba","17.1%"]],"revChart":{"max":8000,"yTicks":["$8k","$6k","$4k","$2k","$0"],"xLabels":["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"xHighlight":"#404935","series":[{"color":"#404935","values":[4191,1667,5366,7394,4311,3793,5003,4785,5538],"main":true,"area":true},{"color":"#a7ab90","values":[0,197,404,759,979,1141,1357,1319,1056],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 9 months"},"adChart":{"max":8000,"yTicks":["$8k","$6k","$4k","$2k","$0"],"xLabels":["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"xHighlight":"#404935","series":[{"color":"#404935","values":[4191,1667,5366,7394,4311,3793,5003,4785,5538],"main":true,"area":true},{"color":"#a7ab90","values":[0,197,404,759,979,1141,1357,1319,1056],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 9 months"},"revBreakChart":{"max":5000,"yTicks":["$5k","$3.75k","$2.5k","$1.25k","$0"],"xLabels":["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"series":[{"color":"#404935","values":[0,319,2774,4636,2961,2572,3064,2224,2442]},{"color":"#a7ab90","values":[4191,1348,2592,2758,1350,1221,1939,2561,3096]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"$7,211","id":"a-spend"},{"lbl":"Ad Sales","val":"$20,991","color":"brand"},{"lbl":"ACOS","val":"34.4%","color":"amber","id":"a-tacos"},{"lbl":"ROAS","val":"2.91×","color":"amber","id":"a-roas"},{"lbl":"Impressions","val":"930.0K"},{"lbl":"Avg. CPC","val":"$1.04"}]},"overview":{"cvr":{"val":"3.7%","note":"Since Launch · Mar–Nov 2026 · 10,711 sessions","sub":"US · session conversion"}}}}};
  Object.keys(O).forEach(function (k) {
    var cur = D.dateRanges[k] || {}, incomingSec = O[k].sec, oldSec = cur.sec;
    D.dateRanges[k] = Object.assign(cur, O[k]);
    if (incomingSec) D.dateRanges[k].sec = Object.assign({}, oldSec || {}, incomingSec);
  });
  var S = {"products":{"kpisByPeriod":{"mtd":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"3","dCls":"df","d":"sold in 1–15 Dec","s":"3 of 6 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"$539","dCls":"df","d":"Magnostream Magnetic Water Descaler · Pack of 1","s":"50% of 1–15 Dec sales"},{"bar":"var(--blue)","lbl":"Units","val":"14","dCls":"df","d":"1–15 Dec","s":"14 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"$103.59","dCls":"df","d":"per unit","s":"revenue ÷ units"}]},"may":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"4","dCls":"df","d":"sold in Nov 2026","s":"4 of 6 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"$2,358","dCls":"df","d":"Magnostream Pro Magnetic Water Softener System","s":"42% of Nov 2026 sales"},{"bar":"var(--blue)","lbl":"Units","val":"55","dCls":"df","d":"Nov 2026","s":"53 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"$100.69","dCls":"df","d":"per unit","s":"revenue ÷ units"}]},"3m":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"5","dCls":"df","d":"sold in Sep–Nov 2026","s":"5 of 6 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"$6,698","dCls":"df","d":"Magnostream Pro Magnetic Water Softener System","s":"44% of Sep–Nov 2026 sales"},{"bar":"var(--blue)","lbl":"Units","val":"144","dCls":"df","d":"Sep–Nov 2026","s":"139 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"$106.43","dCls":"df","d":"per unit","s":"revenue ÷ units"}]},"6m":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"5","dCls":"df","d":"sold in Since Launch","s":"5 of 6 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"$16,977","dCls":"df","d":"Magnostream Pro Magnetic Water Softener System","s":"40% of Since Launch sales"},{"bar":"var(--blue)","lbl":"Units","val":"393","dCls":"df","d":"Since Launch","s":"373 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"$106.99","dCls":"df","d":"per unit","s":"revenue ÷ units"}]}},"tableByPeriod":{"mtd":[{"name":"United States","flag":"us","revenue":"$1,450","units":"14","orders":"14","cvr":"3.3%","cvrCls":"br","aov":"$103.59","asp":"$103.59"}],"may":[{"name":"United States","flag":"us","revenue":"$5,538","units":"55","orders":"53","cvr":"4.2%","cvrCls":"br","aov":"$104.49","asp":"$100.69"}],"3m":[{"name":"United States","flag":"us","revenue":"$15,327","units":"144","orders":"139","cvr":"3.1%","cvrCls":"br","aov":"$110.26","asp":"$106.43"}],"6m":[{"name":"United States","flag":"us","revenue":"$42,048","units":"393","orders":"373","cvr":"3.7%","cvrCls":"br","aov":"$112.73","asp":"$106.99"}]},"groupsByPeriod":{"mtd":{"all":[{"name":"Magnostream Magnetic Water Descaler · Pack of 1","asin":"B0GLT2LYKY","sales":"$539","units":9,"pct":"50%","adSpend":"$197","tacos":"36.5%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"Magnostream Pro Magnetic Water Softener System","asin":"B0GGRJKS2D","sales":"$322","units":1,"pct":"30%","adSpend":"$10","tacos":"3.2%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"Magnostream Magnetic Water Descaler · Pack of 2","asin":"B0GLPQ6YZ4","sales":"$209","units":2,"pct":"20%","adSpend":"$16","tacos":"7.5%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"}]},"may":{"all":[{"name":"Magnostream Pro Magnetic Water Softener System","asin":"B0GGRJKS2D","sales":"$2,358","units":9,"pct":"42%","adSpend":"$13","tacos":"0.6%","tacosCls":"bg","cvr":"3.9%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 1","asin":"B0GLT2LYKY","sales":"$1,790","units":33,"pct":"32%","adSpend":"$947","tacos":"52.9%","tacosCls":"br","cvr":"3.6%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 2","asin":"B0GLPQ6YZ4","sales":"$1,042","units":11,"pct":"19%","adSpend":"$44","tacos":"4.2%","tacosCls":"bg","cvr":"12.1%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 3","asin":"B0GLPWZCRV","sales":"$404","units":3,"pct":"7%","adSpend":"$51","tacos":"12.6%","tacosCls":"bg","cvr":"2.6%","cvrCls":"br","oosRate":"0%","oosCls":"bg"}]},"3m":{"all":[{"name":"Magnostream Pro Magnetic Water Softener System","asin":"B0GGRJKS2D","sales":"$6,698","units":24,"pct":"44%","adSpend":"$1,247","tacos":"18.6%","tacosCls":"ba","cvr":"1.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 1","asin":"B0GLT2LYKY","sales":"$4,228","units":83,"pct":"27%","adSpend":"$2,180","tacos":"51.6%","tacosCls":"br","cvr":"3.6%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 2","asin":"B0GLPQ6YZ4","sales":"$2,076","units":22,"pct":"13%","adSpend":"$160","tacos":"7.7%","tacosCls":"bg","cvr":"8.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 3","asin":"B0GLPWZCRV","sales":"$2,001","units":15,"pct":"13%","adSpend":"$143","tacos":"7.1%","tacosCls":"bg","cvr":"5.8%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Multi-Unit Bundle · Water Descalers","asin":"B0GH7YKPZJ","sales":"$381","units":1,"pct":"2%","adSpend":"$0","tacos":"0.0%","tacosCls":"bg","cvr":"3.2%","cvrCls":"br","oosRate":"0%","oosCls":"bg"}]},"6m":{"all":[{"name":"Magnostream Pro Magnetic Water Softener System","asin":"B0GGRJKS2D","sales":"$16,977","units":56,"pct":"40%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"1.5%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 1","asin":"B0GLT2LYKY","sales":"$13,736","units":248,"pct":"33%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"4.4%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 3","asin":"B0GLPWZCRV","sales":"$5,459","units":38,"pct":"13%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"6.7%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Magnetic Water Descaler · Pack of 2","asin":"B0GLPQ6YZ4","sales":"$5,134","units":50,"pct":"12%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"8.0%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Magnostream Multi-Unit Bundle · Water Descalers","asin":"B0GH7YKPZJ","sales":"$799","units":2,"pct":"2%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"2.0%","cvrCls":"br","oosRate":"0%","oosCls":"bg"}]}},"prevMonth":{"table":[{"name":"United States","flag":"us","revenue":"$4,785","units":"42","orders":"40","cvr":"2.6%","cvrCls":"br","aov":"$119.63","asp":"$113.93"}],"groups":{"all":[{"name":"Magnostream Pro Magnetic Water Softener System","asin":"B0GGRJKS2D","sales":"$2,778","units":10,"pct":"58%","adSpend":"$602","tacos":"21.7%","tacosCls":"ba","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"Magnostream Magnetic Water Descaler · Pack of 1","asin":"B0GLT2LYKY","sales":"$1,133","units":24,"pct":"24%","adSpend":"$641","tacos":"56.6%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"Magnostream Magnetic Water Descaler · Pack of 2","asin":"B0GLPQ6YZ4","sales":"$553","units":6,"pct":"12%","adSpend":"$40","tacos":"7.3%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"Magnostream Magnetic Water Descaler · Pack of 3","asin":"B0GLPWZCRV","sales":"$321","units":2,"pct":"7%","adSpend":"$36","tacos":"11.1%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"}]}}},"advertising":{"campaignsByPeriod":{"mtd":[{"name":"Combined Auto","type":"Sponsored Products","spend":"$155","sales":"$110","acos":"141.2%","acosCls":"br","roas":"0.71×","cpc":"$1.10","status":"Active","statusCls":"bg"},{"name":"Magnostream Variation - SP - Manual","type":"Sponsored Products","spend":"$130","sales":"$53","acos":"244.9%","acosCls":"br","roas":"0.41×","cpc":"$1.38","status":"Active","statusCls":"bg"},{"name":"Magnostream Variation - SP - PAT","type":"Sponsored Products","spend":"$20","sales":"$99","acos":"20.5%","acosCls":"bg","roas":"4.88×","cpc":"$1.19","status":"Active","statusCls":"bg"},{"name":"Magnostream Brand Defence - SP","type":"Sponsored Products","spend":"$14","sales":"$59","acos":"24.5%","acosCls":"bg","roas":"4.07×","cpc":"$0.69","status":"Active","statusCls":"bg"}],"may":[{"name":"Magnostream Variation - SP - Manual","type":"Sponsored Products","spend":"$606","sales":"$1,036","acos":"58.5%","acosCls":"ba","roas":"1.71×","cpc":"$1.59","status":"Active","statusCls":"bg"},{"name":"Combined Auto","type":"Sponsored Products","spend":"$420","sales":"$1,169","acos":"35.9%","acosCls":"ba","roas":"2.78×","cpc":"$0.92","status":"Active","statusCls":"bg"},{"name":"Magnostream Variation - SP - PAT","type":"Sponsored Products","spend":"$17","sales":"$237","acos":"7.1%","acosCls":"bg","roas":"14.09×","cpc":"$1.05","status":"Active","statusCls":"bg"},{"name":"Magnostream Brand Defence - SP","type":"Sponsored Products","spend":"$14","sales":"$0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"$0.56","status":"Active","statusCls":"bg"}],"3m":[{"name":"Combined Auto","type":"Sponsored Products","spend":"$1,381","sales":"$3,878","acos":"35.6%","acosCls":"ba","roas":"2.81×","cpc":"$1.02","status":"Active","statusCls":"bg"},{"name":"Magnostream Variation - SP - Manual","type":"Sponsored Products","spend":"$1,031","sales":"$2,312","acos":"44.6%","acosCls":"ba","roas":"2.24×","cpc":"$1.57","status":"Active","statusCls":"bg"},{"name":"MAGNO-PRO - TDS - SP - Manual - j358a8xh","type":"Sponsored Products","spend":"$764","sales":"$877","acos":"87.1%","acosCls":"br","roas":"1.15×","cpc":"$1.52","status":"Paused","statusCls":"ba"},{"name":"MAGNO-PRO - TDS - SP - Auto - j358a8xh","type":"Sponsored Products","spend":"$403","sales":"$290","acos":"139.0%","acosCls":"br","roas":"0.72×","cpc":"$0.59","status":"Paused","statusCls":"ba"},{"name":"Magnostream Variation - SP - PAT","type":"Sponsored Products","spend":"$72","sales":"$374","acos":"19.3%","acosCls":"bg","roas":"5.19×","cpc":"$1.24","status":"Active","statusCls":"bg"},{"name":"MAGNO-PRO - TDS - SP - PAT - j358a8xh","type":"Sponsored Products","spend":"$67","sales":"$0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"$3.06","status":"Paused","statusCls":"ba"},{"name":"Magnostream Brand Defence - SP","type":"Sponsored Products","spend":"$14","sales":"$0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"$0.56","status":"Active","statusCls":"bg"}]}},"inventory":{"kpis":[{"bar":"green","lbl":"In Stock","val":"5","dCls":"du","d":"products · 0 OOS","s":"stock as of 16 Dec"},{"bar":"#404935","lbl":"Units on Hand","val":"147","dCls":"df","d":"FBA total","s":"across 5 products"},{"bar":"amber","lbl":"Stock-up Watch","val":"2","dCls":"df","dColor":"amber","d":"OOS or under 60 days cover","s":"lowest cover ~43 days (Magnostream Pro Magnetic Water Softener System)"},{"bar":"green","lbl":"Buy Box (Nov)","val":"98.8%","dCls":"dd","d":"featured-offer %","s":"vs 99.6% Oct"}],"stock":[{"dot":"da","name":"Magnostream Pro Magnetic Water Softener System","note":"B0GGRJKS2D · US · sold 9 in 30 days","units":"13 units","days":"~43 days","unitsColor":"amber"},{"dot":"da","name":"Magnostream Magnetic Water Descaler · Pack of 1","note":"B0GLT2LYKY · US · sold 29 in 30 days","units":"51 units","days":"~53 days","unitsColor":"amber"},{"dot":"dg","name":"Magnostream Magnetic Water Descaler · Pack of 2","note":"B0GLPQ6YZ4 · US · sold 10 in 30 days","units":"36 units","days":"~108 days"},{"dot":"dg","name":"Magnostream Magnetic Water Descaler · Pack of 3","note":"B0GLPWZCRV · US · sold 2 in 30 days","units":"41 units","days":"~615 days"},{"dot":"dg","name":"Magnostream Multi-Unit Bundle · Water Descalers","note":"B0GH7YKPZJ · US · sold 0 in 30 days","units":"6 units","days":"—"}],"restock":[{"level":"amber","title":"Magnostream Pro Magnetic Water Softener System — stock-up soon","sub":"B0GGRJKS2D · ~43 days cover · 13 units · selling 9/30 days"},{"level":"amber","title":"Magnostream Magnetic Water Descaler · Pack of 1 — stock-up soon","sub":"B0GLT2LYKY · ~53 days cover · 51 units · selling 29/30 days"}]}}; D.sections = D.sections || {};
  Object.keys(S).forEach(function (sec) { var T = D.sections[sec] = D.sections[sec] || {};
    Object.keys(S[sec]).forEach(function (k) { T[k] = /ByPeriod$/.test(k) ? Object.assign(T[k] || {}, S[sec][k]) : S[sec][k]; }); });
  D.warehouse = {"asOf":"2026-12-15","productsTo":"2026-12-12","adsApiFrom":"2026-08-26","builtAt":"2026-12-17T14:39:24.218Z","source":"TDS Data Warehouse (BigQuery amazon_ads)"}; })();
/* WAREHOUSE-END */
