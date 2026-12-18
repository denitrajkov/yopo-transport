# Yopo Expedite launch checklist

## Implemented locally

- [x] Shared metadata, en-US, canonical URLs, social cards and connected structured data.
- [x] Six service pages, fleet credentials, linked service cards and published article sitemap.
- [x] Removed mock reviews, unsubstantiated statistics, placeholder copy and unconfirmed vacancy markup.
- [x] Added keyboard and reduced motion support and conversion events for consented visits.
- [x] Default Turbopack production build, lint, types, local route checks and intercepted form flows. See SEO_AUDIT.md for scope.

- [x] Existing GA4 tag restored and verified locally with network collection blocked. Existing Google verification TXT record detected.
- [x] Six services supported by catalog and owner confirmation. Final 12 Lighthouse runs recorded in PRE_DEPLOYMENT_REPORT.md.

## Before publishing

- [ ] All six services are confirmed. Review recurring lane terms, 53-foot equipment, 24/7 dispatch versus office hours, cross-docks, recruiter requirements, staff directory permissions, article bylines, profiles and the existing map pin with operations. Confirm there is no unlisted vacancy. Keep JobPosting off until recruiting confirms a real role and dates.
- [ ] Preserve the existing server-only runtime RESEND_API_KEY. Verify sender domains and destinations using an approved test mailbox. Never use real CDL files in tests.
- [ ] Protect previews with host authentication. Use SEO_NOINDEX=1 for non-Vercel staging builds. Check VERCEL_ENV if using Vercel. Rebuild production without the staging flag.
- [ ] Both hostnames already reach HTTPS www. Preserve working Vercel domain settings. Review the two-hop HTTP apex redirect only if the platform permits consolidation. Check /about-us/?test=1 ends at /about?test=1 and monitor 404s.
- [ ] Keep npm run build with default Next.js Turbopack. Verify the Vercel override, Node version, CDN caching and compression in the existing project.
- [ ] Preserve the existing GA4 stream and automatic history measurement. The original public ID is restored. No analytics environment change is needed. Preserve NEXT_PUBLIC_META_PIXEL_ID if already configured. Review the approved privacy notice and third-party consent requirements.
- [ ] In the existing GA4 property, review enhanced measurement for duplicate leads and automatic collection of form or link data. Retain historical events. Check DebugView for quote_submit, contact_submit, driver_application_submit, dispatch_application_submit, phone_click, email_click and quote_click. Count a single successful lead per conversion and zero on confirmation reload. Avoid adding another tag.
- [ ] Keep the verified Search Console property and DNS records unchanged. Confirm ownership under Settings. No verification code or new property is required.
- [ ] Inspect the live robots.txt, sitemap.xml, canonical, JSON-LD and social previews. Check https://www.yopoexpedite.com/sitemap.xml in the existing property and submit only if missing. Inspect home, one service and one article with URL Inspection. Check Rich Results Test and Schema.org Validator. Confirm unknown URLs give 404, removed spam gives 410, and confirmation pages remain noindex.
- [ ] Confirm mobile form completion and test actual delivery only with authorization. Check desktop and mobile layouts, navigation, focus, video playback, chat and maps on real devices.
- [ ] Match the Google Business Profile to the verified operating name, phone and address. Verify customer access before displaying the yard address, choose accurate service areas, distinguish office and dispatch hours, add authorized photos and request genuine reviews.

## Editorial queue

Publish only after subject-matter review. Each piece should answer a specific customer question with an approved example.

| Priority topic | Evidence to collect | Destination |
| --- | --- | --- |
| Accurate freight quote requests | Annotated sample load with dimensions, ZIP codes and dock constraints | /contact |
| FTL versus LTL | Compare the same pallet set under two handling requirements | /services/full-truckload and /services/less-than-truckload |
| Freight shipping costs | Redacted rate breakdown and accessorial examples | /contact |
| Choosing a Chicago trucking company | Dispatch interview on local appointment constraints | /for-shippers |
| What brokers look for in a carrier | Approved onboarding checklist and update cadence | /for-brokers |
| Verifying DOT and MC numbers | Current SAFER walkthrough and separate authority lookup | /fleet |
| Dedicated truckload benefits | Anonymized recurring lane schedule and peak week comparison | /services/dedicated-transportation |
| Illinois Class A CDL careers | Recruiter-confirmed qualifications, routes and home time | /become-a-driver |

## Maintenance

Review indexing, redirects, search queries and conversion quality monthly. Monitor field LCP, CLS and INP over rolling 28-day periods. Recheck carrier records and recruiting details quarterly and after operational changes. Update service data and published posts before rebuilding. Remove expired jobs and associated markup promptly.
