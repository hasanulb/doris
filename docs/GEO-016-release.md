# GEO-016 · Release and rollback

## Gates

1. Confirm the official public write-review URL and verify it resolves to the same profile as Place ID `ChIJEXujjFc3pjsRbtBMgOW6Uw0`. Confirm the previous exposed API key is deleted. Keep `GOOGLE_REVIEWS_ENABLED=false`.
2. Resolve commercial Vercel hosting eligibility. Approve the Google authentication method and the persistent counter service, then verify the billing account country, applicable Places allowance and provider terms.
3. Approve and publish the privacy and Terms of Use wording before activating Google data. Obtain separate approval for a Git push, draft PR and protected Preview. Preview currently shows the Google Reviews links only.
4. Obtain separate approval for a credentialed test. Prefer Vercel OIDC with Google Cloud Workload Identity Federation, a dedicated low-privilege service account and short-lived Google access tokens. This requires an additional approved implementation and verification. The local API-key adapter is disabled unless Management explicitly approves that mode and `GOOGLE_REVIEWS_AUTH=api-key` is configured.
5. If API-key mode is approved, Management enters the rotated key directly in the Vercel project environment settings as a **Secret**, Production only, with the name `GOOGLE_PLACES_API_KEY`. Use Places API (New) restrictions and an approved stable egress IP restriction. Keep the key out of chat and local environment files.
6. Provision a single durable Redis database and use the same counter connection for all app instances that can make Google requests. Enter `GOOGLE_REVIEWS_REDIS_URL` and `GOOGLE_REVIEWS_REDIS_TOKEN` in Production. Store the token as a Secret. Test actual concurrency and fail-closed behavior with the chosen service before switching on.
7. After separate activation approval, enable Production only. Check the first live response against Google, including the current rating, count, source and author attribution links. Check quota use, the fallback, and enquiry and analytics regression tests. Keep QA traffic within an approved allowance.

## Counter and cost

One atomic Redis script reserves each attempt before the Google request. It enforces a maximum of 900 combined attempts per calendar month measured in Pacific time and five attempts in any rolling 60-second window. Google HTTP errors also count. Counter errors reject the request. No Places call is retried. There is no review polling, shared response cache or content storage.

The Upstash Redis free tier is a candidate at $0 with up to 500,000 commands per month, subject to plan eligibility and terms. The store contains only counters and random attempt identifiers. Monitor rejected attempts and counter limits, and deploy edge abuse controls before switching on if necessary. Same-origin checks are not client authentication. Application quotas do not protect a stolen Google credential.

## Rollback

- Set `GOOGLE_REVIEWS_ENABLED=false` for Production and redeploy the approved commit to return to link-only mode.
- For immediate site rollback, promote the known-good [Vercel deployment for `e642fd1`](https://vercel.com/bmartbuildcollp-8606s-projects/doris/JB4gMyucUnk43sMosBSyrc3PG7oz). Revert the feature separately in Git after approval so a future deployment does not reintroduce it.
- Check homepage, product and enquiry flows. Verify the Places endpoint makes no Google requests. Revoke a compromised credential separately. Retain the counters for the current billing window.

## Repeatable local counter checks

With the isolated `doris-geo016-redis-test` Redis container running, compile the pure server modules to a temporary directory and run the tests.

```powershell
$env:GEO016_TEST_BUILD = Join-Path ([System.IO.Path]::GetTempPath()) ('doris-geo016-' + [guid]::NewGuid())
node node_modules/typescript/bin/tsc lib/google-reviews.ts lib/google-reviews-server.ts lib/google-reviews-quota.ts --module commonjs --target ES2022 --outDir $env:GEO016_TEST_BUILD --skipLibCheck --strict
node --test tests/google-reviews.test.mjs
```
