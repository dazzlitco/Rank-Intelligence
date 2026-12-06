// Rank Intelligence — enquiry collector
// Paste into the Apps Script project attached to a Google Sheet
// (create a Sheet named "Rank Intelligence Leads" first, then
// Extensions > Apps Script, replace all code with this).
// Deploy: Deploy > New deployment > Web app > Execute as: Me >
// Who has access: Anyone. Copy the Web app URL — that becomes the
// APPS_SCRIPT_URL environment variable in Cloudflare Pages.
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var d = JSON.parse(e.postData.contents);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Submitted at', 'Name', 'Email', 'WhatsApp', 'Website',
        'About the business', 'SEO managed', 'Services', 'Page', 'Source']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([d.submitted_at, d.name, d.email, d.phone, d.url,
      d.business, d.managed, d.services, d.page, d.source]);
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
