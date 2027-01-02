/* NKV Beauty — client data (window.DASHBOARD_DATA).
   ACTUALS: MerchantSpring MCP + GA4 (Reporting Ninja), pulled 1 Jan 2027 (UK channel 71662311, seller A1SNRD9T28Z9ZM), native GBP.
   UK is the live market. Ireland is early-stage and EUR-native — £ = € × 0.855. USA (Newnique-only seller) — £ = $ × 0.78.
   SCOPE (from 29 Nov 2026): the TDS Data Warehouse block at the END of this file rebuilds dateRanges.* (incl. mtd, yoy,
   marketKpis, mktRows, revenue/ad charts), sections.chartsByPeriod, products.tableByPeriod + prevMonth.table, inventory and the
   in-Ads-API-history campaign tables/mix DAILY and wins over anything above it — the dateRanges, charts and inventory blocks
   below are older hand-baked fallbacks and are NOT refreshed by the monthly rebake.
   December 2026 monthly rebake (this file, 1 Jan 2027) refreshed: the Amazon P&L (Dec, accrual), Products brand cards + groups for
   may = Dec, 3m = Oct–Dec, 6m = YEAR TO DATE (Jan–Dec) and 12m = Jan–Dec 2026 (the same window as YTD this month), the 6m/12m
   campaign lists + campaign-type mix, Overview CVR, advertising budget vs actual and the whole Shopify page.
   Dec review notes: Amazon UK revenue ▲13.8% MoM (£13,714 restated Nov → £15,606); UK ad spend £2,687 (▲15.3% vs £2,330); UK TACOS
   17.2%; ROAS 2.21×. 31 Dec is provisional: pulled 06:20 UTC on 1 Jan, no sessions yet for that day and its ad data may still be
   filling in. Hydrte Dec CVR 1.9% on 2,114 sessions — still flagged. Shopify (Contours Rx, inc. VAT) ▼12.8% MoM (£1,382 → £1,205)
   while GA4 sessions doubled (619 → 1,273) because paid Cross-network traffic resumed (15 → 559 sessions).
   Still carried / unavailable (flagged): forward ad forecast £3,500 [TO CONFIRM], supplier POs (live proxy), Shopify Returning-Customer
   rate (GA4 unreliable → '—'), Shopify 'Reached Checkout' for Dec and Oct–Dec (GA4 checkouts > carts → '—').
   NOTE: the shared app.js trend-chart axis formatter honours client.currencyIcon ('£' set in config.js).
   dataSource.type is 'static' (no Sheet/Apps Script proxy for NKV yet). */
