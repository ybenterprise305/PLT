# CRO Phase III — Vehicle and location intelligence, implementation draft
Date: December 1, 2026 ET

## Status
Development branch only; **not deployed**, not linked into production routes, no new analytics sent, no visitor input stored. Phase II design PR #49 has separate screenshots/validation gates, and its docs-only merge does not publish the pilot. This branch was based on main to avoid importing unmerged preview artifacts.

## Deliverables
- `src/data/vehicleLookup.ts`: an initial U.S.-focused vehicle catalog with 48+ makes and popular models, years 2027 through 2000 plus 1999-or-older and not-sure; case-insensitive make/model matching; response categories: mainstream, unknown, unlisted, older-vehicle ambiguity, potential VATS, specialty, fully electric.
- `src/components/VehicleFinder.tsx`: reusable client-side, mobile-first searchable year/make/model interface with separate Other (type) inputs and independent "I'm not sure" choices. Uses datalist/native keyboard behavior. Answers appear after a deliberate Check action. No appointment/contact form. English and Spanish labels/responses.
- `scripts/check-phase-iii.mjs`: catalog and response tests using an esbuild bundle. No production route was modified.
- Existing location search is **unchanged**; Phase IV is responsible for collecting deliberately submitted location/vehicle lookups.

## Response rules
- Common recognized vehicle: "Yes — we can help make a key for your [year make model]" with call-to-arrange copy. This is a **service-oriented statement**; it is not a live stock check or dispatch availability.
- Electric vehicles identified by brand for dedicated EV brands or by model for mainstream brands (e.g., F-150 Lightning vs F-150) receive **call to confirm**.
- Potential VATS for selected older GM makes, specialty brands/models, early/unknown model years, unlisted/typed names and any "I'm not sure" answer receive **call to confirm**.
- BYD is not in the predefined U.S. choices. Any typed make is permitted but conservatively receives confirmation.
- A vehicle model's production-year range and exact security configuration **have not been validated**. This is a conservative recognition catalog, not an OEM service eligibility matrix. Expand and validate with reliable automotive data before releasing unconditional claims.

## Privacy / analytics boundaries
The owner requested preservation of deliberately submitted raw values including typos and out-of-area searches. No submission API is enabled in Phase III; the optional onLookupComplete callback stays disconnected and sends **nothing** until Phase IV implements privacy notice, protection, owner-only reporting, controlled retention, Cloudflare D1 and private Google Sheets archiving. Never send raw free text into GA4/Ads.

## Integration contract and outstanding QA
1. After design signoff, embed component behind a **collapsed** `details` trigger near the bottom of automotive key PPC pages, never ahead of call CTA. Use dynamic import to prevent vehicle catalog load on visitors who do not open it.
2. On organic automotive pages, use appropriate placement without changing SEO routes or existing navigation.
3. During eventual production integration preserve the phone number, live Search Ads forwarding callback, tel-click deduplication, existing PPC URLs, noindex, GA4/Zaraz, Google Ads conversion mapping, and URL query attribution. The standalone component's phone link is intentionally not yet integrated into tracking; must be wired through existing parent call logic before publishing.
4. Keep existing location search unchanged. The team should inventory its input events and add *submitted lookup only* events in Phase IV, not keystroke logging.
5. Run `node scripts/check-phase-iii.mjs`, `npm run lint`, full build and regression suites, plus manual mobile/keyboard checks in the actual integrated preview. **These have not yet been independently run against this GitHub branch** in this chat because local repository checkout is unavailable.
6. Test representative vehicles and edge cases with dispatch or reliable service data before assigning unconditional yes answers, particularly model years, electric vehicles, specialized immobilizers and imported equipment.
7. Do not merge/deploy until final current-head CI and user review are complete. Phase IV storage implementation requires separate authorization.

## Owner scope
The owner's instruction authorized continuing Phase III development. Phase II PR #49 remains pending regenerated screenshots and updated-head CI. No paid service or third-party account configuration changed.
