# PPC landing-page conversion audit and pilot specification
Date: 2026-12-01
Status: **Source-based audit and controlled pilot plan; not a live experiment or confirmed lift.**

## Scope and evidence
Read `src/pages/AdLandingPage.tsx`, `src/data/adLandingPagesData.ts`, `src/data/customerReviews.ts`, `src/utils/analytics.ts`, and Phase XII/XIII docs. Public /lp pages were inaccessible to the external text browser (noindex pages); therefore visual inspection, real mobile screenshots, call provider and live tag verification remain **not tested**. Source registry currently defines **17 canonical paid service slugs**; earlier accepted Phase XIII inventory described 45 paid HTML routes, and current source assertions reference 47. Generated inventory and current deployed parity must be verified before stating an exact live count. Do not confuse canonical service concepts with generated aliases/translated routes.

## Tracking baseline — do not alter
- Source supports phone CTA deduplication, attribution capture (gclid, gbraid, wbraid, UTMs, city), Cloudflare Zaraz GA4 phone_click event when configured, optional Google tag, and Search Ads website-call forwarding for designated paid slugs.
- Phase XII documents GA4 `phone_click` as intent, not a completed call, and identifies that qualified call -> dispatch -> completed job -> revenue joins are not yet verified. Search Console account/property live status not verified in this audit.
- Keep all current phone numbers, Ads IDs/goals, scripts, callback, paid noindex, URLs, campaign parameters and landing-page routing intact.
- No Google Ads, LSA, GBP, CRM, analytics account or Cloudflare settings changed.

## Shared-template findings
Source layout: simplified brand/phone header; hero with service heading, short copy, CTA, three trust/availability bullets, one responsive image; three service bullets plus single review or link to reviews; FAQ (one to four questions); last CTA; sticky mobile call bar. Strengths: direct click-to-call, 56px CTA, sticky mobile button, on-topic H1, noindex, tracking hook, working review URL, responsive image srcSet.

**Gaps, to verify visually:** single testimonial frequently generic or reused, no service-level multi-review panel; little differentiating evidence; few tangible outcomes or process explanations; no side-by-side comparison on key replacement; FAQs sparse on many pages; all use nearly the same narrative order; photography quality and authenticity need manual verification. Fixed 10-15 minute average-arrival message appears on many older paid routes; ensure any claim is operationally supported and qualified appropriately. Some newer canonical-only pages omit a quoted testimonial in favor of a Google reviews link.

## Canonical service-family audit
Urgent: `car-lockout`, `house-lockout`, `emergency-locksmith`, `truck-lockout`, `broken-key-extraction`, `safe-lockout`, `storage-unit-lockout`.
- Prioritize speed, easy call, locality, availability, service fit and immediate reassurance. Keep pages short; reserve long FAQ after proof. Vehicle/truck imagery should show the actual service, not generic vans.

Automotive consideration: `car-key-replacement`, `lost-car-keys`, `car-key-fob-programming`, `ignition-repair`.
- Strengthen all-years/makes/models coverage, key-type inventory (transponders, remote-head keys, smart/proximity keys, key fobs), genuine vehicle-key reviews, no-tow convenience, same-day on-site cutting/programming, supported service process and objection answers. Verify all-vehicle breadth as owner-supplied operating claim; do not assert that each possible vehicle is guaranteed a working key without confirming job-specific constraints.

Planned/residential: `lock-rekeying`, `lock-repair`, `lock-change`, `deadbolt-installation`, `smart-lock-installation`.
- Lead with security, workmanship, hardware options and scheduling; explain rekey vs replace, fit and alignment, and show genuine installed work.

Planned/commercial: `commercial-locksmith`.
- Lead with business continuity, commercial door hardware, access changes, storefront and office use cases, relevant completed-work proof. Do not add unsupported claims.