window.DASHBOARD_DATA = {
  dateRanges: {
  'may': {
    label: 'October 2026', shortLabel: 'October 2026',
    rev: '£11,602', revD: '▼ 8.8% MoM', revC: 'df', revS: 'vs £12,726 Sep',
    adSales: '£4,523', adSalesD: '▼ 6.9% MoM', adSalesC: 'df', adSalesS: '39.0% of revenue',
    tacos: '18.6%', tacosD: '▼ 4.9pp vs Sep', tacosC: 'du', tacosS: 'Target <20%',
    roas: '2.10×', roasD: '▲ 0.47× vs Sep', roasC: 'du', roasS: '454 orders · AOV £25.55',
    spend: '£2,154', spendD: '▼ 27.8% MoM', spendC: 'du', spendS: 'vs £2,985 Sep',
    tacosAd: '18.6%', tacosAdD: '▼ 4.9pp vs Sep', tacosAdC: 'du', tacosAdS: 'Target <20%',
    roasAd: '2.10×', roasAdD: '▲ 0.47× vs Sep', roasAdC: 'du', roasAdS: '£11,602 revenue',
    aov: '£25.55', aovD: '▼ £3.04 MoM', aovC: 'df', aovS: '454 orders Oct',
    mktRows: [
      ['UK','gb','—','£2,143','bb','UK ad-managed','£11,398','ba','18.8%'],
      ['IRL','ie','—','£0','bb','Early stage · no ads','£105','bb','—'],
      ['USA','us','—','£11','bb','Ads near-paused Oct','£99','ba','10.8%'],
      ['Total',null,'—','£2,154','bb','All 3 markets live','£11,602','ba','18.6%']
    ],
    marketKpis: {
      uk: { rev:'£11,398', adSales:'£4,523', tacos:'18.8%', roas:'2.11×', spend:'£2,143', aov:'£25.84', tacosAd:'18.8%', roasAd:'2.11×', revC:'df', adSalesC:'df', tacosC:'du', roasC:'du', spendC:'du', aovC:'df', tacosAdC:'du', roasAdC:'du', tacosS:'Target <20%', roasS:'441 orders · AOV £25.84', roasAdS:'£11,398 revenue', aovD:'▼ £3.55 MoM', aovS:'441 orders Oct', adSalesS:'39.7% of revenue', revD:'▼ 7.5% MoM', revS:'vs £12,315 Sep', spendD:'▼ 23.3% MoM', spendS:'vs £2,793 Sep', tacosD:'▼ 3.9pp vs Sep', tacosAdD:'▼ 3.9pp vs Sep', roasD:'▲ 0.41× vs Sep', roasAdD:'▲ 0.41× vs Sep', adSalesD:'▼ 4.9% MoM' },
      irl: { rev:'£105', adSales:'£0', tacos:'—', roas:'—', spend:'£0', aov:'£35.04', tacosAd:'—', roasAd:'—', revC:'df', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'No ads yet', roasS:'3 orders', roasAdS:'£105 revenue', aovD:'', aovS:'3 orders Oct', adSalesS:'No ad spend', revD:'▼ 50.8% MoM', revS:'vs £214 Sep', spendD:'', spendS:'No ad spend', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' },
      usa: { rev:'£99', adSales:'£0', tacos:'10.8%', roas:'0.00×', spend:'£11', aov:'£9.90', tacosAd:'10.8%', roasAd:'0.00×', revC:'df', adSalesC:'df', tacosC:'du', roasC:'df', spendC:'du', aovC:'du', tacosAdC:'du', roasAdC:'df', tacosS:'Target <20%', roasS:'10 orders · AOV £9.90', roasAdS:'£99 revenue', aovD:'', aovS:'10 orders Oct', adSalesS:'No ad-attributed sales Oct', revD:'▼ 49.7% MoM', revS:'vs £197 Sep', spendD:'▼ 94.4% MoM', spendS:'vs £192 Sep', tacosD:'▼ 86.7pp vs Sep — small sample', tacosAdD:'▼ 86.7pp vs Sep — small sample', roasD:'▼ 0.53× vs Sep', roasAdD:'▼ 0.53× vs Sep', adSalesD:'▼ 100.0% MoM' }
    },
    // Campaign-type mix — real ad-type sales share + ACOS from the MerchantSpring campaigns report (UK, Oct 2026).
    // Every period (may/3m/6m/12m) is pulled from its own campaigns-report window — no estimates.
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:86.6,sales:'£3.9k',acos:'49.4%'}, {name:'Sponsored Brands',color:'#9caf78',pct:13.4,sales:'£0.6k',acos:'31.5%'}, {name:'Sponsored Display',color:'#e8a87c',pct:0.0,sales:'£0.0k',acos:'0.0%'} ] },
    // Same-Period-Last-Year comparison (Oct 2026 vs Oct 2025), MerchantSpring actuals (getSalesByPeriod,
    // interval:'w' summed — see the AMACX yoy{} note for why not interval:'M'). UK + Total (UK converted
    // £ + IRL €→£ + USA $→£ at the same static rates as the rest of this file) only: unlike AMACX, NKV's
    // ROAS is adSales÷adSpend (not revenue÷adSpend). Oct-2025 UK base £14080.68 sales / £2716.58 ad
    // spend / £6140.49 ad sales (weekly sum == monthly bucket to the penny). IRL's Oct-2025 base is negligible
    // (€75.18 total) and USA had zero Amazon sales a year prior — neither gets a per-market yoy entry; Total
    // folds their small prior-year contribution in.
    yoy: {
      revD:'▼ 18.0% YoY', revC:'df', revS:'vs £14,145 Oct 2025',
      spendD:'▼ 20.7% YoY', spendC:'du', spendS:'vs £2,717 Oct 2025',
      adSalesD:'▼ 26.3% YoY', adSalesC:'df', adSalesS:'vs £6,140 Oct 2025',
      tacosD:'▼ 0.6pp vs Oct 2025', tacosC:'du',
      tacosAdD:'▼ 0.6pp vs Oct 2025', tacosAdC:'du',
      roasD:'▼ 0.16× vs Oct 2025', roasC:'df',
      roasAdD:'▼ 0.16× vs Oct 2025', roasAdC:'df',
      marketKpis: {
        uk: { revD:'▼ 19.1% YoY', revC:'df', revS:'vs £14,081 Oct 2025', spendD:'▼ 21.1% YoY', spendC:'du', spendS:'vs £2,717 Oct 2025', adSalesD:'▼ 26.3% YoY', adSalesC:'df', adSalesS:'vs £6,140 Oct 2025', tacosD:'▼ 0.5pp vs Oct 2025', tacosC:'du', tacosAdD:'▼ 0.5pp vs Oct 2025', tacosAdC:'du', roasD:'▼ 0.15× vs Oct 2025', roasC:'df', roasAdD:'▼ 0.15× vs Oct 2025', roasAdC:'df' }
      }
    },
  },
  '3m': {
    label: 'Aug–Oct 2026', shortLabel: 'Aug–Oct 2026',
    rev: '£42,880', revD: '3-month actuals', revC: 'du', revS: '',
    adSales: '£16,266', adSalesD: '3-month actuals', adSalesC: 'df', adSalesS: '37.9% of revenue',
    tacos: '18.5%', tacosD: '', tacosC: 'df', tacosS: 'Target <20%',
    roas: '2.05×', roasD: '', roasC: 'df', roasS: '',
    spend: '£7,919', spendD: '3-month actuals', spendC: 'df', spendS: '',
    tacosAd: '18.5%', tacosAdD: '', tacosAdC: 'df', tacosAdS: 'Target <20%',
    roasAd: '2.05×', roasAdD: '', roasAdC: 'df', roasAdS: '£42,880 revenue',
    aov: '£29.11', aovD: '', aovC: 'df', aovS: '',
    mktRows: [
      ['UK','gb','—','£7,714','bb','UK ad-managed','£41,582','ba','18.6%'],
      ['IRL','ie','—','£0','bb','Early stage · no ads','£551','bb','—'],
      ['USA','us','—','£205','bb','Real ad spend now','£746','br','27.5%'],
      ['Total',null,'—','£7,919','bb','3-month actuals','£42,880','ba','18.5%']
    ],
    marketKpis: {
      uk: { rev:'£41,582', adSales:'£16,165', tacos:'18.6%', roas:'2.10×', spend:'£7,714', aov:'£29.28', tacosAd:'18.6%', roasAd:'2.10×', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'Target <20%', roasS:'', roasAdS:'£41,582 revenue', aovD:'', aovS:'', adSalesS:'38.9% of revenue', revD:'3-month actuals', revS:'', spendD:'3-month actuals', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'3-month actuals' },
      irl: { rev:'£551', adSales:'£0', tacos:'—', roas:'—', spend:'£0', aov:'£39.39', tacosAd:'—', roasAd:'—', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'No ads yet', roasS:'', roasAdS:'£551 revenue', aovD:'', aovS:'', adSalesS:'No ad spend', revD:'Early stage', revS:'', spendD:'', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' },
      usa: { rev:'£746', adSales:'£101', tacos:'27.5%', roas:'0.49×', spend:'£205', aov:'£19.14', tacosAd:'27.5%', roasAd:'0.49×', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'Target <20%', roasS:'', roasAdS:'£746 revenue', aovD:'', aovS:'', adSalesS:'Real ad sales now', revD:'3-month actuals', revS:'', spendD:'', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' }
    },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:86.0,sales:'£13.9k',acos:'49.7%'}, {name:'Sponsored Brands',color:'#9caf78',pct:13.2,sales:'£2.1k',acos:'29.1%'}, {name:'Sponsored Display',color:'#e8a87c',pct:0.8,sales:'£0.1k',acos:'142.0%'} ] },
    // Period-aware Ad Metrics (Aug–Oct 2026) — all actuals (MerchantSpring generated campaigns reports, Aug–Oct 2026); top 13 campaigns by spend.
    sec: { advertising: { metrics: [
      {lbl:'Total Spend',  val:'£7,714', id:'a-spend'},
      {lbl:'Ad Sales',     val:'£16,165', color:'brand'},
      {lbl:'ACOS',         val:'47.7%', color:'amber'},
      {lbl:'Avg. CPC',     val:'£0.68'},
      {lbl:'Impressions',  val:'3.09M'},
      {lbl:'New-to-Brand', val:'9.4%', color:'green'}
    ],
campaigns: [
      {name:'UK · Lids by Design — SP Manual',type:'Sponsored Products',spend:'£1,394',sales:'£2,940',acos:'47.4%',acosCls:'ba',roas:'2.11×',cpc:'£1.00',status:'Active',statusCls:'bg'},
      {name:'UK · Whitening Kits — SP Manual',type:'Sponsored Products',spend:'£1,272',sales:'£1,374',acos:'92.6%',acosCls:'br',roas:'1.08×',cpc:'£0.98',status:'Paused',statusCls:'ba'},
      {name:'UK · Contours Rx Brand Banner',type:'Sponsored Brands',spend:'£621',sales:'£2,132',acos:'29.1%',acosCls:'bg',roas:'3.43×',cpc:'£0.60',status:'Active',statusCls:'bg'},
      {name:'UK · Lids by Design — SP PAT',type:'Sponsored Products',spend:'£619',sales:'£1,484',acos:'41.7%',acosCls:'ba',roas:'2.40×',cpc:'£0.85',status:'Active',statusCls:'bg'},
      {name:'UK · HYDRTE Travel Bottles — SP Auto',type:'Sponsored Products',spend:'£586',sales:'£693',acos:'84.6%',acosCls:'br',roas:'1.18×',cpc:'£0.33',status:'Active',statusCls:'bg'},
      {name:'UK · NWN Grow Bundle — SP Manual',type:'Sponsored Products',spend:'£470',sales:'£459',acos:'102.5%',acosCls:'br',roas:'0.98×',cpc:'£0.82',status:'Paused',statusCls:'ba'},
      {name:'UK · Lids by Design — SP Branded Manual',type:'Sponsored Products',spend:'£311',sales:'£3,506',acos:'8.9%',acosCls:'bg',roas:'11.28×',cpc:'£0.74',status:'Active',statusCls:'bg'},
      {name:'UK · HYDRTE Travel Bottles — SP Manual',type:'Sponsored Products',spend:'£260',sales:'£398',acos:'65.4%',acosCls:'br',roas:'1.53×',cpc:'£0.36',status:'Active',statusCls:'bg'},
      {name:'UK · NWN Grow Bundle — SP Auto',type:'Sponsored Products',spend:'£253',sales:'£282',acos:'90.0%',acosCls:'br',roas:'1.11×',cpc:'£0.58',status:'Paused',statusCls:'ba'},
      {name:'UK · Newnique Brand Defense — SP Default Manual',type:'Sponsored Products',spend:'£237',sales:'£601',acos:'39.4%',acosCls:'ba',roas:'2.54×',cpc:'£0.72',status:'Active',statusCls:'bg'},
      {name:'UK · Research Universal Campaign — SP Auto',type:'Sponsored Products',spend:'£211',sales:'£211',acos:'100.0%',acosCls:'br',roas:'1.00×',cpc:'£0.72',status:'Active',statusCls:'bg'},
      {name:'UK · Mixed Re-targeting — SD Advertised Products Views Remarketing',type:'Sponsored Display',spend:'£192',sales:'£135',acos:'142.0%',acosCls:'br',roas:'0.70×',cpc:'£0.34',status:'Paused',statusCls:'ba'},
      {name:'UK · Newnique Serum Bundle OHAS — SP Auto',type:'Sponsored Products',spend:'£163',sales:'£143',acos:'113.7%',acosCls:'br',roas:'0.88×',cpc:'£1.00',status:'Active',statusCls:'bg'}
    ] } },
  },
  '6m': {
    label: 'May–Oct 2026 (6 months)', shortLabel: 'May–Oct 2026',
    rev: '£87,789', revD: '6-month actuals', revC: 'du', revS: '',
    adSales: '£35,811', adSalesD: '6-month actuals', adSalesC: 'df', adSalesS: '40.8% of revenue',
    tacos: '19.1%', tacosD: '', tacosC: 'df', tacosS: 'Target <20%',
    roas: '2.13×', roasD: '', roasC: 'df', roasS: '',
    spend: '£16,782', spendD: '6-month actuals', spendC: 'df', spendS: '',
    tacosAd: '19.1%', tacosAdD: '', tacosAdC: 'df', tacosAdS: 'Target <20%',
    roasAd: '2.13×', roasAdD: '', roasAdC: 'df', roasAdS: '£87,789 revenue',
    aov: '£28.07', aovD: '', aovC: 'df', aovS: '',
    mktRows: [
      ['UK','gb','—','£16,473','bb','UK ad-managed','£84,073','ba','19.6%'],
      ['IRL','ie','—','£0','bb','Early stage · no ads','£1,612','bb','—'],
      ['USA','us','—','£309','bb','Real ad spend now','£2,104','ba','14.7%'],
      ['Total',null,'—','£16,782','bb','6-month actuals','£87,789','ba','19.1%']
    ],
    marketKpis: {
      uk: { rev:'£84,073', adSales:'£35,655', tacos:'19.6%', roas:'2.16×', spend:'£16,473', aov:'£28.35', tacosAd:'19.6%', roasAd:'2.16×', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'Target <20%', roasS:'', roasAdS:'£84,073 revenue', aovD:'', aovS:'', adSalesS:'42.4% of revenue', revD:'6-month actuals', revS:'', spendD:'6-month actuals', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'6-month actuals' },
      irl: { rev:'£1,612', adSales:'£0', tacos:'—', roas:'—', spend:'£0', aov:'£35.04', tacosAd:'—', roasAd:'—', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'No ads yet', roasS:'', roasAdS:'£1,612 revenue', aovD:'', aovS:'', adSalesS:'No ad spend', revD:'Early stage', revS:'', spendD:'', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' },
      usa: { rev:'£2,104', adSales:'£156', tacos:'14.7%', roas:'0.50×', spend:'£309', aov:'£18.14', tacosAd:'14.7%', roasAd:'0.50×', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'Target <20%', roasS:'', roasAdS:'£2,104 revenue', aovD:'', aovS:'', adSalesS:'Real ad sales now', revD:'6-month actuals', revS:'', spendD:'', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' }
    },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:86.5,sales:'£30.8k',acos:'48.0%'}, {name:'Sponsored Brands',color:'#9caf78',pct:13.0,sales:'£4.6k',acos:'30.7%'}, {name:'Sponsored Display',color:'#e8a87c',pct:0.6,sales:'£0.2k',acos:'131.1%'} ] },
    // Period-aware Ad Metrics (May–Oct 2026) — all actuals (MerchantSpring generated campaigns reports, May–Oct 2026); top 13 campaigns by spend.
    sec: { advertising: { metrics: [
      {lbl:'Total Spend',  val:'£16,473', id:'a-spend'},
      {lbl:'Ad Sales',     val:'£35,655', color:'brand'},
      {lbl:'ACOS',         val:'46.2%', color:'amber'},
      {lbl:'Avg. CPC',     val:'£0.75'},
      {lbl:'Impressions',  val:'6.81M'},
      {lbl:'New-to-Brand', val:'9.2%', color:'green'}
    ],
campaigns: [
      {name:'UK · Lids by Design — SP Manual',type:'Sponsored Products',spend:'£3,542',sales:'£8,042',acos:'44.0%',acosCls:'ba',roas:'2.27×',cpc:'£1.07',status:'Active',statusCls:'bg'},
      {name:'UK · Whitening Kits — SP Manual',type:'Sponsored Products',spend:'£3,231',sales:'£4,724',acos:'68.4%',acosCls:'br',roas:'1.46×',cpc:'£0.95',status:'Paused',statusCls:'ba'},
      {name:'UK · Contours Rx Brand Banner',type:'Sponsored Brands',spend:'£1,322',sales:'£4,578',acos:'28.9%',acosCls:'bg',roas:'3.46×',cpc:'£0.56',status:'Active',statusCls:'bg'},
      {name:'UK · Lids by Design — SP PAT',type:'Sponsored Products',spend:'£1,292',sales:'£3,281',acos:'39.4%',acosCls:'ba',roas:'2.54×',cpc:'£0.91',status:'Active',statusCls:'bg'},
      {name:'UK · NWN Grow Bundle — SP Manual',type:'Sponsored Products',spend:'£768',sales:'£658',acos:'116.9%',acosCls:'br',roas:'0.86×',cpc:'£0.88',status:'Paused',statusCls:'ba'},
      {name:'UK · HYDRTE Travel Bottles — SP Auto',type:'Sponsored Products',spend:'£701',sales:'£887',acos:'79.0%',acosCls:'br',roas:'1.27×',cpc:'£0.34',status:'Active',statusCls:'bg'},
      {name:'UK · NWN Grow Bundle — SP Auto',type:'Sponsored Products',spend:'£694',sales:'£672',acos:'103.4%',acosCls:'br',roas:'0.97×',cpc:'£0.72',status:'Paused',statusCls:'ba'},
      {name:'UK · Lids by Design — SP Branded Manual',type:'Sponsored Products',spend:'£556',sales:'£5,923',acos:'9.4%',acosCls:'bg',roas:'10.66×',cpc:'£0.73',status:'Active',statusCls:'bg'},
      {name:'UK · Newnique Brand Defense — SP Default Manual',type:'Sponsored Products',spend:'£433',sales:'£996',acos:'43.5%',acosCls:'ba',roas:'2.30×',cpc:'£0.78',status:'Active',statusCls:'bg'},
      {name:'UK · HYDRTE Travel Bottles — SP Manual',type:'Sponsored Products',spend:'£412',sales:'£651',acos:'63.3%',acosCls:'br',roas:'1.58×',cpc:'£0.39',status:'Active',statusCls:'bg'},
      {name:'UK · Research Universal Campaign — SP Auto',type:'Sponsored Products',spend:'£375',sales:'£389',acos:'96.4%',acosCls:'br',roas:'1.04×',cpc:'£0.71',status:'Active',statusCls:'bg'},
      {name:'UK · Lilibeth Brow Shapers — SP Branded Manual',type:'Sponsored Products',spend:'£296',sales:'£1,026',acos:'28.8%',acosCls:'bg',roas:'3.47×',cpc:'£0.86',status:'Active',statusCls:'bg'},
      {name:'UK · Mixed Re-targeting — SD Advertised Products Views Remarketing',type:'Sponsored Display',spend:'£263',sales:'£201',acos:'131.1%',acosCls:'br',roas:'0.76×',cpc:'£0.38',status:'Paused',statusCls:'ba'}
    ] } },
  },
  '12m': {
    label: 'Last 12 Months', shortLabel: 'Nov 2025–Oct 2026',
    rev: '£179,790', revD: 'Trailing 12 months', revC: 'du', revS: '',
    adSales: '£86,072', adSalesD: 'Trailing 12 months', adSalesC: 'df', adSalesS: '47.9% of revenue',
    tacos: '18.9%', tacosD: '', tacosC: 'df', tacosS: 'Target <20%',
    roas: '2.53×', roasD: '', roasC: 'df', roasS: '',
    spend: '£33,973', spendD: 'Trailing 12 months', spendC: 'df', spendS: '',
    tacosAd: '18.9%', tacosAdD: '', tacosAdC: 'df', tacosAdS: 'Target <20%',
    roasAd: '2.53×', roasAdD: '', roasAdC: 'df', roasAdS: '£179,790 revenue',
    aov: '£28.18', aovD: '', aovC: 'df', aovS: '',
    mktRows: [
      ['UK','gb','—','£33,664','bb','UK ad-managed','£174,081','ba','19.3%'],
      ['IRL','ie','—','£0','bb','Early stage · no ads','£3,606','bb','—'],
      ['USA','us','—','£309','bb','Real ad spend now','£2,104','ba','14.7%'],
      ['Total',null,'—','£33,973','bb','Trailing 12 months','£179,790','ba','18.9%']
    ],
    marketKpis: {
      uk: { rev:'£174,081', adSales:'£85,917', tacos:'19.3%', roas:'2.55×', spend:'£33,664', aov:'£28.26', tacosAd:'19.3%', roasAd:'2.55×', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'Target <20%', roasS:'', roasAdS:'£174,081 revenue', aovD:'', aovS:'', adSalesS:'49.4% of revenue', revD:'Trailing 12 months', revS:'', spendD:'Trailing 12 months', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'Trailing 12 months' },
      irl: { rev:'£3,606', adSales:'£0', tacos:'—', roas:'—', spend:'£0', aov:'£34.67', tacosAd:'—', roasAd:'—', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'No ads yet', roasS:'', roasAdS:'£3,606 revenue', aovD:'', aovS:'', adSalesS:'No ad spend', revD:'Early stage', revS:'', spendD:'', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' },
      usa: { rev:'£2,104', adSales:'£156', tacos:'14.7%', roas:'0.50×', spend:'£309', aov:'£18.14', tacosAd:'14.7%', roasAd:'0.50×', revC:'du', adSalesC:'df', tacosC:'df', roasC:'df', spendC:'df', aovC:'df', tacosAdC:'df', roasAdC:'df', tacosS:'Target <20%', roasS:'', roasAdS:'£2,104 revenue', aovD:'', aovS:'', adSalesS:'Real ad sales now', revD:'Trailing 12 months', revS:'', spendD:'', spendS:'', tacosD:'', tacosAdD:'', roasD:'', roasAdD:'', adSalesD:'' }
    },
    campaignMix: { slices:[ {name:'Sponsored Products',color:'#404935',pct:87.9,sales:'£75.5k',acos:'40.3%'}, {name:'Sponsored Brands',color:'#9caf78',pct:11.8,sales:'£10.2k',acos:'28.2%'}, {name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'} ] },
    // Period-aware Ad Metrics (Nov 2025–Oct 2026) — all actuals (MerchantSpring generated campaigns reports, Nov 2025–Oct 2026); top 13 campaigns by spend.
    sec: { advertising: { metrics: [
      {lbl:'Total Spend',  val:'£33,664', id:'a-spend'},
      {lbl:'Ad Sales',     val:'£85,917', color:'brand'},
      {lbl:'ACOS',         val:'39.2%', color:'amber'},
      {lbl:'Avg. CPC',     val:'£0.77'},
      {lbl:'Impressions',  val:'12.41M'},
      {lbl:'New-to-Brand', val:'8.0%', color:'green'}
    ],
campaigns: [
      {name:'UK · Lids by Design — SP Manual',type:'Sponsored Products',spend:'£8,970',sales:'£23,538',acos:'38.1%',acosCls:'ba',roas:'2.62×',cpc:'£1.01',status:'Active',statusCls:'bg'},
      {name:'UK · Whitening Kits — SP Manual',type:'Sponsored Products',spend:'£5,928',sales:'£11,212',acos:'52.9%',acosCls:'ba',roas:'1.89×',cpc:'£0.88',status:'Paused',statusCls:'ba'},
      {name:'UK · Contours Rx Brand Banner',type:'Sponsored Brands',spend:'£2,770',sales:'£10,116',acos:'27.4%',acosCls:'bg',roas:'3.65×',cpc:'£0.55',status:'Active',statusCls:'bg'},
      {name:'UK · Lids by Design — SP PAT',type:'Sponsored Products',spend:'£2,148',sales:'£5,683',acos:'37.8%',acosCls:'ba',roas:'2.65×',cpc:'£0.81',status:'Active',statusCls:'bg'},
      {name:'UK · Eye-Liners — SP Manual',type:'Sponsored Products',spend:'£1,479',sales:'£3,145',acos:'47.0%',acosCls:'ba',roas:'2.13×',cpc:'£1.07',status:'Paused',statusCls:'ba'},
      {name:'UK · Lids by Design — SP Branded Manual',type:'Sponsored Products',spend:'£1,367',sales:'£15,630',acos:'8.7%',acosCls:'bg',roas:'11.43×',cpc:'£0.70',status:'Active',statusCls:'bg'},
      {name:'UK · NWN Grow Bundle — SP Manual',type:'Sponsored Products',spend:'£1,320',sales:'£1,224',acos:'107.8%',acosCls:'br',roas:'0.93×',cpc:'£0.80',status:'Paused',statusCls:'ba'},
      {name:'UK · NWN Grow Bundle — SP Auto',type:'Sponsored Products',spend:'£1,254',sales:'£1,518',acos:'82.6%',acosCls:'br',roas:'1.21×',cpc:'£0.77',status:'Paused',statusCls:'ba'},
      {name:'UK · Newnique Brand Defense — SP Default Manual',type:'Sponsored Products',spend:'£791',sales:'£1,727',acos:'45.8%',acosCls:'ba',roas:'2.18×',cpc:'£0.92',status:'Active',statusCls:'bg'},
      {name:'UK · Research Universal Campaign — SP Auto',type:'Sponsored Products',spend:'£715',sales:'£850',acos:'84.1%',acosCls:'br',roas:'1.19×',cpc:'£0.68',status:'Active',statusCls:'bg'},
      {name:'UK · HYDRTE Travel Bottles — SP Auto',type:'Sponsored Products',spend:'£701',sales:'£887',acos:'79.0%',acosCls:'br',roas:'1.27×',cpc:'£0.34',status:'Active',statusCls:'bg'},
      {name:'UK · Lilibeth Brow Shapers — SP Manual',type:'Sponsored Products',spend:'£626',sales:'£1,304',acos:'48.0%',acosCls:'ba',roas:'2.08×',cpc:'£0.69',status:'Active',statusCls:'bg'},
      {name:'UK · Lilibeth Brow Shapers — SP Branded Manual',type:'Sponsored Products',spend:'£500',sales:'£1,827',acos:'27.4%',acosCls:'bg',roas:'3.65×',cpc:'£0.84',status:'Active',statusCls:'bg'}
    ] } },
  },
  },
  sections: {
    overview: {
      // Tasks + flags = STATIC SNAPSHOT of the NKV Project Scope board (NKV Beauty Account Tracker,
      // 14 Jun 2026). These become live once the nkv-sheet-proxy is deployed (see tools/nkv-sheet-proxy.gs)
      // and config.dataSource is switched to appsScript/overlay:'sections'.
      // 'Upcoming Tasks' card ← sheet "Upcoming" column.
      tasksSpec: { badge: 'Project scope', items: [
        {text:'Keyword update & optimise', sub:'Upcoming', active:false},
        {text:'Request listing images (Newnique)', sub:'Upcoming', active:false}
      ] },
      // 'In Progress' card ← sheet "In Progress" column.
      flagsSpec: { badge: '3 in progress', items: [
        {level:'amber', title:"Connecting Beckdale's WMS", sub:'Shipping · in progress'},
        {level:'amber', title:'Google Ads verification', sub:'Account queries · in progress'},
        {level:'amber', title:'Newnique listing optimisations', sub:'Graphics / A+ · in progress'}
      ] },
      // 'Completed' card ← sheet "Completed" column (Projects tab). Live via the proxy; this is the fallback.
      completedSpec: { badge: '4 completed', items: [
        {text:'All Brand Stores & A+ Content LIVE', sub:'Completed'},
        {text:'New prices implemented', sub:'Completed'},
        {text:'Tiered catalogue promo active', sub:'Completed'},
        {text:'Problem-solving code active', sub:'Completed'}
      ] },
      // Buy Box widget removed from the NKV Overview (config.layout.hide: sec-buybox-card); the Stock
      // Warnings card takes that slot. UK 99.3% / IE 99.8% featured-offer rate retained here for reference.
      // UK session conversion, December 2026 (MerchantSpring: 613 units ÷ 7,395 sessions, 1–30 Dec; 31 Dec sessions not reported yet at the
      // 1 Jan pull). November restated to 6.3% / 8,181 sessions.
      cvr: { val:'8.3%', note:'December 2026 · 7,395 sessions', sub:'UK · session conversion' },
      // FBA Stock Warnings = Amazon FBA low-stock / availability only (real, MerchantSpring UK 5 Nov 2026).
      // 21 of the 74 UK listings are at 0 stock (out of stock / suppressed) — 20 dormant Girlactik
      // long-tail SKUs plus Lilibeth Pink GB 2-Pack (OOS since 3 Oct); 42 listings sold in October.
      // (Account-health/strategy alerts moved to their own section — see ACCOUNT-HEALTH note below.)
      // ---- Overview cards — baked WEEKLY (config.overviewSource:'notion'; runbook tools/weekly-overview.routine.md) ----
      // First baked 12 Oct 2026 (review used as approved for this run by Ryan's instruction). The sheet-era
      // tasksSpec / flagsSpec / completedSpec above are ignored while overviewSource is 'notion'.
      // healthMgmtSpec ← "NKV — Client Notes (dashboard & reports)" task › Account Health (Approved — Solei, 16 Dec 2026; based on the 14 Dec 2026 Account Health Review);
      //                  ✅ Healthy lines for UK and US (SOP rule). 🔴 UK Nero Black and ⚠️ UK Lids 6mm 2-pack inventory notes moved to stockWarn.
      // adsStrategySpec ← same task › Advertising (fixed format: Overall, Best seller, Conversion, Flags, Budget + 2 Done).
      //                  Flags: internal "[TO CONFIRM: marketplace]" tag removed; "HYDRTE Black bottle is out of stock" sentence folded into stockWarn (names an OOS SKU).
      // stockWarn      ← warehouse stock (sections.inventory.restock, stock as of 29 Dec 2026; thresholds < 14 / < 30 days). Runbook change 3 Dec 2026.
      //                  24 & 31 Dec runs: Client Notes Awaiting Solei → health and ads cards unchanged (last approved 16 Dec).
      //                  No inventory notes folded in (the 29 Dec draft is not approved).
      //                  Card title/sub come from config.layout.relabel.
      healthMgmtSpec: { badge:'All healthy', subLabel:'Weekly review · 14 Dec 2026', items:[
        {level:'green',title:'UK — Account Health',sub:'Healthy · all metrics within Amazon\'s targets'},
        {level:'green',title:'US — Account Health',sub:'Healthy · all metrics within Amazon\'s targets'},
        {level:'green',title:'US — GrowPod stock returned from Amazon',sub:'Done 7 Dec · no further action on the US listing'},
        {level:'green',title:'US — Scalp Renewal Exfoliant listing reinstated',sub:'Done 26 Nov · selling again'}
      ] },
      adsStrategySpec: { badge:'UK TACoS on goal', subLabel:'Weekly review · 15 Dec 2026', items:[
        {level:'amber',title:'UK and US — Flags',sub:'In progress · UK: Whitening Kit push continues to 31 Dec; the Kit was roughly break-even after advertising (14 Nov–14 Dec). Hair-serum push reached its 15 Dec review; next steps under review. US: Newnique ads are paused ($7 spent 1–14 Dec); under review. Newnique: all three serums live; Organic serum picking up organic sales'},
        {level:'muted',title:'UK — Overall',sub:'TACoS 17.7% (4 weeks to 1 Dec) against a 20% goal; down from 18.1% the 4 weeks before'},
        {level:'muted',title:'UK — Best seller',sub:'Lids by Design Assortment Pack, £2,482 from 82 units (UK, 14 Nov–13 Dec, incl. VAT)'},
        {level:'muted',title:'UK — Conversion',sub:'8.8% UK session conversion (October 2026, 5,282 sessions)'},
        {level:'muted',title:'UK and US — Budget',sub:'UK December budget £3,000; £1,117 spent (1–14 Dec). US monthly budget $200; $7 spent (1–14 Dec)'},
        {level:'green',title:'UK — HYDRTE bottle bids moved towards the product targets that sell',sub:'Done 10 Dec'},
        {level:'green',title:'UK — Lids by Design unbranded bids adjusted: one costly product target lowered, one converting search raised',sub:'Done 10 Dec'}
      ] },
      stockWarn: { badge:'4 stock-up · 0 OOS', subLabel:'Stock · per market (FBA) · 29 Dec 2026', items:[
        {level:'red',title:'Hydrte Bottle Grey — UK IRL — stock-up this week',sub:'B0CHYT2KTC · ~2 days cover · 2 units · selling 32/30 days'},
        {level:'red',title:'Whitening Kit — UK IRL — stock-up this week',sub:'B08SCS43Q1 · ~2 days cover · 5 units · selling 75/30 days'},
        {level:'amber',title:'Newnique Organic Hair Oil — UK IRL — stock-up soon',sub:'B0F8QQ4M2G · ~22 days cover · 50 units · selling 69/30 days'},
        {level:'amber',title:'Newnique Hair Loss Serum — UK IRL — stock-up soon',sub:'B0F8QQGM8Y · ~26 days cover · 24 units · selling 28/30 days'}
      ] }
      // Account Health (strategy/performance alerts) card removed from the NKV Overview per client request.
    },
    pnl: {
      // Dec 2026 UK channel P&L, accrual basis (MerchantSpring getStoreProfitAndLoss, GMT, pulled 1 Jan 2027). 'Product sales' is the
      // report's ex-VAT item price (OurPricePrincipal), so the income rows foot to net revenue exactly. Per-unit uses 620 UK units sold in
      // Dec (getSalesByPeriod). Late fees/refunds may still post (November's re-pull moved net revenue +£206 to £10,807 and profit +£60 to
      // £1,741 after its bake). Ad spend here (£2,644) trails the campaigns report (£2,687). TACOS = ad spend ÷ gross sales inc. VAT (£15,726).
      statement: {
        fixedLabel: 'December 2026 (1–31) · financial basis (MerchantSpring)',
        summary: [ {val:'£12,623',lbl:'Net Revenue',color:'brand'}, {val:'£10,564',lbl:'Total Costs',color:'red'}, {val:'£2,060',lbl:'Net Profit',color:'amber'} ],
        margin: { pct:'16.3%', pctColor:'amber', note:'December 2026 (31-day) · financial basis (MerchantSpring) · UK channel', rows:[
          {lbl:'Net Revenue', val:'£12,623'},
          {lbl:'Advertising', val:'-£2,644', color:'red'},
          {lbl:'Selling & Shipping Fees', val:'-£3,756', color:'red'},
          {lbl:'COGS', val:'-£4,151', color:'red'},
          {lbl:'Net Profit', val:'£2,060', color:'amber', strong:true}
        ] },
        mkt: [
          {name:'United Kingdom',flag:'gb',revenue:'£12,623',adspend:'£2,644',net:'£2,060',netColor:'amber',margin:'16.3%',marginCls:'ba'}
        ],
        groups:[
          { header:'Income', rows:[
            {lbl:'Product sales', amount:'£13,225', pct:'104.8%', unit:'£21.33'},
            {lbl:'Refunds', amount:'-£368', pct:'-2.9%', unit:'-£0.59'},
            {lbl:'Reimbursements', amount:'£68', pct:'0.5%', unit:'£0.11'},
            {lbl:'Promotions', amount:'-£493', pct:'-3.9%', unit:'-£0.79'},
            {lbl:'Other income', amount:'£191', pct:'1.5%', unit:'£0.31'},
            {lbl:'Net revenue', amount:'£12,623', pct:'100.0%', unit:'£20.36', total:true}
          ] },
          { header:'Expenses', rows:[
            {lbl:'Advertising', amount:'£2,644', pct:'20.9%', unit:'£4.26'},
            {lbl:'Selling fees', amount:'£2,287', pct:'18.1%', unit:'£3.69'},
            {lbl:'Shipping & fulfilment fees', amount:'£1,469', pct:'11.6%', unit:'£2.37'},
            {lbl:'Cost of goods', amount:'£4,151', pct:'32.9%', unit:'£6.70'},
            {lbl:'Refunds & returns overheads', amount:'£13', pct:'0.1%', unit:'£0.02'},
            {lbl:'Other', amount:'£0', pct:'0.0%', unit:'£0.00'},
            {lbl:'Total expenses', amount:'£10,564', pct:'83.7%', unit:'£17.04', total:true}
          ] },
          { header:'Profit', rows:[
            {lbl:'PROFIT', amount:'£2,060', pct:'16.3%', unit:'£3.32', total:true, profit:true},
            {lbl:'Profit %', amount:'16.3%', accent:'amber'}
          ] },
          { header:'Metrics', rows:[
            {lbl:'TACOS %', amount:'16.8%'},
            {lbl:'Ad spend', amount:'£2,644'}
          ] }
        ]
      }
    },
    advertising: {
      // Real December 2026 UK ad totals (MerchantSpring generated 'campaigns' report, UK channel, GBP) — £2,687.22 spend /
      // £5,937.69 ad sales (getAdvertisingByChannels identical). Fallback only: the warehouse block supplies the per-period
      // Ad Metrics tiles. New-to-Brand = share of ad orders.
      metrics: [
      {lbl:'Total Spend',  val:'£2,687', id:'a-spend'},
      {lbl:'Ad Sales',     val:'£5,938', color:'brand'},
      {lbl:'ACOS',         val:'45.3%', color:'amber'},
      {lbl:'Avg. CPC',     val:'£0.60'},
      {lbl:'Impressions',  val:'981K'},
      {lbl:'New-to-Brand', val:'6.6%', color:'green'}
    ],
      // Ad budget = £3,000 for December (approved Client Notes, 16 Dec 2026 — see adsStrategySpec) vs real actual spend (MerchantSpring,
      // UK Dec 2026 = £2,687.22). The flat £3,500/mo forward forecast is carried from earlier bakes [TO CONFIRM].
      budgets: {
        subLabel: 'December 2026 · budget vs actual',
        headers: ['Monthly Budget','December Actual','Variance','Utilisation'],
        rows: [
          {name:'United Kingdom', flag:'gb', cells:['£3,000','£2,687','▼ £313 under','90%']},
          {name:'Total', total:true,         cells:['£3,000','£2,687','▼ £313 under','90%']}
        ]
      },
      forecast: [
        {month:'Jan', budget:'£3,500', pct:100, tacos:'<20%', tacosColor:'amber', roas:'—', opacity:0.7},
        {month:'Feb', budget:'£3,500', pct:100, tacos:'<20%', tacosColor:'amber', roas:'—', opacity:0.6}
      ],
      // Real per-campaign actuals (MerchantSpring generated campaigns reports, UK + US channels, Jan–Dec 2026, top 13 by spend;
      // status as of the latest report). Fallback list only — campaignsByPeriod below (6m/12m, baked) and the warehouse block
      // (mtd/may/3m, inside the Ads API history) supply the per-period tables.
      campaigns: [
        {name:"UK · Lids by Design - SP - Manual - XCTD",type:'Sponsored Products',spend:'£8,382',sales:'£21,817',acos:'38.4%',acosCls:'ba',roas:'2.60×',cpc:'£0.99',status:'Active',statusCls:'bg'},
        {name:"UK · Whitening Kits - SP - Manual - XCTD",type:'Sponsored Products',spend:'£6,026',sales:'£11,208',acos:'53.8%',acosCls:'ba',roas:'1.86×',cpc:'£0.90',status:'Paused',statusCls:'ba'},
        {name:"UK · Contours Rx Brand Banner",type:'Sponsored Brands',spend:'£2,722',sales:'£9,633',acos:'28.3%',acosCls:'bg',roas:'3.54×',cpc:'£0.52',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - PAT - XCTD",type:'Sponsored Products',spend:'£2,218',sales:'£5,690',acos:'39.0%',acosCls:'ba',roas:'2.57×',cpc:'£0.80',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£1,267',sales:'£14,048',acos:'9.0%',acosCls:'bg',roas:'11.09×',cpc:'£0.73',status:'Active',statusCls:'bg'},
        {name:"UK · Eye-Liners - TDS - SP - Manual - b6trau91",type:'Sponsored Products',spend:'£1,247',sales:'£2,580',acos:'48.3%',acosCls:'ba',roas:'2.07×',cpc:'£1.12',status:'Paused',statusCls:'ba'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup",type:'Sponsored Products',spend:'£1,026',sales:'£859',acos:'119.4%',acosCls:'br',roas:'0.84×',cpc:'£0.83',status:'Paused',statusCls:'ba'},
        {name:"UK · HYDRTE Travel Bottles - SP - Auto - XCTD",type:'Sponsored Products',spend:'£1,016',sales:'£1,304',acos:'77.9%',acosCls:'br',roas:'1.28×',cpc:'£0.32',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup",type:'Sponsored Products',spend:'£964',sales:'£983',acos:'98.1%',acosCls:'br',roas:'1.02×',cpc:'£0.73',status:'Paused',statusCls:'ba'},
        {name:"UK · Newnique Brand Defense - SP - Default Manual - XCTD",type:'Sponsored Products',spend:'£833',sales:'£1,578',acos:'52.8%',acosCls:'ba',roas:'1.89×',cpc:'£0.86',status:'Active',statusCls:'bg'},
        {name:"UK · HYDRTE Travel Bottles - SP - Manual - XCTD",type:'Sponsored Products',spend:'£628',sales:'£984',acos:'63.8%',acosCls:'br',roas:'1.57×',cpc:'£0.30',status:'Active',statusCls:'bg'},
        {name:"UK · Research - Universal Campaign - SP - Auto - XCTD",type:'Sponsored Products',spend:'£622',sales:'£619',acos:'100.5%',acosCls:'br',roas:'0.99×',cpc:'£0.64',status:'Active',statusCls:'bg'},
        {name:"UK · Lilibeth Brow Shapers - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£521',sales:'£1,896',acos:'27.5%',acosCls:'bg',roas:'3.64×',cpc:'£0.83',status:'Active',statusCls:'bg'}
      ],
      // 6m (Year to Date, Jan–Dec 2026) and 12m (also Jan–Dec 2026 this month, so the two lists are identical) start before the Ads API
      // history (26 Jul 2026), so the warehouse doesn't build them — baked here from generated campaigns reports (UK + US, $→£ at 0.78).
      campaignsByPeriod: {
      '6m': [
        {name:"UK · Lids by Design - SP - Manual - XCTD",type:'Sponsored Products',spend:'£8,382',sales:'£21,817',acos:'38.4%',acosCls:'ba',roas:'2.60×',cpc:'£0.99',status:'Active',statusCls:'bg'},
        {name:"UK · Whitening Kits - SP - Manual - XCTD",type:'Sponsored Products',spend:'£6,026',sales:'£11,208',acos:'53.8%',acosCls:'ba',roas:'1.86×',cpc:'£0.90',status:'Paused',statusCls:'ba'},
        {name:"UK · Contours Rx Brand Banner",type:'Sponsored Brands',spend:'£2,722',sales:'£9,633',acos:'28.3%',acosCls:'bg',roas:'3.54×',cpc:'£0.52',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - PAT - XCTD",type:'Sponsored Products',spend:'£2,218',sales:'£5,690',acos:'39.0%',acosCls:'ba',roas:'2.57×',cpc:'£0.80',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£1,267',sales:'£14,048',acos:'9.0%',acosCls:'bg',roas:'11.09×',cpc:'£0.73',status:'Active',statusCls:'bg'},
        {name:"UK · Eye-Liners - TDS - SP - Manual - b6trau91",type:'Sponsored Products',spend:'£1,247',sales:'£2,580',acos:'48.3%',acosCls:'ba',roas:'2.07×',cpc:'£1.12',status:'Paused',statusCls:'ba'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup",type:'Sponsored Products',spend:'£1,026',sales:'£859',acos:'119.4%',acosCls:'br',roas:'0.84×',cpc:'£0.83',status:'Paused',statusCls:'ba'},
        {name:"UK · HYDRTE Travel Bottles - SP - Auto - XCTD",type:'Sponsored Products',spend:'£1,016',sales:'£1,304',acos:'77.9%',acosCls:'br',roas:'1.28×',cpc:'£0.32',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup",type:'Sponsored Products',spend:'£964',sales:'£983',acos:'98.1%',acosCls:'br',roas:'1.02×',cpc:'£0.73',status:'Paused',statusCls:'ba'},
        {name:"UK · Newnique Brand Defense - SP - Default Manual - XCTD",type:'Sponsored Products',spend:'£833',sales:'£1,578',acos:'52.8%',acosCls:'ba',roas:'1.89×',cpc:'£0.86',status:'Active',statusCls:'bg'},
        {name:"UK · HYDRTE Travel Bottles - SP - Manual - XCTD",type:'Sponsored Products',spend:'£628',sales:'£984',acos:'63.8%',acosCls:'br',roas:'1.57×',cpc:'£0.30',status:'Active',statusCls:'bg'},
        {name:"UK · Research - Universal Campaign - SP - Auto - XCTD",type:'Sponsored Products',spend:'£622',sales:'£619',acos:'100.5%',acosCls:'br',roas:'0.99×',cpc:'£0.64',status:'Active',statusCls:'bg'},
        {name:"UK · Lilibeth Brow Shapers - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£521',sales:'£1,896',acos:'27.5%',acosCls:'bg',roas:'3.64×',cpc:'£0.83',status:'Active',statusCls:'bg'}
      ],
'12m': [
        {name:"UK · Lids by Design - SP - Manual - XCTD",type:'Sponsored Products',spend:'£8,382',sales:'£21,817',acos:'38.4%',acosCls:'ba',roas:'2.60×',cpc:'£0.99',status:'Active',statusCls:'bg'},
        {name:"UK · Whitening Kits - SP - Manual - XCTD",type:'Sponsored Products',spend:'£6,026',sales:'£11,208',acos:'53.8%',acosCls:'ba',roas:'1.86×',cpc:'£0.90',status:'Paused',statusCls:'ba'},
        {name:"UK · Contours Rx Brand Banner",type:'Sponsored Brands',spend:'£2,722',sales:'£9,633',acos:'28.3%',acosCls:'bg',roas:'3.54×',cpc:'£0.52',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - PAT - XCTD",type:'Sponsored Products',spend:'£2,218',sales:'£5,690',acos:'39.0%',acosCls:'ba',roas:'2.57×',cpc:'£0.80',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£1,267',sales:'£14,048',acos:'9.0%',acosCls:'bg',roas:'11.09×',cpc:'£0.73',status:'Active',statusCls:'bg'},
        {name:"UK · Eye-Liners - TDS - SP - Manual - b6trau91",type:'Sponsored Products',spend:'£1,247',sales:'£2,580',acos:'48.3%',acosCls:'ba',roas:'2.07×',cpc:'£1.12',status:'Paused',statusCls:'ba'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup",type:'Sponsored Products',spend:'£1,026',sales:'£859',acos:'119.4%',acosCls:'br',roas:'0.84×',cpc:'£0.83',status:'Paused',statusCls:'ba'},
        {name:"UK · HYDRTE Travel Bottles - SP - Auto - XCTD",type:'Sponsored Products',spend:'£1,016',sales:'£1,304',acos:'77.9%',acosCls:'br',roas:'1.28×',cpc:'£0.32',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup",type:'Sponsored Products',spend:'£964',sales:'£983',acos:'98.1%',acosCls:'br',roas:'1.02×',cpc:'£0.73',status:'Paused',statusCls:'ba'},
        {name:"UK · Newnique Brand Defense - SP - Default Manual - XCTD",type:'Sponsored Products',spend:'£833',sales:'£1,578',acos:'52.8%',acosCls:'ba',roas:'1.89×',cpc:'£0.86',status:'Active',statusCls:'bg'},
        {name:"UK · HYDRTE Travel Bottles - SP - Manual - XCTD",type:'Sponsored Products',spend:'£628',sales:'£984',acos:'63.8%',acosCls:'br',roas:'1.57×',cpc:'£0.30',status:'Active',statusCls:'bg'},
        {name:"UK · Research - Universal Campaign - SP - Auto - XCTD",type:'Sponsored Products',spend:'£622',sales:'£619',acos:'100.5%',acosCls:'br',roas:'0.99×',cpc:'£0.64',status:'Active',statusCls:'bg'},
        {name:"UK · Lilibeth Brow Shapers - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£521',sales:'£1,896',acos:'27.5%',acosCls:'bg',roas:'3.64×',cpc:'£0.83',status:'Active',statusCls:'bg'}
      ]
      },
      // Campaign-type pie for the same windows (UK + US campaigns reports; SP #404935 / SB #9caf78 / SD #e8a87c).
      campaignMixByPeriod: {
      '6m': { all:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.9,sales:'£72.0k',acos:'42.5%'},{name:'Sponsored Brands',color:'#9caf78',pct:11.8,sales:'£9.7k',acos:'29.1%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, uk:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.9,sales:'£71.8k',acos:'41.9%'},{name:'Sponsored Brands',color:'#9caf78',pct:11.8,sales:'£9.7k',acos:'29.1%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, usa:{slices:[{name:'Sponsored Products',color:'#404935',pct:100.0,sales:'£0.2k',acos:'222.4%'}]} },
'12m': { all:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.9,sales:'£72.0k',acos:'42.5%'},{name:'Sponsored Brands',color:'#9caf78',pct:11.8,sales:'£9.7k',acos:'29.1%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, uk:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.9,sales:'£71.8k',acos:'41.9%'},{name:'Sponsored Brands',color:'#9caf78',pct:11.8,sales:'£9.7k',acos:'29.1%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, usa:{slices:[{name:'Sponsored Products',color:'#404935',pct:100.0,sales:'£0.2k',acos:'222.4%'}]} }
      }
    },
    inventory: {
      // Real FBA stock snapshot from the MerchantSpring product report (qty + days-cover per listing, 1 Dec 2026; sales = November).
      // 40 UK listings sold in November; 39 of them are in stock (Lilibeth Purple 2-Pack OOS since 11 Nov). 63 UK listings in total,
      // 21 at 0 stock (mostly dormant Girlactik long-tail). Stock-up watch = selling listings under 30 days cover (or OOS);
      // B5 Prep Pads and the 6mm 2-Pack sit right on 30 days. No dispatch-rate source → the Dispatch card auto-hides (app.js).
      kpis: [
        {bar:'green', lbl:'In Stock', val:'39', dCls:'du', d:'SKUs · 1 OOS now', s:'of 40 sold listings'},
        {bar:'#404935', lbl:'Units on Hand', val:'1,384', dCls:'df', d:'FBA total', s:'across 39 selling SKUs'},
        {bar:'amber', lbl:'Stock-up Watch', val:'2', dCls:'df', dColor:'amber', d:'selling · <30d cover', s:'+2 at ~30 days · see list'},
        {bar:'amber', lbl:'Out of Stock', val:'21', dCls:'df', dColor:'amber', d:'of 63 UK listings', s:'mostly dormant Girlactik'}
      ],
      stock: [
        {dot:'dg', name:'Contours Rx Lids by Design — Assortment 4–7mm', note:'B0FYR8DQ2G · UK · top seller (83 in Nov)', units:'125 units', days:'~46 days'},
        {dot:'dg', name:'Contours Rx Lids by Design — 4mm', note:'B08MJ1PSXN · UK · Contours Rx', units:'102 units', days:'~73 days'},
        {dot:'dg', name:'Contours Rx Lids by Design — 7mm', note:'B018EDU1DA · UK · Contours Rx', units:'88 units', days:'~73 days'},
        {dot:'dg', name:'Contours Rx Lids by Design — 6mm', note:'B018EHOJ2K · UK · Contours Rx', units:'68 units', days:'~78 days'},
        {dot:'dg', name:'White Luxe Teeth Whitening Kit', note:'B08SCS43Q1 · UK · White Luxe', units:'44 units', days:'~44 days'},
        {dot:'dg', name:'Contours Rx Lids by Design — 5mm', note:'B018EHTG5K · UK · Contours Rx', units:'40 units', days:'~36 days'},
        {dot:'da', name:'Contours Rx B5 Eyelid Prep Pads', note:'B08DL7W3N3 · UK · low cover', units:'7 units', unitsColor:'amber', days:'~30 days', daysColor:'amber'},
        {dot:'dr', name:'Hydrte Travel Bottle Nero Black', note:'B0CHYNZMXR · UK · low cover', units:'4 units', unitsColor:'red', days:'~5 days', daysColor:'red'}
      ],
      restock: [
        {level:'red', title:'Hydrte Travel Bottle Nero Black — UK', sub:'B0CHYNZMXR · ~5 days cover · 4 units · selling 25/mo — stock-up this week'},
        {level:'red', title:'Lilibeth Brow Shaper Purple 2-Pack — UK', sub:'B0FFDSR57K · out of stock since 11 Nov · sold 1 in Nov — stock-up this week'},
        {level:'amber', title:'Contours Rx B5 Eyelid Prep Pads — UK', sub:'B08DL7W3N3 · ~30 days cover · 7 units · selling 7/mo — stock-up soon'},
        {level:'amber', title:'Contours Rx Lids by Design 2-Pack 6mm — UK', sub:'B0C12KT8L6 · ~30 days cover · 4 units · selling 4/mo — stock-up soon'}
      ],
      // Supplier Purchase Orders (manufacturer reorder forecast). STATIC fallback transcribed from the
      // tracker; the nkv-sheet-proxy overlays this live once deployed. level = Order-By-Latest urgency.
      supplierPOs: [
        {product:'Contours Rx', lastsUntil:'June', checkAgain:'July', orderBy:'18th August', level:'amber', note:'Nailah is aware'},
        {product:'Newnique', lastsUntil:'March', checkAgain:'October', orderBy:'November', level:'green', note:'Check ZQ Portal'},
        {product:'White Luxe (Kits)', lastsUntil:'August', checkAgain:'July', orderBy:'August', level:'amber', note:'Make sure enough stock for Dec/Jan'},
        {product:'Girlactik', lastsUntil:'July', checkAgain:'May', orderBy:'June/July', level:'red', note:'?'},
        {product:'White Luxe (Strips)', lastsUntil:'Good for now', checkAgain:'January', orderBy:'—', level:'', note:''}
      ],
      // Per-market FBA stock (MerchantSpring product report, 1 Dec 2026). 'all'/'uk' use the default
      // kpis/stock/restock above. Ireland ships FBA from the UK pool (its quantities are the SAME units as UK — not additional);
      // USA is the Newnique-only seller account (4 live ASINs, all in stock). Selected via the market chip (app.js).
      kpisByMarket: {
        irl: [
          {bar:'green', lbl:'In Stock', val:'22', dCls:'du', d:'of 24 listings', s:'2 OOS · incl. Newnique Scalp Exfoliant'},
          {bar:'#404935', lbl:'Units on Hand', val:'932', dCls:'df', d:'FBA total', s:'shared UK pool · not additional'},
          {bar:'green', lbl:'Stock-up Watch', val:'0', dCls:'du', d:'healthy cover', s:'early stage · 5 listings sold in Nov'},
          {bar:'amber', lbl:'Out of Stock', val:'2', dCls:'df', dColor:'amber', d:'none selling in Nov', s:'Scalp Exfoliant 0 since 30 Nov'}
        ],
        usa: [
          {bar:'green', lbl:'In Stock', val:'4', dCls:'du', d:'of 4 ASINs', s:'Newnique · 0 OOS'},
          {bar:'#404935', lbl:'Units on Hand', val:'223', dCls:'df', d:'FBA total', s:'across 4 SKUs'},
          {bar:'green', lbl:'Stock-up Watch', val:'0', dCls:'du', d:'healthy cover', s:'all 4 in stock · 100+ days'},
          {bar:'green', lbl:'Out of Stock', val:'0', dCls:'du', d:'catalogue 4 SKUs', s:'all in stock'}
        ]
      },
      stockByMarket: {
        irl: [
          {dot:'dg', name:'Contours Rx Assortment 4–7mm', note:'B0FYR8DQ2G · IE · sold 2 in Nov', units:'125 units', days:'ample'},
          {dot:'dg', name:'White Luxe Teeth Whitening Strips', note:'B0BGXL73X6 · IE · White Luxe', units:'113 units', days:'ample'},
          {dot:'dg', name:'Contours Rx Lids by Design — 4mm', note:'B08MJ1PSXN · IE · sold 1 in Nov', units:'102 units', days:'ample'},
          {dot:'dg', name:'Contours Rx Lids by Design — 7mm', note:'B018EDU1DA · IE · Contours Rx', units:'88 units', days:'ample'},
          {dot:'dg', name:'Contours Rx Lids by Design — 6mm', note:'B018EHOJ2K · IE · Contours Rx', units:'68 units', days:'ample'},
          {dot:'dg', name:'Newnique Hair Loss Serum', note:'B0F8QQGM8Y · IE · sold 1 in Nov', units:'31 units', days:'ample'},
          {dot:'dg', name:'Contours Rx Lids by Design — 8mm', note:'B07Y2P3THB · IE · sold 1 in Nov', units:'20 units', days:'ample'},
          {dot:'dr', name:'Newnique Scalp Renewal Exfoliant', note:'B0F8QLYNMQ · IE · out of stock since 30 Nov · no IE sales', units:'0 units', unitsColor:'red', days:'OOS', daysColor:'red'}
        ],
        usa: [
          {dot:'dg', name:'Newnique Advanced Hair Growth Serum', note:'B0F8QMT775 · US · 2 units in Nov', units:'65 units', days:'ample'},
          {dot:'dg', name:'Newnique Scalp Exfoliant', note:'B0F8QLYNMQ · US · no sales in Nov', units:'61 units', days:'ample'},
          {dot:'dg', name:'Newnique Hair Loss Serum', note:'B0F8QQGM8Y · US · no sales in Nov', units:'59 units', days:'ample'},
          {dot:'dg', name:'Newnique Organic Hair Growth Oil', note:'B0F8QQ4M2G · US · top seller in Nov (10 units)', units:'38 units', days:'~114 days'}
        ]
      },
      // NB: rows in these per-market lists must NOT mention a *different* market's code (UK/USA/DE…) —
      // applyMarketFilter scans row text and would hide a row tagged with a market other than the chip.
      restockByMarket: {
        irl: [
          {level:'amber', title:'Newnique Scalp Renewal Exfoliant (IE)', sub:'B0F8QLYNMQ · out of stock since 30 Nov · no IE sales in Nov · low priority — stock-up with the next Newnique shipment'}
        ],
        usa: [
          {level:'green', title:'No stock-up needed — all 4 Newnique SKUs have 100+ days cover', sub:'4 live ASINs · 223 units on hand · 12 units sold in Nov'}
        ]
      },
      // US is a separate Newnique-only seller account — the UK manufacturer PO forecast doesn't apply, so
      // hide the Supplier POs card there. Ireland ships from the UK pool, so it keeps the UK PO table.
      supplierPOsByMarket: { usa: [] }
    },
    products: {
      // KPIs + by-market table = June 2026 (page period). Groups card = trailing 12 months (its label).
      kpis: [
        {bar:'#404935',lbl:'Active SKUs',val:'73',dCls:'df',d:'UK listings',s:'42 sold in Jun'},
        {bar:'var(--green)',lbl:'Top Brand Rev.',val:'£9,678',dCls:'du',d:'Contours Rx',s:'69% of Jun sales'},
        {bar:'var(--blue)',lbl:'Orders (Jun)',val:'510',dCls:'dd',d:'▼ 7.4% MoM',s:'551 orders May'},
        {bar:'var(--amber)',lbl:'ASP',val:'£25.44',dCls:'df',d:'Jun avg',s:'per unit'}
      ],
      table: [
        {name:'United Kingdom',flag:'gb',revenue:'£14,144',units:'556',orders:'510',cvr:'9.8%',cvrCls:'bg',aov:'£27.73'},
        {name:'Ireland',flag:'ie',revenue:'£224',units:'7',orders:'7',cvr:'5.0%',cvrCls:'ba',aov:'£32.00'},
        {name:'United States',flag:'us',revenue:'£644',units:'59',orders:'47',cvr:'—',cvrCls:'bb',aov:'£13.70'}
      ],
      // Trailing 12 months (Jul 2025–Jun 2026) by brand · UK · real MerchantSpring product report.
      // Brand split allocated from June's real per-brand sales mix (same methodology already used for
      // Ireland's brand split below) applied to the 12-mo UK total; ad spend/TACOS scaled the same way.
      // OOS Rate = share of the brand's SKUs currently out of stock (all 0% — catalogue fully in stock now;
      // contrast the period OOS-time metric on the Overview).
      groups: [
        {name:'Contours Rx — Eyelid Strips',sales:'£116,013',units:'4,465',pct:'69%',oosRate:'0%',oosCls:'bg'},
        {name:'White Luxe — Teeth Whitening',sales:'£22,293',units:'858',pct:'13%',oosRate:'0%',oosCls:'bg'},
        {name:'Newnique — Hair Growth',sales:'£13,971',units:'538',pct:'8%',oosRate:'0%',oosCls:'bg'},
        {name:'Lilibeth — Brow & Dermaplaning',sales:'£11,963',units:'460',pct:'7%',oosRate:'0%',oosCls:'bg'},
        {name:'Girlactik — Eyeliner',sales:'£4,925',units:'190',pct:'3%',oosRate:'0%',oosCls:'bg'}
      ]
    },
    charts: {
      // Rolling trailing-6-month window — shift forward one month + append the new month on every
      // re-bake (drop the oldest). Values are MerchantSpring actuals (uk == top-level 'all'; irl/usa
      // are the per-market overlays), same convention as dateRanges. Revenue = current settled monthly
      // buckets (GMT) — Sep restated to the settled bucket (£12,315). Oct ad spend = campaigns report (£2,143, TACOS 18.8%);
      // May–Aug ad spend as previously reconciled; Sep UK spend £2,793 / TACOS 22.7% (getAdvertisingByChannels, settled).
      months: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
      rev: { all:[15290, 14079, 13122, 17869, 12315, 11398], uk:[15290, 14079, 13122, 17869, 12315, 11398], irl:[481, 224, 356, 233, 214, 105], usa:[0, 644, 714, 451, 197, 99] },
      adSpend: { all:[3241, 2932, 2593, 2779, 2793, 2143], uk:[3241, 2932, 2593, 2779, 2793, 2143], irl:[0,0,0,0,0,0], usa:[0, 29, 74, 3, 192, 11] },
      adTacos: { all:[21.2, 20.8, 19.8, 15.6, 22.7, 18.8], uk:[21.2, 20.8, 19.8, 15.6, 22.7, 18.8], irl:[0,0,0,0,0,0], usa:[0, 4.5, 10.4, 0.7, 97.5, 10.8] }
    }
  }
};

/* Products page — period + MARKET aware (MerchantSpring, pulled 1 Jan 2027). The KPI row and the Sales-by-Brand
   groups follow the date selector (and the market chip). Windows: may = Dec 2026, 3m = Oct–Dec, 6m = YEAR TO DATE
   (Jan–Dec 2026, matching the dropdown), 12m = Jan–Dec 2026 (same window as YTD this month). UK = channel actuals (getSalesByPeriod
   monthly buckets, GMT, includeTax:true; orders from getSalesByChannels); brand splits / Top Brand Rev from generated
   salesByProduct reports (includeNoInventory:true) — brand sums equal the channel totals exactly in every window.
   Ireland €-converted at 0.855; USA $-converted at 0.78. The Performance-by-Market table (tableByPeriod) is owned by the
   warehouse block at the end of the file. */
(function () {
  var P = window.DASHBOARD_DATA.sections.products;
  var LBL = { may: 'Dec', '3m': '3-mo', '6m': 'YTD', '12m': '12-mo' };
  var UK = {
    may: { rev:'£15,606', units:620, orders:566, aov:'£27.57', cvr:'8.3%', asp:'£25.17', topRev:'£9,153', topPct:'59%', sold:38 },
    '3m': { rev:'£40,606', units:1600, orders:1477, aov:'£27.49', cvr:'7.5%', asp:'£25.38', topRev:'£26,656', topPct:'66%', sold:44 },
    '6m': { rev:'£173,480', units:6619, orders:6186, aov:'£28.04', cvr:'8.1%', asp:'£26.21', topRev:'£121,122', topPct:'70%', sold:76 },
    '12m': { rev:'£173,480', units:6619, orders:6186, aov:'£28.04', cvr:'8.1%', asp:'£26.21', topRev:'£121,122', topPct:'70%', sold:76 }
  };
  var IRL = {
    may: { rev:'£401', units:10, orders:9, aov:'£44.55', cvr:'6.2%' },
    '3m': { rev:'£722', units:19, orders:18, aov:'£40.11', cvr:'3.8%' },
    '6m': { rev:'£3,408', units:102, orders:96, aov:'£35.50', cvr:'3.4%' },
    '12m': { rev:'£3,408', units:102, orders:96, aov:'£35.50', cvr:'3.4%' }
  };
  var GROUPS = {
    // [name, sales, units, %share, adSpend, TACOS, tacosCls, CVR, cvrCls] — all four periods re-baked
    // 1 Jan 2027 from generated salesByProduct reports (GMT, includeTax:true, includeNoInventory:true — without it delisted/OOS
    // SKUs drop out), grouped by brand; brand totals equal the channel totals in every window (Dec £15,605.62 exact). CVR = ordered
    // units ÷ sessions from generated trafficAndConversion (view:'skus') reports summed by brand ('—' under 50 sessions; 31 Dec sessions
    // had not landed, so Dec CVR reads slightly high). Product-level ad spend excludes unallocated campaign spend (Dec £2,448 vs channel
    // £2,687), so TACOS is a floor. Girlactik: no sales since Sep → row kept at £0 with '—'. While and Wonder shown only where it sold.
    // Hydrte Dec CVR 1.9% on 2,114 sessions — flagged for a listing/ads check.
    // bg <20% · ba 20–40% · br >40% (TACOS); CVR bg ≥8% · ba 3–8% · br <3%.
    may:  [['Contours Rx — Eyelid Strips','£9,153',265,'59%','£688','7.5%','bg','10.2%','bg'],['White Luxe — Teeth Whitening','£3,438',85,'22%','£602','17.5%','bg','8.8%','bg'],['Newnique — Hair Growth','£1,362',140,'9%','£756','55.5%','br','10.2%','bg'],['Hydrte — Travel Bottles','£839',40,'5%','£302','36.0%','ba','1.9%','br'],['Lilibeth — Brow & Dermaplaning','£814',90,'5%','£100','12.3%','bg','26.1%','bg'],['Girlactik — Eyeliner','£0',0,'0%','£0','—','bb','—','bb']],
    '3m':  [['Contours Rx — Eyelid Strips','£26,656',786,'66%','£1,961','7.4%','bg','10.6%','bg'],['White Luxe — Teeth Whitening','£5,680',162,'14%','£1,558','27.4%','ba','6.8%','ba'],['Newnique — Hair Growth','£3,518',282,'9%','£1,616','45.9%','br','8.1%','bg'],['Hydrte — Travel Bottles','£2,387',114,'6%','£999','41.8%','br','1.7%','br'],['Lilibeth — Brow & Dermaplaning','£2,365',256,'6%','£297','12.5%','bg','19.9%','bg'],['Girlactik — Eyeliner','£0',0,'0%','£0','—','bb','—','bb']],
    '6m':  [['Contours Rx — Eyelid Strips','£121,122',3589,'70%','£12,115','10.0%','bg','9.4%','bg'],['White Luxe — Teeth Whitening','£20,128',620,'12%','£7,221','35.9%','ba','5.5%','ba'],['Newnique — Hair Growth','£11,494',679,'7%','£5,703','49.6%','br','5.7%','ba'],['Lilibeth — Brow & Dermaplaning','£10,839',1162,'6%','£1,828','16.9%','bg','18.0%','bg'],['Girlactik — Eyeliner','£5,522',364,'3%','£1,747','31.6%','ba','10.8%','bg'],['Hydrte — Travel Bottles','£4,297',201,'2%','£1,808','42.1%','br','2.0%','br'],['While and Wonder — Tummy Time Play Mat','£78',4,'0%','£0','0.0%','bg','3.3%','ba']],
    '12m':  [['Contours Rx — Eyelid Strips','£121,122',3589,'70%','£12,115','10.0%','bg','9.4%','bg'],['White Luxe — Teeth Whitening','£20,128',620,'12%','£7,221','35.9%','ba','5.5%','ba'],['Newnique — Hair Growth','£11,494',679,'7%','£5,703','49.6%','br','5.7%','ba'],['Lilibeth — Brow & Dermaplaning','£10,839',1162,'6%','£1,828','16.9%','bg','18.0%','bg'],['Girlactik — Eyeliner','£5,522',364,'3%','£1,747','31.6%','ba','10.8%','bg'],['Hydrte — Travel Bottles','£4,297',201,'2%','£1,808','42.1%','br','2.0%','br'],['While and Wonder — Tummy Time Play Mat','£78',4,'0%','£0','0.0%','bg','3.3%','ba']]
  };
  function num(x) { return x.toLocaleString('en-GB'); }
  function gbp(s) { return Number(String(s).replace(/[^0-9.]/g, '')); }
  var USA = {
    may: { rev:'£46', units:7, orders:5, aov:'£9.17', adSpend:'£5', tacos:'11.3%' },
    '3m': { rev:'£238', units:30, orders:25, aov:'£9.51', adSpend:'£188', tacos:'79.0%' },
    '6m': { rev:'£2,243', units:191, orders:185, aov:'£12.12', adSpend:'£486', tacos:'21.7%' },
    '12m': { rev:'£2,243', units:191, orders:185, aov:'£12.12', adSpend:'£486', tacos:'21.7%' }
  };
  // 'All Markets' = UK + Ireland + USA combined (USA placed its first real orders in June 2026).
  // Ireland is ~100% Contours Rx, so it rolls into Top Brand; USA is 100% Newnique, so it doesn't.
  function allCards(u, r, a, lbl) {
    var rev = gbp(u.rev) + gbp(r.rev) + gbp(a.rev), units = u.units + r.units + a.units, orders = u.orders + r.orders + a.orders;
    var topRev = gbp(u.topRev) + gbp(r.rev);
    return [
      { bar:'#404935',      lbl:'Active SKUs',    val:'65',                                dCls:'df', d:'UK + IRL + USA',    s:u.sold + ' sold (' + lbl + ')' },
      { bar:'var(--green)', lbl:'Top Brand Rev.', val:'£' + num(Math.round(topRev)),       dCls:'du', d:'Contours Rx',       s:Math.round(topRev / rev * 100) + '% of ' + lbl + ' sales' },
      { bar:'var(--blue)',  lbl:'Orders',         val:num(orders),                         dCls:'df', d:lbl + ' · All Markets', s:'AOV £' + (rev / orders).toFixed(2) },
      { bar:'var(--amber)', lbl:'ASP',            val:'£' + (rev / units).toFixed(2),      dCls:'df', d:lbl + ' avg',        s:'per unit' }
    ];
  }
  function ukCards(u, lbl) { return [
    { bar:'#404935',      lbl:'Active SKUs',    val:'65',          dCls:'df', d:'UK listings',  s:u.sold + ' sold (' + lbl + ')' },
    { bar:'var(--green)', lbl:'Top Brand Rev.', val:u.topRev,      dCls:'du', d:'Contours Rx',  s:u.topPct + ' of ' + lbl + ' sales' },
    { bar:'var(--blue)',  lbl:'Orders',         val:num(u.orders), dCls:'df', d:lbl + ' actuals', s:'AOV ' + u.aov },
    { bar:'var(--amber)', lbl:'ASP',            val:u.asp,         dCls:'df', d:lbl + ' avg',     s:'per unit' }
  ]; }
  function irlCards(r, lbl) { return [
    { bar:'#404935',      lbl:'Active SKUs',    val:'12',          dCls:'df', d:'IRL listings', s:'early stage' },
    { bar:'var(--green)', lbl:'Top Brand Rev.', val:r.rev,         dCls:'du', d:'Contours Rx',  s:'~100% of IRL' },
    { bar:'var(--blue)',  lbl:'Orders',         val:num(r.orders), dCls:'df', d:lbl + ' actuals', s:'AOV ' + r.aov },
    { bar:'var(--amber)', lbl:'ASP',            val:r.aov,         dCls:'df', d:lbl + ' avg',     s:'per unit' }
  ]; }
  function usaCards(a, lbl) { return [
    { bar:'#404935',      lbl:'Active SKUs',    val:'4',           dCls:'df', d:'Newnique · live', s:'trading since Jun 2026' },
    { bar:'var(--green)', lbl:'Top Brand Rev.', val:a.rev,         dCls:'df', d:'Newnique',         s:'~100% of USA' },
    { bar:'var(--blue)',  lbl:'Orders',         val:num(a.orders), dCls:'df', d:lbl + ' actuals',   s:'AOV ' + a.aov },
    { bar:'var(--amber)', lbl:'ASP',            val:a.aov,         dCls:'df', d:lbl + ' avg',       s:'per unit' }
  ]; }
  function rows(u, r, a) { return [
    { name:'United Kingdom', flag:'gb', revenue:u.rev, units:num(u.units), orders:num(u.orders), cvr:u.cvr, cvrCls:'bg', aov:u.aov },
    { name:'Ireland',        flag:'ie', revenue:r.rev, units:num(r.units), orders:num(r.orders), cvr:r.cvr, cvrCls:'ba', aov:r.aov },
    { name:'United States',  flag:'us', revenue:a.rev, units:num(a.units), orders:num(a.orders), cvr:'—',   cvrCls:'bb', aov:a.aov }
  ]; }
  function grp(g) { return g.map(function (x) { return { name:x[0], sales:x[1], units:num(x[2]), pct:x[3], adSpend:x[4], tacos:x[5], tacosCls:x[6], cvr:x[7], cvrCls:x[8], oosRate:'0%', oosCls:'bg' }; }); }
  // Ireland — early-stage, NO ads (so Ad Spend £0 / TACOS n/a). Only three brands sell there; the split
  // is allocated from the real trailing-12mo IE brand mix (MerchantSpring product report: Contours Rx 82%
  // / White Luxe 10% / Newnique 8% by sales, 74/12/14 by units) applied to each period's IE actuals.
  function irlGroups(r) {
    var rev = gbp(r.rev), u = r.units;
    function row(name, sShare, uShare, pct) {
      return { name:name, sales:'£' + num(Math.round(rev * sShare)), adSpend:'£0', tacos:null,
               units:num(Math.round(u * uShare)), pct:pct, oosRate:'0%', oosCls:'bg' };
    }
    return [
      row('Contours Rx — Eyelid Strips', 0.82, 0.74, '82%'),
      row('White Luxe — Teeth Whitening', 0.10, 0.12, '10%'),
      row('Newnique — Hair Growth', 0.08, 0.14, '8%')
    ];
  }
  // USA — Newnique only, 100% of USA. Ad spend per window from getSalesByPeriod / campaigns reports (US$, converted at 0.78):
  // Dec $6.65 spend (ads paused) vs $58.79 sales; Nov was $220.60 vs $118.72 (TACOS 186%).
  function usaGroups(a, p) {
    var t = parseFloat(a.tacos);
    return [
      { name:'Newnique — Hair Growth', sales:a.rev, adSpend:a.adSpend, tacos:a.tacos,
        tacosCls: t < 20 ? 'bg' : t <= 40 ? 'ba' : 'br', units:num(a.units), pct:'100%', oosRate:'0%', oosCls:'bg' }
    ];
  }
  P.kpisByPeriod = {}; P.tableByPeriod = {}; P.groupsByPeriod = {};
  ['may', '3m', '6m', '12m'].forEach(function (p) {
    var u = UK[p], r = IRL[p], a = USA[p], lbl = LBL[p], uc = ukCards(u, lbl), g = grp(GROUPS[p]);
    P.kpisByPeriod[p]   = { all:allCards(u, r, a, lbl), uk:uc, irl:irlCards(r, lbl), usa:usaCards(a, lbl) };
    P.tableByPeriod[p]  = rows(u, r, a);
    P.groupsByPeriod[p] = { all:g, uk:g, irl:irlGroups(r), usa:usaGroups(a, p) };
  });
})();

/* ============================================================================================
   SHOPIFY (D2C) — sections.shopify  ·  brand-filtered: All / Newnique / Contours Rx (2 stores)
   --------------------------------------------------------------------------------------------
   'may' (December 2026), '3m' (Oct–Dec), '6m' (Year to Date · Jan–Dec) and '12m' (Jan–Dec 2026, same window as YTD this month) re-baked
   1 Jan 2027, native GBP, Contours Rx order-side = TOTAL REVENUE INCLUDING VAT (includeTax:true; Dec £1,205.10 reconciles to the
   penny between the monthly bucket and the per-product pull, and every window's product sum equals the
   monthly-bucket sum). VAT only started appearing in the data mid-year; earlier months carry none.
   Pairs two sources, mirroring the Amazon side:
   • ORDER-SIDE (revenue, orders, AOV, units, product mix, stock-on-hand) → MerchantSpring's Shopify
     channels — Contours Rx ch 33616599, Newnique ch 110450469.
   • SESSION-SIDE (sessions, CVR, the cart→checkout→purchase funnel, traffic-by-channel) → GA4 via the
     Reporting Ninja connector (properties/394327082 Contours Rx, properties/506386258 Newnique).
   Revenue fell 12.8% MoM in December (£1,382→£1,205). GA4 sessions doubled (619→1,273): paid Cross-network traffic resumed
   (15→559 sessions) without more orders (43→38), so conversion halved (4.0%→2.1%).
   GA4 'Reached Checkout' exceeds 'Added to Cart' in December (45 vs 42) and Oct–Dec (131 vs 123) — a tracking gap (e.g. express
   checkout skips add_to_cart), so the checkout step is shown as unavailable for those two windows.
   Per-product 'orders' show '—' (the product report has units, not orders). GA4 purchases (27 Dec) run below the
   Orders KPI (38) — orders include repeat/manual/no-session orders; both valid, kept separate.
   "Returning Cust." stays unavailable (GA4 shows purchasers = first-time purchasers, 27 = 27; split not trustworthy).
   Newnique: MerchantSpring shows partial order history (May–Oct 2026, £0 in Nov, 5 orders / £112.98 in Dec) — its
   ORDER-SIDE cards stay "pending Executive integration" until the feed is confirmed complete [TO CONFIRM]; its GA4
   session-side IS live (230 sessions Dec). 'all' equals Contours Rx (see the derivation at the bottom).
   Read by app.js → renderShopify() / renderShopBrands(); follows the shared date-range selector. */
window.DASHBOARD_DATA.sections.shopify = {
  brands: [
    { key: 'all',        label: 'All' },
    { key: 'newnique',   label: 'Newnique' },
    { key: 'contoursrx', label: 'Contours Rx' }
  ],
  data: {
    contoursrx: {
      label: 'Contours Rx UK', store: 'contours-rx.co.uk',
      // 6-month revenue trend (Jul 2026 → Dec 2026), MerchantSpring Shopify channel 33616599, TOTAL REVENUE
      // INCLUDING VAT (includeTax:true). Monthly buckets (GMT); Dec £1,205.10 ties to the penny with the per-product breakdown.
      chart: {
        max: 4000, yTicks: ['£4k', '£3k', '£2k', '£1k', '£0'],
        xLabels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], xHighlight: '#404935',
        series: [ { values: [2387,3919,1499,1341,1382,1205], color: '#404935', area: true, main: true } ],
        legend: [ { name: 'Revenue (inc. VAT)', color: '#404935' } ]
      },
      // Current on-hand snapshot from MerchantSpring (Shopify channel, 1 Jan 2027). Cover = vs Dec run-rate (42 Lids units).
      // Lids 2,765 → 2,850 vs 1 Dec despite 42 sold (+127 net: stock-in or count adjustment [TO CONFIRM]).
      stock: [
        { name: 'Lids by Design Eyelid Lift Strips', note: '7 size variants · all in stock', level: 'g', units: '2,850 units', cover: 'ample cover' },
        { name: 'Botanical Lash & Brow Serum',       note: 'SKU CR BLBS · Healthy',            level: 'g', units: '162 units',   cover: 'ample cover' },
        { name: 'Exfoliating B5 Prep Pads 30pk',     note: 'SKU CR B5PREP · Healthy',          level: 'g', units: '91 units',    cover: 'ample cover' },
        { name: 'Dermal Blade (3 pack)',             note: 'SKU CR DERMA · no sale since Nov 2025', level: 'g', units: '11 units',  cover: 'ample cover' }
      ],
      // Traffic by GA4 default channel group (December 2026) via Reporting Ninja. Sum shown = 1,181 of 1,273 sessions
      // (smaller channels omitted). Paid Cross-network back to 559 sessions (15 in Nov).
      traffic: [
        { lbl: 'Cross-network (paid)', pct: 44, val: '559', color: 'brand' },
        { lbl: 'Direct',         pct: 30, val: '380', color: 'blue' },
        { lbl: 'Organic Search', pct: 15, val: '194', color: 'amber' },
        { lbl: 'AI Assistant',   pct: 4,  val: '48',  color: 'green' }
      ],
      byPeriod: {
        may: {
          kpis1: [
            { bar: '#404935',       lbl: 'Revenue (inc. VAT)', val: '£1,205', dCls: 'dd', d: '▼ 12.8% MoM', s: 'vs £1,382 Nov (inc. VAT)' },
            { bar: 'var(--blue)',   lbl: 'Orders',          val: '38', dCls: 'dd', d: '▼ 11.6% MoM', s: '43 orders Nov' },
            { bar: 'var(--green)',  lbl: 'AOV',             val: '£31.71', dCls: 'dd', d: '▼ £0.44 MoM', s: '£32.15 Nov' },
            { bar: 'var(--amber)',  lbl: 'ASP',             val: '£28.69', dCls: 'df', d: 'revenue ÷ units', s: '42 units sold' }
          ],
          kpis2: [
            { bar: '#404935',       lbl: 'Conversion Rate', val: '2.12%', dCls: 'df', d: 'GA4 · sessions', s: '27 of 1,273 sessions' },
            { bar: 'var(--blue)',   lbl: 'Sessions',        val: '1,273', dCls: 'du', d: '▲ 105.7% MoM', s: 'GA4 · vs 619 Nov · paid traffic resumed' },
            { bar: 'var(--green)',  lbl: 'Units Sold',      val: '42', dCls: 'df', d: 'Lids 42 · Other 0', s: '1 active product' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '1,273', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '42',   pct: '3.3%', w: 3.3, sub: 'GA4 · 3.3% of sessions' },
            { lbl: 'Reached Checkout', val: '—',   pct: '—', w: 0, sub: 'GA4 checkouts (45) exceed carts — tracking gap, not shown' },
            { lbl: 'Purchased',        val: '27',   pct: '2.1%', w: 2.1, sub: '2.12% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£1,205', units: '42', asp: '£28.69', orders: '—', share: '100.0%', shareCls: 'bg' },
            { name: 'Exfoliating B5 Prep Pads 30pk', net: '£0', units: '0', asp: '—', orders: '—', share: '—', shareCls: 'br' },
            { name: 'Botanical Lash & Brow Serum', net: '£0', units: '0', asp: '—', orders: '—', share: '—', shareCls: 'br' },
            { name: 'Dermal Blade (3 pack)', net: '£0', units: '0', asp: '—', orders: '—', share: '—', shareCls: 'br' }
          ]
        },
        '3m': {
          kpis1: [
            { bar: '#404935',       lbl: 'Revenue (inc. VAT)', val: '£3,928', dCls: 'df', d: '3-mo actuals', s: 'Oct–Dec 2026' },
            { bar: 'var(--blue)',   lbl: 'Orders',          val: '125', dCls: 'df', d: '3-mo actuals', s: 'AOV £31.43' },
            { bar: 'var(--green)',  lbl: 'AOV',             val: '£31.43', dCls: 'df', d: '3-mo blended', s: '' },
            { bar: 'var(--amber)',  lbl: 'ASP',             val: '£28.88', dCls: 'df', d: 'revenue ÷ units', s: '136 units sold' }
          ],
          kpis2: [
            { bar: '#404935',       lbl: 'Conversion Rate', val: '2.62%', dCls: 'df', d: 'GA4 · sessions', s: '83 of 3,162 sessions' },
            { bar: 'var(--blue)',   lbl: 'Sessions',        val: '3,162', dCls: 'df', d: 'GA4 · Oct–Dec 2026', s: 'GA4 actuals' },
            { bar: 'var(--green)',  lbl: 'Units Sold',      val: '136', dCls: 'df', d: 'Lids 135 · Other 1', s: 'Oct–Dec 2026' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '3,162', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '123',   pct: '3.9%', w: 3.9, sub: 'GA4 · 3.9% of sessions' },
            { lbl: 'Reached Checkout', val: '—',   pct: '—', w: 0, sub: 'GA4 checkouts (131) exceed carts — tracking gap, not shown' },
            { lbl: 'Purchased',        val: '83',   pct: '2.6%', w: 2.6, sub: '2.62% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£3,908', units: '135', asp: '£28.95', orders: '—', share: '99.5%', shareCls: 'bg' },
            { name: 'Other SKUs (B5 · Serum · Dermal · Tweezers)', net: '£21', units: '1', asp: '£20.67', orders: '—', share: '0.5%', shareCls: 'bb' }
          ]
        },
        '6m': {
          kpis1: [
            { bar: '#404935',       lbl: 'Revenue (inc. VAT)', val: '£27,830', dCls: 'df', d: 'YTD actuals', s: 'Jan–Dec 2026' },
            { bar: 'var(--blue)',   lbl: 'Orders',          val: '959', dCls: 'df', d: 'YTD actuals', s: 'AOV £29.02' },
            { bar: 'var(--green)',  lbl: 'AOV',             val: '£29.02', dCls: 'df', d: 'YTD blended', s: '' },
            { bar: 'var(--amber)',  lbl: 'ASP',             val: '£26.97', dCls: 'df', d: 'revenue ÷ units', s: '1,032 units sold' }
          ],
          kpis2: [
            { bar: '#404935',       lbl: 'Conversion Rate', val: '2.58%', dCls: 'df', d: 'GA4 · sessions', s: '599 of 23,185 sessions' },
            { bar: 'var(--blue)',   lbl: 'Sessions',        val: '23,185', dCls: 'df', d: 'GA4 · Jan–Dec 2026', s: 'GA4 actuals' },
            { bar: 'var(--green)',  lbl: 'Units Sold',      val: '1,032', dCls: 'df', d: 'Lids 1,010 · Other 22', s: 'Jan–Dec 2026' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '23,185', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '1,008',   pct: '4.3%', w: 4.3, sub: 'GA4 · 4.3% of sessions' },
            { lbl: 'Reached Checkout', val: '657',   pct: '2.8%', w: 2.8, sub: '65% of carts retained' },
            { lbl: 'Purchased',        val: '599',   pct: '2.6%', w: 2.6, sub: '91% of checkouts · 2.58% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£27,376', units: '1,010', asp: '£27.10', orders: '—', share: '98.4%', shareCls: 'bg' },
            { name: 'Other SKUs (B5 · Serum · Dermal · Tweezers)', net: '£455', units: '22', asp: '£20.66', orders: '—', share: '1.6%', shareCls: 'bb' }
          ]
        },
        '12m': {
          kpis1: [
            { bar: '#404935',       lbl: 'Revenue (inc. VAT)', val: '£27,830', dCls: 'df', d: '12-mo actuals', s: 'Jan–Dec 2026' },
            { bar: 'var(--blue)',   lbl: 'Orders',          val: '959', dCls: 'df', d: '12-mo actuals', s: 'AOV £29.02' },
            { bar: 'var(--green)',  lbl: 'AOV',             val: '£29.02', dCls: 'df', d: '12-mo blended', s: '' },
            { bar: 'var(--amber)',  lbl: 'ASP',             val: '£26.97', dCls: 'df', d: 'revenue ÷ units', s: '1,032 units sold' }
          ],
          kpis2: [
            { bar: '#404935',       lbl: 'Conversion Rate', val: '2.58%', dCls: 'df', d: 'GA4 · sessions', s: '599 of 23,185 sessions' },
            { bar: 'var(--blue)',   lbl: 'Sessions',        val: '23,185', dCls: 'df', d: 'GA4 · Jan–Dec 2026', s: 'GA4 actuals' },
            { bar: 'var(--green)',  lbl: 'Units Sold',      val: '1,032', dCls: 'df', d: 'Lids 1,010 · Other 22', s: 'Jan–Dec 2026' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '23,185', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '1,008',   pct: '4.3%', w: 4.3, sub: 'GA4 · 4.3% of sessions' },
            { lbl: 'Reached Checkout', val: '657',   pct: '2.8%', w: 2.8, sub: '65% of carts retained' },
            { lbl: 'Purchased',        val: '599',   pct: '2.6%', w: 2.6, sub: '91% of checkouts · 2.58% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£27,376', units: '1,010', asp: '£27.10', orders: '—', share: '98.4%', shareCls: 'bg' },
            { name: 'Other SKUs (B5 · Serum · Dermal · Tweezers)', net: '£455', units: '22', asp: '£20.66', orders: '—', share: '1.6%', shareCls: 'bb' }
          ]
        }
      }
    },
    newnique: {
      label: 'Newnique', store: 'newniquecare.com',
      chart: null, stock: [],
      // Traffic by GA4 default channel group (December 2026) via Reporting Ninja. Sum = 224 of 230 sessions.
      traffic: [
        { lbl: 'Direct',         pct: 73, val: '167', color: 'brand' },
        { lbl: 'Organic Search', pct: 20, val: '46', color: 'blue' },
        { lbl: 'Organic Social', pct: 3,  val: '7', color: 'amber' },
        { lbl: 'AI Assistant',   pct: 2,  val: '4',  color: 'green' }
      ],
      placeholder: 'Pending Executive integration — order data (sales / products / stock) populates once Newnique is connected; GA4 traffic is already live.',
      byPeriod: (function () {
        // Order-side cards stay "pending" until the Executive/MerchantSpring order feed backfills;
        // session-side cards + funnel are live GA4 actuals per period.
        function pend(lbl, bar) { return { bar: bar, lbl: lbl, val: '—', dCls: 'df', d: 'Pending Executive', s: '' }; }
        function n(x) { return x.toLocaleString('en-GB'); }
        function rate(a, b) { return (a / b * 100).toFixed(1); }
        function period(sess, cart, chk, pur, cvr, win) {
          return {
            kpis1: [ pend('Net Sales', '#404935'), pend('Orders', 'var(--blue)'), pend('AOV', 'var(--green)'), pend('ASP', 'var(--amber)') ],
            kpis2: [
              { bar: '#404935',      lbl: 'Conversion Rate', val: cvr,    dCls: 'df', d: 'GA4 · ' + win, s: pur + ' of ' + n(sess) + ' sessions' },
              { bar: 'var(--blue)',  lbl: 'Sessions',        val: n(sess), dCls: 'df', d: 'GA4 · ' + win, s: 'GA4 actuals' },
              pend('Units Sold', 'var(--green)'),
              pend('Returning Cust.', 'var(--amber)')
            ],
            funnel: [
              { lbl: 'Sessions',         val: n(sess),    pct: '100%',            w: 100 },
              { lbl: 'Added to Cart',    val: String(cart), pct: rate(cart, sess) + '%', w: +rate(cart, sess), sub: 'GA4 · ' + rate(cart, sess) + '% of sessions' },
              { lbl: 'Reached Checkout', val: String(chk),  pct: rate(chk, sess) + '%',  w: +rate(chk, sess),  sub: 'GA4 begin_checkout' },
              { lbl: 'Purchased',        val: String(pur),  pct: rate(pur, sess) + '%',  w: +rate(pur, sess),  sub: cvr + ' conversion' }
            ],
            products: []
          };
        }
        return {
          // Dec: small sample (230 sessions, 2 purchases), shown as reported.
          may:  period(230,  35,  6,  2,  '0.87%', 'Dec'),
          '3m': period(424,  50,  14, 3,  '0.71%', 'Oct–Dec'),
          '6m': period(2122, 276, 55, 10, '0.47%', 'Jan–Dec'),
          '12m':period(2122, 276, 55, 10, '0.47%', 'Jan–Dec 26')
        };
      })()
    }
  }
};

/* 'All' currently EQUALS Contours Rx. Newnique's order-side is pending Executive integration (see its
   block above), so there's nothing to sum on the headline cards yet and 'all' just mirrors the Contours
   Rx statement. When Newnique's orders backfill, restore the CRX + Newnique sum here (headline Net
   Sales/Orders/AOV/ASP + Units sum both stores; Conversion/Sessions/funnel + stock/traffic/chart stay
   Contours Rx; products merge both ranges). */
window.DASHBOARD_DATA.sections.shopify.data.all = (function () {
  var crx = window.DASHBOARD_DATA.sections.shopify.data.contoursrx;
  var all = { label: 'All Brands', store: 'Contours Rx (Newnique orders pending)', chart: crx.chart, stock: crx.stock, traffic: crx.traffic, byPeriod: {} };
  Object.keys(crx.byPeriod).forEach(function (k) {
    var c = crx.byPeriod[k];
    all.byPeriod[k] = { kpis1: c.kpis1, kpis2: c.kpis2, funnel: c.funnel, products: c.products };
  });
  return all;
})();

/* ============================================================================================
   SHOPIFY P&L — sections.shopifypnl  ·  same brand filter (All / Newnique / Contours Rx) + periods
   --------------------------------------------------------------------------------------------
   Sourced from the NKV Beauty Account Tracker ("Shopify" block, Jan–May 2026) — the client's own
   P&L. Revenue + COGS are split by brand; the operating-expense lines (Google/social ad spend,
   Beckdale fulfilment, Shopify + transaction fees, subscription, brand manager, 5.5% TD fee) are
   tracked at Shopify-total level and sit on the Contours Rx statement (CRX ≈ 99% of D2C). 'other'
   is the tracker's residual (~£160/mo) that makes each month foot to its "Shopify Expenses" total,
   so Net Profit ties exactly to the sheet's "Profit after COGS". Newnique is tracked LIGHT (own
   revenue / COGS / Google Ads only); 'All' = Contours Rx + Newnique combined. These baked monthly
   inputs are the offline fallback — nkv-sheet-proxy serves sections.shopifypnl live on top. */
(function () {
  // Monthly inputs from the NKV Beauty Account Tracker ("Shopify" block, Jan–May 2026). Shared opex
  // lines are Shopify-total (attributed to Contours Rx); 'other' is the tracker residual that foots
  // each month to its "Shopify Expenses" total so Net Profit matches the sheet's "Profit after COGS".
  // totRev = the sheet's "Total Shopify Revenue" row (drives the All view). It equals crxRev + nkvRev
  // EXCEPT Feb, where an Amazon-FBM manual order keyed via Shopify (£84.95) is deliberately excluded
  // from the Shopify total — copied exactly so All ties to the sheet's "Profit after COGS" each month.
  var M = {
    jan: { crxRev:2127, nkvRev:0,      totRev:2127,    crxCogs:666,    nkvCogs:0,  gAdsCrx:695.97, gAdsNkv:0,      social:0,     ship:272.83, txn:61.68, app:18.06, sub:25, bm:200, td:116.99, other:160.00 },
    feb: { crxRev:2937, nkvRev:84.95,  totRev:2937,    crxCogs:931,    nkvCogs:20, gAdsCrx:571.33, gAdsNkv:0,      social:21.50, ship:686.40, txn:85.17, app:15.04, sub:25, bm:200, td:161.54, other:140.00 },
    mar: { crxRev:3243, nkvRev:0,      totRev:3243,    crxCogs:978.50, nkvCogs:0,  gAdsCrx:573.70, gAdsNkv:0,      social:0,     ship:611.88, txn:94.05, app:15.11, sub:25, bm:200, td:178.37, other:159.99 },
    apr: { crxRev:2672, nkvRev:0,      totRev:2672,    crxCogs:753,    nkvCogs:0,  gAdsCrx:575.65, gAdsNkv:0,      social:0,     ship:558.72, txn:77.49, app:15.27, sub:25, bm:200, td:146.96, other:160.00 },
    may: { crxRev:2446, nkvRev:222.95, totRev:2668.95, crxCogs:779,    nkvCogs:16, gAdsCrx:713.84, gAdsNkv:194.50, social:0,     ship:479.61, txn:77.40, app:14.99, sub:25, bm:180, td:146.79, other:164.00 }
  };
  var PERIODS = {
    may:  { months:['may'],                         label:'May 2026' },
    '3m': { months:['mar','apr','may'],             label:'Mar–May 2026' },
    '6m': { months:['jan','feb','mar','apr','may'], label:'Jan–May 2026 (YTD)' },
    '12m':{ months:['jan','feb','mar','apr','may'], label:'Jun 25–May 26', partial:true }
  };
  var KEYS = ['crxRev','nkvRev','totRev','crxCogs','nkvCogs','gAdsCrx','gAdsNkv','social','ship','txn','app','sub','bm','td','other'];
  function agg(months) { var a = {}; KEYS.forEach(function (k) { a[k] = 0; });
    months.forEach(function (m) { KEYS.forEach(function (k) { a[k] += M[m][k]; }); }); return a; }

  function money(n) { var r = Math.round(n); return (r < 0 ? '−£' : '£') + Math.abs(r).toLocaleString('en-GB'); }
  function paren(n) { return '(£' + Math.round(n).toLocaleString('en-GB') + ')'; }   // expense magnitude
  function pct(x) { return (x * 100).toFixed(1) + '%'; }

  // Contours Rx (full statement). combined=true → 'All' (adds Newnique revenue/COGS/Google Ads).
  function fullStatement(a, combined, label) {
    var netRev = combined ? a.totRev : a.crxRev;   // All = sheet's Total Shopify Revenue (Feb excludes the FBM order)
    var cogs   = a.crxCogs + (combined ? a.nkvCogs : 0);
    var gAds   = a.gAdsCrx + (combined ? a.gAdsNkv : 0);
    var gp = netRev - cogs, platform = a.txn + a.app;
    var pp = function (v) { return netRev ? pct(v / netRev) : ''; };
    var opex = [
      ['Advertising — Google Ads',    gAds,     'NKV Google Ads · Account Tracker'],
      ['Advertising — Social Media',  a.social, 'Meta / TikTok'],
      ['Shipping & Fulfilment',       a.ship,   'Beckdale — pick, ship & storage (inc. VAT)'],
      ['Platform & Transaction Fees', platform, 'Shopify 2.9% + app fees'],
      ['Software & Subscriptions',    a.sub,    'Shopify subscription'],
      ['Brand Manager',               a.bm,     ''],
      ['TD Consultancy Fee',          a.td,     '5.5% of Shopify revenue'],
      ['Other Operating Costs',       a.other,  'per Account Tracker']
    ];
    var totalOpex = opex.reduce(function (s, l) { return s + l[1]; }, 0);
    var netProfit = gp - totalOpex;
    var rows = [
      { kind: 'header', label: 'Revenue' },
      { kind: 'sub', label: 'Net Revenue', note: 'net of discounts & returns', val: money(netRev), pct: '100%' },
      { kind: 'header', label: 'Cost of Sales' },
      { label: 'COGS', note: 'Account Tracker unit costs', val: paren(cogs), pct: pp(cogs) },
      { kind: 'sub', label: 'Gross Profit', val: money(gp), pct: pp(gp) },
      { kind: 'header', label: 'Operating Expenses' }
    ];
    opex.forEach(function (l) { rows.push({ label: l[0], note: l[2], val: paren(l[1]), pct: pp(l[1]) }); });
    rows.push({ kind: 'sub', label: 'Total Operating Expenses', val: paren(totalOpex), pct: pp(totalOpex) });
    rows.push({ kind: 'total', label: 'Net Profit', note: netProfit < 0 ? 'Loss this period' : '', val: money(netProfit), pct: pp(netProfit) });
    return {
      kpis: [
        { bar: '#404935',      lbl: 'Net Revenue',  val: money(netRev),    dCls: 'df', d: 'Account Tracker',     s: label },
        { bar: 'var(--green)', lbl: 'Gross Profit', val: money(gp),        dCls: 'df', d: pp(gp) + ' margin',    s: 'after COGS' },
        { bar: 'var(--blue)',  lbl: 'Total OpEx',   val: money(totalOpex), dCls: 'df', d: pp(totalOpex),        s: 'inc. ads + fulfilment' },
        { bar: 'var(--amber)', lbl: 'Net Profit',   val: money(netProfit), dCls: netProfit < 0 ? 'dd' : 'du', d: pp(netProfit) + ' margin', s: netProfit < 0 ? 'loss' : 'profit' }
      ],
      rows: rows
    };
  }

  // Newnique — tracked LIGHT: own revenue / COGS / Google Ads only.
  function lightStatement(a, label) {
    var netRev = a.nkvRev, cogs = a.nkvCogs, gp = netRev - cogs, gAds = a.gAdsNkv, netProfit = gp - gAds;
    var pp = function (v) { return netRev ? pct(v / netRev) : ''; };
    return {
      kpis: [
        { bar: '#404935',      lbl: 'Net Revenue',    val: money(netRev), dCls: 'df', d: 'Account Tracker', s: label },
        { bar: 'var(--green)', lbl: 'Gross Profit',   val: money(gp),     dCls: 'df', d: pp(gp) + ' margin', s: 'after COGS' },
        { bar: 'var(--blue)',  lbl: 'Google Ad Spend',val: money(gAds),   dCls: 'df', d: 'Newnique',        s: '' },
        { bar: 'var(--amber)', lbl: 'Net Profit',     val: money(netProfit), dCls: netProfit < 0 ? 'dd' : 'du', d: 'pre-allocation', s: '' }
      ],
      rows: [
        { kind: 'header', label: 'Revenue' },
        { kind: 'sub', label: 'Net Revenue', note: 'net of discounts & returns', val: money(netRev), pct: netRev ? '100%' : '' },
        { kind: 'header', label: 'Cost of Sales' },
        { label: 'COGS', note: 'Account Tracker (£4/unit)', val: paren(cogs), pct: pp(cogs) },
        { kind: 'sub', label: 'Gross Profit', val: money(gp), pct: pp(gp) },
        { kind: 'header', label: 'Operating Expenses' },
        { label: 'Advertising — Google Ads', note: 'Newnique Google Ads · Account Tracker', val: paren(gAds), pct: pp(gAds) },
        { label: 'Shared costs (fulfilment, fees, subs)', note: 'tracked combined under Contours Rx', val: 'n/a', muted: true },
        { kind: 'total', label: 'Net Profit', note: 'before shared-cost allocation', val: money(netProfit), pct: pp(netProfit) }
      ]
    };
  }

  var crxInfo = 'Live from the NKV Beauty Account Tracker (Jan–May 2026). Revenue is net of discounts/returns; COGS uses the tracker’s estimated unit costs; expense lines are sheet actuals. Net Profit ties to the sheet’s “Profit after COGS”.';
  var nkvInfo = 'Newnique is tracked “light” — its own revenue, COGS and Google Ads. Shared D2C costs sit under Contours Rx; see the combined view under “All”.';
  var partialNote = 'Trailing-12-month view — the Account Tracker currently itemises Jan–May 2026, so this reflects YTD. Earlier-month expenses populate as they’re entered.';

  var statusList = [
    { label: 'Revenue (Tracker)',           status: 'live', note: 'Account Tracker · Jan–May 2026' },
    { label: 'COGS / unit costs',           status: 'est',  note: 'Tracker estimated unit costs' },
    { label: 'Google Ads spend',            status: 'live', note: 'Account Tracker (CRX + Newnique from May)' },
    { label: 'Social ad spend',             status: 'live', note: 'Account Tracker' },
    { label: 'Shipping & fulfilment',       status: 'live', note: 'Beckdale · Account Tracker' },
    { label: 'Platform & transaction fees', status: 'live', note: 'Shopify 2.9% + app fees' },
    { label: 'Software & subscriptions',    status: 'live', note: 'Shopify subscription' },
    { label: 'Brand Manager / TD fee',      status: 'live', note: 'Account Tracker' },
    { label: 'Other operating costs',       status: 'est',  note: 'Tracker residual (≈£160/mo)' }
  ];

  var contours = { label: 'Contours Rx UK', store: 'contours-rx.co.uk', statusList: statusList, info: crxInfo, byPeriod: {} };
  var newnique = { label: 'Newnique', store: 'newniquecare.com', statusList: [
      { label: 'Revenue (Tracker)',   status: 'live',  note: 'Account Tracker' },
      { label: 'COGS',                status: 'est',   note: '£4/unit (Account Tracker)' },
      { label: 'Google Ads spend',    status: 'live',  note: 'Account Tracker (from May)' },
      { label: 'Shared opex',         status: 'input', note: 'tracked combined under Contours Rx' }
    ], info: nkvInfo, byPeriod: {} };
  var all = { label: 'All Brands', store: 'Contours Rx + Newnique (combined)', statusList: statusList, info: crxInfo, byPeriod: {} };

  Object.keys(PERIODS).forEach(function (k) {
    var pr = PERIODS[k], a = agg(pr.months);
    var crx = fullStatement(a, false, pr.label), comb = fullStatement(a, true, pr.label), nkv = lightStatement(a, pr.label);
    if (pr.partial) { crx.info = comb.info = nkv.info = partialNote; }
    contours.byPeriod[k] = crx; all.byPeriod[k] = comb; newnique.byPeriod[k] = nkv;
  });

  window.DASHBOARD_DATA.sections.shopifypnl = { data: { contoursrx: contours, newnique: newnique, all: all } };
})();

/* PREV-MONTH-START — month-on-month comparison rows for the Products tables (November 2026); see tools/bake-prev-month.js */
(function () { var P = window.DASHBOARD_DATA && window.DASHBOARD_DATA.sections && window.DASHBOARD_DATA.sections.products;
  if (P) P.prevMonth = {"table":[{"name":"United Kingdom","flag":"gb","revenue":"£13,764","units":"515","orders":"484","cvr":"6.3%","cvrCls":"ba","aov":"£28.44","asp":"£26.73"},{"name":"Ireland","flag":"ie","revenue":"£216","units":"6","orders":"6","cvr":"3.3%","cvrCls":"br","aov":"£35.98","asp":"£35.98"},{"name":"United States","flag":"us","revenue":"£99","units":"13","orders":"13","cvr":"3.9%","cvrCls":"br","aov":"£7.60","asp":"£7.60"}],"groups":{"all":[{"name":"Contours Rx — Eyelid Strips","sales":"£9,459","units":"278","pct":"69%","adSpend":"£649","tacos":"6.9%","tacosCls":"bg","cvr":"11.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£1,368","units":"40","pct":"10%","adSpend":"£540","tacos":"39.5%","tacosCls":"ba","cvr":"5.8%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£1,240","units":"75","pct":"9%","adSpend":"£466","tacos":"37.6%","tacosCls":"ba","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£1,036","units":"51","pct":"8%","adSpend":"£379","tacos":"36.6%","tacosCls":"ba","cvr":"1.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£670","units":"71","pct":"5%","adSpend":"£86","tacos":"12.8%","tacosCls":"bg","cvr":"19.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"uk":[{"name":"Contours Rx — Eyelid Strips","sales":"£9,459","units":"278","pct":"69%","adSpend":"£649","tacos":"6.9%","tacosCls":"bg","cvr":"11.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£1,368","units":"40","pct":"10%","adSpend":"£540","tacos":"39.5%","tacosCls":"ba","cvr":"5.8%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£1,240","units":"75","pct":"9%","adSpend":"£466","tacos":"37.6%","tacosCls":"ba","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£1,036","units":"51","pct":"8%","adSpend":"£379","tacos":"36.6%","tacosCls":"ba","cvr":"1.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£670","units":"71","pct":"5%","adSpend":"£86","tacos":"12.8%","tacosCls":"bg","cvr":"19.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"irl":[{"name":"Contours Rx — Eyelid Strips","sales":"£177","adSpend":"£0","units":"4","pct":"82%","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£22","adSpend":"£0","units":"1","pct":"10%","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£17","adSpend":"£0","units":"1","pct":"8%","oosRate":"0%","oosCls":"bg"}],"usa":[{"name":"Newnique — Hair Growth","sales":"£92","adSpend":"£170","tacos":"185.5%","tacosCls":"br","units":"12","pct":"100%","oosRate":"0%","oosCls":"bg"}]}}; })();
/* PREV-MONTH-END */

/* WAREHOUSE-START — numbers from the TDS Data Warehouse, data to 2026-12-31; see tools/warehouse/run.js */
(function () { var D = window.DASHBOARD_DATA; if (!D || !D.dateRanges) return;
  var O = {"mtd":{"label":"Month to date (no days yet; showing December 2026)","shortLabel":"Dec 2026","dataTo":"2026-12-31","rev":"£16,174","revD":"▲ 14.9% vs Nov","revC":"du","revS":"vs £14,078 Nov","adSales":"£6,139","adSalesD":"38.0% of revenue","adSalesC":"df","adSalesS":"£2,692 spend → £6,139 ad sales · ad sales still settling (up to 14 days)","spend":"£2,692","spendD":"▲ 7.6% vs Nov (£2,502)","spendC":"dd","spendS":"vs £2,502 Nov","tacos":"16.6%","tacosD":"▼ 1.1pp vs Nov (17.8%)","tacosC":"du","tacosS":"Target <20%","roas":"2.28×","roasD":"▲ from 2.13× Nov","roasC":"du","roasS":"ad sales still settling (up to 14 days)","tacosAd":"16.6%","tacosAdD":"▼ 1.1pp vs Nov (17.8%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"2.28×","roasAdD":"ACOS 43.9%","roasAdC":"du","roasAdS":"ad sales still settling (up to 14 days)","aov":"£27.14","aovD":"AOV (per order)","aovC":"df","aovS":"596 orders · ASP £25.23","mktRows":[["UK","gb","—","£2,687","bb","UK ad-managed","£15,734","ba","17.1%"],["IRL","ie","—","£0","bb","Early stage · no ads","£401","bb","—"],["USA","us","—","£5","bb","Ads near-paused Oct","£40","ba","13.1%"],["Total",null,"—","£2,692","bb","All 3 markets live","£16,174","ba","16.6%"]],"revChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,621,439,1023,837,876,652,522,367,218,16,376,431,462,524,549,215],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,621,439,1023,837,876,652,522,367,218,16,376,431,462,524,549,215],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[6139]},{"color":"#a7ab90","values":[10035]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":90.3,"sales":"£5,543","acos":"44.5%"},{"name":"Sponsored Brands","color":"#9caf78","pct":9.7,"sales":"£596","acos":"38.0%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£2,692","id":"a-spend"},{"lbl":"Ad Sales","val":"£6,139","color":"brand"},{"lbl":"ACOS","val":"43.9%","color":"amber"},{"lbl":"ROAS","val":"2.28×","color":"amber"},{"lbl":"Impressions","val":"979.6K"},{"lbl":"Avg. CPC","val":"£0.60"}]},"overview":{"cvr":{"val":"8.1%","note":"Month to date (no days yet; showing December 2026) · 7,936 sessions","sub":"UK · session conversion"}}},"sectionFallback":"may","marketKpis":{"uk":{"rev":"£15,734","revD":"▲ 14.3% vs Nov","revC":"du","revS":"vs £13,764 Nov","adSales":"£6,139","adSalesD":"39.0% of revenue","adSalesC":"df","adSalesS":"£2,687 spend → £6,139 ad sales · ad sales still settling (up to 14 days)","spend":"£2,687","spendD":"▲ 15.3% vs Nov (£2,330)","spendC":"dd","spendS":"vs £2,330 Nov","tacos":"17.1%","tacosD":"▲ 0.2pp vs Nov (16.9%)","tacosC":"dd","tacosS":"Target <20%","roas":"2.28×","roasD":"▲ from 2.25× Nov","roasC":"du","roasS":"ad sales still settling (up to 14 days)","tacosAd":"17.1%","tacosAdD":"▲ 0.2pp vs Nov (16.9%)","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"2.28×","roasAdD":"ACOS 43.8%","roasAdC":"du","roasAdS":"ad sales still settling (up to 14 days)","aov":"£26.99","aovD":"AOV (per order)","aovC":"df","aovS":"583 orders · ASP £25.17","orders":"583","ordersS":"625 units","cvr":"8.2%","cvrS":"","impr":"979k","imprD":"","imprC":"df","imprS":"","cpc":"£0.60","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.45%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£401","revD":"▲ 85.8% vs Nov","revC":"du","revS":"vs £216 Nov","adSales":"£0","adSalesD":"","adSalesC":"df","adSalesS":"No ad spend","spend":"£0","spendD":"","spendC":"df","spendS":"No ad spend","tacos":"—","tacosD":"","tacosC":"df","tacosS":"No ads yet","roas":"—","roasD":"","roasC":"df","roasS":"ad sales still settling (up to 14 days)","tacosAd":"—","tacosAdD":"","tacosAdC":"df","tacosAdS":"No ads yet","roasAd":"—","roasAdD":"","roasAdC":"df","roasAdS":"ad sales still settling (up to 14 days)","aov":"£44.55","aovD":"AOV (per order)","aovC":"df","aovS":"9 orders · ASP £40.10","orders":"9","ordersS":"10 units","cvr":"6.1%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£40","revD":"▼ 59.9% vs Nov","revC":"dd","revS":"vs £99 Nov","adSales":"£0","adSalesD":"0.0% of revenue","adSalesC":"df","adSalesS":"£5 spend → £0 ad sales · ad sales still settling (up to 14 days)","spend":"£5","spendD":"▼ 97.0% vs Nov (£172)","spendC":"du","spendS":"vs £172 Nov","tacos":"13.1%","tacosD":"▼ 161.1pp vs Nov (174.2%)","tacosC":"du","tacosS":"Target <20%","roas":"0.00×","roasD":"▼ from 0.43× Nov","roasC":"dd","roasS":"ad sales still settling (up to 14 days)","tacosAd":"13.1%","tacosAdD":"▼ 161.1pp vs Nov (174.2%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"0.00×","roasAdD":"ACOS —","roasAdC":"dd","roasAdS":"ad sales still settling (up to 14 days)","aov":"£9.92","aovD":"AOV (per order)","aovC":"df","aovS":"4 orders · ASP £6.61","orders":"4","ordersS":"6 units","cvr":"5.0%","cvrS":"","impr":"664","imprD":"","imprC":"df","imprS":"","cpc":"£0.74","cpcD":"","cpcC":"df","cpcS":"","ctr":"1.05%","ctrD":"","ctrC":"df","ctrS":""}}},"may":{"label":"December 2026","shortLabel":"Dec 2026","dataTo":"2026-12-31","rev":"£16,174","revD":"▲ 14.9% vs Nov","revC":"du","revS":"vs £14,078 Nov","adSales":"£6,139","adSalesD":"38.0% of revenue","adSalesC":"df","adSalesS":"£2,692 spend → £6,139 ad sales","spend":"£2,692","spendD":"▲ 7.6% vs Nov (£2,502)","spendC":"dd","spendS":"vs £2,502 Nov","tacos":"16.6%","tacosD":"▼ 1.1pp vs Nov (17.8%)","tacosC":"du","tacosS":"Target <20%","roas":"2.28×","roasD":"▲ from 2.13× Nov","roasC":"du","roasS":"641 units · ASP £25.23","tacosAd":"16.6%","tacosAdD":"▼ 1.1pp vs Nov (17.8%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"2.28×","roasAdD":"ACOS 43.9%","roasAdC":"du","roasAdS":"£16,174 revenue","aov":"£27.14","aovD":"AOV (per order)","aovC":"df","aovS":"596 orders · ASP £25.23","mktRows":[["UK","gb","—","£2,687","bb","UK ad-managed","£15,734","ba","17.1%"],["IRL","ie","—","£0","bb","Early stage · no ads","£401","bb","—"],["USA","us","—","£5","bb","Ads near-paused Oct","£40","ba","13.1%"],["Total",null,"—","£2,692","bb","All 3 markets live","£16,174","ba","16.6%"]],"revChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,621,439,1023,837,876,652,522,367,218,16,376,431,462,524,549,215],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,621,439,1023,837,876,652,522,367,218,16,376,431,462,524,549,215],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[6139]},{"color":"#a7ab90","values":[10035]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":90.3,"sales":"£5,543","acos":"44.5%"},{"name":"Sponsored Brands","color":"#9caf78","pct":9.7,"sales":"£596","acos":"38.0%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£2,692","id":"a-spend"},{"lbl":"Ad Sales","val":"£6,139","color":"brand"},{"lbl":"ACOS","val":"43.9%","color":"amber"},{"lbl":"ROAS","val":"2.28×","color":"amber"},{"lbl":"Impressions","val":"979.6K"},{"lbl":"Avg. CPC","val":"£0.60"}]},"overview":{"cvr":{"val":"8.1%","note":"December 2026 · 7,936 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£15,734","adSales":"£6,139","tacos":"17.1%","roas":"2.28×","spend":"£2,687","aov":"£26.99","tacosAd":"17.1%","roasAd":"2.28×","revC":"du","adSalesC":"df","tacosC":"dd","roasC":"du","spendC":"dd","aovC":"df","tacosAdC":"dd","roasAdC":"du","tacosS":"Target <20%","roasS":"625 units · ASP £25.17","roasAdS":"£15,734 revenue","aovD":"AOV (per order)","aovS":"583 orders · ASP £25.17","adSalesS":"£2,687 spend → £6,139 ad sales","revD":"▲ 14.3% vs Nov","revS":"vs £13,764 Nov","spendD":"▲ 15.3% vs Nov (£2,330)","spendS":"vs £2,330 Nov","tacosD":"▲ 0.2pp vs Nov (16.9%)","tacosAdD":"▲ 0.2pp vs Nov (16.9%)","roasD":"▲ from 2.25× Nov","roasAdD":"ACOS 43.8%","adSalesD":"39.0% of revenue","tacosAdS":"Target <20%","orders":"583","ordersS":"625 units","cvr":"8.2%","cvrS":"","impr":"979k","imprD":"","imprC":"df","imprS":"","cpc":"£0.60","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.45%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£401","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£44.55","tacosAd":"—","roasAd":"—","revC":"du","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"10 units · ASP £40.10","roasAdS":"£401 revenue","aovD":"AOV (per order)","aovS":"9 orders · ASP £40.10","adSalesS":"No ad spend","revD":"▲ 85.8% vs Nov","revS":"vs £216 Nov","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"9","ordersS":"10 units","cvr":"6.1%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£40","adSales":"£0","tacos":"13.1%","roas":"0.00×","spend":"£5","aov":"£9.92","tacosAd":"13.1%","roasAd":"0.00×","revC":"dd","adSalesC":"df","tacosC":"du","roasC":"dd","spendC":"du","aovC":"df","tacosAdC":"du","roasAdC":"dd","tacosS":"Target <20%","roasS":"6 units · ASP £6.61","roasAdS":"£40 revenue","aovD":"AOV (per order)","aovS":"4 orders · ASP £6.61","adSalesS":"£5 spend → £0 ad sales","revD":"▼ 59.9% vs Nov","revS":"vs £99 Nov","spendD":"▼ 97.0% vs Nov (£172)","spendS":"vs £172 Nov","tacosD":"▼ 161.1pp vs Nov (174.2%)","tacosAdD":"▼ 161.1pp vs Nov (174.2%)","roasD":"▼ from 0.43× Nov","roasAdD":"ACOS —","adSalesD":"0.0% of revenue","tacosAdS":"Target <20%","orders":"4","ordersS":"6 units","cvr":"5.0%","cvrS":"","impr":"664","imprD":"","imprC":"df","imprS":"","cpc":"£0.74","cpcD":"","cpcC":"df","cpcS":"","ctr":"1.05%","ctrD":"","ctrC":"df","ctrS":""}},"yoy":{"revD":"▲ 7.5% YoY","revC":"du","revS":"vs £15,051 Dec 2025","spendD":"▲ 30.1% YoY","spendC":"dd","spendS":"vs £2,069 Dec 2025","tacosD":"▲ 2.9pp vs Dec 2025","tacosC":"dd","tacosAdD":"▲ 2.9pp vs Dec 2025","tacosAdC":"dd","roasD":"▼ 0.90× vs Dec 2025","roasC":"dd","roasAdD":"▼ 0.90× vs Dec 2025","roasAdC":"dd","marketKpis":{"uk":{"revD":"▲ 6.9% YoY","revC":"du","revS":"vs £14,719 Dec 2025","spendD":"▲ 29.9% YoY","spendC":"dd","spendS":"vs £2,069 Dec 2025","tacosD":"▲ 3.0pp vs Dec 2025","tacosC":"dd","tacosAdD":"▲ 3.0pp vs Dec 2025","tacosAdC":"dd","roasD":"▼ 0.90× vs Dec 2025","roasC":"dd","roasAdD":"▼ 0.90× vs Dec 2025","roasAdC":"dd"},"irl":{"revD":"▲ 20.7% YoY","revC":"du","revS":"vs £332 Dec 2025"}}}},"3m":{"label":"Oct–Dec 2026","shortLabel":"Oct–Dec 2026","dataTo":"2026-12-31","rev":"£41,744","revD":"3-month total","revC":"df","revS":"Oct £11,491 · Nov £14,078 · Dec £16,174","adSales":"£16,119","adSalesD":"3-month total","adSalesC":"df","adSalesS":"38.6% of revenue","spend":"£7,346","spendD":"3-month total","spendC":"df","spendS":"Oct £2,152 · Nov £2,502 · Dec £2,692","tacos":"17.6%","tacosD":"3-month blended","tacosC":"dd","tacosS":"Target <20%","roas":"2.19×","roasD":"3-month avg","roasC":"df","roasS":"1655 units · ASP £25.22","tacosAd":"17.6%","tacosAdD":"3-month blended","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"2.19×","roasAdD":"ACOS 45.6%","roasAdC":"df","roasAdS":"£41,744 revenue","aov":"£26.74","aovD":"3-month AOV","aovC":"df","aovS":"1561 orders total · ASP £25.22","mktRows":[["UK","gb","—","£7,158","bb","UK ad-managed","£40,784","ba","17.6%"],["IRL","ie","—","£0","bb","Early stage · no ads","£722","bb","—"],["USA","us","—","£188","bb","Real ad spend now","£238","br","79.0%"],["Total",null,"—","£7,346","bb","3-month actuals","£41,744","ba","17.6%"]],"revChart":{"max":5000,"yTicks":["£5k","£3.75k","£2.5k","£1.25k","£0"],"xLabels":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Oct–Dec 2026","series":[{"color":"#404935","values":[3126,2216,2578,2391,2733,2841,3539,3324,3700,3841,3949,4715,2790],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[531,454,498,502,403,517,630,632,663,521,605,621,767],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"adChart":{"max":5000,"yTicks":["£5k","£3.75k","£2.5k","£1.25k","£0"],"xLabels":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Oct–Dec 2026","series":[{"color":"#404935","values":[3126,2216,2578,2391,2733,2841,3539,3324,3700,3841,3949,4715,2790],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[531,454,498,502,403,517,630,632,663,521,605,621,767],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Oct","Nov","Dec"],"series":[{"color":"#404935","values":[4656,5324,6139]},{"color":"#a7ab90","values":[6835,8754,10035]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.2,"sales":"£14,380","acos":"46.7%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.8,"sales":"£1,739","acos":"35.0%"},{"name":"Sponsored Display","color":"#e8a87c","pct":0,"sales":"£0","acos":"n/a"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£7,346","id":"a-spend"},{"lbl":"Ad Sales","val":"£16,119","color":"brand"},{"lbl":"ACOS","val":"45.6%","color":"amber"},{"lbl":"ROAS","val":"2.19×","color":"amber"},{"lbl":"Impressions","val":"2.5M"},{"lbl":"Avg. CPC","val":"£0.62"}]},"overview":{"cvr":{"val":"7.3%","note":"Oct–Dec 2026 · 22,785 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£40,784","adSales":"£16,045","tacos":"17.6%","roas":"2.24×","spend":"£7,158","aov":"£26.90","tacosAd":"17.6%","roasAd":"2.24×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"1606 units · ASP £25.39","roasAdS":"£40,784 revenue","aovD":"3-month AOV","aovS":"1516 orders total · ASP £25.39","adSalesS":"39.3% of revenue","revD":"3-month total","revS":"Oct £11,287 · Nov £13,764 · Dec £15,734","spendD":"3-month total","spendS":"Oct £2,142 · Nov £2,330 · Dec £2,687","tacosD":"3-month blended","tacosAdD":"3-month blended","roasD":"3-month avg","roasAdD":"ACOS 44.6%","adSalesD":"3-month total","tacosAdS":"Target <20%","orders":"1516","ordersS":"1606 units","cvr":"7.4%","cvrS":"","impr":"2.45M","imprD":"","imprC":"df","imprS":"","cpc":"£0.62","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.47%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£722","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£40.11","tacosAd":"—","roasAd":"—","revC":"df","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"19 units · ASP £38.00","roasAdS":"£722 revenue","aovD":"3-month AOV","aovS":"18 orders total · ASP £38.00","adSalesS":"No ad spend","revD":"3-month total","revS":"Oct £105 · Nov £216 · Dec £401","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"18","ordersS":"19 units","cvr":"3.7%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£238","adSales":"£74","tacos":"79.0%","roas":"0.39×","spend":"£188","aov":"£8.81","tacosAd":"79.0%","roasAd":"0.39×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"30 units · ASP £7.93","roasAdS":"£238 revenue","aovD":"3-month AOV","aovS":"27 orders total · ASP £7.93","adSalesS":"31.0% of revenue","revD":"3-month total","revS":"Oct £99 · Nov £99 · Dec £40","spendD":"3-month total","spendS":"Oct £11 · Nov £172 · Dec £5","tacosD":"3-month blended","tacosAdD":"3-month blended","roasD":"3-month avg","roasAdD":"ACOS 255.3%","adSalesD":"3-month total","tacosAdS":"Target <20%","orders":"27","ordersS":"30 units","cvr":"4.7%","cvrS":"","impr":"49k","imprD":"","imprC":"df","imprS":"","cpc":"£0.88","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.44%","ctrD":"","ctrC":"df","ctrS":""}}},"6m":{"label":"Year to Date · Jan–Dec 2026","shortLabel":"YTD 2026","dataTo":"2026-12-31","rev":"£179,309","revD":"year-to-date total","revC":"df","revS":"peak Aug 26 £18,552","adSales":"£82,665","adSalesD":"year-to-date total","adSalesC":"df","adSalesS":"46.1% of revenue","spend":"£33,571","spendD":"year-to-date total","spendC":"df","spendS":"over 12 months","tacos":"18.7%","tacosD":"year-to-date blended","tacosC":"dd","tacosS":"Target <20%","roas":"2.46×","roasD":"year-to-date avg","roasC":"df","roasS":"6918 units · ASP £25.92","tacosAd":"18.7%","tacosAdD":"year-to-date blended","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"2.46×","roasAdD":"ACOS 40.6%","roasAdC":"df","roasAdS":"£179,309 revenue","aov":"£27.08","aovD":"year-to-date AOV","aovC":"df","aovS":"6622 orders total · ASP £25.92","mktRows":[["UK","gb","—","£33,085","bb","UK ad-managed","£173,658","ba","19.1%"],["IRL","ie","—","£0","bb","Early stage · no ads","£3,408","bb","—"],["USA","us","—","£486","bb","Real ad spend now","£2,243","ba","21.7%"],["Total",null,"—","£33,571","bb","6-month actuals","£179,309","ba","18.7%"]],"revChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078,16174],"main":true,"area":true},{"color":"#a7ab90","values":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502,2692],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"adChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078,16174],"main":true,"area":true},{"color":"#a7ab90","values":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502,2692],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"series":[{"color":"#404935","values":[9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324,6139]},{"color":"#a7ab90","values":[6245,5699,8264,6200,8134,8766,8465,11531,7713,6835,8754,10035]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£33,571","id":"a-spend"},{"lbl":"Ad Sales","val":"£82,665","color":"brand"},{"lbl":"ACOS","val":"40.6%","color":"amber"},{"lbl":"ROAS","val":"2.46×","color":"amber"},{"lbl":"Impressions","val":"12.4M"},{"lbl":"Avg. CPC","val":"£0.74"}]},"overview":{"cvr":{"val":"8.0%","note":"Year to Date · Jan–Dec 2026 · 86,412 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£173,658","adSales":"£82,436","tacos":"19.1%","roas":"2.49×","spend":"£33,085","aov":"£27.40","tacosAd":"19.1%","roasAd":"2.49×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"6625 units · ASP £26.21","roasAdS":"£173,658 revenue","aovD":"year-to-date AOV","aovS":"6338 orders total · ASP £26.21","adSalesS":"47.5% of revenue","revD":"year-to-date total","revS":"peak Aug 26 £17,869","spendD":"year-to-date total","spendS":"over 12 months","tacosD":"year-to-date blended","tacosAdD":"year-to-date blended","roasD":"year-to-date avg","roasAdD":"ACOS 40.1%","adSalesD":"year-to-date total","tacosAdS":"Target <20%","orders":"6338","ordersS":"6625 units","cvr":"8.1%","cvrS":"","impr":"12.25M","imprD":"","imprC":"df","imprS":"","cpc":"£0.74","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.37%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£3,408","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£35.13","tacosAd":"—","roasAd":"—","revC":"df","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"102 units · ASP £33.41","roasAdS":"£3,408 revenue","aovD":"year-to-date AOV","aovS":"97 orders total · ASP £33.41","adSalesS":"No ad spend","revD":"year-to-date total","revS":"peak May 26 £481","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"97","ordersS":"102 units","cvr":"3.4%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£2,243","adSales":"£229","tacos":"21.7%","roas":"0.47×","spend":"£486","aov":"£11.99","tacosAd":"21.7%","roasAd":"0.47×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"191 units · ASP £11.74","roasAdS":"£2,243 revenue","aovD":"year-to-date AOV","aovS":"187 orders total · ASP £11.74","adSalesS":"10.2% of revenue","revD":"year-to-date total","revS":"peak Jul 26 £714","spendD":"year-to-date total","spendS":"over 12 months","tacosD":"year-to-date blended","tacosAdD":"year-to-date blended","roasD":"year-to-date avg","roasAdD":"ACOS 211.9%","adSalesD":"year-to-date total","tacosAdS":"Target <20%","orders":"187","ordersS":"191 units","cvr":"10.9%","cvrS":"","impr":"119k","imprD":"","imprC":"df","imprS":"","cpc":"£0.88","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.47%","ctrD":"","ctrC":"df","ctrS":""}}},"12m":{"label":"Jan 2026 – Dec 2026","shortLabel":"Last 12 Months","dataTo":"2026-12-31","rev":"£179,309","revD":"12-month total","revC":"df","revS":"peak Aug 26 £18,552","adSales":"£82,665","adSalesD":"12-month total","adSalesC":"df","adSalesS":"46.1% of revenue","spend":"£33,571","spendD":"12-month total","spendC":"df","spendS":"over 12 months","tacos":"18.7%","tacosD":"12-month blended","tacosC":"dd","tacosS":"Target <20%","roas":"2.46×","roasD":"12-month avg","roasC":"df","roasS":"6918 units · ASP £25.92","tacosAd":"18.7%","tacosAdD":"12-month blended","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"2.46×","roasAdD":"ACOS 40.6%","roasAdC":"df","roasAdS":"£179,309 revenue","aov":"£27.08","aovD":"12-month AOV","aovC":"df","aovS":"6622 orders total · ASP £25.92","mktRows":[["UK","gb","—","£33,085","bb","UK ad-managed","£173,658","ba","19.1%"],["IRL","ie","—","£0","bb","Early stage · no ads","£3,408","bb","—"],["USA","us","—","£486","bb","Real ad spend now","£2,243","ba","21.7%"],["Total",null,"—","£33,571","bb","Trailing 12 months","£179,309","ba","18.7%"]],"revChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078,16174],"main":true,"area":true},{"color":"#a7ab90","values":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502,2692],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"adChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078,16174],"main":true,"area":true},{"color":"#a7ab90","values":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502,2692],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"series":[{"color":"#404935","values":[9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324,6139]},{"color":"#a7ab90","values":[6245,5699,8264,6200,8134,8766,8465,11531,7713,6835,8754,10035]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£33,571","id":"a-spend"},{"lbl":"Ad Sales","val":"£82,665","color":"brand"},{"lbl":"ACOS","val":"40.6%","color":"amber"},{"lbl":"ROAS","val":"2.46×","color":"amber"},{"lbl":"Impressions","val":"12.4M"},{"lbl":"Avg. CPC","val":"£0.74"}]},"overview":{"cvr":{"val":"8.0%","note":"Jan 2026 – Dec 2026 · 86,412 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£173,658","adSales":"£82,436","tacos":"19.1%","roas":"2.49×","spend":"£33,085","aov":"£27.40","tacosAd":"19.1%","roasAd":"2.49×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"6625 units · ASP £26.21","roasAdS":"£173,658 revenue","aovD":"12-month AOV","aovS":"6338 orders total · ASP £26.21","adSalesS":"47.5% of revenue","revD":"12-month total","revS":"peak Aug 26 £17,869","spendD":"12-month total","spendS":"over 12 months","tacosD":"12-month blended","tacosAdD":"12-month blended","roasD":"12-month avg","roasAdD":"ACOS 40.1%","adSalesD":"12-month total","tacosAdS":"Target <20%","orders":"6338","ordersS":"6625 units","cvr":"8.1%","cvrS":"","impr":"12.25M","imprD":"","imprC":"df","imprS":"","cpc":"£0.74","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.37%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£3,408","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£35.13","tacosAd":"—","roasAd":"—","revC":"df","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"102 units · ASP £33.41","roasAdS":"£3,408 revenue","aovD":"12-month AOV","aovS":"97 orders total · ASP £33.41","adSalesS":"No ad spend","revD":"12-month total","revS":"peak May 26 £481","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"97","ordersS":"102 units","cvr":"3.4%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£2,243","adSales":"£229","tacos":"21.7%","roas":"0.47×","spend":"£486","aov":"£11.99","tacosAd":"21.7%","roasAd":"0.47×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"191 units · ASP £11.74","roasAdS":"£2,243 revenue","aovD":"12-month AOV","aovS":"187 orders total · ASP £11.74","adSalesS":"10.2% of revenue","revD":"12-month total","revS":"peak Jul 26 £714","spendD":"12-month total","spendS":"over 12 months","tacosD":"12-month blended","tacosAdD":"12-month blended","roasD":"12-month avg","roasAdD":"ACOS 211.9%","adSalesD":"12-month total","tacosAdS":"Target <20%","orders":"187","ordersS":"191 units","cvr":"10.9%","cvrS":"","impr":"119k","imprD":"","imprC":"df","imprS":"","cpc":"£0.88","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.47%","ctrD":"","ctrC":"df","ctrS":""}}}};
  Object.keys(O).forEach(function (k) {
    var cur = D.dateRanges[k] || {}, incomingSec = O[k].sec, oldSec = cur.sec;
    D.dateRanges[k] = Object.assign(cur, O[k]);
    if (incomingSec) D.dateRanges[k].sec = Object.assign({}, oldSec || {}, incomingSec);
  });
  var S = {"products":{"tableByPeriod":{"mtd":[{"name":"United Kingdom","flag":"gb","revenue":"£15,734","units":"625","orders":"583","cvr":"8.2%","cvrCls":"ba","aov":"£26.99","asp":"£25.17"},{"name":"Ireland","flag":"ie","revenue":"£401","units":"10","orders":"9","cvr":"6.1%","cvrCls":"ba","aov":"£44.55","asp":"£40.10"},{"name":"United States","flag":"us","revenue":"£40","units":"6","orders":"4","cvr":"5.0%","cvrCls":"ba","aov":"£9.92","asp":"£6.61"}],"may":[{"name":"United Kingdom","flag":"gb","revenue":"£15,734","units":"625","orders":"583","cvr":"8.2%","cvrCls":"ba","aov":"£26.99","asp":"£25.17"},{"name":"Ireland","flag":"ie","revenue":"£401","units":"10","orders":"9","cvr":"6.1%","cvrCls":"ba","aov":"£44.55","asp":"£40.10"},{"name":"United States","flag":"us","revenue":"£40","units":"6","orders":"4","cvr":"5.0%","cvrCls":"ba","aov":"£9.92","asp":"£6.61"}],"3m":[{"name":"United Kingdom","flag":"gb","revenue":"£40,784","units":"1606","orders":"1516","cvr":"7.4%","cvrCls":"ba","aov":"£26.90","asp":"£25.39"},{"name":"Ireland","flag":"ie","revenue":"£722","units":"19","orders":"18","cvr":"3.7%","cvrCls":"br","aov":"£40.11","asp":"£38.00"},{"name":"United States","flag":"us","revenue":"£238","units":"30","orders":"27","cvr":"4.7%","cvrCls":"br","aov":"£8.81","asp":"£7.93"}],"6m":[{"name":"United Kingdom","flag":"gb","revenue":"£173,658","units":"6625","orders":"6338","cvr":"8.1%","cvrCls":"ba","aov":"£27.40","asp":"£26.21"},{"name":"Ireland","flag":"ie","revenue":"£3,408","units":"102","orders":"97","cvr":"3.4%","cvrCls":"br","aov":"£35.13","asp":"£33.41"},{"name":"United States","flag":"us","revenue":"£2,243","units":"191","orders":"187","cvr":"10.9%","cvrCls":"bg","aov":"£11.99","asp":"£11.74"}],"12m":[{"name":"United Kingdom","flag":"gb","revenue":"£173,658","units":"6625","orders":"6338","cvr":"8.1%","cvrCls":"ba","aov":"£27.40","asp":"£26.21"},{"name":"Ireland","flag":"ie","revenue":"£3,408","units":"102","orders":"97","cvr":"3.4%","cvrCls":"br","aov":"£35.13","asp":"£33.41"},{"name":"United States","flag":"us","revenue":"£2,243","units":"191","orders":"187","cvr":"10.9%","cvrCls":"bg","aov":"£11.99","asp":"£11.74"}]},"prevMonth":{"table":[{"name":"United Kingdom","flag":"gb","revenue":"£13,764","units":"515","orders":"484","cvr":"6.3%","cvrCls":"ba","aov":"£28.44","asp":"£26.73"},{"name":"Ireland","flag":"ie","revenue":"£216","units":"6","orders":"6","cvr":"3.3%","cvrCls":"br","aov":"£35.98","asp":"£35.98"},{"name":"United States","flag":"us","revenue":"£99","units":"13","orders":"13","cvr":"3.9%","cvrCls":"br","aov":"£7.60","asp":"£7.60"}],"groups":{"all":[{"name":"Contours Rx — Eyelid Strips","sales":"£9,459","units":"278","pct":"69%","adSpend":"£649","tacos":"6.9%","tacosCls":"bg","cvr":"11.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£1,368","units":"40","pct":"10%","adSpend":"£540","tacos":"39.5%","tacosCls":"ba","cvr":"5.8%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£1,240","units":"75","pct":"9%","adSpend":"£466","tacos":"37.6%","tacosCls":"ba","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£1,036","units":"51","pct":"8%","adSpend":"£379","tacos":"36.6%","tacosCls":"ba","cvr":"1.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£670","units":"71","pct":"5%","adSpend":"£86","tacos":"12.8%","tacosCls":"bg","cvr":"19.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"uk":[{"name":"Contours Rx — Eyelid Strips","sales":"£9,459","units":"278","pct":"69%","adSpend":"£649","tacos":"6.9%","tacosCls":"bg","cvr":"11.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£1,368","units":"40","pct":"10%","adSpend":"£540","tacos":"39.5%","tacosCls":"ba","cvr":"5.8%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£1,240","units":"75","pct":"9%","adSpend":"£466","tacos":"37.6%","tacosCls":"ba","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£1,036","units":"51","pct":"8%","adSpend":"£379","tacos":"36.6%","tacosCls":"ba","cvr":"1.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£670","units":"71","pct":"5%","adSpend":"£86","tacos":"12.8%","tacosCls":"bg","cvr":"19.4%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"irl":[{"name":"Contours Rx — Eyelid Strips","sales":"£177","adSpend":"£0","units":"4","pct":"82%","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£22","adSpend":"£0","units":"1","pct":"10%","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£17","adSpend":"£0","units":"1","pct":"8%","oosRate":"0%","oosCls":"bg"}],"usa":[{"name":"Newnique — Hair Growth","sales":"£92","adSpend":"£170","tacos":"185.5%","tacosCls":"br","units":"12","pct":"100%","oosRate":"0%","oosCls":"bg"}]}}},"advertising":{"campaignsByPeriod":{"mtd":[{"name":"UK · Whitening Kits - SP - Manual","type":"Sponsored Products","spend":"£509","sales":"£1,664","acos":"30.6%","acosCls":"ba","roas":"3.27×","cpc":"£0.84","status":"Paused","statusCls":"ba"},{"name":"UK · Lids by Design - SP - Manual","type":"Sponsored Products","spend":"£444","sales":"£902","acos":"49.2%","acosCls":"ba","roas":"2.03×","cpc":"£0.86","status":"Active","statusCls":"bg"},{"name":"UK · Contours Rx Brand Banner","type":"Sponsored Brands","spend":"£227","sales":"£596","acos":"38.0%","acosCls":"ba","roas":"2.63×","cpc":"£0.46","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Manual","type":"Sponsored Products","spend":"£215","sales":"£336","acos":"64.0%","acosCls":"br","roas":"1.56×","cpc":"£0.70","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Brand Defense - SP - Default Manual","type":"Sponsored Products","spend":"£166","sales":"£86","acos":"192.4%","acosCls":"br","roas":"0.52×","cpc":"£1.01","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Manual","type":"Sponsored Products","spend":"£145","sales":"£220","acos":"65.8%","acosCls":"br","roas":"1.52×","cpc":"£0.20","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - PAT","type":"Sponsored Products","spend":"£144","sales":"£392","acos":"36.6%","acosCls":"ba","roas":"2.73×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Manual","type":"Sponsored Products","spend":"£110","sales":"£64","acos":"172.0%","acosCls":"br","roas":"0.58×","cpc":"£0.78","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - TDS - SP - PAT - 5qfzel21","type":"Sponsored Products","spend":"£105","sales":"£263","acos":"39.7%","acosCls":"ba","roas":"2.52×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Manual","type":"Sponsored Products","spend":"£98","sales":"£792","acos":"12.3%","acosCls":"bg","roas":"8.10×","cpc":"£0.84","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - PAT","type":"Sponsored Products","spend":"£80","sales":"£50","acos":"161.1%","acosCls":"br","roas":"0.62×","cpc":"£0.89","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Pat","type":"Sponsored Products","spend":"£66","sales":"£189","acos":"34.8%","acosCls":"ba","roas":"2.88×","cpc":"£0.95","status":"Active","statusCls":"bg"},{"name":"UK · Focus keywords - SP - KB_0 Manual","type":"Sponsored Products","spend":"£65","sales":"£68","acos":"95.7%","acosCls":"br","roas":"1.04×","cpc":"£0.81","status":"Paused","statusCls":"ba"},{"name":"UK · HYDRTE Travel Bottles - SP - Auto","type":"Sponsored Products","spend":"£53","sales":"£33","acos":"159.4%","acosCls":"br","roas":"0.63×","cpc":"£0.34","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Auto","type":"Sponsored Products","spend":"£52","sales":"£57","acos":"90.6%","acosCls":"br","roas":"1.10×","cpc":"£0.51","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Manual","type":"Sponsored Products","spend":"£41","sales":"£90","acos":"45.8%","acosCls":"ba","roas":"2.19×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Auto","type":"Sponsored Products","spend":"£34","sales":"£49","acos":"70.2%","acosCls":"br","roas":"1.43×","cpc":"£0.63","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Manual","type":"Sponsored Products","spend":"£32","sales":"£37","acos":"86.6%","acosCls":"br","roas":"1.16×","cpc":"£0.51","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Auto","type":"Sponsored Products","spend":"£32","sales":"£30","acos":"107.9%","acosCls":"br","roas":"0.93×","cpc":"£0.46","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Auto","type":"Sponsored Products","spend":"£15","sales":"£63","acos":"23.2%","acosCls":"bg","roas":"4.32×","cpc":"£0.81","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Manual","type":"Sponsored Products","spend":"£13","sales":"£59","acos":"21.8%","acosCls":"bg","roas":"4.58×","cpc":"£1.17","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - PAT","type":"Sponsored Products","spend":"£11","sales":"£21","acos":"54.4%","acosCls":"ba","roas":"1.84×","cpc":"£0.39","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Manual","type":"Sponsored Products","spend":"£9","sales":"£22","acos":"42.7%","acosCls":"ba","roas":"2.34×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Winners (B00NNPLTBI B00Y4O7BR8 B00Y4NZQ30) - SP - Default Manual","type":"Sponsored Products","spend":"£7","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.04","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Auto","type":"Sponsored Products","spend":"£5","sales":"£46","acos":"11.0%","acosCls":"bg","roas":"9.10×","cpc":"£0.27","status":"Active","statusCls":"bg"},{"name":"USA · NWN Serums - SP - Manual","type":"Sponsored Products","spend":"£4","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.88","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Manual","type":"Sponsored Products","spend":"£3","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.37","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Pat","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.30","status":"Active","statusCls":"bg"},{"name":"UK · Organic Growth - SP - KB_0 Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth 3pk Clearance - Aged Stock (LBCM ADPBC LWLC) - SP - Default Manual","type":"Sponsored Products","spend":"£1","sales":"£8","acos":"16.9%","acosCls":"bg","roas":"5.92×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Organic AUTO","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.66","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Organic Hair Oil - SP - PAT","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.31","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Scalp Exfoliant AUTO","type":"Sponsored Products","spend":"£0","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.35","status":"Paused","statusCls":"ba"}],"may":[{"name":"UK · Whitening Kits - SP - Manual","type":"Sponsored Products","spend":"£509","sales":"£1,664","acos":"30.6%","acosCls":"ba","roas":"3.27×","cpc":"£0.84","status":"Paused","statusCls":"ba"},{"name":"UK · Lids by Design - SP - Manual","type":"Sponsored Products","spend":"£444","sales":"£902","acos":"49.2%","acosCls":"ba","roas":"2.03×","cpc":"£0.86","status":"Active","statusCls":"bg"},{"name":"UK · Contours Rx Brand Banner","type":"Sponsored Brands","spend":"£227","sales":"£596","acos":"38.0%","acosCls":"ba","roas":"2.63×","cpc":"£0.46","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Manual","type":"Sponsored Products","spend":"£215","sales":"£336","acos":"64.0%","acosCls":"br","roas":"1.56×","cpc":"£0.70","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Brand Defense - SP - Default Manual","type":"Sponsored Products","spend":"£166","sales":"£86","acos":"192.4%","acosCls":"br","roas":"0.52×","cpc":"£1.01","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Manual","type":"Sponsored Products","spend":"£145","sales":"£220","acos":"65.8%","acosCls":"br","roas":"1.52×","cpc":"£0.20","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - PAT","type":"Sponsored Products","spend":"£144","sales":"£392","acos":"36.6%","acosCls":"ba","roas":"2.73×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Manual","type":"Sponsored Products","spend":"£110","sales":"£64","acos":"172.0%","acosCls":"br","roas":"0.58×","cpc":"£0.78","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - TDS - SP - PAT - 5qfzel21","type":"Sponsored Products","spend":"£105","sales":"£263","acos":"39.7%","acosCls":"ba","roas":"2.52×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Manual","type":"Sponsored Products","spend":"£98","sales":"£792","acos":"12.3%","acosCls":"bg","roas":"8.10×","cpc":"£0.84","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - PAT","type":"Sponsored Products","spend":"£80","sales":"£50","acos":"161.1%","acosCls":"br","roas":"0.62×","cpc":"£0.89","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Pat","type":"Sponsored Products","spend":"£66","sales":"£189","acos":"34.8%","acosCls":"ba","roas":"2.88×","cpc":"£0.95","status":"Active","statusCls":"bg"},{"name":"UK · Focus keywords - SP - KB_0 Manual","type":"Sponsored Products","spend":"£65","sales":"£68","acos":"95.7%","acosCls":"br","roas":"1.04×","cpc":"£0.81","status":"Paused","statusCls":"ba"},{"name":"UK · HYDRTE Travel Bottles - SP - Auto","type":"Sponsored Products","spend":"£53","sales":"£33","acos":"159.4%","acosCls":"br","roas":"0.63×","cpc":"£0.34","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Auto","type":"Sponsored Products","spend":"£52","sales":"£57","acos":"90.6%","acosCls":"br","roas":"1.10×","cpc":"£0.51","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Manual","type":"Sponsored Products","spend":"£41","sales":"£90","acos":"45.8%","acosCls":"ba","roas":"2.19×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Auto","type":"Sponsored Products","spend":"£34","sales":"£49","acos":"70.2%","acosCls":"br","roas":"1.43×","cpc":"£0.63","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Manual","type":"Sponsored Products","spend":"£32","sales":"£37","acos":"86.6%","acosCls":"br","roas":"1.16×","cpc":"£0.51","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Auto","type":"Sponsored Products","spend":"£32","sales":"£30","acos":"107.9%","acosCls":"br","roas":"0.93×","cpc":"£0.46","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Auto","type":"Sponsored Products","spend":"£15","sales":"£63","acos":"23.2%","acosCls":"bg","roas":"4.32×","cpc":"£0.81","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Manual","type":"Sponsored Products","spend":"£13","sales":"£59","acos":"21.8%","acosCls":"bg","roas":"4.58×","cpc":"£1.17","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - PAT","type":"Sponsored Products","spend":"£11","sales":"£21","acos":"54.4%","acosCls":"ba","roas":"1.84×","cpc":"£0.39","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Manual","type":"Sponsored Products","spend":"£9","sales":"£22","acos":"42.7%","acosCls":"ba","roas":"2.34×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Winners (B00NNPLTBI B00Y4O7BR8 B00Y4NZQ30) - SP - Default Manual","type":"Sponsored Products","spend":"£7","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.04","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Auto","type":"Sponsored Products","spend":"£5","sales":"£46","acos":"11.0%","acosCls":"bg","roas":"9.10×","cpc":"£0.27","status":"Active","statusCls":"bg"},{"name":"USA · NWN Serums - SP - Manual","type":"Sponsored Products","spend":"£4","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.88","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Manual","type":"Sponsored Products","spend":"£3","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.37","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Pat","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.30","status":"Active","statusCls":"bg"},{"name":"UK · Organic Growth - SP - KB_0 Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth 3pk Clearance - Aged Stock (LBCM ADPBC LWLC) - SP - Default Manual","type":"Sponsored Products","spend":"£1","sales":"£8","acos":"16.9%","acosCls":"bg","roas":"5.92×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Organic AUTO","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.66","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Organic Hair Oil - SP - PAT","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.31","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Scalp Exfoliant AUTO","type":"Sponsored Products","spend":"£0","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.35","status":"Paused","statusCls":"ba"}],"3m":[{"name":"UK · Whitening Kits - SP - Manual","type":"Sponsored Products","spend":"£1,089","sales":"£2,490","acos":"43.7%","acosCls":"ba","roas":"2.29×","cpc":"£0.89","status":"Paused","statusCls":"ba"},{"name":"UK · Lids by Design - SP - Manual","type":"Sponsored Products","spend":"£1,051","sales":"£2,206","acos":"47.6%","acosCls":"ba","roas":"2.10×","cpc":"£0.83","status":"Active","statusCls":"bg"},{"name":"UK · Contours Rx Brand Banner","type":"Sponsored Brands","spend":"£609","sales":"£1,739","acos":"35.0%","acosCls":"ba","roas":"2.86×","cpc":"£0.53","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - PAT","type":"Sponsored Products","spend":"£574","sales":"£1,465","acos":"39.2%","acosCls":"ba","roas":"2.55×","cpc":"£0.75","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Auto","type":"Sponsored Products","spend":"£571","sales":"£640","acos":"89.3%","acosCls":"br","roas":"1.12×","cpc":"£0.32","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Manual","type":"Sponsored Products","spend":"£399","sales":"£531","acos":"75.1%","acosCls":"br","roas":"1.33×","cpc":"£0.69","status":"Active","statusCls":"bg"},{"name":"UK · Focus keywords - SP - KB_0 Manual","type":"Sponsored Products","spend":"£358","sales":"£382","acos":"93.8%","acosCls":"br","roas":"1.07×","cpc":"£1.10","status":"Paused","statusCls":"ba"},{"name":"UK · Lids by Design - SP - Branded Manual","type":"Sponsored Products","spend":"£342","sales":"£3,263","acos":"10.5%","acosCls":"bg","roas":"9.53×","cpc":"£0.92","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Brand Defense - SP - Default Manual","type":"Sponsored Products","spend":"£337","sales":"£500","acos":"67.4%","acosCls":"br","roas":"1.48×","cpc":"£0.92","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Manual","type":"Sponsored Products","spend":"£294","sales":"£467","acos":"62.8%","acosCls":"br","roas":"1.59×","cpc":"£0.24","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Manual","type":"Sponsored Products","spend":"£178","sales":"£134","acos":"132.1%","acosCls":"br","roas":"0.76×","cpc":"£0.77","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - TDS - SP - PAT - 5qfzel21","type":"Sponsored Products","spend":"£144","sales":"£361","acos":"39.8%","acosCls":"ba","roas":"2.51×","cpc":"£0.34","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Auto","type":"Sponsored Products","spend":"£135","sales":"£98","acos":"137.0%","acosCls":"br","roas":"0.73×","cpc":"£0.83","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Auto","type":"Sponsored Products","spend":"£132","sales":"£117","acos":"112.6%","acosCls":"br","roas":"0.89×","cpc":"£0.54","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Pat","type":"Sponsored Products","spend":"£131","sales":"£434","acos":"30.2%","acosCls":"ba","roas":"3.31×","cpc":"£0.85","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - PAT","type":"Sponsored Products","spend":"£131","sales":"£89","acos":"146.6%","acosCls":"br","roas":"0.68×","cpc":"£0.82","status":"Active","statusCls":"bg"},{"name":"USA · NWN Serums - SP - Manual","type":"Sponsored Products","spend":"£122","sales":"£56","acos":"217.3%","acosCls":"br","roas":"0.46×","cpc":"£1.03","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Hair Exfoliator - SP - Manual","type":"Sponsored Products","spend":"£93","sales":"£79","acos":"118.1%","acosCls":"br","roas":"0.85×","cpc":"£0.60","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Auto","type":"Sponsored Products","spend":"£77","sales":"£103","acos":"75.0%","acosCls":"br","roas":"1.33×","cpc":"£0.47","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Auto","type":"Sponsored Products","spend":"£74","sales":"£33","acos":"222.9%","acosCls":"br","roas":"0.45×","cpc":"£0.84","status":"Paused","statusCls":"ba"},{"name":"UK · Research - Universal Campaign - SP - Manual","type":"Sponsored Products","spend":"£72","sales":"£171","acos":"42.0%","acosCls":"ba","roas":"2.38×","cpc":"£0.70","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Manual","type":"Sponsored Products","spend":"£64","sales":"£206","acos":"30.9%","acosCls":"ba","roas":"3.24×","cpc":"£1.20","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Organic AUTO","type":"Sponsored Products","spend":"£63","sales":"£18","acos":"361.9%","acosCls":"br","roas":"0.28×","cpc":"£0.75","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Manual","type":"Sponsored Products","spend":"£56","sales":"£145","acos":"38.9%","acosCls":"ba","roas":"2.57×","cpc":"£0.62","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Auto","type":"Sponsored Products","spend":"£52","sales":"£98","acos":"52.7%","acosCls":"ba","roas":"1.90×","cpc":"£0.83","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - PAT","type":"Sponsored Products","spend":"£43","sales":"£74","acos":"57.9%","acosCls":"ba","roas":"1.73×","cpc":"£0.41","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Auto","type":"Sponsored Products","spend":"£25","sales":"£83","acos":"30.5%","acosCls":"ba","roas":"3.28×","cpc":"£0.30","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Winners (B00NNPLTBI B00Y4O7BR8 B00Y4NZQ30) - SP - Default Manual","type":"Sponsored Products","spend":"£22","sales":"£66","acos":"34.0%","acosCls":"ba","roas":"2.94×","cpc":"£1.06","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth 3pk Clearance - Aged Stock (LBCM ADPBC LWLC) - SP - Default Manual","type":"Sponsored Products","spend":"£20","sales":"£8","acos":"238.7%","acosCls":"br","roas":"0.42×","cpc":"£0.60","status":"Active","statusCls":"bg"},{"name":"UK · Mixed Re-targeting - TDS - SD - Advertised Products Views Remarketing - jtd92kxi","type":"Sponsored Display","spend":"£17","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.32","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup","type":"Sponsored Products","spend":"£17","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.72","status":"Paused","statusCls":"ba"},{"name":"UK · Whitening Kits - TDS - SP - Auto - 7h159l9w","type":"Sponsored Products","spend":"£13","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.43","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup","type":"Sponsored Products","spend":"£12","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.60","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Manual","type":"Sponsored Products","spend":"£12","sales":"£13","acos":"89.3%","acosCls":"br","roas":"1.12×","cpc":"£0.39","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Pat","type":"Sponsored Products","spend":"£7","sales":"£49","acos":"15.2%","acosCls":"bg","roas":"6.57×","cpc":"£0.42","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - PAT","type":"Sponsored Products","spend":"£4","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.33","status":"Active","statusCls":"bg"},{"name":"UK · Organic Growth - SP - KB_0 Manual","type":"Sponsored Products","spend":"£4","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Scalp Exfoliant AUTO","type":"Sponsored Products","spend":"£3","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.24","status":"Paused","statusCls":"ba"}]},"campaignMixByPeriod":{"mtd":{"all":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":90.3,"sales":"£5,543","acos":"44.5%"},{"name":"Sponsored Brands","color":"#9caf78","pct":9.7,"sales":"£596","acos":"38.0%"}]},"uk":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":90.3,"sales":"£5,543","acos":"44.4%"},{"name":"Sponsored Brands","color":"#9caf78","pct":9.7,"sales":"£596","acos":"38.0%"}]},"usa":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£0","acos":"n/a"}]}},"may":{"all":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":90.3,"sales":"£5,543","acos":"44.5%"},{"name":"Sponsored Brands","color":"#9caf78","pct":9.7,"sales":"£596","acos":"38.0%"}]},"uk":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":90.3,"sales":"£5,543","acos":"44.4%"},{"name":"Sponsored Brands","color":"#9caf78","pct":9.7,"sales":"£596","acos":"38.0%"}]},"usa":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£0","acos":"n/a"}]}},"3m":{"all":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.2,"sales":"£14,380","acos":"46.7%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.8,"sales":"£1,739","acos":"35.0%"},{"name":"Sponsored Display","color":"#e8a87c","pct":0,"sales":"£0","acos":"n/a"}]},"uk":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.2,"sales":"£14,307","acos":"45.7%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.8,"sales":"£1,739","acos":"35.0%"},{"name":"Sponsored Display","color":"#e8a87c","pct":0,"sales":"£0","acos":"n/a"}]},"usa":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£74","acos":"255.3%"}]}}}},"chartsByPeriod":{"mtd":{"months":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"grain":"day","subtitle":"Daily · Dec 2026","rev":{"all":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,621,439,1023,837,876,652,522,367,218,16,376,431,462,524,549,215],"uk":[487,392,378,489,645,558,476,536,673,507,340,525,492,622,760,621,439,988,747,876,578,522,297,218,16,376,425,462,524,549,215],"irl":[0,0,39,0,0,0,0,0,40,55,0,0,0,0,0,0,0,35,89,0,74,0,69,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,7,0,0,0,0,0,7,0,0,20,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0]},"adSpend":{"all":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"uk":[92,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"adSales":{"all":[189,178,217,196,184,233,116,90,270,176,228,198,311,282,271,211,219,449,252,299,275,168,89,82,7,200,110,180,205,195,59],"uk":[189,178,217,196,184,233,116,90,270,176,228,198,311,282,271,211,219,449,252,299,275,168,89,82,7,200,110,180,205,195,59],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"adTacos":{"all":[19.9,20.4,20.9,13.9,10.4,14.6,14.5,12.9,11,14.7,21.3,12.5,24.4,12.6,11.9,14.8,22.7,8.3,11.9,11.2,11.9,16.2,20.8,23.8,420.8,25.3,27.4,28.7,22.7,22.6,27.6],"uk":[18.8,20.4,23.1,13.9,10.5,14.6,14.5,12.9,11.7,16.3,21.7,12.5,24.4,13,11.9,14.8,22.7,8.6,13.4,11.2,13.4,16.2,25.7,23.8,420.8,25.3,27.8,28.7,22.7,22.6,27.6],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},"may":{"months":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"grain":"day","subtitle":"Daily · Dec 2026","rev":{"all":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,621,439,1023,837,876,652,522,367,218,16,376,431,462,524,549,215],"uk":[487,392,378,489,645,558,476,536,673,507,340,525,492,622,760,621,439,988,747,876,578,522,297,218,16,376,425,462,524,549,215],"irl":[0,0,39,0,0,0,0,0,40,55,0,0,0,0,0,0,0,35,89,0,74,0,69,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,7,0,0,0,0,0,7,0,0,20,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0]},"adSpend":{"all":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"uk":[92,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100,98,77,85,76,52,67,95,118,133,119,124,59],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"adSales":{"all":[189,178,217,196,184,233,116,90,270,176,228,198,311,282,271,211,219,449,252,299,275,168,89,82,7,200,110,180,205,195,59],"uk":[189,178,217,196,184,233,116,90,270,176,228,198,311,282,271,211,219,449,252,299,275,168,89,82,7,200,110,180,205,195,59],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"adTacos":{"all":[19.9,20.4,20.9,13.9,10.4,14.6,14.5,12.9,11,14.7,21.3,12.5,24.4,12.6,11.9,14.8,22.7,8.3,11.9,11.2,11.9,16.2,20.8,23.8,420.8,25.3,27.4,28.7,22.7,22.6,27.6],"uk":[18.8,20.4,23.1,13.9,10.5,14.6,14.5,12.9,11.7,16.3,21.7,12.5,24.4,13,11.9,14.8,22.7,8.6,13.4,11.2,13.4,16.2,25.7,23.8,420.8,25.3,27.8,28.7,22.7,22.6,27.6],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},"3m":{"months":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"grain":"week","subtitle":"Weekly · Oct–Dec 2026","rev":{"all":[3126,2216,2578,2391,2733,2841,3539,3324,3700,3841,3949,4715,2790],"uk":[3048,2177,2562,2375,2671,2802,3470,3268,3557,3756,3867,4448,2784],"irl":[35,31,0,0,39,39,35,37,105,79,55,267,0],"usa":[43,8,17,16,23,0,34,19,38,7,27,0,6]},"adSpend":{"all":[531,454,498,502,403,517,630,632,663,521,605,621,767],"uk":[531,454,498,498,392,471,580,594,625,521,605,621,767],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,4,11,46,50,39,39,0,0,0,0]},"adSales":{"all":[1268,994,1192,968,595,1338,1479,1148,1366,1306,1677,1750,1039],"uk":[1268,994,1192,968,595,1327,1457,1125,1348,1306,1677,1750,1039],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,11,22,23,18,0,0,0,0]},"adTacos":{"all":[17,20.5,19.3,21,14.7,18.2,17.8,19,17.9,13.6,15.3,13.2,27.5],"uk":[17.4,20.8,19.5,21,14.7,16.8,16.7,18.2,17.6,13.9,15.6,14,27.6],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,25.7,45.8,0,147.2,206.3,102.1,0,0,0,0]}},"6m":{"months":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"grain":"month","subtitle":"Monthly · YTD 2026","rev":{"all":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078,16174],"uk":[15798,14104,17458,12839,15290,14079,13122,17869,12315,11287,13764,15734],"irl":[204,241,385,349,481,224,356,233,214,105,216,401],"usa":[0,0,0,0,0,644,714,451,197,99,99,40]},"adSpend":{"all":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502,2692],"uk":[3241,2960,3159,2405,3201,2988,2553,2714,2704,2142,2330,2687],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,29,74,3,192,11,172,5]},"adSales":{"all":[9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324,6139],"uk":[9757,8646,9579,6987,7637,6181,5672,7021,4911,4656,5251,6139],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,55,0,101,0,74,0]},"adTacos":{"all":[20.3,20.6,17.7,18.2,20.3,20.2,18.5,14.6,22.8,18.7,17.8,16.6],"uk":[20.5,21,18.1,18.7,20.9,21.2,19.5,15.2,22,19,16.9,17.1],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,4.5,10.4,0.6,97.5,10.8,174.2,13.1]}},"12m":{"months":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"grain":"month","subtitle":"Monthly · Last 12 Months","rev":{"all":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078,16174],"uk":[15798,14104,17458,12839,15290,14079,13122,17869,12315,11287,13764,15734],"irl":[204,241,385,349,481,224,356,233,214,105,216,401],"usa":[0,0,0,0,0,644,714,451,197,99,99,40]},"adSpend":{"all":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502,2692],"uk":[3241,2960,3159,2405,3201,2988,2553,2714,2704,2142,2330,2687],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,29,74,3,192,11,172,5]},"adSales":{"all":[9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324,6139],"uk":[9757,8646,9579,6987,7637,6181,5672,7021,4911,4656,5251,6139],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,55,0,101,0,74,0]},"adTacos":{"all":[20.3,20.6,17.7,18.2,20.3,20.2,18.5,14.6,22.8,18.7,17.8,16.6],"uk":[20.5,21,18.1,18.7,20.9,21.2,19.5,15.2,22,19,16.9,17.1],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,4.5,10.4,0.6,97.5,10.8,174.2,13.1]}}},"inventory":{"kpis":[{"bar":"green","lbl":"In Stock","val":"46","dCls":"du","d":"products · 0 OOS","s":"stock as of 1 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"1,569","dCls":"df","d":"FBA + FBM total","s":"across 46 products"},{"bar":"red","lbl":"Stock-up Watch","val":"4","dCls":"df","dColor":"red","d":"OOS or under 30 days cover","s":"lowest cover ~1 days (Hydrte Bottle Grey)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}],"stock":[{"dot":"dr","name":"Hydrte Bottle Grey","note":"B0CHYT2KTC · UK IRL · sold 34 in 30 days","units":"1 units","days":"~1 days","unitsColor":"red"},{"dot":"dr","name":"Whitening Kit","note":"B08SCS43Q1 · UK IRL · sold 77 in 30 days","units":"3 units","days":"~1 days","unitsColor":"red"},{"dot":"da","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · UK IRL · sold 34 in 30 days","units":"17 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · UK IRL · sold 74 in 30 days","units":"44 units","days":"~18 days","unitsColor":"amber"},{"dot":"dg","name":"Lids by Design Assortment","note":"B0FYR8DQ2G · UK IRL · sold 77 in 30 days","units":"95 units","days":"~37 days"},{"dot":"dg","name":"Lids by Design 7mm","note":"B018EDU1DA · UK IRL · sold 46 in 30 days","units":"65 units","days":"~42 days"},{"dot":"dg","name":"Lids by Design 4mm","note":"B08MJ1PSXN · UK IRL · sold 41 in 30 days","units":"98 units","days":"~72 days"},{"dot":"dg","name":"Lids by Design 5mm","note":"B018EHTG5K · UK IRL · sold 34 in 30 days","units":"73 units","days":"~64 days"},{"dot":"dg","name":"Lids by Design 6mm","note":"B018EHOJ2K · UK IRL · sold 29 in 30 days","units":"68 units","days":"~70 days"},{"dot":"dg","name":"Newnique Scalp Exfoliant","note":"B0F8QLYNMQ · UK IRL · sold 25 in 30 days","units":"57 units","days":"~68 days"},{"dot":"dg","name":"Lids by Design 8mm","note":"B07Y2P3THB · UK IRL · sold 21 in 30 days","units":"48 units","days":"~69 days"},{"dot":"dg","name":"Lilibeth 2 Pack Red","note":"B015CTFVOI · UK IRL · sold 21 in 30 days","units":"28 units","days":"~40 days"}],"restock":[{"level":"red","title":"Hydrte Bottle Grey — UK IRL — stock-up this week","sub":"B0CHYT2KTC · ~1 days cover · 1 units · selling 34/30 days"},{"level":"red","title":"Whitening Kit — UK IRL — stock-up this week","sub":"B08SCS43Q1 · ~1 days cover · 3 units · selling 77/30 days"},{"level":"amber","title":"Newnique Hair Loss Serum — UK IRL — stock-up soon","sub":"B0F8QQGM8Y · ~15 days cover · 17 units · selling 34/30 days"},{"level":"amber","title":"Newnique Organic Hair Oil — UK IRL — stock-up soon","sub":"B0F8QQ4M2G · ~18 days cover · 44 units · selling 74/30 days"}],"kpisByMarket":{"uk":[{"bar":"green","lbl":"In Stock","val":"42","dCls":"du","d":"products · 0 OOS","s":"stock as of 2 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"1,354","dCls":"df","d":"FBA + FBM total","s":"across 42 products"},{"bar":"red","lbl":"Stock-up Watch","val":"4","dCls":"df","dColor":"red","d":"OOS or under 30 days cover","s":"lowest cover ~1 days (Hydrte Bottle Grey)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}],"irl":[{"bar":"green","lbl":"In Stock","val":"42","dCls":"du","d":"products · 0 OOS","s":"stock as of 2 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"1,354","dCls":"df","d":"FBA + FBM total","s":"across 42 products"},{"bar":"red","lbl":"Stock-up Watch","val":"4","dCls":"df","dColor":"red","d":"OOS or under 30 days cover","s":"lowest cover ~1 days (Hydrte Bottle Grey)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}],"usa":[{"bar":"green","lbl":"In Stock","val":"4","dCls":"du","d":"products · 0 OOS","s":"stock as of 1 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"215","dCls":"df","d":"FBA total","s":"across 4 products"},{"bar":"green","lbl":"Stock-up Watch","val":"0","dCls":"du","d":"none flagged","s":"lowest cover ~336 days (Newnique Scalp Exfoliant)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}]},"stockByMarket":{"uk":[{"dot":"dr","name":"Hydrte Bottle Grey","note":"B0CHYT2KTC · UK IRL · sold 34 in 30 days","units":"1 units","days":"~1 days","unitsColor":"red"},{"dot":"dr","name":"Whitening Kit","note":"B08SCS43Q1 · UK IRL · sold 77 in 30 days","units":"3 units","days":"~1 days","unitsColor":"red"},{"dot":"da","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · UK IRL · sold 34 in 30 days","units":"17 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · UK IRL · sold 74 in 30 days","units":"44 units","days":"~18 days","unitsColor":"amber"},{"dot":"dg","name":"Lids by Design Assortment","note":"B0FYR8DQ2G · UK IRL · sold 77 in 30 days","units":"95 units","days":"~37 days"},{"dot":"dg","name":"Lids by Design 7mm","note":"B018EDU1DA · UK IRL · sold 46 in 30 days","units":"65 units","days":"~42 days"},{"dot":"dg","name":"Lids by Design 4mm","note":"B08MJ1PSXN · UK IRL · sold 41 in 30 days","units":"98 units","days":"~72 days"},{"dot":"dg","name":"Lids by Design 5mm","note":"B018EHTG5K · UK IRL · sold 34 in 30 days","units":"73 units","days":"~64 days"},{"dot":"dg","name":"Lids by Design 6mm","note":"B018EHOJ2K · UK IRL · sold 29 in 30 days","units":"68 units","days":"~70 days"},{"dot":"dg","name":"Newnique Scalp Exfoliant","note":"B0F8QLYNMQ · UK IRL · sold 25 in 30 days","units":"57 units","days":"~68 days"},{"dot":"dg","name":"Lids by Design 8mm","note":"B07Y2P3THB · UK IRL · sold 21 in 30 days","units":"48 units","days":"~69 days"},{"dot":"dg","name":"Lilibeth 2 Pack Red","note":"B015CTFVOI · UK IRL · sold 21 in 30 days","units":"28 units","days":"~40 days"}],"irl":[{"dot":"dr","name":"Hydrte Bottle Grey","note":"B0CHYT2KTC · UK IRL · sold 34 in 30 days","units":"1 units","days":"~1 days","unitsColor":"red"},{"dot":"dr","name":"Whitening Kit","note":"B08SCS43Q1 · UK IRL · sold 77 in 30 days","units":"3 units","days":"~1 days","unitsColor":"red"},{"dot":"da","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · UK IRL · sold 34 in 30 days","units":"17 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · UK IRL · sold 74 in 30 days","units":"44 units","days":"~18 days","unitsColor":"amber"},{"dot":"dg","name":"Lids by Design Assortment","note":"B0FYR8DQ2G · UK IRL · sold 77 in 30 days","units":"95 units","days":"~37 days"},{"dot":"dg","name":"Lids by Design 7mm","note":"B018EDU1DA · UK IRL · sold 46 in 30 days","units":"65 units","days":"~42 days"},{"dot":"dg","name":"Lids by Design 4mm","note":"B08MJ1PSXN · UK IRL · sold 41 in 30 days","units":"98 units","days":"~72 days"},{"dot":"dg","name":"Lids by Design 5mm","note":"B018EHTG5K · UK IRL · sold 34 in 30 days","units":"73 units","days":"~64 days"},{"dot":"dg","name":"Lids by Design 6mm","note":"B018EHOJ2K · UK IRL · sold 29 in 30 days","units":"68 units","days":"~70 days"},{"dot":"dg","name":"Newnique Scalp Exfoliant","note":"B0F8QLYNMQ · UK IRL · sold 25 in 30 days","units":"57 units","days":"~68 days"},{"dot":"dg","name":"Lids by Design 8mm","note":"B07Y2P3THB · UK IRL · sold 21 in 30 days","units":"48 units","days":"~69 days"},{"dot":"dg","name":"Lilibeth 2 Pack Red","note":"B015CTFVOI · UK IRL · sold 21 in 30 days","units":"28 units","days":"~40 days"}],"usa":[{"dot":"dg","name":"Newnique Scalp Exfoliant","note":"B0F8QLYNMQ · USA · sold 5 in 30 days","units":"56 units","days":"~336 days"},{"dot":"dg","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · USA · sold 3 in 30 days","units":"36 units","days":"~360 days"},{"dot":"dg","name":"Newnique Advanced Hair Serum","note":"B0F8QMT775 · USA · sold 1 in 30 days","units":"64 units","days":"~1,920 days"},{"dot":"dg","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · USA · sold 0 in 30 days","units":"59 units","days":"—"}]},"restockByMarket":{"uk":[{"level":"red","title":"Hydrte Bottle Grey — stock-up this week","sub":"B0CHYT2KTC · ~1 days cover · 1 units · selling 34/30 days"},{"level":"red","title":"Whitening Kit — stock-up this week","sub":"B08SCS43Q1 · ~1 days cover · 3 units · selling 77/30 days"},{"level":"amber","title":"Newnique Hair Loss Serum — stock-up soon","sub":"B0F8QQGM8Y · ~15 days cover · 17 units · selling 34/30 days"},{"level":"amber","title":"Newnique Organic Hair Oil — stock-up soon","sub":"B0F8QQ4M2G · ~18 days cover · 44 units · selling 74/30 days"}],"irl":[{"level":"red","title":"Hydrte Bottle Grey — stock-up this week","sub":"B0CHYT2KTC · ~1 days cover · 1 units · selling 34/30 days"},{"level":"red","title":"Whitening Kit — stock-up this week","sub":"B08SCS43Q1 · ~1 days cover · 3 units · selling 77/30 days"},{"level":"amber","title":"Newnique Hair Loss Serum — stock-up soon","sub":"B0F8QQGM8Y · ~15 days cover · 17 units · selling 34/30 days"},{"level":"amber","title":"Newnique Organic Hair Oil — stock-up soon","sub":"B0F8QQ4M2G · ~18 days cover · 44 units · selling 74/30 days"}],"usa":[{"level":"green","title":"No stock-up needed","sub":"every selling product has 30+ days of cover · stock as of 1 Jan"}]}}}; D.sections = D.sections || {};
  Object.keys(S).forEach(function (sec) { var T = D.sections[sec] = D.sections[sec] || {};
    Object.keys(S[sec]).forEach(function (k) { T[k] = /ByPeriod$/.test(k) ? Object.assign(T[k] || {}, S[sec][k]) : S[sec][k]; }); });
  D.warehouse = {"asOf":"2026-12-31","productsTo":null,"adsApiFrom":"2026-07-26","builtAt":"2027-01-02T19:01:45.905Z","source":"TDS Data Warehouse (BigQuery amazon_ads)"}; })();
/* WAREHOUSE-END */
