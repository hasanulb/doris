# GEO-016 · Release and rollback

## Gates

1. Keep `GOOGLE_REVIEWS_ENABLED=false` in all environments. The public read and write links target the same Doris Water Tanks listing. Management confirmed deletion of the previously exposed API key.
2. The DORIS-owned `doris-website-reviews` database was provisioned on Upstash Free in Google Cloud Virginia (`us-east4`), near Vercel's `iad1` functions. No payment method was added. Evaluate Free inactivity risk before activation.
3. Verify effective project billing, India eligibility, shared allowance and alert recipients. Approve the [privacy and Terms of Use amendments](GEO-016-privacy-and-terms-draft.md) before publication. Establish a project-specific abuse control for `POST /api/google-reviews` before public activation. Confirm cost and browser fallback before enabling any metered WAF rule.
4. Obtain separate approval for the limited credentialed test and any required temporary deployment. Keep the public review feature disabled until a separate Production release and activation approval.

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
| `GOOGLE_REVIEWS_ENABLED` | All | `false` |
| `GOOGLE_REVIEWS_WIF_PROVIDER` | Production | `projects/411057803533/locations/global/workloadIdentityPools/doris-vercel/providers/vercel-production` |
| `GOOGLE_REVIEWS_SERVICE_ACCOUNT` | Production | Dedicated service account email above |
| `GOOGLE_REVIEWS_QUOTA_PROJECT` | Production | `doris-website-reviews` |
| `GOOGLE_REVIEWS_REDIS_URL` | Production only | Hosted Redis HTTPS REST endpoint, configured |
| `GOOGLE_REVIEWS_REDIS_TOKEN` | Production only | Vercel Secret, configured |

## Counter and cost

One atomic Redis script reserves each attempt before the Google request. It enforces a maximum of 900 combined attempts per calendar month measured in Pacific time and five attempts in any rolling 60-second window. Google HTTP errors also count. Counter errors reject the request. No Places call is retried. There is no review polling, shared response cache or content storage.

Upstash Redis Free lists up to 500,000 commands/month. Adding a payment method would move Free resources to paid billing. Its terms treat a Free resource as inactive after one week without requests and permit deletion. Before reactivation after a restore, verify the active monthly count against Google usage. If the count cannot be verified, keep fetching disabled for the rest of that billing month. No background keepalive is planned. Redis contains only counters and random attempt identifiers. A same-origin check filters normal browser traffic but is not client authentication. Denied and abusive traffic can still consume Redis commands.

Hosted QA used a separate Redis key namespace. Two independent hosted consoles shared the monthly count. The Lua test admitted five of eight attempts starting at 895, stopped at 900, blocked the new month until rolling entries aged out, and verified expiry of 40 days (monthly key) and 60 seconds (rolling key). Cleanup returned zero matching test keys. The existing local tests cover Redis failure handling. The approved Production environment entries were saved without redeploying or running the Production application against the database.

## Proposed credentialed test for separate approval

Use a temporary owner-restricted diagnostic invocation in the existing DORIS Vercel project with a **Production** OIDC identity. Use a separately approved unpromoted deployment or another supported isolation mechanism verified to issue the Production claim. Keep live traffic on the current deployment and keep the website's public review flag false. If identity and isolation cannot both be demonstrated, stop. Using Preview OIDC would bypass the purpose of the test and must be rejected by the provider.

Reserve both test attempts in the same hosted quota namespace used for live accounting. With outbound logs limited to stage, status and counter deltas, issue at most one request per mask:

| Mode | Exact field mask | Expected SKU |
| --- | --- | --- |
| Rating | `rating,userRatingCount,attributions.provider,attributions.providerUri` | Place Details Enterprise |
| Reviews | `rating,userRatingCount,attributions.provider,attributions.providerUri,reviews.rating,reviews.originalText,reviews.publishTime,reviews.googleMapsUri,reviews.authorAttribution` | Place Details Enterprise + Atmosphere |

Stop on error without retry. Verify rating/count, original-language review text, author attribution and source links without persisting the Google response. Validate one counter increment per reserved request, no permanent credentials, and no public access. Under remaining free allowances the expected Places cost is $0. If both allowances are exhausted, first-tier prices imply about $0.0135 for the pair under India pricing or $0.045 globally, before applicable tax. At 900 attempts the all-reviews first-tier estimates are $6.75 India and $22.50 global if the allowances have already been exhausted. Confirm billing eligibility and account usage before live approval.

Verified Google budget: ₹100 monthly with email thresholds at 50%, 90% and 100%, billed-account scope and no configured spend cap. The trial is scheduled to end 13 March 2027 or when credits are exhausted. Trial-created resources can stop unless an upgrade is separately approved.

## Rollback

- Set `GOOGLE_REVIEWS_ENABLED=false` for Production and redeploy the approved commit to return to link-only mode.
- For immediate site rollback, promote the known-good [Vercel deployment for `e642fd1`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/JB4gMyucUnk43sMosBSyrc3PG7oz). Revert the feature separately in Git after approval so a future deployment does not reintroduce it.
- Check homepage, product and enquiry flows. Verify the Places endpoint makes no Google requests. Disable the dedicated WIF provider or remove its impersonation binding if emergency credential revocation is needed, and remember that already issued access tokens may remain valid until expiry. Retain the counters for the current billing window.

## Repeatable local counter checks

With the isolated `doris-geo016-redis-test` Redis container running, compile the pure server modules to a temporary directory and run the tests.

```powershell
$env:GEO016_TEST_BUILD = Join-Path ([System.IO.Path]::GetTempPath()) ('doris-geo016-' + [guid]::NewGuid())
node node_modules/typescript/bin/tsc lib/google-reviews.ts lib/google-reviews-server.ts lib/google-reviews-quota.ts --module commonjs --target ES2022 --outDir $env:GEO016_TEST_BUILD --skipLibCheck --strict
node --test tests/google-reviews.test.mjs
```
