function compactKey(key) {
  return String(key || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function getField(row, names, fallback = "") {
  const options = Array.isArray(names) ? names : [names];
  const entries = Object.entries(row || {});
  for (const wanted of options) {
    const direct = row?.[wanted];
    if (direct !== undefined && direct !== null && String(direct).trim() !== "") return direct;
    const normalized = compactKey(wanted);
    const match = entries.find(([key, value]) => compactKey(key) === normalized && String(value ?? "").trim() !== "");
    if (match) return match[1];
  }
  return fallback;
}

export function splitField(row, names) {
  const value = getField(row, names);
  return String(value || "")
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

const COUNTRY_TO_ISO = {
  usa: "US", "united states": "US", "united states of america": "US", america: "US",
  india: "IN",
  japan: "JP",
  uk: "GB", "united kingdom": "GB", britain: "GB", england: "GB",
  france: "FR",
  belgium: "BE",
  singapore: "SG",
  germany: "DE",
  china: "CN",
  canada: "CA",
  australia: "AU",
  switzerland: "CH",
  netherlands: "NL",
  "south korea": "KR", korea: "KR",
  israel: "IL",
  italy: "IT",
  spain: "ES",
  sweden: "SE",
  taiwan: "TW",
  "hong kong": "HK",
  brazil: "BR",
  russia: "RU",
  "saudi arabia": "SA",
  uae: "AE", "united arab emirates": "AE",
  finland: "FI",
  norway: "NO",
  denmark: "DK",
  austria: "AT",
  ireland: "IE",
  poland: "PL",
  portugal: "PT",
  "new zealand": "NZ",
  mexico: "MX",
  "south africa": "ZA",
};

// Sheet editors often paste URLs without a protocol (e.g. "www.example.com"),
// which browsers resolve as a path relative to the current site instead of
// an external link - prefix https:// so <a href> always points off-site.
export function normalizeUrl(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return "";
  if (/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

// Derives a flag emoji from a country name so data only needs to store the
// country once - no separate flag column to keep in sync by hand.
export function countryToFlag(country) {
  const key = String(country || "").trim().toLowerCase();
  const iso = COUNTRY_TO_ISO[key];
  if (!iso) return "";
  return iso
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}
