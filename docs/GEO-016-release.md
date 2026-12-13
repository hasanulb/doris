# GEO-016 · Release and rollback

## Gates

1. Keep `GOOGLE_REVIEWS_ENABLED=false` for Preview and Development. Enable it only in an approved, verified Production release. The public read and write links target the same Doris Water Tanks listing. Management confirmed deletion of the previously exposed API key.
2. The DORIS-owned `doris-website-reviews` database was provisioned on Upstash Free in Google Cloud Virginia (`us-east4`), near Vercel's `iad1` functions. No payment method was added. Evaluate Free inactivity risk before activation.
3. Use the global pricing baseline until Google confirms India SKU eligibility. Publish the approved privacy wording and Google Reviews Terms at `/privacy` and verify both with live fetching still disabled.
4. Verify the exact release commit in protected Preview before merging. Record the known-good deployment and the notice-only Production deployment. Enable review fetching only in Production after verifying the notices and Redis checkpoint. If activation fails, roll back to the verified notice-only deployment and reset the Production flag.

## Production federation

- Google Cloud project `doris-website-reviews` (`411057803533`). The pool is `doris-vercel` and the OIDC provider is `vercel-production`.
- Issuer `https://oidc.vercel.com/bmartbuildcollp-8606s-projects`. Allowed JWT audience `https://vercel.com/bmartbuildcollp-8606s-projects`. The STS request uses the canonical Google provider resource as its exchange audience.
- Map `google.subject=assertion.project_id`. Reject tokens unless `assertion.owner_id == 'team_qGsouvfzrXHLdxF6GvtBTJgc'`, `assertion.project_id == 'prj_q5wsF2zLXKtQ45mywMG0HDkdBDNO'` and `assertion.environment == 'production'`.
- On `doris-website-reviews@doris-website-reviews.iam.gserviceaccount.com`, grant `roles/iam.workloadIdentityUser` only to `principal://iam.googleapis.com/projects/411057803533/locations/global/workloadIdentityPools/doris-vercel/subject/prj_q5wsF2zLXKtQ45mywMG0HDkdBDNO`. Grant the service account `roles/serviceusage.serviceUsageConsumer` on the quota project only. No user-managed key is required. Places API (New), Security Token Service and IAM Service Account Credentials API were verified enabled.
- The application uses the function request's Vercel OIDC token, Google STS, and a 600-second impersonated access token scoped to `https://www.googleapis.com/auth/maps-platform.places.details`. It sends `X-Goog-User-Project: doris-website-reviews` to Places. Google validates the OIDC signature, issuer, audience and claims during exchange.

## Environment variables

| Variable | Scope | Value or handling |
| --- | --- | --- |
| `GOOGLE_PLACE_ID` | All | `ChIJEXujjFc3pjsRbtBMgOW6Uw0` |
| `GOOGLE_REVIEWS_URL` | All | `https://www.google.com/maps?cid=960316640422842478` |
| `GOOGLE_WRITE_REVIEW_URL` | All | `https://g.page/r/CW7QTIDlulMNEAE/review` |
| `GOOGLE_REVIEWS_MONTHLY_LIMIT` | All | `900` |
| `GOOGLE_REVIEWS_ENABLED` | Production only | `true` after notice verification |
| `GOOGLE_REVIEWS_ENABLED` | Preview and Development | `false` |
| `GOOGLE_REVIEWS_WIF_PROVIDER` | Production | `projects/411057803533/locations/global/workloadIdentityPools/doris-vercel/providers/vercel-production` |
| `GOOGLE_REVIEWS_SERVICE_ACCOUNT` | Production | Dedicated service account email above |
| `GOOGLE_REVIEWS_QUOTA_PROJECT` | Production | `doris-website-reviews` |
| `GOOGLE_REVIEWS_REDIS_URL` | Production only | Hosted Redis HTTPS REST endpoint, configured |
| `GOOGLE_REVIEWS_REDIS_TOKEN` | Production only | Vercel Secret, configured |

## Counter and cost

