# NWPHO LAB Commodity Entry (offline app)

The monthly lab commodity form as an app that opens with no network. It sends reports to the LAB Commodity Tracker Google Sheet through its own Apps Script web app. It is separate from the pharmacy app in the folder above.

The only setting is the web app address in `config.js`. Do not edit `index.html` by hand: it is built from `Entry.html` in the LAB Commodity Tracker Apps Script project.
