// À coller dans Google Sheets > Extensions > Apps Script
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const p = Object.assign({}, e.parameter);
  if (p.fichier_data) {
    const it = DriveApp.getFoldersByName('Panel logo ICHTUS - fichiers');
    const folder = it.hasNext() ? it.next() : DriveApp.createFolder('Panel logo ICHTUS - fichiers');
    const blob = Utilities.newBlob(Utilities.base64Decode(p.fichier_data), p.fichier_type || 'application/octet-stream', p.fichier_nom || 'fichier');
    p.fichier = folder.createFile(blob).getUrl();
  }
  delete p.fichier_data; delete p.fichier_type; delete p.fichier_nom;
  let head = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  Object.keys(p).forEach(k => { if (head.indexOf(k) < 0) { head.push(k); sheet.getRange(1, head.length).setValue(k); } });
  sheet.appendRow(head.map(k => p[k] || ''));
  return ContentService.createTextOutput('ok');
}
