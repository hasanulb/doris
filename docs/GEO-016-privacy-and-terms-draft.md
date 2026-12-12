# GEO-016 · Privacy and Terms of Use drafts

For DORIS Management review. The published Privacy Notice currently explains optional Google Analytics and Vercel Web Analytics, advertising consent, withdrawal, and enquiry contact details. Add the proposed reviews section alongside that text and publish the proposed Terms of Use in an accessible location only after approval. The draft branch leaves the published notice unchanged.

## Proposed Privacy Notice addition

DORIS displays its overall business rating and selected public reviews from Google Maps. Google selects the order. A review may display its wording, rating, date, and the reviewer’s publicly displayed name, profile link, and photo. Review cards link to their original review on Google Maps.

Our server requests this information from Google Maps Platform. If a reviewer photo is displayed, your browser may retrieve it from Google. Opening a review, reviewer profile, or review submission link takes you to Google, where [Google’s Privacy Policy](https://policies.google.com/privacy) applies.

DORIS serves the website through Vercel and uses Upstash Redis to enforce request limits for this feature. The Redis counter contains usage totals and randomly generated attempt identifiers. It does not contain review content, reviewer profiles, visitor details, or enquiry information. DORIS does not permanently store the rating, review content, or reviewer photos. The review information is requested when a visitor chooses to view it.

Viewing the Google reviews section does not require enabling DORIS website analytics. DORIS does not send reviewer profile information, review text, or enquiry details to website analytics.

## Proposed Terms of Use addition

This website displays public Google Maps ratings and reviews about the DORIS business. Reviewers express their own views. The overall business rating does not rate an individual tank or guarantee any product outcome. Current reviews and any changes to them can be viewed on Google Maps.

Google Maps features and content on this website are subject to the applicable [Google Terms of Service](https://policies.google.com/terms) and [Google Maps Additional Terms of Service](https://maps.google.com/help/terms_maps/).

## Engagement analytics for separate approval

Evaluate `google_reviews_view_click`, `google_review_write_click`, and `google_reviews_expand` after the review integration is approved. Use only approved page type and placement parameters, and require existing analytics consent. Exclude reviewer names, text, profiles, destinations, and review IDs.
