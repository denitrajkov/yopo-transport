# Final production readiness audit

December 18, 2026. Compared local source to Git HEAD a3177ab. The live site has not been changed.

## Release decision

**READY FOR DEPLOYMENT** from the code and local validation perspective. No known code blocker remains. Deployment still requires explicit owner approval. Production credentials, delivery, field metrics and dashboard settings cannot be certified from the local build.

## Verification register

| Status | Check | Evidence or next action |
| --- | --- | --- |
| PASS | Scope | 29 canonical pages including six bookable services, fleet, ten existing articles and the shared quote and contact route. No new blog posts, jobs, reviews or ratings. |
| PASS | Google Analytics | Git history includes 343a1db and 1114231. HEAD used a public constant. The initial SEO patch introduced NEXT_PUBLIC_GA_MEASUREMENT_ID and could disable a working stream. The final code restores the same constant. No property, script or historical data migration. |
| PASS | Page views | Loaded the existing public Google tag once in Chrome with collection intercepted. One page_view per route on /, /contact and /about, one quote_click. Decline prevented loading. After withdrawal a subsequent navigation emitted no new hit. No manual second history listener. |
| PASS | Conversion events | One event each on separate mocked successes for contact_submit, quote_submit, driver_application_submit and dispatch_application_submit. Added phone_click and email_click. Existing Meta Lead, Contact and PageView paths retained. No original custom GA4 event calls were found. |
| WARNING | Privacy and analytics limits | Custom events use fixed names and origin plus pathname only. No names, email addresses, phone values, file details or form contents are passed. Keep personal data out of URLs. Check automatic enhanced measurement, redaction, duplicate key events and consent settings in the existing stream. No live analytics submissions or report verification. |
| PASS | Search Console preservation | A Google verification TXT record exists at the apex. Neither Git nor the live homepage exposed a Google verification meta tag. No verification file was removed, no DNS changes, same HTTPS www canonicals. |
| MANUAL ACTION REQUIRED | Ownership method | Confirm the active ownership method in the existing property. A public TXT record alone does not identify which verification method a particular owner uses. No new property or DNS change needed. |
| PASS | Build | npm run build invokes next build with Turbopack, Next.js 16.3.2, React 19.2.8 and Node 26.15.0 locally. Installed Next declares Node >=20.9.0. All 42 generation tasks completed including framework routes. |
| WARNING | Earlier failure | The sandbox blocked Google Fonts for Inter and Manrope. A network-enabled retry separately logged a PostCSS Node worker exiting with code 0 before connecting to Turbopack. The worker failure did not recur on subsequent default builds. Its underlying cause is unproven. A separate reproducible failure came from eager Resend construction without a key. All four constructors now run only on the send path. |
| PASS | Build strategy | No webpack flag, changes to package scripts, lockfile or installed project dependencies are required. No vercel.json or linked dashboard configuration was available. |
| PASS | Crawl | Canonicals, social metadata, XML locations, heading sequence, initial HTML index directives, local images, distinct titles and descriptions, JSON-LD parsing and internal page links were checked. Three thank-you pages return 200 and noindex. Unknown paths return 404. Removed WordPress spam returns 410. |
| WARNING | Schema and errors | Checks covered structured data syntax and expected entities. Google rich-result eligibility is unverified. Next logged NoFallbackError for missing dynamic slugs while correctly returning 404. |
| PASS | Final automated checks | npm run lint, TypeScript no-emit check and git diff --check passed. All 29 stripped main bodies were distinct. No skipped heading levels detected. Automated axe WCAG 2.0/2.1 A and AA rules reported no violations on the 29 pages at desktop width after contrast fixes. Overflow checks covered 360, 768, 1024 and 1440 pixels. |
| PASS | Conversion controls | Mocked HTTP 500 responses and confirmation reloads produced zero custom submission events. Each successful retry produced exactly one matching event. No conversion is counted by the new GA4 helpers for a populated honeypot. |
| PASS | Regression testing | Existing route names, form fields, Resend message construction and destinations, branding and animation definitions retained. Tested menu open and Escape, reduced motion, responsive overflow and intercepted form confirmations. All four local APIs returned 200 on synthetic honeypot requests that bypass sending. |
| WARNING | Test boundaries | Browser success tests used synthetic files and intercepted responses. The layout sweep substituted images. No pixel comparison, physical device certification, authorized live email delivery, real attachment delivery or authenticated provider tests. |
| PASS | Git review | No staged changes, deletions, package changes, environment files, keys, private attachments or unrelated files found in the release diff. Pattern scans are limited. Temporary test tools and results are ignored under node_modules. See SEO_IMPLEMENTATION.md for the full inventory. |

