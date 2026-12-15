// One-time migration: pushes Data/*.csv into matching tabs in the target
// Google Sheet, creating each tab first if it doesn't exist yet.
//
// Usage:
//   node scripts/migrate-to-sheets.js               migrates every Data/*.csv
//   node scripts/migrate-to-sheets.js Collaborators  migrates only Data/Collaborators.csv
// Pass specific names when adding a new section after go-live, so you don't
// clobber live edits made directly in the sheet for the other tabs.
//
// Requires GOOGLE_SHEETS_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY
// in .env.local (see DATA_SCHEMA.md for setup steps).

require("dotenv").config({ path: ".env.local" });
const fs = require("fs");
const path = require("path");
const Papa = require("papaparse");
const { google } = require("googleapis");

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_ID;
const DATA_DIR = path.join(process.cwd(), "Data");

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing ${name} in .env.local`);
    process.exit(1);
  }
  return value;
}

async function main() {
  const spreadsheetId = requireEnv("GOOGLE_SHEETS_ID");
  const email = requireEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const key = requireEnv("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n");

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });

  const requested = process.argv.slice(2);
  let csvFiles = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".csv"));
  if (requested.length > 0) {
    const wanted = new Set(requested.map((n) => n.replace(/\.csv$/i, "").toLowerCase()));
    csvFiles = csvFiles.filter((f) => wanted.has(path.basename(f, ".csv").toLowerCase()));
  }
  if (csvFiles.length === 0) {
    console.log("No matching CSV files found in Data/ - nothing to migrate.");
    return;
  }

  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const existingTitles = new Set(meta.data.sheets.map((s) => s.properties.title));

  for (const file of csvFiles) {
    const tabName = path.basename(file, ".csv");
    const text = fs.readFileSync(path.join(DATA_DIR, file), "utf8");
    const parsed = Papa.parse(text, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim(),
      transform: (v) => (typeof v === "string" ? v.trim() : v),
    });
    const rows = parsed.data.filter((row) => Object.values(row).some(Boolean));
    if (rows.length === 0) {
      console.log(`${tabName}: skipped (empty CSV)`);
      continue;
    }
    const headers = parsed.meta.fields;
    const values = [headers, ...rows.map((row) => headers.map((h) => row[h] ?? ""))];

    if (!existingTitles.has(tabName)) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: { requests: [{ addSheet: { properties: { title: tabName } } }] },
      });
      existingTitles.add(tabName);
      console.log(`${tabName}: created tab`);
    }

    // Clear the tab first so a re-run doesn't leave stale trailing rows.
    await sheets.spreadsheets.values.clear({ spreadsheetId, range: tabName });
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${tabName}!A1`,
      valueInputOption: "RAW",
      requestBody: { values },
    });
    console.log(`${tabName}: wrote ${rows.length} rows`);
  }

  console.log("\nMigration complete.");
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
