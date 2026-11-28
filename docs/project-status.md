# Pro Locksmith Tech project record

## Roadmap

| Phase | Scope | State at this release |
|---|---|---|
| I | Elite technical engineering | Published and verified |
| II | Advanced technical SEO | See Phase II implementation and verification |
| III | Structured data and business entity authority | See Phase III implementation and verification |
| IV | AEO, AIO, GEO and agentic browsing | See Phase IV implementation and verification |
| V | Content and topical authority | See Phase V editorial scope |
| VI | Advanced local SEO and verified completed-job evidence | See Phase VI local implementation |
| VII | Premium design and user experience | Approved Phase VII-B merged into main via PR #35 (commit 4012500); confirm Cloudflare release independently |
| VIII | Superior conversion optimization | Approved PR #36 merged to main at abd6e802; production release subsequently verified |
| IX | Enterprise security and reliability | Approved PR #37 merged to main at 583e13f; Cloudflare rollout independently verified separately |
| X | Automated enterprise quality control | Approved PR #38 merged to main at 701ef95; Cloudflare version requires independent release verification |
| XI | External authority and competitive intelligence | Approved PR #39 merged to main at 45e4888; profile updates audited with unresolved follow-ups documented |
| XII | Measurement and continuous improvement | Approved PR #40 merged to main at ceb94a8; aggregate validation published; call/CRM/revenue reconciliation remains unverified |
| XIII | Final independent acceptance audit | Final independent live audit accepted by owner November 28, 2026; PR #41 documentation and CI attestation approved for one merge after passing CI |

## Baseline and recovery

- Pre-Phase-I production Git SHA is `4526f809904652f75ac6357729db941d68b25e6e`. The Cloudflare Workers version is `9cc36d1d` on `pro-locksmith-tech`. The version is the recovery target if the Phase I publish introduces a critical regression. Use Workers & Pages → pro-locksmith-tech → Deployments → prior version options → Rollback. Verify the recovered HTML, hashed assets and paid paths before closing the incident.
- The original owner-supplied mobile report showed 89 performance, 96 accessibility, 100 best practices, 100 SEO, 4/4 agentic, FCP 1.5 s, LCP 3.5 s, TBT 0 ms and CLS 0. The independent November 27 audit measured 22 URL templates across both devices and included performance traces, a 633-request crawl and read-only account observations.

## Phase I decisions

- Retain React, Vite, and Workers Static Assets. Route-specific modules use the same route resolver in browser and pre-render builds. The client hydrates the current route. Real links continue to work if a route module fails. Static HTML gets only the preloads for the matching route and its dependencies.
- The 239 primary documents maintain their titles, H1s, canonicals, hreflang, robots and JSON-LD. The sitemap is byte-identical. Thirty paid aliases were pre-rendered to preserve their behavior when turning off the SPA 200 fallback. They specify the primary campaign canonical and remain noindex.
- The generated route and SEO assets are checked by `scripts/check-seo.mjs` and `scripts/check-phase-i.mjs`. The latter bounds each route’s eagerly loaded gzip JS and CSS and checks generated media references and sizes.
- Self-host both existing font families through pinned SIL Open Font License Fontsource packages. Use responsive media from the existing originals. The signed-off ad creative keeps its original fallback asset. Use the existing favicon SVG for the visible logo emblem.
- The app keeps analytics initialization before route hydration. Cloudflare Zaraz is independent of client code and has no change in this release. `scripts/check-tracking.mjs` exercises the six paid paths with local-only test IDs, mocked callbacks, click deduplication and fallbacks without dialing. This confirms code behavior, not Google’s production routing of calls.
- Use one production branch merge after local and preview checks. Verify the active Cloudflare version and main SHA after deployment. Operational release history is recorded by GitHub and Cloudflare. No manual deployment is required after the automatic deployment trigger.
- Sharp was updated to clear the build-time advisory. Package lock and `npm ci` make the checked build reproducible. CI also uses the existing rendering suite plus device-width, attribution, fallback, assets and budget checks.

## Remaining dependencies

Field data is still sparse. Remove no further attribution or analytics dependencies to chase a score. Broader content, canonical migrations, optional zone-level HTTPS/security policies, production consent work and full assisted accessibility testing belong to explicitly approved follow-up phases. Validate the reported production-only diagnostics separately from local Lighthouse. Do not send a synthetic production conversion.

## Phase II

See [Phase II technical SEO implementation](phase-ii-technical-seo.md) for the architecture, index policy, search-intent map and baseline issue register.

## Phase III

See [Phase III structured data and business identity](phase-iii-structured-data.md) for the site entity, schema policy, validation and recovery instructions.

## Phase IV

See [Phase IV answer discovery and agentic browsing](phase-iv-discovery.md) for policy, implementation, validation and recovery.

## Phase V

See [Phase V editorial inventory and release scope](phase-v-content.md).

## Phase VI

See [local coverage and completed work](phase-vi-local.md).

## Phase VIII (in development)

See [Phase VIII conversion optimization and acceptance gates](phase-viii-conversion.md). Changes remain in a draft feature branch; owner will supply PageSpeed Insights measurements. No live tracking, CRM, advertising or LSA account changes are authorized by this phase's work here.

## Phase IX (in development)

See [Phase IX security and reliability implementation and acceptance](phase-ix-security.md). GitHub-only draft. Do not treat configuration tests as evidence of current Cloudflare production response headers or account-level protections. Owner will handle external PageSpeed Insights testing.

## Phase X (in development)

See [Phase X automated quality control](phase-x-quality-control.md). Release source guards and evidence artifacts are in a draft branch; no live advertising, tracking or website configuration changes are approved. Final browser/Cloudflare preview verification and owner-approved release remain pending.

## Phase XI (research and planning)

See [Phase XI external authority and competitor research](phase-xi-external-authority.md). Initial research prioritizes current listings, business identity consistency, ethical earned links, and public copy cleanup. This branch does not add or modify any production website feature. External listings, outreach, paid subscriptions, GBP/LSA edits and website publication remain separately permissioned.

## Phase XII (in development)

See [Phase XII measurement contract and privacy-safe reporting](phase-xii-measurement.md). This branch adds only a local aggregate parser, unit tests and measurement architecture. No new tracking, Google/LSA/GBP/Apple interactions, customer data, financial exports, account integrations or live publication are authorized.

## Phase XIII (final owner acceptance)

See [Phase XIII final acceptance record](phase-xiii-acceptance.md). The November 28 independent audit confirmed the approved Phase XII website at Cloudflare version `2363add3-d992-4430-8c59-c3d5c2792dd3` (100% traffic) and GitHub main `ceb94a8`, with no production defect requiring corrective deployment. The owner explicitly accepted the existing production website and authorized a single documentation/CI attestation merge once final CI passes. No site resources, paid routes, advertising, GBP/LSA, Apple Maps, live tracking, CRM or billing changes are authorized. Operational call-to-revenue reconciliation, field Web Vitals and full assistive-technology coverage are outside the completed acceptance evidence.
