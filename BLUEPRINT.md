# BLUEPRINT — Skip The Bot

**Last updated:** 2026-06-28  
**Session:** SKIP_THE_BOT (Claude Code background session)  
**Status:** ✅ Built, pushed to GitHub, v1.0.0 released. One step left: deploy to Vercel.

---

## What Was Built

"Skip The Bot" — a free, static single-page directory of exact tricks to reach a human on customer-service phone lines. No login, no ads, no backend. Think justdeleteme.xyz energy.

**Live repo:** https://github.com/classthandstrategies-ai/SKIP_THE_BOT  
**Release:** https://github.com/classthandstrategies-ai/SKIP_THE_BOT/releases/tag/v1.0.0  
**Deploy (one-click):** https://vercel.com/new/clone?repository-url=https://github.com/classthandstrategies-ai/SKIP_THE_BOT

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | React 18 + Vite 6 | SPA, fast build, zero-config Vercel detection |
| Styling | Tailwind v4 (`@theme`) | Matches supplied `theme.css` token format |
| Fonts | Playfair Display (Google Fonts) + system sans | Playfair = free substitute for proprietary Copernicus |
| Data | `src/data/companies.json` | Static JSON, no backend |
| CI | GitHub Actions (Node 20 LTS) | lint → build on push/PR to `main` |
| Deployment | Vercel | `vercel.json` SPA config present, one-click button in README |

---

## Design Direction (Hybrid — Final Decision)

The project had two conflicting briefs:
- Build brief: "plain sans-serif, white bg, 2010s indie web"
- DESIGN.md: serif (Copernicus), blush-paper `#f1e9e7`, explicitly bans white and sans-serif

**Resolved:** Hybrid. OpenWeb palette + Playfair Display serif headings on blush-paper canvas, with a dense, small, utilitarian system-sans company list below. Warm editorial top, plain functional directory body.

**Design tokens in use (from `src/index.css` `:root` block):**
- `--color-blush-paper: #f1e9e7` — page canvas
- `--color-carbon-ink: #000000` — all text
- `--color-signal-blue: #0058fe` — links, active chips
- `--color-fossil-gray: #7b7f83` — muted/placeholder text
- `--color-bone-white: #ffffff` — button labels
- 0px border-radius on all interactive elements (square corners)
- Hairline 1px rules instead of cards or shadows
- No box-shadows anywhere

**Reference files:** `DESIGN.md`, `theme.css`, `tokens.json`, `variables.css` (all preserved as-is from original input).

---

## Project Structure

```
skip-the-bot/
├── src/
│   ├── components/
│   │   ├── Header.jsx          Playfair serif headline + subhead
│   │   ├── SearchBar.jsx       Bottom-border-only input, real-time filter
│   │   ├── CategoryChips.jsx   10 clickable filter chips, Signal Blue active
│   │   ├── CompanyList.jsx     Filters by search text + active category
│   │   ├── CompanyRow.jsx      Dense row; click to expand trick detail inline
│   │   ├── LogoBadge.jsx       Clearbit logo fetch → initials fallback
│   │   ├── SuggestForm.jsx     Client-side form, thank-you on submit, validates empty
│   │   └── Footer.jsx          Accuracy disclaimer + dynamic copyright year
│   ├── data/
│   │   └── companies.json      89 companies (see dataset section below)
│   ├── App.jsx                 Main shell; manages searchText, activeCategory, expandedRowId
│   ├── main.jsx                React 18 entry
│   └── index.css               Tailwind v4 entry + full DESIGN.md token `:root` block
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── suggest_company.md  ← main community contribution path
│   │   └── feature_request.md
│   ├── pull_request_template.md
│   └── workflows/ci.yml        Triggers on push + PR to `main` only
├── index.html                  Playfair Display Google Fonts link, div#root
├── vite.config.js              React plugin + @tailwindcss/vite
├── vercel.json                 SPA rewrite /(.*) → /index.html
├── package.json                scripts: dev, build, preview, lint, format
├── eslint.config.js            Flat config, React + hooks rules, no-console warn
├── .prettierrc                 2-space, single quotes, semicolons, width 100
├── .gitignore
├── LICENSE                     MIT, Classthandstrategies-ai, 2026
├── README.md                   Badges, quick-links, full setup guide
├── CONTRIBUTING.md             Schema guide, branch naming, PR process
├── DEPLOYMENT.md               Step-by-step Vercel guide (3 methods)
├── PROJECT_SUMMARY.md          Architecture + feature breakdown (~1500 words)
├── COMPONENTS.md               Component data-flow diagram (auto-generated)
├── CODE_OF_CONDUCT.md          Contributor Covenant 2.1
└── DESIGN.md / theme.css / tokens.json / variables.css  (original input, preserved)
```

