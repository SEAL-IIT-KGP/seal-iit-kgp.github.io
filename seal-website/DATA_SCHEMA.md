# Data Schema

The website reads its content from a Google Sheet - one tab per section. Anyone
with edit access to the sheet can update the site's content directly, no code
changes or redeploys needed. On first website access, `lib/sheets.js` preloads
all content tabs into memory, then refreshes them every 30 seconds so normal
navigation stays fast while sheet edits appear shortly after the next refresh.
Sheet-backed pages also use `revalidate = 30`, so production HTML follows the
same refresh window.

Use these tabs (same names as the sheet tabs, and as the original `Data/*.csv`
files this was migrated from):

| Sheet tab | Website section |
| --- | --- |
| `Faculty` | Faculty cards on Home, People, and Contact |
| `People` | Current students, alumni, and researcher count |
| `Papers` | Publications |
| `Patents` | Patents |
| `News` | News |
| `Events` | Events |
| `Projects` | Projects |
| `Collaborators` | Collaborators & Partners |
| `Tools` | Tools & Software |

The parser accepts minor column-name differences such as spaces and case changes, but these names are recommended.

If a tab is empty, missing, or the Sheets API is unreachable, the site falls back
to the hardcoded seed data in `lib/seedData.js` - so a misconfigured sheet never
takes the site down.

## Connecting the Google Sheet (one-time setup)

1. **Create a Google Cloud project** at [console.cloud.google.com](https://console.cloud.google.com) (or reuse an existing one).
2. **Enable the Google Sheets API**: APIs & Services → Library → search "Google Sheets API" → Enable.
3. **Create a service account**: APIs & Services → Credentials → Create Credentials → Service Account. Give it any name (e.g. `seal-website-sheets`).
4. **Create a JSON key** for that service account: open it → Keys tab → Add Key → Create new key → JSON. This downloads a `.json` file - keep it private, never commit it.
5. **Create the Google Sheet** (or use an existing one) and copy its ID from the URL: `https://docs.google.com/spreadsheets/d/THIS_PART/edit`.
6. **Share the sheet** with the service account's email (the `client_email` field in the JSON key) as **Editor**.
7. **Fill in `.env.local`** (copy `.env.local.example`) with `GOOGLE_SHEETS_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, and `GOOGLE_PRIVATE_KEY` from that JSON key.
8. Run `npm run migrate:sheets` once to push the original `Data/*.csv` content into the sheet as a starting point (creates one tab per file, matching the table above).

After that, editing the Google Sheet directly is the day-to-day workflow - the `Data/*.csv` files are no longer read by the site (kept only as the historical source for the migration).

## Faculty

| Column | Purpose |
| --- | --- |
| `Name` | Faculty display name |
| `Title` | Professor / Assistant Professor / etc. |
| `Department` | Department name |
| `Institute` | Institute name |
| `Email` | Contact email |
| `ProfileUrl` | Faculty profile link |
| `ResearchAreas` | Semicolon or comma separated areas |

## People

One tab for everyone. `Status` decides where a row appears on the People page:
`Active` rows are shown as current students/research members, while `Alumni`
rows are shown under Alumni. The Home page researcher count also comes from
`Active` rows in this tab.

| Column | Purpose |
| --- | --- |
| `Name` | Person name |
| `Course` | PhD / Sponsored PhD / MS / MTech / BTech / PostDoc / Research Staff |
| `Domain` | Research area shown on current-member cards |
| `Status` | `Active` for current students/research members, `Alumni` for alumni |
| `CurrentPosition` | Optional current role - shown for alumni |
| `ProfileUrl` | Optional personal homepage/website; if set, clicking the card opens it in a new tab |

The parser still accepts old column names (`Degree` for `Course`, `ResearchArea`
for `Domain`) so older sheet rows keep working.
On the People page, active `PhD`, `Sponsored PhD`, `MS`, `PostDoc`, and
`Research Staff` rows appear under `PhD, MS, PostDocs & Research Staff`;
`MTech` and `BTech` rows appear under `MTech & BTech`.

## Papers

| Column | Purpose |
| --- | --- |
| `Title` | Publication title |
| `Authors` | Author list |
| `Type` | `Journal`, `Conference`, `Book`, or `Others` |
| `Venue` | Journal, conference, book, or other publication venue |
| `Year` | Publication year |
| `DateTime` | Conference/publication hosting date or time |
| `VenueLink` | Link to conference or venue page |
| `Link` | Paper, DOI, or publication page |

**This tab is auto-synced weekly** by `.github/workflows/sync-openalex.yml`
(runs `npm run sync:openalex`, see `scripts/sync-openalex.js`), which pulls
Debdeep Mukhopadhyay's full publication record from the
[OpenAlex API](https://openalex.org/) - DBLP itself blocks automated/API
access via robots.txt and a bot wall, so OpenAlex (which ingests DBLP data)
is used instead. It's a merge, not a full overwrite: any row whose title
doesn't match an OpenAlex paper (e.g. a student-only paper OpenAlex wouldn't
know about, since it's keyed off Debdeep's author ID) is left alone, so
manually-added papers survive every sync - only rows that DO match get
replaced with the fresh OpenAlex version. The workflow also triggers a site
rebuild afterward so changes go live same-day.

## Patents

| Column | Purpose |
| --- | --- |
| `Title` | Patent title |
| `Inventors` | Inventor list |
| `PatentNumber` | Patent/application number |
| `Year` | Year |
| `Status` | Granted / Filed / Submitted |

## News

| Column | Purpose |
| --- | --- |
| `Date` | Display date |
| `Headline` | News headline |
| `Description` | Short text |
| `Link` | Optional link |

## Events

| Column | Purpose |
| --- | --- |
| `Title` | Event title |
| `Date` | Event date/time |
| `Description` | Short text |
| `Link` | Optional link |

## Projects

| Column | Purpose |
| --- | --- |
| `Title` | Project title |
| `Description` | Short description |
| `FundingAgency` | Sponsor or agency |
| `Duration` | Duration text |
| `Status` | Ongoing / Completed |

## Collaborators

| Column | Purpose |
| --- | --- |
| `Name` | Partner organization name |
| `Type` | `Industry`, `Government`, or `Academic` |
| `Country` | Country name (e.g. `USA`, `India`, `Japan`) - the flag shown on the site is derived automatically from this, no separate flag column needed |
| `Area` | Collaboration focus area |
| `Icon` | A single character/symbol shown in the card's icon badge |

## Tools

| Column | Purpose |
| --- | --- |
| `Name` | Repository/tool name |
| `Tagline` | One-line summary shown under the tool name |
| `Description` | Longer description (a few sentences) |
| `Url` | GitHub repository link |
| `Paper` | Publication venue, if any (e.g. `USENIX Security 2024`) - leave blank if unpublished |
| `PaperUrl` | Link to the paper, if available |
| `Language` | Primary language (e.g. `C`, `Python`, `Verilog`) |
| `LangColor` | Hex color for the language dot (e.g. `#3572A5` for Python) - match GitHub's language colors for consistency |
| `Stars` | GitHub star count (a number; update periodically) |
| `Category` | One of the research categories shown in the legend at the bottom of the Tools page (e.g. `Microarchitecture`, `Cache Security`, `Cryptography`, `PUFs`, `Post-Quantum`, `Side-Channel`, `Hardware Trojans`) |
| `Featured` | `TRUE` to show in the "Featured Tools" row at the top, `FALSE` otherwise |
