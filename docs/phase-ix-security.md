# Phase IX — Enterprise Security & Reliability

## Scope and release safety

This phase hardens the **existing static Cloudflare Workers deployment** without introducing backend code, changing routing, altering revenue attribution or modifying the approved Phase VIII design.

**Release gate:** draft PR only until owner approval. No direct production settings changes, additional deployments, subscriptions, firewall rule purchases, ads account edits or live synthetic conversions. The owner performs PageSpeed Insights separately.

## Changes implemented in the Phase IX draft

1. Extend existing Cloudflare static asset `public/_headers` with a limited Content Security Policy:
   - `frame-ancestors 'self'` reduces cross-site framing risk, consistent with the existing `X-Frame-Options: SAMEORIGIN`.
   - `object-src 'none'` disables legacy plugin/object embedding.
   - `base-uri 'self'` disallows an attacker-controlled cross-origin HTML `<base>` element.
   - **Do not add** strict `script-src`, `connect-src`, `default-src`, inline-script restrictions or an HSTS preload directive until browser, tag, Google Ads forwarding and Cloudflare account interactions have been independently checked. Such directives could break analytics, phone conversion and legitimate external resources.
2. Apply the `X-Robots-Tag: noindex` response header to `*.prolocksmithtech.workers.dev` hostnames using Cloudflare's supported hostname placeholder syntax, without applying it to `prolocksmith-tech.com`.
3. Add `scripts/check-phase-ix.mjs` to confirm the generated static security headers, preview noindex, absence of a global noindex rule, protected paid landing page, and absence of common private files in the built asset directory.
4. Restrict the CI workflow token to `contents: read` and establish a maximum job duration. Retain all established SEO, accessibility, bilingual, browser and paid call forwarding regression checks.

## Observed pre-change architecture

- The repository uses Vite/React static assets on Cloudflare Workers, with Cloudflare routing configured in `wrangler.jsonc` and no Worker fetch handler in the audited code inventory.
- Existing broad headers included `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, a permissions policy and asset-specific cache policies.
- GitHub CI already runs build, static SEO and content checks, browser journeys, click-to-call regression checks and paid tracking mocks.
- No verified evidence of the live Cloudflare account's WAF configuration, TLS settings, DNS, rules, incidents, security events, uptime monitoring or backups is available from repository source alone.
- The analytics module uses Google tags and supports Google Ads website call forwarding. A broad CSP could break it, so the introduced policy intentionally does not restrict scripts or network requests.

## Verification required before publication

- Validate GitHub CI at exact proposed PR head, and compare source/destination for all **45 paid URL bodies**, six ad destinations, 235 organic pages and 162 geographic URLs with production baseline; retain correct noindex/canonicals and genuine review exclusions.
- Check preview and production HTTP response headers independently using real HTTP responses (not just the `_headers` file): `/`, `/es/`, `/contact/`, `/services/automotive-locksmith/`, `/lp/car-lockout/`, one JS and one image asset. Confirm headers are not duplicated and confirm one preview hostname has X-Robots-Tag: noindex but the production hostname does not.
- Inspect external resources, Google Analytics, Google Ads call forwarding, attribution, phone clicks and browser console/network errors. **Never click actual paid ads, dial test calls or send production conversions.**
- Review deployment strategy and rollback target; confirm Cloudflare version hash and current main branch match after approval and one release. Verify any security-related Cloudflare account configuration read-only first.
- Determine whether to separately propose an HSTS policy, stricter CSP (initially Report-Only), WAF/rate limits, bot protection, Cloudflare Access, dependency alerting or domain-level security changes. Obtain explicit approval before implementation.
- Verify CI npm dependency audit or available dependency alerts, recording package names, severity, reachability, remediation and potential ad/SEO impacts. Do not blindly bulk-upgrade dependencies.
- The owner will do PageSpeed Insights independently; **do not run PSI or Lighthouse in Work mode**.

## Explicitly deferred / not claimed

No audited production security score, security penetration test, account-level Cloudflare rules audit, DNSSEC verification, disaster recovery exercise, runtime log incident review, third-party call conversion test or real-user monitoring was completed by this repository-only implementation. Protect owner-supplied content, location claims, tracking accounts and all approved imagery.

## Primary source for header rules

Cloudflare Workers static asset headers: https://developers.cloudflare.com/workers/static-assets/headers/
