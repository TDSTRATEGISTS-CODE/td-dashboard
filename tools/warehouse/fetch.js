// Reads one client's daily facts from the TDS Data Warehouse (BigQuery tds-amazon-ads.amazon_ads). Read-only:
// SELECT queries only, run as the dashboard-reader service account (GitHub Actions, keyless).
'use strict';

const PROJECT = 'tds-amazon-ads', DATASET = 'amazon_ads', LOCATION = 'europe-west2';
const t = (name) => '`' + PROJECT + '.' + DATASET + '.' + name + '`';

const SQL = {
  days: `SELECT FORMAT_DATE('%F', date) AS date, SUM(sales) AS sales, SUM(orders) AS orders, SUM(units) AS units, SUM(sessions) AS sessions,
      SUM(ad_spend) AS ms_ad_spend, SUM(ad_sales) AS ms_ad_sales, SUM(ad_impressions) AS ms_ad_impressions, SUM(ad_clicks) AS ms_ad_clicks
    FROM ${t('account_sales_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to
    GROUP BY date ORDER BY date`,
  ads: `SELECT FORMAT_DATE('%F', date) AS date, 'SP' AS ad_type, SUM(cost) AS spend, SUM(sales_14d) AS sales,
      SUM(impressions) AS impressions, SUM(clicks) AS clicks
      FROM ${t('sp_campaign_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY date
    UNION ALL
    SELECT FORMAT_DATE('%F', date), 'SB', SUM(cost), SUM(sales_14d), SUM(impressions), SUM(clicks)
      FROM ${t('sb_campaign_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY date
    UNION ALL
    SELECT FORMAT_DATE('%F', date), 'SD', SUM(cost), SUM(sales_14d), SUM(impressions), SUM(clicks)
      FROM ${t('sd_campaign_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY date`,
  asinDaily: `SELECT FORMAT_DATE('%F', date) AS date, asin, SUM(total_sales) AS sales, SUM(units) AS units
    FROM ${t('total_sales_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY 1, 2`,
  asinMonthly: `SELECT FORMAT_DATE('%Y-%m', month) AS ym, asin, SUM(total_sales) AS sales, SUM(units) AS units
    FROM ${t('asin_sales_monthly')} WHERE profile_id IN UNNEST(@profiles) AND month BETWEEN DATE_TRUNC(@from, MONTH) AND @to GROUP BY 1, 2`,
  asinAds: `SELECT FORMAT_DATE('%F', date) AS date, advertised_asin AS asin, SUM(cost) AS spend
    FROM ${t('sp_advertised_product_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY 1, 2`,
  campaigns: `SELECT FORMAT_DATE('%F', date) AS date, 'SP' AS ad_type, campaign_id, ANY_VALUE(campaign_name) AS name,
      ANY_VALUE(campaign_status) AS status, SUM(cost) AS spend, SUM(sales_14d) AS sales, SUM(clicks) AS clicks
      FROM ${t('sp_campaign_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY 1, 2, 3
    UNION ALL
    SELECT FORMAT_DATE('%F', date), 'SB', campaign_id, ANY_VALUE(campaign_name), ANY_VALUE(campaign_status), SUM(cost), SUM(sales_14d), SUM(clicks)
      FROM ${t('sb_campaign_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY 1, 2, 3
    UNION ALL
    SELECT FORMAT_DATE('%F', date), 'SD', campaign_id, ANY_VALUE(campaign_name), ANY_VALUE(campaign_status), SUM(cost), SUM(sales_14d), SUM(clicks)
      FROM ${t('sd_campaign_daily')} WHERE profile_id IN UNNEST(@profiles) AND date BETWEEN @from AND @to GROUP BY 1, 2, 3`,
  // Latest stock snapshot (Commerce Load, from MerchantSpring's product list) for the Inventory page (inventory.js).
  catalog: `SELECT FORMAT_DATE('%F', date) AS date, asin, short_title, title, fulfillment, quantity, listing_status,
      FORMAT_TIMESTAMP('%F', out_of_stock_since) AS out_of_stock_since
    FROM ${t('product_catalog_daily')} WHERE profile_id IN UNNEST(@profiles)
      AND date = (SELECT MAX(date) FROM ${t('product_catalog_daily')} WHERE profile_id IN UNNEST(@profiles))`,
  names: `SELECT asin, ARRAY_AGG(COALESCE(short_title, title, asin) ORDER BY date DESC LIMIT 1)[OFFSET(0)] AS name
    FROM ${t('product_catalog_daily')} WHERE profile_id IN UNNEST(@profiles) GROUP BY asin`,
  // Ads API figures are used from the day BOTH the SP and SB pulls hold history (SB pulls started later than SP for some
  // profiles, e.g. NKV UK: SP 22 Jul, SB 11 Sep 2026); before it, MerchantSpring's all-type ad columns. MAX ignores a
  // profile with no SB rows at all. Sponsored Display (Ads API pull from 24 Sep 2026; 14-day attribution incl. views) is
  // added wherever it has rows but does NOT move the start date: SD is small, and waiting for it would push every
  // profile's Ads API start to 24 Sep. Between the Ads API start and 24 Sep, SD spend is therefore missing (small).
  adsStart: `SELECT FORMAT_DATE('%F', MAX(first)) AS first FROM (
      SELECT MIN(date) AS first FROM ${t('sp_campaign_daily')} WHERE profile_id IN UNNEST(@profiles)
      UNION ALL SELECT MIN(date) FROM ${t('sb_campaign_daily')} WHERE profile_id IN UNNEST(@profiles))`,
};

async function fetchFacts(cfg, from, to, bq) {
  if (cfg.markets.length !== 1) throw new Error('fetchFacts reads one market at a time (run.js loops over multi-market clients)');
  const profiles = cfg.markets.map((m) => m.profileId);
  const run = async (query) => (await bq.query({ query, params: { profiles, from, to }, location: LOCATION }))[0];
  const [days, ads, start, asinDaily, asinMonthly, asinAds, campaigns, names, catalog] = await Promise.all(
    [SQL.days, SQL.ads, SQL.adsStart, SQL.asinDaily, SQL.asinMonthly, SQL.asinAds, SQL.campaigns, SQL.names, SQL.catalog].map(run));
  const plain = (rows) => rows.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v && typeof v === 'object' && 'value' in v ? v.value : v])));
  return {
    days: plain(days), ads: plain(ads), adsStart: (start[0] && start[0].first) || null,
    asinDaily: plain(asinDaily), asinMonthly: plain(asinMonthly), asinAds: plain(asinAds), campaigns: plain(campaigns),
    names: Object.fromEntries(plain(names).map((r) => [r.asin, r.name])), catalog: plain(catalog),
  };
}

module.exports = { fetchFacts, SQL };
