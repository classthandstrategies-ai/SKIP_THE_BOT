# Skip The Bot 🤖

> Stop screaming at phone trees. Get a human.

A free, searchable directory of exactly how to skip the automated menu and reach a real person at 89+ companies — no login, no ads, no premium tier.

Think [justdeleteme.xyz](https://justdeleteme.xyz) but for customer service hold music.

---

[![CI](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/actions/workflows/ci.yml/badge.svg)](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/actions/workflows/ci.yml)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/classthandstrategies-ai/SKIP_THE_BOT)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

<!-- Screenshot placeholder — add your own once deployed -->
<!-- ![Skip The Bot screenshot](screenshot.png) -->

**[Live demo →](#)** · **[Report a bug](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/issues/new?template=bug_report.md)** · **[Suggest a company](https://github.com/classthandstrategies-ai/SKIP_THE_BOT/issues/new?template=suggest_company.md)**

---

## Features

- **Searchable Directory** — Quickly find the phone number you need
- **Category Filters** — Browse by company type (airlines, banks, utilities, etc.)
- **Tap-to-Call** — Direct phone links for seamless calling
- **Expandable Details** — View hold time estimates and special tricks to reach a human
- **Accuracy Disclaimer** — All information provided as-is; verify before calling
- **Community Sourced** — Tips and tricks from real user experiences

## Tech Stack

- **React 18** — Modern UI framework
- **Vite** — Lightning-fast build tool
- **Tailwind CSS v4** — Utility-first styling
- **Fonts** — Playfair Display + system fonts

## Prerequisites

- Node 20+
- npm

## Installation

```bash
# Clone the repository
git clone https://github.com/classthandstrategies-ai/SKIP_THE_BOT.git
cd SKIP_THE_BOT

# Install dependencies
npm install

# Start development server
npm run dev
```

## Environment

No environment variables required — fully static app.

## Usage

1. **Search** — Use the search bar to find a company by name
2. **Filter** — Select a category to narrow results
3. **Expand** — Click on a company card to view phone number, hold time estimate, and human-reaching tricks
4. **Call** — Tap the phone number to call directly
5. **Suggest** — Community submissions welcome (see Contributing)

## Project Structure

```
skip-the-bot/
├── src/
│   ├── components/         (React components)
│   ├── data/
│   │   └── companies.json  (company directory)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/                 (if any)
├── index.html
├── vite.config.js
├── tailwind.config.js (if needed)
└── package.json
```

## Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

## Credits

- **Tips** — Community-sourced from real customer-service experiences
- **Data** — Sourced from public customer-service best practices and community submissions
- **Logos** — Fetched from an external logo service (Clearbit) with graceful fallback to initials badges
