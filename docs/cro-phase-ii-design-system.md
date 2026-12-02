# CRO Phase II — Premium conversion design system

December 1, 2026 ET

This proposal builds on the [Phase I audit](https://github.com/ybenterprise305/PLT/pull/48) and [CRO planning PR](https://github.com/ybenterprise305/PLT/pull/47). It covers how to turn visitors into qualified calls across the 17 canonical paid service pages. The remaining 30 paid URLs are aliases of those services. The specifications and preview are for owner approval before integration.

| Deliverable | Location |
| --- | --- |
| Headline, CTA and FAQ library for 17 services | [Page content](cro-phase-ii-page-content.md) |
| Review mapping, image briefs, claim evidence | [Reviews and imagery](cro-phase-ii-proof-and-imagery.md) |
| Complete Car Key Replacement candidate | [Openable HTML](cro-phase-ii-preview/index.html) |
| Mobile and desktop views | [Mobile](cro-phase-ii-preview/mobile.webp) · [Desktop](cro-phase-ii-preview/desktop.webp) |

## Design decisions

- **Keep the paid experience call-first.** Phase I already verified an above-the-fold call path. Preserve it, use the same phone number across placements, and spend the first viewport explaining the customer's likely problem and what gets solved at their location. An extra CTA, quiz, navigation menu or modal would compete for this decision.
- **Use service proof close to the offer.** Prefer one concise piece of real proof before a customer has to scroll through several sections, with two more relevant review cards further down only when useful and supported. The approved revision places the authentic short Dodge Ram review immediately after the primary hero call and 'since 2000' line, with the Honda Accord and F-150 key reviews in the main review section. The call remains first.
- **Keep the service groups distinct.** A car lockout visitor needs to know who can dispatch and where. A driver replacing a key wants to know about compatibility, programming and whether the car can stay put. A homeowner or business planning lock work needs to know what the new hardware or access change accomplishes.
- **Use the existing brand assets.** The proposed PPC palette keeps the existing navy and amber identity with a warm light content surface so evidence and longer copy are easy to scan. The organic site can reuse the controls and evidence patterns inside its current branded navigation and localized layout. There is no proposal to replace the organic header, route hierarchy or identity.
- **Keep comparison factual.** When compatible mobile service is available, cutting and programming can happen at the vehicle. A dealership may require the vehicle to be present. Avoid fixed time, transport, savings or coverage promises that vary by vehicle and dealer.
- **Use the space through the first scroll deliberately.** Lead with one outcome and one next step. Prove the work with a single sharp service image rather than a carousel. Use native, visible FAQ disclosures and link to Google reviews behind the on-page proof, without interrupting the call path.

## Three reusable customer-intent layouts

| Sequence | A · Urgent access | B · Automotive keys | C · Planned residential and commercial |
| --- | --- | --- | --- |
| Header | Brand and tappable business number | Same | Same. Retain full navigation for the organic equivalent. |
| Hero | Direct problem headline, immediate call for dispatch, simple availability and local context | Working key at the vehicle, on-site cutting/programming, call now, service illustration | Clear access/security outcome, professional mobile assessment and service-specific call |
| Early proof | Relevant lockout quote or short substantiated dispatch evidence. Established since 2000 as fallback. | Same-day availability and since-2000 proof, then real reviews grouped by comparable job | Specific workmanship or approved completed-work evidence. Label illustrations. |
| Service explanation | Two or three service-fit examples, one sentence on what happens when the customer calls | Lost key, spare, failed fob. Explain key types and coverage for most vehicles | Work performed and expected outcome. Explain repair vs. rekey vs. replacement as appropriate. |
| Comparison | Usually omit. Explain what type of access service fits in the FAQ. | Optional on-site vs. dealership logistics, where relevant | Optional hardware or scope choices, such as retaining compatible locks vs. replacing worn hardware |
| FAQs and final call | Two or three objections followed by a short dispatch recap | Two to four objections, then an optional collapsed vehicle section where appropriate and final call | Two to four fit, scheduling or workmanship questions and a scope-oriented call |
| Mobile persistence | Sticky dispatch call | Sticky same call action | Sticky same call action with service-specific context |
| Apply to | Car, house, emergency, truck, safe, storage and broken-key access | Car Key Replacement, Lost Car Keys, Key Fob Programming. Use a diagnosis-led variant for Ignition Repair. | Lock Repair, Lock Rekeying, Lock Change, Deadbolt, Smart Lock and Commercial Locksmith |

### Responsive and accessibility standards

| Element | Proposed standard |
| --- | --- |
| Color and hierarchy | Navy `#111C2B` for header and footer, amber `#FFCA57` for call actions, cream `#F9F6F0` for content, `#182534` text and `#45566B` secondary copy. Warm rules and borders, with visible focus outlines differentiated by surface. Do not communicate status by color alone. |
| Type | One prominent H1 with plain service language. Hero uses a fluid 36–74px range. H2s 26–42px, default body 16px and at least 1.5 line height. Use local brand font tokens where the site already loads them. The prototype uses a system stack so it ships zero font requests. Test longer EN/ES labels at 320px and at 200% zoom. |
| Layout | 20px mobile gutters and a maximum content width of 1160px. Use 8/12/20/32/56px spacing steps. One column at narrow widths, split hero around 900px when the copy and image fit. Text remains before imagery in document order. Maintain lead copy around 48–60 characters per line on larger screens. |
| Calling | Use a visible `tel:` link, a contextual accessible name and a 56px minimum primary target. Header number is selectable and uses a 44px target. Keep the hero call fully above the sticky bar in narrow viewports. Test all four placements against one forwarding state. |
| Sticky call | Use a single bottom-fixed action below 1024px, with safe-area inset and bottom document clearance. No scroll animation or overlap with focused controls or footer. Hide on desktop where the header, hero and final CTA suffice. On a short landscape viewport, confirm the bar leaves enough reading space. |
| Benefits and reviews | Use simple text cards with real use cases. Keep review cards static, render reviewer wording verbatim and mark excerpts. Star text has a single accessible rating. Related work only when approval and provenance exist. No avatar or badge where no approved image exists. |
| FAQ and optional vehicle section | Native `details` and `summary`, predictable keyboard toggles, visible open/closed affordance, enough target height. Reserve the vehicle section near the bottom and keep it collapsed. Usual calling remains available without opening it. |
| Headings and interaction | Landmarks, skip link, one H1, sequential headings, visible focus, and sensible tab order. Preserve FAQ and call access without app script. Check both mouse and keyboard, reduced motion, desktop screen reader, mobile safe area and contrast. |
| Images | One first-view image, honest alt text/caption, known dimensions and a stable crop. Responsive WebP variants, no upscaled source, no animation or text baked into image. See [media standards](cro-phase-ii-proof-and-imagery.md). |

## Pilot specification — /lp/car-key-replacement/

| Area | Approved-design candidate |
| --- | --- |
| Lead | “Get a new car key made right at your vehicle” with lost key, spare and failed-fob scenarios, on-site cutting/programming and same-day availability. Header and first action show `754-261-6528`. |
| Image | Reuse the owner's previously authorized automotive illustration of key and programming equipment by a vehicle. Preserve the full service cue in the mobile crop and label it visibly as an illustration. |
| Outcomes and compatibility | Three compact benefit cards, followed by coverage of most vehicle years, makes and models. List transponder, remote-head, smart and proximity keys and key fobs. Coverage includes Miami-Dade, Broward and Palm Beach. |
| Real proof | Jairo Cortez near the hero call; Roger Celler and Shai Mengelgrein in the lower service-proof section. All three originate in the repository's approved review collection. Preserve their quotations. The vehicle captions are sourced from each review. |
| Decision help | A single positive, mobile-service advantage section emphasizing no tow for supported vehicles, same-day availability and on-site cutting/programming, without negative speculation about dealership logistics. Four FAQs about no original key, push-to-start, towing and same-day availability. |
| Optional block | One collapsed “Check service for your vehicle” disclosure below the FAQ. The review preview shows a short call-to-confirm message. A future selector can replace the disclosure body. There is no input, submission, inventory, tracking or variant assignment in this prototype. |
| Close | Final “Need a working car key?” recap and Call Now. Limited legal and main-site links at the bottom. |

The prototype is static HTML and CSS under `docs/` and runs offline after opening the local file. **The checked-in mobile.webp and desktop.webp screenshots were captured before the owner-requested review/comparison revision; regenerate and revalidate screenshots before relying on them for visual approval.** The images and CSS are bundled with it. It has no JavaScript, dependencies, trackers, form, cookies, cross-origin asset requests or automatic dialing. The explicit call and information links are ordinary links.

## Integration contract for a later approval

1. **Choose intent via the existing slug registry.** Keep `routeRegistry.ts`, `adLandingPagesData.ts`, and the dispatcher for `AdLandingPage` as the routing entry points. Use a small typed localized content record keyed by existing canonical slug. Keep this content out of global bundles when only the paid route needs it. Render sections conditionally by intent and supplied evidence, with absent review or image slots omitted.
2. **Share visible components, keep behavior in the owner.** Keep call state and the event handler in `AdLandingPage.tsx`. Presentational components can receive `phoneLink`, `displayNumber`, label and CTA position. Keep existing identifiers `ppc_header_call`, `ppc_hero_call`, `ppc_final_call` and `ppc_sticky_mobile_call`, existing campaign slug and service category. Reuse one header, hero, Call link, Proof section, FAQ list and footer. Fit optional comparison and future disclosure alongside the standard blocks. Use the site's current `SEOHead` and `LocalizedA` integrations.
3. **Preserve forwarding and attribution.** Keep `watchSearchWebsiteCallNumber`, its list of eligible slugs, native fallback `tel:+17542616528`, the forwarding callback's display/href updates at all placements, and `trackPhoneClick` with its dedupe. Keep the route query intact, including GCLID, GBRAID, WBRAID and UTMs, as well as existing Zaraz/GA4 and Ads tags. `phone_click` measures intent. Phase I left actual website-origin forwarding delivery and qualified-call attribution open.
4. **Preserve SEO and localization.** Keep the existing canonical `https://prolocksmith-tech.com/lp/car-key-replacement/`, paid noindex, exclusion from the sitemap and legacy English aliases. Paid Spanish routes are absent in the registry. Use `useLanguage` and the current English/Spanish architecture with professionally reviewed Spanish content at integration. Nothing in this English review design introduces a Spanish paid route or changes organic translations, schema, navigation or sitemap entries. The static HTML preview carries its own noindex/nofollow.
5. **Protect the baseline.** Run the existing typecheck/build, SEO invariants, Phase X/XIII, 47 paid inventory, legacy HTML fingerprint, image quality and tracking suites. Existing fingerprints intentionally protect paid source and HTML. If integration is authorized, any baseline exception must explicitly name the approved destination family and its aliases and verify the generated diff. Keep all other fingerprints and noindex assertions covered. Test the forwarding callback with mock values only. Compare network and mobile lab results on the real integrated preview.
6. **Keep the experiment separate.** An approved treatment must remain on the existing final URL and have stable, unbiased assignment without losing paid query parameters. Evaluate with qualified connected calls per eligible session only where variant-linked outcomes can be measured. Track phone intent and performance as diagnostics. The preview contains neither variants nor experiment logic.

## Verification on the review candidate

| Check | Result |
| --- | --- |
| Responsive review | Chromium at 320×568, 390×844 (2× density), 768×1024 and 1440×900. No horizontal overflow. Hero CTA fully visible above the sticky bar at all sampled narrow widths. Mobile CTA bottom measured 473px at 320px wide and 427px at 390px wide. |
| Keyboard and accessible names | Four call links use the business number. The FAQ and collapsed vehicle disclosure open and close with Enter and Space. The footer is reachable above the mobile bar. Axe reported zero violations for the tested WCAG A/AA rules at all four sizes. |
| Standalone preview performance | One Lighthouse 13.6 cold lab test per profile scored 100 performance and 100 accessibility on mobile and desktop. LCP was 1.35s mobile and 0.32s desktop, CLS 0 and TBT 0ms. Each run transferred about 100 KiB. The preview has no JavaScript or font requests. |
| Site build regressions | Clean worktree typecheck, build, SEO, Phase X/XIII checks, paid-image quality, protected paid HTML, performance budgets and local tracking all passed. All 460 files in the production build matched the Phase I build byte-for-byte. The tracking suite exercised eleven Search destinations with mocked forwarding and attribution. |

These are isolated prototype and repository checks. Production performance, live tag delivery and human assistive-technology use remain separate checks for any integrated release. No call was dialed or production conversion emitted.

## Phase III readiness

The designated component slot, fallback, keyboard pattern, content boundaries and performance targets are ready for owner review. Before implementing the selector, approve the U.S. vehicle catalog and compatibility exceptions, including model-level electric vehicles, unknown/manual values and specialty programming. Determine the minimal supported dataset and load it only after the section opens. Classify uncertain cases as “Call to confirm service.” Define bilingual labels and verify native keyboard and mobile behavior. Raw submissions, backend sync and privacy implementation belong to Phase IV. Real traffic assignment, post-repair measurement and variant-to-call reconciliation remain later gates.

Owner decisions for this review are the warm light visual direction, pilot headline and comparison, the three source testimonials, and use of the approved illustration. The design also recommends leaving the numeric arrival claim out of new proposals until coverage and response evidence support it.
