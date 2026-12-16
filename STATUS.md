# STATUS

## What was built

A beginner manual and static HTML site for landlords and property managers using AI to log maintenance requests, draft lease notices, and organize vendor contacts. Published by Asdale Dynamics, LLC.

Files:
- `idea.md` - idea record with VERDICT: BUILD
- `README.md` - project overview with a Usage section containing copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` - MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` - project metadata and offline test script (`npm test`)
- `docs/getting-started.md` (3060 words) - what AI is, privacy rules, prompt basics, first-week plan
- `docs/logging-maintenance-requests.md` (3013 words) - maintenance logs, prioritization, weekly review, sample entries
- `docs/drafting-lease-notices.md` (3053 words) - notice types, validity requirements, service and proof of service, sample notices, when to call a lawyer
- `docs/organizing-vendor-contacts.md` (3022 words) - vendor cards, screening questions, quote comparison, seasonal checklist
- `site/index.html` - home page with guide overview and links to printable templates
- `site/maintenance.html` - maintenance guidance plus printable maintenance log
- `site/notices.html` - notices guidance plus printable rent-increase, entry, and pay-or-quit templates
- `site/vendors.html` - vendor guidance plus printable vendor contact card
- `site/css/style.css` - shared styles, including `@media print` styles that hide navigation when printing
- `test/verify.js` - offline verification suite (13 tests)
- `STATUS.md` - this file

## How to run it

No build step, no server, no installation, and no internet connection required after you have the files.

1. Open `site/index.html` in any web browser (double-click, or `open site/index.html` / `xdg-open site/index.html`).
2. Read the guides in `docs/` with any text editor or Markdown reader.
3. Print templates from the site pages: press `Ctrl+P` (Windows/Linux) or `Cmd+P` (macOS); navigation hides automatically.
4. Run the verification suite: `npm test` (requires Node.js 18+).

## Verification results

`npm test` passes: 13/13 tests passing.

- README.md has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC.
- LICENSE contains the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- All four docs exist with 3000+ words each.
- All local links in docs and site HTML resolve to existing files.
- Site CSS includes print styles.
- No stubs, TODOs, FIXMEs, or lorem-ipsum placeholder content.

No secrets, API keys, or personal data are present in any file. All names, addresses, phone numbers, and tracking numbers in samples are fictional (555 numbers, example.com addresses).

## Known gaps

- Legal notices: notice periods and service rules vary by state and city; users must verify against local law or consult a lawyer before serving a notice. The guides state this on every relevant page.
- AI outputs are drafts only; users must review dates, amounts, and wording before sending anything to a tenant or vendor.
- The HTML site has not been tested in a specific browser; it uses plain HTML5 and CSS that should render in any modern browser.
- No automated spellcheck or link checker beyond the included `npm test` suite; links were verified programmatically against the local file tree.
