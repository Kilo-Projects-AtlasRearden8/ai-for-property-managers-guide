# AI for Property Managers

A beginner manual and static HTML site for landlords and property managers using AI to log maintenance requests, draft lease notices, and organize vendor contacts. Published by Asdale Dynamics, LLC.

## What this is

Small landlords and property managers usually juggle tenant requests, lease notices, and vendor phone numbers across texts, emails, and paper files. This guide shows how to use free AI tools to handle three of the most tedious parts of the job:

- Logging maintenance requests so nothing falls through the cracks.
- Drafting lease notices such as rent increases, entry notices, and non-renewals.
- Organizing vendor contacts so you know who to call, what they charge, and when they last worked for you.

No account is required, nothing needs to be installed, and every page includes printable templates you can fill in by hand when the computers are off.

## Contents

- `idea.md` - the idea record for this project
- `README.md` - this file
- `LICENSE` - MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` - project metadata and test script
- `docs/` - four beginner guides, 3000+ words each
  - `getting-started.md` - what AI is, privacy rules, prompt basics
  - `logging-maintenance-requests.md` - logging, prioritizing, reviewing repairs
  - `drafting-lease-notices.md` - notice types, service, proof of service
  - `organizing-vendor-contacts.md` - vendor cards, quotes, seasonal checklist
- `site/` - static HTML site with printable templates
  - `index.html` - home page
  - `maintenance.html` - maintenance logging + printable maintenance log
  - `notices.html` - lease notices + printable notice templates
  - `vendors.html` - vendor contacts + printable vendor contact sheet
  - `css/style.css` - shared styles, including print styles
- `test/verify.js` - offline verification suite
- `STATUS.md` - what was built and how it was verified

## Usage

Open the guide in any web browser. No build step, no server, and no internet connection is required after you have the files.

### 1. Get the files

Copy this folder to your computer, or clone it:

```bash
git clone <path-to-this-folder>
cd ai-for-property-managers-guide
```

### 2. Open the site

Open the home page in your browser:

```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```

Or double-click `site/index.html` in your file explorer.

### 3. Read the full guides

Each topic has a detailed Markdown guide in the `docs/` folder. Open any file in a text editor or Markdown reader:

```bash
# macOS
open docs/getting-started.md

# Linux
xdg-open docs/getting-started.md
```

### 4. Print the templates

From any page in the `site/` folder, press `Ctrl+P` (Windows/Linux) or `Cmd+P` (macOS) and print. Navigation and headers hide automatically, leaving the printable maintenance log, notice templates, or vendor contact sheet.

### 5. Run the verification tests

This project includes an offline test suite that checks the README, LICENSE, docs, site files, and local links. Node.js 18 or later is required.

```bash
npm test
```

All tests should pass. If any test fails, see `STATUS.md` for known gaps.

## What is inside each guide

- **Getting Started** - what AI is in plain English, privacy rules (never paste real tenant names or addresses into an AI chat), how to write prompts that work, and a first-week plan.
- **Logging Maintenance Requests** - what belongs in a maintenance log, how to turn tenant messages into log entries with AI, how to prioritize repairs, a weekly review routine, and a printable maintenance log.
- **Drafting Lease Notices** - common notice types, what every valid notice needs, how to serve notices and keep proof of service, printable notice templates, and when to call a lawyer.
- **Organizing Vendor Contacts** - what to track for each vendor, questions to ask before hiring, how to compare quotes with AI, a seasonal vendor checklist, and a printable vendor contact sheet.

## Credit

This manual is published by Asdale Dynamics, LLC, a beginner-friendly AI education and tools company founded by Dylan Asdale, a registered nurse turned AI author. Learn more at dylanasdale.github.io.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
