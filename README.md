# NWPHO Pharmacy Stock Entry (offline app)

The monthly stock entry form as an app that opens with no network. It sends reports to the same Google Sheet as the Google Sites page, through the Apps Script web app, so the dashboard, the one-report-per-month lock and the corrections all work as before.

Files: `index.html` (the form), `sw.js` (keeps the app on the device), `manifest.json` and the two icons (for "Install app" / "Add to Home screen"), and `config.js` (the web app address, the only setting).

Do not edit `index.html` by hand: it is built from `Entry.html` in the Apps Script project. See "Offline app on GitHub Pages" in the setup guide.
