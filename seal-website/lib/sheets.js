import { google } from "googleapis";
export { getField, splitField, countryToFlag, normalizeUrl } from "./fields";

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_ID;

let cachedAuth;
let cachedSheetsClient;
function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY;
  if (!email || !key) return null;
  if (!cachedAuth) {
    cachedAuth = new google.auth.JWT({
      email,
      key: key.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });
  }
  return cachedAuth;
}

function getSheetsClient() {
  const auth = getAuth();
  if (!auth) return null;
  if (!cachedSheetsClient) {
    cachedSheetsClient = google.sheets({ version: "v4", auth });
  }
  return cachedSheetsClient;
}

// Turns a Sheets API values grid (row 0 = headers) into the same shape
// Papa.parse({header:true}) used to produce, so every page's fetchSheet
// consumer works unchanged regardless of where the data comes from.
function rowsToObjects(rows) {
  if (!rows || rows.length < 2) return [];
  const headers = rows[0].map((h) => String(h ?? "").trim());
  return rows
    .slice(1)
    .map((row) => {
      const obj = {};
      headers.forEach((h, i) => {
        if (!h) return;
        const value = row[i];
        obj[h] = typeof value === "string" ? value.trim() : value ?? "";
      });
      return obj;
    })
    .filter((row) => Object.values(row).some(Boolean));
}

// In-memory stale-while-revalidate cache. The first website access preloads all
// configured tabs; after that a timer refreshes them every 30 seconds so section
// navigation normally reads from memory instead of waiting on Google Sheets.
const FRESH_TTL_MS = 30_000;
const STALE_TTL_MS = 60 * 60_000;
const cache = new Map(); // sheetName -> { data, freshUntil, staleUntil }
const inFlight = new Map(); // sheetName -> Promise, so concurrent requests share one fetch
let batchInFlight;
let preloadPromise;
let refreshTimer;

function cacheSheet(sheetName, data) {
  if (!data) return;
  const now = Date.now();
  cache.set(sheetName, {
    data,
    freshUntil: now + FRESH_TTL_MS,
    staleUntil: now + STALE_TTL_MS,
  });
}

async function fetchSheetLive(sheetName) {
  const sheets = getSheetsClient();
  if (!sheets) return null;
  try {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A1:Z1000`,
    });
    return rowsToObjects(res.data.values);
  } catch (err) {
    console.error(`[sheets] fetchSheetLive(${sheetName}) failed:`, err?.message || err);
    return null;
  }
}

async function fetchSheetsLive(sheetNames) {
  const sheets = getSheetsClient();
  if (!sheets) return null;
  try {
    const res = await sheets.spreadsheets.values.batchGet({
      spreadsheetId: SPREADSHEET_ID,
      ranges: sheetNames.map((sheetName) => `${sheetName}!A1:Z1000`),
    });
    const result = new Map();
    (res.data.valueRanges || []).forEach((valueRange, index) => {
      result.set(sheetNames[index], rowsToObjects(valueRange.values));
    });
    return result;
  } catch (err) {
    console.error(`[sheets] fetchSheetsLive failed:`, err?.message || err);
    return null;
  }
}

function refreshSheet(sheetName) {
  if (inFlight.has(sheetName)) return inFlight.get(sheetName);

  const promise = fetchSheetLive(sheetName)
    .then((data) => {
      cacheSheet(sheetName, data);
      return data;
    })
    .finally(() => inFlight.delete(sheetName));

  inFlight.set(sheetName, promise);
  return promise;
}

function refreshSheets(sheetNames) {
  if (batchInFlight) return batchInFlight;

  batchInFlight = fetchSheetsLive(sheetNames)
    .then((dataBySheet) => {
      if (dataBySheet) {
        dataBySheet.forEach((data, sheetName) => {
          cacheSheet(sheetName, data);
        });
      }
      return dataBySheet;
    })
    .finally(() => {
      batchInFlight = null;
    });

  return batchInFlight;
}

export async function fetchSheet(sheetName) {
  if (!SPREADSHEET_ID) return null;

  const now = Date.now();
  const cached = cache.get(sheetName);
  if (cached?.freshUntil > now) return cached.data;

  if (cached?.staleUntil > now) {
    refreshSheet(sheetName).catch(() => {});
    return cached.data;
  }

  if (inFlight.has(sheetName)) return inFlight.get(sheetName);

  return refreshSheet(sheetName);
}

export function preloadSheets(sheetNames) {
  if (!SPREADSHEET_ID) return Promise.resolve();

  const now = Date.now();
  const needsLoad = sheetNames.some((sheetName) => {
    const cached = cache.get(sheetName);
    return !cached || cached.staleUntil <= now;
  });

  if (!needsLoad) return Promise.resolve();
  if (preloadPromise) return preloadPromise;

  preloadPromise = refreshSheets(sheetNames)
    .then(() => undefined)
    .finally(() => {
      preloadPromise = null;
    });

  return preloadPromise;
}

export function startSheetAutoRefresh(sheetNames, intervalMs = 30_000) {
  if (!SPREADSHEET_ID || refreshTimer) return;

  refreshTimer = setInterval(() => {
    refreshSheets(sheetNames).catch(() => {});
  }, intervalMs);

  refreshTimer.unref?.();
}