## Premium design system
A. **Common conversion foundation**: clean brand mark + tappable verified number; intent-matched headline; concise outcome and specific differentiators; primary call CTA in hero; trust proof by service; strong mobile sticky call CTA; accessible, index-excluded paid routing; no navigation distractions; privacy and terms footer.
B. **Urgent layout**: phone CTA above fold, service territory, access scenarios, compact authentic review, two-step process, essential FAQ, final CTA.
C. **Automotive layout**: hero CTA + detailed on-site visual, key types, all years/makes/models statement, no-tow/dealership-logistics comparison (no unverified pricing/timing), 2-3 pertinent real reviews, 3-step service narrative, vehicle and fob FAQs, final CTA.
D. **Planned layout**: craftsmanship-led hero, lock/hardware options, job imagery, trust proof, benefits, meaningful FAQ, final CTA.
E. **Media**: ultra-realistic, high-resolution context-specific WebP/AVIF; supply responsive widths via existing optimization pipeline; preserve aspect ratios and low CLS. Clearly label generated illustrative work; never portray it as an actual job. No new images without approved final asset and measured page speed.
F. **Reviews**: use exact attributable approved review text and link to the source; group by service category. Do not reuse a generic review when category-matched evidence exists. Respect excluded reviews/images.
G. **Claim controls**: no pricing tables, licensed/insured or storefront claims, emergency responder language, unsupported guarantees, or unnecessary checklists before contacting.

## Priority pilot: /lp/car-key-replacement
Why: the page already handles one of the highest-intent and high-value service concepts, and existing source reviews specifically reference Honda Accord, Ford F-150 and Dodge Ram key work.

Proposed candidate copy:
- H1: `Car Key Replacement — We Come to Your Vehicle`
- Lead: `Lost, damaged, or need a spare car key? Pro Locksmith Tech provides same-day on-site key cutting and programming across South Florida. Our technicians serve all vehicle years, makes and models, and carry transponder keys, remote-head keys, smart keys, proximity keys and key fobs.`
- Verification note: service/part availability for the individual vehicle is confirmed by the team when scheduling.
- 3 key outcomes: replacement without towing; stocked key types; cutting and programming at the vehicle.
- Reviews: approved service-specific quotes from Roger Celler (2022 Honda Accord), Shai Mengelgrein (2019 Ford F-150), Jairo Cortez (2020 Dodge Ram). Use original text from `customerReviews.ts` only.
- Objections: no original key, transponder vs smart/proximity fobs, dealership/tow comparison, availability and what happens after calling.
- CTA labels: `Call for Car Key Replacement`, with original number forwarding logic unchanged.
- New illustration: premium realistic photo of automotive key cutting/programming in service context, optimized using existing image pipeline and labeled illustrative.

### Experiment protocol
1. Audit baseline by landing-page source/medium, device, phone_click, connected calls, qualified calls, completed jobs, and ad spend if source-backed; do **not** mistake phone_click for call completion.
2. Prepare candidate on a separate branch/preview, validate typecheck, all site/SEO/tracking/paid guard tests and mobile screenshots at 390/768/1440 px; check image formats and Lighthouse.
3. To run a real A/B test, arrange a stable traffic split with existing attribution intact and **explicitly approve the traffic/website release**; otherwise run a pre/post observational pilot, clearly caveated for changing traffic mix.
4. Primary outcome: *qualified connected calls per eligible paid landing-page visit*, if provider/session join permits. Otherwise report connected calls and page sessions separately. Secondary: phone-click rate, dispatch, completed-job cost, image LCP. Guardrails: broken forwarding, duplicate conversions, changes to active URLs, added payload affecting CWV.
5. Never claim lift until sufficient real observations have been collected and traffic source mix and measurement reliability reviewed.

## QA/Release status
- Source audit: completed.
- Live page screenshot/performance verification: not performed.
- New artwork: not yet created or deployed.
- Conversion candidate code: not yet implemented.
- Real split test / performance lift: not initiated.
- Production: **unchanged**.
