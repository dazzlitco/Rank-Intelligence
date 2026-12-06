// Rank Intelligence — enquiry collector (v3: maps values by column NAME)
// Paste into the Apps Script project attached to the "Rank Intelligence
// Leads" Sheet (Extensions > Apps Script, replace all code with this).
// Then: Deploy > Manage deployments > pencil icon > Version: New version
// > Deploy — the Web app URL stays the same, so APPS_SCRIPT_URL in
// Cloudflare does not change.
// The script reads the header names in row 1 and places each value under
// its matching column, so columns can be reordered safely. If row 1 is
// empty, the standard headers are written first.
var HEADERS = ['Submitted at', 'Name', 'Email', 'WhatsApp', 'Website',
  'About the business', 'SEO managed', 'Services', 'Page', 'Source'];
var FIELD_BY_HEADER = {
  'Submitted at': 'submitted_at',
  'Name': 'name',
  'Email': 'email',
  'WhatsApp': 'phone',
  'Website': 'url',
  'About the business': 'business',
  'SEO managed': 'managed',
  'Services': 'services',
  'Page': 'page',
  'Source': 'source'
};
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var d = JSON.parse(e.postData.contents);
    var headers;
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      headers = HEADERS;
    } else {
      headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    }
    var row = headers.map(function (h) {
      var key = FIELD_BY_HEADER[h];
      var v = key ? (d[key] || '') : '';
      // Values starting with + = - @ (e.g. international phone numbers
      // like +44...) would be parsed as formulas — force plain text.
      if (typeof v === 'string' && /^[+=@-]/.test(v)) v = "'" + v;
      return v;
    });
    sheet.appendRow(row);
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
