# Owner operator recruitment production release

**Deployed successfully on December 18, 2026.** Vercel reported success for the pushed commit at 15:35:44 UTC. The [live application page](https://www.yopoexpedite.com/become-a-driver) serves the approved owner operator content. All requested checks that could be performed without a live application or external account access passed. No rollback is indicated.

## Production references

| Reference | GitHub commit | Vercel deployment |
| --- | --- | --- |
| Production | [3f80c634e10fca973a8a0f4e342b8b4966c6400d](https://github.com/denitrajkov/yopo-transport/commit/3f80c634e10fca973a8a0f4e342b8b4966c6400d) | [4pP54YNa124cAKGY7qkHrxXSTjdk](https://vercel.com/denitrajkovs-projects/yopo-transport/4pP54YNa124cAKGY7qkHrxXSTjdk) |
| Rollback, direct parent | [cbcd08ca496ddb9e8db4513615b83f3211009296](https://github.com/denitrajkov/yopo-transport/commit/cbcd08ca496ddb9e8db4513615b83f3211009296) | [7z7QQxPc37ExRkhnpsfzkBoyc598](https://vercel.com/denitrajkovs-projects/yopo-transport/7z7QQxPc37ExRkhnpsfzkBoyc598) |

- Repository `denitrajkov/yopo-transport`, branch `main`, Vercel project `yopo-transport`. GitHub's Vercel status for the exact production SHA was `success`. The public domain served the new title and content.
- Commit message `feat: optimize owner operator recruitment SEO and application conversions`.
- Local and remote `main` matched the rollback SHA before the commit. A normal fast-forward push advanced both by one commit. The remote SHA and deployment status were checked again after validation.
- Only the 13 reviewed source files and [DRIVER_RECRUITMENT_SEO.md](./DRIVER_RECRUITMENT_SEO.md) were committed. All 14 staged and committed file contents matched the reviewed Git hashes. The release added 455 lines and removed 132. Review found no secrets, applicant records, environment files or temporary artifacts.
- The pre-existing untracked `POST_DEPLOYMENT_REPORT.md` retained its original SHA-256 checksum. This report is also local and outside the production commit. No Vercel, DNS, environment, Analytics or Search Console settings were changed.

## Pre-deployment verification

Node 24.24.0 and Next.js 16.3.2 completed the default Turbopack production build with 42 of 42 static entries generated. Lint, TypeScript, working-tree and staged whitespace checks passed. Windows line-ending notices did not affect the committed content.

The local crawl covered all 29 public pages, internal links, redirects, indexing, accessibility and responsive layouts. The selected metadata and JSON-LD comparison across 34 generated HTML files showed a change only on `/become-a-driver`. Mocked contact, quote, driver and dispatcher flows passed. Driver tests covered invalid inputs and files, HTTP 413 and 429, conflicting HTTP and response body statuses, consent changes, spam-trap handling, retries and duplicate prevention.

## Live SEO and content

| Area | Verified result |
| --- | --- |
| Application page | HTTP 200. Title **Owner Operator Trucking Jobs \| Yopo Expedite**. H1 **Owner Operator Opportunities at Yopo Expedite**. |
| Meta description | Explore owner operator opportunities with Yopo Expedite. Local, regional and OTR routes. Minimum 2 years of driving experience. Apply online today. |
| Content | Confirmed the two-year minimum, route availability caveat, local, regional and OTR options, five FAQs, company-driver distinction, rates and settlement guidance, recruiting contacts and application instructions. |
| Sitemap and robots | The [sitemap](https://www.yopoexpedite.com/sitemap.xml) contained the same 29 unique public URLs as the build. [Robots directives](https://www.yopoexpedite.com/robots.txt) matched the build, allowed public crawling, excluded `/api/` and referenced the sitemap. |
| All public URLs | 29 of 29 returned HTTP 200 directly. All had distinct titles and descriptions, matching canonical and Open Graph URLs, index and follow directives and no conflicting X-Robots-Tag. Driver, contact and dispatcher confirmation pages remained noindex. |
| Unrelated pages | Live titles, descriptions, canonical tags, H1s, robots tags, Open Graph and Twitter metadata and parsed JSON-LD matched the approved build. The 28 unrelated public pages retained their prior SEO metadata. |
| Structured data | JSON-LD parsed successfully across all 29 public pages. No JobPosting was present. Keep it disabled pending a confirmed specific vacancy, working terms, locations, dates and disclosure review. |
| Redirects | The non-www driver URL redirected once to HTTPS www. The legacy `/drive-with-us/` link preserved the test UTM parameter. The driver page removed an unknown parameter while keeping the public campaign label. Each final URL returned 200. |
| Campaigns | All eight [documented URLs](./DRIVER_RECRUITMENT_SEO.md#organic-campaign-links) returned 200 directly with the clean application canonical and matching metadata. Placements covered Facebook groups, Facebook company page, Instagram, TikTok, LinkedIn, Balkan Truckers, driver referrals and job boards. |

**Resolved test discrepancy** — The first crawl compared the homepage canonical and sitemap URL as raw strings. The canonical omits the root slash and the sitemap includes it. The live canonical exactly matched the reviewed build and the previous SEO metadata. The repeat crawl normalized URLs for equivalence and retained strict comparisons against the raw build tags. All 29 passed without a site change.

## Application and analytics

| Check | Evidence and scope |
| --- | --- |
| Recruitment links | Verified visible links from the homepage, Careers, Fleet, three relevant blog articles, header and footer. The mobile Apply Now link focused the application below the fixed header. Recruiting contact links, FAQ expansion and the chat application action worked. |
| Form UI | One application form with eight required fields, multipart POST destination `/api/driver-application`, two-year minimum, PDF or image input and unchecked application consent. Empty, malformed phone and email, and below-minimum experience checks rejected invalid input. No production submission or file selection occurred. |
| Layout | Checked widths of 320, 360, 390, 768, 1024 and 1440 px. No horizontal overflow or chat launcher overlap with the form. No uncaught page errors in the tested flow. |
| Consent and scripts | No GA4 or Meta library requests before consent or after declining. Acceptance loaded `gtag.js` and `fbevents.js` once each with HTTP 200. Confirmed `G-WCEF3QM8K2` initialization and the loaded Pixel function. A single recruitment CTA click queued one `driver_apply_click`. Withdrawal stopped the custom click event and persisted across reload. Collection requests were blocked during this browser check. |
| Duplicate conversions | Replayed the deployed driver and confirmation pages and scripts in a network-disabled browser on a reserved test origin, using synthetic values, a dummy byte buffer and mock responses. Two simultaneous attempts produced one mock request per attempt pair. A failed response produced one start and one error with no lead. The successful retry produced exactly one `driver_application_submit` and one Meta `Lead`. A confirmation reload and a further mock success after consent withdrawal produced no additional conversions. Custom GA4 parameters contained only the page origin and path. |
| Resend | The API source and email routing were unchanged from the rollback commit. HEAD requests to driver, quote, dispatcher and chat endpoints returned the expected 405 for unsupported methods. These checks establish route presence only. No live application, document upload, provider send or test email occurred. |

## Production Lighthouse results

Lighthouse 13.9.0 ran in Chrome against the public HTTPS pages after deployment success was confirmed. The active production script URLs matched the measured resources for both profiles on all three pages. The machine clock differed from the GitHub status clock. The release time above comes from the Vercel status.

| Page | Profile | Performance | Accessibility | SEO | Best Practices | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Become a Driver | Mobile | 100 | 100 | 100 | 100 | 1.15 s | 0 | 44 ms |
| Become a Driver | Desktop | 100 | 100 | 100 | 100 | 0.30 s | 0 | 0 ms |
| Home | Mobile | 100 | 100 | 100 | 100 | 1.55 s | 0 | 27 ms |
| Home | Desktop | 100 | 100 | 100 | 100 | 0.58 s | 0 | 0 ms |
| Careers | Mobile | 100 | 100 | 100 | 100 | 1.41 s | 0 | 30 ms |
| Careers | Desktop | 100 | 100 | 100 | 100 | 0.57 s | 0 | 0 ms |

LCP is largest contentful paint, CLS is cumulative layout shift and TBT is total blocking time. These are rounded single-run lab results. The Vercel Insights script returned HTTP 200 in production, resolving the local-only Lighthouse warning. Lighthouse still identified resource dependency chains and some image delivery and render-blocking opportunities.

## Remaining limits and follow-up

- Confirm provider acceptance, attachment handling and inbox delivery using an authorized real submission or separately approved test. Review access and retention for the existing emailed CDL workflow. The two-year rule is enforced in the browser. The unchanged backend does not independently enforce every browser check.
- Review GA4 Key Event designation, campaign attribution and Meta reporting with authorized account access. Client event counts cannot confirm downstream processing or deduplication across separate sessions. Keep `driver_application_submit` as the primary recruitment conversion and compare aggregate screened and qualified applications over time.
- Monitor real-user performance and Search Console indexing. Lab results and indexable markup cannot establish actual rankings, index coverage or conversion lift. Physical mobile document selection and manual assistive technology review remain optional follow-up checks.

## Rollback options

If a regression is confirmed, obtain authorization before restoring the previous deployment in Vercel. Alternatively, revert `3f80c634e10fca973a8a0f4e342b8b4966c6400d` in a new reviewed commit and push normally to `main`. Preserve history and reconcile the production and source versions before another release. Recheck domain routing, the application, metadata, consent and conversion behavior after any rollback.
