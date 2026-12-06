# rb1 — creative portfolio

Static, pre-rendered EN / FR / AR website on Vercel. No runtime frontend framework or npm production dependencies. Original image files and legacy index.html remain in the repository; production output is generated into dist.

## Run locally
Requires Node 22+. Run npm run lint, npm run typecheck (JavaScript syntax check only), npm test, npm run build. Serve dist with python3 -m http.server 4173 --directory dist. Browser tests: npm install --no-save --package-lock=false @playwright/test@1.56.1; npx playwright install chromium; npx playwright test.

## Deploy
Import this repository into Vercel, use Other framework preset, npm run build, dist output directory, Node 22. The root api/inquiry.js is a Vercel Node function. Configure SITE_URL to the final HTTPS origin; add the custom domain in Vercel and follow its DNS instructions. Submit /sitemap.xml in Search Console after ownership verification. Do not merge before preview and CI review.

## Content
Edit src/site-data.json and src/translations.json. All 47 artworks are from the original inventory. No client names, testimonials, metrics or detailed case-study facts were supplied. Prices and package delivery/revision values are unset: confirm with owner before publishing. Legal pages are provisional, explicitly labeled and noindex until approved. The language selector uses real localized URLs; the last selected locale is stored locally, but explicit URLs take precedence. Old #home/#work/#services/#about/#contact links redirect client-side.

## Inquiry delivery
Without private settings the form offers an email draft and copy fallback; it never claims a message was sent. For server delivery set SITE_URL, RESEND_API_KEY, INQUIRY_FROM (verified Resend sender), INQUIRY_TO (business inbox), UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN in Vercel. Never use public-prefixed variables or commit credentials. Preview origins need their own matching SITE_URL. Requests are validated, same-origin checked, size limited, honeypot checked and rate limited via Redis (5 per IP per 10-minute window). No attachments are accepted; optional reference URL is treated as plain text. Confirm provider setup and run real delivery tests before launch.

## Remaining launch gates
Owner approval of pricing, legal identity and policies; verified case-study details/reviews; image conversion and responsive derivatives; live Lighthouse and Core Web Vitals measurements; analytics consent implementation if tracking is desired. No database/admin system exists; do not expose an admin interface without an authenticated database and authorization design. No fake reviews or analytics are generated. The legacy animated custom cursor and continuous decorative effects were intentionally replaced by lightweight hover motion; portfolio links, service categories, contact channels, project previews and process descriptions are retained in simplified form. No database migrations.

## Security
Vercel headers include CSP, HSTS, frame denial, nosniff, referrer and permissions policy. Generated HTML escapes dynamic content. No external JavaScript or tracking by default. CI performs syntax and content checks and Chromium tests; it is not a penetration test. Verify actual deployed headers and API limits before release.
