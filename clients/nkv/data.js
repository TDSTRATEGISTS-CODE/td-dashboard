/* NKV Beauty — client data (window.DASHBOARD_DATA).
   ACTUALS: MerchantSpring MCP + GA4 (Reporting Ninja), pulled 1 Dec 2026 (UK channel 71662311, seller A1SNRD9T28Z9ZM), native GBP.
   UK is the live market. Ireland is early-stage and EUR-native — £ = € × 0.855. USA (Newnique-only seller) — £ = $ × 0.78.
   SCOPE (from 29 Nov 2026): the TDS Data Warehouse block at the END of this file rebuilds dateRanges.* (incl. mtd, yoy,
   marketKpis, mktRows, revenue/ad charts), sections.chartsByPeriod, products.tableByPeriod + prevMonth.table and the
   in-Ads-API-history campaign tables/mix DAILY and wins over anything above it — the dateRanges blocks below are the
   hand-baked October fallback and are NOT refreshed by the monthly rebake.
   November 2026 monthly rebake (this file, 1 Dec 2026) refreshed: the Amazon P&L (Nov, accrual), inventory/stock (1 Dec
   snapshot; stockWarn is owned by the weekly Overview routine), Products brand cards + groups for may = Nov, 3m = Sep–Nov,
   6m = YEAR TO DATE (Jan–Nov) and 12m = Dec 2025–Nov 2026, the 6m/12m campaign lists + campaign-type mix (before the Ads API
   history), Overview CVR, advertising budgets (budget figures still unverified [TO CONFIRM]) and the whole Shopify page.
   Nov review notes: Amazon UK revenue ▲22.0% MoM (£11,287 restated Oct → £13,773); UK ad spend £2,335 (campaigns report,
   ▲9.1% vs £2,141 restated Oct); UK TACOS 17.0%. US ads not paying back: $217.90 spend vs $117.47 sales (TACOS 185%).
   Hydrte Nov CVR 1.4% on 3,384 sessions — flagged. Shopify (Contours Rx, inc. VAT) ▲3.1% MoM (£1,341 → £1,382); GA4 sessions
   halved (1,251 → 618) as paid Cross-network traffic fell from 646 to 15 sessions [TO CONFIRM — paid campaign paused?].
   Still carried / unavailable (flagged): ad budget/forecast (tracker has no budget row), supplier POs (live proxy), Shopify
   Returning-Customer rate (GA4 unreliable → '—'), Nov Shopify 'Reached Checkout' (GA4 checkouts > carts → '—').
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
      // UK session conversion, November 2026 (MerchantSpring: 499 ordered units ÷ 7,800 sessions). October restated to 8.1% / 5,799 sessions.
      cvr: { val:'6.4%', note:'November 2026 · 7,800 sessions', sub:'UK · session conversion' },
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
      // stockWarn      ← warehouse stock (sections.inventory.restock, stock as of 15 Dec 2026; thresholds < 14 / < 30 days). Runbook change 3 Dec 2026.
      //                  Nero Black and Lids 6mm approved notes + HYDRTE ads note folded in. GrowPod line dropped (not in the 16 Dec approved notes,
      //                  not in the warehouse stock-up list). 7-item limit: Lilibeth 2 Pack Purple and Hydrte Bottle Grey (~23 days, amber) left off.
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
      stockWarn: { badge:'7 stock-up · 2 OOS', subLabel:'Stock · per market (FBA) · 15 Dec 2026', items:[
        {level:'red',title:'Hydrte Bottle Black — UK IRL — stock-up now',sub:'B0CHYNZMXR · out of stock since 2 Dec · sold 51 in the 90 days before · a stock-up shipment is booked for collection on 15 Dec · bottle ads focus on the Grey bottle meanwhile'},
        {level:'red',title:'Lids by Design 6mm-2pack — UK IRL — stock-up now',sub:'B0C12KT8L6 · out of stock since 11 Dec · sold 15 in the 90 days before · in the stock-up shipment booked for collection on 15 Dec'},
        {level:'red',title:'Lids by Design 8mm — UK IRL — stock-up this week',sub:'B07Y2P3THB · ~10 days cover · 7 units · selling 22/30 days'},
        {level:'red',title:'Whitening Kit — UK IRL — stock-up this week',sub:'B08SCS43Q1 · ~10 days cover · 15 units · selling 43/30 days'},
        {level:'amber',title:'Lids by Design 5mm — UK IRL — stock-up soon',sub:'B018EHTG5K · ~19 days cover · 22 units · selling 34/30 days'},
        {level:'amber',title:'Newnique Organic Hair Oil — UK IRL — stock-up soon',sub:'B0F8QQ4M2G · ~21 days cover · 41 units · selling 59/30 days'},
        {level:'amber',title:'Lilibeth 2 Pack Aqua — UK IRL — stock-up soon',sub:'B00NNPLTBI · ~23 days cover · 15 units · selling 20/30 days'}
      ] }
      // Account Health (strategy/performance alerts) card removed from the NKV Overview per client request.
    },
    pnl: {
      // Nov 2026 UK channel P&L, accrual basis (MerchantSpring getStoreProfitAndLoss, GMT, pulled 1 Dec 2026). 'Product sales'
      // is derived (net revenue minus the other income lines) so the rows foot — the report's ex-VAT product sales line is
      // £10,907.90 (£101.74 gap vs the derived figure) — review. Per-unit uses 515 UK units sold in Nov (getSalesByPeriod).
      // Late fees/refunds may still post (October's re-pull moved +£135 net revenue after its bake). TACOS = ad spend ÷ gross sales inc. VAT (£13,108).
      statement: {
        fixedLabel: 'November 2026 (1–30) · financial basis (MerchantSpring)',
        summary: [ {val:'£10,601',lbl:'Net Revenue',color:'brand'}, {val:'£8,920',lbl:'Total Costs',color:'red'}, {val:'£1,681',lbl:'Net Profit',color:'amber'} ],
        margin: { pct:'15.9%', pctColor:'amber', note:'November 2026 (30-day) · financial basis (MerchantSpring) · UK channel', rows:[
          {lbl:'Net Revenue', val:'£10,601'},
          {lbl:'Advertising', val:'-£2,310', color:'red'},
          {lbl:'Selling & Shipping Fees', val:'-£3,059', color:'red'},
          {lbl:'COGS', val:'-£3,543', color:'red'},
          {lbl:'Net Profit', val:'£1,681', color:'amber', strong:true}
        ] },
        mkt: [
          {name:'United Kingdom',flag:'gb',revenue:'£10,601',adspend:'£2,310',net:'£1,681',netColor:'amber',margin:'15.9%',marginCls:'ba'}
        ],
        groups:[
          { header:'Income', rows:[
            {lbl:'Product sales', amount:'£11,010', pct:'103.9%', unit:'£21.38'},
            {lbl:'Refunds', amount:'-£237', pct:'-2.2%', unit:'-£0.46'},
            {lbl:'Reimbursements', amount:'£39', pct:'0.4%', unit:'£0.08'},
            {lbl:'Promotions', amount:'-£404', pct:'-3.8%', unit:'-£0.78'},
            {lbl:'Other income', amount:'£194', pct:'1.8%', unit:'£0.38'},
            {lbl:'Net revenue', amount:'£10,601', pct:'100.0%', unit:'£20.59', total:true}
          ] },
          { header:'Expenses', rows:[
            {lbl:'Advertising', amount:'£2,310', pct:'21.8%', unit:'£4.48'},
            {lbl:'Selling fees', amount:'£1,888', pct:'17.8%', unit:'£3.67'},
            {lbl:'Shipping & fulfilment fees', amount:'£1,171', pct:'11.0%', unit:'£2.27'},
            {lbl:'Cost of goods', amount:'£3,543', pct:'33.4%', unit:'£6.88'},
            {lbl:'Refunds & returns overheads', amount:'£8', pct:'0.1%', unit:'£0.02'},
            {lbl:'Other', amount:'£0', pct:'0.0%', unit:'£0.00'},
            {lbl:'Total expenses', amount:'£8,920', pct:'84.1%', unit:'£17.32', total:true}
          ] },
          { header:'Profit', rows:[
            {lbl:'PROFIT', amount:'£1,681', pct:'15.9%', unit:'£3.26', total:true, profit:true},
            {lbl:'Profit %', amount:'15.9%', accent:'amber'}
          ] },
          { header:'Metrics', rows:[
            {lbl:'TACOS %', amount:'17.6%'},
            {lbl:'Ad spend', amount:'£2,310'}
          ] }
        ]
      }
    },
    advertising: {
      // Real November 2026 UK ad totals (MerchantSpring generated 'campaigns' report, UK channel, GBP) — £2,335.06 spend /
      // £4,989.85 ad sales (getAdvertisingByChannels £2,334.54 / £4,989.85). Fallback only: the warehouse block supplies the
      // per-period Ad Metrics tiles. New-to-Brand not pulled this run → '—'.
      metrics: [
      {lbl:'Total Spend',  val:'£2,335', id:'a-spend'},
      {lbl:'Ad Sales',     val:'£4,990', color:'brand'},
      {lbl:'ACOS',         val:'46.8%', color:'amber'},
      {lbl:'Avg. CPC',     val:'£0.60'},
      {lbl:'Impressions',  val:'741K'},
      {lbl:'New-to-Brand', val:'—', color:'green'}
    ],
      // Ad budget = £3,000/mo (NKV tracker · Marketing Activity sheet) vs real actual spend (MerchantSpring, UK Nov 2026 = £2,335.06).
      // The tracker was read in full on 1 Dec 2026: its Amazon Marketing Metrics block holds actuals only (to Oct 2026) — no budget or
      // forecast row exists, so the £3,000 budget and flat £3,500/mo forward forecast remain carried from earlier bakes [TO CONFIRM].
      budgets: {
        subLabel: 'November 2026 · budget vs actual',
        headers: ['Monthly Budget','November Actual','Variance','Utilisation'],
        rows: [
          {name:'United Kingdom', flag:'gb', cells:['£3,000','£2,335','▼ £665 under','78%']},
          {name:'Total', total:true,         cells:['£3,000','£2,335','▼ £665 under','78%']}
        ]
      },
      forecast: [
        {month:'Dec', budget:'£3,500', pct:100, tacos:'<20%', tacosColor:'amber', roas:'—', opacity:0.7},
        {month:'Jan', budget:'£3,500', pct:100, tacos:'<20%', tacosColor:'amber', roas:'—', opacity:0.6}
      ],
      // Real per-campaign actuals (MerchantSpring generated campaigns report, UK + US channels, Dec 2025–Nov 2026, top 13 by spend;
      // status as of the latest report). Fallback list only — campaignsByPeriod below (6m/12m, baked) and the warehouse block
      // (mtd/may/3m, inside the Ads API history) supply the per-period tables.
      campaigns: [
        {name:"UK · Lids by Design - SP - Manual - XCTD",type:'Sponsored Products',spend:'£8,624',sales:'£22,603',acos:'38.2%',acosCls:'ba',roas:'2.62×',cpc:'£1.00',status:'Active',statusCls:'bg'},
        {name:"UK · Whitening Kits - SP - Manual - XCTD",type:'Sponsored Products',spend:'£5,526',sales:'£9,609',acos:'57.5%',acosCls:'ba',roas:'1.74×',cpc:'£0.90',status:'Active',statusCls:'bg'},
        {name:"UK · Contours Rx Brand Banner",type:'Sponsored Brands',spend:'£2,703',sales:'£9,918',acos:'27.3%',acosCls:'bg',roas:'3.67×',cpc:'£0.54',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - PAT - XCTD",type:'Sponsored Products',spend:'£2,210',sales:'£5,695',acos:'38.8%',acosCls:'ba',roas:'2.58×',cpc:'£0.81',status:'Active',statusCls:'bg'},
        {name:"UK · Eye-Liners - TDS - SP - Manual - b6trau91",type:'Sponsored Products',spend:'£1,380',sales:'£2,977',acos:'46.4%',acosCls:'ba',roas:'2.16×',cpc:'£1.09',status:'Paused',statusCls:'ba'},
        {name:"UK · Lids by Design - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£1,323',sales:'£15,213',acos:'8.7%',acosCls:'bg',roas:'11.50×',cpc:'£0.72',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup",type:'Sponsored Products',spend:'£1,044',sales:'£859',acos:'121.5%',acosCls:'br',roas:'0.82×',cpc:'£0.82',status:'Paused',statusCls:'ba'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup",type:'Sponsored Products',spend:'£1,033',sales:'£1,101',acos:'93.8%',acosCls:'br',roas:'1.07×',cpc:'£0.75',status:'Paused',statusCls:'ba'},
        {name:"UK · HYDRTE Travel Bottles - SP - Auto - XCTD",type:'Sponsored Products',spend:'£969',sales:'£1,271',acos:'76.2%',acosCls:'br',roas:'1.31×',cpc:'£0.31',status:'Active',statusCls:'bg'},
        {name:"UK · Newnique Brand Defense - SP - Default Manual - XCTD",type:'Sponsored Products',spend:'£856',sales:'£1,778',acos:'48.1%',acosCls:'ba',roas:'2.08×',cpc:'£0.94',status:'Active',statusCls:'bg'},
        {name:"UK · Research - Universal Campaign - SP - Auto - XCTD",type:'Sponsored Products',spend:'£708',sales:'£806',acos:'87.7%',acosCls:'br',roas:'1.14×',cpc:'£0.67',status:'Active',statusCls:'bg'},
        {name:"UK · Lilibeth Brow Shapers - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£511',sales:'£1,874',acos:'27.3%',acosCls:'bg',roas:'3.67×',cpc:'£0.83',status:'Active',statusCls:'bg'},
        {name:"UK · HYDRTE Travel Bottles - SP - Manual - XCTD",type:'Sponsored Products',spend:'£483',sales:'£764',acos:'63.2%',acosCls:'br',roas:'1.58×',cpc:'£0.35',status:'Active',statusCls:'bg'}
      
      ],
      // 6m (Year to Date, Jan–Nov 2026) and 12m (Dec 2025–Nov 2026) start before the Ads API history (26 Jul 2026), so the
      // warehouse doesn't build them — baked here from generated campaigns reports (UK + US, $→£ at 0.78). All top-13 rows are UK.
      campaignsByPeriod: {
      '6m': [
        {name:"UK · Lids by Design - SP - Manual - XCTD",type:'Sponsored Products',spend:'£7,939',sales:'£20,884',acos:'38.0%',acosCls:'ba',roas:'2.63×',cpc:'£1.00',status:'Active',statusCls:'bg'},
        {name:"UK · Whitening Kits - SP - Manual - XCTD",type:'Sponsored Products',spend:'£5,516',sales:'£9,609',acos:'57.4%',acosCls:'ba',roas:'1.74×',cpc:'£0.90',status:'Active',statusCls:'bg'},
        {name:"UK · Contours Rx Brand Banner",type:'Sponsored Brands',spend:'£2,496',sales:'£8,993',acos:'27.8%',acosCls:'bg',roas:'3.60×',cpc:'£0.53',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - PAT - XCTD",type:'Sponsored Products',spend:'£2,074',sales:'£5,389',acos:'38.5%',acosCls:'ba',roas:'2.60×',cpc:'£0.81',status:'Active',statusCls:'bg'},
        {name:"UK · Eye-Liners - TDS - SP - Manual - b6trau91",type:'Sponsored Products',spend:'£1,247',sales:'£2,580',acos:'48.3%',acosCls:'ba',roas:'2.07×',cpc:'£1.12',status:'Paused',statusCls:'ba'},
        {name:"UK · Lids by Design - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£1,169',sales:'£13,247',acos:'8.8%',acosCls:'bg',roas:'11.33×',cpc:'£0.72',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup",type:'Sponsored Products',spend:'£1,026',sales:'£859',acos:'119.4%',acosCls:'br',roas:'0.84×',cpc:'£0.83',status:'Paused',statusCls:'ba'},
        {name:"UK · HYDRTE Travel Bottles - SP - Auto - XCTD",type:'Sponsored Products',spend:'£969',sales:'£1,271',acos:'76.2%',acosCls:'br',roas:'1.31×',cpc:'£0.31',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup",type:'Sponsored Products',spend:'£964',sales:'£983',acos:'98.1%',acosCls:'br',roas:'1.02×',cpc:'£0.73',status:'Paused',statusCls:'ba'},
        {name:"UK · Newnique Brand Defense - SP - Default Manual - XCTD",type:'Sponsored Products',spend:'£668',sales:'£1,491',acos:'44.8%',acosCls:'ba',roas:'2.23×',cpc:'£0.83',status:'Active',statusCls:'bg'},
        {name:"UK · Research - Universal Campaign - SP - Auto - XCTD",type:'Sponsored Products',spend:'£570',sales:'£562',acos:'101.5%',acosCls:'br',roas:'0.98×',cpc:'£0.66',status:'Active',statusCls:'bg'},
        {name:"UK · Lilibeth Brow Shapers - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£511',sales:'£1,874',acos:'27.3%',acosCls:'bg',roas:'3.67×',cpc:'£0.83',status:'Active',statusCls:'bg'},
        {name:"UK · HYDRTE Travel Bottles - SP - Manual - XCTD",type:'Sponsored Products',spend:'£483',sales:'£764',acos:'63.2%',acosCls:'br',roas:'1.58×',cpc:'£0.35',status:'Active',statusCls:'bg'}
      ],
'12m': [
        {name:"UK · Lids by Design - SP - Manual - XCTD",type:'Sponsored Products',spend:'£8,624',sales:'£22,603',acos:'38.2%',acosCls:'ba',roas:'2.62×',cpc:'£1.00',status:'Active',statusCls:'bg'},
        {name:"UK · Whitening Kits - SP - Manual - XCTD",type:'Sponsored Products',spend:'£5,526',sales:'£9,609',acos:'57.5%',acosCls:'ba',roas:'1.74×',cpc:'£0.90',status:'Active',statusCls:'bg'},
        {name:"UK · Contours Rx Brand Banner",type:'Sponsored Brands',spend:'£2,703',sales:'£9,918',acos:'27.3%',acosCls:'bg',roas:'3.67×',cpc:'£0.54',status:'Active',statusCls:'bg'},
        {name:"UK · Lids by Design - SP - PAT - XCTD",type:'Sponsored Products',spend:'£2,210',sales:'£5,695',acos:'38.8%',acosCls:'ba',roas:'2.58×',cpc:'£0.81',status:'Active',statusCls:'bg'},
        {name:"UK · Eye-Liners - TDS - SP - Manual - b6trau91",type:'Sponsored Products',spend:'£1,380',sales:'£2,977',acos:'46.4%',acosCls:'ba',roas:'2.16×',cpc:'£1.09',status:'Paused',statusCls:'ba'},
        {name:"UK · Lids by Design - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£1,323',sales:'£15,213',acos:'8.7%',acosCls:'bg',roas:'11.50×',cpc:'£0.72',status:'Active',statusCls:'bg'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup",type:'Sponsored Products',spend:'£1,044',sales:'£859',acos:'121.5%',acosCls:'br',roas:'0.82×',cpc:'£0.82',status:'Paused',statusCls:'ba'},
        {name:"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup",type:'Sponsored Products',spend:'£1,033',sales:'£1,101',acos:'93.8%',acosCls:'br',roas:'1.07×',cpc:'£0.75',status:'Paused',statusCls:'ba'},
        {name:"UK · HYDRTE Travel Bottles - SP - Auto - XCTD",type:'Sponsored Products',spend:'£969',sales:'£1,271',acos:'76.2%',acosCls:'br',roas:'1.31×',cpc:'£0.31',status:'Active',statusCls:'bg'},
        {name:"UK · Newnique Brand Defense - SP - Default Manual - XCTD",type:'Sponsored Products',spend:'£856',sales:'£1,778',acos:'48.1%',acosCls:'ba',roas:'2.08×',cpc:'£0.94',status:'Active',statusCls:'bg'},
        {name:"UK · Research - Universal Campaign - SP - Auto - XCTD",type:'Sponsored Products',spend:'£708',sales:'£806',acos:'87.7%',acosCls:'br',roas:'1.14×',cpc:'£0.67',status:'Active',statusCls:'bg'},
        {name:"UK · Lilibeth Brow Shapers - SP - Branded Manual - XCTD",type:'Sponsored Products',spend:'£511',sales:'£1,874',acos:'27.3%',acosCls:'bg',roas:'3.67×',cpc:'£0.83',status:'Active',statusCls:'bg'},
        {name:"UK · HYDRTE Travel Bottles - SP - Manual - XCTD",type:'Sponsored Products',spend:'£483',sales:'£764',acos:'63.2%',acosCls:'br',roas:'1.58×',cpc:'£0.35',status:'Active',statusCls:'bg'}
      ]
      },
      // Campaign-type pie for the same two windows (UK + US campaigns reports; SP #404935 / SB #9caf78 / SD #e8a87c).
      campaignMixByPeriod: {
      '6m': { all:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.8,sales:'£66.6k',acos:'42.2%'},{name:'Sponsored Brands',color:'#9caf78',pct:11.9,sales:'£9.0k',acos:'28.7%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, uk:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.8,sales:'£66.4k',acos:'41.6%'},{name:'Sponsored Brands',color:'#9caf78',pct:11.9,sales:'£9.0k',acos:'28.7%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, usa:{slices:[{name:'Sponsored Products',color:'#404935',pct:100.0,sales:'£0.2k',acos:'225.1%'}]} },
'12m': { all:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.7,sales:'£72.3k',acos:'41.5%'},{name:'Sponsored Brands',color:'#9caf78',pct:12.1,sales:'£10.0k',acos:'28.1%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, uk:{slices:[{name:'Sponsored Products',color:'#404935',pct:87.6,sales:'£72.0k',acos:'41.0%'},{name:'Sponsored Brands',color:'#9caf78',pct:12.1,sales:'£10.0k',acos:'28.1%'},{name:'Sponsored Display',color:'#e8a87c',pct:0.3,sales:'£0.2k',acos:'154.3%'}]}, usa:{slices:[{name:'Sponsored Products',color:'#404935',pct:100.0,sales:'£0.2k',acos:'225.1%'}]} }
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

/* Products page — period + MARKET aware (MerchantSpring, pulled 1 Dec 2026). The KPI row and the Sales-by-Brand
   groups follow the date selector (and the market chip). Windows: may = Nov 2026, 3m = Sep–Nov, 6m = YEAR TO DATE
   (Jan–Nov 2026, matching the dropdown), 12m = Dec 2025–Nov 2026. UK = channel actuals (getSalesByPeriod monthly
   buckets, GMT, includeTax:true; orders from getSalesByChannels); brand splits / Top Brand Rev from generated
   salesByProduct reports (includeNoInventory:true) — brand sums equal the channel totals exactly in every window.
   Ireland €-converted at 0.855; USA $-converted at 0.78. The Performance-by-Market table (tableByPeriod) is owned by the
   warehouse block at the end of the file. */
