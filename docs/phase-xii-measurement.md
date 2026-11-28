# Phase XII — Measurement & Continuous Improvement

Phase start: November 28, 2026. **Status: development and measurement architecture only; do not interpret this document as evidence that GA4, Google Ads, Local Services Ads, CRM or payments are linked.** Production, paid landing pages and active conversion settings remain unchanged until a separately approved publication.

## Goal and measurement truth

Answer **which sources, services, and dispatch areas generate connected calls, qualified conversations, completed jobs and collected profit** rather than optimize to clicks alone. The website event `phone_click` records only clicking a `tel:` link. A connected call must originate from the call/Google Ads/LSA provider or dispatch logs; a completed job and revenue must be supported by the CRM and payment system. Google Ads, LSA, website/GA4 and CRM figures are different observational sources and must never be summed as though they were disjoint customers without a documented reconciliation.

Existing website implementation (read-only audited): `src/utils/analytics.ts` collects permitted `gclid`, `gbraid`, `wbraid`, UTM and optional `city` parameters, has a session-attribution fallback for Yelp referrals, deduplicates `tel:` clicks, registers the existing Search Ads website-call forwarding callback, and optionally emits a `phone_click` Ads conversion when a build variable is present. `scripts/check-tracking.mjs` exercises six paid routes with synthetic attribution and mocked forwarding. **These checks are functional, not verification of a live call, account-side deduplication or active measurement IDs.**

### Accounts and sources to audit in Work mode (read-only first)

| Surface | Inspect and record | Do not assume / change |
|---|---|---|
| Google Search Console | Verified properties, site performance by page/query, device and location; export dates and timezones | Don't change indexing or ownership |
| GA4 | Actual property and stream, page_view and phone_click event volumes, events marked key conversions, spam/cross-domain and duplicate triggers, attribution settings | Don't mark new key events or change tags without approval |
| Google Ads Search | Campaigns and spend, call assets, conversion actions, primary/secondary goals, call reporting, website-call conversions, auto-tagging and attribution window | Don't edit bidding, budgets, creatives, forwarding configuration, Ads goals, or send test conversions |
| Google LSA | Lead and charged lead counts, booked status where supported, service/date/service area, qualified vs disputed, call source and cost | Don't change ad settings, dispute/mark leads, or touch service maps |
| Dispatch / CRM / call provider | Source of truth for inbound calls, unique call vs repeat callers, answered/connected, qualified, dispatched, cancelled, completed, actual payment and technician commission | Don't export names/numbers, recordings, addresses, individual ticket details or customer identifiers |
| Finance / parts ledger | Settled collected amounts, parts, commissions, refunds, taxes if relevant and ad costs | Don't equate estimated closing value to collected revenue |
| Cloudflare / site | Analytics environment variable names (not secret values), Zaraz tags, production site event presence and consent/privacy posture | Don't reconfigure tags, deploy, or submit live events |

When logged-in access isn't available, record *unverified*, never fill gaps with owner-supplied historic averages. Use existing aggregated account exports only where permission and privacy controls allow.

## Canonical funnel and cohort contract

**Website exposure → phone click intent → provider inbound call → connected call → qualified conversation → dispatched job → completed job → collected amount → contribution.**

We have no verified unique join between website click, inbound phone lead, CRM job and final payment. Explicitly report **unattributed / unknown** where the sources do not map cleanly. A website phone click can never be counted as a connected call or a qualified lead automatically.

- One row in the aggregate reporting template is a Monday-start **week of originally received calls**, a fixed channel, a service family and a region. Later dispatch/completion is credited back to that call cohort as of a documented reporting cutoff.
- `inbound_calls` counts unique eligible provider call records **within the source system**, not website phone clicks. `connected_calls` must be a subset; `qualified_calls` a subset; `dispatched_jobs` and `completed_jobs` must be mutually reconciled to that same cohort, with no repeated job counted across channels.
- If a single inbound call can generate multiple jobs, the simple funnel cannot be used without a separate reconciled job cohort; do not alter assertions merely to hide that model difference.
- `sessions` and `phone_clicks` may be collected from GA4 but **do not** have to correspond 1:1 to provider call cohorts. Never calculate a click-to-connection rate without a reliable, consent-compatible join and deduplication.
- `revenue_cents`: *collected* job revenue attributed to this call cohort, net of refunds where valid; exclude estimated quotes and taxes only when accounting treatment is documented.
- `parts_cents` and `technician_cents` are actual assigned costs for the same cohort.
- `ad_spend_cents` refers to campaign spend for that period and channel. Matching ad spend to call-received cohorts is an **allocation model**, not proof that a particular call earned the spend. Avoid summing ad spend across service/region rows if it is repeated in each segment.
- Unknown fields are **blank**. Enter `0` only when the source verifies no events or amount. Never invent missing numbers.

### Approved aggregate schema

Columns must appear in the following exact order:

```csv
week_start,channel,service,region,sessions,phone_clicks,inbound_calls,connected_calls,qualified_calls,dispatched_jobs,completed_jobs,revenue_cents,parts_cents,technician_cents,ad_spend_cents
```

Controlled channel labels: `google_ads_search`, `google_lsa`, `google_organic`, `google_business_profile`, `bing_organic`, `referral`, `direct`, `social`, `other`, `unknown`.

Service: `automotive`, `residential`, `commercial`, `emergency`, `mixed`, `unknown`.

