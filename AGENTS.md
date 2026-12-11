# DORIS GEO 2027 website

This repository serves the DORIS Water Tanks website. Start with [IMPLEMENTATION_TRACKER.md](IMPLEMENTATION_TRACKER.md) for the last verified Production baseline, release evidence, and deferred work.

## Ownership and approvals

- DORIS Management sets business direction and gives final approval. The AI Digital Growth Manager defines SEO, GEO, local visibility, and reputation priorities. Codex implements and validates approved website work.
- Keep audit requests read-only. For implementation, check the working tree, preserve local work, and start a separate branch from current `main`. Limit the diff to the approved task.
- Follow the approval in the current request for commits, pushes, draft PRs, and Preview. Obtain explicit approval before merging, deploying or changing Production, editing Vercel settings, publishing GTM, changing GA4, or submitting anything in Search Console. An approved push may trigger an automatic Vercel Preview.
- Record the actual results, affected files, release status, and remaining work in the tracker when an update is authorized. Use commit, PR, and deployment links as evidence.

## Local validation

- The site uses Next.js App Router and TypeScript. Vercel's verified build used pnpm 10.28.0, and npm is also supported locally. Update both lockfiles for approved dependency changes.
- Use a clean `pnpm install --frozen-lockfile`, then run `pnpm run lint --max-warnings 0` and `pnpm run build`. When changing dependencies, also verify `npm ci` and `npm run lint -- --max-warnings 0` in an isolated checkout.
- Smoke-test the affected pages and visitor flows. For navigation or SEO changes, check the live sitemap URL set, the canonical tag on each eligible page, hash navigation, and redirect paths and query strings as applicable. Keep Preview protected.
- Capture or block Analytics collection in local and Preview tests. The Production `DORIS_GTM_ID` points to the approved container. Load it only after analytics consent. Preserve withdrawal, denied advertising consent, and sanitized attribution. Keep enquiry names, phone numbers, emails, message content, raw URLs, and unrestricted query strings out of Analytics.

## Content and release checks

- Verify product specifications, warranties, price claims, local business information, and review evidence before publishing changes. Use genuine customer feedback.
- Treat existing public routes, canonicals, `public/sitemap.xml`, `public/robots.txt`, the Google verification file, privacy links, and enquiry functions as release checks.
- Verify the release commit and assigned environment in Vercel, then check the relevant public responses. Record the previous known-good deployment and the rollback scope before a Production change.
- Leave the Cool Tank image deferred until DORIS Management reopens it and supplies or approves a replacement asset.
