/**
 * Run setup once from the script editor opened from your Google Sheet.
 * Responses will be written to the tab that is active when you run setup.
 */
function setup() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error("Open this script from Extensions → Apps Script in your Sheet.");
  const sheet = spreadsheet.getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Attending", "Guests", "Meal", "Message", "Language"]);
  }
  PropertiesService.getScriptProperties().setProperties({
    RSVP_SPREADSHEET_ID: spreadsheet.getId(),
    RSVP_SHEET_ID: String(sheet.getSheetId())
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || e.postData.length > 12000) return reply_({ ok: false });
    const data = e.postData.type.startsWith("application/x-www-form-urlencoded")
      ? e.parameter : JSON.parse(e.postData.contents);
    const name = String(data.name || "").trim();
    const attending = data.attending;
    const guests = Number(data.guests);
    const meal = attending === "yes" ? String(data.meal || "").trim() : "";
    const message = String(data.message || "").trim();
    const language = data.language;
    const validGuests = attending === "yes" ? Number.isSafeInteger(guests) && guests >= 1 : guests === 0;
    if (!name || name.length > 100 || !["yes", "no"].includes(attending) || !validGuests ||
        meal.length > 100 || message.length > 1200 || !["en", "zh"].includes(language)) {
      return reply_({ ok: false });
    }

    const settings = PropertiesService.getScriptProperties().getProperties();
    const sheet = SpreadsheetApp.openById(settings.RSVP_SPREADSHEET_ID)
      .getSheetById(Number(settings.RSVP_SHEET_ID));
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow([new Date(), cellText_(name), attending, guests, cellText_(meal), cellText_(message), language]);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return reply_({ ok: true });
  } catch (error) {
    console.error("RSVP write failed:", error.message);
    return reply_({ ok: false });
  }
}

// Keep user-provided text from being interpreted as spreadsheet formulas.
function cellText_(value) {
  return /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
}

function reply_(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
