function doPost(event) {
  try {
    const submission = JSON.parse(event.postData.contents);
    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty("INTEREST_SHARED_SECRET");
    if (!secret || submission.secret !== secret) return interestResult(false);

    const email = typeof submission.email === "string" ? submission.email.trim() : "";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return interestResult(false);
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const spreadsheet = SpreadsheetApp.openById(properties.getProperty("INTEREST_SPREADSHEET_ID"));
      const sheet = spreadsheet.getSheetByName("Interest signups")
        || spreadsheet.insertSheet("Interest signups");
      const lastRow = sheet.getLastRow();
      if (lastRow === 0) sheet.appendRow(["Email", "Submitted at"]);
      const existing = lastRow > 1 && sheet.getRange(2, 1, lastRow - 1, 1)
        .createTextFinder(email).matchEntireCell(true).matchCase(false).findNext();
      if (!existing) {
        const safeEmail = /^[=+\-@']/.test(email) ? "'" + email : email;
        sheet.appendRow([safeEmail, new Date()]);
      }
      SpreadsheetApp.flush();
      return interestResult(true);
    } finally {
      lock.releaseLock();
    }
  } catch {
    return interestResult(false);
  }
}

function interestResult(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