One atomic Redis script reserves each attempt before the Google request. It enforces a maximum of 900 combined attempts per calendar month measured in Pacific time and five attempts in any rolling 60-second window. Google HTTP errors also count. Counter errors reject the request. No Places call is retried. There is no review polling, shared response cache or content storage.

Upstash Redis Free lists up to 500,000 commands/month. Adding a payment method would move Free resources to paid billing. Its terms treat a Free resource as inactive after one week without requests and permit deletion. Before reactivation after a restore, verify the active monthly count against Google usage. If the count cannot be verified, keep fetching disabled for the rest of that billing month. No background keepalive is planned. Redis contains only counters and random attempt identifiers. A same-origin check filters normal browser traffic but is not client authentication. Denied and abusive traffic can still consume Redis commands.

Hosted QA used a separate Redis key namespace. Two independent hosted consoles shared the monthly count. The Lua test admitted five of eight attempts starting at 895, stopped at 900, blocked the new month until rolling entries aged out, and verified expiry of 40 days (monthly key) and 60 seconds (rolling key). Cleanup returned zero matching test keys. The existing local tests cover Redis failure handling. The approved Production environment entries were saved without redeploying or running the Production application against the database.

## Billing and abuse preflight

- On 12 December 2026, the Google payments profile showed India. The billing account listed only `doris-website-reviews`, the December SKU report showed ₹0 and no Places entries, and the Places API (New) 30-day traffic chart had no data. These are console observations, subject to reporting delay. Google also requires a large majority of usage in India for India pricing. Vercel functions currently run in `iad1`, so use the global SKU baseline until actual eligibility is confirmed.
- The global monthly allowance is 1,000 requests for each planned SKU. At the observed usage, the two-request test is expected to cost $0 for Places. If the allowance is exhausted, the calls together are about $0.045 at the published global first-tier rates, excluding tax and other infrastructure usage.
- The billing account shows one DORIS Billing Account Administrator. Budget email is configured for billing administrators and users. The ₹100 budget sends notifications and does not stop usage.
- Vercel BotID Basic protects only `POST /api/google-reviews`. The server requires a human classification before contacting Redis or Google. Rejection, bypass, incomplete classification and errors use the existing link-only fallback. Local tests cover the classifications, and protected Preview verifies that fetching stays disabled. The Production activation smoke test checks a genuine browser request and a request without BotID proof. Basic checks have no BotID charge.
- The quota script requires the persistent `{doris-geo016:places}:checkpoint:v1` key and requires its current-month count to match the expiring monthly key. Before the first activation, initialize the checkpoint from the existing verified count of two using an atomic compare and set. No historical reservations are reset. Missing or inconsistent state fails closed. After an inactivity restore, keep the feature disabled and independently reconcile the current-month count before restoring both keys. If reconciliation is not possible, leave fetching disabled for the rest of the month.

## Proposed credentialed test for separate approval

Use a temporary owner-restricted diagnostic invocation in the existing DORIS Vercel project with a **Production** OIDC identity. Use a separately approved unpromoted deployment or another supported isolation mechanism verified to issue the Production claim. Keep live traffic on the current deployment and keep the website's public review flag false. If identity and isolation cannot both be demonstrated, stop. Using Preview OIDC would bypass the purpose of the test and must be rejected by the provider.

The Vercel CLI candidate is `vercel deploy --prod --skip-domain`, which uses the Production target without assigning the public domains. Stage the diagnostic outside the mergeable PR. Require Vercel Authentication and a separate one-time server-side authorization. Verify anonymous denial, the expected owner, project and Production claims, and that the live domain still serves `e642fd1` before making any Places request. Enforce at most one attempt per mode in shared Redis. Remove the diagnostic deployment and its temporary authorization after verification.

Reserve both test attempts in the same hosted quota namespace used for live accounting. With outbound logs limited to stage, status and counter deltas, issue at most one request per mask:

| Mode | Exact field mask | Expected SKU |
| --- | --- | --- |
| Rating | `rating,userRatingCount,attributions.provider,attributions.providerUri` | Place Details Enterprise |
| Reviews | `rating,userRatingCount,attributions.provider,attributions.providerUri,reviews.rating,reviews.originalText,reviews.publishTime,reviews.googleMapsUri,reviews.authorAttribution` | Place Details Enterprise + Atmosphere |

