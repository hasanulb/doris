# DORIS GEO 2027 implementation tracker

**Baseline recorded December 11, 2026.** [Repository](https://github.com/hasanulb/doris) · [Production website](https://www.dorisglobal.com/) · [Website development instructions](AGENTS.md)

## Verified Production baseline

- **Production source** `main` at [`0383c70`](https://github.com/hasanulb/doris/commit/0383c70c1c42fc879bd309dc6fa7d0c55c7a77c8). Vercel completed the temporary Cool Tank photo release and both live views were verified on `www.dorisglobal.com`. [Vercel Production deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3r4ERLUrK1kaYofnb19LdRzvJ3vJ)
- **Previous known-good release for the temporary Cool Tank photo changes** [`7b7387d` on Vercel](https://vercel.com/bmartbuildcollp-8606s-projects/doris/J8UCsn7VXjgWh7KnPfhqnmH4PSaC). This release contains the verified Easy Clean update.
- **Previous known-good release for the Easy Clean changes** [`9eed6b5` on Vercel](https://vercel.com/bmartbuildcollp-8606s-projects/doris/ARqHWWZbJhCX8wwNzbKJrbaKe5uT). On that release, all 12 sitemap pages returned HTTP 200 with matching canonicals. Footer destinations and a sample product image passed.
- **Previous known-good release for the issue #7 code changes** [`2f5dc23` on Vercel](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8m1WL1aE6Q2ehHJ9fw6ZvCGbb1ZY). Confirm ownership of the live domain and the affected settings before any separately approved rollback.
- **Canonical origin** `https://www.dorisglobal.com`. The HTTPS apex and public Vercel alias return 308 directly to the corresponding `www` URL. The tested HTTP variants upgrade to HTTPS first. All 24 HTTPS host/path checks preserved paths and query strings. Anonymous Preview access redirected to Vercel sign-in and returned `X-Robots-Tag: noindex`.
- **Crawler files** [Sitemap](https://www.dorisglobal.com/sitemap.xml) · [Robots](https://www.dorisglobal.com/robots.txt) · [Google ownership verification](https://www.dorisglobal.com/googlebedf1db01bf13ebd.html). Search Console reported Success and 12 discovered pages after the December 10 submission. [Search Console sitemap report](https://search.google.com/u/1/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.dorisglobal.com%2F)
- **Analytics** Production uses `DORIS_GTM_ID=GTM-PNRXJQFT` with GA4 `G-Z42QVEPRXW` managed in GTM. The release recorded custom container version 4 and the destination settings that disable optional automatic event detection and user-provided data collection. [Analytics release record](https://github.com/hasanulb/doris/pull/1)

## Completed work

| Task | Release and verification record |
| --- | --- |
| GEO-012-A · Consent-controlled Analytics | Production rollout recorded 10/10 acceptance checks with Analytics requests intercepted. The checks covered consent, withdrawal, one sanitized page view per intended navigation, attribution, and zero test requests forwarded to GA4. [PR #1](https://github.com/hasanulb/doris/pull/1) |
| GEO-026 · Privacy notice | The approved notice is live and publicly discoverable through the footer. It explains optional Analytics and withdrawal. [Privacy notice](https://www.dorisglobal.com/privacy) · [PR #2](https://github.com/hasanulb/doris/pull/2) |
| Issue #3 · Enquiry QA | The `google is not defined` error was traced to the QA harness. GTM-on and GTM-off enquiry tests passed with zero Analytics requests forwarded. Closed. [Issue #3](https://github.com/hasanulb/doris/issues/3) |
| GEO-008-B · Sitemap | Published the 12 approved URLs and verified Search Console submission status. [PR #4](https://github.com/hasanulb/doris/pull/4) |
| GEO-008-C · Canonicals and domain redirects | Published route-specific canonicals and verified all 12 in Production. Applied and tested the approved apex and public Vercel alias redirects. [PR #5](https://github.com/hasanulb/doris/pull/5) |
| DEV-013 · ESLint setup | Restored lint with ESLint 9.39.5 and the Next.js 16.2.0 preset. Verified both lockfiles, Preview, and Production. [PR #6](https://github.com/hasanulb/doris/pull/6) |
| Issue #7 · Existing lint findings | Resolved 11 errors and 12 warnings. npm and pnpm both reported zero errors and warnings across 79 files. Local build, Preview browser smoke checks, and Production checks passed. Closed. [PR #8](https://github.com/hasanulb/doris/pull/8) · [Issue #7](https://github.com/hasanulb/doris/issues/7) |
| GEO-004 + GEO-011 + GEO-025 · Easy Clean product page | Released to Production in `7b7387d`. Live verification passed for all five approved layer descriptions in outside-to-inside order and the visible **36 kg listed weight**. No antibacterial or antimicrobial claims were found in visible copy, metadata, image alt text, or structured data. [PR #10](https://github.com/hasanulb/doris/pull/10) · [Live Easy Clean page](https://www.dorisglobal.com/products/easy-clean-tank) |
| Cool Tank · Temporary reference photo | Released to Production in `0383c70`. Verified that the existing DORIS 4 Layer 1000 L photo loads and the caption “Reference photo of the DORIS 4 Layer 1000 L tank.” is visible on both the product page and its catalog card. The catalog card links to the Cool Tank page. [PR #11](https://github.com/hasanulb/doris/pull/11) · [Live Cool Tank page](https://www.dorisglobal.com/products/cool-tank) · [Live catalog](https://www.dorisglobal.com/products) |

## GEO-016 · Google Reviews

- **Draft PR open.** GEO-016 is on `codex/geo-016-google-reviews` at `f3ba3ce`, based on `e642fd1`. It adds the homepage strip and review cards, compact product and contact indicators, and the Google Reviews footer link. [Draft PR #15](https://github.com/hasanulb/doris/pull/15)
- **Protected link-only Preview passed.** Anonymous access redirects to Vercel sign-in and returns `X-Robots-Tag: noindex`. The homepage, contact area, footer, and sampled Easy Clean and UG Series product pages show the intended Google Maps link with no rating, review count, review cards, fixtures, or unverified write-review link. Sampled canonicals, brochure links, the Easy Clean diagram, enquiry validation, and the published Privacy Notice passed. The temporary CLI-created bypass secret was revoked and Vercel Authentication stayed enabled. [Preview deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8tMjzGijHpjzVtMPokgV8fz338TL)
- **Live fetching is disabled.** Verified `GOOGLE_REVIEWS_ENABLED=false` in Development, Preview, and Production. The candidate Place ID, Maps profile link, and 900 monthly request limit are configured. No Google Places API key is installed in Vercel.
- The server quota uses one atomic Redis operation before every Google attempt. Limits are 900 attempts per Google billing month and five in a rolling minute, shared across instances. An unavailable counter blocks upstream requests.
- Local validation passed lint, the production build, six fixture and Redis tests, and checks for the 12 sitemap canonicals. Synthetic English and Malayalam fixtures verified the three, two, and one card layouts and keyboard controls. The clean local build showed only Google links and preserved enquiry validation and analytics preferences.
- **Open release blockers.** Management must supply the official write-review link, confirm deletion of the previously exposed key, approve secure Google authentication and durable counter provisioning, resolve commercial hosting eligibility on the current Vercel Hobby plan, confirm Google billing eligibility, and approve the privacy and Terms of Use wording. Keep the PR in draft. Production release and live API activation each require separate approval. [Privacy and Terms of Use drafts](docs/GEO-016-privacy-and-terms-draft.md) · [Release and rollback runbook](docs/GEO-016-release.md)

## Pending and deferred

| Item | Status and next dependency |
| --- | --- |
| Project documentation | Approved for commit, push, and draft review on `codex/geo-2027-project-tracker`. Merge and Production deployment await separate approval. |
| Permanent Cool Tank photo | **Deferred by DORIS Management.** The labeled DORIS 4 Layer 1000 L reference photo is live on the [product page](https://www.dorisglobal.com/products/cool-tank) and [catalog card](https://www.dorisglobal.com/products). Wait for management to reopen the task and approve the permanent Cool Tank photo. |
| Page-level Search Console review | Planning candidate. Verify indexing status and Google-selected canonicals for the 12 sitemap URLs. Sitemap discovery is the last recorded Search Console result. |
| Next growth brief | Awaiting prioritized scope from the Digital Growth Manager and implementation approval from management. Candidate areas include verified product information and structured data, local business visibility, AI crawler accessibility, and genuine customer reviews. |
