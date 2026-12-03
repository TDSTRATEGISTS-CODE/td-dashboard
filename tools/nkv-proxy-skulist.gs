/**
 * NOT DEPLOYED (2 Dec 2026): the Commerce Load now loads SKU List statuses into the warehouse daily, so the build
 * doesn't need this. Kept for reference only.
 *
 * NKV Dashboard Proxy — SkuList.gs (second file in the same Apps Script project as Code.gs = nkv-sheet-proxy.gs).
 * Adds ?skulist=1 → { skuList: [{ asin, sku, uk, irl, usa }] } from the tracker's "SKU List" tab, for the daily
 * warehouse build (tools/warehouse/run.js → readSkuStatus; clients.js nkv.skuListUrl):
 *   De-Listed / Don't List = gone (left off the Inventory page) · Inactive = flagged as an issue (usually compliance).
 * Ireland sells from the UK stock and has no status column of its own, so irl = the UK Status.
 * This file's doGet REPLACES the one in Code.gs (Apps Script loads files in order; the later definition wins):
 * without ?skulist it does exactly what Code.gs's doGet does, so the dashboard overlay is unchanged.
 * Columns are found by header text (ASIN, Amazon SKU, UK Status, US Status), never by letter.
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.skulist) {
    var out;
    try { out = { skuList: nkvSkuListRows_() }; } catch (err) { out = { error: String(err && err.message || err) }; }
    return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
  }
  // Same as Code.gs doGet:
  var sections, status = 'ok';
  try {
    sections = buildSections();
  } catch (err) {
    status = 'error';
    sections = { error: String(err && err.message || err) };
  }
  var body = JSON.stringify({ status: status, generated: new Date().toISOString(), sections: sections });
  var cb = p.callback;   // optional JSONP: ?callback=fn
  if (cb) {
    return ContentService.createTextOutput(cb + '(' + body + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function nkvSkuListRows_() {
  var book = CONFIG.SPREADSHEET_ID ? SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var sh = book.getSheetByName('SKU List');
  if (!sh) return [];
  var v = sh.getDataRange().getValues(), hdr = -1, col = {}, r, c, rows = [];
  for (r = 0; r < v.length && hdr < 0; r++) {
    for (c = 0; c < v[r].length; c++) if (String(v[r][c]).trim().toUpperCase() === 'ASIN') { hdr = r; break; }
  }
  if (hdr < 0) return [];
  v[hdr].forEach(function (h, i) { var k = String(h).trim().toUpperCase(); if (!(k in col)) col[k] = i; });
  function cell(row, name) { return name in col ? String(row[col[name]] == null ? '' : row[col[name]]).trim() : ''; }
  for (r = hdr + 1; r < v.length; r++) {
    var asin = cell(v[r], 'ASIN');
    if (!/^[A-Z0-9]{10}$/.test(asin)) continue;
    var uk = cell(v[r], 'UK STATUS');
    rows.push({ asin: asin, sku: cell(v[r], 'AMAZON SKU'), uk: uk, irl: uk, usa: cell(v[r], 'US STATUS') });
  }
  return rows;
}