---

## Dataset

**File:** `src/data/companies.json`  
**Total:** 89 entries  
**Target was ~100 — 11 short.**

**Category breakdown:**
| Category | Count | Status |
|----------|-------|--------|
| Telecom | 10 | ✅ Full |
| Airlines | 10 | ✅ Full |
| Travel | 10 | ✅ Full |
| Banks | 9 | Near full |
| Insurance | 9 | Near full |
| Healthcare | 9 | Near full |
| Retail/Tech | 9 | Near full |
| Delivery/Shipping | 8 | Slightly thin |
| Utilities | 8 | Slightly thin |
| Government | 7 | Thinnest |

**Data is plausible placeholder** — tricks are realistic IVR patterns ("press 0", "say agent", etc.) but phone numbers are placeholder format (`1-800-XXX-XXXX`). Should be verified and replaced with real numbers before v2.0.

**Schema per entry:**
```json
{
  "id": "comcast",
  "name": "Comcast",
  "category": "Telecom",
  "domain": "comcast.com",
  "phone": "1-800-266-2278",
  "trick": "Say 'cancel' to reach retention (fastest path to human)",
  "trickSteps": [
    "Call the number above",
    "When prompted, say 'cancel'",
    "You'll be transferred to retention — real humans"
  ],
  "notes": "Retention team has authority to fix billing issues",
  "avgHoldTime": "8–15 minutes"
}
```

**To add companies:** Edit `src/data/companies.json`, commit, and push. CI validates the build. Or file a GitHub issue using the Suggest a Company template.

---

## Key Decisions Made This Session

All decisions captured in full at: `brainstorms/2026-06-28-skip-the-bot-github-release.md`

| Decision | Choice | Why |
|----------|--------|-----|
| Build direction | Build app first, then release-prep | No app existed in the directory — only design files |
| Design | Hybrid (OpenWeb palette + Playfair headings + dense sans list) | Split between two conflicting briefs; hybrid satisfies both |
| Serif font | Playfair Display via Google Fonts | Copernicus is proprietary, can't ship in open-source repo |
| Dataset accuracy | Plausible placeholder + visible disclaimer | Can't verify live phone numbers; community fills in real data |
| Phone numbers | Placeholder format only | Sending users to wrong/real numbers would be harmful |
| Logo fetching | Clearbit API by `domain` field + initials fallback | User chose real logos over initials-only; fallback mitigates risk |
| Suggest form | Client-side thank-you only | No backend; brief explicitly said UI placeholder |
| `.env.example` | Skipped entirely | App has zero env vars; README documents this instead |
| Deployment | Vercel | `vercel.json` + one-click button |
| CI trigger | `main` branch only | Avoids wasted runs on feature branches |
| Category filtering | Search + category chips | More useful than search-only for 89+ entries |

---

## What Was Verified

Full verification pass was run with 4 parallel agents before release. Results:

- ✅ **Fresh build:** Clean install → lint (0 errors) → build (359ms) → deterministic output
- ✅ **Functional test:** 26/26 feature tests passed via Playwright (search, category filter, expand/collapse, logo fallback, suggest form, disclaimer, mobile responsive)
- ✅ **Code review:** 7 critical/high issues found and fixed (see below)
- ✅ **Requirements cross-check:** All plan items verified

**Critical issues found and fixed (all resolved before release):**
1. App.jsx had hardcoded `SAMPLE_COMPANIES` array — never used `companies.json` → Fixed: import added
2. `companies.json` had only 5 entries → Fixed: expanded to 89
3. `src/index.css` missing all CSS custom properties from DESIGN.md → Fixed: full `:root` block added
4. `LogoBadge.jsx` had hardcoded Clearbit URL, no error logging, no timeout → Fixed: constants extracted, logging + 5s timeout added
5. `SuggestForm.jsx` accepted empty submissions silently → Fixed: validation added with visual error feedback
6. CI workflow triggered on all branches → Fixed: scoped to `main`
7. Footer showed `© 2024` → Fixed: `{new Date().getFullYear()}`

