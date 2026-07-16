# Skip The Bot

**Skip the robot. Reach a human on customer-service phone lines — free, no login, no ads.**

[![CI](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/actions/workflows/ci.yml/badge.svg)](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Report a bug](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/issues/new?template=bug_report.md) ·
[Suggest a company](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/issues/new?template=suggest_company.md)

---

## What is this

Skip The Bot is a static, searchable directory of the exact tricks people use to get past automated phone menus and reach a real human at customer service. No account, no ads, no backend — just a curated JSON dataset rendered as a single React page.

The directory currently ships with **89 companies** across **10 categories**: Telecom, Airlines, Banks, Insurance, Delivery/Shipping, Retail/Tech, Utilities, Travel, Healthcare, and Government.

## Features

- **Search** — filter the directory by company name or trick text (`src/components/SearchBar.jsx`)
- **Category chips** — narrow results to one of 10 categories at a time (`src/components/CategoryChips.jsx`)
- **Expandable company rows** — tap a company to reveal step-by-step instructions, phone number, notes, and an average hold-time estimate (`src/components/CompanyRow.jsx`)
- **Tap-to-call links** — phone numbers are rendered as `tel:` links for one-tap calling on mobile
- **Logo badges** — company logos are fetched from Clearbit's logo API at runtime, with a 5-second timeout and a graceful fallback to initials if the logo fails to load (`src/components/LogoBadge.jsx`)
- **Suggestion form** — a front-end form for proposing a new company/trick (`src/components/SuggestForm.jsx`). It currently validates input and resets on submit but does not persist anywhere; use a PR or the "Suggest a company" issue template to actually add data
- **Accuracy disclaimer** — the footer notes that tips are community-sourced and may be outdated

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 18 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), custom design tokens in `src/index.css` / `theme.css` |
| Data | Static JSON (`src/data/companies.json`), no backend or database |
| Linting / formatting | ESLint 9, Prettier 3 |
| CI | GitHub Actions — runs `npm run lint` and `npm run build` on every push/pull request to `main` |
| Deployment target | Vercel (`vercel.json` included) |

## Prerequisites

- Node.js 20.x (matches the version used in CI)
- npm

## Installation

```bash
git clone https://github.com/classthandstrategies-ai/SKIP_THE_BOT.git
cd SKIP_THE_BOT
npm install
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check-free production build, output to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |
| `npm run format` | Run Prettier over `src/**/*.{js,jsx,css}` |

Run the dev server and open the URL Vite prints in the terminal:

```bash
npm run dev
```

No environment variables are required — this is a fully static, client-side app.

## Usage

1. **Search** — type a company name (or part of a trick) into the search bar
2. **Filter** — click a category chip to narrow the list; click it again to clear the filter
3. **Expand** — click a company row to see the full trick steps, phone number, notes, and average hold time
4. **Call** — tap the phone number to dial directly from a mobile device
5. **Suggest** — use the form at the bottom of the page, or open a ["Suggest a company"](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/issues/new?template=suggest_company.md) issue, or submit a PR that edits `src/data/companies.json` directly (see [CONTRIBUTING.md](CONTRIBUTING.md) for the schema)

## Project Structure

```
SKIP_THE_BOT/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryChips.jsx
│   │   ├── CompanyList.jsx
│   │   ├── CompanyRow.jsx
│   │   ├── LogoBadge.jsx
│   │   ├── SuggestForm.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── companies.json   # the company directory
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── vercel.json               # Vercel build/rewrite config
├── eslint.config.js
├── .prettierrc
└── package.json
```

## Testing

CI (`.github/workflows/ci.yml`) runs `npm run lint` and `npm run build` on every push and pull request to `main`. There is no automated test suite wired into the npm scripts. The repository root also contains a handful of exploratory Playwright scripts (`test_*.mjs`, `final_test_matrix.mjs`, `final_comprehensive_test.mjs`) used for manual QA against a locally running dev server — they are not part of CI and are run directly with `node <script>.mjs` after starting `npm run dev`.

## Deployment

The repo includes a `vercel.json` with the build command, output directory, and an SPA rewrite rule, so it deploys cleanly on Vercel with no extra configuration. See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions covering the one-click deploy, the Vercel dashboard, and the Vercel CLI.

## Contributing

Contributions are welcome, especially new companies and tricks. See [CONTRIBUTING.md](CONTRIBUTING.md) for the data schema, branch naming, and PR checklist, and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community guidelines.

## License

MIT — see [LICENSE](LICENSE).

## Author

Built by [Geetesh Parashar](https://github.com/classthandstrategies-ai), a student at VIT Bhopal.
