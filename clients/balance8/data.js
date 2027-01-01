/* Balance 8 — client data (window.DASHBOARD_DATA).
   ACTUALS: MerchantSpring MCP, pulled 05 Dec 2026 (channel 95589144, seller A3NEIOUENQO9V9),
   Amazon UK, native GBP. Two brands: "BrainMatter" (nootropic capsules — Cognitive + Calm, live
   since Sep 2025) and "WIRED" (sports nutrition — Creatine + 3 Electrolytes flavours + a Discovery
   Pack — first sale 29 Aug 2026).

   ⚠️ SCOPE (from 22 Nov 2026): headline KPIs, mktRows, charts, campaign mix, Products sales/units/ad spend/
   TACoS, prevMonth, the Last-Month / 3-month / MTD campaign lists, Ad Metrics tiles, Overview CVR and the whole
   Inventory page are rebuilt DAILY by the WAREHOUSE block at the end of this file, which wins over anything
   above it. The dateRanges headline fields below are the pre-warehouse October fallback and are deliberately
   not rebuilt monthly (see tools/balance8-monthly-rebake.prompt.md). The Overview health/ads/logistics cards
   are the weekly Notion routine's (config.overviewSource:'notion'). This November rebake refreshed only what it
   owns: the Amazon P&L (Nov, Sep–Nov, Dec 25–Nov 26), per-product session CVR/OOS rate (by ASIN), the
   12-month campaign list, the Buy Box bars/headline and this comment.

   ✅ Nov 2026 revenue/units CROSS-CHECK: getSalesByPeriod (£2,752.57 / 99 u) AGREES exactly with the summed
   getSalesByProduct rows (includeTax:true, FBA+FBM: £2,752.57 / 99 u) and with the warehouse (£2,753 / 99 u).
   Fourth clean cycle in a row. trafficAndConversion per-SKU orderedRevenue also ties exactly for every window
   (Sep–Nov £5,594.18 / 201 u; Dec 25–Nov 26 £14,713.85 / 477 u = the monthly getSalesByPeriod sum).

   Monthly actuals (getSalesByPeriod, interval M, GMT buckets — Europe/London is rejected for interval 'M'):
     Dec 25  £3,261.32 · 91 u · 1,105 sess · BuyBox 98.1% · spend £794.45 · adSales £1,486.80 · ACOS 53.4% · TACOS 24.4%
     Jan 26  £4,010.72 · 111 u · 1,543 sess · BuyBox 98.4% · spend £1,103.00 · adSales £2,438.13 · ACOS 45.2% · TACOS 27.5%
     Feb 26  £815.47 · 21 u · 286 sess · BuyBox 97.4% · spend £187.28 · adSales £432.25 · ACOS 43.3% · TACOS 23.0%
     Mar–Jul 26  £0 every month, all SKUs — confirmed dead period (5 months; cause not visible in MerchantSpring)
     Aug 26  £1,032.16 · 53 u · 448 sess · BuyBox 92.0% · spend £97.77 · adSales £71.64 · ACOS 136.5% · TACOS 9.5%
     Sep 26  £1,778.50 · 68 u · 1,340 sess · BuyBox 93.8% · spend £260.54 · adSales £359.31 · ACOS 72.5% · TACOS 14.6%
     Oct 26  £1,063.11 · 34 u · 680 sess · BuyBox 94.7% · spend £588.33 · adSales £549.20 · ACOS 107.1% · TACOS 55.3%
     Nov 26  £2,752.57 · 99 u · 784 sess · BuyBox 96.4% · spend £616.37 · adSales £309.78 · ACOS 199.0% · TACOS 22.4%
   (Nov 25 £2,458.70 / 62 u dropped out of the rolling 12m window this bake.)

   Nov 2026 read: revenue ▲159% MoM (£1,063 → £2,753) but £1,679 / 60 u of it is WIRED Electrolytes Melon Ice +
   Citrus Lime (30 u each, FBA) — Vine units per the 30 Nov Account Health Review, settled with −£1,747 of
   promotions. Excluding them, revenue was £1,073 / 39 u (flat vs Oct). Ad efficiency worsened: spend £616 for
   £310 attributed sales (ACOS 199%, ROAS 0.50×); BrainMatter Calm £427 spend → £203 ad sales (ACOS 210%) and
   Creatine £111 → £60. Berry Fusion: £0 sales again (last sale 17 Sep) on £23 of spend. Buy Box 96.4% (Oct 94.7%).
   P&L Nov (settled): net rev £802 · expenses £1,178 · profit −£376 (−46.9%; Oct −£256) — third settled loss month.

   NOTE: the shared app.js trend-chart axis formatter (moneyK) hardcodes '€' — KPI cards/tables here
   are all in £, but the two trend-chart Y-axes will display '€' until the template adds a currency
   option (same known limitation noted in NKV's/Abimax's data.js).

   No ad budget/forecast sheet exists for Balance 8, so the Advertising budgets/forecast cards are omitted (not
   fabricated) and the market-spend table shows "No budget set" rather than an invented target. */
