# Phase X — Automated Enterprise Quality Control

## Release policy and scope

Purpose: continuously catch content/SEO/indexing, customer-call, paid-tracking, security and deployment regressions before a release. This phase reuses the substantial Phase I–IX test suites rather than rewriting them. Production remains unchanged until explicit owner approval and one validated merge. Work mode may perform PageSpeed Insights in this phase **after a deployed preview is available** and record desktop/mobile results.

## Phase X additions

1. **Pull request protected-source gate** — `scripts/check-protected-changes.mjs` compares the PR with the actual target base SHA. It fails an ordinary PR when any of the following are modified:
   - `src/pages/AdLandingPage.tsx`
   - `src/pages/AdLandingHubPage.tsx`
   - `src/data/adLandingPagesData.ts`
   - `src/utils/analytics.ts`
   - `src/config/business.ts`
   - `src/components/MobileCallBar.tsx`
   - `public/ppc-images/*`

   There is no label or environment-variable bypass. If an owner *intentionally* authorizes any of those changes, handle it as a separate explicitly approved scoped change with test evidence and a controlled modification to this guard. This gate protects direct source edits; **shared components and global CSS can still affect paid output**, so a complete baseline comparison remains a release requirement.

2. **Deterministic release quality report** — `scripts/check-phase-x.mjs` asserts the existing approved inventory (235 organic indexable routes, 45 paid URLs and 162 geographic routes), confirms the six advertising destinations and phone numbers, and requires zero broken/redirected internal links and zero orphaned organic routes. Generates `reports/phase-x-quality.json` with metrics, hashes of all 45 generated paid HTML documents, and a GitHub Job Summary. Hashes are observations of one build, **not** proof of equivalence to production. Legitimate changes to inventory baselines require a deliberate approved update, not silent relaxation.

3. **CI delivery and evidence** — `.github/workflows/ci.yml` runs the source gate for PRs only, the new report after existing SEO and Phase IX checks, and attaches the quality report and full technical SEO report as short-retention build artifacts. Existing TypeScript, Vite build, SEO, asset budgets, responsive browser journeys, bilingual conversions and six mocked paid call forwarding checks remain intact.

## Existing regression suite preserved

- `scripts/check-seo.mjs`: canonical/meta/lang, on-page JSON-LD, sitemap/robots, headings, internal links and orphan detection across registered pages.
- `scripts/check-local-content.mjs`: geographic URLs and approved photos and exclusions.
- `scripts/check-phase-ix.mjs`: security headers, sensitive-build-file checks and robots policy.
- `scripts/check-site.mjs`: responsive browser layouts across 320/390/768/1280px, Contact logo and menu.
- `scripts/check-agent-journeys.mjs`: 41 customer journeys and accessibility navigation.
- `scripts/check-phase-viii.mjs`: conversion testing for bilingual services and phone links.
- `scripts/check-tracking.mjs`: six paid routes with synthetic attribution and mocked forwarding, **without sending live conversions or dialing real numbers**.

## Tests required before approval/publication

- Confirm the latest PR head passes *all* CI steps. Do not publish with failures or silently weakened tests.
- Independently compare generated paid page bodies and all six ad destinations with current production Phase IX baseline; investigate any difference, protect `noindex`, click-to-call forwarding, GA4, Google Ads, Cloudflare Zaraz and attribution. A source-path gate cannot substitute for a generated-output comparison.
- Inspect responsive visual screenshots for homepage, navigation, Contact, commercial/residential/automotive/emergency, local service areas and paid routes in EN/ES where available.
- Confirm the approved photos/reviews exclusions, internal indexing and genuine 404 behavior and external security headers.
- Verify Cloudflare preview version matches the exact tested commit and uses `X-Robots-Tag: noindex`, while production does not.
- Run PageSpeed Insights on versioned preview (mobile and desktop), analyze performance / accessibility / best practices; preview SEO may score lower because it is intentionally noindex. Record results and compare to last published baseline mobile 99 / desktop 100 *only when comparable tests exist*. Do not weaken indexing protection to improve preview Lighthouse SEO.
- Upon explicit owner approval, merge **once**, verify production Cloudflare version and actual headers; document rollback target and stop. Do not start Phase XI automatically.

## Unverified / deferred

No connected call or completed-job measurement is implied by a `phone_click` event. This PR does not access the Cloudflare/Google/CRM/phone accounts, change live security, advertising settings, scripts, services or subscriptions, scan private customer information, or assert any new real-user field metrics.

The report's inventory counts are conservative acceptance gates based on the current approved website and may need a deliberate revision for future expansion. CI produces an artifact even when later browser checks fail (if the report was generated); a passing artifact on its own does not mean the full pipeline passed.
