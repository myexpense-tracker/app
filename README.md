# Receipt Capture

A small web app for phones (iPhone and Android) that collects receipts, photos and mileage for expense reports. It needs no login. Everything stays on the phone until it's exported as a file.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole app |
| `er-config.js` | Report types and expense categories |
| `sw.js` | Lets the app open with no signal |
| `manifest.webmanifest`, `icon-*.png` | Home-screen install |

## Hosting
Any static **HTTPS** host works, e.g. GitHub Pages. HTTPS is needed for offline use and home-screen install.

## Using it
1. **Setup:** add each report you collect for. Some report types also ask for an account or project number.
2. **Expense:** photo(s), amount, currency, date, category, description. Photos are shrunk to about 1600 px.
3. **Trip:** distance or start/end odometer, in km or miles.
4. **Export:** one JSON file per report, with a 4-character batch code. It opens the share sheet where available, or otherwise downloads the file.
5. Import the file into the expense report, which shows the same batch code.
6. Back in the app, tap **Arrived safely**. Those items are marked done and removed from the phone after 30 days (adjustable in Setup).

Items exported but never confirmed are included again in the next export. Duplicates are skipped on import.

**iPhone:** use **Add to Home Screen** from Safari's Share menu and open the app from there. Otherwise Safari may delete stored items after about a week without use.

## Backup and restore
**Setup → Backup → Back up now** saves one file with all reports, receipts, photos, trips and their export status. **Restore…** loads a backup on a new phone, or after the phone lost its data. A restore only adds and updates. It never deletes, and it keeps whichever copy of an item was changed most recently. The Export screen shows a reminder when items have changed and the last backup is over a week old. A loaded category file is not included in backups.

## Organisation category file (optional)
By default the app shows general category names. In **Setup → Category names**, a user can load a category file their organisation provides (JSON, format `expense-capture-categories`). The app then shows that file's names, help text and account list, and keeps them on the phone. **Use general names** removes the file. Help text from the file is cleaned before display: only simple formatting is kept, with no links, images or scripts.

## Data
Stored only in the browser on the phone (IndexedDB). The app sends nothing anywhere. Removing the home-screen app or clearing site data deletes anything not yet exported.
