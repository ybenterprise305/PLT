# CRO Phase III — Vehicle selector and owner preview

The selector is ready for standalone owner review. It is built from the component in this branch in an access-controlled preview with a separate origin. The app has no selector storage, analytic events, API endpoints, or calls to external vehicle databases. The production route registry and existing location search are outside this change.

## Catalog coverage and rules

- The curated U.S.-focused list contains 61 current, historical and specialty makes and 546 make/model entries. Names may recur across makes. Years include all 28 model years from 2027 through 2000, plus **1999 or older** and **I’m not sure**.
- Search is localized in English and Spanish. Makes and models use their manufacturer names. Models are filtered by make; changing the make clears the previous model. Each of the three fields has its own uncertainty choice. Make and model also allow explicitly entered alternatives. BYD is absent from the choices and remains available as a manual entry.
- A known mainstream match gives qualified mobile key-service guidance and asks the caller to confirm compatibility and availability. Potential older GM VATS/Pass-Key cases, EV brands and models, specialty vehicles, 2027 uncertainty, old vehicles, unknown values and all explicitly typed make/model values receive **Call to confirm**. This preview uses conservative referrals, not diagnoses of the immobilizer or specific trims. A sport or rare model can also receive confirmation within an otherwise mainstream make. Names that span distinct powertrains receive confirmation, including Ioniq, Clarity, XC40 and Charger Daytona. Polestar 1 is a specialty case and is not labeled fully electric.
- This is a recognition catalog, not an exhaustive U.S. registry or a year/trim compatibility matrix. It does not independently validate that every listed model was sold in the chosen year. Some vintage, low-volume, regional, or new variants will require Other. Exact key stock, supported equipment, dispatch and service availability must be checked by the team. Unknown model names fail conservatively. Review the exception list and model coverage against actual owner service data before production.

## Preview and verification

Run `node scripts/build-phase-iii-preview.mjs /absolute/path/to/preview` to build the isolated demo. It uses the same client component and data as this branch. The fixture has a language toggle and loads only the local bundle and styles. It supplies no lookup callback. Route integration remains a later owner decision, including eventual lazy loading behind the collapsed vehicle section, and call tracking via the parent PPC component.

Run `node scripts/check-phase-iii.mjs` for the classification suite and `node scripts/check-phase-iii-browser.mjs` for touch, keyboard, language, input-reset, responsive, and outgoing-request checks at 320, 390, 768 and 1440px. Set `VEHICLE_BROWSER=webkit` to repeat with Playwright WebKit. A local axe build can be supplied as `VEHICLE_AXE_PATH`. The testing code intercepts network traffic and checks the call href without dialing. All tests are local to the fixture or the untouched production build. The fixture never becomes part of production output.

## Later implementation gates

1. Owner reviews wording and physical iPhone behavior. Before any release, wire the call through existing forwarding, fallback and CTA event handling. Preserve paid URLs, noindex, GA4/Zaraz, ad conversions and the original click-ID and UTM query parameters.
2. Phase IV requires separate authorization for the privacy notice, deliberately submitted values only, Cloudflare D1 and Google Sheets synchronization, authentication, owner-only permissions, retention and deletion, deduplication, retries and verification. Keep raw free text outside Ads and GA4. Any location-finder changes require scoped approvals.
3. Review exact service compatibility and coverage with dispatch. Any future A/B test still requires an approved release and a way to join eligible variant sessions with qualified calls. The preview contains no traffic assignment.
