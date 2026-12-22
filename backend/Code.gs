/* Punjabi albums 1v1: one row per person, saved to this Google Sheet.
   Albums and EPs can come in separately: the second one is added to the same row.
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
    if (!name || !id || !(a || ep) || !/^([0-3]{5,60})?$/.test(a) || !/^([0-3]{5,60})?$/.test(ep)) return out_({ ok: false, why: 'bad' });
    const rows = sheet_().getDataRange().getValues().slice(1);
    /* the leading apostrophe keeps Sheets from reading any of this as a number or a formula */
    const t = s => s ? "'" + String(s).slice(0, 80) : '';
    const at = rows.findIndex(r => plain_(r[6]) === id);
    if (at >= 0) {
      /* first picks count: only fill in a battle this person hasn't played yet */
      const old = rows[at], put = (col, v) => sheet_().getRange(at + 2, col).setValue(t(v));
      const newA = a && !plain_(old[4]), newE = ep && !plain_(old[5]);
      if (!newA && !newE) return out_({ ok: false, why: 'device', picks: read_() });
      if (newA) { put(3, d.album); put(5, a); }
      if (newE) { put(4, d.ep); put(6, ep); }
      SpreadsheetApp.flush();
      return out_({ ok: true, picks: read_() });
    }
    if (rows.some(r => plain_(r[1]).toLowerCase() === name.toLowerCase())) return out_({ ok: false, why: 'name' });
    if (rows.length >= 1000) return out_({ ok: false, why: 'full' });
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
function out_(o) { o.v = 2; return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