Region: `miami_dade`, `broward`, `palm_beach`, `other`, `unknown`.

Every `week_start` must be an ISO Monday. All counts and monetary amounts are nonnegative whole numbers; money is **integer cents**. Data rows cannot contain names, full/suffix phone numbers, street addresses, customer identifiers, click IDs, recordings, tickets, emails or free-text notes. Because site and provider event types may be counted differently, collection methodology and reporting period are mandatory *outside* this CSV.

Use a report filename with an explicit `as_of` date in the private organization workspace. Avoid placing real metrics or confidential financial information into the public repository or GitHub Actions. **CI runs a synthetic example only.**

### Code delivered

- `scripts/phase-xii-measure.mjs` — zero-dependency, local-only CSV schema validator and summary tool. It rejects extra columns, duplicate dimension rows, invalid weeks, negative/decimal money or events, inconsistent call cohorts, and unsafe numeric inputs; it preserves unknown data as `null` in reports. It does not create or upload actual account data. Example command:

  `node scripts/phase-xii-measure.mjs /secure/path/approved-aggregate.csv /secure/path/report.json`

- `scripts/check-phase-xii.mjs` — unit tests of expected rates, unknown handling, invalid cohorts, and rejection of extra columns that could include personal data. CI runs this check after existing SEO, security, and paid-quality checks.

**Limits:** fixed column validation cannot prove an input truly contains anonymized counts, verify each value's origin, or prevent reidentification from very small segmented groups. Only use approved coarse aggregates; avoid breaking down small cohorts. No real financial records are held in this repository.

## KPI dictionary (only when source-backed)

| Metric | Formula | Source and caveat |
|---|---|---|
| Phone CTA intent | Distinct click events, optionally normalized by website sessions | GA4/site; not calls |
| Answered/connected call rate | connected_calls / inbound_calls | Provider/dispatch, same eligible source and cohort |
| Qualified-call rate | qualified_calls / connected_calls | CRM/call classification, same cohort |
| Dispatch rate | dispatched_jobs / qualified_calls | CRM cohort; may differ if >1 job per call |
| Completion rate | completed_jobs / dispatched_jobs | CRM cohort; update for late completions |
| Cost per qualified call | ad_spend_cents / qualified_calls | Requires consistent campaign allocation and dedup |
| Cost per completed job | ad_spend_cents / completed_jobs | Same spend/revenue attribution limitations |
| Collected revenue / qualified call | revenue_cents / qualified_calls | Use settled sales only |
| Contribution (after tracked spend) | collected revenue – parts – technician payments – ad spend | Not full net profit; excludes overhead, other fees and taxes |
| Return on advertising spend | collected attributable revenue / ad spend | Undefined without attribution; ROAS is not profit |

The local reporter calculates paid cost ratios and ROAS from Google Ads Search and LSA rows only. Keep spends and attributed outcomes aligned within those rows and report unsupported paid sources separately. Funnel inequalities still apply across missing intermediate stages.

Cohort fractions are undefined when the denominator is zero or either input is unknown. Round percentages to two decimals. Show absolute counts next to rates. Do not report financial performance as precise without a settled source of truth.

## Quality and privacy gates

- No new tags, pixels, GA4 events, ad conversion actions, ID changes, imports, phone number swaps, CRM flows, customer-level exports or behavioral data collection.
- Preserve all 45 paid `noindex` URLs, six paid destinations, original Search Ads forwarding and attribution, call click deduplication, site routes and EN/ES.
- No changes to GBP/LSA or any Apple Maps examination or interaction.
- No ad test clicks, live phone calls, live conversion events, fake tickets, billing or subscriptions.
- Source-system access is read-only; log account properties and screen-level findings without secrets or PII. Do not export data until user approves permitted aggregated fields and destination.
- Existing Phase X CI guard blocks protected call/paid source changes. If a real fix later needs protected code, submit a separate expressly approved scope and review rollback plus tests.
- Phase XII publication, when owner-approved, must be a single tested merge. Work mode may perform comparative PageSpeed Insights on versioned preview only if needed; preview SEO may be lowered by intentional noindex.

## Work mode verification deliverable and decision gates

1. Per-system data availability matrix with timestamps, exact property/account names where safe, read-only access state, expected metrics, measured attribution issues and limitations.
2. Source-to-funnel mapping: website click vs Google website call vs LSA lead vs dispatcher call vs CRM ticket vs actual settled sale. Identify whether call ID, routing or external customer join is available **without copying it**.
3. Baseline aggregated metrics by week/channel and, only where appropriate, service and region; handle low-volume cells sensitively. Document reporting cutoff, timezone, attribution method, data completeness and any access blockers.
4. Confirm no duplicated *primary* conversions (website `phone_click` counted alongside connected calls) or Ads optimization artifacts. **Review only**; changes require owner approval.
5. Compare planned dashboard calculations with actual definitions, and recommend exact, narrowly scoped corrections with risk notes.
6. Provide a printable executive scorecard and an optional local/private spreadsheet view if authorized. No synthetic values presented as production metrics.
7. Confirm no source changes to live advertising, reporting, customers, tracking, Cloudflare, GBP/LSA or Apple Maps.

The phase is not complete until the source-system evidence is reviewed, accepted limitations documented, and user explicitly approves closing it. Phase XIII remains independent.
