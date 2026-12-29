# DORIS GEO 2027 implementation tracker

**Baseline updated December 29, 2026.** [Repository](https://github.com/hasanulb/doris) · [Production website](https://www.dorisglobal.com/) · [Website development instructions](AGENTS.md)

## Verified Production baseline

- **Production source** `main` at [`6e871c0`](https://github.com/hasanulb/doris/commit/6e871c0). PR #78 released the GEO-072 phone layout fix for the tables on the Kerala page at `6e871c0`. Before it, PR #77 released GEO-072, the "Water tanks in Kerala" page and Kerala wording on three pages, at `39527d6`. Before it, PR #76 recorded GEO-068 and GEO-069 in the tracker at `513a315`. PR #75 released GEO-068, the septic tank design guide, and GEO-069, the 4 inch inlet and outlet pipe on the septic installation guide, at `2629aad`. Before it, PR #74 recorded GEO-067 in the tracker at `560652d`. PR #73 released GEO-067, the septic tanks page with new septic product titles and district septic sections, at `923717b`. Before it, PR #72 recorded GEO-065 in the tracker at `8cc2726`. PR #71 released GEO-065, "in stock" (`availability`) on the product page Offer, at `ef19890`. Before it, PR #70 recorded GEO-061 in the tracker at `612e15a`. PR #69 released GEO-061, the plastic or steel water tank guide, at `762f156`. Before it, PR #68 recorded GEO-060 in the tracker at `d57de7b`. PR #67 released GEO-060, the 500 litre and 2,000 litre water tank guides, at `e30a67d`. Before it, PR #66 recorded GEO-059 in the tracker at `c92adef`. PR #65 released GEO-059, the Cool Tank's sizes on its product pages, at `4ec18de`. Before it, PR #64 recorded GEO-058 in the tracker at `81c17ca`. PR #63 released GEO-058, factory prices on the nine English product pages, at `0c78c11`. Before it, PRs #61 and #62 recorded GEO-057 and its indexing requests in the tracker, ending at `9799dd3`. PR #60 released GEO-057 · Phase 1, the customer's words in titles, headlines and FAQs and prices on the 1,000 L and septic size guides, at `a4cb4fc`. Before it, PR #59 recorded the guide links in the tracker at `a909a51`. PR #58 released GEO-051 · 0.7, links to the three new guides in the footer and on the product pages, at `3023bd2`. Before it, PRs #56 and #57 recorded the guides and their indexing requests in the tracker, ending at `4e5c3dd`. PRs #53 to #55 released three GEO-051 guides: #53 "Which water tank should I buy?" at `d760f3d`, #54 "Plastic or concrete septic tank?" at `d67a159`, and #55 the self-cleaning water tank guide at `2b99149`. Before them, PR #52 recorded GEO-051 in the tracker at `424255a`. PR #51 released GEO-051 · 0.3, the water tank price list and four related corrections, at `c237d97`, and PR #50 released GEO-051, the Kannur and Kasaragod district pages, at `0d9345c`. Before them, PR #49 recorded the header link removal in the tracker at `ff6fbcb`. PR #48 removed the GEO-054 guide link from the header menu; the footer quick link stays. Before it, PRs #45 to #47 recorded GEO-054, GEO-055 and the Search Console work in the tracker, ending at `606f7bb`. PR #43 released GEO-054, the D Series septic tank installation guide, at `e06cbf4`. Before it, PR #44 released GEO-055, the Malayalam Hoppy card overflow fix, at `e59bdcd`, and PR #41 recorded GEO-049 and GEO-053 in the tracker at `36e6034`. PR #42 released GEO-053: food-grade, guarantee and ISO wording on the Premium 2 and 3 Layer tanks and the 2-layer 5,000 L size. Before it, PR #40 added the approved Malayalam summary to the GEO-049 5,000 L guide. Before it, PR #39 released GEO-049, the 5,000 litre water tank guide, at `53c499c`, and PR #38 recorded the Kozhikode page in the tracker at `4775576`. PR #37 released the GEO-044 Kozhikode district page at `ad03da6`. Before it, PR #36 recorded GEO-045 in the tracker at `e5139c8`, and PR #32 released GEO-045: the business directories Justdial, IndiaMART and Apple Maps are recognised as traffic sources. Before it, PR #35 recorded GEO-044 and GEO-048 in the tracker at `a31d6f0`, and PR #34 released GEO-048: nine Malayalam product pages at `/ml/products/<slug>` with language links. Before it, PR #33 released GEO-044, the Malappuram district page, at `6c1fbb7`, and PR #31 recorded GEO-046 in the tracker at `0961509`. PR #30 released GEO-046: four guide pages, links to them, consent-gated analytics on the guides and the Black/Blue wording fix. Before it, PRs #27 to #29 recorded GEO-037 in the tracker, ending at `876159f`. PR #26 released GEO-037: consent-gated contact events, the enquiry District field and the `gbp` campaign. PR #25 recorded GEO-034 in the tracker at `0127f1f`, and PR #24 released the GEO-034 WhatsApp enquiry form at `9153952`. PR #22 merged the tracker updates at `c0052a3`, PR #23 the GEO-033 footer map fix, and PRs #20 and #21 the GEO-031 products redesign and GEO-032 homepage redesign. Google Reviews remains active in Production only and loads on request. The rollback target for the GEO-072 phone layout fix is `39527d6`, for GEO-072 `513a315`, for GEO-068 and GEO-069 `560652d`, for GEO-067 `8cc2726`, for GEO-065 `612e15a`, for GEO-061 `d57de7b`, for GEO-060 `c92adef`, for GEO-059 `81c17ca`, for GEO-058 `9799dd3`, for GEO-057 `a909a51`, for the guide links `4e5c3dd`, for the self-cleaning guide `d67a159`, for the septic guide `d760f3d`, for the which-tank guide `424255a` (also the target for all three), for the price list it is the Kannur and Kasaragod deployment at `0d9345c`, for the Kannur and Kasaragod pages it is `ff6fbcb`, for the header link removal it is `606f7bb`, for GEO-054 it is the GEO-055 deployment at `e59bdcd`, for GEO-055 it is `36e6034`, for GEO-053 it is the previous Production deployment at `0b2330c`, for the GEO-049 Malayalam summary it is `53c499c`, for the GEO-049 guide it is `4775576`, for the Kozhikode page it is `e5139c8`, for GEO-045 it is `a31d6f0`, for GEO-048 it is `6c1fbb7`, for GEO-044 it is `0961509`, for GEO-046 it is `876159f`, for GEO-037 it is `0127f1f`, and for the enquiry form it is `c0052a3`. For the footer map it is `b04bffe`, and for GEO-031/032 it is `af99a95`. [Active deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5GKbDTyHVCqLKBGTWvNFLDM2jMrA) · [GEO-072 phone layout rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5wG9Js5ajjB9mEpPtZDnUNTzKafn) · [GEO-072 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CVjabQoHWVN7AT8fvydKrSxDS5Ne) · [GEO-068/069 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Bujm8fhTzfMvFqQZTgeVuQMW5Kvo) · [GEO-067 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/HncnQeCXrT1Z9jQCmNiKFg7ASwYz) · [GEO-065 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/EW8c1Sm2bhMr7D1K3fM2BxHAduSz) · [GEO-061 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3zsXwmu9vN3RmfCXhcLHHKZSr94x) · [GEO-060 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/62nncEXTm1fKS1yBuxxVcqPsGcwo) · [GEO-059 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/61xxkk8sgPR7gAqBEHR9sMAEVFoE) · [GEO-058 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/FrjFwNso7HBvRVpn5UxKScuBdxbc) · [GEO-057 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CRwx9dk2rkuTxJdYU9tJhXkr4LEt) · [Guide links rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/EdP8gqwo1W76EzM4rUPNYU9EahKT) · [Self-cleaning guide rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/JC4F8CBFcwBCXpEWDwggRtX8PHGt) · [Septic guide rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7wYSjM5JKX8TfnREdJJzTGA5MrDw) · [Which-tank guide rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/G5rLjnvjB6gKVxgzgDqUJdVBzKbp) · [Price list rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DqD8piJQ8285TYm4Zbyc7s9DoHom) · [Kannur and Kasaragod rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/ERCVdz366NwdyyDqfseCryhKu8bx) · [Header link removal rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/FdRpB52dZELMygNvk68H1dHrBSi1) · [GEO-054 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/6GiGdtfSDcWH1QKLUW8JqA6MPCmN) · [GEO-055 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/C1XCc1c41whsp4YDTdA3WUzFEWa1) · [GEO-053 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DkjXPENCdi6xpLVSR8LdscUtTkNZ) · [GEO-049 Malayalam rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3MWL9Wp7ospm71RNPpu9RLcXkkFS) · [GEO-049 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5kvb7rvEzG5NyZjTcLwNkAUiwj3v) · [Kozhikode rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/HES9kED7KwDxxrs2Cx2Ko5W3Vsje) · [GEO-045 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/g5apoWAPhEP7sfMTSK4hgtcsPHmz) · [GEO-048 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8uuqTUr8CveBH4MHdnQayXZByRge) · [GEO-044 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DbrezeZJ9bKKRYASFe4ponPpbSSh) · [GEO-046 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/uKRSxsKdu4fTXiYtXgp9rE6XYPbd) · [GEO-037 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Ez4xdZFu1UdP6buDjJckvmiiyuvG) · [Enquiry form rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/AF6qVYQHNa7XXbR5xhnorqiTHtmm) · [Footer map rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8DXpDvCkydH2bApPUK4iSG5MsuXu) · [GEO-031/032 rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Gd6JZraM7bHggzZKtqoEYXJgVxwi) · [Homepage rollback deployment](https://doris-4g3miz5of-bmartbuildcollp-8606s-projects.vercel.app) · [Strip removal rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7Qv9v9b9TwqsGnrQm4JQTJ4W1vSM) · [Review redesign rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/6uYwUwi1ggYhnkNqXZq14qFzVTMB) · [Notice-only rollback deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/9mjSqhTZcroMcrbd7mNohMdtDi9A)
- **Previous known-good release for the temporary Cool Tank photo changes** [`7b7387d` on Vercel](https://vercel.com/bmartbuildcollp-8606s-projects/doris/J8UCsn7VXjgWh7KnPfhqnmH4PSaC). This release contains the verified Easy Clean update.
- **Previous known-good release for the Easy Clean changes** [`9eed6b5` on Vercel](https://vercel.com/bmartbuildcollp-8606s-projects/doris/ARqHWWZbJhCX8wwNzbKJrbaKe5uT). On that release, all 12 sitemap pages returned HTTP 200 with matching canonicals. Footer destinations and a sample product image passed.
- **Previous known-good release for the issue #7 code changes** [`2f5dc23` on Vercel](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8m1WL1aE6Q2ehHJ9fw6ZvCGbb1ZY). Confirm ownership of the live domain and the affected settings before any separately approved rollback.
- **Canonical origin** `https://www.dorisglobal.com`. The HTTPS apex and public Vercel alias return 308 directly to the corresponding `www` URL. The tested HTTP variants upgrade to HTTPS first. All 24 HTTPS host/path checks preserved paths and query strings. Anonymous Preview access redirected to Vercel sign-in and returned `X-Robots-Tag: noindex`.
- **Crawler files** [Sitemap](https://www.dorisglobal.com/sitemap.xml) · [Robots](https://www.dorisglobal.com/robots.txt) · [Google ownership verification](https://www.dorisglobal.com/googlebedf1db01bf13ebd.html). The sitemap now lists 41 URLs: GEO-044 added `/water-tanks/malappuram` and `/water-tanks/kozhikode`, GEO-048 the nine `/ml/products/<slug>` pages, GEO-049 `/guides/5000-litre-water-tank`, GEO-054 `/guides/septic-tank-installation-guide`, and GEO-051 `/water-tanks/kannur`, `/water-tanks/kasaragod`, `/guides/water-tank-price-list`, `/guides/which-water-tank-to-buy`, `/guides/plastic-vs-concrete-septic-tank` and `/guides/self-cleaning-water-tank`, GEO-060 `/guides/500-litre-water-tank` and `/guides/2000-litre-water-tank`, GEO-061 `/guides/plastic-vs-steel-water-tank`, GEO-067 `/septic-tanks`, GEO-068 `/guides/septic-tank-design`, and GEO-072 `/water-tanks/kerala`. The sitemap has not been resubmitted since GEO-051; indexing was requested for the Kannur, Kasaragod and price list URLs on December 18, 2026, and for the three newer guides on December 19, 2026 (see Pending and deferred). Earlier submissions: 14 December 2026, after GEO-046 (Search Console reported Success and 16 discovered pages), and 15 December 2026 (26 pages discovered, as Search Console showed on 17 December; who submitted it is not recorded). Resubmitted on 17 December 2026 with Management's approval ("Yes, request them"), and Search Console reported "Sitemap submitted successfully" (evidence label REPORTED, from the AI Digital Growth Manager). [Search Console sitemap report](https://search.google.com/u/1/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.dorisglobal.com%2F)
- **Analytics** Production uses `DORIS_GTM_ID=GTM-PNRXJQFT` with GA4 `G-Z42QVEPRXW` managed in GTM. The release recorded custom container version 4 and the destination settings that disable optional automatic event detection and user-provided data collection. Since GEO-037, the site also pushes `doris_contact_click` to the dataLayer with consent, and since GEO-046 the guide pages (ten since GEO-051, twelve since GEO-060, thirteen since GEO-061, fourteen since GEO-068) send `doris_page_view` and contact events (page type `guide`) under the same rules; since GEO-067, `/septic-tanks` sends them with page type `products`, as `/water-tanks/kerala` does since GEO-072, and container version 5 (published December 14, 2026) sends it to GA4. Since GEO-044 the district pages (Malappuram, and Kozhikode, Kannur and Kasaragod with the same values) send page type `district`, with the dealer methods `dealer_phone` and `dealer_directions` and the placements `district_dealer` and `district_cta`. Since GEO-048 the Malayalam product pages send page type `product` with the same product slug as the English page. Since GEO-045, visits referred by Justdial, IndiaMART or Apple Maps, or arriving through tagged listing links, carry the sources `justdial`, `indiamart` and `apple_maps` with medium `referral`. None of these releases changed GTM or GA4. Version 4 is the GTM rollback target. [Analytics release record](https://github.com/hasanulb/doris/pull/1)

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
| Project documentation | `AGENTS.md` and this tracker merged into `main` as `012cb0c`. Later release records were added in PRs #12 and #17. [PR #9](https://github.com/hasanulb/doris/pull/9) |
| GEO-004 + GEO-011 + GEO-025 · Easy Clean product page | Released to Production in `7b7387d`. Live verification passed for all five approved layer descriptions in outside-to-inside order and the visible **36 kg listed weight**. No antibacterial or antimicrobial claims were found in visible copy, metadata, image alt text, or structured data. [PR #10](https://github.com/hasanulb/doris/pull/10) · [Live Easy Clean page](https://www.dorisglobal.com/products/easy-clean-tank) |
| Cool Tank · Temporary reference photo | Released to Production in `0383c70`. Verified that the existing DORIS 4 Layer 1000 L photo loads and the caption “Reference photo of the DORIS 4 Layer 1000 L tank.” is visible on both the product page and its catalog card. The catalog card links to the Cool Tank page. [PR #11](https://github.com/hasanulb/doris/pull/11) · [Live Cool Tank page](https://www.dorisglobal.com/products/cool-tank) · [Live catalog](https://www.dorisglobal.com/products) |

## GEO-016 · Google Reviews

- **Infrastructure, implementation and non-live testing approved on 12 December 2026.** The release adds the homepage strip and review cards, compact product and contact indicators, and the Google Reviews footer link. [Merged PR #15](https://github.com/hasanulb/doris/pull/15)
- **Protected link-only Preview passed.** Anonymous access redirects to Vercel sign-in and returns `X-Robots-Tag: noindex`. The homepage, contact area, footer, and sampled Easy Clean and UG Series product pages show the intended Google Maps link with no rating, review count, review cards, fixtures, or unverified write-review link. Sampled canonicals, brochure links, the Easy Clean diagram, enquiry validation, and the published Privacy Notice passed. The temporary CLI-created bypass secret was revoked and Vercel Authentication stayed enabled. [Preview deployment](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8tMjzGijHpjzVtMPokgV8fz338TL)
- **Live fetching is Production-only.** `GOOGLE_REVIEWS_ENABLED=true` in Production and `false` in Preview and Development. The Place ID, official read and write links, and 900 monthly request limit are configured. Both public URLs lead to Doris Water Tanks in Manjeri. Management confirmed deletion of the previous exposed key. No Google Places API key is installed in Vercel.
- **Commercial hosting verified.** The existing Vercel team is on Pro. The dashboard showed an upcoming $20 base invoice and $0.03 in included credit usage on 12 December 2026. A $5 project spending budget sends alerts at 50%, 75%, and 100% with automatic pausing off. GEO-029 is cancelled because Management chose to retain Vercel.
- **Google federation verified.** Project `doris-website-reviews` (`411057803533`) has the dedicated `doris-vercel` pool, `vercel-production` provider, and a service account with no user-managed keys. The provider requires the DORIS Vercel team ID, project ID and Production environment. Impersonation is limited to the DORIS project subject. The account has Service Usage Consumer on the quota project. Live exchange and Places calls passed in the separately approved diagnostic and Production smoke tests.
- The server quota uses one atomic Redis operation before every Google attempt. Limits are 900 attempts per Google billing month and five in a rolling minute, shared across instances. An unavailable counter blocks upstream requests.
- The keyless branch passed lint with zero warnings, the local production build, seven mocked OAuth and local Redis tests, all 12 sitemap canonicals, and byte-for-byte checks of the sitemap, robots file and Google ownership file. The previous synthetic English and Malayalam browser fixtures verified the three, two and one card layouts and keyboard controls. The Google review UI requests data only after an explicit visitor action when enabled.
- **Hosted Redis verified.** The DORIS-owned `doris-website-reviews` database is on Upstash Free in Google Cloud Virginia (`us-east4`). Independent hosted CLI clients shared the test counter. The hosted Lua test admitted five of eight requests, reached a persisted 900, preserved the rolling limit across the month key change, enforced both expiry periods, and left zero test keys. Production-only connection settings were added after explicit approval. The token is a Vercel Secret. There was no redeploy or live Google request.
- **Billing preflight, 12 December 2026.** The Google profile is in India. The linked billing account has one project, the December SKU report showed ₹0 and no Places entries, and the Places API (New) 30-day traffic chart showed no data. Use global SKU pricing until Google confirms India eligibility. The ₹100 Google budget sends alerts and has no spend cap. The trial is scheduled to end 13 March 2027 unless credits run out first.
- **Diagnostic stopped on first error.** On 12 December 2026 a protected, unaliased deployment passed the Production OIDC claim and hosted Redis dry checks. The first POST returned HTTP 403 at request authorization before quota reservation or Google traffic. Local Chromium reproduced the diagnostic form's `Origin: null` under `Referrer-Policy: no-referrer` and verified the expected origin under `same-origin`. The deployment was removed. The public domain stayed on `e642fd1` and review fetching remains off.
- **Approved diagnostic retry passed on 12 December 2026.** Both permitted Places requests succeeded with Production OIDC, Google STS and service account impersonation. The summary returned 5.0 from 73 ratings. The full response returned five reviews and passed the original-language and attribution checks. The Redis count advanced from 0 to 2 and was retained. The temporary deployment returned 404 after removal, Production stayed on `e642fd1`, and fetching remains disabled in every environment.
- **Release verified.** Nine tests passed, along with clean pnpm and npm checks and the protected Preview at `aa7d82e`. PR #15 was merged into `main` as `fcfa428`. The Privacy Notice and Terms were verified live with fetching off first. The active homepage displayed five reviews with five Google Maps source links. The Easy Clean page displayed the business rating only. Unverified requests returned 403. The Redis count and checkpoint matched at four after the two live smoke tests. All 12 canonicals, three static SEO files, enquiry markup and both HTTPS redirects passed. [PR #15](https://github.com/hasanulb/doris/pull/15) · [Public Terms](https://www.dorisglobal.com/privacy#google-reviews-terms) · [Release and rollback runbook](docs/GEO-016-release.md)

- **Homepage review redesign verified on December 13, 2026.** PR #16 changed only `components/google-reviews.tsx` and was released as `5c039b5`. After loading genuine reviews, the homepage showed five cards in total, with three visible at 1280 px and one at 390 px. Both widths showed a Google rating of 5.0 from 73 reviews during the check. The Next and Previous controls moved the carousel and returned it to the starting position at both widths. The read and write links pointed to the expected Google destinations. The automated response monitor timed out, and all four checks passed in the live browser with no GTM script present. Production stayed on the new deployment. [PR #16](https://github.com/hasanulb/doris/pull/16) · [Live homepage](https://www.dorisglobal.com/) · [Redesign rollback deployment](https://doris-igpfne7wl-bmartbuildcollp-8606s-projects.vercel.app)

- **Duplicate homepage rating strip removal verified on December 13, 2026.** PR #18 changed only `app/home-page-client.tsx` and was released as `0c162ff`. On desktop (1280 px) and mobile (390 px), Features followed the hero directly. The main review panel showed zero cards before selecting **Show Google reviews** and loaded five genuine reviews with a rating of 5.0 from 73 reviews after the click. The first desktop click left the button idle, and the retry loaded the reviews. Mobile passed on the first click. [PR #18](https://github.com/hasanulb/doris/pull/18) · [Live homepage](https://www.dorisglobal.com/) · [Previous deployment at `5c039b5`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7Qv9v9b9TwqsGnrQm4JQTJ4W1vSM)

## GEO-030 · Website 2.0 homepage

- **Homepage release verified on December 13, 2026.** PR #19 merged into `main` at `af99a95`. Vercel marked the deployment Ready and assigned the public domain to it. At 1440 px desktop and 390 px mobile, the blended factory hero loaded, and Hoppy loaded and fit in all three feature cards, the Easy Clean tip, Reviews, Gallery, and About Us. Both viewports started with zero review cards. Activating **Show Google reviews** loaded five genuine reviews and a 5.0 rating, with three cards visible on desktop and one on mobile. Next and Previous and both Google review links passed at both widths. The public comparison passed for all 12 sitemap pages and three static SEO files. No rollback was needed. [PR #19](https://github.com/hasanulb/doris/pull/19) · [Live homepage](https://www.dorisglobal.com/) · [Previous deployment at `0c162ff`](https://doris-4g3miz5of-bmartbuildcollp-8606s-projects.vercel.app)

## GEO-031 and GEO-032 · Premium products and homepage

- **Production release verified on December 13, 2026.** With Management approval, PR #20 merged into `main` at [`f045494`](https://github.com/hasanulb/doris/commit/f04549476cb12b8e4cc38cd1361dc6d94d36a810). PR #21 was then retargeted to `main` and merged at [`b04bffe`](https://github.com/hasanulb/doris/commit/b04bffe589d97bb7d2c03dc56c69d7f57f716005). Both PRs were mergeable with passing checks before merge. Vercel built both commits, and the public domain stayed on the `b04bffe` deployment after the earlier build finished. Public checks on the live site:
  - **Sitemap:** all 12 sitemap URLs returned 200 with matching canonicals, and the JSON-LD parsed on every page.
  - **Crawler files:** the live sitemap, robots file and Google ownership file matched `main`.
  - **Homepage:** the nine gallery images loaded with no WhatsApp posters left. About Us and the Organization JSON-LD showed Bmart Buildco LLP and 2021.
  - **Product pages:** the Easy Clean warranty section and card loaded, Cool Tank showed the new photo, and UGS 5 no longer appeared.
  - **Site:** the four site icons returned 200. None of the removed claims appeared on any sitemap page.
  - **Reviews:** with analytics declined, no GTM script loaded. **Show Google reviews** loaded genuine reviews with a 5.0 rating from 73 reviews and three cards visible at 1440 px.

  No rollback was needed. [PR #20](https://github.com/hasanulb/doris/pull/20) · [PR #21](https://github.com/hasanulb/doris/pull/21) · [Live products](https://www.dorisglobal.com/products) · [Previous deployment at `af99a95`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Gd6JZraM7bHggzZKtqoEYXJgVxwi)
- **GEO-031 products redesign.** [PR #20](https://github.com/hasanulb/doris/pull/20) came from `codex/geo-031-premium-products` at `9cc2d29`. It redesigns `/products` and all nine product pages with Hoppy, a comparison table, a tank chooser, key facts, FAQs and related products. It adds the Management-supplied Cool Tank and Easy Clean photos. A raw material section gives OPaLene LLDPE T3804 typical properties and the supplier's stated compliance with IS 10146:1982, IS 10141:1982 and US FDA 21 CFR 177.1520. The PR also adds unique titles and descriptions for every product page, where 8 of 9 previously shared the site default, plus Product, Organization, BreadcrumbList, FAQPage and ItemList JSON-LD. The npm lint and build passed. pnpm is not installed on the workstation, so the pnpm checks were not run. On the production build, all 12 sitemap URLs returned 200 with canonicals matching the live site, and the sitemap, robots file and Google ownership file were byte-for-byte unchanged. Browser checks passed at 1440 px and 375 px. [Protected Preview](https://doris-git-codex-geo-031-p-bbd397-bmartbuildcollp-8606s-projects.vercel.app)
- **GEO-032 homepage redesign.** [PR #21](https://github.com/hasanulb/doris/pull/21) was stacked on PR #20, from `codex/geo-032-premium-homepage` at `99a6d2f`. Changes:
  - **Hero and Why DORIS:** the hero gains a facts row, and Why DORIS becomes four linked engineering points.
  - **Tank range:** six products shown with the new cards.
  - **About Us:** verified facts replace the previous claims: established 2021, Bmart Buildco LLP, the Manjeri factory, product range, material and contact.
  - **Gallery:** nine supplied product campaign images replace all ten earlier WhatsApp posters.
  - **Easy Clean warranty:** the 10-year limited warranty terms from the supplied warranty card, the included support stand and the "DORIS Self Clean" alternate name.
  - **Site-wide:** homepage Organization and WebSite JSON-LD with legal name and founding date, a factual site-wide default description, and site icons cropped from the logo mark. The icons fix five icon URLs that returned 404 in Production.

  The same lint, build, sitemap, canonical and static-file checks passed. [Protected Preview](https://doris-git-codex-geo-032-p-4aa1bb-bmartbuildcollp-8606s-projects.vercel.app)
- **Both Previews are protected.** Anonymous access redirected to Vercel sign-in with `X-Robots-Tag: noindex`. Google Reviews stays link-only in Preview because fetching requires `VERCEL_ENV === 'production'`.
- **Copy changes approved by DORIS Management on December 13, 2026.** The PRs remove or reword claims the available evidence does not support: anti-microbial and anti-bacterial claims, "cancer free", "supports a strong immune system", "eliminate harmful bacteria and viruses", "FDA approved", and "leading global brand". "FDA approved" becomes the resin supplier's stated compliance.
- **Product facts confirmed by DORIS Management on December 13, 2026.** OPaLene LLDPE T3804 is used for every product, septic tanks included. Only UGS 1 to UGS 4 are available, so `9cc2d29` removed the UGS 5 dimension row from PR #20, and the fix was merged into PR #21 as `99a6d2f`. The website factory address matches the Google Business Profile.
## GEO-033 · Footer map location

- **Footer map release verified on December 13, 2026.** The footer map searched Google for "DORIS Global" and showed a zoomed-out world map with no pin. DORIS Management supplied the correct Google Maps link. It resolves to the Doris Water Tanks listing (CID `960316640422842478`, place ID `ChIJEXujjFc3pjsRbtBMgOW6Uw0`), the same listing used for Google Reviews. [PR #23](https://github.com/hasanulb/doris/pull/23) changed only `components/site-footer.tsx` and `lib/product-structured-data.ts`:
  - **Footer:** the map embeds the listing by its CID and shows the named pin in Manjeri.
  - **Structured data:** the homepage Organization gained a `location` Place with the listing's coordinates (11.1144567, 76.1187673).

  The npm lint and build passed, and the protected Preview built with `X-Robots-Tag: noindex`. With approval, PR #23 merged into `main` at `2e128e6`, and Vercel assigned the public domain to the new deployment. On the live site, all 12 sitemap URLs returned 200 with matching canonicals and the new footer map. The sitemap, robots file and Google ownership file matched `main`. The footer showed the Doris Water Tanks pin in the browser. No rollback was needed. [Live homepage](https://www.dorisglobal.com/) · [Previous deployment at `b04bffe`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8DXpDvCkydH2bApPUK4iSG5MsuXu)
## GEO-034 · WhatsApp enquiry form

- **WhatsApp enquiry release verified on December 13, 2026.** DORIS Management asked for homepage enquiries to go to the official WhatsApp number with the visitor's name, place and phone number. [PR #24](https://github.com/hasanulb/doris/pull/24) changed only `app/home-page-client.tsx`:
  - **Send:** the form previously opened the visitor's email app. **Send on WhatsApp** now opens `wa.me/919562845000` with a filled-in message giving the name, place, phone and optional requirement.
  - **Fields:** Place is new and required. Requirement is now optional, and the phone number needs at least 10 digits.
  - **Confirmation:** the form tells the visitor to tap send in WhatsApp, because WhatsApp does not let a website send a message on its own.
  - **Privacy:** the details go only into the WhatsApp message, never into analytics or the page URL. The "Or email info@dorisglobal.com" link is unchanged.

  The npm lint and build passed. With approval, PR #24 merged into `main` at `9153952`, and Vercel assigned the public domain to the new deployment. On the live site, all 12 sitemap URLs returned 200 with matching canonicals, and the sitemap, robots file and Google ownership file matched `main`. A browser test used test values with `window.open` stubbed, so nothing was sent to DORIS:
  - A short phone number showed the error locally and opened nothing.
  - Valid details produced the expected message to `wa.me/919562845000`.
  - The page URL and dataLayer stayed clean, and no GTM script loaded before consent.

  No rollback was needed. [Live enquiry form](https://www.dorisglobal.com/#contact) · [Previous deployment at `c0052a3`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/AF6qVYQHNa7XXbR5xhnorqiTHtmm)

## GEO-037 · Contact events, enquiry district and GBP campaign

- **Contact tracking release verified on December 13, 2026.** The AI Digital Growth Manager specified GEO-037 to measure the first stage of the lead funnel without personal data, and the change was built and reviewed in [PR #26](https://github.com/hasanulb/doris/pull/26):
  - **Contact events:** 19 contact links carry `data-doris-contact` and `data-doris-placement`. With analytics consent granted and GTM loaded, a click pushes one `doris_contact_click` event with fixed allow-listed values: method, placement, page type, product and enquiry district. Any value not on its list drops the whole event. `/privacy` sends no contact events, because it has no `doris_page_view`.
  - **Enquiry form:** a required District drop-down (Malappuram, Kozhikode, Kannur, Kasaragod, other Kerala district, outside Kerala) is added, and Place is renamed Town or area. The WhatsApp message carries both. Only the district value can reach analytics.
  - **Campaign:** `utm_campaign=gbp` is accepted for the Google Business Profile website link.
  - **Privacy notice:** the analytics paragraphs now mention contact options and the enquiry district. DORIS Management approved the wording on December 13, 2026.
  - **Documentation and tests:** [`docs/GEO-037-gtm-ga4.md`](docs/GEO-037-gtm-ga4.md) describes the GTM and GA4 setup, applied on December 14, 2026 (see below). `tests/contact-tracking.test.mjs` adds 7 `node:test` tests.

  Before merge, a local production build ran with the GTM script and Google requests intercepted and `window.open` stubbed:
  - With no consent, declined or withdrawn consent, there were no contact events. Withdrawal still reloaded the page and cleared `_ga`.
  - With consent, each tagged link pushed exactly one event with the expected values.
  - The serialised dataLayer contained no test name, phone, town, message, `wa.me`, `tel:`, `mailto:` or `?`.
  - The `gbp` landing recorded `gbp`, and an unlisted campaign still gave `(not set)`.

  The npm lint, build and tests passed, and the protected Preview redirected to sign-in with `noindex`. A review fix (`f441ba1`) removed contact events on `/privacy`. With approval, PR #26 merged into `main` at `f66b3e3`, and Vercel assigned the public domain to the new deployment. On the live site:
  - All 12 sitemap URLs returned 200 with matching canonicals, and the sitemap, robots file and Google ownership file matched `main`.
  - The District field, Town or area label and approved privacy wording were live.
  - With analytics declined and `window.open` stubbed, 13 link clicks and a form submit pushed nothing, and no GTM loaded. A missing district showed the new error, and a valid submit built the WhatsApp message with Town and District lines.
  - Consent-granted behaviour was not exercised on Production, to avoid sending test data to analytics.

  No rollback was needed. [Live enquiry form](https://www.dorisglobal.com/#contact) · [Previous deployment at `0127f1f`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Ez4xdZFu1UdP6buDjJckvmiiyuvG)

- **GTM and GA4 setup applied on December 14, 2026.** DORIS Management approved the GTM publish and GA4 setup:
  - **GTM:** container `GTM-PNRXJQFT` version 5, "GEO-037 contact click events", was published by the DORIS account. A read-only review confirmed that it matches [`docs/GEO-037-gtm-ga4.md`](docs/GEO-037-gtm-ga4.md). The tag "GA4 - DORIS Contact Click" sends `doris_contact_click` to `G-Z42QVEPRXW` with the page view tag's `page_location`, `page_title` and `page_referrer` values and the five `doris_*` parameters. It uses the setup tag "GA4 - DORIS SPA Update", requires `analytics_storage` consent, and fires on the Custom Event trigger "DORIS - Contact Click". Five Data Layer Variables (version 2) were added. The public `gtm.js` for the container includes the event. The rollback target is version 4.
  - **GA4:** the five event-scoped custom dimensions were created in property "DORIS Website Analytics": Contact method, Contact placement, Page type, Product and Enquiry district, mapped to the matching `doris_*` parameters.
  - **GTM Preview check before publishing:** the unpublished workspace "GEO-037 contact events" was loaded in Tag Assistant against a local production build of `f441ba1` with `DORIS_GTM_ID=GTM-PNRXJQFT`, and GA4 requests were blocked in the test tab.
    - No events were sent before consent.
    - On the homepage, 11 of 11 tagged links each pushed one dataLayer event and produced one GA4 payload with the correct five parameters, `dl` https://www.dorisglobal.com/ with no query string, and `gcs` G101.
    - An empty enquiry form sent nothing. A valid submit sent one event: `whatsapp_form` / `contact_form` / `home` / `(none)` / `kozhikode`. The test name, phone and town did not appear in the dataLayer or any hit.
    - On `/products/easy-clean-tank`, 10 events carried `page_type=product` and `product=easy-clean-tank`. The GA4 payloads were not captured on that page.
    - Not covered: the two write-review links, which appear only with the Production reviews configuration, and `/privacy` in the browser, which the unit tests cover.
  - **Incident during the Preview check:** Tag Assistant's Connect opened its own `localhost:3101` window, which shared the stored consent with the test tab, so 2 debug `page_view` hits reached GA4 `G-Z42QVEPRXW` on December 13–14, 2026. They covered the homepage only, with the sanitised URL https://www.dorisglobal.com/ and no personal data. No `doris_contact_click` hit was sent. Consent was set to declined and the test server stopped. Future GTM Preview checks should block GA4 in every window that Tag Assistant opens.
  - **Key event:** DORIS Management approved on December 14, 2026 marking `doris_contact_click` as a key event when it first arrives. A recheck on December 14 found only `first_visit`, `page_view`, `session_start` and `user_engagement` under Recent events. No test hits were sent from the live site. A local scheduled task, "geo-037-ga4-key-event", runs daily at 10:07 in the Claude desktop app while the app is open. It marks the event once it appears, verifies it under Key events, then disables itself, and it reports if nothing arrives by January 14, 2027.

## GEO-046 · Guide pages

- **Released on December 14, 2026.** The AI Digital Growth Manager specified GEO-046, and DORIS Management approved the article text, the guide links, the septic capacities and analytics on the guides. The work was built and reviewed in [PR #30](https://github.com/hasanulb/doris/pull/30):
  - **Guides:** four statically generated pages, each with the approved text, the approved meta title and description, a canonical tag, "Last reviewed 14 December 2026", and JSON-LD (Article, Organization, BreadcrumbList, and an FAQPage built from the visible FAQ). Any other `/guides/<x>` returns 404.
    - [How to clean a water tank](https://www.dorisglobal.com/guides/how-to-clean-water-tank)
    - [1,000 L tank size guide](https://www.dorisglobal.com/guides/1000-litre-water-tank-size-guide)
    - [Septic tank size guide](https://www.dorisglobal.com/guides/septic-tank-size-guide)
    - [What is LLDPE?](https://www.dorisglobal.com/guides/what-is-lldpe-water-tank)
  - **Septic guide:** the model table has a "Liquid capacity (L)" column with the factory figures Management supplied (UGS 1–4: 1,200, 1,500, 1,750 and 2,000 L). D2 and D1 show "Ask DORIS", because their figures are total volumes. The D3 is left out of the guide but stays on sale and on its product page.
  - **Links:** four footer Quick Links; a Guides section on the 9 product detail pages (water tanks link to the cleaning and 1,000 L guides, septic tanks to the septic guide); and a "What is LLDPE?" link in the material section on product detail pages. There are no guide links on `/products` or in the header, because those were not approved.
  - **Wording:** the Black and Blue 2 Layer pages no longer say "food-grade inner layer". Their merit now reads "Food-contact grade resin. See the material details below."
  - **Sitemap:** grows from 12 to 16 URLs. `robots.txt` is unchanged.
  - **Analytics:** the guides are in the consent-gated page list with their fixed meta titles. Contact clicks there carry `doris_page_type` `guide` and `doris_product` `(none)`, and the closing call link uses the new placement `guide_cta`. Unknown guide paths push nothing. No GTM, GA4 or privacy-notice change was needed. [`docs/GEO-037-gtm-ga4.md`](docs/GEO-037-gtm-ga4.md) lists the new values, and `tests/contact-tracking.test.mjs` adds a guide test.

  Before merge:
  - npm lint and build passed, the analytics unit tests passed 8/8, and a smoke test confirmed every line of the approved text on its page.
  - **Consent flows:** a local production build with `DORIS_GTM_ID` ran in an isolated browser with GTM and Google requests stubbed. With consent missing, declined or withdrawn, nothing was pushed and GTM did not load. With consent, each guide pushed one `doris_page_view` with its clean URL (no query) and fixed title. All 7 contact links on a guide pushed the right placement with page type `guide`. Guide-to-product navigation carried the guide URL as the referrer. Tag Assistant was not used.
  - **Preview:** the final protected Preview, [`dpl_G7daJR9tk7f5qUDzNdaQbEfxbpnH`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/G7daJR9tk7f5qUDzNdaQbEfxbpnH) from `5a9b87e`, was checked in a signed-in browser without accepting analytics. Every check passed: the sitemap, canonicals, the guides, the septic table, the 404, the wording, the links, `robots.txt` and the Google verification file.

  With approval, PR #30 merged into `main` at `b871797`, and Vercel assigned the public domain to the new Production deployment. On the live site, analytics was never granted:
  - All 16 sitemap URLs returned 200 with matching canonicals. The sitemap and robots file matched `main`, and the Google ownership file returned 200.
  - Each guide had one H1, the approved text, JSON-LD that parses, and "Last reviewed 14 December 2026". The septic table had 6 rows and no D3, and an unknown guide returned 404.
  - The Black and Blue wording, the product-page and footer guide links, and the absence of links on `/products` and in the header were confirmed.
  - With no consent choice, a guide loaded no GTM and made no analytics requests, and the consent banner showed.
  - With analytics declined and `window.open` stubbed, the enquiry form built the WhatsApp message to the DORIS number. The privacy link returned 200.
  - Consent-granted behaviour was not exercised on Production, to avoid sending test data to analytics.

  No rollback was needed. [Previous deployment at `876159f`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/uKRSxsKdu4fTXiYtXgp9rE6XYPbd)

## GEO-072 · Water tanks in Kerala page

- **Released on December 29, 2026, [PR #77](https://github.com/hasanulb/doris/pull/77), with a phone layout fix in [PR #78](https://github.com/hasanulb/doris/pull/78).** Ticket `growth/GEO-072/GEO-072_codex_ticket.md`: a state page for "water tank kerala" searches, and Kerala wording on three existing pages.
- **Approvals:**
  - The wording, the prices on the new page and the new septic page title were approved by Management through the Growth Manager: "Approve as written" (REPORTED).
  - Both Production releases were approved in the Codex chat: "Yes, release #77" and "Yes, release #78". The second was given for release once the Growth Manager passed the fix; they passed `dc17aff`, the commit that was merged.
- **Changes in PR #77:**
  - **New `/water-tanks/kerala`** (`app/water-tanks/kerala/page.tsx`, text in `lib/kerala-hub.ts`): a price table, size guides, a "Where to buy" table for the four districts, septic tanks, 5 FAQs and a Malayalam summary. Prices, sizes and shop counts are read from `lib/`. Its JSON-LD is Organization, BreadcrumbList and FAQPage, with no Offer. Kerala is not in the district list or the enquiry form.
  - **Price list guide:** new meta title and description, and "Kerala" in the H1. Links to the guide keep their old label.
  - **`/septic-tanks`:** new meta title, description and prices heading; the H1 is unchanged.
  - **Home page:** new meta description; the title is unchanged.
  - **Links:** the home page, the products page, the four district pages and the footer link to the new page.
  - **Sitemap:** 40 URLs became 41.
  - **Analytics:** the new page sends events with page type `products`. GTM and GA4 are unchanged.
- **Changes in PR #78 (layout only):** below 640 px, both tables on the Kerala page use fixed column shares, wrapping headers and 10 px side padding, so all columns fit the screen. A non-breaking space keeps each number with its unit ("5,000 L", "2.5 ft"). Desktop and wording are unchanged.
- **Tests:** new `tests/kerala-hub.test.mjs`, and updates to the contact tracking, customer words, districts, guide links, price list and septic tanks suites. Lint and the build were clean and 157 tests passed for both PRs, with no GTM ID in the built HTML. `google-reviews` needs its own build and was skipped as before.
- **Protected Previews:**
  - PR #77, [`dpl_7BSn9e7eZ16CX5eAe9KwcSjuBKHk`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7BSn9e7eZ16CX5eAe9KwcSjuBKHk): 41 URLs checked, the new page's links returned 200, and only the ticketed text differed from the live site.
  - PR #78, [`dpl_3S4qPaV8PbGNisLrDEwtR1cnCfUD`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3S4qPaV8PbGNisLrDEwtR1cnCfUD): both tables fit their frame at 320, 360 and 375 px and on desktop, with no cell overflow.
- **Releases (+03:00):**
  - PR #77 merged at `39527d6` ([`dpl_5wG9Js5ajjB9mEpPtZDnUNTzKafn`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5wG9Js5ajjB9mEpPtZDnUNTzKafn)), December 29, 2026 at 00:17. Rollback target: `513a315` ([`dpl_CVjabQoHWVN7AT8fvydKrSxDS5Ne`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CVjabQoHWVN7AT8fvydKrSxDS5Ne)).
  - PR #78 merged at `6e871c0` ([`dpl_5GKbDTyHVCqLKBGTWvNFLDM2jMrA`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5GKbDTyHVCqLKBGTWvNFLDM2jMrA)), December 29, 2026 at 00:36. Rollback target: `39527d6` ([`dpl_5wG9Js5ajjB9mEpPtZDnUNTzKafn`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5wG9Js5ajjB9mEpPtZDnUNTzKafn)).
- **Live check, after each release:** the sitemap listed 41 URLs, each 200 with a self canonical, one h1 and the GTM ID. The new page's JSON-LD had no Offer, and an unknown district address returned 404. `robots.txt`, the Google ownership file and `/privacy` returned 200. After PR #78, both tables fit at 375 px on the live page, with no analytics request before consent. The Growth Manager's own live checks agreed (REPORTED).
- **Open:**
  - **Malayalam summary:** a native reader has not confirmed it. It has been public since December 29, 2026; any correction is a text change.
  - **Indexing:** two of four requests are made (see Pending and deferred).

## GEO-068 and GEO-069 · Septic tank design guide and 4 inch pipe

- **Released on December 22, 2026, [PR #75](https://github.com/hasanulb/doris/pull/75).** Tickets `growth/GEO-068/GEO-068_codex_ticket.md` (a new guide on chambers, layout, vent pipe and soak pit) and `growth/GEO-069/GEO-069_codex_ticket.md` (the installation guide named 3 inch pipe; 4 inch is the size to use).
- **Approvals:**
  - Both tickets, the table caption "Distances for the septic tank and the soak pit", the narrowed word tests and the footer and product-page links were approved by Management through the Growth Manager (REPORTED).
  - The Production release was approved in the Codex chat: "Yes, release #75".
- **Changes:**
  - **New `/guides/septic-tank-design`** (in `lib/guides.ts`): the approved text with 10 sections, a distance table, 6 FAQs, a Malayalam summary and 4 sources (IS 2470 Parts 1 and 2, KMBR and the product pages). Its JSON-LD is Article, BreadcrumbList, FAQPage and Organization, with no Offer. It is in the septic guide list on `/septic-tanks`, so it gets the hub link there.
  - **Installation guide (GEO-069):** "4 inch (100 mm)" in the materials list and Step 5, "4 ഇഞ്ച്" in the Malayalam summary, and "4 in inlet" in the Fig. 5 drawing. A "Check first" item links to the design guide. Reviewed date 22 December 2026.
  - **Size guide:** one paragraph in "Where the tank can go: Kerala rules" links to the design guide.
  - **Links:** a "Septic tank design" footer link after the septic size guide, and the design guide in the guide list on both septic product pages. The Malayalam product pages have no guide list and get the footer link only.
  - **Sitemap:** 39 URLs became 40.
  - **Analytics:** the guide sends `doris_page_view` and contact events with page type `guide`, like the other guides. GTM and GA4 are unchanged.
- **Tests:**
  - New `tests/septic-install-pipe.test.mjs` (3 tests) and `tests/septic-design-guide.test.mjs` (7 tests).
  - `tests/septic-tanks.test.mjs` expects four septic guides and 40 sitemap URLs, and no longer leaves an unused variable (a lint warning from GEO-067).
  - `tests/customer-words.test.mjs` allows "readymade" and "sewage" on the design guide only; "sewage tank" still appears once.
  - `tests/guide-links.test.mjs` covers the new footer and product-page links.
  - Lint, `tsc` and the build were clean, with no GTM ID in the built HTML. All suites passed except `google-reviews`, which needs its own build and was skipped as before.
- **Checks:**
  - **Protected Preview** [`dpl_7VQ8GHaP2o7yMi8iHRKQa7mmjFxE`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7VQ8GHaP2o7yMi8iHRKQa7mmjFxE): 40 URLs returned 200 with self canonicals and one h1; the design guide matched the ticket; its seven links returned 200; the installation guide had no 3 inch text. The table scrolled inside its frame at phone width. Later Previews checked the punctuation ([`dpl_6gmarjARGttW4YoneR3N74e9zptC`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/6gmarjARGttW4YoneR3N74e9zptC), [`dpl_4hunTuhDdN2T6x2prs7TmTWw7ZmH`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/4hunTuhDdN2T6x2prs7TmTWw7ZmH)) and the links ([`dpl_j8iceMoipJ8VjLfUJKv3cM6bugZ1`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/j8iceMoipJ8VjLfUJKv3cM6bugZ1)).
  - **Growth Manager:** reported PASS on each Preview before the release approval (REPORTED).
- **Release:** merged at `2629aad` ([`dpl_HQh9DieEGKJBbZJ2RHhepNFs2dJr`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/HQh9DieEGKJBbZJ2RHhepNFs2dJr)) on December 22, 2026 at 11:55 +03:00.
- **Live check:**
  - The sitemap returned 200 with 40 URLs, each 200 with a self canonical, one h1 and the GTM ID.
  - The design guide showed the approved title, the 4 inch line, the hub link and the Malayalam summary; its JSON-LD had no Offer.
  - The installation guide had no 3 inch or 75 mm text, "4 inch (100 mm)" five times, and the drawing read "4 in inlet".
  - The design guide was linked twice from the size guide, `/septic-tanks` and both septic product pages, and once (footer) from the home page and the Malayalam product pages.
  - `robots.txt` and the Google ownership file returned 200.
  - Rollback target: [`dpl_Bujm8fhTzfMvFqQZTgeVuQMW5Kvo`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Bujm8fhTzfMvFqQZTgeVuQMW5Kvo) (`560652d`).
- **Open:** indexing requests for the new guide and the changed installation guide (see Pending and deferred).

## GEO-067 · Septic tanks page, septic titles and district septic sections

- **Released on December 21, 2026, [PR #73](https://github.com/hasanulb/doris/pull/73).** Ticket `growth/GEO-067/GEO-067_codex_ticket.md`; background `growth/GEO-066/GEO-066_septic_visibility_gap_study.md`. From 21 Nov to 18 Dec 2026 DORIS had no Search Console impressions for "septic" with a district, "dealer", "manufacturer" or "near me", and the two septic product pages had 23 impressions (REPORTED, GEO-066).
- **Approvals (21 Dec 2026, Growth Manager chat, REPORTED):**
  - "proceed with the ticket for developer to improve septic tank visibility";
  - on Kannur and Kasaragod: "it will be by dealers or a free delivery within a week from company too";
  - free delivery in Malappuram and Kozhikode covering septic tanks: "yes";
  - septic prices on the new page: "yes";
  - the Malayalam summary: "Approved as written".

  The Production release was approved in the Codex chat: "Yes, release #73".
- **Changes:**
  - **New `/septic-tanks`** (`app/septic-tanks`, text in `lib/septic-tanks.ts`) covers:
    - the intro;
    - D Series or UG Series;
    - a price table of the seven models;
    - the four price lines;
    - where to buy in each district;
    - the three septic guides;
    - six FAQs;
    - a Malayalam summary.

    Every ₹ figure, the "From" prices and the flush lists come from `septicPrices`. The Malappuram and Kozhikode free-delivery sentences are read from the district data. The page has a self canonical and no hreflang. Its JSON-LD is Organization, BreadcrumbList, ItemList (the two product pages) and FAQPage, with no Offer.
  - **Septic product pages:** new titles ("Plastic Septic Tank, D Series: 15 to 45 Flushes | DORIS" and "Underground Plastic Septic Tank, 3-Chamber UG Series | DORIS") and descriptions, plus the link "All DORIS septic tanks and prices" under the Price block. Names, H1s, Offers and the Malayalam pages are unchanged.
  - **District pages:**
    - "Septic tanks in {district}", a sentence and a "Septic tank sizes and prices" link;
    - one septic question added last to each district's FAQs.

    In Kannur and Kasaragod, direct free delivery within a week is stated for septic tanks only, in that answer.
  - **Links:** `/products` and the three septic guides (a one-line link above Sources, with no guide text change) link to `/septic-tanks`. There is no footer or navigation link, because they list products, not product groups.
  - **Sitemap:** 38 URLs became 39.
  - **Analytics:** `/septic-tanks` is in the page-view list, and its contact clicks report page type `products` (placement `products_cta`). GTM and GA4 are unchanged.
- **Tests:**
  - New `tests/septic-tanks.test.mjs`, 12 tests.
  - `tests/districts.test.mjs` and `tests/price-list.test.mjs` allow the approved septic delivery answer exactly once in Kannur and Kasaragod, and still ban any other delivery wording there.
  - `tests/steel-guide.test.mjs` no longer pins the sitemap at 38.
  - `tests/contact-tracking.test.mjs` covers `/septic-tanks`.
  - Lint, `tsc` and the build were clean, with no GTM ID in the built HTML. All 14 suites passed.
- **Checks:**
  - **Locally,** against Production, only the intended pages differed, and JSON-LD on existing pages was unchanged.
  - **Protected Preview** [`dpl_3963Q15SrwnX6zmKMcshTjRbhSbR`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3963Q15SrwnX6zmKMcshTjRbhSbR) (`117fad4`):
    - 39 URLs returned 200 with self canonicals, one h1 and no GTM;
    - the `/septic-tanks` prices matched the price list page;
    - the visible FAQs matched the FAQPage data;
    - the district and product changes were present.
  - **Growth Manager:** checked the Preview and reported PASS before the release approval (REPORTED), agreeing to the three build decisions and the test changes.
- **Release:** merged at `923717b` ([`dpl_32NUmT3Luci8gDovFgGwv8dwZAUV`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/32NUmT3Luci8gDovFgGwv8dwZAUV)) on December 21, 2026 at 13:05 +03:00.
- **Live check:**
  - The sitemap returned 200 with 39 URLs, each 200 with a self canonical, one h1, the GTM ID and JSON-LD that parses.
  - `/septic-tanks`, both septic product pages (one Offer each) and the four district pages (no ₹) showed the changes.
  - `robots.txt` and the Google ownership file returned 200.
  - Rollback target: [`dpl_HncnQeCXrT1Z9jQCmNiKFg7ASwYz`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/HncnQeCXrT1Z9jQCmNiKFg7ASwYz) (`8cc2726`).
- **Open:** see Pending and deferred.
  - Indexing requests and the Search Console baseline.
  - Separate septic pages per district, to be decided after four weeks of Search Console data.
  - Septic warranty wording, until written terms exist.

## GEO-065 · "In stock" on the product page Offer

- **Released on December 21, 2026, [PR #71](https://github.com/hasanulb/doris/pull/71).** Ticket `growth/GEO-065/GEO-065_codex_ticket.md`. On 21 Dec 2026 Search Console emailed "Merchant listings structured data issues", listing three non-critical fields missing from the GEO-058 `Offer`: `availability`, `shippingDetails` and `hasMerchantReturnPolicy` (REPORTED, Management's screenshot). This adds `availability` only.
- **Approvals:**
  - On 21 Dec 2026, in the Growth Manager chat (REPORTED), Management was asked "Do you confirm all nine items are kept in stock, and approve sending the ticket to the developer for a branch and Preview build?" and answered "Confirm and send".
  - The Production release was approved in the Codex chat: "Yes, release #71".
- **Change:**
  - In `lib/product-structured-data.ts`, the Product `offers` object gains `availability: 'https://schema.org/InStock'`. The Offer still describes the lowest-priced entry (`lowestProductPrice`), which is never the made-to-order 5,000 L size.
  - No visible text, Malayalam page, price, sitemap, canonical, GTM or GA4 changed.
  - `shippingDetails` and `hasMerchantReturnPolicy` stay out: there is no published return policy, and the delivery terms do not fit Google's rate format.
- **Tests:**
  - `tests/product-prices.test.mjs`:
    - `availability` is no longer banned, while shipping, returns, `priceValidUntil`, `AggregateOffer` and the rest still are.
    - The expected Offer includes it.
    - Two new checks fail if an Offer ever names a 5,000 L tank: one on the data, one on each built page.
  - `tests/cool-tank-sizes.test.mjs` expects the property.
  - Lint 0 and build passed, with no GTM ID in the built HTML. product-prices passed 7 and cool-tank-sizes 6, both with the build, and the other suites passed.
- **Checks:**
  - **Locally and on the protected Preview** [`dpl_6WupDnn58RFhZxxCTvSrcDoCX8mq`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/6WupDnn58RFhZxxCTvSrcDoCX8mq) (`375ca7c`), checked as text in the user's signed-in Chrome:
    - all 38 URLs returned 200 with self canonicals;
    - each of the nine product pages had one Offer with six keys, `availability` InStock and unchanged names and prices;
    - the Malayalam product pages had no ₹ and no Offer.
  - **Against Production**, title, description, canonical, `hreflang` and the JSON-LD (apart from `availability`) were identical on all 38 pages. Visible text differed only by the Google reviews widget on the home page and the nine product pages: it appears in Production only, where the Places key is set.
  - **Growth Manager:** its Preview check had not arrived before the release approval.
- **Release:** merged at `ef19890` ([`dpl_BYiA4gg2NcaCNxTNB14kvsfvPYLK`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/BYiA4gg2NcaCNxTNB14kvsfvPYLK)) on December 21, 2026 at 11:43 +03:00.
- **Live check:**
  - The sitemap returned 200 with 38 URLs, each 200 with a self canonical, one h1, the GTM ID and JSON-LD that parses.
  - The nine product Offers showed `availability` InStock with unchanged names and prices, and none named a 5,000 L tank.
  - `robots.txt` and the Google ownership file returned 200.
  - Rollback target: [`dpl_EW8c1Sm2bhMr7D1K3fM2BxHAduSz`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/EW8c1Sm2bhMr7D1K3fM2BxHAduSz) (`612e15a`).
- **Open:** see Pending and deferred.
  - The Growth Manager runs the Rich Results Test on two product pages, and requests indexing with Management's approval.
  - About a week later, the Merchant listings report is rechecked. `availability` should leave the list; `shippingDetails` and `hasMerchantReturnPolicy` will remain as non-critical.

## GEO-061 · Plastic or steel water tank guide

- **Released on December 20, 2026, [PR #69](https://github.com/hasanulb/doris/pull/69).** Ticket `growth/GEO-061/GEO-061_codex_ticket.md`. Management asked for a guide comparing plastic and steel tanks with known facts, for visibility in steel tank searches.
- **Approvals:** on 20 Dec 2026, in the Growth Manager chat (REPORTED), Management answered "Approve as drafted" to the wording, the DORIS prices and the steel asking-price section (register A15 and A18). It answered "Approve the ticket" for a branch and Preview, including the footer label and the guide's title on the district pages. The Production release was approved in the Codex chat: "Yes, release #69".
- **Changes:**
  - **New guide:** `/guides/plastic-vs-steel-water-tank`, after the 2,000 L guide in `lib/guides.ts`. The text is the approved wording, word for word. It says DORIS makes polyethylene tanks, not steel ones, and covers:
    - steel grades and chloride limits, coastal and salty water, and cleaning, chlorine and welds, all citing BSSA;
    - where steel is better (SSINA, worldstainless);
    - DORIS 1,000 L prices with the Premium claim lines;
    - steel asking prices from sellers' websites read on 20 Dec 2026, typed as approved and not DORIS prices;
    - how to choose, and five FAQs.
    It has three tables. The four DORIS prices are read from the 1,000 L row of `premiumPrices`, and the caption and last source use `priceListEffectiveDate`. `reviewedDate` is 2026-12-20. There is no Malayalam and no image.
  - **Footer:** a link "Plastic or steel water tank?" after the 2,000 L guide link. The four district pages list 13 guides.
  - **Sitemap:** 37 URLs became 38.
  - "steel" appears only in the guide, its footer label and its title on the district pages, besides the existing "steel stand" image texts. No other page text, product, price, Malayalam, GTM or GA4 changed.
- **Tests:**
  - New `tests/steel-guide.test.mjs`, 8 tests, with the approved text as `tests/fixtures/geo061-steel-guide.json`.
  - `tests/customer-words.test.mjs`: "steel" is in exactly one guide and in no product. The ticket allowed for "steel stand" texts in products, but they are in `lib/districts.ts` and the home page, so the check expects none.
  - `tests/guide-links.test.mjs`: 17 footer links.
  - `tests/size-guides.test.mjs`: two GEO-060 checks no longer assume the size guides are last or that the sitemap has exactly 37 URLs.
- **Checks:**
  - Lint 0 and build passed, with no GTM ID in the built HTML.
  - Locally, the 37 existing pages matched Production in title, description, canonical, `hreflang`, h1 and JSON-LD.
  - The protected Preview [`dpl_GwUqkKB5BvpxFmjxCz5vapszRuGW`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/GwUqkKB5BvpxFmjxCz5vapszRuGW) (`bc49d6d`) was checked as text in the user's signed-in Chrome. All 38 URLs returned 200 with self canonicals and the footer link.
  - The AI Digital Growth Manager checked the branch and Preview and reported PASS (REPORTED). Its report arrived after the release approval.
- **Release:** merged at `762f156` ([`dpl_HDwE3oC7xJSgaebVfPrJeX8eRi2e`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/HDwE3oC7xJSgaebVfPrJeX8eRi2e)) on December 20, 2026 at 14:11 +03:00.
- **Live check:**
  - The sitemap returned 200 with 38 URLs, each 200 with a canonical equal to its sitemap URL, one h1, the GTM ID, JSON-LD that parses and the footer link.
  - The guide showed its title, three tables and "Last reviewed" 2026-12-20, and the four district pages listed it.
  - The price list, `robots.txt` and the Google ownership file returned 200.
  - Rollback target: [`dpl_3zsXwmu9vN3RmfCXhcLHHKZSr94x`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3zsXwmu9vN3RmfCXhcLHHKZSr94x) (`d57de7b`).
- **Open:** the Growth Manager's live check, and an indexing request for the new URL with Management's approval (Pending and deferred).

## GEO-060 · 500 litre and 2,000 litre water tank guides

- **Released on December 20, 2026, [PR #67](https://github.com/hasanulb/doris/pull/67).** Ticket `growth/GEO-060/GEO-060_codex_ticket.md`. Kerala searches for these two sizes by price ("water tank 500 ltr price" 1,600 a month, "2000 litre water tank price" 590, Keyword Planner, as reported in the ticket), and no DORIS page answered them.
- **Approvals:** on 20 Dec 2026, in the Growth Manager chat (REPORTED), Management answered "Approve both" to prices on the two guides (register A15) and to their wording, and "Approve the ticket for branch and Preview". The Production release was approved in the Codex chat: "Yes, release #67".
- **Changes:**
  - **Two new guides:** `/guides/500-litre-water-tank` and `/guides/2000-litre-water-tank`, placed after the self-cleaning guide in `lib/guides.ts`. The text is the approved wording, word for word: price, who each size suits, size, weight, which DORIS tanks come in that size, a price table and five FAQs. Each has six tables. Every ₹ figure is read from `premiumPrices` through a new `premiumAt(litres)` helper; the "two 1,000 L Brown" figure is `2 × premium1000.twoLayerBrown`. `reviewedDate` is 2026-12-20. There is no Malayalam summary and no image.
  - **Links:** the 1,000 L guide's "flats and larger buildings" sentence now starts with links to both guides. The price list's by-size section has a link sentence after the 500 L and 2,000 L lists, and still has four tables. The footer has "500 L tank guide" and "2,000 L tank guide" after "Plastic or concrete septic tank?". The four district pages list 12 guides.
  - **Sitemap:** 35 URLs became 37.
  - Templates, prices, products, product-page guide lists, the other guides' text and review dates, `robots.txt`, and GTM and GA4 are unchanged. Guide analytics cover the new pages through the existing guide list.
- **Tests:** new `tests/size-guides.test.mjs`, 12 tests. The approved text is held as `tests/fixtures/geo060-size-guides.json`. The tests check that the text equals it, that the ₹ figures are allowed price-list values, the "same price" and cheapest/dearest statements, the sizes against the Premium 3 Layer dimension table, the factory-prices line, banned words, where food-grade, guarantee and other tank names appear, links, the sitemap, the C2 and C3 sentences, and built pages. `tests/guide-links.test.mjs` now expects the two footer links. All other suites passed unchanged.
- **Checks:**
  - Lint 0 and build passed, with no GTM ID in the built HTML.
  - Locally, the 35 existing pages matched Production in title, description, canonical, `hreflang`, h1 and JSON-LD.
  - The protected Preview [`dpl_7sE8eqYRAiLcnRBdrrq5wJdjJ4Lk`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7sE8eqYRAiLcnRBdrrq5wJdjJ4Lk) (`facde1c`) was checked as text in the user's signed-in Chrome. All 37 URLs returned 200 with canonicals equal to the sitemap URLs.
  - The AI Digital Growth Manager checked the branch and Preview against the ticket before the release approval and reported PASS (REPORTED).
- **Release:** merged at `e30a67d` ([`dpl_FH6zy4xNPhBoWojq9V12E9jRfDad`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/FH6zy4xNPhBoWojq9V12E9jRfDad)) on December 20, 2026 at 13:36 +03:00.
- **Live check:**
  - The sitemap returned 200 with 37 URLs, each 200 with a canonical equal to its sitemap URL, one h1, the GTM ID, JSON-LD that parses and both new footer links.
  - Both guides showed their title, six tables and "Last reviewed" 2026-12-20.
  - The price list (four tables), `robots.txt` and the Google ownership file returned 200.
  - Rollback target: [`dpl_62nncEXTm1fKS1yBuxxVcqPsGcwo`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/62nncEXTm1fKS1yBuxxVcqPsGcwo) (`c92adef`).
- **Open:** the Growth Manager's live check, and indexing requests for the two new URLs with Management's approval (Pending and deferred).

## GEO-059 · Cool Tank sizes on its product page

- **Released on December 20, 2026, [PR #65](https://github.com/hasanulb/doris/pull/65).** Ticket `growth/GEO-059/GEO-059_codex_ticket.md`. After GEO-058, the Cool Tank page showed prices for 1,000 L and 1,500 L under a panel that said "Ask DORIS for sizes".
- **Approvals:** the sizes were approved on 18 Dec 2026 (GEO-051 gate C6; register A14). On 20 Dec 2026, in the Growth Manager chat (REPORTED), Management answered "Approve" to the ticket, including the Malayalam line, for a branch and Preview. The Production release was approved in the Codex chat: "Yes, release #65".
- **Changes:**
  - `lib/products.ts`: `capacities: [1000, 1500]` on the Cool Tank. The existing code shows "Capacities · 1,000 L and 1,500 L" in the at-a-glance panel, and adds the FAQ "What capacities is the Cool Tank available in?" first, making four FAQs with the price FAQ still last. It also sets "Available sizes" in the Product data, the `/products` table cell, and a size chip on the Cool Tank card on `/`, `/products` and the three Premium product pages.
  - `lib/products-ml.ts`: the Malayalam Cool Tank page gets the size line "ലഭ്യമായ അളവുകൾ: 1,000, 1,500 ലിറ്റർ" above the layer list. It was added by hand with a header comment, as GEO-053 did; the line is also in the approved Malayalam document.
  - "Ask DORIS for sizes" no longer appears on any page; the `sizeSummary` fallback stays for future products. There are no dimensions for the Cool Tank. Prices, the Price block, the name, heading, title, description, image, every other product and guide, canonicals, `hreflang`, the sitemap (35 URLs), and GTM and GA4 are unchanged.
- **Tests:** new `tests/cool-tank-sizes.test.mjs`, 6 tests: the sizes, the other products' sizes unchanged, sizes matching prices, the Malayalam blocks, no insulation wording, and built pages. In `tests/product-prices.test.mjs`, the Cool Tank FAQ count went from 3 to 4. All other suites passed unchanged.
- **Checks:**
  - Lint 0 and build passed, with no GTM ID in the built HTML.
  - Title, description, canonical, `hreflang` and h1 text matched Production on `/`, `/products`, both Cool Tank pages and the three Premium pages.
  - The protected Preview [`dpl_Dmyt1QufwhVq7ro9bzoeapJeRy1f`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Dmyt1QufwhVq7ro9bzoeapJeRy1f) (`a2b5bd8`) was checked as text in the user's signed-in Chrome. The Growth Manager's Preview check had not arrived before the release approval.
- **Release:** merged at `4ec18de` ([`dpl_8MZhwEsHEFYXv9E56TdBM7obWGPh`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8MZhwEsHEFYXv9E56TdBM7obWGPh)).
- **Live check:**
  - `/products/cool-tank` returned 200 with one h1, the Capacities panel, four FAQs, "Available sizes" of 1,000 L and 1,500 L, the unchanged `Offer` and GTM.
  - `/ml/products/cool-tank` showed the size line and no ₹.
  - No page showed "Ask DORIS for sizes", and the size chip appeared on `/`, `/products` and the three Premium pages.
  - The price list, `robots.txt` and the Google ownership file returned 200, and the sitemap listed 35 URLs.
  - Rollback target: [`dpl_61xxkk8sgPR7gAqBEHR9sMAEVFoE`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/61xxkk8sgPR7gAqBEHR9sMAEVFoE) (`81c17ca`).
- **Open:** the Growth Manager's live check, then an indexing request for `/products/cool-tank` with Management's approval (Pending and deferred).

## GEO-058 · Prices on the nine product pages

- **Released on December 20, 2026, [PR #63](https://github.com/hasanulb/doris/pull/63).** Ticket `growth/GEO-058/GEO-058_codex_ticket.md`. Search Console marked the product pages invalid for product results ("Either 'offers', 'review' or 'aggregateRating' should be specified"), and the pages showed no price.
- **Approvals:** on 20 Dec 2026, in the Growth Manager chat (REPORTED), Management answered "Approve" to showing the factory price range with the factory-prices line (register A15), and "Approve" for a branch and Preview. The Production release was approved in the Codex chat: "Yes, release #63".
- **Changes, on the nine English product pages only:**
  - `lib/price-list.ts`: `productPrices(slug)` and the price sentence, notes and FAQ answer, built only from the existing price arrays. Any other slug returns no prices. No figure changed.
  - **Price panel:** a panel in the hero, after the at-a-glance panel. It has an `<h2>` "Price", the price sentence (for example "From ₹4,425 for 500 L to ₹39,500 for 5,000 L, including GST."), "These are DORIS factory prices; prices at shops can differ.", "Installation and excavation are not included." on the two septic pages, and a link to the price list.
  - **Price FAQ:** the last FAQ is now "What is the price of the …?" in place of "How do I get a price for the …?". FAQ counts are unchanged.
  - **Product data:** one `Offer` for the lowest-priced size or model (name, price, `INR`, url). There is no `AggregateOffer`, `ProductGroup`, rating, review, `priceValidUntil`, shipping or returns data. (Availability was added by GEO-065.)
  - Titles, descriptions, headings, names, canonicals, `hreflang`, the sitemap (35 URLs), the Malayalam pages, the range page, the home page, the guides, and GTM, GA4 and consent are unchanged. The Cool Tank keeps "Ask DORIS for sizes" in its at-a-glance panel.
- **Tests:** new `tests/product-prices.test.mjs`, 6 tests. It covers the C1 entries against the price arrays, unknown slugs (including names such as `constructor`), the nine price sentences, the FAQ answers and banned words in the added text. On the built pages it checks the Price panel, the `Offer`, the banned data keys, every ₹ figure, the FAQs and the price list link, and that the Malayalam pages have no price. The existing suites passed unchanged. `google-reviews` passed 6 of 9; the other 3 need the local Docker Redis container.
- **Checks:**
  - Lint 0 and build passed, with no GTM ID in the built HTML. Title, description, canonical, `hreflang` and h1 on all nine pages matched Production.
  - The protected Previews [`dpl_5wuKuHSVb7eE4V2hscfYDmMDsSNz`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5wuKuHSVb7eE4V2hscfYDmMDsSNz) (`e8dc1d5`) and [`dpl_EJRN7Mf9kUaS1dV6ipw6UUzVyVSN`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/EJRN7Mf9kUaS1dV6ipw6UUzVyVSN) (`ffcee83`, the own-key fix) were checked as text in the user's signed-in Chrome.
  - The AI Digital Growth Manager checked both against the ticket and reported PASS (REPORTED), including the panel at 375 px.
- **Release:** merged at `0c78c11` ([`dpl_Bf1FFSTNWTZvVLqV47tcUex4hEsa`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/Bf1FFSTNWTZvVLqV47tcUex4hEsa)).
- **Live check:**
  - All nine product pages returned 200 with one h1, the exact price sentence, the `Offer` price in `INR`, unchanged FAQ counts and the GTM ID. The exclusion line appeared on the two septic pages only.
  - The nine Malayalam product pages, the home page and `/products` showed no ₹ and no `offers`.
  - The price list, `robots.txt` and the Google ownership file returned 200, and the sitemap listed 35 URLs.
  - Rollback target: [`dpl_FrjFwNso7HBvRVpn5UxKScuBdxbc`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/FrjFwNso7HBvRVpn5UxKScuBdxbc) (`9799dd3`).
- **Growth Manager live check (REPORTED):** `main` at `0c78c11` is identical to the PR head `ffcee83`, and the live pages match the ticket.
- **Search Console, 20 Dec 2026:** Management approved the steps in the Growth Manager chat ("Yes, run them"), as reported by the AI Digital Growth Manager (REPORTED).
  - The live test of `/products/capsule-tank` reported "URL is available to Google", with 1 valid item each for Product snippets, Merchant listings and Breadcrumbs. Only optional fields were reported missing (`aggregateRating`, `review`, `availability`, `shippingDetails`, `hasMerchantReturnPolicy`), and all were left out on purpose (ticket C4).
  - Indexing requests for the nine pages: none made yet. Google returned "Quota exceeded" on the first request, because the GEO-057 requests had used the day's quota. Retry from December 21.
  - "Validate fix" was started on the Product snippets issue "Either 'offers', 'review' or 'aggregateRating' should be specified" for its five affected pages (Black, Blue, Capsule, 4 Layer Foam, D Series), with status "Validation started" on 20/12/2026. The report shows 5 invalid until Google recrawls.
- **Open:** the nine indexing requests, and the validation result around December 27 (Pending and deferred).

## GEO-057 · Phase 1: name the pages in the customer's words

- **Released on December 20, 2026, [PR #60](https://github.com/hasanulb/doris/pull/60).** Ticket `growth/GEO-057/GEO-057_codex_ticket.md`, from the GEO-057 keyword study (`growth/reports/2026-12-20-keyword-gap-study.md`). Kerala's largest tank search, "1000 litre water tank price", met a guide that said to call for the price.
- **Approvals:** on 20 Dec 2026, in the Growth Manager chat (REPORTED), Management answered "Approve both" to the price and wording questions (register A15 and A18), and "Approve" for a branch and Preview. The Production release was approved in the Codex chat: "Yes, release #60".
- **Changes, English only:**
  - **Price list:** new title "DORIS Water Tank and Septic Tank Price List, Kerala". A "Water tank price by size" section has seven `<h3>` sub-headings ("500 litre water tank price" and so on), using a new `h3` guide block. There is a septic price range line and FAQs for 500 L, 2,000 L and septic tanks. It still has four tables.
  - **1,000 L guide:** retitled "1,000 litre water tank: price, size and who it suits", with a price sentence first in the short answer, a price table in place of "call for prices", and a price FAQ. The which-tank guide's link text is now "1,000 litre guide".
  - **Septic size guide:** a "Septic tank price" section and FAQs on the price and "sewage tank". The shared "call for prices" section was removed.
  - **Plastic-or-concrete guide:** a "readymade septic tank" section and a "made of PVC?" FAQ (polyethylene, not PVC).
  - **LLDPE guide:** a "plastic water tank" heading and FAQ.
  - **Page titles:** new home and range page titles, with the same titles in `analyticsPages`.
  - **Product headlines:** an optional `heading` field sets the `<h1>` on six product pages; `name` is unchanged everywhere else.
  - **Capsule:** loft title, tip and FAQ.
  - **D Series and UG Series:** "readymade" and "PVC" FAQs.
  - Every figure is read from `lib/price-list.ts`, which was not edited. Routes, canonicals, `hreflang`, the sitemap (35 URLs), the Malayalam, Easy Clean and district pages, and GTM, GA4 and consent are unchanged.
- **Analytics note:** `doris_page_title` now carries the new titles for `/`, `/products`, the price list and the 1,000 L guide, so reports split by page title show old and new titles either side of December 20. Reports by path are unaffected.
- **Tests:**
  - New `tests/customer-words.test.mjs`, 7 tests: headings on exactly six products, all nine names unchanged, where "sewage", "readymade" and "PVC" may appear, no banned words in the added text, and built-page titles, h1s and JSON-LD.
  - `tests/price-list.test.mjs`: 13 tests, 5 of them new; it now reads `h3` blocks. Its septic size guide check allows the existing IS 2470 phrase "free space".
  - `tests/septic-comparison-guide.test.mjs`: 6 FAQs, with the price FAQ still second.
- **Checks:**
  - Lint 0 and build passed, and every suite passed.
  - The protected Preview [`dpl_8bshEPaMV5ZhGkBkyXo3ReNzcvAj`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8bshEPaMV5ZhGkBkyXo3ReNzcvAj) was checked as text in the user's signed-in Chrome against ticket section 9. All 16 pages returned 200, and titles, h1s, canonicals, `hreflang`, JSON-LD, FAQ counts, the four tables, the seven h3s and the word placements all matched.
- **Release:** merged at `a4cb4fc` ([`dpl_FTKuC6PDAMSa5LLPprpyDErQCv5d`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/FTKuC6PDAMSa5LLPprpyDErQCv5d)). The five changed guides show "Last reviewed 20 December 2026".
- **Live check:**
  - All 35 sitemap URLs returned 200 with self canonicals, the GTM ID, exactly one h1 and JSON-LD that parses.
  - Titles and h1s matched on home, range, the five guides and four product pages. The price list showed 4 tables and 7 h3s, and the 1,000 L and septic size guides showed their prices.
  - `robots.txt` and the Google ownership file returned 200.
  - Rollback target: [`dpl_CRwx9dk2rkuTxJdYU9tJhXkr4LEt`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CRwx9dk2rkuTxJdYU9tJhXkr4LEt) (`a909a51`).
- **Open:** indexing was requested for ten changed pages on December 20, 2026. Re-inspect around December 27, and read the 50 terms at 4 and 8 weeks (Growth Manager, each with Management's approval; Pending and deferred).

## GEO-051 · Three buyer guides (which tank, plastic or concrete septic, self-cleaning)

- **Released on December 19, 2026.** Three tickets from the AI Digital Growth Manager, written from the gaps in the AI benchmark of 18 December 2026 (`growth/reports/2026-12-18-malabar-ai-benchmark-gaps.md`, gaps G3, G6 and G4). Management approved each for a branch and Preview on 18 December 2026: 0.4 "Approved" (Malayalam: "Malayalam approved as written"); 0.5 and 0.6 together, "Approve both", which covers their Malayalam summaries (evidence label REPORTED, relayed through the AI Digital Growth Manager). Each is an entry in `lib/guides.ts` in the guide template, with Article, BreadcrumbList and FAQPage markup and no Product or Offer markup. Each is listed automatically on the four district pages. There is no `/guides` index route, and product pages keep their own curated guide lists.
- **0.4 · [Which water tank should I buy?](https://www.dorisglobal.com/guides/which-water-tank-to-buy), [PR #53](https://github.com/hasanulb/doris/pull/53).** Ticket `growth/GEO-051/GEO-051_comparison_guide_codex_ticket.md`.
  - Five sections: size, layers, round or capsule, the DORIS range, where to buy. Four FAQs and the Malayalam summary.
  - The sizing table (2 to 8 people, at 135 and 200 L per person per day, smallest DORIS size for one and two days) is calculated from the DORIS sizes. The range table's 1,000 L prices and the FAQ prices are read from `lib/price-list.ts`.
  - No delivery, stock or "what comes with a tank" wording of its own: it links to the price list and lists the district pages with the same generated block as the price list (`districtPageList`).
  - The Cool Tank is not called insulated. Also: one sentence on the price list linking to the guide, and the 1,000 L guide now says "The Cool Tank comes in 1,000 L and 1,500 L." (gate C6). That guide keeps "Last reviewed 14 December 2026", as the Growth Manager decided, since only one line changed.
  - Test: `tests/which-tank-guide.test.mjs`, 9 tests.
- **0.5 · [Plastic or concrete septic tank?](https://www.dorisglobal.com/guides/plastic-vs-concrete-septic-tank), [PR #54](https://github.com/hasanulb/doris/pull/54).** Ticket `growth/GEO-051/GEO-051_septic_guide_codex_ticket.md`.
  - Six sections, five FAQs and the Malayalam summary. The septic price table and FAQ range are read from `septicPrices`.
  - The four wet-ground items are the installation guide's, word for word, without "(steps 6 and 7)". Salt-resistance appears only in sentences naming the UG Series. "No septic tank under a driveway or car porch" is Management's (register B9).
  - No warranty line (Management: "build the septic guide without the warranty line"). Nothing about lifespan, leaks or cracks, and no cost figure for concrete.
  - One sentence in the septic size guide links to it.
  - Test: `tests/septic-comparison-guide.test.mjs`, 8 tests, including the flush ranges against `lib/products.ts`.
- **0.6 · [Self-cleaning water tanks](https://www.dorisglobal.com/guides/self-cleaning-water-tank), [PR #55](https://github.com/hasanulb/doris/pull/55).** Ticket `growth/GEO-051/GEO-051_self_cleaning_guide_codex_ticket.md`.
  - The title and headings carry "self-cleaning", "self clean", "easy-clean" and "auto-clean", on Management's ruling about search terms (gate SC3). The page says "No tank cleans itself" in the short answer, section 1 and the first FAQ.
  - Five sections: the three flushing steps with the Easy Clean schematic, the twice-a-month flushing interval for the Easy Clean (Management, register A6a, REPORTED), the Easy Clean price table from `easyCleanPrices`, the warranty sentence and the district list. Five FAQs and the Malayalam summary.
  - "Auto Clean" and "Self Cleaning" are never used as DORIS product names, and no other company is named. Open gates SC4 ("Easy Clean" not registered) and SC5 ("auto clean" used by other makers) did not block.
  - The cleaning guide's section "Is there a self-cleaning water tank?" is now one paragraph that links to the guide. Its bottom-drain list item and date are unchanged.
  - The English Easy Clean product page has one new FAQ, "How often should I flush the Easy Clean tank?", answered "Twice a month, through the bottom drain." There is no link, because product FAQ answers are plain text. The Malayalam product page is unchanged.
  - Test: `tests/self-cleaning-guide.test.mjs`, 11 tests. After a build, they also run on the built page and its JSON-LD.
- **Before merge:** npm lint and build passed on each branch, and every suite passed. The protected Previews built Ready ([`dpl_2F6SEdy7RLRbAT5hbTUf7jqu4VyP`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/2F6SEdy7RLRbAT5hbTUf7jqu4VyP), [`dpl_J8yJap1aKiiSMpHG59RxKS3WAmDe`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/J8yJap1aKiiSMpHG59RxKS3WAmDe), [`dpl_4NcUp2aJyACKz4inpdTAjb979tnm`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/4NcUp2aJyACKz4inpdTAjb979tnm)). Anonymous requests were redirected to Vercel sign-in with `X-Robots-Tag: noindex`. Pages fetched as text in the user's signed-in Chrome matched the tickets and carried no GTM ID. The Growth Manager checked the #53 Preview against its ticket.
- **Consent flows:** each new guide was built locally with `DORIS_GTM_ID` and tested in a browser with Google requests stubbed.
  - Before consent: 7 contact clicks pushed nothing.
  - With consent: one sanitised page view and 7 fixed-value contact events (page type `guide`, product `(none)`, district `(not set)`).
  - After withdrawal: the page reloaded declined, with no dataLayer and no `_ga` cookies.
  - In the first run, the script blocker did not stop gtm.js and gtag/js loading and running. The fetch and sendBeacon stubs caught all 8 GA4 hits on each page, and the page's resource log showed no request to google-analytics, so no test data reached GA4.
- **Release:** with approval in the Codex chat ("Release all three"), `reviewedDate` was set to 19 December 2026 on all three guides.
  - PR #53 merged at `d760f3d` ([`dpl_7wYSjM5JKX8TfnREdJJzTGA5MrDw`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7wYSjM5JKX8TfnREdJJzTGA5MrDw)).
  - PR #54 was rebased onto it, merged at `d67a159` ([`dpl_JC4F8CBFcwBCXpEWDwggRtX8PHGt`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/JC4F8CBFcwBCXpEWDwggRtX8PHGt)).
  - PR #55 was rebased onto that, merged at `2b99149` ([`dpl_AHJparaoGSYUiSrGaoMNQpMsHbuA`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/AHJparaoGSYUiSrGaoMNQpMsHbuA)).
  - Each rebase re-applied the branch's changes on top of `main`, and all suites passed again.
- **Live check:**
  - All 35 sitemap URLs returned 200 with matching canonicals and the GTM ID. `robots.txt` and the Google ownership file returned 200.
  - Every price and the sizing table matched. All three guides showed "Last reviewed 19 December 2026", with no claims or "free" wording.
  - The edits to the price list, the 1,000 L guide, the septic size guide, the cleaning guide and the Easy Clean page were live, and the Malayalam Easy Clean page was unchanged. All four district guide lists included the three guides.
  - No rollback was needed. [Previous deployment at `424255a`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/G5rLjnvjB6gKVxgzgDqUJdVBzKbp)
- **0.7 · Links to the three guides, [PR #58](https://github.com/hasanulb/doris/pull/58), released on December 19, 2026.** Ticket `growth/GEO-051/GEO-051_guide_links_codex_ticket.md`. Management asked for the ticket in the Codex chat ("Yes, ask for a ticket") after Codex found the guides were linked only from one related guide each and the four district pages. Management approved it for a branch and Preview in the Growth Manager chat ("Approved", REPORTED).
  - **Footer:** "Which water tank should I buy?", "Is there a self-cleaning water tank?" and "Plastic or concrete septic tank?", after "Water tank price list" and before the district links. The self-cleaning label is the guide's question, not "Self-cleaning water tanks" (register B4). The footer is shared, so the links also show, in English, on the Malayalam pages.
  - **Product pages:**
    - The seven water tank pages list which-tank, cleaning and 1,000 L.
    - Easy Clean lists the self-cleaning guide first, by the guide's full title, as the Growth Manager decided.
    - Both septic pages list the size guide and plastic or concrete.
    - The Malayalam product pages still have no guide list.
  - **Code:** the footer list and the product lists moved to `lib/guide-links.ts`. Test `tests/guide-links.test.mjs`, 7 tests: footer order and labels, B4, the ticket table, Easy Clean only and first, every slug resolves, and the built pages.
  - **Unchanged:** guide and product text, the sitemap at 35 URLs, canonicals and analytics. No Search Console step was needed.
  - **Checks:** lint 0 and build passed, and all suites passed. The protected Preview [`dpl_CS1uHGc1mVBdopukFwYt6R3DGDxU`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CS1uHGc1mVBdopukFwYt6R3DGDxU) was checked as text in the user's signed-in Chrome, and the Growth Manager checked it against the ticket.
  - **Release:** with approval in the Codex chat ("Yes, release #58"), it merged at `3023bd2` ([`dpl_ECKxa2vuVRbXjj3ceyqUX7zzr1Lv`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/ECKxa2vuVRbXjj3ceyqUX7zzr1Lv)).
  - **Live check:** all 35 sitemap pages returned 200 with the three footer links, self canonicals and the GTM ID. The product guide lists matched on Easy Clean, Cool Tank, Capsule and both septic pages. `robots.txt` and the Google ownership file returned 200. Rollback target: [`dpl_EdP8gqwo1W76EzM4rUPNYU9EahKT`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/EdP8gqwo1W76EzM4rUPNYU9EahKT) (`4e5c3dd`).
- **Open:** indexing was requested for the three guides on December 19, 2026 (REPORTED). Check that they are indexed around December 26 (Pending and deferred).

## GEO-051 · Kannur and Kasaragod pages, and the water tank price list

- **Released on December 18, 2026.** Two tickets from the AI Digital Growth Manager, each approved by Management on 18 December 2026 for a branch and Preview (evidence label REPORTED, relayed through the AI Digital Growth Manager).
- **Kannur and Kasaragod pages, [PR #50](https://github.com/hasanulb/doris/pull/50).** Ticket `growth/GEO-051/GEO-051_districts_codex_ticket.md`; dealer data `growth/GEO-051/kannur_dealers.json` and `kasaragod_dealers.json`.
  - **Pages:** [Water tanks in Kannur](https://www.dorisglobal.com/water-tanks/kannur) (5 shops, 3 Call links) and [Water tanks in Kasaragod](https://www.dorisglobal.com/water-tanks/kasaragod) (17 shops in 14 towns, 12 Call links), in the dealer-led layout. The ticket's titles, descriptions, intros, FAQs and Management-approved Malayalam summaries are used as written. The shop counts in the title, description, intro and Kasaragod Malayalam come from the dealer arrays.
  - **Supply, not delivery:** Management, 18 December 2026: free delivery in "Malappuram and Kozhikode , rest delivery via dealers". Each page has a "Buying DORIS in <district>" section with the supply line ("…supplied through the shops listed on this page"), the DORIS call and WhatsApp buttons, and the note that DORIS installs only in Manjeri, Malappuram, Nilambur and Kondotty. There is no delivery heading, no town list and no photo section. The template shows the photo section only when there are photos.
  - **Dealers:** name, town and phone only, sorted by town, with no Maps links (`lib/district-dealers.ts`). Permission: Management, "kannur and kasargode dealer pages approval came for all dealers", and "permission approved" for register column R, now filled for all 23 rows. The two Payyanur landlines dial as `+914985201852` and `+914985204242`. "Kannur Hardwares" is a Seethangoli shop and appears on the Kasaragod page only. Payaswini Traders, Mulleria is left out until Sales confirms it is a trade dealer (gate G5). Shop names stay as on the signboard ("Venkitarama Electicals", "Gumpetraders"), as Management decided ("keep as per signboard").
  - **Kept as on Kozhikode:** the breadcrumb Home › Products › district (the user: "Keep the breadcrumb as it is"), and the automatic guide list.
  - **Links and sitemap:** footer links after Kozhikode; the sitemap grows from 29 to 31 URLs. **Tests:** `tests/districts.test.mjs`, 10 tests: counts, fixed wording against the dealer lists, install and delivery wording, and Kannur Hardwares placement.
- **Price list and corrections, [PR #51](https://github.com/hasanulb/doris/pull/51).** Ticket `growth/GEO-051/GEO-051_price_list_codex_ticket.md`; prices only from `growth/GEO-051/GEO-051_price_table_final.md` (Management: "Approved").
  - **Page:** [DORIS water tank price list](https://www.dorisglobal.com/guides/water-tank-price-list), in the guide template: Premium, Capsule / 4 Layer Foam / Cool Tank, Easy Clean and septic tables; what the price includes; delivery; five FAQs; and the approved Malayalam summary. Every price is generated from `lib/price-list.ts`, which holds the approved table: GST included, DORIS factory prices from 1 December 2026. The Premium column headers link to the product pages; guide table headers now accept links. Structured data is the guide's Article, FAQ and Breadcrumb markup only, with no Product or offers. There is no guarantee, warranty, food-grade, ISO, rating, "lowest", "cheapest" or "best price" wording.
  - **Delivery:** free in Malappuram and Kozhikode districts. For other districts the page says to buy from a shop that sells DORIS, followed by a list of the district pages generated from `districts`. The Kannur and Kasaragod pages are in that list.
  - **5,000 L guide:** the three sentences and the comment that said free delivery "from Ernakulam to Kasaragod" now say Malappuram and Kozhikode districts. "Ernakulam" no longer appears on the site. A link to the price list was added, and the prices (₹39,500, ₹34,500, ₹35,500) are unchanged. `reviewedDate` is 18 December 2026.
  - **Product pages:** the Easy Clean highlight and FAQ name the 2.5 ft, 4 ft and 6 ft stand heights. The Premium 3 Layer White description says it is also made in yellow, and the Premium 2 Layer Blue description says it is also made in brown. These sentences also appear in each page's existing Product description markup. No colour variants were added.
  - **District pages:** "Delivery is free anywhere in Malappuram district." (shown after the town list) and "…in Kozhikode district." (added to the delivery text). The town lists are unchanged. The price list is in all four district guide lists (Management: "Yes, add it").
  - **Links and sitemap:** a footer link "Water tank price list"; the sitemap grows from 31 to 32 URLs. **Tests:** `tests/price-list.test.mjs`, 8 tests: every cell against the approved figures, every ₹ figure against the data, the 5,000 L match, no "Ernakulam" and no free delivery outside the two districts in any guide, claims words, and the product and district sentences.
- **Before merge:** npm lint and build passed. The districts, price list, analytics (14/14) and Malayalam data (8/8) tests passed. The three google-reviews tests that need the Redis Docker container were not run. Local production smoke tests compared each changed page's text with Production: only the intended lines differed. The protected Previews built Ready; opened in the user's signed-in Chrome, they carry no GTM ID, so nothing can be sent from them. **Consent flows:** each branch was built locally with `DORIS_GTM_ID`, and checked in a browser with gtm.js and all Google requests stubbed. Pages: the price list, Malappuram, Kannur and Kasaragod. Before consent, contact clicks pushed nothing. With consent, the page view carried only the sanitised page location, and each contact click pushed one event with fixed values: page type `guide` or `district`, product `(none)`, district `(not set)`. After withdrawal the page reloaded declined, with no dataLayer and no `_ga` cookies. Zero requests reached Google.
- **Release:** with approval in the Codex chat ("Yes, release both"), PR #50 merged into `main` at `0d9345c` (Production deployment [`dpl_DqD8piJQ8285TYm4Zbyc7s9DoHom`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DqD8piJQ8285TYm4Zbyc7s9DoHom)). PR #51 was then rebased onto it: the import lines in `lib/districts.ts` were merged, and the price list test was changed to check text values, not field names. It merged at `c237d97` (Production deployment [`dpl_H63XWiqf4Mm4p3CZjhkkxosxtQzZ`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/H63XWiqf4Mm4p3CZjhkkxosxtQzZ)).
- **Live check:**
  - All 32 sitemap URLs returned 200 with matching canonicals and the new footer links. The home page canonical is `https://www.dorisglobal.com`, as before.
  - `robots.txt` and the Google ownership file returned 200. "Ernakulam" appeared on no page, and the GTM ID is present.
  - Price list: all approved figures, links to all four district pages, no claims words and no Product markup.
  - 5,000 L guide: the new delivery wording, with prices unchanged. The Easy Clean, yellow, brown and free-delivery sentences were live.
  - Kannur and Kasaragod: 5 shops / 3 Call links and 17 shops / 12 Call links. Neither has delivery or "free" wording or a photo section. All four district guide lists include the price list.
  - No rollback was needed. [Previous deployment at `ff6fbcb`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/ERCVdz366NwdyyDqfseCryhKu8bx)
- **Open:** indexing was requested for the three new URLs on December 18, 2026 (REPORTED). Check that they are indexed around December 25 (Pending and deferred). Plan item 1.5 is done by the district guide lists. Out of scope, as in the ticket: offers markup on product pages, a Malayalam price list, Yellow and Brown product pages and photos (gate P6), and Cool Tank sizes and image.

## GEO-054 · D Series septic tank installation guide

- **Released on December 17, 2026.** Management asked for the septic installation guide "in our current style". The AI Digital Growth Manager briefed it in `growth/GEO-054/GEO-054_septic_install_guide_brief.md`, with Updates 2 to 4 carrying the owner's, technical team's and Management's answers (evidence label REPORTED, relayed through the AI Digital Growth Manager). Built in [PR #43](https://github.com/hasanulb/doris/pull/43) from Management's draft at `D:/DORIS/website/septic-install-guide/`, which was not modified:
  - **Page:** [How to install a DORIS D Series septic tank](https://www.dorisglobal.com/guides/septic-tank-installation-guide), in the guide template: Before you start, Steps 1–8, Never, Wet or coastal sites, 3 FAQs, a Malayalam summary and sources. It shows "Last reviewed 17 December 2026".
  - **Drawings:** eight English-only SVGs exported from the draft builder into `public/images/guides/septic-installation/`. Fig. 1 reads "At least 7.5 m from the well"; Fig. 5 shows the 3 inch inlet, with no vent and no inlet or outlet height labels. An optional `wide` setting on the guide image block lets a drawing take the full column.
  - **D2 photo:** an AI-remastered version of DORIS's own D2 photo (1200 px WebP, metadata stripped), captioned "DORIS D2 septic tank, 2,400 mm long and 790 mm high to the lid top". Management confirmed the 790 mm height and decided to remove the Gemini sparkle mark, which was painted out with the background.
  - **Technical team (Update 2):** 300 mm clearance on every side, soft slings, temporary wedges while filling, water and backfill in stages of 25, 50, 75 and 100% in every chamber, no vehicles over the tank, 3 inch (75 mm) pipe, the final pipe connection at step 7 when the backfill reaches pipe level, and no riser extensions, so the pit is not dug deeper than D.
  - **Management (Update 4):** "PCC (plain cement concrete) bed, 100 mm thick", with no mix named; backfill of sand, M-sand, soft stone-free soil or washed 6–12 mm aggregate ("Never" says "large stones"); no marked connections, invert levels or vent; H is the height to the lid top (D2 790 mm; D3 and D1: ask DORIS). The D Series size list keeps the `lib/products.ts` diameters.
  - **Distances:** wells and boundary use the KMBR 2019 rule 75(2)(iv) wording (7.5 m and 1.2 m) and the panchayat note. There is no distance from the house: step 1 uses the IS 2470 (Part 1):1985 clause 3.3.1 wording, and no figure is given. Wet or coastal sites is general practice citing IS 2470 clauses 3.1.1 and 3.3.1, with no DORIS-specific claim.
  - **Sources:** KMBR 2019 rule 75(2)(iv); IS 2470 (Part 1):1985 clauses 3.1.1 and 3.3.1; the D Series product page. No warranty, guarantee, ISO, price or competitor text.
  - **Malayalam summary:** built from the draft's own Malayalam; Management confirmed it as reviewed.
  - **Links:** a footer Quick Links item "How to install a septic tank", with the other guides. The D Series size table has an installation-guide footnote, the septic size guide links to it, and the district pages list it automatically. At release there was also a header menu item, with the desktop header row moved to 1024 px (`lg`) to fit it; PR #48 removed both (below).
  - **Sitemap:** 28 to 29 URLs. **Tests:** a GEO-054 case in `tests/contact-tracking.test.mjs` (page type `guide`, fixed values). No structured data, GTM or GA4 changes.

  Before merge, npm lint and build passed, the analytics tests passed 14/14 and the Malayalam data tests 8/8. A local production smoke test checked all 29 sitemap URLs (200, matching canonicals), the nine guide images, the Update 2 and 4 wording, and the absence of ◆, vent, marked-connection, invert and loose well wording. Other pages matched the live site apart from the new header link and the Production-only Google review buttons. The header kept to one line at 1024, 1280, 1366, 1440 and 1920 px, at the top and when scrolled, and on `/ml` pages; the mobile menu showed the label on one line at 768 and 375 px. The last Preview, [`dpl_CG2mH9J3ZZtBagodu5pedNYvFxy5`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CG2mH9J3ZZtBagodu5pedNYvFxy5), built Ready and stayed protected; it was not opened in a browser.

  With approval in the Codex chat ("Yes, release both"), PR #43 merged into `main` at `e06cbf4`, after PR #44, and Vercel assigned the public domain to Production deployment [`dpl_3hgnqDJy5u38vfy2H8wWcRVGrvBk`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3hgnqDJy5u38vfy2H8wWcRVGrvBk). On the live site, all 29 sitemap URLs returned 200 with matching canonicals, the guide's text, images, links and header link were present, the live D2 photo matched the released file, `robots.txt` and the Google ownership file returned 200, and the apex redirected (308) to `www` with the path kept. No rollback was needed. [Previous deployment at `e59bdcd`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/6GiGdtfSDcWH1QKLUW8JqA6MPCmN)

  **Header link removed on December 17, 2026.** The header placement had been relayed as the owner's decision (brief Update 2). The owner then asked in the Codex chat for the guide to be treated like the other guides, with a quick link in the footer and no header menu item. [PR #48](https://github.com/hasanulb/doris/pull/48) restored `components/site-header.tsx` to its state before GEO-054 (as at `36e6034`): no guide link, and the desktop menu from 768 px (`md`) again. The footer quick link and the guide's other links are unchanged. Before merge, npm lint and build passed, and a local check showed the header back to Home, About, Products, Features, Contact and Enquire on one line at 768 px, with the footer link in place. With approval in the Codex chat ("Yes, release #48"), PR #48 merged into `main` at `fbfaf7d`, and Vercel assigned the public domain to Production deployment [`dpl_APNWiS5TrwdaSxXvVvFE3Spnou73`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/APNWiS5TrwdaSxXvVvFE3Spnou73). On the live site, all 29 sitemap URLs returned 200 with matching canonicals, none had the header link and all had the footer quick link; `robots.txt` and the Google ownership file returned 200. No rollback was needed. [Previous deployment at `606f7bb`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/FdRpB52dZELMygNvk68H1dHrBSi1)

## GEO-055 · Malayalam Hoppy card overflow

- **Released on December 17, 2026.** During the GEO-054 header check, `/ml/products/septic-tank` scrolled sideways: 1,076 px wide in a 1,024 px window and 387 px in a 375 px window, already on Production before GEO-054. Management approved the fix ("Yes, send it"); brief `growth/GEO-055/GEO-055_ml_septic_overflow_brief.md`. Built in [PR #44](https://github.com/hasanulb/doris/pull/44):
  - **Cause:** the Malayalam Hoppy tip card (`aside.geo031-panel`) placed Hoppy's picture and the text side by side, and the text column's default minimum width let the word "അളവുകൾക്കിടയിലാണെങ്കിൽ" push past the card.
  - **Fix** (`app/ml/products/[slug]/page.tsx`, Malayalam template only): Management asked for Hoppy's picture above the text, so the card is now a stack and the text column is `w-full min-w-0 break-words`. All nine `/ml/products/<slug>` pages use it. No text changes; the English template is untouched.
  - **Accepted:** in windows 1,024–1,130 px wide, where the card is the narrowest of three columns, that one word still breaks mid-word. Management chose to leave it.

  Before merge, npm lint and build passed. 18 product pages (nine `/ml/` and nine English) at 375, 768, 1024 and 1440 px: before, 2 of 72 overflowed, both on the septic page; after, 0 of 72. All 28 sitemap URLs returned 200 with matching canonicals, and other pages matched the live site apart from the Google review buttons. The Preview [`dpl_5SYTPC4HJk8jZdnK2jX3sTLhcu4S`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5SYTPC4HJk8jZdnK2jX3sTLhcu4S) built Ready and stayed protected.

  With approval in the Codex chat ("Yes, release both"), PR #44 merged into `main` at `e59bdcd`, and Vercel assigned the public domain to Production deployment [`dpl_6GiGdtfSDcWH1QKLUW8JqA6MPCmN`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/6GiGdtfSDcWH1QKLUW8JqA6MPCmN); the live page showed the stacked card. After GEO-054 went live, the nine `/ml/products/<slug>` pages, `/products/septic-tank` and the new guide showed no sideways scrolling at 375, 768, 1024 and 1440 px. No rollback was needed. [Previous deployment at `36e6034`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/C1XCc1c41whsp4YDTdA3WUzFEWa1)

## GEO-053 · Premium tank claims and the 2-layer 5,000 L size

- **Released on December 17, 2026.** The AI Digital Growth Manager specified GEO-053 (`growth/GEO-053/GEO-053_claims_and_2layer_size_spec.md`). On 17 December 2026 the owner confirmed the claims, as reported (evidence label REPORTED):
  - 100% virgin, food-grade material is certified;
  - Premium 2 and 3 Layer tanks have a 10-year replacement guarantee;
  - the ISO 9001:2015 certificate has been renewed;
  - Black and Blue 2 Layer 5,000 L tanks are 1,850 × 2,000 mm. This closes gate G6.

  The owner then confirmed the claims cover "all colours", including Yellow 3 Layer and Brown 2 Layer. The owner's "all approved" closed gate C5, the Malayalam wording. Built in [PR #42](https://github.com/hasanulb/doris/pull/42):
  - **Premium 3 Layer White, 2 Layer Black and 2 Layer Blue pages:**
    - "Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer." in the description and key features;
    - "10-year replacement guarantee. Terms are on the DORIS guarantee card." in the key features;
    - "DORIS is an ISO 9001:2015 certified company." in the material section;
    - the same wording on the three `/ml/` pages, from spec section 4;
    - the separate "UV-stabilised exterior" feature was removed from Black and Blue.
  - **Unchanged products:** Easy Clean keeps its 10-year limited warranty wording. Cool Tank, 4 Layer Foam, Capsule and the septic tanks carry none of these claims.
  - **Homepage:**
    - the warranty card adds "Premium 2 and 3 Layer tanks have a 10-year replacement guarantee. Terms are on each tank’s guarantee card.";
    - Why DORIS adds the ISO line.
  - **2-layer 5,000 L size:** a 1,850 × 2,000 mm table on the Black and Blue pages (English and Malayalam), and in the 5,000 L guide in place of "Ask DORIS".
  - **5,000 L guide:**
    - "All DORIS Premium 2 and 3 layer tanks, in every colour, are moulded from 100% virgin, food-grade LLDPE and carry a 10-year replacement guarantee." with the guarantee-card sentence;
    - two AI-rendered size diagrams (1200 px WebP, metadata stripped), captioned "Size diagram (illustration)";
    - the size FAQ covers both versions;
    - a new source line;
    - "Last reviewed 17 December 2026". The Malayalam summary is unchanged.
  - **LLDPE guide:** "makes no ISI or ISO claim" now reads "makes no ISI claim. ISO 9001 certifies a company’s quality management system; it is not a product standard like IS 12701."
  - **Tests:** `tests/products-ml.test.mjs` allows the claims on the three Premium products only, bans price and rating claims everywhere, keeps the Easy Clean limited-warranty wording, and checks that no other product mentions a warranty or guarantee (8/8).
  - **Not changed:** no structured data, sitemap, canonical, GTM or GA4 changes.

  Before merge, npm lint and build passed, and a local production smoke test passed with 0 failures:
  - all 28 sitemap URLs returned 200 with matching canonicals;
  - the claims appeared only on the three Premium pages and their `/ml/` versions;
  - the size tables, diagrams and new lines were present.

  The Preview [`dpl_AyuraXNCGc16YdMsrFuKCoHWo8cg`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/AyuraXNCGc16YdMsrFuKCoHWo8cg) built Ready and stayed protected. Its pages were not checked in a browser, because no signed-in Vercel session was available and no bypass secret was created.

  With approval, PR #42 merged into `main` at `d941659`, and Vercel assigned the public domain to Production deployment [`dpl_9hbyZuzDXsjP23kBbdcvk2C8QH7P`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/9hbyZuzDXsjP23kBbdcvk2C8QH7P). On the live site, the same smoke test passed with 0 failures. `robots.txt`, `sitemap.xml` and the Google ownership file matched `main`. The analytics test was not rerun: the release changed only content.

  Gate C4 is still open: see the pending table. No rollback was needed. [Previous deployment at `0b2330c`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DkjXPENCdi6xpLVSR8LdscUtTkNZ)

## GEO-049 · 5,000 litre water tank guide

- **Released on December 16, 2026.** The AI Digital Growth Manager specified GEO-049 (`growth/GEO-049/GEO-049_guide_spec.md`), with facts from the Sales answers of 16 December 2026 and `lib/products.ts`. Management approved showing the 5,000 L prices in this guide (including GST, with free delivery), the photos (gate G4) and the Malayalam summary (gate G5). The work was built and reviewed in [PR #39](https://github.com/hasanulb/doris/pull/39) and [PR #40](https://github.com/hasanulb/doris/pull/40):
  - **Page:** [5,000 litre water tank: price, size and who it suits](https://www.dorisglobal.com/guides/5000-litre-water-tank). It covers how many people the tank serves (IS 1172 figures), size and weight, one tank or two, uses, colours and layers, prices, free delivery from Ernakulam to Kasaragod, two delivery photos (Nilambur and Manjeri), the FAQs and a Malayalam summary. At release the 2-layer outside size said "Ask DORIS" (gate G6 open) and the guide made no ISO, food-grade, certification or warranty claim; GEO-053 changed both (below). The only oil or chemical text is "call DORIS first". It shows "Last reviewed 16 December 2026".
  - **Prices:** ₹39,500 (3 layer, White or Yellow), ₹34,500 (2 layer, Black) and ₹35,500 (2 layer, Blue or Brown), including GST. The approval covers this guide only; product-page prices and Offer structured data need their own approval.
  - **Structured data:** Article, Organization, BreadcrumbList and FAQPage, as on the other guides. There is no Product or Offer markup; FAQ 5 carries the prices as plain text, as the Growth Manager decided.
  - **Template:** the guide template gains an optional image block, a per-guide reviewed date and an optional Malayalam summary. The four earlier guides are unchanged.
  - **Links and sitemap:** one line linking to the guide under the size list on the White 3 Layer, Black 2 Layer and Blue 2 Layer pages and in the 1,000 L guide, a footer link "5,000 L tank guide", and a guide card on the district pages. The sitemap grows from 27 to 28 URLs.
  - **Analytics:** page type `guide` with the existing fixed values. `tests/contact-tracking.test.mjs` adds a GEO-049 test.

  Before merge, npm lint and build passed, and the unit tests passed (analytics 13/13, Malayalam data 4/4). A smoke test confirmed every string and table cell from the spec on the page, and that the other guides and product pages were unchanged apart from the approved link lines. A local production build with `DORIS_GTM_ID` ran in an isolated browser with GTM and Google requests stubbed: nothing was pushed before consent, and with consent the page sent one clean page view and each of its 7 contact links pushed one `guide` event, with no numbers or prices in the dataLayer.

  Gate G5 was still open when PR #39 was approved, so the Malayalam summary was removed before merge, and the final Preview [`dpl_7awmEX5cx95uTXSVVjfG46JWiD5g`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/7awmEX5cx95uTXSVVjfG46JWiD5g) from `b2c1e24` was checked without it. With approval, PR #39 merged into `main` at `53c499c`, and Vercel assigned the public domain to Production deployment [`dpl_3MWL9Wp7ospm71RNPpu9RLcXkkFS`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3MWL9Wp7ospm71RNPpu9RLcXkkFS). On the live site:
  - All 28 sitemap URLs returned 200 with matching canonicals and the footer guide link.
  - The guide matched the spec, and the other pages changed only by the approved link lines and guide card. `robots.txt` and the Google ownership file were unchanged.
  - **Consent flows, with GTM and Google requests stubbed:** the test browser's granted consent was cleared from `/robots.txt` before the page loaded and restored afterwards, so no real hits were sent. Before consent, nothing was pushed and GTM did not load. With consent, the page sent one clean page view and each of the 7 contact links pushed one `guide` / `(none)` event.

  Management then closed gate G5. PR #40 added the approved summary, checked on Preview [`dpl_CQQUmNwTRjze9hkBLHesJUEifd97`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/CQQUmNwTRjze9hkBLHesJUEifd97) from `2b65302`. With approval, it merged into `main` at `0b2330c`, and Vercel assigned the public domain to Production deployment [`dpl_DkjXPENCdi6xpLVSR8LdscUtTkNZ`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DkjXPENCdi6xpLVSR8LdscUtTkNZ). On the live site the guide differed from the PR #39 release only by the Malayalam section, and all 28 sitemap URLs returned 200.

  No rollback was needed. [Previous deployment at `4775576`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5kvb7rvEzG5NyZjTcLwNkAUiwj3v)

## GEO-044 · Kozhikode district page

- **Released on December 15, 2026.** The AI Digital Growth Manager specified the Kozhikode page (`growth/GEO-044/GEO-044_kozhikode_page_spec.md`), and DORIS Management approved the dealer list, the photos and the Malayalam summary. The work was built and reviewed in [PR #37](https://github.com/hasanulb/doris/pull/37):
  - **Page:** [Water tanks in Kozhikode](https://www.dorisglobal.com/water-tanks/kozhikode). It uses a dealer-led layout: where to buy first, then direct delivery, photos at dealer shops, the products, the guides, the FAQs, a Malayalam summary and the enquiry form with Kozhikode pre-selected. JSON-LD is Organization and BreadcrumbList, with the breadcrumb Home › Products › Kozhikode as decided by the Growth Manager. `/water-tanks`, Kannur and Kasaragod return 404.
  - **Delivery and installation:** direct factory delivery to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni (owner, GEO-038). DORIS does not install in Kozhikode district, and the page says so; there is no installation section.
  - **Dealers:** 40 dealers under 29 towns, 34 of them with a Call link, and no Maps links or stock claims (`lib/district-dealers.ts`). Each matches its GEO-040 register row, where column R records that all 40 agreed to be listed (reported by Management, 15 December 2026). The page uses the display spellings Vadakara and Narikkuni, as the Growth Manager decided; the register keeps its own spellings.
  - **Photos:** 3 Management-supplied dealer shop photos in `public/images/district/kozhikode`, resized and re-encoded without metadata, with both scooter number plates blurred. The tank band in the photos shows an ISO logo; the page text makes no ISO claim.
  - **Layout change:** `lib/districts.ts` gains an optional `dealerLed` field and an optional septic photo. The Malappuram page is unchanged.
  - **Links and sitemap:** a footer link "Water tanks in Kozhikode" on every page. The sitemap grows from 26 to 27 URLs.
  - **Analytics:** the same fixed values as Malappuram, with no new parameters. `tests/contact-tracking.test.mjs` adds a Kozhikode test.

  Before merge, npm lint and build passed, and the analytics unit tests passed (12/12). The district-specific copy is 75% different from the Malappuram page. A local production build with `DORIS_GTM_ID` ran in an isolated browser with GTM and Google requests stubbed: nothing was pushed before consent, and with consent each of the 45 contact links pushed one fixed-value event and the form sent district `kozhikode`, with no personal data. The final protected Preview, [`dpl_3iidZkdnV31zQ1BfQqqXJMGJHG2K`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3iidZkdnV31zQ1BfQqqXJMGJHG2K) from `ae653f7`, passed the sitemap, canonical, dealer and 404 checks, and its Malappuram page matched Production.

  With approval, PR #37 merged into `main` at `ad03da6`, and Vercel assigned the public domain to Production deployment [`dpl_3wrMJatxyTTZRHSuVFH93PW9k1pD`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3wrMJatxyTTZRHSuVFH93PW9k1pD). On the live site:
  - All 27 sitemap URLs returned 200 with matching canonicals and both footer district links.
  - The page showed 40 dealers in 29 towns, 34 Call links and all 3 photos, with the approved title, description, Malayalam summary and spellings. The Malappuram page was unchanged.
  - `/water-tanks`, `/water-tanks/kannur`, `/water-tanks/kasaragod` and `/ml` returned 404, and `robots.txt` and the Google ownership file were unchanged.
  - **Consent flows, with GTM and Google requests stubbed:** the test browser's granted consent was cleared from `/robots.txt` before the page loaded and restored afterwards, so no real hits were sent. Before consent, nothing was pushed and GTM did not load. With consent, each of the 45 contact links pushed one event with page type `district` and product `(none)`, and the form pushed `whatsapp_form` / `district_cta` / `kozhikode`. No names, numbers, message text or URLs reached the dataLayer.

  No rollback was needed. [Previous deployment at `e5139c8`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/HES9kED7KwDxxrs2Cx2Ko5W3Vsje)

## GEO-045 · Directory listing sources

- **Released on December 15, 2026.** The AI Digital Growth Manager specified GEO-045 so that visits from business directory listings are attributed to those directories. The work was built and reviewed in [PR #32](https://github.com/hasanulb/doris/pull/32):
  - **Referrers:** seven hosts were added to the approved referrer list in `lib/analytics.ts`. `justdial.com` and `www.justdial.com` give `justdial`; `indiamart.com`, `www.indiamart.com`, `m.indiamart.com` and `dir.indiamart.com` give `indiamart`; `maps.apple.com` gives `apple_maps`. All three use medium `referral`, and only the referrer's origin is kept.
  - **Tagged links:** listing links tagged `utm_source=<source>&utm_medium=referral&utm_campaign=geo-2027` resolve to the same values. Unknown sources, duplicated parameters and look-alike hosts still give `(direct)` / `(none)` / `(not set)`.
  - **Docs and tests:** [`docs/GEO-037-gtm-ga4.md`](docs/GEO-037-gtm-ga4.md) lists every allowed attribution value. `tests/contact-tracking.test.mjs` adds a GEO-045 test.

  Before merge, the branch was rebased onto `a31d6f0` without conflicts. npm lint and build passed, and the unit tests passed (analytics 11/11, Malayalam data 4/4). A local production build with `DORIS_GTM_ID` ran in an isolated browser with GTM and Google requests stubbed:
  - Before consent, nothing was pushed and GTM did not load.
  - Tagged Justdial, IndiaMART and Apple Maps links gave the right source, `referral` and `geo-2027` on a product listing, the district page and a Malayalam page.
  - An unknown source and a duplicated source fell back to `(direct)`.
  - No query string or test personal data reached the dataLayer.

  A real directory referrer cannot be simulated in a browser, because the site reads it when the page loads. The unit test covers that path, and the new hosts were confirmed in the client bundle. The final protected Preview, [`dpl_5TwR9bRuK3DzGjko6PqpodCT87e5`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/5TwR9bRuK3DzGjko6PqpodCT87e5) from `bfd6f8a`, passed the sitemap, canonical, hreflang and page checks.

  With approval, PR #32 merged into `main` at `33fdf87`, and Vercel assigned the public domain to Production deployment [`dpl_AWXvtmvZvEW8Uq4CKwZumy23Upuh`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/AWXvtmvZvEW8Uq4CKwZumy23Upuh). On the live site:
  - All 26 sitemap URLs returned 200 with matching canonicals and the footer link, and hreflang was present on all 18 product pages.
  - The Malappuram and Malayalam pages were unchanged, and the other paths still returned 404.
  - Trailing-slash redirects kept the query string, and `robots.txt` and the Google ownership file were unchanged.
  - The live client bundle contained the new hosts.
  - **Consent flows, with GTM and Google requests stubbed:** on `/products` with a tagged Justdial link, nothing was pushed before consent. With consent, the setup push carried `justdial` / `referral` / `geo-2027` and a page location without the query, and each of the 8 contact links pushed one event with no contact details. Consent was then declined, and no real hits were sent.

  No rollback was needed. [Previous deployment at `a31d6f0`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/g5apoWAPhEP7sfMTSK4hgtcsPHmz)

## GEO-044 · Malappuram district page

- **Released on December 15, 2026.** The AI Digital Growth Manager specified GEO-044, and DORIS Management approved the page text, the photos and the dealer list. The work was built and reviewed in [PR #33](https://github.com/hasanulb/doris/pull/33):
  - **Page:** [Water tanks in Malappuram](https://www.dorisglobal.com/water-tanks/malappuram). It covers factory delivery and installation from Manjeri, where to buy, photos of installations, the Manjeri factory and deliveries, the products, the guides, the FAQs, a Malayalam summary and the enquiry form. JSON-LD is Organization and BreadcrumbList. `/water-tanks` and any other district return 404.
  - **Dealers:** 34 dealers listed under 28 towns, 31 of them with a Call link (`lib/district-dealers.ts`). On 15 December 2026 Management confirmed in chat that all 34 dealers agreed to be listed, and approved publishing the Hyper Enterprises MD number. The dealer register records this in columns S and T. Sales will keep the individual WhatsApp replies on file; that does not block the release.
  - **Photos:** 7 Management-supplied photos in `public/images/district/malappuram`. Only the vehicle number plate on the road photo is blurred, as Management decided.
  - **Links and sitemap:** a footer link "Water tanks in Malappuram" on every page. The sitemap grows from 16 to 17 URLs.
  - **Analytics:** the page is in the consent-gated page list. Contact clicks carry page type `district` and product `(none)`. Dealer Call links use method `dealer_phone` and placement `district_dealer`, and the closing buttons use `district_cta`. Dealer names and numbers never reach the dataLayer. `tests/contact-tracking.test.mjs` adds a district test.

  Before merge, npm lint and build passed, the analytics unit tests passed, and a smoke test checked the page text, dealers, photos and links. The final protected Preview, [`dpl_3GEd2yfzAWAwk2DTSdjsk4y4uva5`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/3GEd2yfzAWAwk2DTSdjsk4y4uva5) from `602f633`, passed every check.

  With approval, PR #33 merged into `main` at `6c1fbb7`, and Vercel assigned the public domain to Production deployment [`dpl_8uuqTUr8CveBH4MHdnQayXZByRge`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8uuqTUr8CveBH4MHdnQayXZByRge). On the live site:
  - All 17 sitemap URLs returned 200 with matching canonicals, and each had the footer link.
  - The page showed 34 dealers in 28 towns, including Hyper Enterprises, 31 Call links and all 7 photos, with the approved meta description and no noindex header.
  - `/water-tanks`, `/water-tanks/kozhikode` and `/water-tanks/Malappuram` returned 404. Trailing-slash redirects kept the query string. `robots.txt` and the Google ownership file matched `main` byte for byte.
  - **Consent flows, with GTM and Google requests stubbed:** before consent, nothing was pushed and GTM did not load. With consent, all 42 contact links each pushed one event with the six fixed keys and page type `district`. No phone number, dealer name or query string reached the dataLayer. Consent was then declined. The test browser already held a granted consent, so the first page loaded before the stubs (`/privacy`) sent one real page view.

  No rollback was needed. [Previous deployment at `0961509`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/DbrezeZJ9bKKRYASFe4ponPpbSSh)

## GEO-048 · Malayalam product pages

- **Released on December 15, 2026.** The AI Digital Growth Manager specified GEO-048, and DORIS Management approved the Malayalam text (review document revision 18). The work was built and reviewed in [PR #34](https://github.com/hasanulb/doris/pull/34):
  - **Pages:** nine statically generated pages at `/ml/products/<same slug as English>`, for example [DORIS Easy Clean 5 Layer in Malayalam](https://www.dorisglobal.com/ml/products/easy-clean-tank). `lib/products-ml.ts` is generated from the approved document, so the wording is exact. Each page has the summary, best for, key features, Hoppy's tip and the sizes; Easy Clean adds how it works, the five layers, the warranty and the FAQs, and Cool Tank adds its four layers. The images are the English pages' images. Any other `/ml/` path returns 404.
  - **Buttons:** Call (`phone`) and WhatsApp (`whatsapp_chat`), both with placement `product_hero`.
  - **Search:** each page has a self canonical. All 18 English and Malayalam product pages carry reciprocal hreflang (`en`, `ml`, and `x-default` pointing to English) and a plain language-switch link. The Malayalam pages carry BreadcrumbList only, with no Product entity, rating, offers or ISO claim. The sitemap grows from 17 to 26 URLs.
  - **Analytics:** `/ml/products/<slug>` reports page type `product` with the same slug as the English page. There are no new parameters.
  - **Tests:** `tests/products-ml.test.mjs` checks every size number against `lib/products.ts`, the absence of price, ISO and rating claims, and the Easy Clean warranty wording. `tests/contact-tracking.test.mjs` adds a Malayalam path test.
  - **Known limits:** the site has one root layout with `<html lang="en">`, so the Malayalam content is marked `lang="ml"` on its wrapper. The shared header and footer, the "Home / Products" breadcrumb, image alt text, the labels inside the Easy Clean illustration and the material details stay in English, because no Malayalam was approved for them.

  Before merge, the branch was rebased onto the GEO-044 release. npm lint and build passed, and the unit tests passed (analytics 10/10, Malayalam data 4/4). A smoke test confirmed every approved string, title and description on its page, and that the English product pages were unchanged apart from the switch link. The final protected Preview, [`dpl_29NtasLh6iGW3RKbx14mzh34TCBW`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/29NtasLh6iGW3RKbx14mzh34TCBW) from `ac2676b`, passed every check.

  With approval, PR #34 merged into `main` at `291a496`, and Vercel assigned the public domain to Production deployment [`dpl_4MVfvyw8gvpnb4fLfCpxviDRP6wY`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/4MVfvyw8gvpnb4fLfCpxviDRP6wY). On the live site:
  - All 26 sitemap URLs returned 200 with matching canonicals and the footer link.
  - Hreflang and the switch link were correct on all 18 product pages. The nine Malayalam pages matched the validated build byte for byte, and the Malappuram page matched the GEO-044 release.
  - The other `/ml/` paths returned 404, trailing-slash redirects kept the query string, and `robots.txt` and the Google ownership file were unchanged.
  - **Consent flows, with GTM and Google requests stubbed:** before consent, nothing was pushed and GTM did not load. With consent, the Malayalam Easy Clean page pushed one page view with its clean URL and Malayalam title, and each of its 8 contact links pushed one event as `product` / `easy-clean-tank`, with no contact details or query string. Consent was then declined, and no real hits were sent.

  No rollback was needed. [Previous deployment at `6c1fbb7`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/8uuqTUr8CveBH4MHdnQayXZByRge)

## Pending and deferred

| Item | Status and next dependency |
| --- | --- |
| Permanent Cool Tank photo | **Released on December 13, 2026.** The Management-supplied photo is live on the [product page](https://www.dorisglobal.com/products/cool-tank) and [catalog](https://www.dorisglobal.com/products) through PR #20. |
| Real WhatsApp enquiry test | Send one genuine enquiry from a phone through the live form and confirm that it arrives on the DORIS WhatsApp number with the name, town, district and phone number. |
| GEO-037 key event | GTM version 5 and the five GA4 custom dimensions are live, and Management approved the key event. The scheduled task "geo-037-ga4-key-event" marks `doris_contact_click` as a key event once it first appears under Recent events, and reports if nothing arrives by January 14, 2027. Then confirm the five dimensions show values in reports. |
| ISO 9001:2015 recertification | Renewed, as the owner reported on 17 December 2026. The previous LMS certificate was IN121459A, with a recertification date of February 10, 2026. Since GEO-053 the site says "DORIS is an ISO 9001:2015 certified company" on the homepage and the three Premium product pages. Record the renewed certificate number, issuer and validity under GEO-053 gate C4. |
| Page-level Search Console review | In progress. On 14 December 2026, indexing was requested for the 10 URLs that were not indexed: the homepage, the four guides, and the Black 2 Layer, Blue 2 Layer, 4 Layer Foam, D Series septic and Capsule pages. The other six sitemap URLs were already indexed. Recheck all 16 URLs and the Google-selected canonicals around 21 and 28 December 2026. |
| Search Console for the new pages | Done on 17 December 2026, with Management's approval ("Yes, request them"), as reported by the AI Digital Growth Manager (evidence label REPORTED). The sitemap, which lists 29 URLs, was resubmitted, and Search Console reported "Sitemap submitted successfully". URL inspection showed "URL is on Google: Page is indexed" for `/water-tanks/malappuram`, `/water-tanks/kozhikode` and the nine `/ml/products/<slug>` pages, so no indexing requests were made for them. `/guides/septic-tank-installation-guide` (GEO-054) was not on Google ("URL is unknown to Google"); indexing was requested ("Yes, request it"), and Search Console reported "Indexing requested: URL was added to a priority crawl queue". Check it is indexed with its canonical around 24 December 2026. `/guides/5000-litre-water-tank` is already indexed: on 16 December 2026, URL inspection reported "Submitted and indexed" (mobile crawl at 10:56 UTC, Google-selected canonical matches), which may predate the Malayalam summary and the GEO-053 changes. A recrawl of it is optional. |
| Search Console for the GEO-051 pages | Indexing requested on December 18, 2026, with Management's approval ("Yes, request indexing"), as reported by the AI Digital Growth Manager (evidence label REPORTED). Before the request, URL inspection in the `https://www.dorisglobal.com/` property showed "URL is not on Google: URL is unknown to Google" for `/guides/water-tank-price-list`, `/water-tanks/kannur` and `/water-tanks/kasaragod`. Search Console confirmed "Indexing requested" for each. Not yet verified as indexed: re-inspect all three, and their Google-selected canonicals, around December 25, 2026. The Growth Manager wants the price list indexed by early January 2027. The sitemap (32 URLs) was not resubmitted. |
| Search Console for the GEO-051 guides | Indexing requested on December 19, 2026, with Management's approval ("all three are merged, check and request indexing"), as reported by the AI Digital Growth Manager (evidence label REPORTED). Before the request, each URL returned 200 with a self canonical and no noindex, and was in the live sitemap (35 URLs). URL inspection showed "URL is not on Google: URL is unknown to Google" for `/guides/which-water-tank-to-buy`, `/guides/plastic-vs-concrete-septic-tank` and `/guides/self-cleaning-water-tank`. Search Console confirmed "Indexing requested" for each. Not yet verified as indexed: re-inspect all three, and their Google-selected canonicals, around December 26, 2026. The sitemap was not resubmitted. |
| Search Console and results for GEO-057 | Indexing requested on December 20, 2026, with Management's approval ("Yes, request indexing"), reported by the AI Digital Growth Manager (VERIFIED by the Growth Manager in Search Console URL inspection, property `https://www.dorisglobal.com/`). "Indexing requested" was confirmed for ten URLs: `/guides/water-tank-price-list`, `/guides/1000-litre-water-tank-size-guide`, `/guides/septic-tank-size-guide`, `/guides/plastic-vs-concrete-septic-tank`, `/guides/what-is-lldpe-water-tank`, `/`, `/products`, `/products/capsule-tank`, `/products/septic-tank` and `/products/septic-tank-ug-series`. All ten were already indexed. Not requested: the five product pages where only the h1 changed (overhead, Black, Blue, Cool Tank, 4 Layer Foam). Next: re-inspect around December 27, 2026, and read impressions for the 50 study terms at 4 and 8 weeks (about January 17 and February 14, 2027), each with Management's approval. Noted in passing, before this release (crawls of December 19): the Capsule, D Series and UG Series pages show "Product snippets: 1 invalid item" (no `offers`, `review` or `aggregateRating`), the offers markup item already out of scope. |
| Search Console for GEO-058 | Partly done, as reported by the AI Digital Growth Manager (REPORTED), with Management's approval ("Yes, run them"). On December 20, 2026, the live test of `/products/capsule-tank` showed valid Product snippets, Merchant listings and Breadcrumbs items, with only optional fields missing. "Validate fix" was started on the Product snippets issue for its five affected pages. Still open: indexing requests for the nine `/products/<slug>` pages, which were blocked by "Quota exceeded" on December 20 (0 of 9 made); retry from December 21. Read the validation result around December 27, 2026, and check the Product snippets and Merchant listings reports. |
| Search Console for GEO-060 | Open. After the December 20, 2026 release, request indexing for `/guides/500-litre-water-tank` and `/guides/2000-litre-water-tank` (Growth Manager, with Management's approval), then check both are indexed with their canonicals about a week later. These are in addition to the nine GEO-058 product page requests, so mind the daily quota. |
| Search Console for GEO-061 | Open. After the December 20, 2026 release, request indexing for `/guides/plastic-vs-steel-water-tank` (Growth Manager, with Management's approval), then check it is indexed with its canonical about a week later. It shares the daily quota with the GEO-058 and GEO-060 requests. |
| Search Console for GEO-065 | Open. After the December 21, 2026 release: run Google's Rich Results Test on two product pages, request indexing with Management's approval (sharing the daily quota with the GEO-058, GEO-060 and GEO-061 requests), and recheck the Merchant listings report about a week later. Expected: `availability` no longer listed; `shippingDetails` and `hasMerchantReturnPolicy` remain as non-critical, out of scope until DORIS publishes a return policy and delivery terms that fit Google's format. |
| Search Console for GEO-067 | Open. After the December 21, 2026 release, request indexing for `/septic-tanks`, `/products/septic-tank`, `/products/septic-tank-ug-series` and the four district pages (Growth Manager, with Management's approval), sharing the daily quota with the other pending requests. Record the GEO-066 Search Console baseline, then review septic queries after four weeks (around January 18, 2027) before deciding on separate septic pages per district. |
| Search Console for GEO-068 and GEO-069 | Open. After the December 22, 2026 release, request indexing for `/guides/septic-tank-design` and re-indexing of `/guides/septic-tank-installation-guide` (Growth Manager, with Management's approval), sharing the daily quota with the other pending requests, then check both are indexed with their canonicals about a week later. |
| Search Console for GEO-072 | Partly done, two of four, under Management's approval "Yes, request indexing" to the Growth Manager (REPORTED). On December 29, 2026, after PR #77, "Indexing requested" was shown for `/water-tanks/kerala` (unknown to Google before) and `/guides/water-tank-price-list` (already indexed). **Not requested yet:** `/septic-tanks` was refused with "Quota exceeded", and `/` was not attempted; both are already indexed. The Growth Manager will submit these two when the quota resets and inspect all four again about January 2, 2027. PR #78 changed layout only and needs no request. |
| Malayalam summary on `/water-tanks/kerala` | Open. Needs a native read, confirmed by Management; the text is already public. |
| Cool Tank sizes on its product page | **Released on December 20, 2026** as GEO-059 (PR #65). The Malayalam line reuses a heading and number form that were already approved and live, and Management approved the line itself with the ticket. No new Malayalam text or native check was needed, which corrects the GEO-058 section 8 wording. Open: the Growth Manager's live check, and an indexing request for `/products/cool-tank`, which needs Management's approval. |
| GEO-053 gate C4 · claim documents | Open. The owner reports that the food-grade test certificate, the Premium guarantee card and the renewed ISO 9001:2015 certificate are renewed and in hand, with physical copies to follow. Record each document's issuer, number, date and scope (and the ISO certificate's validity) here. The claims went live on December 17, 2026 on the owner's approval before these were on file. |
| Malayalam page follow-ups | Optional: a full `<html lang="ml">` would need the routes split into route groups with separate root layouts. Malayalam for the header, footer, breadcrumb, alt text and material details needs approved text first. |
| GEO-045 listing links | Released. Directory listings that link to the website should use the tagged link format in [`docs/GEO-037-gtm-ga4.md`](docs/GEO-037-gtm-ga4.md) where the directory allows it. Check that the three sources appear in GA4 reports once listing traffic arrives. |
| Next growth brief | Awaiting prioritized scope from the Digital Growth Manager and implementation approval from management. Candidate areas include verified product information and structured data, local business visibility, AI crawler accessibility, and genuine customer reviews. PRs #20 and #21 released the product information, structured data and homepage work. |
