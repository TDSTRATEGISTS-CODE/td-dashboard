// Which clients the warehouse generator builds, and from which TDS Data Warehouse accounts (BigQuery tds-amazon-ads.amazon_ads).
// Profile IDs are the Amazon Ads profile IDs used as account keys in the warehouse (xecutive-ads src/config.js allowlist).
// A client is only built when it is listed here; everything else in td-dashboard is untouched.
'use strict';

// inventory: true = the Inventory page (stock, cover, stock-up list) is built from the warehouse's daily stock snapshot
// (inventory.js) instead of the monthly rebake. Off by default: every build prints it, only switched-on clients write it.
module.exports = {
  balance8: {
    currency: 'GBP', symbol: '£', timezone: 'Europe/London',
    // One market: the market row label and flag are taken from the existing data.js, only the numbers change.
    markets: [{ key: 'uk', profileId: '783989167267519', stockLabel: 'UK' }],
    periods: ['mtd', 'may', '3m', '12m'],
    inventory: true, // Inventory page from the warehouse (Ryan, 2 Dec 2026)
    live: true, // built and committed daily (Ryan, 22 Nov 2026)
  },
  abimax: {
    currency: 'USD', symbol: '$', timezone: 'America/Los_Angeles',
    markets: [{ key: 'all', profileId: '4302554244642336', stockLabel: 'US' }],
    periods: ['mtd', 'may', '3m', '6m'],
    launch: '2026-03', // "Since Launch" (6m key) starts with the first sale, March 2026
    stockUpDays: [30, 60], // US FBA from overseas: stock-up this week under 30 days cover, soon under 60 (rebake practice)
    inventory: true, // Inventory page from the warehouse (Ryan, 2 Dec 2026)
    live: true, // built and committed daily (Ryan, 29 Nov 2026)
  },
  // Multi-market: each market converted to £ at the hand-baked file's fixed rates; Ireland is sales-only (no Ads profile).
  nkv: {
    currency: 'GBP', symbol: '£', timezone: 'Europe/London',
    markets: [
      { key: 'uk', code: 'UK', flag: 'gb', profileId: '2512597432650618', fx: 1 },
      { key: 'irl', code: 'IRL', flag: 'ie', profileId: 'MS-86715690', fx: 0.855 },
      { key: 'usa', code: 'USA', flag: 'us', profileId: '3047445977540916', fx: 0.78 },
    ],
    periods: ['mtd', 'may', '3m', '6m', '12m'],
    ytd: true, // the 6m key is "Year to Date" (Jan to Last Month), as the dropdown says
    stockPools: [['uk', 'irl'], ['usa']], // Ireland sells from the UK FBA stock; the US has its own
    // SKU List statuses (UK Status → UK and IRL, US Status → USA) via the NKV sheet proxy's ?skulist=1 (tools/nkv-proxy-skulist.gs).
    // Until that file is deployed the proxy returns no skuList and the build carries on without statuses.
    skuListUrl: 'https://script.google.com/macros/s/AKfycbxI6OBbwmEARX7-LzF_XzyOTKAL2AbIIDl8xeUWl0-be7rL10JXi2GbgPxnEagN4o7Cww/exec?skulist=1',
    inventory: true, // Inventory page from the warehouse (Ryan, 2 Dec 2026)
    live: true, // built and committed daily (Ryan, 29 Nov 2026)
  },
  // Four EU markets, all EUR (no conversion). Netherlands is not live (CLAUDE.md): not built, its mktRows row stays as baked.
  amacx: {
    currency: 'EUR', symbol: '€', timezone: 'Europe/Paris',
    markets: [
      { key: 'de', code: 'DE', flag: 'de', profileId: '3482210927956978', fx: 1 },
      // FR: the daily pull had lost rows (Oct 2026 €67 vs €173 at Amazon). Re-pulled 30 Nov for the days Amazon still keeps
      // (~95 days); earlier days stay short, so Ads API figures only from 1 Sep, MerchantSpring before.
      { key: 'fr', code: 'FR', flag: 'fr', profileId: '3517192262662766', fx: 1, adsFrom: '2026-09-01' },
      { key: 'es', code: 'ES', flag: 'es', profileId: '455713066943443', fx: 1 },
      { key: 'it', code: 'IT', flag: 'it', profileId: '1996279639090983', fx: 1 },
    ],
    periods: ['mtd', 'may', '3m', '6m', '12m'],
    ytd: true, // the 6m key is "Year to Date", as the dropdown says
    stockPools: [['de', 'fr', 'es', 'it']], // one pooled EU FBM stock (CLAUDE.md: an OOS SKU is OOS in all markets)
    // SKU List statuses (sheet proxy ?rebake=1 → skuList[].de/fr/es/it): products De-Listed / Don't List / Inactive in all
    // four markets are left off the Inventory page, as in the weekly Overview routine. Superseded: Hydro Tabs 3-pack.
    skuListUrl: 'https://script.google.com/macros/s/AKfycbzKVf_ujq00IHmfVbbqGKfE-Gl4niA6w7yG8QyGou6xkNAl2nSdKMDcxlJBAa_ZTYLeWQ/exec?rebake=1',
    superseded: ['B0CCJWBX6W', 'B0CCJWLKTM', 'B0CCJW62HZ'],
    roasBasis: 'revenue', // AMACX ROAS = revenue ÷ ad spend (README), unlike the other clients
    inventory: true, // Inventory page from the warehouse (Ryan, 2 Dec 2026)
    live: true, // built and committed daily (Ryan, 30 Nov 2026)
  },
  // Founder dashboard: Amazon UK is the headline (£); Amazon US is shown beside it in $ (never converted or summed).
  // US is a sales-only account (no Ads profile; xecutive-ads PR #68).
  harvaza: {
    currency: 'GBP', symbol: '£', timezone: 'Europe/London', founder: true,
    markets: [
      { key: 'uk', code: 'UK', flag: 'gb', label: 'Amazon UK', profileId: '2067592198905075' },
      { key: 'us', code: 'US', flag: 'us', label: 'Amazon US', profileId: 'MS-106482207', symbol: '$' },
    ],
    periods: ['mtd', 'may', '3m', '6m'],
    ytd: true, // the 6m key is "Year to Date", as the dropdown says
    inventory: true, // Inventory page from the warehouse (Ryan, 2 Dec 2026)
    live: true, // built and committed daily (Ryan, 30 Nov 2026)
  },
};