(function () {
  var P = window.DASHBOARD_DATA.sections.products;
  var LBL = { may: 'Nov', '3m': '3-mo', '6m': 'YTD', '12m': '12-mo' };
  var UK = {
    may: { rev:'£13,773', units:515, orders:471, aov:'£29.24', cvr:'6.4%', asp:'£26.74', topRev:'£9,459', topPct:'69%', sold:40 },
    '3m': { rev:'£37,375', units:1429, orders:1335, aov:'£28.00', cvr:'7.2%', asp:'£26.15', topRev:'£26,358', topPct:'71%', sold:48 },
    '6m': { rev:'£157,933', units:6000, orders:5621, aov:'£28.10', cvr:'8.1%', asp:'£26.32', topRev:'£111,983', topPct:'71%', sold:76 },
    '12m': { rev:'£172,652', units:6560, orders:6139, aov:'£28.12', cvr:'8.2%', asp:'£26.32', topRev:'£120,528', topPct:'70%', sold:77 }
  };
  var IRL = {
    may: { rev:'£216', units:6, orders:6, aov:'£35.98', cvr:'2.8%' },
    '3m': { rev:'£535', units:15, orders:14, aov:'£38.20', cvr:'2.9%' },
    '6m': { rev:'£3,007', units:92, orders:87, aov:'£34.56', cvr:'3.2%' },
    '12m': { rev:'£3,339', units:103, orders:98, aov:'£34.07', cvr:'3.3%' }
  };
  var GROUPS = {
    // [name, sales, units, %share, adSpend, TACOS, tacosCls, CVR, cvrCls] — all four periods re-baked
    // 1 Dec 2026 from generated salesByProduct reports (GMT, includeTax:true, includeNoInventory:true — without it delisted/OOS
    // SKUs drop out and YTD reads £22k short), grouped by brand; brand totals equal the channel totals in every window
    // (Nov £13,772.69 exact). CVR = ordered units ÷ sessions from generated trafficAndConversion (view:'skus') reports summed
    // by brand ('—' under 50 sessions). Product-level ad spend excludes unallocated campaign spend (Nov £2,121 vs channel
    // £2,335), so TACOS is a floor. Girlactik: no Nov sales → row kept at £0 with '—'. While and Wonder shown only where it sold.
    // Hydrte Nov CVR 1.4% on 3,384 sessions — flagged for a listing/ads check.
    // bg <20% · ba 20–40% · br >40% (TACOS); CVR bg ≥8% · ba 3–8% · br <3%.
    may:  [['Contours Rx — Eyelid Strips','£9,459',278,'69%','£649','6.9%','bg','11.4%','bg'],['White Luxe — Teeth Whitening','£1,368',40,'10%','£540','39.5%','ba','5.8%','ba'],['Newnique — Hair Growth','£1,240',75,'9%','£466','37.6%','ba','7.1%','ba'],['Hydrte — Travel Bottles','£1,036',51,'8%','£379','36.6%','ba','1.4%','br'],['Lilibeth — Brow & Dermaplaning','£670',71,'5%','£86','12.8%','bg','19.4%','bg'],['Girlactik — Eyeliner','£0',0,'0%','£0','—','bb','—','bb']],
    '3m':  [['Contours Rx — Eyelid Strips','£26,358',791,'71%','£1,950','7.4%','bg','11.0%','bg'],['White Luxe — Teeth Whitening','£3,393',112,'9%','£1,671','49.2%','br','5.1%','ba'],['Newnique — Hair Growth','£3,360',194,'9%','£1,793','53.4%','br','5.1%','ba'],['Lilibeth — Brow & Dermaplaning','£2,211',234,'6%','£329','14.9%','bg','16.5%','bg'],['Hydrte — Travel Bottles','£1,931',91,'5%','£927','48.0%','br','1.6%','br'],['Girlactik — Eyeliner','£122',7,'0%','£0','0.0%','bg','—','bb']],
    '6m':  [['Contours Rx — Eyelid Strips','£111,983',3324,'71%','£11,426','10.2%','bg','9.3%','bg'],['White Luxe — Teeth Whitening','£16,733',536,'11%','£6,619','39.6%','ba','5.2%','ba'],['Newnique — Hair Growth','£10,135',539,'6%','£4,946','48.8%','br','5.1%','ba'],['Lilibeth — Brow & Dermaplaning','£10,024',1072,'6%','£1,726','17.2%','bg','17.6%','bg'],['Girlactik — Eyeliner','£5,522',364,'3%','£1,747','31.6%','ba','10.8%','bg'],['Hydrte — Travel Bottles','£3,458',161,'2%','£1,512','43.7%','br','2.1%','br'],['While and Wonder — Tummy Time Play Mat','£78',4,'0%','£0','0.0%','bg','3.2%','ba']],
    '12m':  [['Contours Rx — Eyelid Strips','£120,528',3581,'70%','£12,442','10.3%','bg','9.3%','bg'],['White Luxe — Teeth Whitening','£18,716',585,'11%','£6,655','35.6%','ba','5.3%','ba'],['Newnique — Hair Growth','£11,860',592,'7%','£5,397','45.5%','br','5.2%','ba'],['Lilibeth — Brow & Dermaplaning','£11,250',1194,'7%','£1,904','16.9%','bg','17.6%','bg'],['Girlactik — Eyeliner','£6,415',425,'4%','£1,927','30.0%','ba','10.5%','bg'],['Hydrte — Travel Bottles','£3,458',161,'2%','£1,512','43.7%','br','2.1%','br'],['While and Wonder — Tummy Time Play Mat','£426',22,'0%','£0','0.0%','bg','6.1%','ba']]
  };
  function num(x) { return x.toLocaleString('en-GB'); }
  function gbp(s) { return Number(String(s).replace(/[^0-9.]/g, '')); }
  var USA = {
    may: { rev:'£92', units:12, orders:11, aov:'£8.33', adSpend:'£170', tacos:'185.5%' },
    '3m': { rev:'£388', units:45, orders:42, aov:'£9.23', adSpend:'£373', tacos:'96.1%' },
    '6m': { rev:'£2,196', units:184, orders:180, aov:'£12.20', adSpend:'£479', tacos:'21.8%' },
    '12m': { rev:'£2,196', units:184, orders:180, aov:'£12.20', adSpend:'£479', tacos:'21.8%' }
  };
  // 'All Markets' = UK + Ireland + USA combined (USA placed its first real orders in June 2026).
  // Ireland is ~100% Contours Rx, so it rolls into Top Brand; USA is 100% Newnique, so it doesn't.
  function allCards(u, r, a, lbl) {
    var rev = gbp(u.rev) + gbp(r.rev) + gbp(a.rev), units = u.units + r.units + a.units, orders = u.orders + r.orders + a.orders;
    var topRev = gbp(u.topRev) + gbp(r.rev);
    return [
      { bar:'#404935',      lbl:'Active SKUs',    val:'63',                                dCls:'df', d:'UK + IRL + USA',    s:u.sold + ' sold (' + lbl + ')' },
      { bar:'var(--green)', lbl:'Top Brand Rev.', val:'£' + num(Math.round(topRev)),       dCls:'du', d:'Contours Rx',       s:Math.round(topRev / rev * 100) + '% of ' + lbl + ' sales' },
      { bar:'var(--blue)',  lbl:'Orders',         val:num(orders),                         dCls:'df', d:lbl + ' · All Markets', s:'AOV £' + (rev / orders).toFixed(2) },
      { bar:'var(--amber)', lbl:'ASP',            val:'£' + (rev / units).toFixed(2),      dCls:'df', d:lbl + ' avg',        s:'per unit' }
    ];
  }
  function ukCards(u, lbl) { return [
    { bar:'#404935',      lbl:'Active SKUs',    val:'63',          dCls:'df', d:'UK listings',  s:u.sold + ' sold (' + lbl + ')' },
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
  // Nov $217.90 spend vs $117.47 sales (TACOS 185%) — ads not paying back, flagged.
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
   'may' (November 2026), '3m' (Sep–Nov), '6m' (Year to Date · Jan–Nov) and '12m' (Dec 2025–Nov 2026) re-baked 1 Dec 2026,
   native GBP, Contours Rx order-side = TOTAL REVENUE INCLUDING VAT (includeTax:true; Nov £1,382.47 reconciles to the
   penny between the monthly bucket and the per-product pull, and all four windows' product sums equal the
   monthly-bucket sums). VAT only started appearing in the data mid-year; earlier months carry none.
   Pairs two sources, mirroring the Amazon side:
   • ORDER-SIDE (revenue, orders, AOV, units, product mix, stock-on-hand) → MerchantSpring's Shopify
     channels — Contours Rx ch 33616599, Newnique ch 110450469.
   • SESSION-SIDE (sessions, CVR, the cart→checkout→purchase funnel, traffic-by-channel) → GA4 via the
     Reporting Ninja connector (properties/394327082 Contours Rx, properties/506386258 Newnique).
   Revenue rose 3.1% MoM in November (£1,341→£1,382). GA4 sessions halved (1,251→618): paid Cross-network traffic fell
   from 646 sessions in Oct to 15 in Nov (paid campaign paused/ended? [TO CONFIRM]), organic/direct held.
   November GA4 'Reached Checkout' (47) exceeds 'Added to Cart' (34) — a tracking gap (e.g. express checkout skips
   add_to_cart), so the Nov checkout step is shown as unavailable rather than baked.
   Per-product 'orders' show '—' (the product report has units, not orders). GA4 purchases (25 Nov) run below the
   Orders KPI (43) — orders include repeat/manual/no-session orders; both valid, kept separate.
   "Returning Cust." stays unavailable (GA4 records only ~58% of Shopify orders; purchaser split not trustworthy).
   Newnique: MerchantSpring now shows partial order history (May–Oct 2026) but £0 / no orders in November — its
   ORDER-SIDE cards stay "pending Executive integration" until the feed is confirmed complete [TO CONFIRM]; its GA4
   session-side IS live (103 sessions Nov). 'all' equals Contours Rx (see the derivation at the bottom).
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
      // 6-month revenue trend (Jun 2026 → Nov 2026), MerchantSpring Shopify channel 33616599, TOTAL REVENUE
      // INCLUDING VAT (includeTax:true). Monthly buckets (GMT); Nov £1,382.47 ties to the penny with the per-product breakdown.
      chart: {
        max: 4000, yTicks: ['£4k', '£3k', '£2k', '£1k', '£0'],
        xLabels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'], xHighlight: '#404935',
        series: [ { values: [2783,2387,3919,1499,1341,1382], color: '#404935', area: true, main: true } ],
        legend: [ { name: 'Revenue (inc. VAT)', color: '#404935' } ]
      },
      // Current on-hand snapshot from MerchantSpring (Shopify channel, 1 Dec 2026). Cover = vs Nov run-rate (46 Lids units).
      // Lids 2,809 → 2,765 vs 1 Nov (46 sold; −2 net adjustment [TO CONFIRM]).
      stock: [
        { name: 'Lids by Design Eyelid Lift Strips', note: '7 size variants · all in stock', level: 'g', units: '2,765 units', cover: 'ample cover' },
        { name: 'Botanical Lash & Brow Serum',       note: 'SKU CR BLBS · Healthy',            level: 'g', units: '162 units',   cover: 'ample cover' },
        { name: 'Exfoliating B5 Prep Pads 30pk',     note: 'SKU CR B5PREP · Healthy',          level: 'g', units: '91 units',    cover: 'ample cover' },
        { name: 'Dermal Blade (3 pack)',             note: 'SKU CR DERMA · no sale since Nov 2025', level: 'g', units: '11 units',  cover: 'ample cover' }
      ],
      // Traffic by GA4 default channel group (November 2026) via Reporting Ninja. Sum shown = 548 of 618 sessions
      // (smaller channels omitted). Paid Cross-network fell to 15 sessions (646 in Oct).
      traffic: [
        { lbl: 'Organic Search', pct: 43, val: '267', color: 'brand' },
        { lbl: 'Direct',         pct: 39, val: '244', color: 'blue' },
        { lbl: 'AI Assistant',   pct: 6,  val: '37',  color: 'amber' }
      ],
      byPeriod: {
        may: {
          kpis1: [
            { bar: '#404935',      lbl: 'Revenue (inc. VAT)', val: '£1,382',  dCls: 'du', d: '▲ 3.1% MoM',  s: 'vs £1,341 Oct (inc. VAT)' },
            { bar: 'var(--blue)',  lbl: 'Orders',    val: '43',     dCls: 'dd', d: '▼ 2.3% MoM',  s: '44 orders Oct' },
            { bar: 'var(--green)', lbl: 'AOV',       val: '£32.15',  dCls: 'du', d: '▲ £1.68 MoM',  s: '£30.47 Oct' },
            { bar: 'var(--amber)', lbl: 'ASP',       val: '£29.41',  dCls: 'df', d: 'revenue ÷ units',  s: '47 units sold' }
          ],
          kpis2: [
            { bar: '#404935',      lbl: 'Conversion Rate', val: '4.05%',  dCls: 'df', d: 'GA4 · sessions', s: '25 of 618 sessions' },
            { bar: 'var(--blue)',  lbl: 'Sessions',        val: '618',  dCls: 'dd', d: '▼ 50.6% MoM', s: 'GA4 · vs 1,251 Oct' },
            { bar: 'var(--green)', lbl: 'Units Sold',      val: '47',    dCls: 'df', d: 'Lids 46 · Other 1', s: '2 active SKUs' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '618', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '34',   pct: '5.5%', w: 5.5, sub: 'GA4 · 5.5% of sessions' },
            { lbl: 'Reached Checkout', val: '—',   pct: '—', w: 0, sub: 'GA4 checkouts (47) exceed carts — tracking gap, not shown' },
            { lbl: 'Purchased',        val: '25',   pct: '4.0%', w: 4.0, sub: '4.05% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£1,362', units: '46', asp: '£29.60', orders: '—', share: '98.5%', shareCls: 'bg' },
            { name: 'Exfoliating B5 Prep Pads 30pk', net: '£21', units: '1', asp: '£20.67', orders: '—', share: '1.5%', shareCls: 'bb' },
            { name: 'Botanical Lash & Brow Serum', net: '£0', units: '0', asp: '—', orders: '—', share: '—', shareCls: 'br' },
            { name: 'Dermal Blade (3 pack)', net: '£0', units: '0', asp: '—', orders: '—', share: '—', shareCls: 'br' }
          ]
        },
        '3m': {
          kpis1: [
            { bar: '#404935',      lbl: 'Revenue (inc. VAT)', val: '£4,222',  dCls: 'df', d: '3-mo actuals',  s: 'Sep–Nov 2026' },
            { bar: 'var(--blue)',  lbl: 'Orders',    val: '135',     dCls: 'df', d: '3-mo actuals',  s: 'AOV £31.27' },
            { bar: 'var(--green)', lbl: 'AOV',       val: '£31.27',  dCls: 'df', d: '3-mo blended',  s: '' },
            { bar: 'var(--amber)', lbl: 'ASP',       val: '£28.92',  dCls: 'df', d: 'revenue ÷ units',  s: '146 units sold' }
          ],
          kpis2: [
            { bar: '#404935',      lbl: 'Conversion Rate', val: '2.82%',  dCls: 'df', d: 'GA4 · sessions', s: '85 of 3,017 sessions' },
            { bar: 'var(--blue)',  lbl: 'Sessions',        val: '3,017',  dCls: 'df', d: 'GA4 · Sep–Nov 2026', s: 'GA4 actuals' },
            { bar: 'var(--green)', lbl: 'Units Sold',      val: '146',    dCls: 'df', d: 'Lids 144 · Other 2', s: 'Sep–Nov 2026' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '3,017', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '127',   pct: '4.2%', w: 4.2, sub: 'GA4 · 4.2% of sessions' },
            { lbl: 'Reached Checkout', val: '121',   pct: '4.0%', w: 4.0, sub: '95% of carts retained' },
            { lbl: 'Purchased',        val: '85',   pct: '2.8%', w: 2.8, sub: '70% of checkouts · 2.82% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£4,178', units: '144', asp: '£29.02', orders: '—', share: '99.0%', shareCls: 'bg' },
            { name: 'Other SKUs (B5 · Serum · Dermal · Tweezers)', net: '£44', units: '2', asp: '£21.82', orders: '—', share: '1.0%', shareCls: 'bb' }
          ]
        },
        '6m': {
          kpis1: [
            { bar: '#404935',      lbl: 'Revenue (inc. VAT)', val: '£26,625',  dCls: 'df', d: 'YTD actuals',  s: 'Jan–Nov 2026' },
            { bar: 'var(--blue)',  lbl: 'Orders',    val: '921',     dCls: 'df', d: 'YTD actuals',  s: 'AOV £28.91' },
            { bar: 'var(--green)', lbl: 'AOV',       val: '£28.91',  dCls: 'df', d: 'YTD blended',  s: '' },
            { bar: 'var(--amber)', lbl: 'ASP',       val: '£26.89',  dCls: 'df', d: 'revenue ÷ units',  s: '990 units sold' }
          ],
          kpis2: [
            { bar: '#404935',      lbl: 'Conversion Rate', val: '2.60%',  dCls: 'df', d: 'GA4 · sessions', s: '572 of 22,002 sessions' },
            { bar: 'var(--blue)',  lbl: 'Sessions',        val: '22,002',  dCls: 'df', d: 'GA4 · Jan–Nov 2026', s: 'GA4 actuals' },
            { bar: 'var(--green)', lbl: 'Units Sold',      val: '990',    dCls: 'df', d: 'Lids 968 · Other 22', s: 'Jan–Nov 2026' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '22,002', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '966',   pct: '4.4%', w: 4.4, sub: 'GA4 · 4.4% of sessions' },
            { lbl: 'Reached Checkout', val: '612',   pct: '2.8%', w: 2.8, sub: '63% of carts retained' },
            { lbl: 'Purchased',        val: '572',   pct: '2.6%', w: 2.6, sub: '93% of checkouts · 2.60% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£26,170', units: '968', asp: '£27.04', orders: '—', share: '98.3%', shareCls: 'bg' },
            { name: 'Other SKUs (B5 · Serum · Dermal · Tweezers)', net: '£455', units: '22', asp: '£20.66', orders: '—', share: '1.7%', shareCls: 'bb' }
          ]
        },
        '12m': {
          kpis1: [
            { bar: '#404935',      lbl: 'Revenue (inc. VAT)', val: '£28,488',  dCls: 'df', d: '12-mo actuals',  s: 'Dec 25–Nov 26' },
            { bar: 'var(--blue)',  lbl: 'Orders',    val: '987',     dCls: 'df', d: '12-mo actuals',  s: 'AOV £28.86' },
            { bar: 'var(--green)', lbl: 'AOV',       val: '£28.86',  dCls: 'df', d: '12-mo blended',  s: '' },
            { bar: 'var(--amber)', lbl: 'ASP',       val: '£26.93',  dCls: 'df', d: 'revenue ÷ units',  s: '1,058 units sold' }
          ],
          kpis2: [
            { bar: '#404935',      lbl: 'Conversion Rate', val: '2.49%',  dCls: 'df', d: 'GA4 · sessions', s: '611 of 24,511 sessions' },
            { bar: 'var(--blue)',  lbl: 'Sessions',        val: '24,511',  dCls: 'df', d: 'GA4 · Dec 25–Nov 26', s: 'GA4 actuals' },
            { bar: 'var(--green)', lbl: 'Units Sold',      val: '1,058',    dCls: 'df', d: 'Lids 1035 · Other 23', s: 'Dec 25–Nov 26' },
            { bar: 'var(--amber)', lbl: 'Returning Cust.', val: '—',      dCls: 'df', d: 'Data unavailable', s: 'GA4 purchaser split not reliable' }
          ],
          funnel: [
            { lbl: 'Sessions',         val: '24,511', pct: '100%', w: 100 },
            { lbl: 'Added to Cart',    val: '1,043',   pct: '4.3%', w: 4.3, sub: 'GA4 · 4.3% of sessions' },
            { lbl: 'Reached Checkout', val: '667',   pct: '2.7%', w: 2.7, sub: '64% of carts retained' },
            { lbl: 'Purchased',        val: '611',   pct: '2.5%', w: 2.5, sub: '92% of checkouts · 2.49% CVR' }
          ],
          products: [
            { name: 'Lids by Design Eyelid Lift Strips', net: '£28,013', units: '1035', asp: '£27.07', orders: '—', share: '98.3%', shareCls: 'bg' },
            { name: 'Other SKUs (B5 · Serum · Dermal · Tweezers)', net: '£475', units: '23', asp: '£20.63', orders: '—', share: '1.7%', shareCls: 'bb' }
          ]
        }
      }
    },
    newnique: {
      label: 'Newnique', store: 'newniquecare.com',
      chart: null, stock: [],
      // Traffic by GA4 default channel group (November 2026) via Reporting Ninja. Sum = 97 of 103 sessions.
      traffic: [
        { lbl: 'Direct',         pct: 46, val: '47', color: 'brand' },
        { lbl: 'Organic Search', pct: 33, val: '34', color: 'blue' },
        { lbl: 'Unassigned',     pct: 10, val: '10', color: 'amber' },
        { lbl: 'Organic Social', pct: 6,  val: '6',  color: 'green' }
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
          // Nov: GA4 begin_checkout (5) > add_to_cart (4) — tiny sample, shown as reported; 0 purchases in Nov.
          may:  period(103,  4,   5,  0, '0.00%', 'Nov'),
          '3m': period(331,  59,  15, 1, '0.30%', 'Sep–Nov'),
          '6m': period(1890, 241, 49, 8, '0.42%', 'Jan–Nov'),
          '12m':period(2022, 277, 59, 9, '0.45%', 'Dec 25–Nov 26')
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

/* PREV-MONTH-START — month-on-month comparison rows for the Products tables (October 2026); see tools/bake-prev-month.js */
(function () { var P = window.DASHBOARD_DATA && window.DASHBOARD_DATA.sections && window.DASHBOARD_DATA.sections.products;
  if (P) P.prevMonth = {"table":[{"name":"United Kingdom","flag":"gb","revenue":"£11,287","units":"466","orders":"449","cvr":"8.0%","cvrCls":"ba","aov":"£25.14","asp":"£24.22"},{"name":"Ireland","flag":"ie","revenue":"£105","units":"3","orders":"3","cvr":"1.9%","cvrCls":"br","aov":"£35.04","asp":"£35.04"},{"name":"United States","flag":"us","revenue":"£99","units":"11","orders":"10","cvr":"5.7%","cvrCls":"ba","aov":"£9.93","asp":"£9.03"}],"groups":{"all":[{"name":"Contours Rx — Eyelid Strips","sales":"£8,132","units":"245","pct":"71%","adSpend":"£642","tacos":"7.9%","tacosCls":"bg","cvr":"11.2%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£954","units":"70","pct":"8%","adSpend":"£420","tacos":"44.1%","tacosCls":"br","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£917","units":"38","pct":"8%","adSpend":"£436","tacos":"47.5%","tacosCls":"br","cvr":"5.6%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£881","units":"95","pct":"8%","adSpend":"£109","tacos":"12.4%","tacosCls":"bg","cvr":"18.3%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£513","units":"23","pct":"4%","adSpend":"£334","tacos":"65.2%","tacosCls":"br","cvr":"2.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"uk":[{"name":"Contours Rx — Eyelid Strips","sales":"£8,132","units":"245","pct":"71%","adSpend":"£642","tacos":"7.9%","tacosCls":"bg","cvr":"11.2%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£954","units":"70","pct":"8%","adSpend":"£420","tacos":"44.1%","tacosCls":"br","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£917","units":"38","pct":"8%","adSpend":"£436","tacos":"47.5%","tacosCls":"br","cvr":"5.6%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£881","units":"95","pct":"8%","adSpend":"£109","tacos":"12.4%","tacosCls":"bg","cvr":"18.3%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£513","units":"23","pct":"4%","adSpend":"£334","tacos":"65.2%","tacosCls":"br","cvr":"2.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"irl":[{"name":"Contours Rx — Eyelid Strips","sales":"£86","adSpend":"£0","units":"2","pct":"82%","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£11","adSpend":"£0","units":"0","pct":"10%","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£8","adSpend":"£0","units":"0","pct":"8%","oosRate":"0%","oosCls":"bg"}],"usa":[{"name":"Newnique — Hair Growth","sales":"£99","adSpend":"£11","tacos":"10.8%","tacosCls":"bg","units":"11","pct":"100%","oosRate":"0%","oosCls":"bg"}]}}; })();
/* PREV-MONTH-END */

/* WAREHOUSE-START — numbers from the TDS Data Warehouse, data to 2026-12-19; see tools/warehouse/run.js */
(function () { var D = window.DASHBOARD_DATA; if (!D || !D.dateRanges) return;
  var O = {"mtd":{"label":"Month to date (1–19 Dec 2026)","shortLabel":"1–19 Dec","dataTo":"2026-12-19","rev":"£10,975","revD":"▲ 32.3% vs 1–19 Nov","revC":"du","revS":"vs £8,298 1–19 Nov","adSales":"£4,200","adSalesD":"38.3% of revenue","adSalesC":"df","adSalesS":"£1,588 spend → £4,200 ad sales · ad sales still settling (up to 14 days)","spend":"£1,588","spendD":"▲ 8.6% vs 1–19 Nov (£1,462)","spendC":"dd","spendS":"vs £1,462 1–19 Nov","tacos":"14.5%","tacosD":"▼ 3.2pp vs 1–19 Nov (17.6%)","tacosC":"du","tacosS":"Target <20%","roas":"2.65×","roasD":"▲ from 2.25× 1–19 Nov","roasC":"du","roasS":"ad sales still settling (up to 14 days)","tacosAd":"14.5%","tacosAdD":"▼ 3.2pp vs 1–19 Nov (17.6%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"2.65×","roasAdD":"ACOS 37.8%","roasAdC":"du","roasAdS":"ad sales still settling (up to 14 days)","aov":"£27.71","aovD":"AOV (per order)","aovC":"df","aovS":"396 orders · ASP £26.01","mktRows":[["UK","gb","—","£1,583","bb","UK ad-managed","£10,683","ba","14.8%"],["IRL","ie","—","£0","bb","Early stage · no ads","£258","bb","—"],["USA","us","—","£5","bb","Ads near-paused Oct","£34","ba","15.4%"],["Total",null,"—","£1,588","bb","All 3 markets live","£10,975","ba","14.5%"]],"revChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","","","","19 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · 1–19 Dec","series":[{"color":"#404935","values":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,628,439,1023,837],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","","","","19 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · 1–19 Dec","series":[{"color":"#404935","values":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,628,439,1023,837],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":8000,"yTicks":["£8k","£6k","£4k","£2k","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[4200]},{"color":"#a7ab90","values":[6775]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":88.7,"sales":"£3,724","acos":"38.9%"},{"name":"Sponsored Brands","color":"#9caf78","pct":11.3,"sales":"£476","acos":"28.9%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£1,588","id":"a-spend"},{"lbl":"Ad Sales","val":"£4,200","color":"brand"},{"lbl":"ACOS","val":"37.8%","color":"amber"},{"lbl":"ROAS","val":"2.65×","color":"amber"},{"lbl":"Impressions","val":"580.6K"},{"lbl":"Avg. CPC","val":"£0.66"}]},"overview":{"cvr":{"val":"10.0%","note":"Month to date (1–19 Dec 2026) · 4,206 sessions","sub":"UK · session conversion"}}},"sectionFallback":"may","marketKpis":{"uk":{"rev":"£10,683","revD":"▲ 31.2% vs 1–19 Nov","revC":"du","revS":"vs £8,144 1–19 Nov","adSales":"£4,200","adSalesD":"39.3% of revenue","adSalesC":"df","adSalesS":"£1,583 spend → £4,200 ad sales · ad sales still settling (up to 14 days)","spend":"£1,583","spendD":"▲ 16.7% vs 1–19 Nov (£1,357)","spendC":"dd","spendS":"vs £1,357 1–19 Nov","tacos":"14.8%","tacosD":"▼ 1.8pp vs 1–19 Nov (16.7%)","tacosC":"du","tacosS":"Target <20%","roas":"2.65×","roasD":"▲ from 2.40× 1–19 Nov","roasC":"du","roasS":"ad sales still settling (up to 14 days)","tacosAd":"14.8%","tacosAdD":"▼ 1.8pp vs 1–19 Nov (16.7%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"2.65×","roasAdD":"ACOS 37.7%","roasAdC":"du","roasAdS":"ad sales still settling (up to 14 days)","aov":"£27.60","aovD":"AOV (per order)","aovC":"df","aovS":"387 orders · ASP £25.99","orders":"387","ordersS":"411 units","cvr":"10.2%","cvrS":"","impr":"580k","imprD":"","imprC":"df","imprS":"","cpc":"£0.66","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.41%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£258","revD":"▲ 132.4% vs 1–19 Nov","revC":"du","revS":"vs £111 1–19 Nov","adSales":"£0","adSalesD":"","adSalesC":"df","adSalesS":"No ad spend","spend":"£0","spendD":"","spendC":"df","spendS":"No ad spend","tacos":"—","tacosD":"","tacosC":"df","tacosS":"No ads yet","roas":"—","roasD":"","roasC":"df","roasS":"ad sales still settling (up to 14 days)","tacosAd":"—","tacosAdD":"","tacosAdC":"df","tacosAdS":"No ads yet","roasAd":"—","roasAdD":"","roasAdC":"df","roasAdS":"ad sales still settling (up to 14 days)","aov":"£42.97","aovD":"AOV (per order)","aovC":"df","aovS":"6 orders · ASP £42.97","orders":"6","ordersS":"6 units","cvr":"5.3%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£34","revD":"▼ 20.5% vs 1–19 Nov","revC":"dd","revS":"vs £42 1–19 Nov","adSales":"£0","adSalesD":"0.0% of revenue","adSalesC":"df","adSalesS":"£5 spend → £0 ad sales · ad sales still settling (up to 14 days)","spend":"£5","spendD":"▼ 95.1% vs 1–19 Nov (£105)","spendC":"du","spendS":"vs £105 1–19 Nov","tacos":"15.4%","tacosD":"▼ 233.8pp vs 1–19 Nov (249.2%)","tacosC":"du","tacosS":"Target <20%","roas":"0.00×","roasD":"▼ from 0.31× 1–19 Nov","roasC":"dd","roasS":"ad sales still settling (up to 14 days)","tacosAd":"15.4%","tacosAdD":"▼ 233.8pp vs 1–19 Nov (249.2%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"0.00×","roasAdD":"ACOS —","roasAdC":"dd","roasAdS":"ad sales still settling (up to 14 days)","aov":"£11.21","aovD":"AOV (per order)","aovC":"df","aovS":"3 orders · ASP £6.73","orders":"3","ordersS":"5 units","cvr":"6.2%","cvrS":"","impr":"664","imprD":"","imprC":"df","imprS":"","cpc":"£0.74","cpcD":"","cpcC":"df","cpcS":"","ctr":"1.05%","ctrD":"","ctrC":"df","ctrS":""}}},"may":{"label":"November 2026","shortLabel":"Nov 2026","dataTo":"2026-11-30","rev":"£14,078","revD":"▲ 22.5% vs Oct","revC":"du","revS":"vs £11,491 Oct","adSales":"£5,324","adSalesD":"37.8% of revenue","adSalesC":"df","adSalesS":"£2,502 spend → £5,324 ad sales","spend":"£2,502","spendD":"▲ 16.2% vs Oct (£2,152)","spendC":"dd","spendS":"vs £2,152 Oct","tacos":"17.8%","tacosD":"▼ 1.0pp vs Oct (18.7%)","tacosC":"du","tacosS":"Target <20%","roas":"2.13×","roasD":"▼ from 2.16× Oct","roasC":"dd","roasS":"534 units · ASP £26.36","tacosAd":"17.8%","tacosAdD":"▼ 1.0pp vs Oct (18.7%)","tacosAdC":"du","tacosAdS":"Target <20%","roasAd":"2.13×","roasAdD":"ACOS 47.0%","roasAdC":"dd","roasAdS":"£14,078 revenue","aov":"£27.99","aovD":"AOV (per order)","aovC":"df","aovS":"503 orders · ASP £26.36","mktRows":[["UK","gb","—","£2,330","bb","UK ad-managed","£13,764","ba","16.9%"],["IRL","ie","—","£0","bb","Early stage · no ads","£216","bb","—"],["USA","us","—","£172","bb","Ads near-paused Oct","£99","ba","174.2%"],["Total",null,"—","£2,502","bb","All 3 markets live","£14,078","ba","17.8%"]],"revChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Nov","","","","","6 Nov","","","","","11 Nov","","","","","16 Nov","","","","","21 Nov","","","","","","","","","30 Nov"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Nov 2026","series":[{"color":"#404935","values":[600,361,452,141,441,553,288,576,248,435,300,1015,694,553,363,298,280,335,364,619,425,549,535,306,527,490,547,685,622,476],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[70,64,37,65,63,62,72,89,86,76,69,102,82,92,98,73,74,110,79,79,95,105,82,99,93,100,106,97,99,84],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["1 Nov","","","","","6 Nov","","","","","11 Nov","","","","","16 Nov","","","","","21 Nov","","","","","","","","","30 Nov"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Nov 2026","series":[{"color":"#404935","values":[600,361,452,141,441,553,288,576,248,435,300,1015,694,553,363,298,280,335,364,619,425,549,535,306,527,490,547,685,622,476],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[70,64,37,65,63,62,72,89,86,76,69,102,82,92,98,73,74,110,79,79,95,105,82,99,93,100,106,97,99,84],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":10000,"yTicks":["£10k","£7.5k","£5k","£2.5k","£0"],"xLabels":["Nov"],"series":[{"color":"#404935","values":[5324]},{"color":"#a7ab90","values":[8754]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.9,"sales":"£4,787","acos":"48.3%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.1,"sales":"£537","acos":"35.7%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£2,502","id":"a-spend"},{"lbl":"Ad Sales","val":"£5,324","color":"brand"},{"lbl":"ACOS","val":"47.0%","color":"amber"},{"lbl":"ROAS","val":"2.13×","color":"amber"},{"lbl":"Impressions","val":"784.3K"},{"lbl":"Avg. CPC","val":"£0.61"}]},"overview":{"cvr":{"val":"6.1%","note":"November 2026 · 8,698 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£13,764","adSales":"£5,251","tacos":"16.9%","roas":"2.25×","spend":"£2,330","aov":"£28.44","tacosAd":"16.9%","roasAd":"2.25×","revC":"du","adSalesC":"df","tacosC":"du","roasC":"du","spendC":"dd","aovC":"df","tacosAdC":"du","roasAdC":"du","tacosS":"Target <20%","roasS":"515 units · ASP £26.73","roasAdS":"£13,764 revenue","aovD":"AOV (per order)","aovS":"484 orders · ASP £26.73","adSalesS":"£2,330 spend → £5,251 ad sales","revD":"▲ 21.9% vs Oct","revS":"vs £11,287 Oct","spendD":"▲ 8.8% vs Oct (£2,142)","spendS":"vs £2,142 Oct","tacosD":"▼ 2.0pp vs Oct (19.0%)","tacosAdD":"▼ 2.0pp vs Oct (19.0%)","roasD":"▲ from 2.17× Oct","roasAdD":"ACOS 44.4%","adSalesD":"38.1% of revenue","tacosAdS":"Target <20%","orders":"484","ordersS":"515 units","cvr":"6.3%","cvrS":"","impr":"740k","imprD":"","imprC":"df","imprS":"","cpc":"£0.60","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.52%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£216","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£35.98","tacosAd":"—","roasAd":"—","revC":"du","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"6 units · ASP £35.98","roasAdS":"£216 revenue","aovD":"AOV (per order)","aovS":"6 orders · ASP £35.98","adSalesS":"No ad spend","revD":"▲ 105.3% vs Oct","revS":"vs £105 Oct","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"6","ordersS":"6 units","cvr":"3.3%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£99","adSales":"£74","tacos":"174.2%","roas":"0.43×","spend":"£172","aov":"£7.60","tacosAd":"174.2%","roasAd":"0.43×","revC":"dd","adSalesC":"df","tacosC":"dd","roasC":"du","spendC":"dd","aovC":"df","tacosAdC":"dd","roasAdC":"du","tacosS":"Target <20%","roasS":"13 units · ASP £7.60","roasAdS":"£99 revenue","aovD":"AOV (per order)","aovS":"13 orders · ASP £7.60","adSalesS":"£172 spend → £74 ad sales","revD":"▼ 0.5% vs Oct","revS":"vs £99 Oct","spendD":"▲ 1509.0% vs Oct (£11)","spendS":"vs £11 Oct","tacosD":"▲ 163.4pp vs Oct (10.8%)","tacosAdD":"▲ 163.4pp vs Oct (10.8%)","roasD":"▲ from 0.00× Oct","roasAdD":"ACOS 233.7%","adSalesD":"74.5% of revenue","tacosAdS":"Target <20%","orders":"13","ordersS":"13 units","cvr":"3.9%","cvrS":"","impr":"45k","imprD":"","imprC":"df","imprS":"","cpc":"£0.88","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.44%","ctrD":"","ctrC":"df","ctrS":""}},"yoy":{"revD":"▼ 9.6% YoY","revC":"dd","revS":"vs £15,573 Nov 2025","spendD":"▼ 25.5% YoY","spendC":"du","spendS":"vs £3,356 Nov 2025","tacosD":"▼ 3.8pp vs Nov 2025","tacosC":"du","tacosAdD":"▼ 3.8pp vs Nov 2025","tacosAdC":"du","roasD":"▼ 0.47× vs Nov 2025","roasC":"dd","roasAdD":"▼ 0.47× vs Nov 2025","roasAdC":"dd","marketKpis":{"uk":{"revD":"▼ 8.8% YoY","revC":"dd","revS":"vs £15,091 Nov 2025","spendD":"▼ 30.6% YoY","spendC":"du","spendS":"vs £3,356 Nov 2025","tacosD":"▼ 5.3pp vs Nov 2025","tacosC":"du","tacosAdD":"▼ 5.3pp vs Nov 2025","tacosAdC":"du","roasD":"▼ 0.34× vs Nov 2025","roasC":"dd","roasAdD":"▼ 0.34× vs Nov 2025","roasAdC":"dd"},"irl":{"revD":"▼ 55.3% YoY","revC":"dd","revS":"vs £482 Nov 2025"}}}},"3m":{"label":"Sep–Nov 2026","shortLabel":"Sep–Nov 2026","dataTo":"2026-11-30","rev":"£38,296","revD":"3-month total","revC":"df","revS":"Sep £12,726 · Oct £11,491 · Nov £14,078","adSales":"£14,993","adSalesD":"3-month total","adSalesC":"df","adSalesS":"39.1% of revenue","spend":"£7,550","spendD":"3-month total","spendC":"df","spendS":"Sep £2,896 · Oct £2,152 · Nov £2,502","tacos":"19.7%","tacosD":"3-month blended","tacosC":"dd","tacosS":"Target <20%","roas":"1.99×","roasD":"3-month avg","roasC":"df","roasS":"1490 units · ASP £25.70","tacosAd":"19.7%","tacosAdD":"3-month blended","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"1.99×","roasAdD":"ACOS 50.4%","roasAdC":"df","roasAdS":"£38,296 revenue","aov":"£26.86","aovD":"3-month AOV","aovC":"df","aovS":"1426 orders total · ASP £25.70","mktRows":[["UK","gb","—","£7,175","bb","UK ad-managed","£37,366","ba","19.2%"],["IRL","ie","—","£0","bb","Early stage · no ads","£535","bb","—"],["USA","us","—","£375","bb","Real ad spend now","£395","br","94.9%"],["Total",null,"—","£7,550","bb","3-month actuals","£38,296","ba","19.7%"]],"revChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["1 Sep","","15 Sep","","29 Sep","","13 Oct","","27 Oct","","10 Nov","","24 Nov"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Sep–Nov 2026","series":[{"color":"#404935","values":[2486,3542,2390,3234,3281,2641,2366,2431,2806,2699,3659,3107,3653],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[736,710,630,646,594,422,522,464,458,475,591,624,679],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"adChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["1 Sep","","15 Sep","","29 Sep","","13 Oct","","27 Oct","","10 Nov","","24 Nov"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Sep–Nov 2026","series":[{"color":"#404935","values":[2486,3542,2390,3234,3281,2641,2366,2431,2806,2699,3659,3107,3653],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[736,710,630,646,594,422,522,464,458,475,591,624,679],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"revBreakChart":{"max":10000,"yTicks":["£10k","£7.5k","£5k","£2.5k","£0"],"xLabels":["Sep","Oct","Nov"],"series":[{"color":"#404935","values":[5013,4656,5324]},{"color":"#a7ab90","values":[7713,6835,8754]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.1,"sales":"£13,357","acos":"52.4%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.8,"sales":"£1,625","acos":"31.5%"},{"name":"Sponsored Display","color":"#e8a87c","pct":0.1,"sales":"£10","acos":"388.7%"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£7,550","id":"a-spend"},{"lbl":"Ad Sales","val":"£14,993","color":"brand"},{"lbl":"ACOS","val":"50.4%","color":"amber"},{"lbl":"ROAS","val":"1.99×","color":"amber"},{"lbl":"Impressions","val":"2.7M"},{"lbl":"Avg. CPC","val":"£0.67"}]},"overview":{"cvr":{"val":"6.9%","note":"Sep–Nov 2026 · 21,568 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£37,366","adSales":"£14,818","tacos":"19.2%","roas":"2.07×","spend":"£7,175","aov":"£27.33","tacosAd":"19.2%","roasAd":"2.07×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"1429 units · ASP £26.15","roasAdS":"£37,366 revenue","aovD":"3-month AOV","aovS":"1367 orders total · ASP £26.15","adSalesS":"39.7% of revenue","revD":"3-month total","revS":"Sep £12,315 · Oct £11,287 · Nov £13,764","spendD":"3-month total","spendS":"Sep £2,704 · Oct £2,142 · Nov £2,330","tacosD":"3-month blended","tacosAdD":"3-month blended","roasD":"3-month avg","roasAdD":"ACOS 48.4%","adSalesD":"3-month total","tacosAdS":"Target <20%","orders":"1367","ordersS":"1429 units","cvr":"7.1%","cvrS":"","impr":"2.64M","imprD":"","imprC":"df","imprS":"","cpc":"£0.66","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.41%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£535","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£38.20","tacosAd":"—","roasAd":"—","revC":"df","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"15 units · ASP £35.65","roasAdS":"£535 revenue","aovD":"3-month AOV","aovS":"14 orders total · ASP £35.65","adSalesS":"No ad spend","revD":"3-month total","revS":"Sep £214 · Oct £105 · Nov £216","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"14","ordersS":"15 units","cvr":"3.0%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£395","adSales":"£175","tacos":"94.9%","roas":"0.47×","spend":"£375","aov":"£8.78","tacosAd":"94.9%","roasAd":"0.47×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"46 units · ASP £8.59","roasAdS":"£395 revenue","aovD":"3-month AOV","aovS":"45 orders total · ASP £8.59","adSalesS":"44.3% of revenue","revD":"3-month total","revS":"Sep £197 · Oct £99 · Nov £99","spendD":"3-month total","spendS":"Sep £192 · Oct £11 · Nov £172","tacosD":"3-month blended","tacosAdD":"3-month blended","roasD":"3-month avg","roasAdD":"ACOS 214.2%","adSalesD":"3-month total","tacosAdS":"Target <20%","orders":"45","ordersS":"46 units","cvr":"5.3%","cvrS":"","impr":"92k","imprD":"","imprC":"df","imprS":"","cpc":"£0.89","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.46%","ctrD":"","ctrC":"df","ctrS":""}}},"6m":{"label":"Year to Date · Jan–Nov 2026","shortLabel":"YTD 2026","dataTo":"2026-11-30","rev":"£163,134","revD":"year-to-date total","revC":"df","revS":"peak Aug 26 £18,552","adSales":"£76,526","adSalesD":"year-to-date total","adSalesC":"df","adSalesS":"46.9% of revenue","spend":"£30,879","spendD":"year-to-date total","spendC":"df","spendS":"over 11 months","tacos":"18.9%","tacosD":"year-to-date blended","tacosC":"dd","tacosS":"Target <20%","roas":"2.48×","roasD":"year-to-date avg","roasC":"df","roasS":"6277 units · ASP £25.99","tacosAd":"18.9%","tacosAdD":"year-to-date blended","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"2.48×","roasAdD":"ACOS 40.4%","roasAdC":"df","roasAdS":"£163,134 revenue","aov":"£27.07","aovD":"year-to-date AOV","aovC":"df","aovS":"6026 orders total · ASP £25.99","mktRows":[["UK","gb","—","£30,398","bb","UK ad-managed","£157,924","ba","19.2%"],["IRL","ie","—","£0","bb","Early stage · no ads","£3,007","bb","—"],["USA","us","—","£481","bb","Real ad spend now","£2,203","ba","21.8%"],["Total",null,"—","£30,879","bb","6-month actuals","£163,134","ba","18.9%"]],"revChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"xHighlight":"#404935","series":[{"color":"#404935","values":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078],"main":true,"area":true},{"color":"#a7ab90","values":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 11 months"},"adChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"xHighlight":"#404935","series":[{"color":"#404935","values":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078],"main":true,"area":true},{"color":"#a7ab90","values":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 11 months"},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"series":[{"color":"#404935","values":[9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324]},{"color":"#a7ab90","values":[6245,5699,8264,6200,8134,8766,8465,11531,7713,6835,8754]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£30,879","id":"a-spend"},{"lbl":"Ad Sales","val":"£76,526","color":"brand"},{"lbl":"ACOS","val":"40.4%","color":"amber"},{"lbl":"ROAS","val":"2.48×","color":"amber"},{"lbl":"Impressions","val":"11.4M"},{"lbl":"Avg. CPC","val":"£0.75"}]},"overview":{"cvr":{"val":"8.0%","note":"Year to Date · Jan–Nov 2026 · 78,476 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£157,924","adSales":"£76,297","tacos":"19.2%","roas":"2.51×","spend":"£30,398","aov":"£27.44","tacosAd":"19.2%","roasAd":"2.51×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"6000 units · ASP £26.32","roasAdS":"£157,924 revenue","aovD":"year-to-date AOV","aovS":"5755 orders total · ASP £26.32","adSalesS":"48.3% of revenue","revD":"year-to-date total","revS":"peak Aug 26 £17,869","spendD":"year-to-date total","spendS":"over 11 months","tacosD":"year-to-date blended","tacosAdD":"year-to-date blended","roasD":"year-to-date avg","roasAdD":"ACOS 39.8%","adSalesD":"year-to-date total","tacosAdS":"Target <20%","orders":"5755","ordersS":"6000 units","cvr":"8.1%","cvrS":"","impr":"11.27M","imprD":"","imprC":"df","imprS":"","cpc":"£0.75","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.36%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£3,007","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£34.17","tacosAd":"—","roasAd":"—","revC":"df","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"92 units · ASP £32.68","roasAdS":"£3,007 revenue","aovD":"year-to-date AOV","aovS":"88 orders total · ASP £32.68","adSalesS":"No ad spend","revD":"year-to-date total","revS":"peak May 26 £481","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"88","ordersS":"92 units","cvr":"3.3%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£2,203","adSales":"£229","tacos":"21.8%","roas":"0.48×","spend":"£481","aov":"£12.04","tacosAd":"21.8%","roasAd":"0.48×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"185 units · ASP £11.91","roasAdS":"£2,203 revenue","aovD":"year-to-date AOV","aovS":"183 orders total · ASP £11.91","adSalesS":"10.4% of revenue","revD":"year-to-date total","revS":"peak Jul 26 £714","spendD":"year-to-date total","spendS":"over 11 months","tacosD":"year-to-date blended","tacosAdD":"year-to-date blended","roasD":"year-to-date avg","roasAdD":"ACOS 209.6%","adSalesD":"year-to-date total","tacosAdS":"Target <20%","orders":"183","ordersS":"185 units","cvr":"11.3%","cvrS":"","impr":"118k","imprD":"","imprC":"df","imprS":"","cpc":"£0.88","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.46%","ctrD":"","ctrC":"df","ctrS":""}}},"12m":{"label":"Dec 2025 – Nov 2026","shortLabel":"Last 12 Months","dataTo":"2026-11-30","rev":"£178,185","revD":"12-month total","revC":"df","revS":"peak Aug 26 £18,552","adSales":"£83,105","adSalesD":"12-month total","adSalesC":"df","adSalesS":"46.6% of revenue","spend":"£32,947","spendD":"12-month total","spendC":"df","spendS":"over 12 months","tacos":"18.5%","tacosD":"12-month blended","tacosC":"dd","tacosS":"Target <20%","roas":"2.52×","roasD":"12-month avg","roasC":"df","roasS":"6848 units · ASP £26.02","tacosAd":"18.5%","tacosAdD":"12-month blended","tacosAdC":"dd","tacosAdS":"Target <20%","roasAd":"2.52×","roasAdD":"ACOS 39.6%","roasAdC":"df","roasAdS":"£178,185 revenue","aov":"£27.13","aovD":"12-month AOV","aovC":"df","aovS":"6569 orders total · ASP £26.02","mktRows":[["UK","gb","—","£32,466","bb","UK ad-managed","£172,643","ba","18.8%"],["IRL","ie","—","£0","bb","Early stage · no ads","£3,339","bb","—"],["USA","us","—","£481","bb","Real ad spend now","£2,203","ba","21.8%"],["Total",null,"—","£32,947","bb","Trailing 12 months","£178,185","ba","18.5%"]],"revChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"xHighlight":"#404935","series":[{"color":"#404935","values":[15051,16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078],"main":true,"area":true},{"color":"#a7ab90","values":[2069,3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"adChart":{"max":20000,"yTicks":["£20k","£15k","£10k","£5k","£0"],"xLabels":["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"xHighlight":"#404935","series":[{"color":"#404935","values":[15051,16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078],"main":true,"area":true},{"color":"#a7ab90","values":[2069,3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"revBreakChart":{"max":15000,"yTicks":["£15k","£11.25k","£7.5k","£3.75k","£0"],"xLabels":["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"series":[{"color":"#404935","values":[6579,9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324]},{"color":"#a7ab90","values":[8472,6245,5699,8264,6200,8134,8766,8465,11531,7713,6835,8754]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"advertising":{"metrics":[{"lbl":"Total Spend","val":"£32,947","id":"a-spend"},{"lbl":"Ad Sales","val":"£83,105","color":"brand"},{"lbl":"ACOS","val":"39.6%","color":"amber"},{"lbl":"ROAS","val":"2.52×","color":"amber"},{"lbl":"Impressions","val":"12.4M"},{"lbl":"Avg. CPC","val":"£0.76"}]},"overview":{"cvr":{"val":"8.1%","note":"Dec 2025 – Nov 2026 · 84,722 sessions","sub":"UK · session conversion"}}},"marketKpis":{"uk":{"rev":"£172,643","adSales":"£82,876","tacos":"18.8%","roas":"2.55×","spend":"£32,466","aov":"£27.46","tacosAd":"18.8%","roasAd":"2.55×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"6560 units · ASP £26.32","roasAdS":"£172,643 revenue","aovD":"12-month AOV","aovS":"6287 orders total · ASP £26.32","adSalesS":"48.0% of revenue","revD":"12-month total","revS":"peak Aug 26 £17,869","spendD":"12-month total","spendS":"over 12 months","tacosD":"12-month blended","tacosAdD":"12-month blended","roasD":"12-month avg","roasAdD":"ACOS 39.2%","adSalesD":"12-month total","tacosAdS":"Target <20%","orders":"6287","ordersS":"6560 units","cvr":"8.2%","cvrS":"","impr":"12.26M","imprD":"","imprC":"df","imprS":"","cpc":"£0.76","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.35%","ctrD":"","ctrC":"df","ctrS":""},"irl":{"rev":"£3,339","adSales":"£0","tacos":"—","roas":"—","spend":"£0","aov":"£33.73","tacosAd":"—","roasAd":"—","revC":"df","adSalesC":"df","tacosC":"df","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"df","roasAdC":"df","tacosS":"No ads yet","roasS":"103 units · ASP £32.42","roasAdS":"£3,339 revenue","aovD":"12-month AOV","aovS":"99 orders total · ASP £32.42","adSalesS":"No ad spend","revD":"12-month total","revS":"peak May 26 £481","spendD":"","spendS":"No ad spend","tacosD":"","tacosAdD":"","roasD":"","roasAdD":"","adSalesD":"","tacosAdS":"No ads yet","orders":"99","ordersS":"103 units","cvr":"3.4%","cvrS":"","impr":"0","imprD":"","imprC":"df","imprS":"","cpc":"—","cpcD":"","cpcC":"df","cpcS":"","ctr":"—","ctrD":"","ctrC":"df","ctrS":""},"usa":{"rev":"£2,203","adSales":"£229","tacos":"21.8%","roas":"0.48×","spend":"£481","aov":"£12.04","tacosAd":"21.8%","roasAd":"0.48×","revC":"df","adSalesC":"df","tacosC":"dd","roasC":"df","spendC":"df","aovC":"df","tacosAdC":"dd","roasAdC":"df","tacosS":"Target <20%","roasS":"185 units · ASP £11.91","roasAdS":"£2,203 revenue","aovD":"12-month AOV","aovS":"183 orders total · ASP £11.91","adSalesS":"10.4% of revenue","revD":"12-month total","revS":"peak Jul 26 £714","spendD":"12-month total","spendS":"over 12 months","tacosD":"12-month blended","tacosAdD":"12-month blended","roasD":"12-month avg","roasAdD":"ACOS 209.6%","adSalesD":"12-month total","tacosAdS":"Target <20%","orders":"183","ordersS":"185 units","cvr":"11.3%","cvrS":"","impr":"118k","imprD":"","imprC":"df","imprS":"","cpc":"£0.88","cpcD":"","cpcC":"df","cpcS":"","ctr":"0.46%","ctrD":"","ctrC":"df","ctrS":""}}}};
  Object.keys(O).forEach(function (k) {
    var cur = D.dateRanges[k] || {}, incomingSec = O[k].sec, oldSec = cur.sec;
    D.dateRanges[k] = Object.assign(cur, O[k]);
    if (incomingSec) D.dateRanges[k].sec = Object.assign({}, oldSec || {}, incomingSec);
  });
  var S = {"products":{"tableByPeriod":{"mtd":[{"name":"United Kingdom","flag":"gb","revenue":"£10,683","units":"411","orders":"387","cvr":"10.2%","cvrCls":"bg","aov":"£27.60","asp":"£25.99"},{"name":"Ireland","flag":"ie","revenue":"£258","units":"6","orders":"6","cvr":"5.3%","cvrCls":"ba","aov":"£42.97","asp":"£42.97"},{"name":"United States","flag":"us","revenue":"£34","units":"5","orders":"3","cvr":"6.2%","cvrCls":"ba","aov":"£11.21","asp":"£6.73"}],"may":[{"name":"United Kingdom","flag":"gb","revenue":"£13,764","units":"515","orders":"484","cvr":"6.3%","cvrCls":"ba","aov":"£28.44","asp":"£26.73"},{"name":"Ireland","flag":"ie","revenue":"£216","units":"6","orders":"6","cvr":"3.3%","cvrCls":"br","aov":"£35.98","asp":"£35.98"},{"name":"United States","flag":"us","revenue":"£99","units":"13","orders":"13","cvr":"3.9%","cvrCls":"br","aov":"£7.60","asp":"£7.60"}],"3m":[{"name":"United Kingdom","flag":"gb","revenue":"£37,366","units":"1429","orders":"1367","cvr":"7.1%","cvrCls":"ba","aov":"£27.33","asp":"£26.15"},{"name":"Ireland","flag":"ie","revenue":"£535","units":"15","orders":"14","cvr":"3.0%","cvrCls":"br","aov":"£38.20","asp":"£35.65"},{"name":"United States","flag":"us","revenue":"£395","units":"46","orders":"45","cvr":"5.3%","cvrCls":"ba","aov":"£8.78","asp":"£8.59"}],"6m":[{"name":"United Kingdom","flag":"gb","revenue":"£157,924","units":"6000","orders":"5755","cvr":"8.1%","cvrCls":"ba","aov":"£27.44","asp":"£26.32"},{"name":"Ireland","flag":"ie","revenue":"£3,007","units":"92","orders":"88","cvr":"3.3%","cvrCls":"br","aov":"£34.17","asp":"£32.68"},{"name":"United States","flag":"us","revenue":"£2,203","units":"185","orders":"183","cvr":"11.3%","cvrCls":"bg","aov":"£12.04","asp":"£11.91"}],"12m":[{"name":"United Kingdom","flag":"gb","revenue":"£172,643","units":"6560","orders":"6287","cvr":"8.2%","cvrCls":"ba","aov":"£27.46","asp":"£26.32"},{"name":"Ireland","flag":"ie","revenue":"£3,339","units":"103","orders":"99","cvr":"3.4%","cvrCls":"br","aov":"£33.73","asp":"£32.42"},{"name":"United States","flag":"us","revenue":"£2,203","units":"185","orders":"183","cvr":"11.3%","cvrCls":"bg","aov":"£12.04","asp":"£11.91"}]},"prevMonth":{"table":[{"name":"United Kingdom","flag":"gb","revenue":"£11,287","units":"466","orders":"449","cvr":"8.0%","cvrCls":"ba","aov":"£25.14","asp":"£24.22"},{"name":"Ireland","flag":"ie","revenue":"£105","units":"3","orders":"3","cvr":"1.9%","cvrCls":"br","aov":"£35.04","asp":"£35.04"},{"name":"United States","flag":"us","revenue":"£99","units":"11","orders":"10","cvr":"5.7%","cvrCls":"ba","aov":"£9.93","asp":"£9.03"}],"groups":{"all":[{"name":"Contours Rx — Eyelid Strips","sales":"£8,132","units":"245","pct":"71%","adSpend":"£642","tacos":"7.9%","tacosCls":"bg","cvr":"11.2%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£954","units":"70","pct":"8%","adSpend":"£420","tacos":"44.1%","tacosCls":"br","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£917","units":"38","pct":"8%","adSpend":"£436","tacos":"47.5%","tacosCls":"br","cvr":"5.6%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£881","units":"95","pct":"8%","adSpend":"£109","tacos":"12.4%","tacosCls":"bg","cvr":"18.3%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£513","units":"23","pct":"4%","adSpend":"£334","tacos":"65.2%","tacosCls":"br","cvr":"2.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"uk":[{"name":"Contours Rx — Eyelid Strips","sales":"£8,132","units":"245","pct":"71%","adSpend":"£642","tacos":"7.9%","tacosCls":"bg","cvr":"11.2%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£954","units":"70","pct":"8%","adSpend":"£420","tacos":"44.1%","tacosCls":"br","cvr":"7.1%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£917","units":"38","pct":"8%","adSpend":"£436","tacos":"47.5%","tacosCls":"br","cvr":"5.6%","cvrCls":"ba","oosRate":"0%","oosCls":"bg"},{"name":"Lilibeth — Brow & Dermaplaning","sales":"£881","units":"95","pct":"8%","adSpend":"£109","tacos":"12.4%","tacosCls":"bg","cvr":"18.3%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte — Travel Bottles","sales":"£513","units":"23","pct":"4%","adSpend":"£334","tacos":"65.2%","tacosCls":"br","cvr":"2.4%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Girlactik — Eyeliner","sales":"£0","units":"0","pct":"0%","adSpend":"£0","tacos":"—","tacosCls":"bb","cvr":"—","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"irl":[{"name":"Contours Rx — Eyelid Strips","sales":"£86","adSpend":"£0","units":"2","pct":"82%","oosRate":"0%","oosCls":"bg"},{"name":"White Luxe — Teeth Whitening","sales":"£11","adSpend":"£0","units":"0","pct":"10%","oosRate":"0%","oosCls":"bg"},{"name":"Newnique — Hair Growth","sales":"£8","adSpend":"£0","units":"0","pct":"8%","oosRate":"0%","oosCls":"bg"}],"usa":[{"name":"Newnique — Hair Growth","sales":"£99","adSpend":"£11","tacos":"10.8%","tacosCls":"bg","units":"11","pct":"100%","oosRate":"0%","oosCls":"bg"}]}}},"advertising":{"campaignsByPeriod":{"mtd":[{"name":"UK · Whitening Kits - SP - Manual","type":"Sponsored Products","spend":"£318","sales":"£1,261","acos":"25.2%","acosCls":"bg","roas":"3.97×","cpc":"£0.87","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Manual","type":"Sponsored Products","spend":"£268","sales":"£544","acos":"49.3%","acosCls":"ba","roas":"2.03×","cpc":"£0.85","status":"Active","statusCls":"bg"},{"name":"UK · Contours Rx Brand Banner","type":"Sponsored Brands","spend":"£138","sales":"£476","acos":"28.9%","acosCls":"bg","roas":"3.46×","cpc":"£0.46","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Manual","type":"Sponsored Products","spend":"£118","sales":"£196","acos":"60.5%","acosCls":"br","roas":"1.65×","cpc":"£0.71","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - PAT","type":"Sponsored Products","spend":"£110","sales":"£332","acos":"33.1%","acosCls":"ba","roas":"3.02×","cpc":"£0.68","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Brand Defense - SP - Default Manual","type":"Sponsored Products","spend":"£79","sales":"£43","acos":"182.4%","acosCls":"br","roas":"0.55×","cpc":"£1.00","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Manual","type":"Sponsored Products","spend":"£77","sales":"£532","acos":"14.5%","acosCls":"bg","roas":"6.89×","cpc":"£0.91","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Manual","type":"Sponsored Products","spend":"£65","sales":"£87","acos":"74.8%","acosCls":"br","roas":"1.34×","cpc":"£0.32","status":"Active","statusCls":"bg"},{"name":"UK · Focus keywords - SP - KB_0 Manual","type":"Sponsored Products","spend":"£63","sales":"£68","acos":"92.6%","acosCls":"br","roas":"1.08×","cpc":"£0.83","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - TDS - SP - PAT - 5qfzel21","type":"Sponsored Products","spend":"£63","sales":"£160","acos":"39.4%","acosCls":"ba","roas":"2.54×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Manual","type":"Sponsored Products","spend":"£58","sales":"£43","acos":"133.3%","acosCls":"br","roas":"0.75×","cpc":"£0.77","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - PAT","type":"Sponsored Products","spend":"£32","sales":"£19","acos":"170.9%","acosCls":"br","roas":"0.59×","cpc":"£0.89","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Auto","type":"Sponsored Products","spend":"£29","sales":"£17","acos":"171.2%","acosCls":"br","roas":"0.58×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Auto","type":"Sponsored Products","spend":"£23","sales":"£46","acos":"50.9%","acosCls":"ba","roas":"1.96×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Auto","type":"Sponsored Products","spend":"£21","sales":"£23","acos":"91.8%","acosCls":"br","roas":"1.09×","cpc":"£0.49","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Pat","type":"Sponsored Products","spend":"£18","sales":"£109","acos":"17.0%","acosCls":"bg","roas":"5.88×","cpc":"£0.84","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Manual","type":"Sponsored Products","spend":"£18","sales":"£43","acos":"42.3%","acosCls":"ba","roas":"2.36×","cpc":"£0.68","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Manual","type":"Sponsored Products","spend":"£17","sales":"£12","acos":"139.6%","acosCls":"br","roas":"0.72×","cpc":"£0.51","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Auto","type":"Sponsored Products","spend":"£16","sales":"£21","acos":"74.4%","acosCls":"br","roas":"1.34×","cpc":"£0.62","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Manual","type":"Sponsored Products","spend":"£11","sales":"£47","acos":"22.6%","acosCls":"bg","roas":"4.42×","cpc":"£1.34","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Auto","type":"Sponsored Products","spend":"£9","sales":"£63","acos":"14.8%","acosCls":"bg","roas":"6.74×","cpc":"£0.85","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - PAT","type":"Sponsored Products","spend":"£8","sales":"£21","acos":"39.9%","acosCls":"ba","roas":"2.51×","cpc":"£0.38","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Winners (B00NNPLTBI B00Y4O7BR8 B00Y4NZQ30) - SP - Default Manual","type":"Sponsored Products","spend":"£7","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£1.18","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Manual","type":"Sponsored Products","spend":"£7","sales":"£15","acos":"46.4%","acosCls":"ba","roas":"2.15×","cpc":"£0.69","status":"Active","statusCls":"bg"},{"name":"USA · NWN Serums - SP - Manual","type":"Sponsored Products","spend":"£4","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.88","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Auto","type":"Sponsored Products","spend":"£3","sales":"£13","acos":"23.0%","acosCls":"bg","roas":"4.36×","cpc":"£0.28","status":"Active","statusCls":"bg"},{"name":"UK · Organic Growth - SP - KB_0 Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth 3pk Clearance - Aged Stock (LBCM ADPBC LWLC) - SP - Default Manual","type":"Sponsored Products","spend":"£1","sales":"£8","acos":"16.9%","acosCls":"bg","roas":"5.92×","cpc":"£0.35","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Organic AUTO","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.66","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Manual","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.37","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Pat","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.33","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Scalp Exfoliant AUTO","type":"Sponsored Products","spend":"£0","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.35","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Organic Hair Oil - SP - PAT","type":"Sponsored Products","spend":"£0","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.31","status":"Active","statusCls":"bg"}],"may":[{"name":"UK · Lids by Design - SP - Manual","type":"Sponsored Products","spend":"£331","sales":"£828","acos":"40.0%","acosCls":"ba","roas":"2.50×","cpc":"£0.83","status":"Active","statusCls":"bg"},{"name":"UK · Whitening Kits - SP - Manual","type":"Sponsored Products","spend":"£325","sales":"£491","acos":"66.2%","acosCls":"br","roas":"1.51×","cpc":"£0.95","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Auto","type":"Sponsored Products","spend":"£263","sales":"£348","acos":"75.5%","acosCls":"br","roas":"1.33×","cpc":"£0.27","status":"Active","statusCls":"bg"},{"name":"UK · Contours Rx Brand Banner","type":"Sponsored Brands","spend":"£192","sales":"£537","acos":"35.7%","acosCls":"ba","roas":"2.80×","cpc":"£0.59","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - PAT","type":"Sponsored Products","spend":"£183","sales":"£387","acos":"47.4%","acosCls":"ba","roas":"2.11×","cpc":"£0.72","status":"Active","statusCls":"bg"},{"name":"UK · Focus keywords - SP - KB_0 Manual","type":"Sponsored Products","spend":"£173","sales":"£141","acos":"123.1%","acosCls":"br","roas":"0.81×","cpc":"£1.16","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Manual","type":"Sponsored Products","spend":"£136","sales":"£125","acos":"108.7%","acosCls":"br","roas":"0.92×","cpc":"£0.69","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Manual","type":"Sponsored Products","spend":"£134","sales":"£1,365","acos":"9.8%","acosCls":"bg","roas":"10.17×","cpc":"£1.07","status":"Active","statusCls":"bg"},{"name":"USA · NWN Serums - SP - Manual","type":"Sponsored Products","spend":"£118","sales":"£56","acos":"211.0%","acosCls":"br","roas":"0.47×","cpc":"£1.04","status":"Paused","statusCls":"ba"},{"name":"UK · Newnique Brand Defense - SP - Default Manual","type":"Sponsored Products","spend":"£99","sales":"£236","acos":"42.0%","acosCls":"ba","roas":"2.38×","cpc":"£0.91","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Manual","type":"Sponsored Products","spend":"£71","sales":"£129","acos":"55.2%","acosCls":"ba","roas":"1.81×","cpc":"£0.22","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Manual","type":"Sponsored Products","spend":"£60","sales":"£70","acos":"85.7%","acosCls":"br","roas":"1.17×","cpc":"£0.77","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Auto","type":"Sponsored Products","spend":"£53","sales":"£31","acos":"169.5%","acosCls":"br","roas":"0.59×","cpc":"£0.57","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Organic AUTO","type":"Sponsored Products","spend":"£51","sales":"£18","acos":"293.5%","acosCls":"br","roas":"0.34×","cpc":"£0.71","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Pat","type":"Sponsored Products","spend":"£46","sales":"£110","acos":"41.6%","acosCls":"ba","roas":"2.40×","cpc":"£1.02","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - TDS - SP - PAT - 5qfzel21","type":"Sponsored Products","spend":"£39","sales":"£98","acos":"39.9%","acosCls":"ba","roas":"2.51×","cpc":"£0.32","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - PAT","type":"Sponsored Products","spend":"£35","sales":"£20","acos":"177.1%","acosCls":"br","roas":"0.56×","cpc":"£0.82","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Manual","type":"Sponsored Products","spend":"£35","sales":"£13","acos":"265.5%","acosCls":"br","roas":"0.38×","cpc":"£0.69","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Auto","type":"Sponsored Products","spend":"£30","sales":"£13","acos":"228.6%","acosCls":"br","roas":"0.44×","cpc":"£0.51","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Manual","type":"Sponsored Products","spend":"£27","sales":"£51","acos":"53.7%","acosCls":"ba","roas":"1.86×","cpc":"£1.52","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Auto","type":"Sponsored Products","spend":"£17","sales":"£21","acos":"79.9%","acosCls":"br","roas":"1.25×","cpc":"£0.67","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Auto","type":"Sponsored Products","spend":"£16","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.87","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Manual","type":"Sponsored Products","spend":"£14","sales":"£73","acos":"19.1%","acosCls":"bg","roas":"5.23×","cpc":"£0.70","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - PAT","type":"Sponsored Products","spend":"£14","sales":"£38","acos":"36.9%","acosCls":"ba","roas":"2.71×","cpc":"£0.40","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Manual","type":"Sponsored Products","spend":"£11","sales":"£48","acos":"23.4%","acosCls":"bg","roas":"4.28×","cpc":"£0.53","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Winners (B00NNPLTBI B00Y4O7BR8 B00Y4NZQ30) - SP - Default Manual","type":"Sponsored Products","spend":"£10","sales":"£32","acos":"29.9%","acosCls":"bg","roas":"3.35×","cpc":"£1.21","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Auto","type":"Sponsored Products","spend":"£5","sales":"£20","acos":"25.2%","acosCls":"bg","roas":"3.97×","cpc":"£0.24","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Scalp Exfoliant AUTO","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.23","status":"Paused","statusCls":"ba"},{"name":"UK · Organic Growth - SP - KB_0 Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Pat","type":"Sponsored Products","spend":"£2","sales":"£24","acos":"8.3%","acosCls":"bg","roas":"12.12×","cpc":"£0.50","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - Auto","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.27","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth 3pk Clearance - Aged Stock (LBCM ADPBC LWLC) - SP - Default Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.39","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Manual","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.34","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Organic Hair Oil - SP - PAT","type":"Sponsored Products","spend":"£1","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.32","status":"Active","statusCls":"bg"}],"3m":[{"name":"UK · Whitening Kits - SP - Manual","type":"Sponsored Products","spend":"£1,223","sales":"£1,306","acos":"93.6%","acosCls":"br","roas":"1.07×","cpc":"£1.01","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Manual","type":"Sponsored Products","spend":"£1,023","sales":"£2,219","acos":"46.1%","acosCls":"ba","roas":"2.17×","cpc":"£0.87","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Auto","type":"Sponsored Products","spend":"£673","sales":"£716","acos":"94.0%","acosCls":"br","roas":"1.06×","cpc":"£0.32","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - PAT","type":"Sponsored Products","spend":"£551","sales":"£1,374","acos":"40.1%","acosCls":"ba","roas":"2.49×","cpc":"£0.77","status":"Active","statusCls":"bg"},{"name":"UK · Contours Rx Brand Banner","type":"Sponsored Brands","spend":"£512","sales":"£1,625","acos":"31.5%","acosCls":"ba","roas":"3.17×","cpc":"£0.56","status":"Active","statusCls":"bg"},{"name":"UK · Lids by Design - SP - Branded Manual","type":"Sponsored Products","spend":"£349","sales":"£3,709","acos":"9.4%","acosCls":"bg","roas":"10.63×","cpc":"£0.89","status":"Active","statusCls":"bg"},{"name":"UK · Focus keywords - SP - KB_0 Manual","type":"Sponsored Products","spend":"£304","sales":"£314","acos":"97.1%","acosCls":"br","roas":"1.03×","cpc":"£1.18","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Grow Bundle - TDS - SP - Manual - f1gc7tup","type":"Sponsored Products","spend":"£268","sales":"£168","acos":"159.1%","acosCls":"br","roas":"0.63×","cpc":"£0.83","status":"Paused","statusCls":"ba"},{"name":"UK · Newnique Brand Defense - SP - Default Manual","type":"Sponsored Products","spend":"£263","sales":"£680","acos":"38.7%","acosCls":"ba","roas":"2.59×","cpc":"£0.80","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Organic AUTO","type":"Sponsored Products","spend":"£224","sales":"£103","acos":"216.7%","acosCls":"br","roas":"0.46×","cpc":"£0.88","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Organic Hair Oil - SP - Manual","type":"Sponsored Products","spend":"£194","sales":"£195","acos":"99.7%","acosCls":"br","roas":"1.00×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - SP - Manual","type":"Sponsored Products","spend":"£193","sales":"£341","acos":"56.5%","acosCls":"ba","roas":"1.77×","cpc":"£0.28","status":"Active","statusCls":"bg"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Auto","type":"Sponsored Products","spend":"£180","sales":"£164","acos":"109.4%","acosCls":"br","roas":"0.91×","cpc":"£0.95","status":"Active","statusCls":"bg"},{"name":"UK · Research - Universal Campaign - SP - Auto","type":"Sponsored Products","spend":"£168","sales":"£118","acos":"142.5%","acosCls":"br","roas":"0.70×","cpc":"£0.65","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Grow Bundle - TDS - SP - Auto - f1gc7tup","type":"Sponsored Products","spend":"£148","sales":"£125","acos":"118.1%","acosCls":"br","roas":"0.85×","cpc":"£0.59","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Organic Hair Oil - SP - Auto","type":"Sponsored Products","spend":"£146","sales":"£74","acos":"197.0%","acosCls":"br","roas":"0.51×","cpc":"£0.74","status":"Paused","statusCls":"ba"},{"name":"UK · Newnique Serum Bundle - OHAS - SP - Manual","type":"Sponsored Products","spend":"£123","sales":"£102","acos":"120.2%","acosCls":"br","roas":"0.83×","cpc":"£0.91","status":"Active","statusCls":"bg"},{"name":"USA · NWN Serums - SP - Manual","type":"Sponsored Products","spend":"£118","sales":"£56","acos":"211.0%","acosCls":"br","roas":"0.47×","cpc":"£1.04","status":"Paused","statusCls":"ba"},{"name":"UK · NWN - Organic Hair Oil - SP - PAT","type":"Sponsored Products","spend":"£105","sales":"£44","acos":"237.0%","acosCls":"br","roas":"0.42×","cpc":"£0.78","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Manual","type":"Sponsored Products","spend":"£94","sales":"£224","acos":"42.1%","acosCls":"ba","roas":"2.38×","cpc":"£0.71","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - PAT","type":"Sponsored Products","spend":"£77","sales":"£138","acos":"55.6%","acosCls":"ba","roas":"1.80×","cpc":"£0.46","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Manual","type":"Sponsored Products","spend":"£72","sales":"£188","acos":"38.2%","acosCls":"ba","roas":"2.62×","cpc":"£1.11","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Branded Pat","type":"Sponsored Products","spend":"£71","sales":"£284","acos":"25.0%","acosCls":"bg","roas":"3.99×","cpc":"£0.73","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Manual","type":"Sponsored Products","spend":"£61","sales":"£42","acos":"146.4%","acosCls":"br","roas":"0.68×","cpc":"£0.66","status":"Active","statusCls":"bg"},{"name":"UK · Teeth Whitening Strips - SP - Auto","type":"Sponsored Products","spend":"£53","sales":"£65","acos":"80.4%","acosCls":"br","roas":"1.24×","cpc":"£0.83","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - PAT","type":"Sponsored Products","spend":"£51","sales":"£40","acos":"128.5%","acosCls":"br","roas":"0.78×","cpc":"£0.74","status":"Active","statusCls":"bg"},{"name":"UK · NWN - Hair Exfoliator - SP - Auto","type":"Sponsored Products","spend":"£45","sales":"£73","acos":"61.8%","acosCls":"br","roas":"1.62×","cpc":"£0.49","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Auto","type":"Sponsored Products","spend":"£43","sales":"£77","acos":"55.2%","acosCls":"ba","roas":"1.81×","cpc":"£0.36","status":"Active","statusCls":"bg"},{"name":"UK · HYDRTE Travel Bottles - TDS - SP - PAT - 5qfzel21","type":"Sponsored Products","spend":"£39","sales":"£98","acos":"39.9%","acosCls":"ba","roas":"2.51×","cpc":"£0.32","status":"Active","statusCls":"bg"},{"name":"UK · Mixed Re-targeting - TDS - SD - Advertised Products Views Remarketing - jtd92kxi","type":"Sponsored Display","spend":"£39","sales":"£10","acos":"388.7%","acosCls":"br","roas":"0.26×","cpc":"£0.34","status":"Paused","statusCls":"ba"},{"name":"UK · Research - Universal Campaign - SP - Manual","type":"Sponsored Products","spend":"£36","sales":"£93","acos":"38.9%","acosCls":"ba","roas":"2.57×","cpc":"£0.77","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Advanced","type":"Sponsored Products","spend":"£30","sales":"£16","acos":"194.5%","acosCls":"br","roas":"0.51×","cpc":"£0.69","status":"Paused","statusCls":"ba"},{"name":"UK · Lilibeth 3pk Clearance - Aged Stock (LBCM ADPBC LWLC) - SP - Default Manual","type":"Sponsored Products","spend":"£18","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.63","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Winners (B00NNPLTBI B00Y4O7BR8 B00Y4NZQ30) - SP - Default Manual","type":"Sponsored Products","spend":"£15","sales":"£66","acos":"22.9%","acosCls":"bg","roas":"4.37×","cpc":"£1.07","status":"Active","statusCls":"bg"},{"name":"UK · Lilibeth Brow Shapers - SP - Manual","type":"Sponsored Products","spend":"£15","sales":"£13","acos":"112.9%","acosCls":"br","roas":"0.89×","cpc":"£0.38","status":"Active","statusCls":"bg"},{"name":"UK · Whitening Kits - TDS - SP - Auto - 7h159l9w","type":"Sponsored Products","spend":"£13","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.43","status":"Paused","statusCls":"ba"},{"name":"UK · Lids by Design - SP - Branded Pat","type":"Sponsored Products","spend":"£10","sales":"£131","acos":"7.7%","acosCls":"bg","roas":"12.91×","cpc":"£0.48","status":"Active","statusCls":"bg"},{"name":"USA · NWN - Scalp Exfoliant AUTO","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.23","status":"Paused","statusCls":"ba"},{"name":"UK · Organic Growth - SP - KB_0 Manual","type":"Sponsored Products","spend":"£2","sales":"£0","acos":"—","acosCls":"bb","roas":"0.00×","cpc":"£0.50","status":"Active","statusCls":"bg"}]},"campaignMixByPeriod":{"mtd":{"all":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":88.7,"sales":"£3,724","acos":"38.9%"},{"name":"Sponsored Brands","color":"#9caf78","pct":11.3,"sales":"£476","acos":"28.9%"}]},"uk":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":88.7,"sales":"£3,724","acos":"38.8%"},{"name":"Sponsored Brands","color":"#9caf78","pct":11.3,"sales":"£476","acos":"28.9%"}]},"usa":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£0","acos":"n/a"}]}},"may":{"all":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.9,"sales":"£4,787","acos":"48.3%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.1,"sales":"£537","acos":"35.7%"}]},"uk":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.8,"sales":"£4,713","acos":"45.4%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.2,"sales":"£537","acos":"35.7%"}]},"usa":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£74","acos":"233.7%"}]}},"3m":{"all":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89.1,"sales":"£13,357","acos":"52.4%"},{"name":"Sponsored Brands","color":"#9caf78","pct":10.8,"sales":"£1,625","acos":"31.5%"},{"name":"Sponsored Display","color":"#e8a87c","pct":0.1,"sales":"£10","acos":"388.7%"}]},"uk":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":89,"sales":"£13,182","acos":"50.3%"},{"name":"Sponsored Brands","color":"#9caf78","pct":11,"sales":"£1,625","acos":"31.5%"},{"name":"Sponsored Display","color":"#e8a87c","pct":0.1,"sales":"£10","acos":"388.7%"}]},"usa":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£175","acos":"214.2%"}]}}}},"chartsByPeriod":{"mtd":{"months":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","","","","19 Dec"],"grain":"day","subtitle":"Daily · 1–19 Dec","rev":{"all":[487,392,417,489,651,558,476,536,713,562,347,525,492,642,760,628,439,1023,837],"uk":[487,392,378,489,645,558,476,536,673,507,340,525,492,622,760,628,439,988,747],"irl":[0,0,39,0,0,0,0,0,40,55,0,0,0,0,0,0,0,35,89],"usa":[0,0,0,0,7,0,0,0,0,0,7,0,0,20,0,0,0,0,0]},"adSpend":{"all":[97,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100],"uk":[92,80,87,68,68,82,69,69,78,83,74,66,120,81,90,92,100,85,100],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"adSales":{"all":[189,178,217,196,184,233,116,90,270,176,228,198,311,282,271,211,219,379,252],"uk":[189,178,217,196,184,233,116,90,270,176,228,198,311,282,271,211,219,379,252],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"adTacos":{"all":[19.9,20.4,20.9,13.9,10.4,14.6,14.5,12.9,11,14.7,21.3,12.5,24.4,12.6,11.9,14.6,22.7,8.3,11.9],"uk":[18.8,20.4,23.1,13.9,10.5,14.6,14.5,12.9,11.7,16.3,21.7,12.5,24.4,13,11.9,14.6,22.7,8.6,13.4],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},"may":{"months":["1 Nov","","","","","6 Nov","","","","","11 Nov","","","","","16 Nov","","","","","21 Nov","","","","","","","","","30 Nov"],"grain":"day","subtitle":"Daily · Nov 2026","rev":{"all":[600,361,452,141,441,553,288,576,248,435,300,1015,694,553,363,298,280,335,364,619,425,549,535,306,527,490,547,685,622,476],"uk":[600,361,444,141,441,553,288,576,209,435,300,1015,694,553,363,298,234,312,327,619,419,549,535,306,514,453,528,630,610,457],"irl":[0,0,0,0,0,0,0,0,39,0,0,0,0,0,0,0,35,0,37,0,0,0,0,0,0,37,0,55,0,13],"usa":[0,0,8,0,0,0,0,0,0,0,0,0,0,0,0,0,12,23,0,0,6,0,0,0,13,0,19,0,13,6]},"adSpend":{"all":[70,64,37,65,63,62,72,89,86,76,69,102,82,92,98,73,74,110,79,79,95,105,82,99,93,100,106,97,99,84],"uk":[68,63,37,64,62,59,67,82,78,64,59,91,78,83,91,65,68,104,74,73,87,98,79,94,88,96,102,89,90,77],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[2,1,0,1,1,4,5,7,8,12,10,10,4,9,7,8,6,5,5,5,8,7,3,5,5,4,4,8,9,8]},"adSales":{"all":[130,82,109,39,196,186,113,299,171,170,202,562,129,262,130,109,89,198,113,149,143,237,209,229,68,264,259,157,180,139],"uk":[130,82,109,39,196,186,113,299,160,170,202,562,129,262,130,109,89,176,113,149,137,225,209,229,62,264,253,157,174,133],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,11,0,0,0,0,0,0,0,0,22,0,0,6,12,0,0,6,0,6,0,6,6]},"adTacos":{"all":[11.6,17.7,8.2,46.4,14.4,11.3,25,15.4,34.6,17.4,22.9,10,11.8,16.7,26.9,24.4,26.5,32.8,21.8,12.7,22.3,19.1,15.3,32.4,17.7,20.5,19.4,14.1,16,17.7],"uk":[11.4,17.4,8.3,45.4,14.1,10.6,23.3,14.3,37.4,14.7,19.7,9,11.2,14.9,25,21.9,28.9,33.4,22.6,11.9,20.8,17.8,14.7,30.7,17.2,21.2,19.2,14.1,14.8,16.8],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,55.6,23.6,0,0,124.3,0,0,0,36.9,0,23.4,0,72.1,124.2]}},"3m":{"months":["1 Sep","","15 Sep","","29 Sep","","13 Oct","","27 Oct","","10 Nov","","24 Nov"],"grain":"week","subtitle":"Weekly · Sep–Nov 2026","rev":{"all":[2486,3542,2390,3234,3281,2641,2366,2431,2806,2699,3659,3107,3653],"uk":[2458,3389,2373,3099,3169,2558,2349,2423,2744,2652,3659,2994,3498],"irl":[0,76,0,68,69,66,0,0,39,39,0,72,105],"usa":[28,77,17,67,43,17,17,8,23,8,0,40,50]},"adSpend":{"all":[736,710,630,646,594,422,522,464,458,475,591,624,679],"uk":[728,647,562,592,594,422,522,463,446,449,531,583,636],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[8,63,68,53,0,0,0,1,12,25,60,41,43]},"adSales":{"all":[1195,1442,807,1232,1315,1087,1078,985,740,1114,1564,1138,1296],"uk":[1195,1403,775,1201,1315,1087,1078,985,740,1103,1564,1098,1273],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,39,31,31,0,0,0,0,0,11,0,39,23]},"adTacos":{"all":[29.6,20,26.3,20,18.1,16,22.1,19.1,16.3,17.6,16.1,20.1,18.6],"uk":[29.6,19.1,23.7,19.1,18.7,16.5,22.2,19.1,16.2,16.9,14.5,19.5,18.2],"irl":[0,0,0,0,0,0,0,0,0,0,0,0,0],"usa":[28.3,81.6,408.4,79.6,0,0,0,12.9,53.3,318,0,100.6,85.7]}},"6m":{"months":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"grain":"month","subtitle":"Monthly · YTD 2026","rev":{"all":[16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078],"uk":[15798,14104,17458,12839,15290,14079,13122,17869,12315,11287,13764],"irl":[204,241,385,349,481,224,356,233,214,105,216],"usa":[0,0,0,0,0,644,714,451,197,99,99]},"adSpend":{"all":[3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502],"uk":[3241,2960,3159,2405,3201,2988,2553,2714,2704,2142,2330],"irl":[0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,29,74,3,192,11,172]},"adSales":{"all":[9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324],"uk":[9757,8646,9579,6987,7637,6181,5672,7021,4911,4656,5251],"irl":[0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,55,0,101,0,74]},"adTacos":{"all":[20.3,20.6,17.7,18.2,20.3,20.2,18.5,14.6,22.8,18.7,17.8],"uk":[20.5,21,18.1,18.7,20.9,21.2,19.5,15.2,22,19,16.9],"irl":[0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,4.5,10.4,0.6,97.5,10.8,174.2]}},"12m":{"months":["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],"grain":"month","subtitle":"Monthly · Last 12 Months","rev":{"all":[15051,16002,14345,17843,13187,15771,14947,14192,18552,12726,11491,14078],"uk":[14719,15798,14104,17458,12839,15290,14079,13122,17869,12315,11287,13764],"irl":[332,204,241,385,349,481,224,356,233,214,105,216],"usa":[0,0,0,0,0,0,644,714,451,197,99,99]},"adSpend":{"all":[2069,3241,2960,3159,2405,3201,3018,2627,2717,2896,2152,2502],"uk":[2069,3241,2960,3159,2405,3201,2988,2553,2714,2704,2142,2330],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,29,74,3,192,11,172]},"adSales":{"all":[6579,9757,8646,9579,6987,7637,6181,5727,7021,5013,4656,5324],"uk":[6579,9757,8646,9579,6987,7637,6181,5672,7021,4911,4656,5251],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,0,55,0,101,0,74]},"adTacos":{"all":[13.7,20.3,20.6,17.7,18.2,20.3,20.2,18.5,14.6,22.8,18.7,17.8],"uk":[14.1,20.5,21,18.1,18.7,20.9,21.2,19.5,15.2,22,19,16.9],"irl":[0,0,0,0,0,0,0,0,0,0,0,0],"usa":[0,0,0,0,0,0,4.5,10.4,0.6,97.5,10.8,174.2]}}},"inventory":{"kpis":[{"bar":"amber","lbl":"In Stock","val":"44","dCls":"df","d":"products · 2 OOS","s":"stock as of 20 Dec"},{"bar":"#404935","lbl":"Units on Hand","val":"1,259","dCls":"df","d":"FBA + FBM total","s":"across 44 products"},{"bar":"red","lbl":"Stock-up Watch","val":"11","dCls":"df","dColor":"red","d":"OOS or under 30 days cover","s":"lowest cover ~2 days (Lids by Design 8mm)"},{"bar":"red","lbl":"Out of Stock","val":"2","dCls":"dd","d":"selling products","s":"sold in the last 6 months"}],"stock":[{"dot":"dr","name":"Hydrte Bottle Black","note":"B0CHYNZMXR · UK IRL · out of stock since 2 Dec","units":"0 units","days":"OOS","unitsColor":"red","daysColor":"red"},{"dot":"dr","name":"Lids by Design 6mm-2pack","note":"B0C12KT8L6 · UK IRL · out of stock since 11 Dec","units":"0 units","days":"OOS","unitsColor":"red","daysColor":"red"},{"dot":"dr","name":"Lids by Design 8mm","note":"B07Y2P3THB · UK IRL · sold 27 in 30 days","units":"2 units","days":"~2 days","unitsColor":"red"},{"dot":"dr","name":"Whitening Kit","note":"B08SCS43Q1 · UK IRL · sold 62 in 30 days","units":"24 units","days":"~12 days","unitsColor":"red"},{"dot":"da","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · UK IRL · sold 65 in 30 days","units":"32 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Lilibeth 2 Pack Aqua","note":"B00NNPLTBI · UK IRL · sold 22 in 30 days","units":"11 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · UK IRL · sold 22 in 30 days","units":"11 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Lids by Design 5mm","note":"B018EHTG5K · UK IRL · sold 30 in 30 days","units":"17 units","days":"~17 days","unitsColor":"amber"},{"dot":"da","name":"Hydrte Bottle Grey","note":"B0CHYT2KTC · UK IRL · sold 29 in 30 days","units":"17 units","days":"~18 days","unitsColor":"amber"},{"dot":"da","name":"Lids by Design Assortment","note":"B0FYR8DQ2G · UK IRL · sold 93 in 30 days","units":"65 units","days":"~21 days","unitsColor":"amber"},{"dot":"da","name":"Lilibeth 3 Pack Aqua/Paisley/Lavender","note":"B0DJRRG5PN · UK IRL · sold 8 in 30 days","units":"7 units","days":"~26 days","unitsColor":"amber"},{"dot":"dg","name":"Lids by Design 4mm","note":"B08MJ1PSXN · UK IRL · sold 55 in 30 days","units":"68 units","days":"~37 days"}],"restock":[{"level":"red","title":"Hydrte Bottle Black — UK IRL — stock-up now","sub":"B0CHYNZMXR · out of stock since 2 Dec · sold 51 in the 90 days before"},{"level":"red","title":"Lids by Design 6mm-2pack — UK IRL — stock-up now","sub":"B0C12KT8L6 · out of stock since 11 Dec · sold 15 in the 90 days before"},{"level":"red","title":"Lids by Design 8mm — UK IRL — stock-up this week","sub":"B07Y2P3THB · ~2 days cover · 2 units · selling 27/30 days"},{"level":"red","title":"Whitening Kit — UK IRL — stock-up this week","sub":"B08SCS43Q1 · ~12 days cover · 24 units · selling 62/30 days"},{"level":"amber","title":"Newnique Organic Hair Oil — UK IRL — stock-up soon","sub":"B0F8QQ4M2G · ~15 days cover · 32 units · selling 65/30 days"},{"level":"amber","title":"Lilibeth 2 Pack Aqua — UK IRL — stock-up soon","sub":"B00NNPLTBI · ~15 days cover · 11 units · selling 22/30 days"},{"level":"amber","title":"Newnique Hair Loss Serum — UK IRL — stock-up soon","sub":"B0F8QQGM8Y · ~15 days cover · 11 units · selling 22/30 days"},{"level":"amber","title":"Lids by Design 5mm — UK IRL — stock-up soon","sub":"B018EHTG5K · ~17 days cover · 17 units · selling 30/30 days"},{"level":"amber","title":"Hydrte Bottle Grey — UK IRL — stock-up soon","sub":"B0CHYT2KTC · ~18 days cover · 17 units · selling 29/30 days"},{"level":"amber","title":"Lids by Design Assortment — UK IRL — stock-up soon","sub":"B0FYR8DQ2G · ~21 days cover · 65 units · selling 93/30 days"},{"level":"amber","title":"Lilibeth 3 Pack Aqua/Paisley/Lavender — UK IRL — stock-up soon","sub":"B0DJRRG5PN · ~26 days cover · 7 units · selling 8/30 days"}],"kpisByMarket":{"uk":[{"bar":"amber","lbl":"In Stock","val":"40","dCls":"df","d":"products · 2 OOS","s":"stock as of 21 Dec"},{"bar":"#404935","lbl":"Units on Hand","val":"1,043","dCls":"df","d":"FBA + FBM total","s":"across 40 products"},{"bar":"red","lbl":"Stock-up Watch","val":"11","dCls":"df","dColor":"red","d":"OOS or under 30 days cover","s":"lowest cover ~2 days (Lids by Design 8mm)"},{"bar":"red","lbl":"Out of Stock","val":"2","dCls":"dd","d":"selling products","s":"sold in the last 6 months"}],"irl":[{"bar":"amber","lbl":"In Stock","val":"40","dCls":"df","d":"products · 2 OOS","s":"stock as of 21 Dec"},{"bar":"#404935","lbl":"Units on Hand","val":"1,043","dCls":"df","d":"FBA + FBM total","s":"across 40 products"},{"bar":"red","lbl":"Stock-up Watch","val":"11","dCls":"df","dColor":"red","d":"OOS or under 30 days cover","s":"lowest cover ~2 days (Lids by Design 8mm)"},{"bar":"red","lbl":"Out of Stock","val":"2","dCls":"dd","d":"selling products","s":"sold in the last 6 months"}],"usa":[{"bar":"green","lbl":"In Stock","val":"4","dCls":"du","d":"products · 0 OOS","s":"stock as of 20 Dec"},{"bar":"#404935","lbl":"Units on Hand","val":"216","dCls":"df","d":"FBA total","s":"across 4 products"},{"bar":"green","lbl":"Stock-up Watch","val":"0","dCls":"du","d":"none flagged","s":"lowest cover ~135 days (Newnique Organic Hair Oil)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}]},"stockByMarket":{"uk":[{"dot":"dr","name":"Hydrte Bottle Black","note":"B0CHYNZMXR · UK IRL · out of stock since 2 Dec","units":"0 units","days":"OOS","unitsColor":"red","daysColor":"red"},{"dot":"dr","name":"Lids by Design 6mm-2pack","note":"B0C12KT8L6 · UK IRL · out of stock since 11 Dec","units":"0 units","days":"OOS","unitsColor":"red","daysColor":"red"},{"dot":"dr","name":"Lids by Design 8mm","note":"B07Y2P3THB · UK IRL · sold 27 in 30 days","units":"2 units","days":"~2 days","unitsColor":"red"},{"dot":"dr","name":"Whitening Kit","note":"B08SCS43Q1 · UK IRL · sold 62 in 30 days","units":"24 units","days":"~12 days","unitsColor":"red"},{"dot":"da","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · UK IRL · sold 65 in 30 days","units":"32 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Lilibeth 2 Pack Aqua","note":"B00NNPLTBI · UK IRL · sold 22 in 30 days","units":"11 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · UK IRL · sold 22 in 30 days","units":"11 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Lids by Design 5mm","note":"B018EHTG5K · UK IRL · sold 30 in 30 days","units":"17 units","days":"~17 days","unitsColor":"amber"},{"dot":"da","name":"Hydrte Bottle Grey","note":"B0CHYT2KTC · UK IRL · sold 29 in 30 days","units":"17 units","days":"~18 days","unitsColor":"amber"},{"dot":"da","name":"Lids by Design Assortment","note":"B0FYR8DQ2G · UK IRL · sold 93 in 30 days","units":"65 units","days":"~21 days","unitsColor":"amber"},{"dot":"da","name":"Lilibeth 3 Pack Aqua/Paisley/Lavender","note":"B0DJRRG5PN · UK IRL · sold 8 in 30 days","units":"7 units","days":"~26 days","unitsColor":"amber"},{"dot":"dg","name":"Lids by Design 4mm","note":"B08MJ1PSXN · UK IRL · sold 55 in 30 days","units":"68 units","days":"~37 days"}],"irl":[{"dot":"dr","name":"Hydrte Bottle Black","note":"B0CHYNZMXR · UK IRL · out of stock since 2 Dec","units":"0 units","days":"OOS","unitsColor":"red","daysColor":"red"},{"dot":"dr","name":"Lids by Design 6mm-2pack","note":"B0C12KT8L6 · UK IRL · out of stock since 11 Dec","units":"0 units","days":"OOS","unitsColor":"red","daysColor":"red"},{"dot":"dr","name":"Lids by Design 8mm","note":"B07Y2P3THB · UK IRL · sold 27 in 30 days","units":"2 units","days":"~2 days","unitsColor":"red"},{"dot":"dr","name":"Whitening Kit","note":"B08SCS43Q1 · UK IRL · sold 62 in 30 days","units":"24 units","days":"~12 days","unitsColor":"red"},{"dot":"da","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · UK IRL · sold 65 in 30 days","units":"32 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Lilibeth 2 Pack Aqua","note":"B00NNPLTBI · UK IRL · sold 22 in 30 days","units":"11 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · UK IRL · sold 22 in 30 days","units":"11 units","days":"~15 days","unitsColor":"amber"},{"dot":"da","name":"Lids by Design 5mm","note":"B018EHTG5K · UK IRL · sold 30 in 30 days","units":"17 units","days":"~17 days","unitsColor":"amber"},{"dot":"da","name":"Hydrte Bottle Grey","note":"B0CHYT2KTC · UK IRL · sold 29 in 30 days","units":"17 units","days":"~18 days","unitsColor":"amber"},{"dot":"da","name":"Lids by Design Assortment","note":"B0FYR8DQ2G · UK IRL · sold 93 in 30 days","units":"65 units","days":"~21 days","unitsColor":"amber"},{"dot":"da","name":"Lilibeth 3 Pack Aqua/Paisley/Lavender","note":"B0DJRRG5PN · UK IRL · sold 8 in 30 days","units":"7 units","days":"~26 days","unitsColor":"amber"},{"dot":"dg","name":"Lids by Design 4mm","note":"B08MJ1PSXN · UK IRL · sold 55 in 30 days","units":"68 units","days":"~37 days"}],"usa":[{"dot":"dg","name":"Newnique Organic Hair Oil","note":"B0F8QQ4M2G · USA · sold 8 in 30 days","units":"36 units","days":"~135 days"},{"dot":"dg","name":"Newnique Scalp Exfoliant","note":"B0F8QLYNMQ · USA · sold 5 in 30 days","units":"56 units","days":"~336 days"},{"dot":"dg","name":"Newnique Advanced Hair Serum","note":"B0F8QMT775 · USA · sold 1 in 30 days","units":"65 units","days":"~1,950 days"},{"dot":"dg","name":"Newnique Hair Loss Serum","note":"B0F8QQGM8Y · USA · sold 0 in 30 days","units":"59 units","days":"—"}]},"restockByMarket":{"uk":[{"level":"red","title":"Hydrte Bottle Black — stock-up now","sub":"B0CHYNZMXR · out of stock since 2 Dec · sold 51 in the 90 days before"},{"level":"red","title":"Lids by Design 6mm-2pack — stock-up now","sub":"B0C12KT8L6 · out of stock since 11 Dec · sold 15 in the 90 days before"},{"level":"red","title":"Lids by Design 8mm — stock-up this week","sub":"B07Y2P3THB · ~2 days cover · 2 units · selling 27/30 days"},{"level":"red","title":"Whitening Kit — stock-up this week","sub":"B08SCS43Q1 · ~12 days cover · 24 units · selling 62/30 days"},{"level":"amber","title":"Newnique Organic Hair Oil — stock-up soon","sub":"B0F8QQ4M2G · ~15 days cover · 32 units · selling 65/30 days"},{"level":"amber","title":"Lilibeth 2 Pack Aqua — stock-up soon","sub":"B00NNPLTBI · ~15 days cover · 11 units · selling 22/30 days"},{"level":"amber","title":"Newnique Hair Loss Serum — stock-up soon","sub":"B0F8QQGM8Y · ~15 days cover · 11 units · selling 22/30 days"},{"level":"amber","title":"Lids by Design 5mm — stock-up soon","sub":"B018EHTG5K · ~17 days cover · 17 units · selling 30/30 days"},{"level":"amber","title":"Hydrte Bottle Grey — stock-up soon","sub":"B0CHYT2KTC · ~18 days cover · 17 units · selling 29/30 days"},{"level":"amber","title":"Lids by Design Assortment — stock-up soon","sub":"B0FYR8DQ2G · ~21 days cover · 65 units · selling 93/30 days"},{"level":"amber","title":"Lilibeth 3 Pack Aqua/Paisley/Lavender — stock-up soon","sub":"B0DJRRG5PN · ~26 days cover · 7 units · selling 8/30 days"}],"irl":[{"level":"red","title":"Hydrte Bottle Black — stock-up now","sub":"B0CHYNZMXR · out of stock since 2 Dec · sold 51 in the 90 days before"},{"level":"red","title":"Lids by Design 6mm-2pack — stock-up now","sub":"B0C12KT8L6 · out of stock since 11 Dec · sold 15 in the 90 days before"},{"level":"red","title":"Lids by Design 8mm — stock-up this week","sub":"B07Y2P3THB · ~2 days cover · 2 units · selling 27/30 days"},{"level":"red","title":"Whitening Kit — stock-up this week","sub":"B08SCS43Q1 · ~12 days cover · 24 units · selling 62/30 days"},{"level":"amber","title":"Newnique Organic Hair Oil — stock-up soon","sub":"B0F8QQ4M2G · ~15 days cover · 32 units · selling 65/30 days"},{"level":"amber","title":"Lilibeth 2 Pack Aqua — stock-up soon","sub":"B00NNPLTBI · ~15 days cover · 11 units · selling 22/30 days"},{"level":"amber","title":"Newnique Hair Loss Serum — stock-up soon","sub":"B0F8QQGM8Y · ~15 days cover · 11 units · selling 22/30 days"},{"level":"amber","title":"Lids by Design 5mm — stock-up soon","sub":"B018EHTG5K · ~17 days cover · 17 units · selling 30/30 days"},{"level":"amber","title":"Hydrte Bottle Grey — stock-up soon","sub":"B0CHYT2KTC · ~18 days cover · 17 units · selling 29/30 days"},{"level":"amber","title":"Lids by Design Assortment — stock-up soon","sub":"B0FYR8DQ2G · ~21 days cover · 65 units · selling 93/30 days"},{"level":"amber","title":"Lilibeth 3 Pack Aqua/Paisley/Lavender — stock-up soon","sub":"B0DJRRG5PN · ~26 days cover · 7 units · selling 8/30 days"}],"usa":[{"level":"green","title":"No stock-up needed","sub":"every selling product has 30+ days of cover · stock as of 20 Dec"}]}}}; D.sections = D.sections || {};
  Object.keys(S).forEach(function (sec) { var T = D.sections[sec] = D.sections[sec] || {};
    Object.keys(S[sec]).forEach(function (k) { T[k] = /ByPeriod$/.test(k) ? Object.assign(T[k] || {}, S[sec][k]) : S[sec][k]; }); });
  D.warehouse = {"asOf":"2026-12-19","productsTo":null,"adsApiFrom":"2026-07-26","builtAt":"2026-12-21T19:50:26.962Z","source":"TDS Data Warehouse (BigQuery amazon_ads)"}; })();
/* WAREHOUSE-END */
