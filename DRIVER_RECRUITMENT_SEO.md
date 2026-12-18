# Owner operator recruitment at Yopo Expedite

Reviewed December 18, 2026 against `main` at `cbcd08ca496ddb9e8db4513615b83f3211009296`. The changes are local and ready for release review. Nothing in this update has been committed, pushed or deployed.

**Goal** — Increase completed applications from qualified US owner operators. Use `driver_application_submit` to measure consented completions and recruiting's aggregate screening results to measure quality. A successful form response alone cannot verify ownership, experience or route fit.

## What the audit found

- The existing [application page](https://www.yopoexpedite.com/become-a-driver) and several entry links addressed drivers broadly. Applicants could reach the CDL upload without a clear distinction between owner operators and company drivers. The form accepted zero years of experience.
- Route choice, rates, preparation and next steps needed to be clear before someone shared a license. Chat, promotional copy and the confirmation message included unverified conditions or timing. Careers had an empty job list next to a general driver application.
- On mobile the application was behind the navigation menu. A prominent action in the existing header could improve discovery without another floating control.
- The existing completion event gave limited insight into where people stopped. The API also returns success for the anti-spam field. A response body alone was insufficient evidence of a real submission.
- The retained form asks for a date of birth and CDL at first contact. This is the largest potential privacy and completion concern. No baseline abandonment or applicant quality data was supplied.

## Page and entry points

| Element | Local implementation |
| --- | --- |
| Canonical | `https://www.yopoexpedite.com/become-a-driver` |
| Title | Owner Operator Trucking Jobs \| Yopo Expedite |
| Description | Explore owner operator opportunities with Yopo Expedite. Local, regional and OTR routes. Minimum 2 years of driving experience. Apply online today. |
| H1 | Owner Operator Opportunities at Yopo Expedite |
| Social and search | Page-specific Open Graph and Twitter text, canonical sharing URL and existing truck image. WebPage and BreadcrumbList JSON-LD use the existing site and organization references. |
| Page content | Experience threshold, availability caveat and CDL preparation above the form. Route questions, recruiting contacts and five expandable FAQs cover local availability, company drivers, documents, rates and next steps. |
| Contacts | Call +1 708 550 4407 and ask for recruiting, or email safety@yopoexpedite.com for questions. Direct license uploads to the form only. |

The homepage, desktop and mobile header, Careers, Fleet, footer and relevant Safety, Maintenance and Fuel & Costs articles point to one application. The existing header offers **Apply Now** on the application page. The `#application` target brings the form into view below the header and supports keyboard focus. The `#recruiting` link lets applicants ask about rates and settlement terms before uploading a CDL.

The application remains first on small screens and retains the two-column desktop design. The chat launcher takes less space beside the form. Chat answers use the confirmed minimum and avoid unverified truck, driving record, mileage and response commitments. The non-indexable confirmation page tells applicants that no repeat submission is needed.

## Keyword mapping

Use the existing application URL for all transactional searches. The phrases below describe intent. They do not imply open positions or measured search volumes.

| Search intent and example queries | Where the page answers it |
| --- | --- |
| Owner operator jobs · Owner operator trucking jobs | Title, H1, eligibility statement and application |
| Trucking companies hiring owner operators | Who the form serves, how review works and how to confirm availability |
| CDL A owner operator jobs | Application checklist and FAQ about asking recruiting to confirm license class |
| Owner operator jobs Chicago · Owner operator jobs Illinois | Markham location and local pickup area discussion. No city-specific vacancy claim. |
| Local owner operator trucking jobs · Regional owner operator jobs · OTR owner operator jobs | Route descriptions and questions about pickup radius, preferred states and time on the road |
| Midwest owner operator opportunities | Regional lane preferences and FAQ on current freight needs |

Keep the job intent on this URL. Link supporting articles to it with descriptive text. Avoid competing application pages, city variants and internal UTM tags.

## Application usability and privacy

| Finding | Implemented behavior and limits |
| --- | --- |
| Required information | Eight visible controls remain required. First name, last name, email, phone, date of birth, completed years driving, CDL and application consent. The hidden `website` spam trap remains separate. |
| Contact and experience | Native email validation with capitalization and spelling checks off, phone format check for 10–15 digits with common separators and optional extension, whole years from 2 to the existing limit of 60. These checks cannot verify identity or license history. |
| Truck and lane questions | No new fields or application payload changes. Recruiting should confirm ownership, equipment, license class, home base and lane fit during screening. |
| Upload | Instructions precede the picker. Check for empty files, unsupported file types and oversized uploads. Retain on-device resizing attempts for larger photos and the 4 MiB limit after processing. A photo the browser cannot resize may require a smaller file. File names and types are hints, not proof of contents. |
| Errors and recovery | Native field feedback, upload and rate-limit guidance, an announced error with a recruiting link and a disabled submit button during submission. A failed request unlocks retry. Uncertain receipt prompts the applicant to check before resending. |
| Accessibility | Mobile input sizing, larger controls, associated labels and help text, focusable form and contact targets, native FAQ controls and a privacy link that opens separately. |
| Consent and transport | Required application consent is separate from optional analytics consent. Explicit multipart POST keeps fields out of the query string, including before JavaScript loads. The enhanced confirmation flow requires JavaScript. |

`src/components/BecomeDriverForm.tsx` still sends the existing keys to `/api/driver-application`. The unchanged handler in `src/app/api/driver-application/route.ts` uses Resend to send the date of birth and license attachment to safety@yopoexpedite.com. The browser enforces the new minimum. The API does not independently enforce all required fields, experience, consent or file checks. Direct requests can bypass browser validation.

**Separate decision for recruiting and privacy review** — Consider a shorter first contact followed by an authenticated, restricted document upload after initial screening. Confirm who may view documents, how consent is recorded, retention and deletion periods and how to avoid mailbox copies. Review server validation and duplicate handling with the backend owner. These changes require explicit approval. The current email destination, document collection stage and backend contract are unchanged.

## Analytics and conversion measurement

`src/components/GoogleAnalytics.tsx` retains GA4 measurement ID `G-WCEF3QM8K2`. Every custom event below requires accepted cookie consent and an available tag. Its only explicit GA4 parameter is `page_location`, built from origin and pathname. Application data, field names, file details, error bodies, query strings and fragments are omitted from that parameter.

| Exact GA4 event | Trigger and duplicate handling | Source | GA4 treatment |
| --- | --- | --- | --- |
| `driver_apply_click` | One delegated click listener for internal links to the driver page from another page, or to `#application` on the driver page. Repeat clicks are distinct actions. Direct landings need no click. | `src/components/GoogleAnalytics.tsx` | Engagement |
| `driver_form_start` | First change to a visible application input, once per mounted form. Focusing a field and editing the spam trap do not count. | `src/components/BecomeDriverForm.tsx` | Engagement |
| `driver_form_error` | First invalid field in a native validation pass, or one rejected file, oversized upload, network failure or unsuccessful response per attempted submission. Another attempt can raise another error. | `src/components/BecomeDriverForm.tsx` | Diagnostic |
| `driver_application_submit` | HTTP success and literal `success: true` with an empty trimmed spam trap. The synchronous submission lock blocks simultaneous requests. The confirmation route emits no conversion. | `src/components/BecomeDriverForm.tsx` | **Primary recruitment Key Event** |

The same success guard calls Meta `Lead` via `src/lib/fbq.ts` without applicant parameters. The helper rechecks consent. Declined or withdrawn consent suppresses custom tracking. Missing or blocked tags do not prevent an application. Starts before consent are not replayed. Separate submissions from new visits or tabs are not deduplicated across sessions.

`src/proxy.ts` filters query parameters on the application and its confirmation page, including redirects to those destinations, before page tags load. Supported public UTM labels and common platform click IDs can pass. Unrecognized parameters such as custom referral keys are dropped. Cleanup alone uses a temporary 307. Existing permanent redirects retain their 301 status. This filter cannot recognize every personal value placed in a permitted label. Only use generic campaign labels and never put applicant details, access tokens or document links in URLs.

### How to judge results after release

1. Confirm the Key Event designation in GA4 without changing other conversions. Review automatic GA4 form events and Meta automatic matching or data collection settings for privacy. Exclude automatic `form_start` and `form_submit` events from the custom completion count. External settings and event delivery were not verified here.
2. Use a landing or application page view as the entry step for direct visitors. For internal journeys, inspect `driver_apply_click` by source page. Then compare sessions containing a start, an error and a successful submission. A user can recover from an error. Count distinct sessions for rates.
3. Compare matched 28-day periods by device, source, medium and campaign. Report completed applications, sessions with completion divided by application-page sessions, and sessions with completion after a start divided by sessions with a start. Use error sessions to prioritize improvements. New events need a post-release baseline.
4. Have recruiting count unique applications received, screened and qualified, and record the qualified share of screened applications. Track actual qualified volume alongside GA4. Consent, blocking and duplicate applicants can cause totals to differ. Avoid sending individual screening results or identifiers to ad or analytics platforms. Source-level qualification requires a separately approved attribution process.

## Organic campaign links

Use these external links with consistent lowercase labels, following [Google's campaign URL guidance](https://support.google.com/analytics/answer/10917952?hl=en). Keep `utm_campaign=owner_operator_us` stable. Source identifies the publisher, medium distinguishes social from referrals and content distinguishes placements. Compare session attribution in GA4 after consent. No campaigns, advertisements or posts have been created.

| Placement | Copyable landing URL |
| --- | --- |
| Facebook trucking groups | <https://www.yopoexpedite.com/become-a-driver?utm_source=facebook&utm_medium=social&utm_campaign=owner_operator_us&utm_content=trucking_groups> |
| Facebook company page | <https://www.yopoexpedite.com/become-a-driver?utm_source=facebook&utm_medium=social&utm_campaign=owner_operator_us&utm_content=company_page> |
| Instagram | <https://www.yopoexpedite.com/become-a-driver?utm_source=instagram&utm_medium=social&utm_campaign=owner_operator_us&utm_content=profile> |
| TikTok | <https://www.yopoexpedite.com/become-a-driver?utm_source=tiktok&utm_medium=social&utm_campaign=owner_operator_us&utm_content=profile> |
| LinkedIn | <https://www.yopoexpedite.com/become-a-driver?utm_source=linkedin&utm_medium=social&utm_campaign=owner_operator_us&utm_content=company_post> |
| Balkan Truckers | <https://www.yopoexpedite.com/become-a-driver?utm_source=balkan_truckers&utm_medium=referral&utm_campaign=owner_operator_us&utm_content=community_post> |
| Driver referrals | <https://www.yopoexpedite.com/become-a-driver?utm_source=driver_referrals&utm_medium=referral&utm_campaign=owner_operator_us&utm_content=share_link> |
| Job boards | <https://www.yopoexpedite.com/become-a-driver?utm_source=job_board&utm_medium=referral&utm_campaign=owner_operator_us&utm_content=listing> |

Use a generic public referral link for all drivers. For a board that requires a specific opening, wait for a confirmed role and approved disclosures. Replace `job_board` with the board's public slug when known. Share in communities only where permitted. Keep tagged links out of site navigation, canonical tags and the sitemap.

## Google for Jobs and business approvals

**JobPosting remains disabled.** The current application collects general interest. `src/lib/careers.ts` has no individual listings. No specific active role, dates or engagement terms were supplied. [Google's JobPosting guidance](https://developers.google.com/search/docs/appearance/structured-data/job-posting) requires a real vacancy with a dedicated detail page and matching visible information. A general application page does not qualify.

Before publishing a vacancy, obtain and verify the following.

- Recruiting must confirm that the role is open, the hiring organization, job title, duties, requirements, working hours, available lanes and actual reporting location including country. A nationwide service area does not establish a job location. Driving work should never be labelled remote.
- Confirm the engagement arrangement before setting `employmentType`. Use `CONTRACTOR` only if it is accurate. Confirm CDL class, how the experience minimum is assessed, ownership and equipment rules, schedule and any other terms to be advertised.
- Get the original posting date, closing date if applicable, stable job identifier and an owner for taking down closed listings. Supply `datePosted` and use `validThrough` when there is an expiry. Remove or expire the markup when the role closes.
- Have the responsible reviewer check applicable compensation disclosures, rates, deductions, settlement terms and all vacancy details before publication. Omit unsupported pay figures, mileage, bonuses, insurance, home time and response promises.
- Verify a working application path for that role, match visible copy to the structured data, test with Google's Rich Results Test and check the indexed URL after an approved release.

No extra terms are needed for the current general page. A dedicated recruiting number, hours and approved onboarding steps would assist future revisions. Until verified, use the main line and existing careers email.

## Editorial plan

These briefs require interviews and company review before publication. Each article should answer a different question and link once to the existing application. Check current posts for overlap first. No articles or new URLs were published.

| Proposed article | Evidence to obtain and reader takeaway | Next step for the reader |
| --- | --- | --- |
| Owner Operator Opportunities in Chicago and Illinois | Dispatch explains how pickup radius and home base affect lane fit around Markham. Use approved examples without implying availability. | Check current routes with recruiting. |
| What Owner Operators Should Look for in a Trucking Company | Interview recruiting and operations to build a carrier comparison checklist covering communication, support and settlement documents. | Review the application criteria. |
| Local vs Regional vs OTR Owner Operator Opportunities | Dispatch compares typical trip patterns and planning trade-offs with verified examples. Avoid fixed schedule or mileage promises. | Choose route preferences to discuss. |
| How to Prepare for an Owner Operator Application | Walk through the actual eight controls, readable file preparation, privacy and error recovery using fictional data. | Gather documents and apply through the form. |
| Questions to Ask Before Joining a Motor Carrier | Ask recruiting and settlement staff for a practical call agenda about terms, deductions, equipment and written agreements. | Ask about current terms before applying. |
| Understanding Owner Operator Onboarding | Recruiting and safety staff verify what follows submission, who handles documents and where applicants can ask for help. | Review the process and apply when ready. |

## Validation results

All checks used the local production build. No live forms were submitted and no email was sent. Browser tests intercepted submission requests and used simulated analytics calls. The results verify application behavior, not production inbox delivery, GA4 reports or Meta attribution.

| Check | Result |
| --- | --- |
| Production build | Passed on Node 24.24.0, Next.js 16.3.2, default Turbopack. `npm run build` generated 42/42 static entries including framework and non-public entries. |
| Code checks | `npm run lint`, TypeScript `tsc --noEmit --incremental false` and `git diff --check` passed. Git reported line-ending conversion notices on Windows. |
| Crawl and metadata | All 29 public sitemap pages responded successfully, including 10 articles and six service pages. Checked unique titles and descriptions, index directives, canonicals, social tags, JSON-LD and internal links. No orphaned public pages or broken internal paths found. Three confirmation pages remained noindex. |
| Before and after | Compared selected head tags and JSON-LD across 34 generated HTML files. Only `/become-a-driver` changed. No JobPosting appeared. The API, destinations, cookie consent component, Meta integration, Search Console setup, package files and unrelated SEO settings were preserved. |
| Routing and attribution | Legacy, trailing slash and canonical host redirects, missing URLs and retired WordPress paths behaved as expected. Each of the eight campaign examples returned 200 with a clean canonical. The legacy `/drive-with-us/` redirect retained the campaign tags. Query cleanup passed on both driver pages. |
| Mocked application | Checked required controls, minimum experience, phone, email, empty and oversized files, multipart field names, 413, 429, HTTP 500 with a positive body and HTTP 200 with a negative body. Failures generated no lead. A retry with two simultaneous submits produced one request, one GA4 success and one Meta Lead with consent. |
| Consent and regression | Checked click, start, validation errors, spam trap, declined and withdrawn consent, confirmation reload and custom event parameters. No duplicate conversions. Tested intercepted failure and success flows for contact, quote and dispatcher applications. |
| Layout and accessibility | No horizontal overflow on the 29-page sweep at 360, 768, 1024 and 1440 px. Focused checks from 320 to 1440 px included the fixed header, menu, keyboard focus, chat, FAQ, recruiting links, form and reduced motion. No automated axe WCAG 2.0/2.1 A or AA violations in the desktop sweep or focused mobile and desktop driver checks. The broad layout sweep used substituted image responses. |

### Lighthouse 13.9.0

Single local Chrome lab runs against `next start`. Timing values are rounded. LCP measures largest contentful paint, CLS measures layout shift and TBT measures blocking time.

| Page | Profile | Performance | Accessibility | SEO | Best Practices | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Application | Mobile | 100 | 100 | 100 | 96 | 0.76 s | 0 | 23 ms |
| Application | Desktop | 100 | 100 | 100 | 96 | 0.22 s | 0 | 0 ms |
| Home | Mobile | 99 | 100 | 100 | 96 | 2.26 s | 0 | 20 ms |
| Home | Desktop | 100 | 100 | 100 | 96 | 0.49 s | 0 | 0 ms |
| Careers | Mobile | 98 | 100 | 100 | 96 | 2.49 s | 0 | 22 ms |
| Careers | Desktop | 100 | 100 | 100 | 96 | 0.67 s | 0 | 0 ms |

All six runs logged a local 404 for `/_vercel/insights/script.js`, which Vercel serves on its platform. The integration was left intact. Verify the script after deployment. Local scores cannot establish real-user INP, accessibility for every user, search rankings or improvement in qualified applications.

## Release decision

The general recruitment update is ready for owner review. No known failing local checks remain. Explicit approval is required before committing, pushing or deploying. A push to `main` triggers production deployment. Keep the older `POST_DEPLOYMENT_REPORT.md` separate from these changes.

After an approved release, verify the public page and redirects, campaign attribution, consent, tags, mobile file selection and assistive technology behavior. Inspect real reporting and delivery only through authorized access. Use intercepted requests for QA. Any live submission, test email, external account change, document collection change or vacancy publication requires separate authorization.