Stop on error without retry. Verify rating/count, original-language review text, author attribution and source links without persisting the Google response. Validate one counter increment per reserved request, no permanent credentials, and no public access. Under remaining free allowances the expected Places cost is $0. If both allowances are exhausted, first-tier prices imply about $0.0135 for the pair under India pricing or $0.045 globally, before applicable tax. At 900 attempts the all-reviews first-tier estimates are $6.75 India and $22.50 global if the allowances have already been exhausted. Confirm billing eligibility and account usage before live approval.

Verified Google budget: ₹100 monthly with email thresholds at 50%, 90% and 100%, billed-account scope and no configured spend cap. The trial is scheduled to end 13 March 2027 or when credits are exhausted. Trial-created resources can stop unless an upgrade is separately approved.

## Diagnostic attempt · 12 December 2026

The temporary deployment used the DORIS Production OIDC identity and had no public domain aliases. Vercel Authentication denied anonymous access. The signed-in dry run verified the expected identity claims, confirmed the public flag was false, reached the hosted Redis REST endpoint and read a monthly count of zero.

The first submitted POST returned HTTP 403 at the diagnostic's request authorization guard. It reached neither quota reservation nor Google STS, and sent zero Places requests. No request was retried. A local Chromium test reproduced the issue: with `Referrer-Policy: no-referrer`, a same-origin form POST used `Origin: null`. The same form with `Referrer-Policy: same-origin` sent the expected origin. For a separately approved retry, set the diagnostic form's referrer policy to `same-origin` and keep the exact origin check, same-origin Fetch Metadata requirement, Vercel Authentication, one-time authorization and shared quota.

The first diagnostic deployment and local diagnostic files were removed.

The approved retry on 12 December 2026 used `Referrer-Policy: same-origin`. The unaliased deployment rejected anonymous access and its signed-in dry run verified the Production claims, disabled public review flag and hosted Redis access. Both approved calls returned HTTP 200 from STS, IAM Credentials and Places. The rating request returned 5.0 and 73 ratings. The reviews request returned five reviews and passed the original-language content, author attribution and Google Maps source-link checks. The shared monthly counter advanced from 0 to 1 to 2. No raw review content was retained in the diagnostic.

The retry deployment and temporary source were removed. The diagnostic URL returned HTTP 404, the public homepage returned HTTP 200 on `e642fd1`, and `GOOGLE_REVIEWS_ENABLED=false` was verified in all environments. Only the diagnostic lock was deleted from Redis. The two monthly reservations remain in the live accounting namespace.

## Rollback

- If an activation check fails, set the Production-only `GOOGLE_REVIEWS_ENABLED` entry back to `false` and roll back to the [verified notice-only deployment of `fcfa428`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/9mjSqhTZcroMcrbd7mNohMdtDi9A). Verify both notices and the fallback links.
- For immediate site rollback, promote the known-good [Vercel deployment for `e642fd1`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/JB4gMyucUnk43sMosBSyrc3PG7oz). Revert the feature separately in Git after approval so a future deployment does not reintroduce it.
- Check homepage, product and enquiry flows. Verify the Places endpoint makes no Google requests. Disable the dedicated WIF provider or remove its impersonation binding if emergency credential revocation is needed, and remember that already issued access tokens may remain valid until expiry. Retain the counters for the current billing window.

## Repeatable local counter checks

With the isolated `doris-geo016-redis-test` Redis container running, compile the pure server modules to a temporary directory and run the tests.

```powershell
$env:GEO016_TEST_BUILD = Join-Path ([System.IO.Path]::GetTempPath()) ('doris-geo016-' + [guid]::NewGuid())
node node_modules/typescript/bin/tsc lib/google-reviews.ts lib/google-reviews-server.ts lib/google-reviews-quota.ts --module commonjs --target ES2022 --outDir $env:GEO016_TEST_BUILD --skipLibCheck --strict
node --test tests/google-reviews.test.mjs
```
