# Yopo Expedite production release

**PASS — Deployed successfully on December 18, 2026.** Vercel reported success for the pushed commit at 14:16 UTC. The [production site](https://www.yopoexpedite.com/) serves the new 29-page sitemap and the reviewed content. No release blocker was observed.

## Release and rollback

| Reference | Git commit | Vercel |
| --- | --- | --- |
| Production | [cbcd08ca496ddb9e8db4513615b83f3211009296](https://github.com/denitrajkov/yopo-transport/commit/cbcd08ca496ddb9e8db4513615b83f3211009296) | [7z7QQxPc37ExRkhnpsfzkBoyc598](https://vercel.com/denitrajkovs-projects/yopo-transport/7z7QQxPc37ExRkhnpsfzkBoyc598) |
| Previous production, December 10 | [a3177ab692ae57faf0079cbdf4ac4846df9bbaa8](https://github.com/denitrajkov/yopo-transport/commit/a3177ab692ae57faf0079cbdf4ac4846df9bbaa8) | [EdHawMpCuFddGNq36db5yQsnTex6](https://vercel.com/denitrajkovs-projects/yopo-transport/EdHawMpCuFddGNq36db5yQsnTex6) |

The approved commit on denitrajkov/yopo-transport main was `feat: comprehensive SEO optimization and performance improvements`. Its direct parent is the rollback commit. The reviewed fingerprint matched before staging. A normal push advanced main by one commit, with 51 files changed, 912 insertions and 881 deletions. No settings, credentials, DNS or Google properties changed. This post-release document is local and outside that commit.

If rollback becomes necessary, obtain authorization, restore the December 10 deployment in Vercel, then check domain routing, indexing, consent and forms. Preserve Git history. Reconcile source with an approved follow-up change before releasing again.

## Live checks

| Status | Area | Finding |
| --- | --- | --- |
| PASS | Sitemap and robots | [XML sitemap](https://www.yopoexpedite.com/sitemap.xml) and [robots.txt](https://www.yopoexpedite.com/robots.txt) returned 200. XML parsed, exactly matching all 29 expected URLs. Public content allowed, /api/ excluded, correct sitemap declaration. |
| PASS | Initial HTML | All 29 pages returned 200 directly. Unique titles and descriptions matched the approved build. One canonical and one H1 each, en-US, correct OG URLs, social metadata, large Twitter cards, index and follow directives, no conflicting noindex header. |
| PASS | Structured data | Parsed JSON-LD and checked Organization, LocalBusiness, WebSite and route-specific types, including six Service and ten BlogPosting pages. This does not certify Google rich result eligibility. |
| PASS | Links and rendering | No unknown internal page paths or orphan pages. Chrome sweep of all 29 pages at widths 390 and 1440 found no document overflow, missing main image alt attributes, page exceptions or failed first-party resources observed during the sweep. No exhaustive device or visual comparison. |
| PASS | Canonical domain | HTTPS www returned 200. HTTPS apex and HTTP www each returned 308 then 200. No loops. |
| WARNING | HTTP apex | HTTP apex returned 308 to HTTPS apex, then 308 to HTTPS www and 200. Existing edge behavior retained. |
| PASS | Legacy paths | Five named legacy paths and three numbered variants returned 301 to the intended routes. /contact/ normalized to /contact and /about-us/?test=1 preserved its query. /hello-world returned 410. Unknown top-level, service and article routes returned 404. |
| PASS | Confirmations | Contact, driver and dispatcher thank-you URLs returned 200 with noindex. They were excluded from the sitemap. |
| PASS | Navigation | Opened and dismissed the mobile menu via Escape, then navigated through Services, Full Truckload and the quote CTA. Desktop homepage quote navigation reached the shared contact form. Driver chat opened. |
| PASS | Form UI | Contact and quote selection worked. Native validity checks rejected empty forms. Contact, driver and dispatch showed 3, 8 and 7 required controls respectively. Both application upload inputs were present. No submit action, file upload or email was performed. |
| PASS | Consent and tags | No GA4 or Meta library requests after declining. After consent, gtag.js and fbevents.js each returned 200 once and initialized. One quote_click entered the data layer. Withdrawing consent persisted declined and neither script reloaded on subsequent full navigation. Analytics collection requests were blocked in the consent test. |
| MANUAL ACTION REQUIRED | Resend | HEAD requests matched /api/quote-request, /api/driver-application, /api/dispatch-application and /api/chatbot-lead. Each correctly rejected HEAD with 405. Server-side mail construction now occurs on the send path. Credentials, provider acceptance, routing, attachments and inbox delivery remain untested. |

## Live Lighthouse measurements

Lighthouse 13.9.0 in Chrome against HTTPS production, one run per page and device profile. Runs started after Vercel reported success. Local clock timestamps differ from GitHub status time. All modern Next.js script paths in the deployed HTML matched the measured resources. Chrome skipped the legacy nomodule fallback. These are lab measurements, with no field INP or search ranking inference.

| Page | Device | Performance | SEO | Accessibility | Best Practices | LCP (s) | CLS | TBT (ms) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | mobile | 100 | 100 | 100 | 100 | 1.57 | 0.0000 | 35 |
| / | desktop | 100 | 100 | 100 | 100 | 0.58 | 0.0000 | 0 |
| /services | mobile | 96 | 100 | 100 | 100 | 2.76 | 0.0000 | 22 |
| /services | desktop | 100 | 100 | 100 | 100 | 0.79 | 0.0000 | 0 |
| /services/full-truckload | mobile | 100 | 100 | 100 | 100 | 1.25 | 0.0000 | 32 |
| /services/full-truckload | desktop | 100 | 100 | 100 | 100 | 0.50 | 0.0000 | 0 |
| /contact | mobile | 99 | 100 | 100 | 100 | 1.88 | 0.0000 | 20 |
| /contact | desktop | 100 | 100 | 100 | 100 | 0.72 | 0.0002 | 0 |
| /become-a-driver | mobile | 99 | 100 | 100 | 100 | 2.15 | 0.0000 | 24 |
| /become-a-driver | desktop | 100 | 100 | 100 | 100 | 0.47 | 0.0000 | 0 |
| /blog/real-time-fleet-visibility-matters | mobile | 99 | 100 | 100 | 100 | 2.15 | 0.0000 | 25 |
| /blog/real-time-fleet-visibility-matters | desktop | 100 | 100 | 100 | 100 | 0.51 | 0.0000 | 0 |

**WARNING — Mobile Services LCP exceeded 2.5 seconds.** Monitor field data and review image delivery and critical rendering requests if the result persists. All 12 performance scores exceeded 90.

## Remaining manual verification

1. Obtain separate approval before any production submission or email. Use approved synthetic data and test recipients for all four APIs. Check successful and rejected submissions, delivery and one conversion per success.
2. Confirm event receipt, attribution and deduplication in existing GA4 and Meta reporting. Check consent behavior on real devices. The script tests confirm browser behavior only.
3. In the verified Search Console domain property, review sitemap processing, inspect representative URLs and monitor indexing and canonical selection. Review rich result eligibility and field LCP, INP and CLS as data accumulates.

## Live URL inventory

Each path below passed status, metadata, canonical, indexability and structured data checks. The expected titles are taken from the reviewed build and compared against live initial HTML.

| Path | Title | Status |
| --- | --- | --- |
| [/](https://www.yopoexpedite.com/) | Chicago Trucking & Freight Company \| Yopo Expedite | 200 PASS |
| [/about](https://www.yopoexpedite.com/about) | About Yopo Expedite \| Chicago-Area Trucking Company | 200 PASS |
| [/services](https://www.yopoexpedite.com/services) | FTL, LTL & Expedited Freight Services \| Yopo Expedite | 200 PASS |
| [/for-shippers](https://www.yopoexpedite.com/for-shippers) | Reliable Freight Carrier for Shippers \| Yopo Expedite | 200 PASS |
| [/for-brokers](https://www.yopoexpedite.com/for-brokers) | Trusted Carrier Partner for Freight Brokers \| Yopo Expedite | 200 PASS |
| [/team](https://www.yopoexpedite.com/team) | Our Team \| Yopo Expedite Trucking | 200 PASS |
| [/blog](https://www.yopoexpedite.com/blog) | Trucking & Freight Insights Blog \| Yopo Expedite | 200 PASS |
| [/careers](https://www.yopoexpedite.com/careers) | Trucking Careers in Chicago, IL \| Yopo Expedite | 200 PASS |
| [/become-a-driver](https://www.yopoexpedite.com/become-a-driver) | CDL Truck Driver Jobs – Chicago Area \| Yopo Expedite | 200 PASS |
| [/apply-for-dispatch](https://www.yopoexpedite.com/apply-for-dispatch) | Truck Dispatcher Jobs – Chicago Area \| Yopo Expedite | 200 PASS |
| [/contact](https://www.yopoexpedite.com/contact) | Contact Us & Request a Freight Quote \| Yopo Expedite | 200 PASS |
| [/privacy-policy](https://www.yopoexpedite.com/privacy-policy) | Privacy Policy \| Yopo Expedite | 200 PASS |
| [/fleet](https://www.yopoexpedite.com/fleet) | Dry Van Fleet & Carrier Safety \| Yopo Expedite | 200 PASS |
| [/services/freight-transportation](https://www.yopoexpedite.com/services/freight-transportation) | Nationwide Freight Transportation \| Yopo Expedite | 200 PASS |
| [/services/full-truckload](https://www.yopoexpedite.com/services/full-truckload) | Full Truckload Shipping (FTL) \| Yopo Expedite | 200 PASS |
| [/services/less-than-truckload](https://www.yopoexpedite.com/services/less-than-truckload) | Less Than Truckload Shipping (LTL) \| Yopo Expedite | 200 PASS |
| [/services/dry-van](https://www.yopoexpedite.com/services/dry-van) | 53-Foot Dry Van Transportation \| Yopo Expedite | 200 PASS |
| [/services/dedicated-transportation](https://www.yopoexpedite.com/services/dedicated-transportation) | Dedicated Transportation for Recurring Loads \| Yopo Expedite | 200 PASS |
| [/services/expedited-freight](https://www.yopoexpedite.com/services/expedited-freight) | Expedited Freight for Time-Sensitive Shipments \| Yopo Expedite | 200 PASS |
| [/blog/fleet-management-software-reduce-costs](https://www.yopoexpedite.com/blog/fleet-management-software-reduce-costs) | How Fleet Management Software Cuts Costs \| Yopo Expedite | 200 PASS |
| [/blog/gps-fleet-tracking-improves-driver-safety](https://www.yopoexpedite.com/blog/gps-fleet-tracking-improves-driver-safety) | 5 Ways GPS Tracking Supports Driver Safety \| Yopo Expedite | 200 PASS |
| [/blog/complete-guide-to-fleet-management-systems](https://www.yopoexpedite.com/blog/complete-guide-to-fleet-management-systems) | How Fleet Management Systems Work \| Yopo Expedite | 200 PASS |
| [/blog/route-optimization-reduce-fuel-costs](https://www.yopoexpedite.com/blog/route-optimization-reduce-fuel-costs) | How Route Optimization Reduces Fuel Costs \| Yopo Expedite | 200 PASS |
| [/blog/real-time-fleet-visibility-matters](https://www.yopoexpedite.com/blog/real-time-fleet-visibility-matters) | Real-Time Fleet Visibility for Shippers \| Yopo Expedite | 200 PASS |
| [/blog/preventive-maintenance-reduces-downtime](https://www.yopoexpedite.com/blog/preventive-maintenance-reduces-downtime) | How Preventive Maintenance Cuts Downtime \| Yopo Expedite | 200 PASS |
| [/blog/technology-transforming-trucking-industry](https://www.yopoexpedite.com/blog/technology-transforming-trucking-industry) | How Technology Is Changing Trucking \| Yopo Expedite | 200 PASS |
| [/blog/role-of-telematics-in-fleet-management](https://www.yopoexpedite.com/blog/role-of-telematics-in-fleet-management) | Telematics in Fleet Management \| Yopo Expedite | 200 PASS |
| [/blog/improve-fleet-efficiency](https://www.yopoexpedite.com/blog/improve-fleet-efficiency) | How to Improve Truck Fleet Efficiency \| Yopo Expedite | 200 PASS |
| [/blog/dispatch-software-streamlines-fleet-operations](https://www.yopoexpedite.com/blog/dispatch-software-streamlines-fleet-operations) | How Dispatch Software Coordinates Loads \| Yopo Expedite | 200 PASS |