window.DASHBOARD_DATA = {
  dateRanges: {
  // ===== Last Month — pre-warehouse October 2026 fallback (the WAREHOUSE block overrides it with November) =====
  'may': {
    label: 'October 2026', shortLabel: 'Oct 2026',
    rev: '£1,063', revD: '▼ 40.2% vs Sep', revC: 'dd', revS: 'vs £1,779 Sep · WIRED sales slowed to £50',
    adSales: '£549', adSalesD: '51.7% of revenue', adSalesC: 'df', adSalesS: '£588 spend → £549 ad sales',
    tacos: '55.3%', tacosD: '▲ 40.7pp vs Sep (14.6%)', tacosC: 'dd', tacosS: 'Target <15%',
    roas: '0.93×', roasD: '▼ from 1.38× Sep', roasC: 'dd', roasS: '34 units · ASP £31.27',
    spend: '£588', spendD: '▲ 125.8% vs Sep (£261)', spendC: 'dd', spendS: 'vs £261 Sep',
    tacosAd: '55.3%', tacosAdD: '▲ 40.7pp vs Sep (14.6%)', tacosAdC: 'dd', tacosAdS: 'Target <15%',
    roasAd: '0.93×', roasAdD: 'ACOS 107.1%', roasAdC: 'dd', roasAdS: '£1,063 revenue',
    aov: '£31.27', aovD: 'ASP (per unit)', aovC: 'du', aovS: '34 units Oct — no order-count field exposed, see note',
    mktRows: [
      ['Amazon UK','gb','—','£588','bb','No budget set','£1,063','br','55.3%'],
      ['Total UK',null,'—','£588','bb','No budget set','£1,063','br','55.3%']
    ],
    revBreakChart: { max: 2000, yTicks: ['£2k','£1.5k','£1k','£500','£0'], xLabels: ['Oct'],
      series: [ { color:'#404935', values:[549] }, { color:'#a7ab90', values:[514] } ],
      legend: [ { name:'Ad sales', color:'#404935' }, { name:'Organic', color:'#a7ab90' } ] },
    revChart: { max:2000, yTicks:['£2k','£1.5k','£1k','£500','£0'], xLabels:['May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[0,0,0,1032,1779,1063],main:true,area:true}, {color:'#a7ab90',values:[0,0,0,98,261,588],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    adChart: { max:2000, yTicks:['£2k','£1.5k','£1k','£500','£0'], xLabels:['May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[0,0,0,1032,1779,1063],main:true,area:true}, {color:'#a7ab90',values:[0,0,0,98,261,588],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:100,sales:'£549',acos:'107.1%'} ] },
  },
  // ===== Last 3 Months — headline fields are the pre-warehouse Aug–Oct fallback; sec.pnl below is Sep–Nov =====
  '3m': {
    label: 'Aug–Oct 2026', shortLabel: 'Aug–Oct 2026',
    rev: '£3,874', revD: '3-month total', revC: 'df', revS: 'Aug £1,032 · Sep £1,779 · Oct £1,063',
    adSales: '£980', adSalesD: '3-month total', adSalesC: 'df', adSalesS: '25.3% of revenue',
    tacos: '24.4%', tacosD: '3-month blended', tacosC: 'dd', tacosS: 'Target <15%',
    roas: '1.04×', roasD: '3-month avg', roasC: 'df', roasS: 'ad activity Aug–Oct',
    spend: '£947', spendD: '3-month total', spendC: 'df', spendS: 'Aug £98 · Sep £261 · Oct £588',
    tacosAd: '24.4%', tacosAdD: '3-month blended', tacosAdC: 'dd', tacosAdS: 'Target <15%',
    roasAd: '1.04×', roasAdD: '3-month avg', roasAdC: 'df', roasAdS: '£3,874 revenue',
    aov: '£24.99', aovD: '3-month ASP', aovC: 'df', aovS: '155 units total',
    mktRows: [
      ['Amazon UK','gb','—','£947','bb','No budget set','£3,874','ba','24.4%'],
      ['Total UK',null,'—','£947','bb','No budget set','£3,874','ba','24.4%']
    ],
    revBreakChart: { max: 2000, yTicks: ['£2k','£1.5k','£1k','£500','£0'], xLabels: ['Aug','Sep','Oct'],
      series: [ { color:'#404935', values:[72,359,549] }, { color:'#a7ab90', values:[960,1420,514] } ],
      legend: [ { name:'Ad sales', color:'#404935' }, { name:'Organic', color:'#a7ab90' } ] },
    revChart: { max:2000, yTicks:['£2k','£1.5k','£1k','£500','£0'], xLabels:['Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[1032,1779,1063],main:true,area:true}, {color:'#a7ab90',values:[98,261,588],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    adChart: { max:2000, yTicks:['£2k','£1.5k','£1k','£500','£0'], xLabels:['Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[1032,1779,1063],main:true,area:true}, {color:'#a7ab90',values:[98,261,588],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:100,sales:'£980',acos:'96.6%'} ] },
    // Amazon P&L for this window (Sep+Oct+Nov settled, each pulled 5 Dec 2026 and summed — see sections.pnl note on basis).
    sec: { pnl: {
      summary: [{val:'£2,041',lbl:'Net Revenue',color:'brand'},{val:'£2,933',lbl:'Total Costs',color:'red'},{val:'-£892',lbl:'Net Profit',color:'red'}],
      margin: { pct:'-43.7%', pctColor:'red', note:'Sep–Nov 2026 (3-month) · financial basis (MerchantSpring, settled) · UK channel · COGS not configured', rows:[
        {lbl:'Net Revenue',val:'£2,041'},
        {lbl:'Advertising',val:'-£1,295',color:'red'},
        {lbl:'Selling & Shipping Fees',val:'-£1,639',color:'red'},
        {lbl:'COGS (not yet configured)',val:'£0',color:'red'},
        {lbl:'Net Profit',val:'-£892',color:'red',strong:true}
      ] },
      mkt: [
        {name:'United Kingdom',flag:'gb',revenue:'£2,041',adspend:'£1,295',net:'-£892',netColor:'red',margin:'-43.7%',marginCls:'br'}
      ],
      statement: {
        fixedLabel: 'Sep–Nov 2026 (3-month) · financial basis (MerchantSpring, settled)',
        caveat: 'Settled (cash) basis — Amazon settles orders on a ~2-week lag and bills ad spend in arrears, so the latest weeks are understated until settlement completes (settled ad spend £1,295 vs £1,467 in the ad console). COGS is not configured in MerchantSpring (£0 shown), so real profit is lower once product cost is entered.',
        groups:[
            { header:'Income', rows:[
              {lbl:'Product sales (ex-VAT)',amount:'£5,753',pct:'281.9%',unit:'£28.62'},
              {lbl:'Promotions & discounts',amount:'-£3,775',pct:'-185.0%',unit:'-£18.78'},
              {lbl:'Reimbursements & other income',amount:'£62',pct:'3.1%',unit:'£0.31'},
              {lbl:'Net revenue',amount:'£2,041',pct:'100.0%',unit:'£10.15',total:true}
            ] },
            { header:'Expenses', rows:[
              {lbl:'Advertising (settlement)',amount:'£1,295',pct:'63.4%',unit:'£6.44'},
              {lbl:'Selling fees',amount:'£866',pct:'42.5%',unit:'£4.31'},
              {lbl:'Shipping & fulfilment fees',amount:'£772',pct:'37.8%',unit:'£3.84'},
              {lbl:'Cost of goods (not configured)',amount:'£0',pct:'0.0%',unit:'£0.00'},
              {lbl:'Total expenses',amount:'£2,933',pct:'143.7%',unit:'£14.59',total:true}
            ] },
            { header:'Profit', rows:[
              {lbl:'PROFIT',amount:'-£892',pct:'-43.7%',unit:'-£4.44',total:true,profit:true},
              {lbl:'Profit %',amount:'-43.7%',accent:'red'}
            ] },
            { header:'Metrics', rows:[
              {lbl:'TACOS % (console)',amount:'26.2%'},
              {lbl:'Ad spend (console)',amount:'£1,467'}
            ] }
        ]
      }
    } },
  },
  // ===== Last 12 Months — headline fields are the pre-warehouse Nov 25–Oct 26 fallback; sec.pnl below is Dec 25–Nov 26 =====
  '12m': {
    label: 'Nov 2025 – Oct 2026', shortLabel: 'Last 12 Months',
    rev: '£14,420', revD: '12-month total', revC: 'df', revS: 'Jan 26 peak £4,011 · Mar–Jul 26 £0',
    adSales: '£6,642', adSalesD: '12-month total', adSalesC: 'df', adSalesS: '46.1% of revenue',
    tacos: '25.8%', tacosD: '12-month blended', tacosC: 'dd', tacosS: 'Target <15%',
    roas: '1.78×', roasD: '12-month avg', roasC: 'dd', roasS: '440 units total',
    spend: '£3,724', spendD: '12-month total', spendC: 'df', spendS: 'concentrated Nov 25–Feb 26 and Oct 26',
    tacosAd: '25.8%', tacosAdD: '12-month blended', tacosAdC: 'dd', tacosAdS: 'Target <15%',
    roasAd: '1.78×', roasAdD: '12-month avg', roasAdC: 'dd', roasAdS: '£14,420 revenue',
    aov: '£32.77', aovD: '12-month ASP', aovC: 'df', aovS: '440 units total',
    mktRows: [
      ['Amazon UK','gb','—','£3,724','bb','No budget set','£14,420','ba','25.8%'],
      ['Total UK',null,'—','£3,724','bb','No budget set','£14,420','ba','25.8%']
    ],
    revBreakChart: { max: 4000, yTicks: ['£4k','£3k','£2k','£1k','£0'], xLabels: ['Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'],
      series: [ { color:'#404935', values:[1305,1487,2438,432,0,0,0,0,0,72,359,549] }, { color:'#a7ab90', values:[1154,1774,1573,383,0,0,0,0,0,960,1420,514] } ],
      legend: [ { name:'Ad sales', color:'#404935' }, { name:'Organic', color:'#a7ab90' } ] },
    revChart: { max:4000, yTicks:['£4k','£3k','£2k','£1k','£0'], xLabels:['Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[2459,3261,4011,815,0,0,0,0,0,1032,1779,1063],main:true,area:true}, {color:'#a7ab90',values:[693,794,1103,187,0,0,0,0,0,98,261,588],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    adChart: { max:4000, yTicks:['£4k','£3k','£2k','£1k','£0'], xLabels:['Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'], xHighlight:'#404935',
      series:[ {color:'#404935',values:[2459,3261,4011,815,0,0,0,0,0,1032,1779,1063],main:true,area:true}, {color:'#a7ab90',values:[693,794,1103,187,0,0,0,0,0,98,261,588],dash:true} ],
      legend:[ {name:'Revenue',color:'#404935'}, {name:'Ad Spend',color:'#a7ab90'} ] },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:100,sales:'£6.6k',acos:'56.1%'} ] },
    // Amazon P&L for this window (Dec 2025–Nov 2026 settled, each month pulled 5 Dec 2026 and summed — see sections.pnl note on basis).
    sec: { pnl: {
      summary: [{val:'£9,302',lbl:'Net Revenue',color:'brand'},{val:'£7,183',lbl:'Total Costs',color:'red'},{val:'£2,120',lbl:'Net Profit',color:'green'}],
      margin: { pct:'22.8%', pctColor:'amber', note:'Dec 2025 – Nov 2026 (12-month) · financial basis (MerchantSpring, settled) · UK channel · COGS not configured', rows:[
        {lbl:'Net Revenue',val:'£9,302'},
        {lbl:'Advertising',val:'-£3,744',color:'red'},
        {lbl:'Selling & Shipping Fees',val:'-£3,433',color:'red'},
        {lbl:'COGS (not yet configured)',val:'£0',color:'red'},
        {lbl:'Other adjustments',val:'-£5',color:'red'},
        {lbl:'Net Profit',val:'£2,120',color:'green',strong:true}
      ] },
      mkt: [
        {name:'United Kingdom',flag:'gb',revenue:'£9,302',adspend:'£3,744',net:'£2,120',netColor:'green',margin:'22.8%',marginCls:'ba'}
      ],
      statement: {
        fixedLabel: 'Dec 2025 – Nov 2026 (12-month) · financial basis (MerchantSpring, settled)',
        caveat: 'Settled (cash) basis — Amazon settles orders on a ~2-week lag and bills ad spend in arrears, so the latest weeks are understated until settlement completes (settled ad spend £3,744 vs £3,648 in the ad console). COGS is not configured in MerchantSpring (£0 shown), so real profit is lower once product cost is entered.',
        groups:[
            { header:'Income', rows:[
              {lbl:'Product sales (ex-VAT)',amount:'£13,425',pct:'144.3%',unit:'£28.14'},
              {lbl:'Refunds & returns',amount:'-£276',pct:'-3.0%',unit:'-£0.58'},
              {lbl:'Promotions & discounts',amount:'-£4,209',pct:'-45.2%',unit:'-£8.82'},
              {lbl:'Reimbursements & other income',amount:'£363',pct:'3.9%',unit:'£0.76'},
              {lbl:'Net revenue',amount:'£9,302',pct:'100.0%',unit:'£19.50',total:true}
            ] },
            { header:'Expenses', rows:[
              {lbl:'Advertising (settlement)',amount:'£3,744',pct:'40.2%',unit:'£7.85'},
              {lbl:'Selling fees',amount:'£1,788',pct:'19.2%',unit:'£3.75'},
              {lbl:'Shipping & fulfilment fees',amount:'£1,646',pct:'17.7%',unit:'£3.45'},
              {lbl:'Cost of goods (not configured)',amount:'£0',pct:'0.0%',unit:'£0.00'},
              {lbl:'Refund/return handling',amount:'£5',pct:'0.1%',unit:'£0.01'},
              {lbl:'Total expenses',amount:'£7,183',pct:'77.2%',unit:'£15.06',total:true}
            ] },
            { header:'Profit', rows:[
              {lbl:'PROFIT',amount:'£2,120',pct:'22.8%',unit:'£4.44',total:true,profit:true},
              {lbl:'Profit %',amount:'22.8%',accent:'green'}
            ] },
            { header:'Metrics', rows:[
              {lbl:'TACOS % (console)',amount:'24.8%'},
              {lbl:'Ad spend (console)',amount:'£3,648'}
            ] }
        ]
      }
    } },
  },
  },

  // ---- Deep-page content (rendered once at boot; rebake-owned parts = November 2026 snapshot, 5 Dec 2026) ----
  sections: {
    overview: {
      // Placeholder scope board — no project-tracker Google Sheet supplied yet for Balance 8 (see
      // config.js dataSource comment). Built from what MerchantSpring itself shows, NOT a real
      // client-side tracker. Replace once tools/balance8-sheet-proxy.gs is deployed.
      tasksSpec: { badge: '4 in progress', items: [
        {text:'Confirm root cause of Mar–Jul 2026 sales gap', sub:'Overview · Upcoming'},
        {text:'Review promotion depth — £1,200 of discounts on £1,842 gross sales in Sep', sub:'Pricing · Upcoming'},
        {text:'Stock-up WIRED Electrolytes Berry Fusion (FBA) — 41 units, 31 sold in Sep', sub:'Supply · Upcoming'},
        {text:'Fix BrainMatter Calm ads — ACOS 111% in Sep', sub:'Advertising · Upcoming', active:false}
      ] },
      flagsSpec: { badge: '3 in progress', items: [
        {level:'amber', title:'Mar–Jul 2026 sales gap — 5 months at £0', sub:'Confirmed via per-SKU pull, not a reporting gap · cause unclear'},
        {level:'amber', title:'Heavy promotions — 65% of gross sales discounted', sub:'Sep net profit +£45 (8.4% margin) before COGS · £1,200 promotions vs £1,842 gross'},
        {level:'amber', title:'WIRED Berry Fusion — fast seller, thin stock', sub:'B0HD7RFZN4 · 41 units · 31 sold in Sep (~40 days at Sep rate)'}
      ] },
      completedSpec: { badge: '3 completed', items: [
        {text:'WIRED Electrolytes flavours now selling — £1,098 in Sep', sub:'Completed · Sep 2026 — Berry Fusion £975, Melon Ice + Citrus Lime £123'},
        {text:'Sep revenue £1,779 — up 72% on Aug', sub:'Completed · Sep 2026'},
        {text:'7 ASINs live, 0 suppressed / 0 OOS', sub:'Completed'}
      ] },
      // Buy Box (rebake-owned). Headline % = MerchantSpring getSalesByPeriod buyboxWinPercentage (GMT monthly buckets;
      // 3m/12m session-weighted across the window's trading months). Per-brand bars are now REAL per-ASIN Buy Box %s from
      // the trafficAndConversion report (view 'skus', pulled 5 Dec 2026), session-weighted within each brand group.
      // The stale month-to-date entry ("vs 1–28 Oct") was removed this bake: MTD now falls back to the static November
      // bars below until a month-to-date Buy Box source exists (the warehouse doesn't build one for Balance 8).
      buyBox: [
        {label:'BrainMatter Cognitive',pct:98,color:'green'},
        {label:'BrainMatter Calm',pct:99,color:'green'},
        {label:'WIRED Electrolytes',pct:97,color:'green'},
        {label:'WIRED Creatine + Discovery Pack',pct:94,color:'green'}
      ],
      buyBoxHeadline: { pctTxt:'96.4%', delta:'▲ 1.7pp vs Oct', deltaCls:'du' },
      // 3m/12m have no clean prior-window comparison (Mar–Jul 2026 was a confirmed £0 dead period) so delta is omitted.
      buyBoxByPeriod: {
        may: { all: { pct:96.4, pctTxt:'96.4%', delta:'▲ 1.7pp vs Oct', deltaCls:'du', bars:[
          {label:'BrainMatter Cognitive',pct:98,color:'green'}, {label:'BrainMatter Calm',pct:99,color:'green'}, {label:'WIRED Electrolytes',pct:97,color:'green'}, {label:'WIRED Creatine + Discovery Pack',pct:94,color:'green'}
        ] } },
        '3m': { all: { pct:94.7, pctTxt:'94.7%', bars:[
          {label:'BrainMatter Cognitive',pct:97,color:'green'}, {label:'BrainMatter Calm',pct:98,color:'green'}, {label:'WIRED Electrolytes',pct:93,color:'green'}, {label:'WIRED Creatine + Discovery Pack',pct:94,color:'green'}
        ] } },
        '12m': { all: { pct:96.2, pctTxt:'96.2%', bars:[
          {label:'BrainMatter Cognitive',pct:97,color:'green'}, {label:'BrainMatter Calm',pct:98,color:'green'}, {label:'WIRED Electrolytes',pct:92,color:'green'}, {label:'WIRED Creatine + Discovery Pack',pct:94,color:'green'}
        ] } }
      },
      cvr: { val:'5.0%', note:'October 2026 · 680 sessions', sub:'UK · session conversion' },
      // ---- Overview cards — baked WEEKLY (config.overviewSource:'notion'; runbook tools/weekly-overview.routine.md) ----
      // First baked 12 Oct 2026 (review used as approved for this run by Ryan's instruction). The sheet-era
      // tasksSpec / flagsSpec / completedSpec above are ignored while overviewSource is 'notion'.
      // healthMgmtSpec ← "Balance 8 — Client Notes (dashboard & reports)" task › Account Health (Approved — Solei, 16 Dec 2026; based on the 14 Dec 2026 Account Health Review);
      //                  no ✅ Healthy line this week (removed in the approved notes: UK on-time delivery 🔴).
      // adsStrategySpec ← same task › Advertising (fixed format: Overall, Best seller, Conversion, Flags, Budget + 2 Done).
      // stockWarn      ← warehouse stock (sections.inventory.restock, stock as of 30 Dec 2026; thresholds < 14 / < 30 days). Runbook change 3 Dec 2026.
      //                  24 & 31 Dec runs: Client Notes Awaiting Solei → health and ads cards unchanged (last approved 16 Dec).
      //                  31 Dec run: no OOS, nothing under 30 days cover.
      healthMgmtSpec: { badge:'2 open', subLabel:'Weekly review · 14 Dec 2026', items:[
        {level:'red',title:'UK — Account Health',sub:'In progress · on-time delivery on seller-shipped orders is 50% (4 of 8 units, 14 days), below Amazon\'s 90% target; these orders are under review'},
        {level:'amber',title:'UK — Sales',sub:'In progress · Berry Fusion still has no sales since September; an image refresh is next'},
        {level:'green',title:'UK — weekly sales back to the normal level',sub:'Done 14 Dec · 9 units, 6–12 Dec'},
        {level:'green',title:'UK — WIRED Creatine back at its £17.99 sale price',sub:'Done 7 Dec'}
      ] },
      adsStrategySpec: { badge:'Launch phase', subLabel:'Weekly review · 15 Dec 2026', items:[
        {level:'amber',title:'UK — Flags',sub:'In progress · BrainMatter Calm ad spend is above sales from ads (189%, 4 weeks to 1 Dec). WIRED ads stay on to 31 Dec, as agreed'},
        {level:'muted',title:'UK — Overall',sub:'TACoS 20.9% (4 weeks to 1 Dec) against a 30% launch ceiling (to 31 Jan); kept low by fully discounted WIRED electrolyte orders in November'},
        {level:'muted',title:'UK — Best seller',sub:'BrainMatter Calm, £386 from 13 units (14 Nov–13 Dec, incl. VAT)'},
        {level:'muted',title:'UK — Conversion',sub:'5.0% UK session conversion (October 2026, 680 sessions)'},
        {level:'muted',title:'UK — Budget',sub:'December budget £450; £176 spent (1–14 Dec)'},
        {level:'green',title:'UK — WIRED Creatine ads given a lower cost target',sub:'Done 4 Dec'},
        {level:'green',title:'UK — WIRED Creatine bid lowered on its main search term',sub:'Done 3 Dec'}
      ] },
      stockWarn: { title:'&#128230; Logistics &amp; Operations', badge:'All in stock', subLabel:'Stock · UK FBA stock · 30 Dec 2026', items:[
        {level:'green',title:'No stock-up needed',sub:'every selling product has 30+ days of cover · stock as of 30 Dec'}
      ] }
    },
    // Amazon P&L — ACTIVE (un-gated Oct 2026, see config.js hiddenPages). Basis: getStoreProfitAndLoss,
    // profitabilityView 'settled', includeTax:false (so Product sales is ex-VAT and the Income lines
    // foot exactly to Net revenue — asserted for every month this bake), pulled per month (endpoint is ~31-day
    // capped, Europe/London) and summed for the multi-month windows. sections.pnl = Last Month (Nov 2026);
    // dateRanges['3m'|'12m'].sec.pnl = the other windows. COGS is NOT configured in MerchantSpring (£0) so
    // profit/margin are overstated vs true profit. Per-unit figures divide by order-date units (Nov 99 · 3m 201 · 12m 477).
    // Monthly settled net (rev − exp), pulled 5 Dec 2026: Dec +1,175 · Jan +1,000 · Feb +914 · Mar −142 · Apr +67 ·
    // May–Jul ~£0 · Aug −1 · Sep −260 · Oct −256 · Nov −376 (Nov: settled net LOSS — promotions −£1,747 on £2,527 of
    // ex-VAT sales, i.e. the 60 Vine units, plus £620 ad spend).
    pnl: {
      summary: [{val:'£802',lbl:'Net Revenue',color:'brand'},{val:'£1,178',lbl:'Total Costs',color:'red'},{val:'-£376',lbl:'Net Profit',color:'red'}],
      margin: { pct:'-46.9%', pctColor:'red', note:'November 2026 (30-day) · financial basis (MerchantSpring, settled) · UK channel · COGS not configured', rows:[
        {lbl:'Net Revenue',val:'£802'},
        {lbl:'Advertising',val:'-£620',color:'red'},
        {lbl:'Selling & Shipping Fees',val:'-£557',color:'red'},
        {lbl:'COGS (not yet configured)',val:'£0',color:'red'},
        {lbl:'Net Profit',val:'-£376',color:'red',strong:true}
      ] },
      mkt: [
        {name:'United Kingdom',flag:'gb',revenue:'£802',adspend:'£620',net:'-£376',netColor:'red',margin:'-46.9%',marginCls:'br'}
      ],
      statement: {
        fixedLabel: 'November 2026 (1–30) · financial basis (MerchantSpring, settled)',
        caveat: 'Settled (cash) basis — Amazon settles orders on a ~2-week lag and bills ad spend in arrears, so the latest weeks are understated until settlement completes (settled ad spend £620 vs £616 in the ad console). COGS is not configured in MerchantSpring (£0 shown), so real profit is lower once product cost is entered.',
        groups:[
            { header:'Income', rows:[
              {lbl:'Product sales (ex-VAT)',amount:'£2,527',pct:'315.3%',unit:'£25.53'},
              {lbl:'Promotions & discounts',amount:'-£1,747',pct:'-218.0%',unit:'-£17.65'},
              {lbl:'Reimbursements & other income',amount:'£21',pct:'2.7%',unit:'£0.22'},
              {lbl:'Net revenue',amount:'£802',pct:'100.0%',unit:'£8.10',total:true}
            ] },
            { header:'Expenses', rows:[
              {lbl:'Advertising (settlement)',amount:'£620',pct:'77.4%',unit:'£6.26'},
              {lbl:'Selling fees',amount:'£212',pct:'26.4%',unit:'£2.14'},
              {lbl:'Shipping & fulfilment fees',amount:'£346',pct:'43.1%',unit:'£3.49'},
              {lbl:'Cost of goods (not configured)',amount:'£0',pct:'0.0%',unit:'£0.00'},
              {lbl:'Total expenses',amount:'£1,178',pct:'146.9%',unit:'£11.89',total:true}
            ] },
            { header:'Profit', rows:[
              {lbl:'PROFIT',amount:'-£376',pct:'-46.9%',unit:'-£3.80',total:true,profit:true},
              {lbl:'Profit %',amount:'-46.9%',accent:'red'}
            ] },
            { header:'Metrics', rows:[
              {lbl:'TACOS % (console)',amount:'22.4%'},
              {lbl:'Ad spend (console)',amount:'£616'}
            ] }
        ]
      }
    },
    advertising: {
      // Oct 2026 channel ad totals (MerchantSpring channel report, UK, GBP): spend £588.33 · ad sales
      // £549.20 → ACOS 107.1% · ROAS 0.93×. Per-SKU rows below are the real MerchantSpring per-product
      // figures for Oct (spend £598.61 / sales £494.28 — per-SKU spend is £10 ABOVE the channel total
      // because the per-product pull is bucketed Europe/London vs GMT for the channel monthly report; over
      // 3m/12m the two agree exactly). The "other / unattributed" row therefore carries only the ad sales
      // not attributed to a SKU (£54.92), with £0 spend. WIRED ran £52 of spend with £0 attributed sales.
      //
      // campaignsByPeriod: period-aware (app.js checks campaignsByPeriod[currentPeriod] first). may/3m/mtd are built
      //   daily by the WAREHOUSE block (Ads API history from mid-Aug 2026). 12m (Dec 2025–Nov 2026) is rebake-owned:
      //   MerchantSpring getAdvertisingCampaigns (GBP), pulled in three windows (6-month cap; Apr–Jul returned no
      //   campaigns), merged by campaign ID (the two Auto campaigns were renamed from "… - TDS - SP - Auto - …").
      //   Spend £3,647.74 / ad sales £5,647.11 = MerchantSpring channel totals for the window exactly. "- XCTD" suffix dropped.
      //   (The metrics/campaigns flat fields above are the pre-warehouse October fallback.)
      metrics: [
        {lbl:'Total Spend',  val:'£588', id:'a-spend'},
        {lbl:'Ad Sales',     val:'£549', color:'brand'},
        {lbl:'ACOS',         val:'107.1%',  color:'red', id:'a-tacos'},
        {lbl:'ROAS',         val:'0.93×',  color:'red', id:'a-roas'},
        {lbl:'Impressions',  val:'67.4K'},
        {lbl:'Avg. CPC',     val:'£2.06'}
      ],
      campaigns: [
        {name:'UK · BrainMatter Calm — SP',type:'Sponsored Products',spend:'£374',sales:'£330',acos:'113.5%',acosCls:'br',roas:'0.88×',cpc:'£2.38',status:'Active',statusCls:'bg'},
        {name:'UK · BrainMatter Cognitive — SP',type:'Sponsored Products',spend:'£173',sales:'£165',acos:'104.7%',acosCls:'br',roas:'0.95×',cpc:'£1.69',status:'Active',statusCls:'bg'},
        {name:'UK · WIRED Creatine — SP',type:'Sponsored Products',spend:'£25',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.70',status:'Active',statusCls:'bg'},
        {name:'UK · WIRED Berry Fusion — SP',type:'Sponsored Products',spend:'£18',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.36',status:'Active',statusCls:'bg'},
        {name:'UK · WIRED Discovery Pack — SP',type:'Sponsored Products',spend:'£9',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.26',status:'Active',statusCls:'bg'},
        {name:'UK · Other / unattributed (channel remainder)',type:'Sponsored Products',spend:'£0',sales:'£55',acos:'—',acosCls:'bg',roas:'—',cpc:'—',status:'Active',statusCls:'bg'}
      ],
      campaignsByPeriod: {
        may: [
          {name:'UK · BrainMatter Calm — SP',type:'Sponsored Products',spend:'£374',sales:'£330',acos:'113.5%',acosCls:'br',roas:'0.88×',cpc:'£2.38',status:'Active',statusCls:'bg'},
          {name:'UK · BrainMatter Cognitive — SP',type:'Sponsored Products',spend:'£173',sales:'£165',acos:'104.7%',acosCls:'br',roas:'0.95×',cpc:'£1.69',status:'Active',statusCls:'bg'},
          {name:'UK · WIRED Creatine — SP',type:'Sponsored Products',spend:'£25',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.70',status:'Active',statusCls:'bg'},
          {name:'UK · WIRED Berry Fusion — SP',type:'Sponsored Products',spend:'£18',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.36',status:'Active',statusCls:'bg'},
          {name:'UK · WIRED Discovery Pack — SP',type:'Sponsored Products',spend:'£9',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.26',status:'Active',statusCls:'bg'},
          {name:'UK · Other / unattributed (channel remainder)',type:'Sponsored Products',spend:'£0',sales:'£55',acos:'—',acosCls:'bg',roas:'—',cpc:'—',status:'Active',statusCls:'bg'}
        ],
        '3m': [
          {name:'UK · BrainMatter Calm — SP',type:'Sponsored Products',spend:'£543',sales:'£493',acos:'110.0%',acosCls:'br',roas:'0.91×',cpc:'£1.85',status:'Active',statusCls:'bg'},
          {name:'UK · BrainMatter Cognitive — SP',type:'Sponsored Products',spend:'£311',sales:'£312',acos:'99.7%',acosCls:'br',roas:'1.00×',cpc:'£1.56',status:'Active',statusCls:'bg'},
          {name:'UK · WIRED Creatine — SP',type:'Sponsored Products',spend:'£48',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.50',status:'Active',statusCls:'bg'},
          {name:'UK · WIRED Berry Fusion — SP',type:'Sponsored Products',spend:'£30',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.23',status:'Active',statusCls:'bg'},
          {name:'UK · WIRED Discovery Pack — SP',type:'Sponsored Products',spend:'£16',sales:'£0',acos:'—',acosCls:'br',roas:'0.0×',cpc:'£1.13',status:'Active',statusCls:'bg'},
          {name:'UK · Other / unattributed (channel remainder)',type:'Sponsored Products',spend:'£0',sales:'£175',acos:'—',acosCls:'bg',roas:'—',cpc:'—',status:'Active',statusCls:'bg'}
        ],
        '12m': [
          {name:'BM Cognitive - SP - Auto',type:'Sponsored Products',spend:'£1,263',sales:'£2,206',acos:'57.3%',acosCls:'ba',roas:'1.75×',cpc:'£1.00',status:'Active',statusCls:'bg'},
          {name:'BM Calm - SP - Auto',type:'Sponsored Products',spend:'£1,179',sales:'£2,476',acos:'47.6%',acosCls:'ba',roas:'2.10×',cpc:'£1.08',status:'Active',statusCls:'bg'},
          {name:'BM Calm - SP - Manual',type:'Sponsored Products',spend:'£733',sales:'£560',acos:'130.8%',acosCls:'br',roas:'0.76×',cpc:'£2.93',status:'Active',statusCls:'bg'},
          {name:'BM Cognitive - SP - PAT',type:'Sponsored Products',spend:'£237',sales:'£345',acos:'68.7%',acosCls:'br',roas:'1.46×',cpc:'£2.18',status:'Active',statusCls:'bg'},
          {name:'Creatine Push - SP - KB_0 Manual',type:'Sponsored Products',spend:'£90',sales:'£60',acos:'150.9%',acosCls:'br',roas:'0.66×',cpc:'£2.38',status:'Active',statusCls:'bg'},
          {name:'WRD 3in1 Electrolytes (multi) - SP - Auto',type:'Sponsored Products',spend:'£65',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£1.28',status:'Active',statusCls:'bg'},
          {name:'WRD Creatine Sachets - SP - Auto',type:'Sponsored Products',spend:'£58',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£1.58',status:'Active',statusCls:'bg'},
          {name:'WRD Creatine Sachets - SP - Manual',type:'Sponsored Products',spend:'£10',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£1.45',status:'Active',statusCls:'bg'},
          {name:'BM WIRED Brand Defence - SP - Default Manual',type:'Sponsored Products',spend:'£4',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£0.87',status:'Active',statusCls:'bg'},
          {name:'BM Cognitive - SP - Manual',type:'Sponsored Products',spend:'£4',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£0.89',status:'Active',statusCls:'bg'},
          {name:'WRD 3in1 Electrolytes (multi) - SP - Manual',type:'Sponsored Products',spend:'£2',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£1.98',status:'Active',statusCls:'bg'},
          {name:'WRD 3in1 Electrolytes (multi) - SP - PAT',type:'Sponsored Products',spend:'£1',sales:'£0',acos:'—',acosCls:'bb',roas:'0.00×',cpc:'£1.10',status:'Active',statusCls:'bg'}
        ]
      }
    },
    inventory: {
      // Real FBA stock snapshot from the MerchantSpring product report (qty + days-cover per ASIN,
      // 05 Nov 2026). All 7 selling ASINs are in stock, 0 OOS. No SKU is on stock-up watch: Calm has the
      // lowest cover (~152 days MerchantSpring) and WIRED Berry Fusion (41 units) made no sales in Oct.
      // No dispatch-rate source → the Dispatch card auto-hides (app.js).
      kpis: [
        {bar:'green',lbl:'In Stock',val:'7',dCls:'du',d:'ASINs · 0 OOS',s:'all listings live'},
        {bar:'#404935',lbl:'Units on Hand',val:'430',dCls:'df',d:'FBA total',s:'across 7 SKUs'},
        {bar:'green',lbl:'Stock-up Watch',val:'0',dCls:'du',d:'none flagged',s:'lowest cover ~152 days (Calm)'},
        {bar:'green',lbl:'Buy Box (Oct)',val:'94.7%',dCls:'du',d:'▲ 0.9pp vs Sep',s:'channel rate'}
      ],
      stock: [
        {dot:'dg',name:'BrainMatter Calm',note:'B0DS8X7RH8 · UK · sold 16 in Oct',units:'76 units',days:'~152 days'},
        {dot:'dg',name:'BrainMatter Cognitive',note:'B0DS8V2T97 · UK · sold 15 in Oct',units:'80 units',days:'~200 days'},
        {dot:'dg',name:'WIRED Electrolytes — Berry Fusion',note:'B0HD7RFZN4 · UK · no Oct sales',units:'41 units',days:'— (no Oct sales)'},
        {dot:'dg',name:'WIRED Pure Creatine Monohydrate',note:'B0HD7ZKMZZ · UK · sold 2 in Oct',units:'37 units',days:'~555 days'},
        {dot:'dg',name:'WIRED Electrolytes Discovery Pack',note:'B0HD7XTQ3H · UK · sold 1 in Oct',units:'56 units',days:'~1,461 days (MS cap)'},
        {dot:'dg',name:'WIRED Electrolytes — Melon Ice',note:'B0HD7JBLVY · UK · no Oct sales',units:'70 units',days:'— (no Oct sales)'},
        {dot:'dg',name:'WIRED Electrolytes — Citrus Lime',note:'B0HD7WP7VT · UK · no Oct sales',units:'70 units',days:'— (no Oct sales)'}
      ],
      restock: []
    },
    products: {
      // KPIs + by-market table + groups below are the static (May-period) fallback; the *ByPeriod
      // variants are what app.js reads first (see advertising.campaignsByPeriod).
      kpis: [
        {bar:'#404935',lbl:'Active SKUs',val:'4',dCls:'dd',d:'sold in Oct',s:'4 of 7 live SKUs sold · 3 Electrolytes flavours £0'},
        {bar:'var(--green)',lbl:'Top Product Rev.',val:'£524',dCls:'du',d:'BrainMatter Calm',s:'49% of Oct sales'},
        {bar:'var(--blue)',lbl:'Units (Oct)',val:'34',dCls:'dd',d:'▼ from 68 (Sep)',s:'WIRED units 3 (Sep 56)'},
        {bar:'var(--amber)',lbl:'ASP',val:'£31.27',dCls:'du',d:'per unit',s:'no order-count field exposed'}
      ],
      kpisByPeriod: {
        may: { all: [
          {bar:'#404935',lbl:'Active SKUs',val:'4',dCls:'dd',d:'sold in Oct',s:'4 of 7 live SKUs sold · 3 Electrolytes flavours £0'},
          {bar:'var(--green)',lbl:'Top Product Rev.',val:'£524',dCls:'du',d:'BrainMatter Calm',s:'49% of Oct sales'},
          {bar:'var(--blue)',lbl:'Units (Oct)',val:'34',dCls:'dd',d:'▼ from 68 (Sep)',s:'WIRED units 3 (Sep 56)'},
          {bar:'var(--amber)',lbl:'ASP',val:'£31.27',dCls:'du',d:'per unit',s:'no order-count field exposed'}
        ] },
        '3m': { all: [
          {bar:'#404935',lbl:'Active SKUs',val:'7',dCls:'df',d:'sold in Aug–Oct',s:'Aug 4 SKUs · Sep 7 SKUs · Oct 4 SKUs'},
          {bar:'var(--green)',lbl:'Top Product Rev.',val:'£975',dCls:'du',d:'WIRED Berry Fusion',s:'25% of 3-month sales'},
          {bar:'var(--blue)',lbl:'Units (3m)',val:'155',dCls:'du',d:'3-month total',s:'Aug 53 · Sep 68 · Oct 34'},
          {bar:'var(--amber)',lbl:'ASP',val:'£24.99',dCls:'df',d:'3-month ASP',s:'per unit'}
        ] },
        // 12-month figures reconcile per-SKU (trafficAndConversion + getSalesByProduct over the full window,
        // FBA+FBM merged by ASIN): Cognitive £6,840.78 + Calm £5,321.14 + Berry £975.40 + Creatine £782.50 +
        // Discovery £377.35 + Melon £61.41 + Citrus £61.40 = £14,419.98, 440 units = headline exactly.
        '12m': { all: [
          {bar:'#404935',lbl:'Active SKUs',val:'7',dCls:'df',d:'sold in last 12mo',s:'all 7 live SKUs have sold'},
          {bar:'var(--green)',lbl:'Top Product Rev.',val:'£6,841',dCls:'du',d:'BrainMatter Cognitive',s:'47% of 12-month sales'},
          {bar:'var(--blue)',lbl:'Units (12m)',val:'440',dCls:'df',d:'12-month total',s:'Jan 26 peak month'},
          {bar:'var(--amber)',lbl:'ASP',val:'£32.77',dCls:'df',d:'12-month ASP',s:'440 units total'}
        ] }
      },
      table: [
        {name:'United Kingdom',flag:'gb',revenue:'£1,063',units:'34',orders:'~34*',cvr:'5.0%',cvrCls:'ba',aov:'£31.27'}
      ],
      tableByPeriod: {
        may: [ {name:'United Kingdom',flag:'gb',revenue:'£1,063',units:'34',orders:'~34*',cvr:'5.0%',cvrCls:'ba',aov:'£31.27'} ],
        '3m': [ {name:'United Kingdom',flag:'gb',revenue:'£3,874',units:'155',orders:'~155*',cvr:'6.3%',cvrCls:'ba',aov:'£24.99'} ],
        // Sessions summed across the 12 months (881 Nov + 1,105 Dec + 1,543 Jan + 286 Feb + 0 Mar–Jul +
        // 448 Aug + 1,340 Sep + 680 Oct = 6,283); CVR = units/sessions (440/6,283).
        '12m': [ {name:'United Kingdom',flag:'gb',revenue:'£14,420',units:'440',orders:'~440*',cvr:'7.0%',cvrCls:'ba',aov:'£32.77'} ]
      },
      // November 2026 rows (flat fallback = the may period below).
      groups: [
        {name:'WIRED Electrolytes Melon Ice',asin:'B0HD7JBLVY',sales:'£840',units:30,pct:'30%',adSpend:'£0',tacos:'0.0%',tacosCls:'bg',cvr:'24.4%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
        {name:'WIRED Electrolytes Citrus Lime',asin:'B0HD7WP7VT',sales:'£840',units:30,pct:'30%',adSpend:'£0',tacos:'0.0%',tacosCls:'bg',cvr:'28.9%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
        {name:'BrainMatter Calm',asin:'B0DS8X7RH8',sales:'£693',units:22,pct:'25%',adSpend:'£427',tacos:'61.6%',tacosCls:'br',cvr:'9.7%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
        {name:'BrainMatter Cognitive',asin:'B0DS8V2T97',sales:'£242',units:8,pct:'9%',adSpend:'£54',tacos:'22.3%',tacosCls:'ba',cvr:'6.4%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
        {name:'WIRED Creatine Sachets',asin:'B0HD7ZKMZZ',sales:'£122',units:7,pct:'4%',adSpend:'£111',tacos:'90.9%',tacosCls:'br',cvr:'7.5%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
        {name:'WIRED Discovery Pack',asin:'B0HD7XTQ3H',sales:'£17',units:2,pct:'1%',adSpend:'£1',tacos:'7.0%',tacosCls:'bg',cvr:'3.2%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
      ],
      // groupsByPeriod (rebake-owned fields: cvr/cvrCls/oosRate/oosCls, carried by the warehouse build by ASIN). Sales,
      // units, ad spend and TACoS are the warehouse's (they're overwritten daily); copied here as of the 3 Dec build.
      // cvr = trafficAndConversion (view 'skus') unitsPerSession per window, pulled 5 Dec 2026 (Nov / Sep–Nov /
      // Dec 25–Nov 26). Σ orderedRevenue ties to the headline exactly: £2,752.57 / £5,594.18 / £14,713.85 (99/201/477 u).
      // oosRate 0% everywhere: no ASIN has a noQuantitySinceTime in MerchantSpring and every listing had stock all month.
      groupsByPeriod: {
        may: { all: [
          {name:'WIRED Electrolytes Melon Ice',asin:'B0HD7JBLVY',sales:'£840',units:30,pct:'30%',adSpend:'£0',tacos:'0.0%',tacosCls:'bg',cvr:'24.4%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Citrus Lime',asin:'B0HD7WP7VT',sales:'£840',units:30,pct:'30%',adSpend:'£0',tacos:'0.0%',tacosCls:'bg',cvr:'28.9%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'BrainMatter Calm',asin:'B0DS8X7RH8',sales:'£693',units:22,pct:'25%',adSpend:'£427',tacos:'61.6%',tacosCls:'br',cvr:'9.7%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'BrainMatter Cognitive',asin:'B0DS8V2T97',sales:'£242',units:8,pct:'9%',adSpend:'£54',tacos:'22.3%',tacosCls:'ba',cvr:'6.4%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Creatine Sachets',asin:'B0HD7ZKMZZ',sales:'£122',units:7,pct:'4%',adSpend:'£111',tacos:'90.9%',tacosCls:'br',cvr:'7.5%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Discovery Pack',asin:'B0HD7XTQ3H',sales:'£17',units:2,pct:'1%',adSpend:'£1',tacos:'7.0%',tacosCls:'bg',cvr:'3.2%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
        ] },
        '3m': { all: [
          {name:'BrainMatter Calm',asin:'B0DS8X7RH8',sales:'£1,403',units:43,pct:'25%',adSpend:'£904',tacos:'64.4%',tacosCls:'br',cvr:'7.3%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'BrainMatter Cognitive',asin:'B0DS8V2T97',sales:'£981',units:30,pct:'18%',adSpend:'£335',tacos:'34.2%',tacosCls:'br',cvr:'6.5%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Berry Fusion',asin:'B0HD7RFZN4',sales:'£975',units:31,pct:'17%',adSpend:'£53',tacos:'5.4%',tacosCls:'bg',cvr:'13.1%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Melon Ice',asin:'B0HD7JBLVY',sales:'£901',units:32,pct:'16%',adSpend:'£0',tacos:'0.0%',tacosCls:'bg',cvr:'16.6%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Citrus Lime',asin:'B0HD7WP7VT',sales:'£901',units:32,pct:'16%',adSpend:'£0',tacos:'0.0%',tacosCls:'bg',cvr:'20.3%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Creatine Sachets',asin:'B0HD7ZKMZZ',sales:'£230',units:12,pct:'4%',adSpend:'£159',tacos:'69.2%',tacosCls:'br',cvr:'4.0%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Discovery Pack',asin:'B0HD7XTQ3H',sales:'£205',units:21,pct:'4%',adSpend:'£17',tacos:'8.3%',tacosCls:'bg',cvr:'2.5%',cvrCls:'br',oosRate:'0%',oosCls:'bg'}
        ] },
        '12m': { all: [
          {name:'BrainMatter Cognitive',asin:'B0DS8V2T97',sales:'£5,731',units:161,pct:'39%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'7.3%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'BrainMatter Calm',asin:'B0DS8X7RH8',sales:'£4,907',units:139,pct:'33%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'7.0%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Berry Fusion',asin:'B0HD7RFZN4',sales:'£975',units:31,pct:'7%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'12.7%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Creatine Sachets',asin:'B0HD7ZKMZZ',sales:'£904',units:42,pct:'6%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'9.6%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Melon Ice',asin:'B0HD7JBLVY',sales:'£901',units:32,pct:'6%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'15.6%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Electrolytes Citrus Lime',asin:'B0HD7WP7VT',sales:'£901',units:32,pct:'6%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'19.4%',cvrCls:'bg',oosRate:'0%',oosCls:'bg'},
          {name:'WIRED Discovery Pack',asin:'B0HD7XTQ3H',sales:'£395',units:40,pct:'3%',adSpend:'—',tacos:'—',tacosCls:'bb',cvr:'4.2%',cvrCls:'ba',oosRate:'0%',oosCls:'bg'}
        ] }
      }
    }
  }
};

/* PREV-MONTH-START — month-on-month comparison rows for the Products tables (September 2026); see tools/bake-prev-month.js */
(function () { var P = window.DASHBOARD_DATA && window.DASHBOARD_DATA.sections && window.DASHBOARD_DATA.sections.products;
  if (P) P.prevMonth = {"table":[{"name":"United Kingdom","flag":"gb","revenue":"£1,779","units":"68","orders":"~68*","cvr":"5.1%","cvrCls":"ba","aov":"£26.15"}],"groups":{"all":[{"name":"WIRED Electrolytes — Berry Fusion","sales":"£975","units":31,"pct":"55%","adSpend":"£12","tacos":"1.2%","tacosCls":"bg","cvr":"23.9%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"BrainMatter Cognitive","sales":"£250","units":7,"pct":"14%","adSpend":"£109","tacos":"43.6%","tacosCls":"br","cvr":"4.5%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"BrainMatter Calm","sales":"£185","units":5,"pct":"10%","adSpend":"£102","tacos":"55.2%","tacosCls":"br","cvr":"3.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Discovery Pack","sales":"£179","units":18,"pct":"10%","adSpend":"£7","tacos":"3.9%","tacosCls":"bg","cvr":"2.6%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Pure Creatine Monohydrate","sales":"£67","units":3,"pct":"4%","adSpend":"£23","tacos":"33.8%","tacosCls":"br","cvr":"2.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes — Melon Ice","sales":"£62","units":2,"pct":"3%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"5.3%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes — Citrus Lime","sales":"£61","units":2,"pct":"3%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"6.3%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"}]}}; })();
/* PREV-MONTH-END */

/* WAREHOUSE-START — numbers from the TDS Data Warehouse, data to 2026-12-31; see tools/warehouse/run.js */
(function () { var D = window.DASHBOARD_DATA; if (!D || !D.dateRanges) return;
  var O = {"mtd":{"label":"Month to date (no days yet; showing December 2026)","shortLabel":"Dec 2026","dataTo":"2026-12-31","rev":"£1,202","revD":"▼ 56.3% vs Nov","revC":"dd","revS":"vs £2,753 Nov","adSales":"£630","adSalesD":"52.5% of revenue","adSalesC":"df","adSalesS":"£524 spend → £630 ad sales · ad sales still settling (up to 14 days)","spend":"£524","spendD":"▼ 15.0% vs Nov (£616)","spendC":"du","spendS":"vs £616 Nov","tacos":"43.6%","tacosD":"▲ 21.2pp vs Nov (22.4%)","tacosC":"dd","tacosS":"Target <15%","roas":"1.20×","roasD":"▲ from 0.50× Nov","roasC":"du","roasS":"ad sales still settling (up to 14 days)","tacosAd":"43.6%","tacosAdD":"▲ 21.2pp vs Nov (22.4%)","tacosAdC":"dd","tacosAdS":"Target <15%","roasAd":"1.20×","roasAdD":"ACOS 83.1%","roasAdC":"du","roasAdS":"ad sales still settling (up to 14 days)","aov":"£27.31","aovD":"AOV (per order)","aovC":"df","aovS":"44 orders · ASP £23.56","mktRows":[["Amazon UK","gb","—","£524","bb","No budget set","£1,202","br","43.6%"],["Total UK",null,"—","£524","bb","No budget set","£1,202","br","43.6%"]],"revChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[0,33,0,0,33,33,0,66,0,52,54,44,17,81,81,71,62,44,0,80,17,24,54,0,43,27,27,81,117,34,27],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[8,14,11,7,9,5,5,12,10,19,19,11,18,27,15,15,20,10,13,28,13,22,18,11,6,26,25,26,48,25,27],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[0,33,0,0,33,33,0,66,0,52,54,44,17,81,81,71,62,44,0,80,17,24,54,0,43,27,27,81,117,34,27],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[8,14,11,7,9,5,5,12,10,19,19,11,18,27,15,15,20,10,13,28,13,22,18,11,6,26,25,26,48,25,27],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":1000,"yTicks":["£1k","£750","£500","£250","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[630]},{"color":"#a7ab90","values":[572]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£630","acos":"83.1%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£524","id":"a-spend"},{"lbl":"Ad Sales","val":"£630","color":"brand"},{"lbl":"ACOS","val":"83.1%","color":"red","id":"a-tacos"},{"lbl":"ROAS","val":"1.20×","color":"red","id":"a-roas"},{"lbl":"Impressions","val":"94.0K"},{"lbl":"Avg. CPC","val":"£2.08"}]},"overview":{"cvr":{"val":"8.6%","note":"Month to date (no days yet; showing December 2026) · 582 sessions","sub":"UK · session conversion"}}},"sectionFallback":"may"},"may":{"label":"December 2026","shortLabel":"Dec 2026","dataTo":"2026-12-31","rev":"£1,202","revD":"▼ 56.3% vs Nov","revC":"dd","revS":"vs £2,753 Nov","adSales":"£630","adSalesD":"52.5% of revenue","adSalesC":"df","adSalesS":"£524 spend → £630 ad sales","spend":"£524","spendD":"▼ 15.0% vs Nov (£616)","spendC":"du","spendS":"vs £616 Nov","tacos":"43.6%","tacosD":"▲ 21.2pp vs Nov (22.4%)","tacosC":"dd","tacosS":"Target <15%","roas":"1.20×","roasD":"▲ from 0.50× Nov","roasC":"du","roasS":"51 units · ASP £23.56","tacosAd":"43.6%","tacosAdD":"▲ 21.2pp vs Nov (22.4%)","tacosAdC":"dd","tacosAdS":"Target <15%","roasAd":"1.20×","roasAdD":"ACOS 83.1%","roasAdC":"du","roasAdS":"£1,202 revenue","aov":"£27.31","aovD":"AOV (per order)","aovC":"df","aovS":"44 orders · ASP £23.56","mktRows":[["Amazon UK","gb","—","£524","bb","No budget set","£1,202","br","43.6%"],["Total UK",null,"—","£524","bb","No budget set","£1,202","br","43.6%"]],"revChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[0,33,0,0,33,33,0,66,0,52,54,44,17,81,81,71,62,44,0,80,17,24,54,0,43,27,27,81,117,34,27],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[8,14,11,7,9,5,5,12,10,19,19,11,18,27,15,15,20,10,13,28,13,22,18,11,6,26,25,26,48,25,27],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[0,33,0,0,33,33,0,66,0,52,54,44,17,81,81,71,62,44,0,80,17,24,54,0,43,27,27,81,117,34,27],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[8,14,11,7,9,5,5,12,10,19,19,11,18,27,15,15,20,10,13,28,13,22,18,11,6,26,25,26,48,25,27],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":1000,"yTicks":["£1k","£750","£500","£250","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[630]},{"color":"#a7ab90","values":[572]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£630","acos":"83.1%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£524","id":"a-spend"},{"lbl":"Ad Sales","val":"£630","color":"brand"},{"lbl":"ACOS","val":"83.1%","color":"red","id":"a-tacos"},{"lbl":"ROAS","val":"1.20×","color":"red","id":"a-roas"},{"lbl":"Impressions","val":"94.0K"},{"lbl":"Avg. CPC","val":"£2.08"}]},"overview":{"cvr":{"val":"8.6%","note":"December 2026 · 582 sessions","sub":"UK · session conversion"}}}},"3m":{"label":"Oct–Dec 2026","shortLabel":"Oct–Dec 2026","dataTo":"2026-12-31","rev":"£5,017","revD":"3-month total","revC":"df","revS":"Oct £1,063 · Nov £2,753 · Dec £1,202","adSales":"£1,517","adSalesD":"3-month total","adSalesC":"df","adSalesS":"30.2% of revenue","spend":"£1,739","spendD":"3-month total","spendC":"df","spendS":"Oct £599 · Nov £616 · Dec £524","tacos":"34.7%","tacosD":"3-month blended","tacosC":"dd","tacosS":"Target <15%","roas":"0.87×","roasD":"3-month avg","roasC":"df","roasS":"184 units · ASP £27.27","tacosAd":"34.7%","tacosAdD":"3-month blended","tacosAdC":"dd","tacosAdS":"Target <15%","roasAd":"0.87×","roasAdD":"ACOS 114.7%","roasAdC":"df","roasAdS":"£5,017 revenue","aov":"£29.87","aovD":"3-month AOV","aovC":"df","aovS":"168 orders total · ASP £27.27","mktRows":[["Amazon UK","gb","—","£1,739","bb","No budget set","£5,017","ba","34.7%"],["Total UK",null,"—","£1,739","bb","No budget set","£5,017","ba","34.7%"]],"revChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Oct–Dec 2026","series":[{"color":"#404935","values":[198,431,108,196,196,923,1015,596,185,132,400,281,356],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[89,122,187,141,140,152,167,142,98,59,125,124,194],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"adChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Oct–Dec 2026","series":[{"color":"#404935","values":[198,431,108,196,196,923,1015,596,185,132,400,281,356],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[89,122,187,141,140,152,167,142,98,59,125,124,194],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"revBreakChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["Oct","Nov","Dec"],"series":[{"color":"#404935","values":[577,310,630]},{"color":"#a7ab90","values":[486,2443,572]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£1,517","acos":"114.7%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£1,739","id":"a-spend"},{"lbl":"Ad Sales","val":"£1,517","color":"brand"},{"lbl":"ACOS","val":"114.7%","color":"red","id":"a-tacos"},{"lbl":"ROAS","val":"0.87×","color":"red","id":"a-roas"},{"lbl":"Impressions","val":"236.4K"},{"lbl":"Avg. CPC","val":"£2.17"}]},"overview":{"cvr":{"val":"8.9%","note":"Oct–Dec 2026 · 2,046 sessions","sub":"UK · session conversion"}}}},"12m":{"label":"Jan 2026 – Dec 2026","shortLabel":"Last 12 Months","dataTo":"2026-12-31","rev":"£12,654","revD":"12-month total","revC":"df","revS":"peak Jan 26 £4,011","adSales":"£4,798","adSalesD":"12-month total","adSalesC":"df","adSalesS":"37.9% of revenue","spend":"£3,377","spendD":"12-month total","spendC":"df","spendS":"over 12 months","tacos":"26.7%","tacosD":"12-month blended","tacosC":"dd","tacosS":"Target <15%","roas":"1.42×","roasD":"12-month avg","roasC":"df","roasS":"437 units · ASP £28.96","tacosAd":"26.7%","tacosAdD":"12-month blended","tacosAdC":"dd","tacosAdS":"Target <15%","roasAd":"1.42×","roasAdD":"ACOS 70.4%","roasAdC":"df","roasAdS":"£12,654 revenue","aov":"£30.49","aovD":"12-month AOV","aovC":"df","aovS":"415 orders total · ASP £28.96","mktRows":[["Amazon UK","gb","—","£3,377","bb","No budget set","£12,654","ba","26.7%"],["Total UK",null,"—","£3,377","bb","No budget set","£12,654","ba","26.7%"]],"revChart":{"max":5000,"yTicks":["£5k","£3.75k","£2.5k","£1.25k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[4011,815,0,0,0,0,0,1032,1779,1063,2753,1202],"main":true,"area":true},{"color":"#a7ab90","values":[1103,187,0,0,0,0,0,96,252,599,616,524],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"adChart":{"max":5000,"yTicks":["£5k","£3.75k","£2.5k","£1.25k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[4011,815,0,0,0,0,0,1032,1779,1063,2753,1202],"main":true,"area":true},{"color":"#a7ab90","values":[1103,187,0,0,0,0,0,96,252,599,616,524],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"revBreakChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"series":[{"color":"#404935","values":[2438,432,0,0,0,0,0,72,339,577,310,630]},{"color":"#a7ab90","values":[1573,383,0,0,0,0,0,960,1440,486,2443,572]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£3,377","id":"a-spend"},{"lbl":"Ad Sales","val":"£4,798","color":"brand"},{"lbl":"ACOS","val":"70.4%","color":"red","id":"a-tacos"},{"lbl":"ROAS","val":"1.42×","color":"red","id":"a-roas"},{"lbl":"Impressions","val":"892.2K"},{"lbl":"Avg. CPC","val":"£1.41"}]},"overview":{"cvr":{"val":"7.7%","note":"Jan 2026 – Dec 2026 · 5,663 sessions","sub":"UK · session conversion"}}}}};
  Object.keys(O).forEach(function (k) {
    var cur = D.dateRanges[k] || {}, incomingSec = O[k].sec, oldSec = cur.sec;
    D.dateRanges[k] = Object.assign(cur, O[k]);
    if (incomingSec) D.dateRanges[k].sec = Object.assign({}, oldSec || {}, incomingSec);
  });
  var S = {"products":{"kpisByPeriod":{"mtd":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"5","dCls":"df","d":"sold in Dec 2026","s":"5 of 7 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"£698","dCls":"df","d":"BrainMatter Calm","s":"62% of Dec 2026 sales"},{"bar":"var(--blue)","lbl":"Units","val":"51","dCls":"df","d":"Dec 2026","s":"44 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"£23.56","dCls":"df","d":"per unit","s":"revenue ÷ units"}]},"may":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"5","dCls":"df","d":"sold in Dec 2026","s":"5 of 7 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"£698","dCls":"df","d":"BrainMatter Calm","s":"62% of Dec 2026 sales"},{"bar":"var(--blue)","lbl":"Units","val":"51","dCls":"df","d":"Dec 2026","s":"44 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"£23.56","dCls":"df","d":"per unit","s":"revenue ÷ units"}]},"3m":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"6","dCls":"df","d":"sold in Oct–Dec 2026","s":"6 of 7 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"£1,915","dCls":"df","d":"BrainMatter Calm","s":"39% of Oct–Dec 2026 sales"},{"bar":"var(--blue)","lbl":"Units","val":"184","dCls":"df","d":"Oct–Dec 2026","s":"168 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"£27.27","dCls":"df","d":"per unit","s":"revenue ÷ units"}]},"12m":{"all":[{"bar":"#404935","lbl":"Active SKUs","val":"7","dCls":"df","d":"sold in Last 12 Months","s":"7 of 7 listed products sold"},{"bar":"var(--green)","lbl":"Top Product Rev.","val":"£4,325","dCls":"df","d":"BrainMatter Calm","s":"34% of Last 12 Months sales"},{"bar":"var(--blue)","lbl":"Units","val":"437","dCls":"df","d":"Last 12 Months","s":"415 orders"},{"bar":"var(--amber)","lbl":"ASP","val":"£28.96","dCls":"df","d":"per unit","s":"revenue ÷ units"}]}},"tableByPeriod":{"mtd":[{"name":"United Kingdom","flag":"gb","revenue":"£1,202","units":"51","orders":"44","cvr":"8.8%","cvrCls":"ba","aov":"£27.31","asp":"£23.56"}],"may":[{"name":"United Kingdom","flag":"gb","revenue":"£1,202","units":"51","orders":"44","cvr":"8.8%","cvrCls":"ba","aov":"£27.31","asp":"£23.56"}],"3m":[{"name":"United Kingdom","flag":"gb","revenue":"£5,017","units":"184","orders":"168","cvr":"9.0%","cvrCls":"ba","aov":"£29.87","asp":"£27.27"}],"12m":[{"name":"United Kingdom","flag":"gb","revenue":"£12,654","units":"437","orders":"415","cvr":"7.7%","cvrCls":"ba","aov":"£30.49","asp":"£28.96"}]},"groupsByPeriod":{"mtd":{"all":[{"name":"BrainMatter Calm","asin":"B0DS8X7RH8","sales":"£698","units":25,"pct":"62%","adSpend":"£215","tacos":"30.8%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"WIRED Creatine Sachets","asin":"B0HD7ZKMZZ","sales":"£219","units":13,"pct":"19%","adSpend":"£121","tacos":"55.1%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"BrainMatter Cognitive","asin":"B0DS8V2T97","sales":"£140","units":5,"pct":"13%","adSpend":"£33","tacos":"23.8%","tacosCls":"ba","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"WIRED Electrolytes Citrus Lime","asin":"B0HD7WP7VT","sales":"£44","units":2,"pct":"4%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"WIRED Discovery Pack","asin":"B0HD7XTQ3H","sales":"£22","units":3,"pct":"2%","adSpend":"£102","tacos":"464.0%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"}]},"may":{"all":[{"name":"BrainMatter Calm","asin":"B0DS8X7RH8","sales":"£698","units":25,"pct":"62%","adSpend":"£215","tacos":"30.8%","tacosCls":"br","cvr":"9.7%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Creatine Sachets","asin":"B0HD7ZKMZZ","sales":"£219","units":13,"pct":"19%","adSpend":"£121","tacos":"55.1%","tacosCls":"br","cvr":"7.5%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"BrainMatter Cognitive","asin":"B0DS8V2T97","sales":"£140","units":5,"pct":"13%","adSpend":"£33","tacos":"23.8%","tacosCls":"ba","cvr":"6.4%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Citrus Lime","asin":"B0HD7WP7VT","sales":"£44","units":2,"pct":"4%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"28.9%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Discovery Pack","asin":"B0HD7XTQ3H","sales":"£22","units":3,"pct":"2%","adSpend":"£102","tacos":"464.0%","tacosCls":"br","cvr":"3.2%","cvrCls":"br","oosRate":"0%","oosCls":"bg"}]},"3m":{"all":[{"name":"BrainMatter Calm","asin":"B0DS8X7RH8","sales":"£1,915","units":63,"pct":"39%","adSpend":"£1,016","tacos":"53.0%","tacosCls":"br","cvr":"7.3%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Citrus Lime","asin":"B0HD7WP7VT","sales":"£884","units":32,"pct":"18%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"20.3%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"BrainMatter Cognitive","asin":"B0DS8V2T97","sales":"£872","units":28,"pct":"18%","adSpend":"£260","tacos":"29.8%","tacosCls":"ba","cvr":"6.5%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Melon Ice","asin":"B0HD7JBLVY","sales":"£840","units":30,"pct":"17%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"16.6%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Creatine Sachets","asin":"B0HD7ZKMZZ","sales":"£382","units":22,"pct":"8%","adSpend":"£257","tacos":"67.3%","tacosCls":"br","cvr":"4.0%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Discovery Pack","asin":"B0HD7XTQ3H","sales":"£48","units":6,"pct":"1%","adSpend":"£112","tacos":"232.4%","tacosCls":"br","cvr":"2.5%","cvrCls":"br","oosRate":"0%","oosCls":"bg"}]},"12m":{"all":[{"name":"BrainMatter Calm","asin":"B0DS8X7RH8","sales":"£4,325","units":128,"pct":"34%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"7.0%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"BrainMatter Cognitive","asin":"B0DS8V2T97","sales":"£3,891","units":111,"pct":"31%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"7.3%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Creatine Sachets","asin":"B0HD7ZKMZZ","sales":"£1,123","units":55,"pct":"9%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"9.6%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Berry Fusion","asin":"B0HD7RFZN4","sales":"£975","units":31,"pct":"8%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"12.7%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Citrus Lime","asin":"B0HD7WP7VT","sales":"£945","units":34,"pct":"8%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"19.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Electrolytes Melon Ice","asin":"B0HD7JBLVY","sales":"£901","units":32,"pct":"7%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"15.6%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"WIRED Discovery Pack","asin":"B0HD7XTQ3H","sales":"£417","units":43,"pct":"3%","adSpend":"—","tacos":"—","tacosCls":"bb","cvr":"4.2%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"}]}},"prevMonth":{"table":[{"name":"United Kingdom","flag":"gb","revenue":"£2,753","units":"99","orders":"92","cvr":"12.6%","cvrCls":"bg","aov":"£29.92","asp":"£27.80"}],"groups":{"all":[{"name":"WIRED Electrolytes Melon Ice","asin":"B0HD7JBLVY","sales":"£840","units":30,"pct":"30%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"WIRED Electrolytes Citrus Lime","asin":"B0HD7WP7VT","sales":"£840","units":30,"pct":"30%","adSpend":"£0","tacos":"0.0%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"BrainMatter Calm","asin":"B0DS8X7RH8","sales":"£693","units":22,"pct":"25%","adSpend":"£427","tacos":"61.6%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"BrainMatter Cognitive","asin":"B0DS8V2T97","sales":"£242","units":8,"pct":"9%","adSpend":"£54","tacos":"22.3%","tacosCls":"ba","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"WIRED Creatine Sachets","asin":"B0HD7ZKMZZ","sales":"£122","units":7,"pct":"4%","adSpend":"£111","tacos":"90.9%","tacosCls":"br","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"},{"name":"WIRED Discovery Pack","asin":"B0HD7XTQ3H","sales":"£17","units":2,"pct":"1%","adSpend":"£1","tacos":"7.0%","tacosCls":"bg","cvr":"—","cvrCls":"bb","oosRate":"—","oosCls":"bb"}]}}},"advertising":{"campaignsByPeriod":{"mtd":[{"name":"BM Calm - SP - Manual","type":"Sponsored Products","spend":"£220","sales":"£325","acos":"67.8%","acosCls":"br","roas":"1.47×","cpc":"£2.02","status":"Active","statusCls":"bg"},{"name":"WRD Discovery Pack - SP - Manual","type":"Sponsored Products","spend":"£105","sales":"£48","acos":"218.2%","acosCls":"br","roas":"0.46×","cpc":"£3.10","status":"Active","statusCls":"bg"},{"name":"Creatine Push - SP - KB_0 Manual","type":"Sponsored Products","spend":"£78","sales":"£28","acos":"276.8%","acosCls":"br","roas":"0.36×","cpc":"£2.38","status":"Active","statusCls":"bg"},{"name":"WRD Creatine Sachets - SP - Auto","type":"Sponsored Products","spend":"£50","sales":"£113","acos":"44.0%","acosCls":"ba","roas":"2.27×","cpc":"£2.49","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - PAT","type":"Sponsored Products","spend":"£22","sales":"£27","acos":"81.7%","acosCls":"br","roas":"1.22×","cpc":"£1.32","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - Auto","type":"Sponsored Products","spend":"£21","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.50","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - Manual","type":"Sponsored Products","spend":"£9","sales":"£21","acos":"43.0%","acosCls":"ba","roas":"2.32×","cpc":"£2.24","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - Auto","type":"Sponsored Products","spend":"£7","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.75","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - Manual","type":"Sponsored Products","spend":"£5","sales":"£67","acos":"7.8%","acosCls":"bg","roas":"12.78×","cpc":"£0.88","status":"Active","statusCls":"bg"},{"name":"WRD Creatine Sachets - SP - Manual","type":"Sponsored Products","spend":"£3","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.68","status":"Active","statusCls":"bg"},{"name":"BM WIRED Brand Defence - SP - Default Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.65","status":"Active","statusCls":"bg"},{"name":"BM Calm - SP - Auto","type":"Sponsored Products","spend":"£0","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.49","status":"Active","statusCls":"bg"}],"may":[{"name":"BM Calm - SP - Manual","type":"Sponsored Products","spend":"£220","sales":"£325","acos":"67.8%","acosCls":"br","roas":"1.47×","cpc":"£2.02","status":"Active","statusCls":"bg"},{"name":"WRD Discovery Pack - SP - Manual","type":"Sponsored Products","spend":"£105","sales":"£48","acos":"218.2%","acosCls":"br","roas":"0.46×","cpc":"£3.10","status":"Active","statusCls":"bg"},{"name":"Creatine Push - SP - KB_0 Manual","type":"Sponsored Products","spend":"£78","sales":"£28","acos":"276.8%","acosCls":"br","roas":"0.36×","cpc":"£2.38","status":"Active","statusCls":"bg"},{"name":"WRD Creatine Sachets - SP - Auto","type":"Sponsored Products","spend":"£50","sales":"£113","acos":"44.0%","acosCls":"ba","roas":"2.27×","cpc":"£2.49","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - PAT","type":"Sponsored Products","spend":"£22","sales":"£27","acos":"81.7%","acosCls":"br","roas":"1.22×","cpc":"£1.32","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - Auto","type":"Sponsored Products","spend":"£21","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.50","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - Manual","type":"Sponsored Products","spend":"£9","sales":"£21","acos":"43.0%","acosCls":"ba","roas":"2.32×","cpc":"£2.24","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - Auto","type":"Sponsored Products","spend":"£7","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.75","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - Manual","type":"Sponsored Products","spend":"£5","sales":"£67","acos":"7.8%","acosCls":"bg","roas":"12.78×","cpc":"£0.88","status":"Active","statusCls":"bg"},{"name":"WRD Creatine Sachets - SP - Manual","type":"Sponsored Products","spend":"£3","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.68","status":"Active","statusCls":"bg"},{"name":"BM WIRED Brand Defence - SP - Default Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.65","status":"Active","statusCls":"bg"},{"name":"BM Calm - SP - Auto","type":"Sponsored Products","spend":"£0","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.49","status":"Active","statusCls":"bg"}],"3m":[{"name":"BM Calm - SP - Manual","type":"Sponsored Products","spend":"£932","sales":"£885","acos":"105.4%","acosCls":"br","roas":"0.95×","cpc":"£2.68","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - PAT","type":"Sponsored Products","spend":"£180","sales":"£165","acos":"109.2%","acosCls":"br","roas":"0.92×","cpc":"£1.94","status":"Active","statusCls":"bg"},{"name":"Creatine Push - SP - KB_0 Manual","type":"Sponsored Products","spend":"£169","sales":"£88","acos":"191.3%","acosCls":"br","roas":"0.52×","cpc":"£2.38","status":"Active","statusCls":"bg"},{"name":"WRD Discovery Pack - SP - Manual","type":"Sponsored Products","spend":"£105","sales":"£48","acos":"218.2%","acosCls":"br","roas":"0.46×","cpc":"£3.10","status":"Active","statusCls":"bg"},{"name":"WRD Creatine Sachets - SP - Auto","type":"Sponsored Products","spend":"£90","sales":"£113","acos":"79.5%","acosCls":"br","roas":"1.26×","cpc":"£2.10","status":"Active","statusCls":"bg"},{"name":"BM Calm - SP - Auto","type":"Sponsored Products","spend":"£87","sales":"£27","acos":"315.2%","acosCls":"br","roas":"0.32×","cpc":"£1.37","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - Auto","type":"Sponsored Products","spend":"£72","sales":"£102","acos":"71.0%","acosCls":"br","roas":"1.41×","cpc":"£1.00","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - Auto","type":"Sponsored Products","spend":"£68","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.44","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - Manual","type":"Sponsored Products","spend":"£11","sales":"£21","acos":"52.5%","acosCls":"ba","roas":"1.90×","cpc":"£2.19","status":"Active","statusCls":"bg"},{"name":"WRD Creatine Sachets - SP - Manual","type":"Sponsored Products","spend":"£9","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.51","status":"Active","statusCls":"bg"},{"name":"BM Cognitive - SP - Manual","type":"Sponsored Products","spend":"£9","sales":"£67","acos":"13.1%","acosCls":"bg","roas":"7.65×","cpc":"£0.88","status":"Active","statusCls":"bg"},{"name":"BM WIRED Brand Defence - SP - Default Manual","type":"Sponsored Products","spend":"£6","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.79","status":"Active","statusCls":"bg"},{"name":"WRD 3in1 Electrolytes (multi) - SP - PAT","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.10","status":"Active","statusCls":"bg"}]}},"inventory":{"kpis":[{"bar":"green","lbl":"In Stock","val":"7","dCls":"du","d":"products · 0 OOS","s":"stock as of 1 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"1,417","dCls":"df","d":"FBA + FBM total","s":"across 7 products"},{"bar":"green","lbl":"Stock-up Watch","val":"0","dCls":"du","d":"none flagged","s":"lowest cover ~272 days (BrainMatter Calm)"},{"bar":"green","lbl":"Buy Box (Oct)","val":"94.7%","dCls":"du","d":"▲ 0.9pp vs Sep","s":"channel rate"}],"stock":[{"dot":"dg","name":"BrainMatter Calm","note":"B0DS8X7RH8 · UK · sold 25 in 30 days","units":"227 units","days":"~272 days"},{"dot":"dg","name":"WIRED Creatine Sachets","note":"B0HD7ZKMZZ · UK · sold 13 in 30 days","units":"153 units","days":"~353 days"},{"dot":"dg","name":"BrainMatter Cognitive","note":"B0DS8V2T97 · UK · sold 5 in 30 days","units":"266 units","days":"~1,596 days"},{"dot":"dg","name":"WIRED Discovery Pack","note":"B0HD7XTQ3H · UK · sold 3 in 30 days","units":"245 units","days":"~2,450 days"},{"dot":"dg","name":"WIRED Electrolytes Citrus Lime","note":"B0HD7WP7VT · UK · sold 2 in 30 days","units":"174 units","days":"~2,610 days"},{"dot":"dg","name":"WIRED Electrolytes Berry Fusion","note":"B0HD7RFZN4 · UK · sold 0 in 30 days","units":"177 units","days":"—"},{"dot":"dg","name":"WIRED Electrolytes Melon Ice","note":"B0HD7JBLVY · UK · sold 0 in 30 days","units":"175 units","days":"—"}],"restock":[{"level":"green","title":"No stock-up needed","sub":"every selling product has 30+ days of cover · stock as of 1 Jan"}]}}; D.sections = D.sections || {};
  Object.keys(S).forEach(function (sec) { var T = D.sections[sec] = D.sections[sec] || {};
    Object.keys(S[sec]).forEach(function (k) { T[k] = /ByPeriod$/.test(k) ? Object.assign(T[k] || {}, S[sec][k]) : S[sec][k]; }); });
  D.warehouse = {"asOf":"2026-12-31","productsTo":"2026-12-30","adsApiFrom":"2026-08-15","builtAt":"2027-01-01T18:13:35.613Z","source":"TDS Data Warehouse (BigQuery amazon_ads)"}; })();
/* WAREHOUSE-END */