---

## Git History

```
81a8d98  Add Code of Conduct and improve README header with better badges and CTAs
053f4cb  Add GitHub issue templates and PR template
928c1b8  Add Vercel deployment guide
1cc81e0  Add git commit to permitted bash commands
4847d21  Initial commit: Skip The Bot — reach a human on customer service lines
```

---

## Current Status

| Item | Status |
|------|--------|
| React + Vite + Tailwind v4 app | ✅ Built |
| 89-company seeded dataset | ✅ Done |
| All 8 UI components | ✅ Done |
| ESLint + Prettier | ✅ Configured |
| README / CONTRIBUTING / LICENSE | ✅ Done |
| GitHub Actions CI | ✅ Active (triggers on push to main) |
| Code of Conduct | ✅ Done |
| Issue templates (Bug / Suggest / Feature) | ✅ Done |
| PR template | ✅ Done |
| `vercel.json` SPA config | ✅ Done |
| Pushed to GitHub | ✅ https://github.com/classthandstrategies-ai/SKIP_THE_BOT |
| v1.0.0 release tagged | ✅ https://github.com/classthandstrategies-ai/SKIP_THE_BOT/releases/tag/v1.0.0 |
| **Deployed to Vercel** | ❌ **NOT DONE — this is the next step** |
| Live demo URL in README | ❌ Blocked on Vercel deploy |

---

## ▶ NEXT STEP (SINGLE ACTION)

**Deploy to Vercel** — the repo is ready, `vercel.json` is configured, one-click button is in the README. Everything will work automatically once this is done.

**Method 1 — One-click (easiest, 2 minutes):**
1. Open: https://vercel.com/new/clone?repository-url=https://github.com/classthandstrategies-ai/SKIP_THE_BOT
2. Log in if prompted
3. Click **Deploy**
4. Wait ~90 seconds for build to complete
5. Copy the live URL (e.g. `skip-the-bot-abc123.vercel.app`)

**Method 2 — Vercel Dashboard:**
1. Go to https://vercel.com/dashboard
2. "Add New → Project → Import Git Repository"
3. Paste: `https://github.com/classthandstrategies-ai/SKIP_THE_BOT`
4. Framework auto-detected as Vite. Build: `npm run build`, Output: `dist` (both pre-configured)
5. Deploy

**After deploy — two follow-up tasks:**
1. **Update README** — replace `[Live demo →](#)` with the real Vercel URL
2. **Add Vercel deploy badge URL** — update the Vercel badge in README to point at the live project URL (get it from Vercel dashboard → Project Settings → General → Badges)

```bash
# After you have the live URL, run this:
cd "/Users/geetu/Claude 6"
# Edit README.md: replace [Live demo →](#) with [Live demo →](https://YOUR-URL.vercel.app)
git add README.md
git commit -m "Add live demo URL to README"
git push
```

---

## Known Limitations / Future Work

| Item | Notes |
|------|-------|
| 89 companies (target 100+) | 11 short; thinnest in Government (7) and Utilities (8). Easy to expand via PRs |
| Phone numbers are placeholders | Need community verification before real numbers are safe to publish |
| Logo fetching via Clearbit | External service with rate limits; initials fallback is solid. Future: cache logos locally or use favicon API |
| Suggest form is client-side only | No persistence; community contributes via GitHub Issues instead |
| No dark mode | CSS custom properties are in place — dark mode could be added with one `@media (prefers-color-scheme: dark)` block |
| No analytics | Intentional ("no tracking" promise). If ever added, use privacy-first (Plausible, Fathom) |
| No offline support | Could add a service worker for PWA behavior |
| Prop-types warnings (104) | Non-blocking; ESLint set to `warn` not `error`. Could add PropTypes or migrate to TypeScript |

---

## Reference Files

| File | Purpose |
|------|---------|
| `brainstorms/2026-06-28-skip-the-bot-github-release.md` | Full Q&A interview capturing all decisions |
| `DESIGN.md` | Complete OpenWeb design system reference |
| `DEPLOYMENT.md` | Detailed Vercel deployment guide (3 methods, troubleshooting) |
| `PROJECT_SUMMARY.md` | Comprehensive architecture + feature overview |
| `CONTRIBUTING.md` | How to add companies, branch naming, PR process |
| `COMPONENTS.md` | Component hierarchy and data flow |
