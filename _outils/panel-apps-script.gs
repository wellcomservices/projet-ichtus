// À coller dans Google Sheets > Extensions > Apps Script
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const p = e.parameter;
  let head = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  Object.keys(p).forEach(k => { if (head.indexOf(k) < 0) { head.push(k); sheet.getRange(1, head.length).setValue(k); } });
  sheet.appendRow(head.map(k => p[k] || ''));
  return ContentService.createTextOutput('ok');
}
