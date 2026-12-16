// Merge sync: pulls every work for a given OpenAlex author ID and merges it
// into the Papers tab in the Google Sheet. Any existing row whose title
// doesn't match an OpenAlex paper (e.g. a student-only paper added by hand,
// which OpenAlex wouldn't know about since it's keyed off Debdeep's author
// ID) is kept as-is; rows that do match are replaced with the fresh OpenAlex
// version. Safe to re-run on a schedule. Patents are a separate tab and are
// untouched by this script.
//
// Usage:
//   node scripts/sync-openalex.js
//
// Requires GOOGLE_SHEETS_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY
// (see DATA_SCHEMA.md) and OPENALEX_AUTHOR_ID (e.g. A5078971402).

require("dotenv").config({ path: ".env.local" });
const { google } = require("googleapis");

const TAB_NAME = "Papers";
const CONTACT_EMAIL = "debdeep@cse.iitkgp.ac.in"; // public lab contact - OpenAlex "polite pool"

// OpenAlex's author disambiguation sometimes merges in works by a different,
// same-named person (e.g. a much older "Debdeep Mukhopadhyay" in physics).
// IDs listed here are permanently skipped even though OpenAlex reports them
// for this author ID - add to this file (not the sheet) whenever another
// bad match turns up, since the sheet gets overwritten on every sync.
const EXCLUDED_IDS = new Set(
  require("./openalex-excluded-ids.json").map((entry) => entry.id)
);

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing ${name}`);
    process.exit(1);
  }
  return value;
}

function mapType(work) {
  const sourceType = work.primary_location?.source?.type;
  if (work.type === "conference-paper" || work.type === "proceedings-article" || sourceType === "conference") {
    return "conference";
  }
  if (work.type === "book-chapter" || work.type === "book") return "book";
  if (work.type === "article") return "journal";
  return "others";
}

const EXCLUDED_TYPES = new Set(["dataset", "grant", "paratext", "standard", "retraction", "erratum"]);

async function fetchAllWorks(authorId) {
  // Plain page-number paging (not cursor paging) - cursor paging past page 1
  // requires an OpenAlex API key, but page paging doesn't for result sets
  // this small (well under its 10,000-result ceiling).
  const works = [];
  let page = 1;
  while (true) {
    const url = new URL("https://api.openalex.org/works");
    url.searchParams.set("filter", `author.id:${authorId}`);
    url.searchParams.set("per-page", "200");
    url.searchParams.set("page", String(page));
    url.searchParams.set("mailto", CONTACT_EMAIL);

    const res = await fetch(url);
    if (!res.ok) throw new Error(`OpenAlex request failed: ${res.status} ${res.statusText}`);
    const data = await res.json();
    works.push(...data.results);
    if (data.results.length < 200) break;
    page++;
  }
  return works;
}

function normalizeTitle(title) {
  return String(title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function workToRow(work) {
  const authors = (work.authorships || []).map((a) => a.author?.display_name).filter(Boolean).join(", ");
  const link = work.doi || work.primary_location?.landing_page_url || "";
  return {
    Title: work.display_name || "",
    Authors: authors,
    Type: mapType(work),
    Venue: work.primary_location?.source?.display_name || "",
    Year: work.publication_year || "",
    DateTime: work.publication_date || "",
    VenueLink: work.primary_location?.source?.homepage_url || "",
    Link: link,
  };
}

async function main() {
  const spreadsheetId = requireEnv("GOOGLE_SHEETS_ID");
  const email = requireEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const key = requireEnv("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n");
  const authorId = requireEnv("OPENALEX_AUTHOR_ID");

  console.log(`Fetching works for ${authorId} from OpenAlex...`);
  const works = await fetchAllWorks(authorId);
  console.log(`Fetched ${works.length} works total.`);

  const openAlexRows = works
    .filter((w) => {
      const shortId = (w.id || "").split("/").pop();
      return !EXCLUDED_TYPES.has(w.type) && w.display_name && !EXCLUDED_IDS.has(shortId);
    })
    .map(workToRow);
  const openAlexTitles = new Set(openAlexRows.map((row) => normalizeTitle(row.Title)));

  if (openAlexRows.length === 0) {
    console.error("No publishable rows found - aborting without touching the sheet.");
    process.exit(1);
  }

  const headers = ["Title", "Authors", "Type", "Venue", "Year", "DateTime", "VenueLink", "Link"];

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });

  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const existingTitles = new Set(meta.data.sheets.map((s) => s.properties.title));
  if (!existingTitles.has(TAB_NAME)) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: { requests: [{ addSheet: { properties: { title: TAB_NAME } } }] },
    });
    console.log(`${TAB_NAME}: created tab`);
  }

  // Keep any existing row whose title OpenAlex doesn't know about (e.g. a
  // student-only paper added by hand) - everything else comes fresh from
  // OpenAlex, so a paper that WAS added by hand but has since appeared on
  // OpenAlex gets replaced with the canonical version instead of duplicated.
  const existing = await sheets.spreadsheets.values.get({ spreadsheetId, range: TAB_NAME });
  const existingRows = existing.data.values || [];
  const existingHeaders = (existingRows[0] || headers).map((h) => String(h).trim());
  const manualRows = existingRows
    .slice(1)
    .map((row) => {
      const obj = {};
      existingHeaders.forEach((h, i) => (obj[h] = row[i] ?? ""));
      return obj;
    })
    .filter((row) => row.Title && !openAlexTitles.has(normalizeTitle(row.Title)));

  if (manualRows.length > 0) {
    console.log(`Keeping ${manualRows.length} manually-added row(s) not found on OpenAlex.`);
  }

  const rows = [...openAlexRows, ...manualRows].sort(
    (a, b) => (Number(b.Year) || 0) - (Number(a.Year) || 0)
  );
  const values = [headers, ...rows.map((row) => headers.map((h) => row[h] ?? ""))];

  await sheets.spreadsheets.values.clear({ spreadsheetId, range: TAB_NAME });
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${TAB_NAME}!A1`,
    valueInputOption: "RAW",
    requestBody: { values },
  });

  console.log(
    `${TAB_NAME}: wrote ${rows.length} rows (${openAlexRows.length} from OpenAlex + ${manualRows.length} kept manual).`
  );
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
