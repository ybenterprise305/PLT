# Paid landing-page hero image quality upgrade — November 30, 2026

## Owner-authorized scope

The owner authorized replacing visually soft or low-quality paid landing-page photos with realistic AI-generated, service-appropriate illustrations while keeping the live website fast. This branch **does not change** any protected paid landing-page source, ad URL, primary phone number, Google Ads call forwarding, GA4/Zaraz attribution, noindex/canonical policy, advertising campaign settings, GBP, LSA, CRM or billing.

**Do not describe AI-generated illustrations as photographs of real completed customer jobs.** They are generic service depictions, not customer work, identifiable Pro Locksmith Tech employees, or proof of specific jobs. Preserve all owner-excluded photos and reviews.

## Image inventory

Twelve of the 15 individual campaign scenes now come from independent 1440×990 WebP masters rather than cropping 15 tiny panels from a 61 KB shared compressed photo atlas.

| Landing page slug | Individual source illustration |
|---|---|
| car-key-replacement | Automotive key and programming service |
| lost-car-keys | Replacement key handover near a customer's car |
| car-key-fob-programming | Mobile automotive programming equipment |
| house-lockout | Residential doorstep lock service |
| lock-rekeying | Door cylinder rekeying |
| commercial-locksmith | Modern glass commercial door servicing |
| emergency-locksmith | After-hours mobile locksmith call |
| smart-lock-installation | Electronic residential door lock service |
| ignition-repair | Automotive ignition cylinder work |
| broken-key-extraction | Close-up residential broken key extraction |
| deadbolt-installation | New deadbolt installation in a residential door |
| storage-unit-lockout | Lock work at a self-storage unit |

The existing **car-lockout** hero remains the separate owner-approved Lishi-tool image, preserved under the same original URL for the existing advertising and browser checks. The **lock-change** and **safe-lockout** image generation still uses the existing atlas as a fallback instead of substituting an inaccurate illustration or upscaled crop. Those two can receive their own individually reviewed native-detail sources in a future image-only change.

**Important:** all 15 original paid image paths and their 480/960 responsive output names are preserved. This is a direct binary image improvement, not a landing-page design/copy change. Two newer canonical-only ad pages (`truck-lockout` and `lock-repair`) retain their existing brand illustration source.

## Responsive and performance safeguards

- Source masters are 1440×990 WebP, not raster-upscaled from the tiny atlas tiles.
- Existing build-time Sharp optimizer outputs one 480×330 and one 960×660 responsive WebP per campaign, with careful quality levels and no needless sharpen step. The master sources stay in `src/assets/images/ppc-hero-masters/`; website clients receive only the optimized public image derivatives.
- The existing `srcSet`, `sizes`, width/height, `fetchPriority="high"`, image layout, destination URLs, current mobile sticky call CTA and tracking are **unchanged**.
- `scripts/check-paid-image-quality.mjs` runs in CI after a complete build and asserts native master resolution, matching output dimensions and format, all 15 responsive page image pairs and conservative byte budgets (480p under 110 KB; 960p under 230 KB). The existing 45-HTML fingerprints, 41 customer journeys, 6 mocked forwarding/attribution cases and performance/SEO checks remain in CI.
- URL caching note: these assets preserve their original paths, which currently receive a one-week browser cache policy. Returning customers may temporarily see cached earlier image bytes until revalidation; do not purge Cloudflare or alter production cache settings for this image-only change without explicit approval.
- This is an **image change**, so a successful automated QA build is not proof of real PageSpeed scores or current Cloudflare deployment version. Validate generated asset sizes and visual render and, if an exact preview exists, compare Lighthouse before publication. Never claim actual score parity without measurement.

## Release requirements

1. Draft PR from `images/paid-hero-photo-quality` into current main; inspect all 12 master scenes for visual plausibility and service match; reject distorted tools, nonmatching jobs or fake local branding.
2. Confirm no protected source files changed and new generated WebP derivatives resolve on all 12 upgraded pages.
3. Compare built paid HTML fingerprints and the six active paid ad destinations with the original baseline, preserving 45 paid noindex pages and all existing conversion callbacks.
4. Require complete CI success for the exact PR head, including asset budget and browser checks.
5. Merge only with the owner's existing authorization for this scoped image upload, **once**. If the deployment mechanism cannot be confirmed as safe, stop at draft and report the gate rather than make a partial or repeated production release.
6. After the merge, check GitHub main and post-merge CI; verify Cloudflare deployment only through read-only access, with no manual deploy or rollback.

No changes to advertising accounts, GBP/LSA, Apple Maps, analytics config, customer data, CRM or billing.