Google documents [automatic history page views](https://developers.google.com/analytics/devguides/collection/ga4/views). Adding manual route events alongside the tested behavior risks duplicate counts.

## Production environment

| Status | Name | Action |
| --- | --- | --- |
| MANUAL ACTION REQUIRED | RESEND_API_KEY | Only required application secret for mail. Verify presence in the existing Vercel Production runtime without printing or replacing it. |
| WARNING | NEXT_PUBLIC_META_PIXEL_ID | Existing optional client integration. Keep the current Vercel value if enabled. |
| PASS | VERCEL_ENV | Platform-provided. Production should resolve to production. Preview builds with this variable set are noindex. |
| PASS | SEO_NOINDEX | Optional staging guard. Leave unset in Production. |
| PASS | GOOGLE_SITE_VERIFICATION | Optional meta verification support. Leave unset unless an existing method uses it. |
| PASS | NEXT_PUBLIC_GA_MEASUREMENT_ID | Removed dependency. No action or new ID needed. |

Local environment files were absent. Vercel values and build overrides were not accessible. Do not overwrite existing variables. No GTM container or new Analytics property is required.

## Public redirects

| Status | Input | Live response |
| --- | --- | --- |
| WARNING | http://yopoexpedite.com | 308 to HTTPS apex, then 308 to HTTPS www, then 200 |
| PASS | https://yopoexpedite.com | 308 to HTTPS www then 200 |
| PASS | http://www.yopoexpedite.com | 308 to HTTPS www then 200 |
| PASS | https://www.yopoexpedite.com | 200 |
| PASS | HTTPS www /about-us/ | 301 to /about then 200 |
| PASS | HTTPS www /robots.txt and /sitemap.xml | Both 200 |

The local proxy combines domain, protocol, legacy and trailing slash changes into one 301 when a request reaches it. Both HTTP host simulations preserved the query on /about-us/?test=1. Vercel can redirect before Next.js runs. Keep the existing primary domain and HTTPS protection. Check whether the dashboard permits a direct HTTP apex hop without adding a competing rule. The two permanent hops are a warning, with no observed loop.

## Business information

- PASS ? Nationwide, FTL and LTL are documented in the existing catalog. The owner confirmed dry van, dedicated and expedited service availability during this audit. All six are retained.
- PASS ? The [FMCSA snapshot](https://safer.fmcsa.dot.gov/query.asp?query_param=USDOT&query_string=2435654&query_type=queryCarrierSnapshot&searchtype=ANY) matches the legal name, Markham address, phone, USDOT and MC. Fleet counts, mileage, guaranteed punctuality and unconfirmed job schema remain excluded.
- MANUAL ACTION REQUIRED ? Review ongoing accuracy of existing office hours versus 24/7 dispatch, 53-foot trailer specifications, cross-dock locations, map pin, recruiting terms, public directory permissions, social profiles and article bylines. Ask operations to notify the site team of any changes before publication.

## Release and rollback

1. MANUAL ACTION REQUIRED ? After explicit approval, verify the existing Vercel project uses the intended repository, a compatible Node version and default npm run build. Confirm runtime mail configuration and no production noindex override. Record the current successful deployment identifier.
2. MANUAL ACTION REQUIRED ? After release, inspect production HTML, www redirects, sitemap, robots, Search Console URL Inspection, schema validation, social previews, maps, phone and mail links, chat and mobile navigation.
3. MANUAL ACTION REQUIRED ? With separate permission, send synthetic contact, quote, driver, dispatcher and chatbot tests to an approved mailbox. Check provider acceptance, actual inbox delivery, attachment integrity and exactly one success event. Confirm failure handling and no events on confirmation reload. Verify consent withdrawal and existing GA4 Realtime or DebugView.
4. MANUAL ACTION REQUIRED ? Monitor 404/500 responses, indexing, lead volume and field LCP, CLS and INP. If forms fail, tracking duplicates, canonicals drift or production becomes noindex, use the recorded previous Vercel deployment for rollback with release authorization. Recheck routing, analytics and mail. Leave Google properties, DNS and credentials intact. Correct the regression in source before another approved release.

## Final Lighthouse results

Local Chrome, Next production server, default Turbopack build. Each row reports one run. Status covers the original 90 performance, 95 SEO, 95 accessibility, 2.5 s LCP and 0.1 CLS targets. WARNING identifies a missed target. Best Practices and total blocking time are reported separately from the targets.

| Status | Path | Device | Performance | SEO | Accessibility | Best Practices | LCP (s) | CLS | TBT (ms) |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| PASS | / | mobile | 99 | 100 | 100 | 96 | 2.27 | 0.0000 | 37 |
| PASS | / | desktop | 100 | 100 | 100 | 96 | 0.50 | 0.0000 | 0 |
| WARNING | /services | mobile | 92 | 100 | 100 | 96 | 3.40 | 0.0000 | 29 |
| PASS | /services | desktop | 98 | 100 | 100 | 96 | 1.09 | 0.0000 | 0 |
| PASS | /services/full-truckload | mobile | 100 | 100 | 100 | 96 | 1.58 | 0.0000 | 21 |
| PASS | /services/full-truckload | desktop | 100 | 100 | 100 | 96 | 0.53 | 0.0000 | 0 |
| PASS | /contact | mobile | 100 | 100 | 100 | 96 | 1.51 | 0.0000 | 36 |
| PASS | /contact | desktop | 100 | 100 | 100 | 96 | 0.45 | 0.0000 | 0 |
| WARNING | /become-a-driver | mobile | 91 | 100 | 100 | 96 | 3.48 | 0.0000 | 78 |
| PASS | /become-a-driver | desktop | 100 | 100 | 100 | 96 | 0.73 | 0.0000 | 0 |
| WARNING | /blog/real-time-fleet-visibility-matters | mobile | 95 | 100 | 100 | 96 | 2.87 | 0.0000 | 36 |
| PASS | /blog/real-time-fleet-visibility-matters | desktop | 100 | 100 | 100 | 96 | 0.72 | 0.0000 | 0 |

WARNING ? Local Next does not serve /_vercel/insights/script.js. Its 404 affected Best Practices on every route. Live HEAD returned 200 JavaScript. The integration remains unchanged. Hero images now use eager, high-priority requests. Services and the blog article still exceeded mobile LCP targets after the quality adjustment. The driver page varied from 0.8 s in the first run to 3.5 s in the final run. Review repeated measurements under controlled load and actual CDN traffic. These scores do not measure field INP or guarantee Core Web Vitals or rankings.
