# Yopo Expedite SEO audit

December 18, 2026. Local working tree, initially clean. No deployment, account changes or live submissions. PRE_DEPLOYMENT_REPORT.md records the final Turbopack measurements and release decision.

## Findings and changes

Next.js 16.3.2 App Router, React 19, Tailwind, Next Image, next/font and Resend. The public host returned Vercel headers. Live HEAD requests returned 200 on the HTTPS www homepage, sitemap and robots. HTTP apex redirected 308 to HTTPS apex, then 308 to HTTPS www. Hosting redirects can run before application code. Review the Vercel domain configuration for a single hop where supported.

| Initial finding | Local result |
| --- | --- |
| 22 sitemap pages, volatile build timestamps and repeated metadata code | 29 canonical pages including six service details and fleet. No guessed modification dates |
| Generic homepage, missing driver H1, partial social metadata | Unique initial metadata and one H1 on each indexable route |
| Sample reviews, About placeholder, perfect delivery claim, unsupported fleet, insurance, pay and volume numbers | Removed or replaced with practical guidance and carrier verification |
| Hardcoded dated vacancy despite empty job inventory | Retained applications, removed JobPosting pending confirmation |
| Unlinked service headings and fragmented schema | Service links, fleet resource, breadcrumbs and stable business and website IDs |
| Hardcoded GA4 ID and gaps in success tracking | Original GA4 ID retained and consent-gated conversions added |
| Keyboard access to collapsed menu, animation and contrast concerns | Inert menu, Escape, focus and skip link, reduced motion and improved contrast |

## Evidence and limits

The [FMCSA company snapshot](https://safer.fmcsa.dot.gov/query.asp?query_param=USDOT&query_string=2435654&query_type=queryCarrierSnapshot&searchtype=ANY) matched Yopo Expedite Inc., 15131 Kedzie Ave, Markham, IL 60428, +1 708-550-4407, USDOT 2435654 and MC 675808. No 60248 reference was found. Omitted 145 power units, 150 drivers and 14.1 million 2025 miles because current figures were not established. No ratings, review markup, unverified coordinates or opening hours were added to schema.

Nationwide, FTL and LTL services appear in the [service catalog](https://www.yopoexpedite.com/services). Expedited freight is advertised in that page's title and description. Dedicated capacity is present in shipper copy and quote options. Dry vans and round-the-clock support appear in the broker and recruiting materials. The owner explicitly confirmed dry van, dedicated and expedited bookings during final review. All six pages are supported. Application pages collect interest without asserting a current vacancy. Existing team, public profiles, office hours, editorial credits and cross-dock details still require owner review.

## Historical webpack measurements before the final Turbopack audit

One local Chrome observation per viewport per version, same webpack production configuration, mobile first, no throttling, external browser requests blocked. JS is observed decoded script bytes during the sample and can vary with prefetch. LCP is the last value observed after load plus 1.6 seconds.

| Homepage measure | Original | Final |
| --- | ---: | ---: |
| HTML bytes | 136981 | 129278 |
| JS bytes at 390 px | 510712 | 508461 |
| JS bytes at 1440 px | 536569 | 529935 |
| LCP at 390 px | 476 ms | 308 ms |
| LCP at 1440 px | 148 ms | 144 ms |
| CLS mobile / desktop | 0 / 0.00017 | 0 / 0.00017 |

Local Lighthouse homepage runs after implementation. The first pass preceded contrast and final copy adjustments. No original Lighthouse baseline was taken.

| Profile | Performance | Accessibility | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| First mobile | 98 | 97 | 100 | 2.3 s | 0.014 | 40 ms |
| First desktop | 100 | 97 | 100 | 0.5 s | 0 | 0 ms |
| Webpack mobile | 99 | 100 | 100 | 2.3 s | 0.014 | 20 ms |
| Webpack desktop | 100 | 100 | 100 | 0.5 s | 0 | 0 ms |

No field data or INP was measured. Lighthouse still reported mobile image delivery and render-blocking opportunities and a network dependency chain. Confirm against real CDN traffic before further compression or animation changes. Scores cover the homepage only.

## Remaining checks

See SEO_CHECKLIST.md for deployment, consent, reporting and content work. See the final report for redirect, accessibility, API and intercepted Google tag results. External rich-result validation, production delivery, actual analytics collection and authenticated hosting settings remain untested. Layout checks used substitute image responses after the homepage timing runs. They measure horizontal overflow and do not establish visual equivalence. All 29 referenced local media paths existed and 15 distinct Unsplash URLs returned 200 to HEAD requests. No new credentials, packages in the project manifest or backend changes were required.

## Final verification

PASS ? The unchanged default npm run build completed with Turbopack without a placeholder key. Existing Google tag history tracking produced a single page view per tested route. Consent withdrawal stopped subsequent hits in the intercepted test. All 29 HTML and accessibility checks passed within the test scope. No failed form response or confirmation reload triggered a new GA4 submission event.

WARNING ? The final 12 Lighthouse runs and exact mobile LCP exceptions are in PRE_DEPLOYMENT_REPORT.md. Local Vercel Insights 404s affected Best Practices. Live delivery and field data remain separate checks.
