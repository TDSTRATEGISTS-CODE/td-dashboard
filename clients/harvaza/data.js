/* Harvaza Ltd (Bervera) — client data. Loaded as window.DASHBOARD_DATA.
   Static Year-1 forecast (Jun 2026 – May 2027), baked from the founder model. The shell reads
   `sections.founder` to render the four founder pages. Amazon pages show the maintenance stub.
   When live data arrives: UK Amazon actuals (MCP) overlay the monthly P&L + stock; the Google
   Sheet supplies forecast/budgets; Shopify adds a channel section. Keep this shape stable.
   Monthly Amazon rebake: November 2026, MerchantSpring pulled 2026-12-05 (P&L, product portfolio, product
   groups, Buy Box, revTrend). Headline actuals + inventory come from the daily WAREHOUSE block at the end. */
window.DASHBOARD_DATA = {

  // Minimal date-range entry so the shell's switchDateRange paints the topbar + sidebar chips.
  // Founder KPIs are rendered from sections.founder, not from these fields.
  dateRanges: {
    // Amazon ACTUALS lenses. Since 30 Nov 2026 the headline actuals in every period (rev, spend, TACoS, ROAS,
    // AOV, mktRows, rev/ad/revBreak charts, sec.overviewActuals/products/advertising) are rebuilt DAILY from the
    // TDS Data Warehouse — see the WAREHOUSE block at the end of this file, which wins over the literals below.
    // The headline literals below are the last hand-baked fallback (October 2026) and are no longer refreshed.
    // The monthly rebake (2026-12-05, target November 2026) owns only sec.pnl on 3m/6m here; see sections.pnl.
    // 3m sec.pnl = Sep+Oct+Nov getStoreProfitAndLoss (accrual, Europe/London) pulled per month 2026-12-05
    // (Oct unchanged vs last bake; Sep UK £1,406.41 / US $289.33). 6m sec.pnl = the previously baked Jan–Oct
    // literals + November exact. Units/orders in the P&L metrics rows use the warehouse figures (same basis as
    // the Products page). Chip totals: UK £ and US $ are never summed.
    may: {
      label: 'Last Month · October 2026', shortLabel: 'October 2026',
      rev: '£1,716', revD: '▲ vs £1,469 Sep', revC: 'du', revS: 'Amazon UK actual',
      spend: '£474', spendD: 'October 2026', spendC: 'df', spendS: 'ACOS 48.8%',
      tacosAd: '27.6%', tacosAdD: 'October', tacosAdC: 'df', tacosAdS: '£474 spend',
      roasAd: '2.05×', roasAdD: 'October', roasAdC: 'df', roasAdS: '£973 ad sales',
      aov: '£21.73', aovD: '▼ vs £31.26 Sep', aovC: 'dd', aovS: 'UK · 79 orders',
      mktRows: [
        ['UK', 'gb', '£0', '£474', 'br', '▲ no budget', '£1,716', 'ba', '27.6%'],
        ['US', 'us', '$0', '$0',   'bg', '—',            '$390', 'bg', '—'],
        ['Total', '', '£0', '£474', 'br', '▲ over', '£1,716', 'ba', '27.6%']
      ],
      adChart: { max: 500, yTicks: ['£500','£375','£250','£125','£0'], xLabels: ['May','Jun','Jul','Aug','Sep','Oct'], xHighlight: '#2C3420', series: [{ values: [0,0,110,228,191,474], color: '#2C3420', area: true, main: true }], legend: [{ name: 'Ad Spend', color: '#2C3420' }] },
      revBreakChart: { max: 2000, yTicks: ['£2k','£1.5k','£1k','£0.5k','£0'], xLabels: ['Oct'], series: [{ color: '#2C3420', values: [973] }, { color: '#a7ab90', values: [700] }], legend: [{ name: 'Ad sales', color: '#2C3420' }, { name: 'Organic', color: '#a7ab90' }] }
    },
    '3m': {
      label: 'Last 3 Months · Aug–Oct 2026', shortLabel: 'Aug–Oct 2026',
      rev: '£4,532', revD: '3-month actuals', revC: 'df', revS: 'Amazon UK actual',
      spend: '£894', spendD: 'Aug–Oct', spendC: 'df', spendS: 'ACOS 43.3%',
      tacosAd: '19.7%', tacosAdD: 'Aug–Oct', tacosAdC: 'df', tacosAdS: '£894 spend',
      roasAd: '2.31×', roasAdD: 'Aug–Oct', roasAdC: 'df', roasAdS: '£2,066 ad sales',
      aov: '£27.47', aovD: '3-month avg', aovC: 'df', aovS: 'UK · 165 orders',
      mktRows: [
        ['UK', 'gb', '£0', '£894', 'br', '▲ no budget', '£4,532', 'ba', '19.7%'],
        ['US', 'us', '$0', '$0',   'bg', '—',            '$1,262', 'bg', '—'],
        ['Total', '', '£0', '£894', 'br', '▲ over', '£4,532', 'ba', '19.7%']
      ],
      adChart: { max: 500, yTicks: ['£500','£375','£250','£125','£0'], xLabels: ['May','Jun','Jul','Aug','Sep','Oct'], xHighlight: '#2C3420', series: [{ values: [0,0,110,228,191,474], color: '#2C3420', area: true, main: true }], legend: [{ name: 'Ad Spend', color: '#2C3420' }] },
      revBreakChart: { max: 2000, yTicks: ['£2k','£1.5k','£1k','£0.5k','£0'], xLabels: ['Aug','Sep','Oct'], series: [{ color: '#2C3420', values: [627,466,973] }, { color: '#a7ab90', values: [694,941,700] }], legend: [{ name: 'Ad sales', color: '#2C3420' }, { name: 'Organic', color: '#a7ab90' }] },
      sec: {
        overviewActuals: {
          kpis: [
            { bar: '#2C3420', lbl: 'UK Sales', val: '£4,532', dCls: 'df', d: '3-month actuals', s: 'Amazon UK' },
            { bar: '#1e4fa0', lbl: 'US Sales', val: '$1,262', dCls: 'df', d: '3-month actuals', s: 'Amazon US' },
            { bar: '#3B6D11', lbl: 'Orders',   val: '233', dCls: 'df', d: 'UK 165 · US 68', s: 'Aug–Oct' },
            { bar: '#C8A84B', lbl: 'Units',    val: '254', dCls: 'df', d: 'UK 182 · US 72', s: 'Aug–Oct' }
          ],
          cvr: [
            { label: 'Amazon UK', flag: 'gb', pct: 9, valText: '9.4%', color: 'green' },
            { label: 'Amazon US', flag: 'us', pct: 4, valText: '3.8%', color: 'amber' }
          ]
        },
        products: {
          kpis: [
            { bar: '#2C3420', lbl: 'UK Sales', val: '£4,532', dCls: 'df', d: '3-month actuals', s: 'Aug–Oct' },
            { bar: '#3B6D11', lbl: 'Orders',   val: '233', dCls: 'df', d: 'UK 165 · US 68', s: 'Aug–Oct' },
            { bar: '#1e4fa0', lbl: 'Units',    val: '254', dCls: 'df', d: 'UK 182 · US 72', s: 'Aug–Oct' },
            { bar: '#C8A84B', lbl: 'AOV (UK)', val: '£27.47', dCls: 'df', d: '3-month avg', s: 'US $18.55' }
          ],
          table: [
            { flag: 'gb', name: 'Amazon UK', revenue: '£4,532', units: '182', orders: '165', cvr: '9.4%', cvrCls: 'bg', aov: '£27.47' },
            { flag: 'us', name: 'Amazon US', revenue: '$1,262', units: '72', orders: '68', cvr: '3.8%', cvrCls: 'br', aov: '$18.55' }
          ]
        },
        pnl: {
          margin: {
            pct: '6.4%',
            pctColor: 'amber',
            note: 'Amazon UK · Sep–Nov 2026',
            rows: [
              { lbl: 'Gross Revenue', val: '£4,416' },
              { lbl: 'Selling Fees', val: '−£670', color: 'red' },
              { lbl: 'Fulfilment', val: '−£1,072', color: 'red' },
              { lbl: 'Ad Spend', val: '−£909', color: 'red' },
              { lbl: 'COGS', val: '−£1,482', color: 'red' },
              { lbl: 'Net Profit', val: '£284', color: 'green', strong: true }
            ]
          },
          marginByMarket: {
            uk: {
              pct: '6.4%',
              pctColor: 'amber',
              note: 'Amazon UK · Sep–Nov 2026',
              rows: [
                { lbl: 'Gross Revenue', val: '£4,416' },
                { lbl: 'Selling Fees', val: '−£670', color: 'red' },
                { lbl: 'Fulfilment', val: '−£1,072', color: 'red' },
                { lbl: 'Ad Spend', val: '−£909', color: 'red' },
                { lbl: 'COGS', val: '−£1,482', color: 'red' },
                { lbl: 'Net Profit', val: '£284', color: 'green', strong: true }
              ]
            },
            us: {
              pct: '15.0%',
              pctColor: 'amber',
              note: 'Amazon US · Sep–Nov 2026',
              rows: [
                { lbl: 'Gross Revenue', val: '$841' },
                { lbl: 'Selling Fees', val: '−$194', color: 'red' },
                { lbl: 'Fulfilment', val: '−$346', color: 'red' },
                { lbl: 'Ad Spend', val: '$0', color: 'red' },
                { lbl: 'COGS', val: '−$176', color: 'red' },
                { lbl: 'Net Profit', val: '$126', color: 'green', strong: true }
              ]
            }
          },
          statement: {
            fixedLabel: 'Amazon UK · Sep–Nov 2026',
            groups: [
              {
                header: 'Income',
                rows: [
                  { lbl: 'Shipped product sales', amount: '£4,612', pct: '104.4%', unit: '£23.77' },
                  { lbl: 'Promotions', amount: '−£84', pct: '−1.9%', unit: '−£0.43' },
                  { lbl: 'Refunds', amount: '−£171', pct: '−3.9%', unit: '−£0.88' },
                  { lbl: 'Other income', amount: '£56', pct: '1.3%', unit: '£0.29' },
                  { lbl: 'Other adjustments', amount: '£3', pct: '0.1%', unit: '£0.01' },
                  { lbl: 'Net revenue', amount: '£4,416', pct: '100.0%', unit: '£22.76', total: true }
                ]
              },
              {
                header: 'Expenses',
                rows: [
                  { lbl: 'Advertising', amount: '£909', pct: '20.6%', unit: '£4.68' },
                  { lbl: 'Selling fees', amount: '£670', pct: '15.2%', unit: '£3.45' },
                  { lbl: 'Fulfilment and shipping', amount: '£1,072', pct: '24.3%', unit: '£5.53' },
                  { lbl: 'Cost of goods', amount: '£1,482', pct: '33.6%', unit: '£7.64' },
                  { lbl: 'Total expenses', amount: '£4,132', pct: '93.6%', unit: '£21.30', total: true }
                ]
              },
              {
                header: 'Profit',
                rows: [
                  { lbl: 'PROFIT', amount: '£284', pct: '6.4%', unit: '£1.46', total: true, profit: true },
                  { lbl: 'Profit %', amount: '6.4%', accent: 'amber' }
                ]
              },
              {
                header: 'Metrics',
                rows: [
                  { lbl: 'Units sold', amount: '209' },
                  { lbl: 'Orders', amount: '194' }
                ]
              }
            ]
          },
          statementByMarket: {
            uk: {
              fixedLabel: 'Amazon UK · Sep–Nov 2026',
              groups: [
                {
                  header: 'Income',
                  rows: [
                    { lbl: 'Shipped product sales', amount: '£4,612', pct: '104.4%', unit: '£23.77' },
                    { lbl: 'Promotions', amount: '−£84', pct: '−1.9%', unit: '−£0.43' },
                    { lbl: 'Refunds', amount: '−£171', pct: '−3.9%', unit: '−£0.88' },
                    { lbl: 'Other income', amount: '£56', pct: '1.3%', unit: '£0.29' },
                    { lbl: 'Other adjustments', amount: '£3', pct: '0.1%', unit: '£0.01' },
                    { lbl: 'Net revenue', amount: '£4,416', pct: '100.0%', unit: '£22.76', total: true }
                  ]
                },
                {
                  header: 'Expenses',
                  rows: [
                    { lbl: 'Advertising', amount: '£909', pct: '20.6%', unit: '£4.68' },
                    { lbl: 'Selling fees', amount: '£670', pct: '15.2%', unit: '£3.45' },
                    { lbl: 'Fulfilment and shipping', amount: '£1,072', pct: '24.3%', unit: '£5.53' },
                    { lbl: 'Cost of goods', amount: '£1,482', pct: '33.6%', unit: '£7.64' },
                    { lbl: 'Total expenses', amount: '£4,132', pct: '93.6%', unit: '£21.30', total: true }
                  ]
                },
                {
                  header: 'Profit',
                  rows: [
                    { lbl: 'PROFIT', amount: '£284', pct: '6.4%', unit: '£1.46', total: true, profit: true },
                    { lbl: 'Profit %', amount: '6.4%', accent: 'amber' }
                  ]
                },
                {
                  header: 'Metrics',
                  rows: [
                    { lbl: 'Units sold', amount: '209' },
                    { lbl: 'Orders', amount: '194' }
                  ]
                }
              ]
            },
            us: {
              fixedLabel: 'Amazon US · Sep–Nov 2026',
              groups: [
                {
                  header: 'Income',
                  rows: [
                    { lbl: 'Shipped product sales', amount: '$953', pct: '113.3%', unit: '$14.89' },
                    { lbl: 'Promotions', amount: '−$27', pct: '−3.2%', unit: '−$0.42' },
                    { lbl: 'Refunds', amount: '−$139', pct: '−16.5%', unit: '−$2.17' },
                    { lbl: 'Other income', amount: '$42', pct: '5.1%', unit: '$0.66' },
                    { lbl: 'Other adjustments', amount: '$12', pct: '1.4%', unit: '$0.18' },
                    { lbl: 'Net revenue', amount: '$841', pct: '100.0%', unit: '$13.14', total: true }
                  ]
                },
                {
                  header: 'Expenses',
                  rows: [
                    { lbl: 'Advertising', amount: '$0', pct: '0.0%', unit: '$0.00' },
                    { lbl: 'Selling fees', amount: '$194', pct: '23.0%', unit: '$3.03' },
                    { lbl: 'Fulfilment and shipping', amount: '$346', pct: '41.1%', unit: '$5.40' },
                    { lbl: 'Cost of goods', amount: '$176', pct: '20.9%', unit: '$2.74' },
                    { lbl: 'Total expenses', amount: '$715', pct: '85.0%', unit: '$11.17', total: true }
                  ]
                },
                {
                  header: 'Profit',
                  rows: [
                    { lbl: 'PROFIT', amount: '$126', pct: '15.0%', unit: '$1.97', total: true, profit: true },
                    { lbl: 'Profit %', amount: '15.0%', accent: 'amber' }
                  ]
                },
                {
                  header: 'Metrics',
                  rows: [
                    { lbl: 'Units sold', amount: '67' },
                    { lbl: 'Orders', amount: '64' }
                  ]
                }
              ]
            }
          },
          mkt: [
            { name: 'Amazon UK', flag: 'gb', revenue: '£4,416', adspend: '£909', net: '£284', netColor: 'green', margin: '6.4%', marginCls: 'ba' },
            { name: 'Amazon US', flag: 'us', revenue: '$841', adspend: '$0', net: '$126', netColor: 'green', margin: '15.0%', marginCls: 'ba' }
          ]
        },
        advertising: {
          metrics: [
            { lbl: 'Total Spend', val: '£894', id: 'a-spend' },
            { lbl: 'Ad Sales',    val: '£2,066' },
            { lbl: 'ACOS',        val: '43.3%', color: 'amber' },
            { lbl: 'TACOS',       val: '19.7%', id: 'a-tacos' },
            { lbl: 'ROAS',        val: '2.31×', id: 'a-roas' },
            { lbl: 'Avg. CPC',    val: '—' }
          ]
        }
      }
    },
    '6m': {
      label: 'Year to Date · Jan–Oct 2026', shortLabel: 'Jan–Oct 2026',
      rev: '£13,594', revD: 'YTD actuals', revC: 'df', revS: 'Amazon UK actual',
      spend: '£1,492', spendD: 'Jan–Oct', spendC: 'df', spendS: 'ACOS 41.0%',
      tacosAd: '11.0%', tacosAdD: 'Jan–Oct', tacosAdC: 'df', tacosAdS: '£1,492 spend',
      roasAd: '2.44×', roasAdD: 'Jan–Oct', roasAdC: 'df', roasAdS: '£3,636 ad sales',
      aov: '£25.89', aovD: 'YTD avg', aovC: 'df', aovS: 'UK · 525 orders',
      mktRows: [
        ['UK', 'gb', '£0', '£1,492', 'br', '▲ no budget', '£13,594', 'ba', '11.0%'],
        ['US', 'us', '$0', '$0',   'bg', '—',            '$3,789', 'bg', '—'],
        ['Total', '', '£0', '£1,492', 'br', '▲ over', '£13,594', 'ba', '11.0%']
      ],
      adChart: { max: 500, yTicks: ['£500','£375','£250','£125','£0'], xLabels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'], xHighlight: '#2C3420', series: [{ values: [0,0,207,281,0,0,110,228,191,474], color: '#2C3420', area: true, main: true }], legend: [{ name: 'Ad Spend', color: '#2C3420' }] },
      revBreakChart: { max: 3000, yTicks: ['£3k','£2.25k','£1.5k','£0.75k','£0'], xLabels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'], series: [{ color: '#2C3420', values: [0,0,651,748,0,0,171,627,466,973] }, { color: '#a7ab90', values: [0,216,1071,1605,2563,1099,321,694,941,700] }], legend: [{ name: 'Ad sales', color: '#2C3420' }, { name: 'Organic', color: '#a7ab90' }] },
      sec: {
        overviewActuals: {
          kpis: [
            { bar: '#2C3420', lbl: 'UK Sales', val: '£13,594', dCls: 'df', d: 'YTD actuals', s: 'Amazon UK' },
            { bar: '#1e4fa0', lbl: 'US Sales', val: '$3,789', dCls: 'df', d: 'YTD actuals', s: 'Amazon US' },
            { bar: '#3B6D11', lbl: 'Orders',   val: '708', dCls: 'df', d: 'UK 525 · US 183', s: 'Jan–Oct' },
            { bar: '#C8A84B', lbl: 'Units',    val: '797', dCls: 'df', d: 'UK 595 · US 202', s: 'Jan–Oct' }
          ],
          cvr: [
            { label: 'Amazon UK', flag: 'gb', pct: 12, valText: '11.7%', color: 'green' },
            { label: 'Amazon US', flag: 'us', pct: 3, valText: '2.6%', color: 'amber' }
          ]
        },
        products: {
          kpis: [
            { bar: '#2C3420', lbl: 'UK Sales', val: '£13,594', dCls: 'df', d: 'YTD actuals', s: 'Jan–Oct' },
            { bar: '#3B6D11', lbl: 'Orders',   val: '708', dCls: 'df', d: 'UK 525 · US 183', s: 'Jan–Oct' },
            { bar: '#1e4fa0', lbl: 'Units',    val: '797', dCls: 'df', d: 'UK 595 · US 202', s: 'Jan–Oct' },
            { bar: '#C8A84B', lbl: 'AOV (UK)', val: '£25.89', dCls: 'df', d: 'YTD avg', s: 'US $20.71' }
          ],
          table: [
            { flag: 'gb', name: 'Amazon UK', revenue: '£13,594', units: '595', orders: '525', cvr: '11.7%', cvrCls: 'bg', aov: '£25.89' },
            { flag: 'us', name: 'Amazon US', revenue: '$3,789', units: '202', orders: '183', cvr: '2.6%', cvrCls: 'br', aov: '$20.71' }
          ]
        },
        pnl: {
          margin: {
            pct: '13.9%',
            pctColor: 'amber',
            note: 'Amazon UK · Jan–Nov 2026',
            rows: [
              { lbl: 'Gross Revenue', val: '£14,181' },
              { lbl: 'Selling Fees', val: '−£2,349', color: 'red' },
              { lbl: 'Fulfilment', val: '−£3,229', color: 'red' },
              { lbl: 'Ad Spend', val: '−£1,735', color: 'red' },
              { lbl: 'COGS', val: '−£4,886', color: 'red' },
              { lbl: 'Net Profit', val: '£1,975', color: 'green', strong: true }
            ]
          },
          statement: {
            fixedLabel: 'Amazon UK · Jan–Nov 2026 (all-time)',
            groups: [
              {
                header: 'Income',
                rows: [
                  { lbl: 'Shipped product sales', amount: '£14,933', pct: '105.3%', unit: '£24.64' },
                  { lbl: 'Promotions', amount: '−£356', pct: '−2.5%', unit: '−£0.59' },
                  { lbl: 'Refunds', amount: '−£299', pct: '−2.1%', unit: '−£0.49' },
                  { lbl: 'Other income', amount: '£257', pct: '1.8%', unit: '£0.42' },
                  { lbl: 'Other adjustments', amount: '−£355', pct: '−2.5%', unit: '−£0.59' },
                  { lbl: 'Net revenue', amount: '£14,181', pct: '100.0%', unit: '£23.40', total: true }
                ]
              },
              {
                header: 'Expenses',
                rows: [
                  { lbl: 'Advertising', amount: '£1,735', pct: '12.2%', unit: '£2.86' },
                  { lbl: 'Selling fees', amount: '£2,349', pct: '16.6%', unit: '£3.88' },
                  { lbl: 'Fulfilment and shipping', amount: '£3,229', pct: '22.8%', unit: '£5.33' },
                  { lbl: 'Cost of goods', amount: '£4,886', pct: '34.4%', unit: '£8.06' },
                  { lbl: 'Total expenses', amount: '£12,206', pct: '86.1%', unit: '£20.14', total: true }
                ]
              },
              {
                header: 'Profit',
                rows: [
                  { lbl: 'PROFIT', amount: '£1,975', pct: '13.9%', unit: '£3.26', total: true, profit: true },
                  { lbl: 'Profit %', amount: '13.9%', accent: 'amber' }
                ]
              },
              {
                header: 'Metrics',
                rows: [
                  { lbl: 'Units sold', amount: '665' },
                  { lbl: 'Orders', amount: '606' }
                ]
              }
            ]
          },
          mkt: [
            { name: 'Amazon UK', flag: 'gb', revenue: '£14,181', adspend: '£1,735', net: '£1,975', netColor: 'green', margin: '13.9%', marginCls: 'ba' },
            { name: 'Amazon US', flag: 'us', revenue: '$2,939', adspend: '$0', net: '$603', netColor: 'green', margin: '20.5%', marginCls: 'bg' }
          ]
        },
        advertising: {
          metrics: [
            { lbl: 'Total Spend', val: '£1,492', id: 'a-spend' },
            { lbl: 'Ad Sales',    val: '£3,636' },
            { lbl: 'ACOS',        val: '41.0%', color: 'amber' },
            { lbl: 'TACOS',       val: '11.0%', id: 'a-tacos' },
            { lbl: 'ROAS',        val: '2.44×', id: 'a-roas' },
            { lbl: 'Avg. CPC',    val: '—' }
          ]
        }
      }
    }
  },

  sections: {
    founder: {

      // ---------- OVERVIEW ----------
      // SOURCES: kpis/revChart/tasks/milestones are ALL live-overlaid (overlay:'founder' deep-merges
      // whatever keys the Apps Script proxy sends — tasks + milestones come from Notion via the same
      // proxy call, kpis/revChart from the Sheet). Only alert/stockWarn/loanCard/waterfall are NOT part
      // of the payload the proxy currently sends, so those stay genuinely static and need a manual
      // refresh each time the underlying facts change (the proxy can't touch them). Values below were
      // re-baked 2026-09-11 from a live pull of both sources so the proxy-down fallback is current
      // rather than the June-era numbers this used to fall back to — re-check next Harvaza rebake.
      overview: {
        stockWarn: {
          badge: '2 SKUs pending',
          items: [
            { dot: 'green', tint: true, title: '200ml 24-pack — In Stock', sub: '190 units at Storfil · Amazon FBA healthy' },
            { dot: 'amber', tint: true, title: '200ml 6-pack — Scheduled for FBA', sub: 'Sold out on Amazon since Jun; 0 Storfil stock' },
            { dot: 'amber', tint: true, title: '750ml 6-pack — Arriving in the UK soon', sub: 'Not yet listed on Amazon · 0 Storfil stock' },
            { dot: 'green', tint: true, title: 'DCTS/REX preference confirmed', sub: '0% duty on India imports · Sep 2025' }
          ]
        },
        milestones: {
          badge: 'Timeline',
          items: [
            { dot: 'green', title: 'Contract signed', sub: 'June 2026' },
            { dot: 'green', title: 'Payment 1 released', sub: 'June 2026' },
            { dot: 'green', title: 'Due diligence complete', sub: 'June 2026' },
            { dot: 'green', title: 'Handover begins', sub: 'June 2026' },
            { dot: 'green', title: 'Peak season live', sub: 'July 2026' },
            { dot: 'muted', title: 'Payment 2 released', sub: 'On full completion' }
          ]
        },
        tasks: {
          badge: '5 open',
          items: [
            { dot: 'amber', title: "Transfer Google Workspace to Harvaza's Payments Profile", sub: 'Website & Digital · postponed, Arjun required' },
            { dot: 'amber', title: '£1,000 batch of labels (5-week lead time)', sub: 'Supplier & Warehouse (Mo to support) · paused' },
            { dot: 'amber', title: 'Print labels, hold at supplier — MOQs 65,000/SKU', sub: 'Supplier & Warehouse (Mo to support) · postponed' },
            { dot: 'amber', title: 'GS1 barcode licences transfer', sub: 'Compliance & Documentation · @Ryan to action' },
            { dot: 'amber', title: 'UK Trademark hand-over — TM16 (last step)', sub: 'Compliance & Documentation' }
          ]
        },
        kpis: [
          { bar: '#2C3420', lbl: 'Total revenue',          val: '£58,300', dCls: 'df', d: '12-month forecast' },
          { bar: '#C8A84B', lbl: 'Gross profit',           val: '£36,222', dCls: 'df', d: 'After COGS' },
          { bar: '#3B6D11', lbl: 'Profit before debt',     val: '£24,578', dCls: 'du', d: 'After all operating costs' },
          { bar: '#A32D2D', lbl: 'Total capital required', val: '£27,676', dCls: 'dd', d: 'Acq. + stock + labels + reorder' }
        ],
        revChart: {
          max: 8000, yTicks: ['£8k', '£6k', '£4k', '£2k', '£0'],
          xLabels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'], xHighlight: '#2C3420',
          series: [
            { values: [3000, 3600, 3400, 7000, 3600, 3600, 3600, 4200, 5300, 7000, 7000, 7000], color: '#2C3420', area: true, main: true },
            { values: [1163, 1281, 1465, 3673, 1375, 1125, 1375, 1643, 2079, 3383, 3383, 2633], color: '#C8A84B', dash: true }
          ],
          legend: [{ name: 'Revenue', color: '#2C3420' }, { name: 'Profit before debt', color: '#C8A84B' }]
        },
        loanCard: {
          sub: '£22,500 · 10% p.a. · 30 months',
          big: '£9,000', bigSub: 'Year 1 repayment target',
          fillPct: 40, meta: ['£0', '40% Yr 1', '£22,500']
        },
        waterfall: [
          { lbl: 'Revenue',      pct: 100, val: '£58.3k', color: '#2C3420' },
          { lbl: 'Gross profit', pct: 62,  val: '£36.2k', color: '#C8A84B' },
          { lbl: 'Before debt',  pct: 42,  val: '£24.6k', color: 'green' },
          { lbl: 'Net profit',   pct: 23,  val: '£13.3k', color: 'muted' }
          // Prior "Free cash £8.4k (13%)" row dropped in the 2026-09-11 re-bake — the live sheet's own
          // 12-month table has no line item it maps to; better left out than guessed (see the "leave a
          // metric out rather than bake an unreconciled number" convention used elsewhere in this file).
        ]
      },

      // ---------- P&L DETAIL ----------
      pnl: {
        kpis: [
          { bar: '#2C3420', lbl: 'Total revenue', val: '£58,300', dCls: 'df', d: 'Jun 26 – May 27' },
          { bar: '#C8A84B', lbl: 'Total COGS',    val: '£22,078', dCls: 'dd', d: 'From cost sheet' },
          { bar: '#3B6D11', lbl: 'Total opex',    val: '£11,644', dCls: 'df', d: 'Excl. debt service' },
          { bar: '#A32D2D', lbl: 'Debt service',  val: '£11,255', dCls: 'dd', d: 'Repayment + interest' }
        ],
        chart: {
          max: 8000, yTicks: ['£8k', '£6k', '£4k', '£2k', '£0'],
          xLabels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'], xHighlight: '#2C3420',
          series: [
            { values: [3000, 3600, 3400, 7000, 3600, 3600, 3600, 4200, 5300, 7000, 7000, 7000], color: '#2C3420', main: true },
            { values: [1840, 2208, 2142, 4350, 2242, 2242, 2242, 2610, 3296, 4350, 4350, 4350], color: '#C8A84B' },
            { values: [225, 343, 527, 2735, 437, 187, 437, 705, 1141, 2445, 2445, 1696], color: '#3B6D11' }
          ],
          legend: [{ name: 'Revenue', color: '#2C3420' }, { name: 'Gross profit', color: '#C8A84B' }, { name: 'Net after debt', color: '#3B6D11' }]
        },
        table: {
          cols: ['Line item', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Total'],
          rows: [
            { section: 'Revenue & COGS' },
            { cells: ['Revenue', '£3,000', '£3,600', '£3,400', '£7,000', '£3,600', '£3,600', '£3,600', '£4,200', '£5,300', '£7,000', '£7,000', '£7,000', '£58,300'] },
            { cls: 'red', cells: ['COGS', '£1,160', '£1,392', '£1,258', '£2,650', '£1,358', '£1,358', '£1,358', '£1,590', '£2,004', '£2,650', '£2,650', '£2,650', '£22,078'] },
            { total: true, cls: 'green', cells: ['Gross profit', '£1,840', '£2,208', '£2,142', '£4,350', '£2,242', '£2,242', '£2,242', '£2,610', '£3,296', '£4,350', '£4,350', '£4,350', '£36,222'] },
            { section: 'Operating expenses' },
            { cls: 'red', cells: ['Warehouse costs', '£500', '£500', '£500', '£500', '£500', '£500', '£500', '£500', '£500', '£500', '£500', '£500', '£6,000'] },
            { cls: 'red', cells: ['Customs & imports', '—', '£250', '—', '—', '—', '£250', '—', '—', '£250', '—', '—', '£250', '£1,000'] },
            { cls: 'red', cells: ['Software costs', '£10', '£10', '£10', '£10', '£10', '£10', '£10', '£10', '£10', '£10', '£10', '£10', '£120'] },
            { cls: 'red', cells: ['Shopify', '£50', '£50', '£50', '£50', '£50', '£50', '£50', '£50', '£50', '£50', '£50', '£50', '£600'] },
            { cls: 'red', cells: ['Google & domain', '£40', '£40', '£40', '£40', '£40', '£40', '£40', '£40', '£40', '£40', '£40', '£40', '£480'] },
            { cls: 'red', cells: ['Annual business costs', '£17', '£17', '£17', '£17', '£17', '£17', '£17', '£17', '£17', '£17', '£17', '£17', '£204'] },
            { cls: 'red', cells: ['Amazon general expenses', '£60', '£60', '£60', '£60', '£60', '£60', '£60', '£60', '£60', '£60', '£60', '£60', '£720'] },
            { cls: 'red', cells: ['Accounting fees', '—', '—', '—', '—', '—', '—', '—', '—', '—', '—', '—', '£500', '£500'] },
            { cls: 'red', cells: ['Service fees', '—', '—', '—', '—', '£190', '£190', '£190', '£290', '£290', '£290', '£290', '£290', '£2,020'] },
            { total: true, cls: 'green', cells: ['Profit before debt', '£1,163', '£1,281', '£1,465', '£3,673', '£1,375', '£1,125', '£1,375', '£1,643', '£2,079', '£3,383', '£3,383', '£2,633', '£24,578'] },
            { section: 'Debt service' },
            { cls: 'red', cells: ['Loan repayment', '£750', '£750', '£750', '£750', '£750', '£750', '£750', '£750', '£750', '£750', '£750', '£750', '£9,000'] },
            { cls: 'red', cells: ['Loan interest (10%)', '£188', '£188', '£188', '£188', '£188', '£188', '£188', '£188', '£188', '£188', '£188', '£187', '£2,255'] },
            { total: true, cls: 'green', cells: ['Net profit after debt', '£225', '£343', '£527', '£2,735', '£437', '£187', '£437', '£705', '£1,141', '£2,445', '£2,445', '£1,696', '£13,323'] }
          ]
        }
      },

      // ---------- STOCK & COGS ----------
      // Driven LIVE by the Apps Script proxy (founder.stock) from the SKU master sheet — values below
      // are the pre-load fallback, re-baked 2026-09-11 from a live pull (see the overview comment above).
      // Current Breakdown = Storfil stock; Phase 2 = forecast monthly re-order.
      stock: {
        info: 'Bervera coconut-water SKUs — current Storfil stock plus the Year-1 re-launch forecast. Live from the SKU master sheet.',
        kpis: [
          { bar: '#2C3420', lbl: 'Total COGS (year)',   val: '£22,078', dCls: 'df', d: 'From cost sheet' },
          { bar: '#C8A84B', lbl: 'Cost per 200ml unit', val: '£0.52',   dCls: 'df', d: '£12.50 per 24-pack' },
          { bar: '#1e4fa0', lbl: 'Cost per 750ml unit', val: '£1.10',   dCls: 'df', d: '£6.60 per 6-pack' }
        ],
        phases: [
          {
            title: 'Current Breakdown — Storfil',
            tag: { text: 'Live', cls: 'bg' },
            cols: ['SKU', 'Storfil Stock', 'Pack Size', 'Cost/SKU', 'Total Cost', 'Stock Status'],
            rows: [
              { cells: ['200ml 24-pack', '190', '24', '£12.50', '£2,375', '<span class="badge bg">In Stock</span>'] },
              { cells: ['200ml 12-pack', '0', '12', '£0.00', '—', '<span class="badge bb">—</span>'] },
              { cells: ['200ml 6-pack', '0', '6', '£3.20', '—', '<span class="badge ba">Scheduled for FBA</span>'] },
              { cells: ['750ml 6-pack', '0', '6', '£6.60', '—', '<span class="badge ba">Arriving in the UK Soon</span>'] },
              { total: true, cells: ['Total stock value', '', '', '', '£2,375', ''] }
            ]
          },
          {
            title: 'Phase 2 — Re-launch',
            tag: { text: 'Forecast', cls: 'ba' },
            cols: ['SKU', 'Monthly Average', 'Pack Size', 'Cost/SKU', 'Monthly CF', 'Note'],
            rows: [
              { cells: ['200ml 24-pack', '139', '24', '£12.50', '£1,738', 'Monthly re-order'] },
              { cells: ['200ml 12-pack', '0', '12', '£0.00', '£0', 'Monthly re-order'] },
              { cells: ['200ml 6-pack', '0', '6', '£3.20', '£0', 'Monthly re-order'] },
              { cells: ['750ml 6-pack', '41', '6', '£6.60', '£271', 'Monthly re-order'] },
              { total: true, cells: ['Monthly cashflow', '', '', '', '£2,008', ''] }
            ]
          }
        ]
      },

      // ---------- DIRECTOR'S LOAN ----------
      loan: {
        stats: [
          { lbl: 'Loan amount',       val: '£22,500' },
          { lbl: 'Monthly repayment', val: '£750' },
          { lbl: 'Interest rate',     val: '10% p.a.' },
          { lbl: 'Annual interest',   val: '£2,250' },
          { lbl: 'Payback period',    val: '30 months' },
          { lbl: 'Loan clear date',   val: 'Dec 2028' }
        ],
        progress: {
          note: 'Year 1 repayment: £9,000 of £22,500 (40%)',
          fillPct: 40,
          meta: ['Jun 2026', '40% after Year 1', 'Dec 2028']
        },
        kpis: [
          { bar: '#2C3420', lbl: 'Acquisition price',     val: '£17,500', dCls: 'df', d: 'Paid to Arjun' },
          { bar: '#C8A84B', lbl: 'Stock (18 Jun)',        val: '£4,176',  dCls: 'df', d: '360 cartons landed' },
          { bar: '#A32D2D', lbl: 'Label MOQ + reorder',   val: '£6,000',  dCls: 'dd', d: 'Est. — time w/ disbursement' },
          { bar: '#A32D2D', lbl: 'Total all-in',          val: '£27,676', dCls: 'dd', d: 'Loan covers £22,500' }
        ],
        chart: {
          max: 24000, yTicks: ['£24k', '£18k', '£12k', '£6k', '£0'],
          xLabels: ['Jun 26', 'Sep 26', 'Dec 26', 'Mar 27', 'Jun 27', 'Sep 27', 'Dec 27', 'Mar 28', 'Jun 28', 'Sep 28', 'Dec 28'], xHighlight: '#2C3420',
          series: [
            { values: [22500, 20250, 18000, 15750, 13500, 11250, 9000, 6750, 4500, 2250, 0], color: '#2C3420', area: true, main: true }
          ],
          legend: [{ name: 'Loan balance', color: '#2C3420' }]
        },
        info: 'Per SHA Year 1 policy — all profit reinvested. Distributions to Ryan (80%) and Mo (20%) open after the loan is fully repaid, estimated Dec 2028.'
      }

    },

    // ===== AMAZON ANALYTICS — MerchantSpring pulled 2026-12-05 (target November 2026) (Harvaza Distribution UK + US) =====
    // Top-level (period-independent) sections so the Amazon pages render under the founder 'fy'
    // selector. UK = GBP, US = USD (mixed-currency, shown per-market). TODO: replace with a
    // build-harvaza-data.ps1 baker for repeatable refresh.
    // Founder Overview "Amazon actuals" widgets. kpis + cvr are period-aware (sec.overviewActuals on
    // 3m/6m); revTrend + buyBox are top-level (don't vary by period). Default here = Last Month (November;
    // kpis/cvr copied from the warehouse 'may' build — the warehouse overrides them per period anyway).
    overviewActuals: {
      kpis: [
        { bar: '#2C3420', lbl: 'UK Sales', val: '£1,466', dCls: 'dd', d: '▼ vs £1,716 Oct', s: 'Amazon UK' },
        { bar: '#1e4fa0', lbl: 'US Sales', val: '$350', dCls: 'dd', d: '▼ vs $390 Oct', s: 'Amazon US' },
        { bar: '#3B6D11', lbl: 'Orders', val: '94', dCls: 'df', d: 'UK 68 · US 26', s: 'Nov 2026' },
        { bar: '#C8A84B', lbl: 'Units', val: '96', dCls: 'df', d: 'UK 70 · US 26', s: 'Nov 2026' }
      ],
      revTrend: {
        max: 3000,
        yTicks: ['£3k', '£2.25k', '£1.5k', '£0.75k', '£0'],
        xLabels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        xHighlight: '#2C3420',
        series: [
          { values: [836, 624, 1347, 1469, 1716, 1466], color: '#2C3420', area: true, main: true }
        ],
        legend: [
          { name: 'Amazon UK revenue (ordered)', color: '#2C3420' }
        ]
      },
      // revTrend = UK ordered revenue Jun–Nov (warehouse monthly figures; Nov £1,466 = getSalesByProduct per-SKU
      // sum £1,465.76). Buy Box = page-view-weighted buyboxWinPercentage for November: UK daily (790 page views,
      // 97.9%, Oct 96.5%); US weekly buckets 1–28 Nov (595 page views, 70.3%, Oct 79.8% — weak 15–21 Nov week at 48%).
      buyBox: [
        { label: 'Amazon UK', flag: 'gb', pct: 98, valText: '97.9%', color: 'green' },
        { label: 'Amazon US', flag: 'us', pct: 70, valText: '70.3%', color: 'amber' }
      ],
      cvr: [
        { label: 'Amazon UK', flag: 'gb', pct: 11, valText: '10.6%', color: 'green' },
        { label: 'Amazon US', flag: 'us', pct: 5, valText: '5.0%', color: 'amber' }
      ]
    },

    // Default = Last Month (November 2026, copied from the warehouse build). 3m/6m override via dateRanges[p].sec.products.
    products: {
      kpis: [
        { bar: '#2C3420', lbl: 'UK Sales', val: '£1,466', dCls: 'dd', d: '▼ vs £1,716 Oct', s: 'Nov 2026' },
        { bar: '#3B6D11', lbl: 'Orders', val: '94', dCls: 'df', d: 'UK 68 · US 26', s: 'Nov 2026' },
        { bar: '#1e4fa0', lbl: 'Units', val: '96', dCls: 'df', d: 'UK 70 · US 26', s: 'Nov 2026' },
        { bar: '#C8A84B', lbl: 'AOV (UK)', val: '£21.56', dCls: 'dd', d: '▼ vs £21.73 Oct', s: 'US $13.47' }
      ],
      table: [
        { flag: 'gb', name: 'Amazon UK', revenue: '£1,466', units: '70', orders: '68', cvr: '10.6%', cvrCls: 'bg', aov: '£21.56' },
        { flag: 'us', name: 'Amazon US', revenue: '$350', units: '26', orders: '26', cvr: '5.0%', cvrCls: 'ba', aov: '$13.47' }
      ],
      // Sales by Product (per-ASIN, replaces the low-value 2-row "Performance by Market" table — see
      // config.hideProductsMarketTable). getSalesByProduct (includeNoInventory) per channel per window, keyed
      // like AMACX's groupsByPeriod (period → market). US has no ad account (README) so adSpend/tacos/cvr are
      // '—'/'n/a' there, not 0. Re-pulled 2026-12-05 (may = Nov, 3m = Sep–Nov, 6m = Jan–Nov); UK reconciles to
      // the warehouse headline to the penny: may £1,465.76 / 3m £4,651.33 / 6m £15,060.16. US per-SKU sums run
      // ~$24 under the warehouse headline in every window (may $326.10 vs $350, 3m $1,019.50 vs $1,043,
      // 6m $4,115.40 vs $4,139) — same gap each time, a tax/basis difference, not a missing SKU. UK "6×200ml"
      // folds HBPACK-6x200 + HBPACK-6x200-FBM (zero stock since 9 Nov, no sales since 2 Oct) + legacy
      // HBPACK-6x200-MB (6m only) — all ASIN B0D29PL6NJ. New row: 6×750ml (FBM) £49 / 2u in Nov (first sales;
      // no ads on it, so TACOS 0% and CVR n/a). CVR = Σ ad conversions ÷ Σ ad clicks. TACOS badge: ≤20% bg,
      // ≤35% ba, else br. 6×200ml Nov TACOS 30.6% (Oct 50.5%) after the ad pull-back.
      groupsByPeriod: {
        '3m': {
          uk: [
            { name: 'Bervera 24×200ml (FBA)', sales: '£3,112', units: '101', pct: '67%', adSpend: '£271', tacos: '8.7%', tacosCls: 'bg', cvr: '8.6%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×200ml', sales: '£1,427', units: '104', pct: '31%', adSpend: '£628', tacos: '44.0%', tacosCls: 'br', cvr: '9.1%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', sales: '£63', units: '2', pct: '1%', adSpend: '£9', tacos: '15.0%', tacosCls: 'bg', cvr: '8.3%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×750ml (FBM)', sales: '£49', units: '2', pct: '1%', adSpend: '£0', tacos: '0.0%', tacosCls: 'bg', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ],
          us: [
            { name: 'Hydrte 18oz — Slate', sales: '$328', units: '19', pct: '32%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Nero', sales: '$264', units: '16', pct: '26%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Champagne', sales: '$226', units: '17', pct: '22%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Nero', sales: '$202', units: '13', pct: '20%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ],
          all: [
            { name: 'Bervera 24×200ml (FBA)', sales: '£3,112', units: '101', pct: '67%', adSpend: '£271', tacos: '8.7%', tacosCls: 'bg', cvr: '8.6%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×200ml', sales: '£1,427', units: '104', pct: '31%', adSpend: '£628', tacos: '44.0%', tacosCls: 'br', cvr: '9.1%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', sales: '£63', units: '2', pct: '1%', adSpend: '£9', tacos: '15.0%', tacosCls: 'bg', cvr: '8.3%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×750ml (FBM)', sales: '£49', units: '2', pct: '1%', adSpend: '£0', tacos: '0.0%', tacosCls: 'bg', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Slate', sales: '$328', units: '19', pct: '32%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Nero', sales: '$264', units: '16', pct: '26%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Champagne', sales: '$226', units: '17', pct: '22%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Nero', sales: '$202', units: '13', pct: '20%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ]
        },
        may: {
          uk: [
            { name: 'Bervera 24×200ml (FBA)', sales: '£960', units: '33', pct: '66%', adSpend: '£109', tacos: '11.3%', tacosCls: 'bg', cvr: '7.6%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×200ml', sales: '£423', units: '34', pct: '29%', adSpend: '£129', tacos: '30.6%', tacosCls: 'ba', cvr: '6.5%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×750ml (FBM)', sales: '£49', units: '2', pct: '3%', adSpend: '£0', tacos: '0.0%', tacosCls: 'bg', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', sales: '£33', units: '1', pct: '2%', adSpend: '£5', tacos: '16.0%', tacosCls: 'bg', cvr: '14.3%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' }
          ],
          us: [
            { name: 'Hydrte 18oz — Slate', sales: '$125', units: '9', pct: '38%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Nero', sales: '$99', units: '7', pct: '30%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Champagne', sales: '$77', units: '6', pct: '24%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Nero', sales: '$25', units: '2', pct: '8%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ],
          all: [
            { name: 'Bervera 24×200ml (FBA)', sales: '£960', units: '33', pct: '66%', adSpend: '£109', tacos: '11.3%', tacosCls: 'bg', cvr: '7.6%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×200ml', sales: '£423', units: '34', pct: '29%', adSpend: '£129', tacos: '30.6%', tacosCls: 'ba', cvr: '6.5%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×750ml (FBM)', sales: '£49', units: '2', pct: '3%', adSpend: '£0', tacos: '0.0%', tacosCls: 'bg', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', sales: '£33', units: '1', pct: '2%', adSpend: '£5', tacos: '16.0%', tacosCls: 'bg', cvr: '14.3%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Slate', sales: '$125', units: '9', pct: '38%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Nero', sales: '$99', units: '7', pct: '30%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Champagne', sales: '$77', units: '6', pct: '24%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Nero', sales: '$25', units: '2', pct: '8%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ]
        },
        '6m': {
          uk: [
            { name: 'Bervera 24×200ml (FBA)', sales: '£9,813', units: '305', pct: '65%', adSpend: '£711', tacos: '7.2%', tacosCls: 'bg', cvr: '7.6%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×200ml', sales: '£4,748', units: '345', pct: '32%', adSpend: '£977', tacos: '20.6%', tacosCls: 'ba', cvr: '9.0%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', sales: '£450', units: '13', pct: '3%', adSpend: '£47', tacos: '10.4%', tacosCls: 'bg', cvr: '5.0%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×750ml (FBM)', sales: '£49', units: '2', pct: '0%', adSpend: '£0', tacos: '0.0%', tacosCls: 'bg', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ],
          us: [
            { name: 'Hydrte 18oz — Nero', sales: '$1,433', units: '73', pct: '35%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Nero', sales: '$1,125', units: '65', pct: '27%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Slate', sales: '$1,034', units: '53', pct: '25%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Champagne', sales: '$523', units: '35', pct: '13%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ],
          all: [
            { name: 'Bervera 24×200ml (FBA)', sales: '£9,813', units: '305', pct: '65%', adSpend: '£711', tacos: '7.2%', tacosCls: 'bg', cvr: '7.6%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×200ml', sales: '£4,748', units: '345', pct: '32%', adSpend: '£977', tacos: '20.6%', tacosCls: 'ba', cvr: '9.0%', cvrCls: 'bg', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', sales: '£450', units: '13', pct: '3%', adSpend: '£47', tacos: '10.4%', tacosCls: 'bg', cvr: '5.0%', cvrCls: 'ba', oosRate: '0%', oosCls: 'bg' },
            { name: 'Bervera 6×750ml (FBM)', sales: '£49', units: '2', pct: '0%', adSpend: '£0', tacos: '0.0%', tacosCls: 'bg', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Nero', sales: '$1,433', units: '73', pct: '35%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Nero', sales: '$1,125', units: '65', pct: '27%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 18oz — Slate', sales: '$1,034', units: '53', pct: '25%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' },
            { name: 'Hydrte 11.8oz — Champagne', sales: '$523', units: '35', pct: '13%', adSpend: '$0', tacos: '—', tacosCls: 'bb', cvr: 'n/a', cvrCls: 'bb', oosRate: '0%', oosCls: 'bg' }
          ]
        }
      }
    },

    // Current stock snapshot (period-independent) — getSalesByProduct includeNoInventory/includeNoSales, both
    // channels. Re-baked 2026-11-05. UK FBA 24-pack 92 → 65 units (~67 days cover); the FBM 24-pack now holds
    // 357 units. UK 12×200ml FBM (B0DQHCR2K7) remains at zero since 2026-09-11 with no sales in any window —
    // counted as OOS per the runbook (quantity==0). 6×750ml (B0FKH4TRFH) is back in stock on the FBM SKU
    // (193 units, was 0 on 2026-09-09) so the ASIN is no longer OOS; its FBA SKU HBPACK-6x750-FBA hit zero on
    // 2026-10-13 with no sales ever. Legacy HBPACK-6x200-MB is at zero but its ASIN is live on the HBPACK-6x200 /
    // -FBM SKUs (162 + 187 units), so it is not an OOS ASIN.
    inventory: {
      kpis: [
        { bar: 'green', lbl: 'In Stock',  val: '7',   dCls: 'du', d: 'ASINs healthy',  s: 'UK + US' },
        { bar: 'amber', lbl: 'Low Stock', val: '0',   dCls: 'du', d: 'None currently', s: '—' },
        { bar: 'red',   lbl: 'OOS',       val: '1',   dCls: 'dd', d: 'UK FBM ASIN',    s: 'zero stock' },
        { bar: 'blue',  lbl: 'OOS %',     val: '25%', dCls: 'dd', d: 'UK channel',     s: 'US 0%' }
      ],
      stock: [
        { dot: 'dg', name: 'Bervera 24×200ml — UK (FBA)', note: 'B0CQRHMWFL · FBA · Healthy', units: '65 units',  days: '~67 days' },
        { dot: 'dg', name: 'Bervera 24×200ml — UK (FBM)', note: 'B0CQRHMWFL · FBM · Healthy (1 unit sold in Oct)', units: '357 units', days: '—' },
        { dot: 'dg', name: 'Bervera 6×200ml — UK (FBA)',  note: 'B0D29PL6NJ · FBA · Healthy (+187 units on the -FBM SKU)', units: '162 units', days: '~106 days' },
        { dot: 'dr', name: 'Bervera 12×200ml — UK (FBM)', note: 'B0DQHCR2K7 · FBM · OOS since 11 Sep', units: '0 units', days: '—' },
        { dot: 'dg', name: 'Bervera 6×750ml — UK (FBM)',  note: 'B0FKH4TRFH · FBM · Healthy (FBA SKU zero since 13 Oct)', units: '193 units', days: '—' },
        { dot: 'dg', name: 'Hydrte 18oz — Slate (US)',    note: 'B0CHJNPWHV · FBA · Healthy', units: '53 units', days: '~199 days' },
        { dot: 'dg', name: 'Hydrte 11.8oz — Nero (US)',   note: 'B0B1N844DS · FBA · Healthy', units: '24 units', days: '~240 days' },
        { dot: 'dg', name: 'Hydrte 18oz — Nero (US)',     note: 'B0CRKS94F1 · FBA · Healthy', units: '42 units', days: '~180 days' },
        { dot: 'dg', name: 'Hydrte 11.8oz — Champagne (US)', note: 'B0B1N7759K · FBA · Healthy', units: '72 units', days: '~309 days' }
      ],
      restock: [
        { level: 'red', title: 'Bervera 12×200ml — UK (FBM) — stock-up now', sub: 'Zero stock since 11 Sep · no sales in 2026 to date, so no revenue at risk yet — confirm whether this listing is still live' },
        { level: 'amber', title: 'Bervera 6×750ml — UK (FBA SKU) — stock-up soon', sub: 'FBA SKU zero since 13 Oct · ASIN still has 193 units on the FBM SKU · no sales yet' }
      ]
    },

    // Amazon P&L — accrual basis (getStoreProfitAndLoss, profitabilityView:'accrual', Europe/London), pulled
    // 2026-12-05 for November 2026. UK = £ base; US shown $ in the per-market table. The P&L "Advertising"
    // line is the P&L tool's own figure (UK Nov £243.21 = warehouse ad spend). Income block: Shipped = sales
    // net of sales tax; Other income = shipping income + reimbursements; "Other adjustments" = any residual so
    // the block foots to the tool's totalRevenue. Refund-commission overheads are folded into Selling fees.
    // UK Nov: net revenue £1,336.44, net profit £39.46 (3.0%) vs Oct £134.61 (8.0%) — revenue −20% (fewer
    // orders, refunds £72 vs £14, no reimbursements vs £29 in Oct) with fixed-ish costs up: FBA storage £84.80
    // (Oct £22.63, Q4 storage rates) and a £12 deal fee + £2 deal performance fee. Ad spend halved (£243 vs £474).
    pnl: {
      // Product portfolio — re-baked 2026-12-05 from getProductProfitAndLoss (accrual, November). Margin =
      // totalProfit ÷ totalRevenue per SKU. EXCLUDED: HBPACK-6x750-FBM (£50.55 revenue, 65% "margin") — it has
      // NO COGS entered in MerchantSpring, so its margin is not real [TO CONFIRM: enter 6×750ml COGS].
      // CAUTION: per-SKU profits do not foot to the store net profit (UK SKUs sum £373 vs store £39) — the
      // store P&L carries subscription, storage (£85 in Nov) and other unallocated costs. All 7 SKUs profitable
      // in Nov (US had no refunds this month, vs $119 in Oct). Breakeven = |margin| < 5%.
      portfolio: {
        total: 7,
        profitable: 7,
        breakeven: 0,
        unprofitable: 0,
        periodLabel: 'November 2026',
        most: [
          { name: 'Bervera 6×200ml (UK)', profit: '£129', margin: '31%', marginCls: 'bg' },
          { name: 'Bervera 24×200ml (UK, FBA)', profit: '£240', margin: '25%', marginCls: 'bg' },
          { name: 'Hydrte 18oz — Nero (US)', profit: '$17', margin: '20%', marginCls: 'bg' }
        ],
        least: [
          { name: 'Hydrte 11.8oz — Nero (US)', profit: '$4', margin: '15%', marginCls: 'ba', color: 'var(--amber)' },
          { name: 'Bervera 24×200ml (UK, FBM)', profit: '£5', margin: '13%', marginCls: 'ba', color: 'var(--amber)' }
        ]
      },
      portfolioByMarket: {
        uk: {
          total: 3,
          profitable: 3,
          breakeven: 0,
          unprofitable: 0,
          periodLabel: 'November 2026',
          most: [
            { name: 'Bervera 6×200ml', profit: '£129', margin: '31%', marginCls: 'bg' },
            { name: 'Bervera 24×200ml (FBA)', profit: '£240', margin: '25%', marginCls: 'bg' },
            { name: 'Bervera 24×200ml (FBM)', profit: '£5', margin: '13%', marginCls: 'ba' }
          ],
          least: [
            { name: 'Bervera 24×200ml (FBM)', profit: '£5', margin: '13%', marginCls: 'ba', color: 'var(--amber)' }
          ]
        },
        us: {
          total: 4,
          profitable: 4,
          breakeven: 0,
          unprofitable: 0,
          periodLabel: 'November 2026',
          most: [
            { name: 'Hydrte 18oz — Nero', profit: '$17', margin: '20%', marginCls: 'bg' },
            { name: 'Hydrte 18oz — Slate', profit: '$26', margin: '19%', marginCls: 'ba' }
          ],
          least: [
            { name: 'Hydrte 11.8oz — Champagne', profit: '$13', margin: '17%', marginCls: 'ba', color: 'var(--amber)' },
            { name: 'Hydrte 11.8oz — Nero', profit: '$4', margin: '15%', marginCls: 'ba', color: 'var(--amber)' }
          ]
        }
      },
      margin: {
        pct: '3.0%',
        pctColor: 'red',
        note: 'Amazon UK · November 2026',
        rows: [
          { lbl: 'Gross Revenue', val: '£1,336' },
          { lbl: 'Selling Fees', val: '−£218', color: 'red' },
          { lbl: 'Fulfilment', val: '−£357', color: 'red' },
          { lbl: 'Ad Spend', val: '−£243', color: 'red' },
          { lbl: 'COGS', val: '−£479', color: 'red' },
          { lbl: 'Net Profit', val: '£39', color: 'green', strong: true }
        ]
      },
      // marginByMarket/statementByMarket: getStoreProfitAndLoss per channel (accrual, same method as the
      // blended UK cards above). US Nov net $29.85 / 10.6% on $280.88 net revenue. US has no ad account, so
      // Ad Spend is a real $0 (measured, not "no data").
      marginByMarket: {
        uk: {
          pct: '3.0%',
          pctColor: 'red',
          note: 'Amazon UK · November 2026',
          rows: [
            { lbl: 'Gross Revenue', val: '£1,336' },
            { lbl: 'Selling Fees', val: '−£218', color: 'red' },
            { lbl: 'Fulfilment', val: '−£357', color: 'red' },
            { lbl: 'Ad Spend', val: '−£243', color: 'red' },
            { lbl: 'COGS', val: '−£479', color: 'red' },
            { lbl: 'Net Profit', val: '£39', color: 'green', strong: true }
          ]
        },
        us: {
          pct: '10.6%',
          pctColor: 'amber',
          note: 'Amazon US · November 2026',
          rows: [
            { lbl: 'Gross Revenue', val: '$281' },
            { lbl: 'Selling Fees', val: '−$67', color: 'red' },
            { lbl: 'Fulfilment', val: '−$124', color: 'red' },
            { lbl: 'Ad Spend', val: '$0', color: 'red' },
            { lbl: 'COGS', val: '−$59', color: 'red' },
            { lbl: 'Net Profit', val: '$30', color: 'green', strong: true }
          ]
        }
      },
      statement: {
        fixedLabel: 'Amazon UK · November 2026',
        groups: [
          {
            header: 'Income',
            rows: [
              { lbl: 'Shipped product sales', amount: '£1,439', pct: '107.7%', unit: '£21.16' },
              { lbl: 'Promotions', amount: '−£36', pct: '−2.7%', unit: '−£0.53' },
              { lbl: 'Refunds', amount: '−£72', pct: '−5.4%', unit: '−£1.05' },
              { lbl: 'Other income', amount: '£4', pct: '0.3%', unit: '£0.06' },
              { lbl: 'Other adjustments', amount: '£1', pct: '0.1%', unit: '£0.02' },
              { lbl: 'Net revenue', amount: '£1,336', pct: '100.0%', unit: '£19.65', total: true }
            ]
          },
          {
            header: 'Expenses',
            rows: [
              { lbl: 'Advertising', amount: '£243', pct: '18.2%', unit: '£3.58' },
              { lbl: 'Selling fees', amount: '£218', pct: '16.3%', unit: '£3.21' },
              { lbl: 'Fulfilment and shipping', amount: '£357', pct: '26.7%', unit: '£5.25' },
              { lbl: 'Cost of goods', amount: '£479', pct: '35.8%', unit: '£7.04' },
              { lbl: 'Total expenses', amount: '£1,297', pct: '97.0%', unit: '£19.07', total: true }
            ]
          },
          {
            header: 'Profit',
            rows: [
              { lbl: 'PROFIT', amount: '£39', pct: '3.0%', unit: '£0.58', total: true, profit: true },
              { lbl: 'Profit %', amount: '3.0%', accent: 'red' }
            ]
          },
          {
            header: 'Metrics',
            rows: [
              { lbl: 'Units sold', amount: '70' },
              { lbl: 'Orders', amount: '68' }
            ]
          }
        ]
      },
      statementByMarket: {
        uk: {
          fixedLabel: 'Amazon UK · November 2026',
          groups: [
            {
              header: 'Income',
              rows: [
                { lbl: 'Shipped product sales', amount: '£1,439', pct: '107.7%', unit: '£21.16' },
                { lbl: 'Promotions', amount: '−£36', pct: '−2.7%', unit: '−£0.53' },
                { lbl: 'Refunds', amount: '−£72', pct: '−5.4%', unit: '−£1.05' },
                { lbl: 'Other income', amount: '£4', pct: '0.3%', unit: '£0.06' },
                { lbl: 'Other adjustments', amount: '£1', pct: '0.1%', unit: '£0.02' },
                { lbl: 'Net revenue', amount: '£1,336', pct: '100.0%', unit: '£19.65', total: true }
              ]
            },
            {
              header: 'Expenses',
              rows: [
                { lbl: 'Advertising', amount: '£243', pct: '18.2%', unit: '£3.58' },
                { lbl: 'Selling fees', amount: '£218', pct: '16.3%', unit: '£3.21' },
                { lbl: 'Fulfilment and shipping', amount: '£357', pct: '26.7%', unit: '£5.25' },
                { lbl: 'Cost of goods', amount: '£479', pct: '35.8%', unit: '£7.04' },
                { lbl: 'Total expenses', amount: '£1,297', pct: '97.0%', unit: '£19.07', total: true }
              ]
            },
            {
              header: 'Profit',
              rows: [
                { lbl: 'PROFIT', amount: '£39', pct: '3.0%', unit: '£0.58', total: true, profit: true },
                { lbl: 'Profit %', amount: '3.0%', accent: 'red' }
              ]
            },
            {
              header: 'Metrics',
              rows: [
                { lbl: 'Units sold', amount: '70' },
                { lbl: 'Orders', amount: '68' }
              ]
            }
          ]
        },
        us: {
          fixedLabel: 'Amazon US · November 2026',
          groups: [
            {
              header: 'Income',
              rows: [
                { lbl: 'Shipped product sales', amount: '$281', pct: '100.0%', unit: '$10.80' },
                { lbl: 'Promotions', amount: '−$16', pct: '−5.6%', unit: '−$0.60' },
                { lbl: 'Refunds', amount: '$0', pct: '0.0%', unit: '$0.00' },
                { lbl: 'Other income', amount: '$16', pct: '5.6%', unit: '$0.60' },
                { lbl: 'Net revenue', amount: '$281', pct: '100.0%', unit: '$10.80', total: true }
              ]
            },
            {
              header: 'Expenses',
              rows: [
                { lbl: 'Advertising', amount: '$0', pct: '0.0%', unit: '$0.00' },
                { lbl: 'Selling fees', amount: '$67', pct: '23.9%', unit: '$2.58' },
                { lbl: 'Fulfilment and shipping', amount: '$124', pct: '44.3%', unit: '$4.79' },
                { lbl: 'Cost of goods', amount: '$59', pct: '21.1%', unit: '$2.28' },
                { lbl: 'Total expenses', amount: '$251', pct: '89.4%', unit: '$9.65', total: true }
              ]
            },
            {
              header: 'Profit',
              rows: [
                { lbl: 'PROFIT', amount: '$30', pct: '10.6%', unit: '$1.15', total: true, profit: true },
                { lbl: 'Profit %', amount: '10.6%', accent: 'amber' }
              ]
            },
            {
              header: 'Metrics',
              rows: [
                { lbl: 'Units sold', amount: '26' },
                { lbl: 'Orders', amount: '26' }
              ]
            }
          ]
        }
      },
      mkt: [
        { name: 'Amazon UK', flag: 'gb', revenue: '£1,336', adspend: '£243', net: '£39', netColor: 'green', margin: '3.0%', marginCls: 'br' },
        { name: 'Amazon US', flag: 'us', revenue: '$281', adspend: '$0', net: '$30', netColor: 'green', margin: '10.6%', marginCls: 'ba' }
      ]
    },

    // Advertising — UK ads active continuously since late July (paused May–Jun, active Mar–Apr before that).
    // November spend £243 (Oct £474, −49%) after the October ramp; ad sales £636, ACOS 38.2%, ROAS 2.62×.
    // KPI row, metrics and chart come from the daily warehouse build (dateRanges/WAREHOUSE block); the budgets
    // table and campaign row below use the same warehouse monthly figures (Sep £191 / Oct £474 / Nov £243).
    advertising: {
      metrics: [
            { lbl: 'Total Spend', val: '£474', id: 'a-spend' },
            { lbl: 'Ad Sales',    val: '£973' },
            { lbl: 'ACOS',        val: '48.8%', color: 'amber' },
            { lbl: 'TACOS',       val: '27.6%', id: 'a-tacos' },
            { lbl: 'ROAS',        val: '2.05×', id: 'a-roas' },
            { lbl: 'Avg. CPC',    val: '—' }
          ],
      budgets: {
        headers: ['Sep', 'Oct', 'Spend Nov', 'Plan'],
        subLabel: 'Active Nov 2026 · continuing from Jul (paused May–Jun before that)',
        rows: [
          { name: 'Amazon UK', flag: 'gb', cells: ['£191', '£474', '£243', 'TBC'] },
          { name: 'Amazon US', flag: 'us', cells: ['$0', '$0', '$0', 'TBC'] },
          { name: 'Total', total: true, cells: ['£191', '£474', '£243', '—'] }
        ]
      },
      forecast: [
        { month: 'Dec', budget: 'TBC', pct: 3, opacity: 0.5, tacos: '—', tacosColor: 'muted', roas: '—' },
        { month: 'Jan', budget: 'TBC', pct: 3, opacity: 0.4, tacos: '—', tacosColor: 'muted', roas: '—' }
      ],
      campaigns: [
        { name: 'All active campaigns', type: 'Amazon UK · November 2026', spend: '£243', sales: '£636', acos: '38.2%', acosCls: 'br', roas: '2.62×', cpc: '—', status: 'Active', statusCls: 'bg' }
      ]
    }
  }
};

/* PREV-MONTH-START — month-on-month comparison rows for the Products tables (Last Month · October 2026); see tools/bake-prev-month.js */
(function () { var P = window.DASHBOARD_DATA && window.DASHBOARD_DATA.sections && window.DASHBOARD_DATA.sections.products;
  if (P) P.prevMonth = {"table":[{"flag":"gb","name":"Amazon UK","revenue":"£1,716","units":"83","orders":"79","cvr":"9.0%","cvrCls":"bg","aov":"£21.73"},{"flag":"us","name":"Amazon US","revenue":"$390","units":"25","orders":"23","cvr":"3.8%","cvrCls":"br","aov":"$16.97"}],"groups":{"uk":[{"name":"Bervera 24×200ml (FBA)","sales":"£932","units":"29","pct":"54%","adSpend":"£90","tacos":"9.6%","tacosCls":"bg","cvr":"12.1%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Bervera 6×200ml","sales":"£754","units":"53","pct":"44%","adSpend":"£381","tacos":"50.5%","tacosCls":"br","cvr":"10.0%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Bervera 24×200ml (FBM)","sales":"£30","units":"1","pct":"2%","adSpend":"£4","tacos":"13.9%","tacosCls":"bg","cvr":"0.0%","cvrCls":"br","oosRate":"0%","oosCls":"bg"}],"us":[{"name":"Hydrte 18oz — Nero","sales":"$121","units":"7","pct":"31%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 18oz — Slate","sales":"$115","units":"6","pct":"30%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 11.8oz — Champagne","sales":"$102","units":"8","pct":"26%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 11.8oz — Nero","sales":"$52","units":"4","pct":"13%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}],"all":[{"name":"Bervera 24×200ml (FBA)","sales":"£932","units":"29","pct":"54%","adSpend":"£90","tacos":"9.6%","tacosCls":"bg","cvr":"12.1%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Bervera 6×200ml","sales":"£754","units":"53","pct":"44%","adSpend":"£381","tacos":"50.5%","tacosCls":"br","cvr":"10.0%","cvrCls":"bg","oosRate":"0%","oosCls":"bg"},{"name":"Bervera 24×200ml (FBM)","sales":"£30","units":"1","pct":"2%","adSpend":"£4","tacos":"13.9%","tacosCls":"bg","cvr":"0.0%","cvrCls":"br","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 18oz — Nero","sales":"$121","units":"7","pct":"31%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 18oz — Slate","sales":"$115","units":"6","pct":"30%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 11.8oz — Champagne","sales":"$102","units":"8","pct":"26%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"},{"name":"Hydrte 11.8oz — Nero","sales":"$52","units":"4","pct":"13%","adSpend":"$0","tacos":"—","tacosCls":"bb","cvr":"n/a","cvrCls":"bb","oosRate":"0%","oosCls":"bg"}]}}; })();
/* PREV-MONTH-END */

/* WAREHOUSE-START — numbers from the TDS Data Warehouse, data to 2026-12-31; see tools/warehouse/run.js */
(function () { var D = window.DASHBOARD_DATA; if (!D || !D.dateRanges) return;
  var O = {"mtd":{"label":"Month to date (no days yet; showing December 2026)","shortLabel":"Dec 2026","dataTo":"2026-12-31","rev":"£1,098","revD":"▼ 25.1% vs Nov","revC":"dd","revS":"Amazon UK actual","adSales":"£422","adSalesD":"38.4% of revenue","adSalesC":"df","adSalesS":"£126 spend → £422 ad sales · ad sales still settling (up to 14 days)","spend":"£126","spendD":"▼ 48.2% vs Nov (£242)","spendC":"du","spendS":"ACOS 29.7%","tacos":"11.4%","tacosD":"▼ 5.1pp vs Nov (16.5%)","tacosC":"du","tacosS":"Target —","roas":"3.36×","roasD":"▲ from 2.62× Nov","roasC":"du","roasS":"ad sales still settling (up to 14 days)","tacosAd":"11.4%","tacosAdD":"▼ 5.1pp vs Nov (16.5%)","tacosAdC":"du","tacosAdS":"£126 spend","roasAd":"3.36×","roasAdD":"ACOS 29.7%","roasAdC":"du","roasAdS":"£422 ad sales","aov":"£23.86","aovD":"AOV (per order)","aovC":"df","aovS":"UK · 46 orders","mktRows":[["UK","gb","£0","£126","br","▲ no budget","£1,098","ba","11.4%"],["US","us","$0","$0","bg","—","$321","bg","—"],["Total","","£0","£126","br","▲ over","£1,098","ba","11.4%"]],"revChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[60,47,33,75,14,47,160,14,0,76,13,112,38,13,46,13,0,58,0,13,33,0,46,25,0,33,33,33,0,66,0],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[4,8,11,5,5,7,6,4,6,7,4,9,8,6,6,6,2,3,4,6,5,2,0,0,0,0,0,0,0,0,0],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[60,47,33,75,14,47,160,14,0,76,13,112,38,13,46,13,0,58,0,13,33,0,46,25,0,33,33,33,0,66,0],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[4,8,11,5,5,7,6,4,6,7,4,9,8,6,6,6,2,3,4,6,5,2,0,0,0,0,0,0,0,0,0],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":1000,"yTicks":["£1k","£750","£500","£250","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[422]},{"color":"#a7ab90","values":[676]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£422","acos":"29.7%"}]},"sec":{"overviewActuals":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£1,098","dCls":"dd","d":"▼ vs £1,466 Nov","s":"Amazon UK"},{"bar":"#1e4fa0","lbl":"US Sales","val":"$321","dCls":"dd","d":"▼ vs $350 Nov","s":"Amazon US"},{"bar":"#3B6D11","lbl":"Orders","val":"69","dCls":"df","d":"UK 46 · US 23","s":"Dec 2026"},{"bar":"#C8A84B","lbl":"Units","val":"72","dCls":"df","d":"UK 47 · US 25","s":"Dec 2026"}],"cvr":[{"label":"Amazon UK","flag":"gb","pct":12,"valText":"12.1%","color":"green"},{"label":"Amazon US","flag":"us","pct":5,"valText":"5.0%","color":"amber"}]},"products":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£1,098","dCls":"dd","d":"▼ vs £1,466 Nov","s":"Dec 2026"},{"bar":"#3B6D11","lbl":"Orders","val":"69","dCls":"df","d":"UK 46 · US 23","s":"Dec 2026"},{"bar":"#1e4fa0","lbl":"Units","val":"72","dCls":"df","d":"UK 47 · US 25","s":"Dec 2026"},{"bar":"#C8A84B","lbl":"AOV (UK)","val":"£23.86","dCls":"df","d":"Dec 2026","s":"US $13.97"}],"table":[{"flag":"gb","name":"Amazon UK","revenue":"£1,098","units":"47","orders":"46","cvr":"12.1%","cvrCls":"bg","aov":"£23.86"},{"flag":"us","name":"Amazon US","revenue":"$321","units":"25","orders":"23","cvr":"5.0%","cvrCls":"ba","aov":"$13.97"}]},"advertising":{"metrics":[{"lbl":"Total Spend","val":"£126","id":"a-spend"},{"lbl":"Ad Sales","val":"£422"},{"lbl":"ACOS","val":"29.7%","color":"green"},{"lbl":"TACOS","val":"11.4%","id":"a-tacos"},{"lbl":"ROAS","val":"3.36×","id":"a-roas"},{"lbl":"Avg. CPC","val":"£0.59"}]}},"sectionFallback":"may"},"may":{"label":"December 2026","shortLabel":"Dec 2026","dataTo":"2026-12-31","rev":"£1,098","revD":"▼ 25.1% vs Nov","revC":"dd","revS":"Amazon UK actual","adSales":"£422","adSalesD":"38.4% of revenue","adSalesC":"df","adSalesS":"£126 spend → £422 ad sales","spend":"£126","spendD":"▼ 48.2% vs Nov (£242)","spendC":"du","spendS":"ACOS 29.7%","tacos":"11.4%","tacosD":"▼ 5.1pp vs Nov (16.5%)","tacosC":"du","tacosS":"Target —","roas":"3.36×","roasD":"▲ from 2.62× Nov","roasC":"du","roasS":"47 units · ASP £23.35","tacosAd":"11.4%","tacosAdD":"▼ 5.1pp vs Nov (16.5%)","tacosAdC":"du","tacosAdS":"£126 spend","roasAd":"3.36×","roasAdD":"ACOS 29.7%","roasAdC":"du","roasAdS":"£422 ad sales","aov":"£23.86","aovD":"AOV (per order)","aovC":"df","aovS":"UK · 46 orders","mktRows":[["UK","gb","£0","£126","br","▲ no budget","£1,098","ba","11.4%"],["US","us","$0","$0","bg","—","$321","bg","—"],["Total","","£0","£126","br","▲ over","£1,098","ba","11.4%"]],"revChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[60,47,33,75,14,47,160,14,0,76,13,112,38,13,46,13,0,58,0,13,33,0,46,25,0,33,33,33,0,66,0],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[4,8,11,5,5,7,6,4,6,7,4,9,8,6,6,6,2,3,4,6,5,2,0,0,0,0,0,0,0,0,0],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"adChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Dec","","","","","6 Dec","","","","","11 Dec","","","","","16 Dec","","","","","21 Dec","","","","","26 Dec","","","","","31 Dec"],"xHighlight":"#404935","grain":"day","subtitle":"Daily revenue and ad spend · Dec 2026","series":[{"color":"#404935","values":[60,47,33,75,14,47,160,14,0,76,13,112,38,13,46,13,0,58,0,13,33,0,46,25,0,33,33,33,0,66,0],"main":true,"area":true,"dots":false},{"color":"#a7ab90","values":[4,8,11,5,5,7,6,4,6,7,4,9,8,6,6,6,2,3,4,6,5,2,0,0,0,0,0,0,0,0,0],"dash":true,"dots":false}],"legend":[{"name":"Revenue (daily)","color":"#404935"},{"name":"Ad Spend (daily)","color":"#a7ab90"}]},"revBreakChart":{"max":1000,"yTicks":["£1k","£750","£500","£250","£0"],"xLabels":["Dec"],"series":[{"color":"#404935","values":[422]},{"color":"#a7ab90","values":[676]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£422","acos":"29.7%"}]},"sec":{"overviewActuals":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£1,098","dCls":"dd","d":"▼ vs £1,466 Nov","s":"Amazon UK"},{"bar":"#1e4fa0","lbl":"US Sales","val":"$321","dCls":"dd","d":"▼ vs $350 Nov","s":"Amazon US"},{"bar":"#3B6D11","lbl":"Orders","val":"69","dCls":"df","d":"UK 46 · US 23","s":"Dec 2026"},{"bar":"#C8A84B","lbl":"Units","val":"72","dCls":"df","d":"UK 47 · US 25","s":"Dec 2026"}],"cvr":[{"label":"Amazon UK","flag":"gb","pct":12,"valText":"12.1%","color":"green"},{"label":"Amazon US","flag":"us","pct":5,"valText":"5.0%","color":"amber"}]},"products":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£1,098","dCls":"dd","d":"▼ vs £1,466 Nov","s":"Dec 2026"},{"bar":"#3B6D11","lbl":"Orders","val":"69","dCls":"df","d":"UK 46 · US 23","s":"Dec 2026"},{"bar":"#1e4fa0","lbl":"Units","val":"72","dCls":"df","d":"UK 47 · US 25","s":"Dec 2026"},{"bar":"#C8A84B","lbl":"AOV (UK)","val":"£23.86","dCls":"df","d":"Dec 2026","s":"US $13.97"}],"table":[{"flag":"gb","name":"Amazon UK","revenue":"£1,098","units":"47","orders":"46","cvr":"12.1%","cvrCls":"bg","aov":"£23.86"},{"flag":"us","name":"Amazon US","revenue":"$321","units":"25","orders":"23","cvr":"5.0%","cvrCls":"ba","aov":"$13.97"}]},"advertising":{"metrics":[{"lbl":"Total Spend","val":"£126","id":"a-spend"},{"lbl":"Ad Sales","val":"£422"},{"lbl":"ACOS","val":"29.7%","color":"green"},{"lbl":"TACOS","val":"11.4%","id":"a-tacos"},{"lbl":"ROAS","val":"3.36×","id":"a-roas"},{"lbl":"Avg. CPC","val":"£0.59"}]}}},"3m":{"label":"Oct–Dec 2026","shortLabel":"Oct–Dec 2026","dataTo":"2026-12-31","rev":"£4,280","revD":"3-month total","revC":"df","revS":"Amazon UK actual","adSales":"£2,092","adSalesD":"3-month total","adSalesC":"df","adSalesS":"48.9% of revenue","spend":"£842","spendD":"3-month total","spendC":"df","spendS":"ACOS 40.3%","tacos":"19.7%","tacosD":"3-month blended","tacosC":"dd","tacosS":"Target —","roas":"2.48×","roasD":"3-month avg","roasC":"df","roasS":"200 units · ASP £21.40","tacosAd":"19.7%","tacosAdD":"3-month blended","tacosAdC":"dd","tacosAdS":"£842 spend","roasAd":"2.48×","roasAdD":"ACOS 40.3%","roasAdC":"df","roasAdS":"£2,092 ad sales","aov":"£22.17","aovD":"3-month AOV","aovC":"df","aovS":"UK · 193 orders","mktRows":[["UK","gb","£0","£842","br","▲ no budget","£4,280","ba","19.7%"],["US","us","$0","$0","bg","—","$1,062","bg","—"],["Total","","£0","£842","br","▲ over","£4,280","ba","19.7%"]],"revChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Oct–Dec 2026","series":[{"color":"#404935","values":[478,468,490,239,197,294,387,395,342,343,309,149,190],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[140,118,151,55,30,46,42,80,67,44,47,23,0],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"adChart":{"max":500,"yTicks":["£500","£375","£250","£125","£0"],"xLabels":["1 Oct","","15 Oct","","29 Oct","","12 Nov","","26 Nov","","10 Dec","","24 Dec"],"xHighlight":"#404935","grain":"week","subtitle":"Weekly revenue and ad spend · Oct–Dec 2026","series":[{"color":"#404935","values":[478,468,490,239,197,294,387,395,342,343,309,149,190],"main":true,"area":true,"dots":true},{"color":"#a7ab90","values":[140,118,151,55,30,46,42,80,67,44,47,23,0],"dash":true,"dots":true}],"legend":[{"name":"Revenue (weekly)","color":"#404935"},{"name":"Ad Spend (weekly)","color":"#a7ab90"}]},"revBreakChart":{"max":2000,"yTicks":["£2k","£1.5k","£1k","£500","£0"],"xLabels":["Oct","Nov","Dec"],"series":[{"color":"#404935","values":[1034,636,422]},{"color":"#a7ab90","values":[682,830,676]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"campaignMix":{"slices":[{"name":"Sponsored Products","color":"#404935","pct":100,"sales":"£2,092","acos":"40.3%"}]},"sec":{"overviewActuals":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£4,280","dCls":"df","d":"Oct–Dec 2026","s":"Amazon UK"},{"bar":"#1e4fa0","lbl":"US Sales","val":"$1,062","dCls":"df","d":"Oct–Dec 2026","s":"Amazon US"},{"bar":"#3B6D11","lbl":"Orders","val":"265","dCls":"df","d":"UK 193 · US 72","s":"Oct–Dec 2026"},{"bar":"#C8A84B","lbl":"Units","val":"276","dCls":"df","d":"UK 200 · US 76","s":"Oct–Dec 2026"}],"cvr":[{"label":"Amazon UK","flag":"gb","pct":12,"valText":"11.6%","color":"green"},{"label":"Amazon US","flag":"us","pct":5,"valText":"5.1%","color":"amber"}]},"products":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£4,280","dCls":"df","d":"Oct–Dec 2026","s":"Oct–Dec 2026"},{"bar":"#3B6D11","lbl":"Orders","val":"265","dCls":"df","d":"UK 193 · US 72","s":"Oct–Dec 2026"},{"bar":"#1e4fa0","lbl":"Units","val":"276","dCls":"df","d":"UK 200 · US 76","s":"Oct–Dec 2026"},{"bar":"#C8A84B","lbl":"AOV (UK)","val":"£22.17","dCls":"df","d":"Oct–Dec 2026","s":"US $14.75"}],"table":[{"flag":"gb","name":"Amazon UK","revenue":"£4,280","units":"200","orders":"193","cvr":"11.6%","cvrCls":"bg","aov":"£22.17"},{"flag":"us","name":"Amazon US","revenue":"$1,062","units":"76","orders":"72","cvr":"5.1%","cvrCls":"ba","aov":"$14.75"}]},"advertising":{"metrics":[{"lbl":"Total Spend","val":"£842","id":"a-spend"},{"lbl":"Ad Sales","val":"£2,092"},{"lbl":"ACOS","val":"40.3%","color":"amber"},{"lbl":"TACOS","val":"19.7%","id":"a-tacos"},{"lbl":"ROAS","val":"2.48×","id":"a-roas"},{"lbl":"Avg. CPC","val":"£0.79"}]}}},"6m":{"label":"Year to Date · Jan–Dec 2026","shortLabel":"YTD 2026","dataTo":"2026-12-31","rev":"£16,158","revD":"year-to-date total","revC":"df","revS":"Amazon UK actual","adSales":"£4,796","adSalesD":"year-to-date total","adSalesC":"df","adSalesS":"29.7% of revenue","spend":"£1,859","spendD":"year-to-date total","spendC":"df","spendS":"ACOS 38.8%","tacos":"11.5%","tacosD":"year-to-date blended","tacosC":"dd","tacosS":"Target —","roas":"2.58×","roasD":"year-to-date avg","roasC":"df","roasS":"712 units · ASP £22.69","tacosAd":"11.5%","tacosAdD":"year-to-date blended","tacosAdC":"dd","tacosAdS":"£1,859 spend","roasAd":"2.58×","roasAdD":"ACOS 38.8%","roasAdC":"df","roasAdS":"£4,796 ad sales","aov":"£24.78","aovD":"year-to-date AOV","aovC":"df","aovS":"UK · 652 orders","mktRows":[["UK","gb","£0","£1,859","br","▲ no budget","£16,158","ba","11.5%"],["US","us","$0","$0","bg","—","$4,461","bg","—"],["Total","","£0","£1,859","br","▲ over","£16,158","ba","11.5%"]],"revChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[0,240,1992,2460,2911,836,624,1347,1469,1716,1466,1098],"main":true,"area":true},{"color":"#a7ab90","values":[0,0,207,281,0,0,110,228,191,474,242,126],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"adChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"xHighlight":"#404935","series":[{"color":"#404935","values":[0,240,1992,2460,2911,836,624,1347,1469,1716,1466,1098],"main":true,"area":true},{"color":"#a7ab90","values":[0,0,207,281,0,0,110,228,191,474,242,126],"dash":true}],"legend":[{"name":"Revenue","color":"#404935"},{"name":"Ad Spend","color":"#a7ab90"}],"subtitle":"Monthly revenue and ad spend · 12 months"},"revBreakChart":{"max":4000,"yTicks":["£4k","£3k","£2k","£1k","£0"],"xLabels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"series":[{"color":"#404935","values":[0,0,638,787,0,0,171,627,481,1034,636,422]},{"color":"#a7ab90","values":[0,240,1354,1673,2911,836,453,720,988,682,830,676]}],"legend":[{"name":"Ad sales","color":"#404935"},{"name":"Organic","color":"#a7ab90"}]},"sec":{"overviewActuals":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£16,158","dCls":"df","d":"YTD 2026","s":"Amazon UK"},{"bar":"#1e4fa0","lbl":"US Sales","val":"$4,461","dCls":"df","d":"YTD 2026","s":"Amazon US"},{"bar":"#3B6D11","lbl":"Orders","val":"884","dCls":"df","d":"UK 652 · US 232","s":"YTD 2026"},{"bar":"#C8A84B","lbl":"Units","val":"965","dCls":"df","d":"UK 712 · US 253","s":"YTD 2026"}],"cvr":[{"label":"Amazon UK","flag":"gb","pct":14,"valText":"14.4%","color":"green"},{"label":"Amazon US","flag":"us","pct":4,"valText":"3.6%","color":"amber"}]},"products":{"kpis":[{"bar":"#2C3420","lbl":"UK Sales","val":"£16,158","dCls":"df","d":"YTD 2026","s":"YTD 2026"},{"bar":"#3B6D11","lbl":"Orders","val":"884","dCls":"df","d":"UK 652 · US 232","s":"YTD 2026"},{"bar":"#1e4fa0","lbl":"Units","val":"965","dCls":"df","d":"UK 712 · US 253","s":"YTD 2026"},{"bar":"#C8A84B","lbl":"AOV (UK)","val":"£24.78","dCls":"df","d":"YTD 2026","s":"US $19.23"}],"table":[{"flag":"gb","name":"Amazon UK","revenue":"£16,158","units":"712","orders":"652","cvr":"14.4%","cvrCls":"bg","aov":"£24.78"},{"flag":"us","name":"Amazon US","revenue":"$4,461","units":"253","orders":"232","cvr":"3.6%","cvrCls":"ba","aov":"$19.23"}]},"advertising":{"metrics":[{"lbl":"Total Spend","val":"£1,859","id":"a-spend"},{"lbl":"Ad Sales","val":"£4,796"},{"lbl":"ACOS","val":"38.8%","color":"amber"},{"lbl":"TACOS","val":"11.5%","id":"a-tacos"},{"lbl":"ROAS","val":"2.58×","id":"a-roas"},{"lbl":"Avg. CPC","val":"£0.81"}]}}}};
  Object.keys(O).forEach(function (k) {
    var cur = D.dateRanges[k] || {}, incomingSec = O[k].sec, oldSec = cur.sec;
    D.dateRanges[k] = Object.assign(cur, O[k]);
    if (incomingSec) D.dateRanges[k].sec = Object.assign({}, oldSec || {}, incomingSec);
  });
  var S = {"inventory":{"kpis":[{"bar":"green","lbl":"In Stock","val":"7","dCls":"du","d":"products · 0 OOS","s":"stock as of 1 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"703","dCls":"df","d":"FBA + FBM total","s":"across 7 products"},{"bar":"green","lbl":"Stock-up Watch","val":"0","dCls":"du","d":"none flagged","s":"lowest cover ~50 days (Flat Water Bottle for Purse)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}],"stock":[{"dot":"dg","name":"Coconut Water 24x200ml","note":"B0CQRHMWFL · UK · sold 26 in 30 days","units":"361 units","days":"~417 days"},{"dot":"dg","name":"Coconut Water 6x200ml","note":"B0D29PL6NJ · UK · sold 21 in 30 days","units":"109 units","days":"~156 days"},{"dot":"dg","name":"Flat Water Bottle for Purse","note":"B0B1N844DS · US · sold 9 in 30 days","units":"15 units","days":"~50 days"},{"dot":"dg","name":"Slim Water Bottle","note":"B0CRKS94F1 · US · sold 6 in 30 days","units":"29 units","days":"~145 days"},{"dot":"dg","name":"Slim Mini Flat Cute Water Bottle","note":"B0CHJNPWHV · US · sold 4 in 30 days","units":"42 units","days":"~315 days"},{"dot":"dg","name":"Flat Water Bottle for Purse","note":"B0B1N7759K · US · sold 3 in 30 days","units":"65 units","days":"~650 days"},{"dot":"dg","name":"Coconut Water 6x750ml","note":"B0FKH4TRFH · UK · sold 1 in 30 days","units":"82 units","days":"~2,460 days"}],"restock":[{"level":"green","title":"No stock-up needed","sub":"every selling product has 30+ days of cover · stock as of 1 Jan"}],"kpisByMarket":{"uk":[{"bar":"green","lbl":"In Stock","val":"3","dCls":"du","d":"products · 0 OOS","s":"stock as of 2 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"552","dCls":"df","d":"FBA + FBM total","s":"across 3 products"},{"bar":"green","lbl":"Stock-up Watch","val":"0","dCls":"du","d":"none flagged","s":"lowest cover ~156 days (Coconut Water 6x200ml)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}],"us":[{"bar":"green","lbl":"In Stock","val":"4","dCls":"du","d":"products · 0 OOS","s":"stock as of 1 Jan"},{"bar":"#404935","lbl":"Units on Hand","val":"151","dCls":"df","d":"FBA total","s":"across 4 products"},{"bar":"green","lbl":"Stock-up Watch","val":"0","dCls":"du","d":"none flagged","s":"lowest cover ~50 days (Flat Water Bottle for Purse)"},{"bar":"green","lbl":"Out of Stock","val":"0","dCls":"du","d":"selling products","s":"sold in the last 6 months"}]},"stockByMarket":{"uk":[{"dot":"dg","name":"Coconut Water 24x200ml","note":"B0CQRHMWFL · UK · sold 26 in 30 days","units":"361 units","days":"~417 days"},{"dot":"dg","name":"Coconut Water 6x200ml","note":"B0D29PL6NJ · UK · sold 21 in 30 days","units":"109 units","days":"~156 days"},{"dot":"dg","name":"Coconut Water 6x750ml","note":"B0FKH4TRFH · UK · sold 1 in 30 days","units":"82 units","days":"~2,460 days"}],"us":[{"dot":"dg","name":"Flat Water Bottle for Purse","note":"B0B1N844DS · US · sold 9 in 30 days","units":"15 units","days":"~50 days"},{"dot":"dg","name":"Slim Water Bottle","note":"B0CRKS94F1 · US · sold 6 in 30 days","units":"29 units","days":"~145 days"},{"dot":"dg","name":"Slim Mini Flat Cute Water Bottle","note":"B0CHJNPWHV · US · sold 4 in 30 days","units":"42 units","days":"~315 days"},{"dot":"dg","name":"Flat Water Bottle for Purse","note":"B0B1N7759K · US · sold 3 in 30 days","units":"65 units","days":"~650 days"}]},"restockByMarket":{"uk":[{"level":"green","title":"No stock-up needed","sub":"every selling product has 30+ days of cover · stock as of 2 Jan"}],"us":[{"level":"green","title":"No stock-up needed","sub":"every selling product has 30+ days of cover · stock as of 1 Jan"}]}}}; D.sections = D.sections || {};
  Object.keys(S).forEach(function (sec) { var T = D.sections[sec] = D.sections[sec] || {};
    Object.keys(S[sec]).forEach(function (k) { T[k] = /ByPeriod$/.test(k) ? Object.assign(T[k] || {}, S[sec][k]) : S[sec][k]; }); });
  D.warehouse = {"asOf":"2026-12-31","productsTo":null,"adsApiFrom":"2026-07-25","builtAt":"2027-01-02T14:51:34.931Z","source":"TDS Data Warehouse (BigQuery amazon_ads)"}; })();
/* WAREHOUSE-END */
