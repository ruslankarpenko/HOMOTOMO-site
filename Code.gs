function doPost(e) {
  const p = e.parameter;
  if (p.website || !p.name || !p.contact) return reply(false);
  const clean = v => "'" + String(v || "").slice(0, 100); // захист від формул
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), clean(p.name), clean(p.contact), clean(p.subject)]);
  return reply(true);
}
function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ok: ok}))
    .setMimeType(ContentService.MimeType.JSON);
}
