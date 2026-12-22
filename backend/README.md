# Shared scoreboard

Saves everyone's picks to a Google Sheet you own, and allows one entry per person.

1. Go to https://sheets.new and name the sheet.
2. Open **Extensions > Apps Script**, delete what's there, paste in `Code.gs`, and save.
3. Choose **Deploy > New deployment**, then the gear icon > **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Press **Deploy**, approve access, and copy the web app URL (it ends in `/exec`).
5. Paste it into `config.js` as `api`, then commit.

**Letting someone play again:** delete their row, and ask them to clear the site's data or use another browser.

**After editing the script:** use **Deploy > Manage deployments > Edit > New version**. The URL stays the same.

The album and EP battles share one row, so a second battle fills in the same person's row.

One entry per person means one per browser and one per name. Someone determined could use another browser with another name, but you'd see the extra row.
