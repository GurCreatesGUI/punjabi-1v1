/* Punjabi albums 1v1: one entry per person, saved to this Google Sheet.
   Setup steps are in backend/README.md. To let someone play again, delete their row. */
const HEAD = ['Time', 'Name', 'Album of the year', 'EP of the year', 'Album picks', 'EP picks', 'Device'];

function doGet() { return out_({ ok: true, picks: read_() }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const name = String(d.n || '').replace(/\s+/g, ' ').trim().slice(0, 20);
    const id = String(d.id || '').slice(0, 60), a = String(d.a || ''), ep = String(d.e || '');
    if (!name || !id || !/^[0-3]{5,60}$/.test(a) || !/^[0-3]{0,60}$/.test(ep)) return out_({ ok: false, why: 'bad' });
    const rows = sheet_().getDataRange().getValues().slice(1);
    if (rows.some(r => String(r[6]) === id)) return out_({ ok: false, why: 'device', picks: read_() });
    if (rows.some(r => plain_(r[1]).toLowerCase() === name.toLowerCase())) return out_({ ok: false, why: 'name' });
    if (rows.length >= 1000) return out_({ ok: false, why: 'full' });
    /* the leading apostrophe keeps Sheets from reading any of this as a number or a formula */
    const t = s => "'" + String(s || '').slice(0, 80);
    sheet_().appendRow([new Date(), t(name), t(d.album), t(d.ep), t(a), t(ep), t(id)]);
    SpreadsheetApp.flush();
    return out_({ ok: true, picks: read_() });
  } catch (err) {
    return out_({ ok: false, why: 'error' });
  } finally { lock.releaseLock(); }
}

function read_() {
  return sheet_().getDataRange().getValues().slice(1).filter(r => r[1]).map(r => ({ n: plain_(r[1]), a: plain_(r[4]), e: plain_(r[5]) }));
}
function plain_(v) { return String(v).replace(/^'/, ''); }
function sheet_() {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (s.getLastRow() === 0) { s.appendRow(HEAD); s.setFrozenRows(1); }
  return s;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
