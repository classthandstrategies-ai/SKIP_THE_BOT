# Skip The Bot: GitHub Release Preparation — Discovery Notes

Date: 2026-06-28 · Goal: Map out all decisions and details needed to prepare the "Skip The Bot" project for public GitHub release and deployment

## Summary / key decisions
- **Scope:** Build the full "Skip The Bot" app from scratch (React + Vite + Tailwind, seeded ~100-company JSON dataset), THEN do all GitHub-release prep (cleanup, .gitignore, README, LICENSE, CONTRIBUTING, GH Actions CI, badges, deploy config, fresh-install build check). One continuous job. NOTE: `.env.example` intentionally omitted — see Q8.
- **Design direction RESOLVED: Hybrid.** Use OpenWeb palette (blush-paper #f1e9e7 canvas, Signal Blue #0058fe accent/links, Carbon Ink text, hairline rules, 0px-radius) + **Playfair Display** serif headings (Copernicus substitute, see Q4), BUT the company list itself is dense, small-type, utilitarian rows in system sans-serif (not big editorial blocks). Warm editorial top (headline + search), plain functional directory below. Keeps the design files' identity while honoring the "fast plain directory" intent.

## Locked-in build/release defaults (Q11 — confirmed "all good, proceed")
- Tailwind **v4** (`@theme`, matches supplied theme.css).
- **ESLint + Prettier** for formatting consistency.
- **CI:** GitHub Actions, install → lint → build on push/PR to `main`, Node **20 LTS**.
- **Data schema per company:** `id, name, category, domain, phone (placeholder format), trick/steps, notes, avgHoldTime?`.
- **Interactions:** click row → inline expand; `tel:` tap-to-call on mobile; accuracy disclaimer in footer.
- **Vite SPA**, build `npm run build`, output `dist/`.

## Final recap (interview complete)
**What's captured / decided:**
1. Build full app from scratch, THEN release-prep — one job.
2. Design = **Hybrid**: OpenWeb palette (blush #f1e9e7, Signal Blue #0058fe, Carbon Ink, hairline rules, 0px radius) + Playfair Display serif headings; dense utilitarian list in system sans-serif.
3. Data = ~100 companies, **plausible placeholder** tricks/numbers + visible accuracy disclaimer; phone numbers in obviously-illustrative format.
4. Serif = **Playfair Display** (headlines), system sans (body/list).
5. Deploy = **Vercel** (vercel.json + one-click button + badge).
6. Repo = `classthandstrategies-ai/SKIP_THE_BOT`; MIT holder `Classthandstrategies-ai`.
7. Suggest form = **UI-only thank-you** (no storage/send).
8. **No .env.example** — README note explains none needed (deliberate deviation from checklist).
9. Logos = **fetch real logos** via domain-keyed service + **initials fallback**; document the external request.
10. Filtering = **search + category chips** (`category` field).
11. Defaults locked (Tailwind v4, ESLint/Prettier, GH Actions CI Node 20, schema, tel: + inline expand).

**Deliberate deviations from the literal release checklist (call out to user):**
- No `.env.example` (item 2) — app has zero env vars; replaced with a README note.
- Logo fetching introduces an external network call, mildly at odds with the "fully static / no tracking" promise — fallback + README disclosure mitigate.

**Suggested next step:** Proceed to scaffold the Vite+React+Tailwind v4 app, seed the dataset, build the hybrid UI, then run the full release-prep checklist and a fresh-install build verification.

## Q&A log

### Q1 — Project starting point
- Asked: There's no built app in the directory (only design files). What's the starting point?
- Captured: **Build the app first, then release-prep.** The React+Vite+Tailwind app does not exist yet; I build it from scratch with seeded data, then perform all the GitHub-release steps as one continuous job.
- Flags: none

### Q2 — Design direction (build brief vs DESIGN.md conflict)
- Asked: Build brief (sans-serif/white/2010s indie) vs DESIGN.md OpenWeb (serif/blush/no-white). Which wins? Previewed 3 ASCII mockups.
- Captured: **Hybrid.** OpenWeb palette + Copernicus serif headings on blush-paper canvas, with a dense/utilitarian company list below. Signal Blue for links/active states. Warm top, plain functional directory body.
- Flags: none

### Q3 — Seed dataset & accuracy
- Asked: How real must the ~100-company data be; how handle accuracy?
- Captured: **Plausible placeholder data + visible disclaimer.** I generate ~100 real company names with realistic but unverified tricks/numbers, and show a clear "tips may be outdated — verify before relying" disclaimer. Contributors refine real values later (ties into the open-source/contribution angle).
- Sub-decision to make at build time: phone numbers should be obviously-illustrative placeholders (e.g. 1-800-XXX-XXXX style) rather than real support lines, to avoid sending users to wrong/real numbers based on unverified data. Will default to placeholder-formatted numbers unless told otherwise.
- Flags: none

### Q4 — Serif font substitute (Copernicus is proprietary)
- Asked: Which free Google Font for headlines?
- Captured: User deferred to my judgment ("best suitable"). **Decision: Playfair Display for serif display headings** (closest editorial match, DESIGN.md's first-listed substitute), **system sans-serif (system-ui/-apple-system) for dense list rows + body** — consistent with the Hybrid direction (editorial headline, utilitarian list) and avoids extra font weight on the data-heavy part.
- Flags: none

### Q5 — Deploy target
- Asked: Vercel, Netlify, or both?
- Captured: **Vercel.** Add `vercel.json`, "Deploy with Vercel" one-click button + Vercel deploy badge in README. Build config: `npm run build`, output `dist/` (Vite default SPA).
- Flags: none

### Q6 — Repo identity (GitHub path + MIT holder)
- Asked: Placeholders vs real details for badges/clone URL/LICENSE.
- Captured: User chose to **provide real details**. Awaiting three values: (1) GitHub username/org, (2) repo name [default skip-the-bot], (3) MIT copyright name/handle. Will bake into CI badge, deploy badge, clone URL, LICENSE.
- **RESOLVED:** GitHub owner/org = `classthandstrategies-ai`; repo name = `SKIP_THE_BOT`; MIT copyright holder = `Classthandstrategies-ai`. Clone URL: https://github.com/classthandstrategies-ai/SKIP_THE_BOT . Badges + LICENSE use these.
- Flags: none

### Q7 — "Suggest a company" form behavior
- Asked: UI-only thank-you, GitHub Issues deep-link, or mailto?
- Captured: **UI-only thank-you.** Form fields + submit shows a client-side "Thanks!" message; suggestions are not stored/sent. Matches brief literally; zero maintenance.
- Flags: none

### Q8 — .env.example (app needs no env vars)
- Asked: How to satisfy the .env.example checklist item when there are no secrets/config and "no tracking" is a promise?
- Captured: **Skip .env.example.** Add a short README line: "No environment variables required — fully static." Honest deviation from the literal checklist; will note it in the final recap so it's a deliberate, documented choice.
- Flags: none

### Q9 — Company logos
- Asked: Initials badges, initials+optional logo field, or fetch real logos?
- Captured: **Fetch real logos.** Implement via a logo/favicon service keyed on a per-company `domain` field (e.g. Clearbit logo API `logo.clearbit.com/<domain>` or Google favicon). **Must include graceful fallback to a generated initials badge** when the image fails to load.
- Trade-off noted: introduces an external network request + mild trademark/privacy exposure, slightly at odds with the "fully static / no tracking" ethos. Will document the external logo request in the README so it's transparent.
- Flags: none

### Q10 — Category filtering
- Asked: Search-only, search+chips, or search+section headings?
- Captured: **Search box + clickable category filter chips** (Telecom, Airlines, Banks, Insurance, Delivery, Retail/Tech, etc.). Data schema gets a `category` field. Chips filter the list; search matches name/category/trick text. Chips styled per design system (square 0px, Carbon Ink/Signal Blue active state).
- Flags: none

## Open flags (pending input)
- (none — all resolved)
