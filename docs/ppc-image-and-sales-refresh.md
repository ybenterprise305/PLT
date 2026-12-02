# PPC landing pages — owner-directed imagery and sales-copy refresh

## Status
Draft PR #52 contains the copy and 17-image candidate for owner review. The owner’s image approval and passing CI are required for the single production release.

## Hero imagery acceptance matrix
Create an original photorealistic, technically plausible master for each of 17 canonical paid landing pages. Preserve recognizable real-life context and safe tool handling, without logos, fake credentials, customer identifying information or staged "real completed job" claims. Existing approved images may be used only for reference; do not simply upscale blurry files.

| Slug | Required realistic hero scene |
| --- | --- |
| car-key-replacement | Realistic technician at vehicle with a professional key cutter / automotive key programmer and visible replacement key, sharp hands/equipment |
| lost-car-keys | Mobile technician handing a newly made key or key fob to a driver next to a parked car |
| car-key-fob-programming | Technician with realistic key fob and vehicle programming equipment at an automobile |
| ignition-repair | Technician inspecting a vehicle ignition/steering-column area with plausible automotive locksmith tools |
| car-lockout | **Technician using a Lishi-style automotive lock-pick tool on a vehicle door lock**; close enough to read the job, without any steps or instructional details, avoid distorted hands and tool geometry |
| house-lockout | Technician at front-door lock helping at a house/condo entry |
| emergency-locksmith | Mobile locksmith with service van and real lockout context, convincing day/evening lighting |
| truck-lockout | Technician servicing the external door lock of a commercial semi/tractor-trailer cab |
| safe-lockout | Specialist attending a closed safe face/lock; no safe-opening procedure |
| storage-unit-lockout | Technician attending padlock/door at a real self-storage unit |
| broken-key-extraction | Locksmith assessing a visible broken key at a door lock, realistic unbroken hardware |
| lock-rekeying | Close-up of technician rekeying a cylinder at a work mat near a residential door |
| lock-change | Technician replacing a worn residential door lock with a quality new lock |
| lock-repair | Locksmith adjusting/repairing a stuck door latch or cylinder |
| deadbolt-installation | Technician fitting a deadbolt at a front door, aligned door and strike plate |
| smart-lock-installation | Technician installing a realistic keypad smart lock at a residential door |
| commercial-locksmith | Locksmith replacing/servicing lock hardware on a commercial glass storefront door |

## Technical image requirements
- One distinct master for each service; owner specifically dislikes same generic or low-resolution images re-used across unrelated pages.
- Sharp subjects, natural proportions, hands, tools, authentic settings; avoid shallow depth of field that blurs the service itself.
- Master at least 1440 x 990 or higher source detail; preserve subject and full head/hand framing at mobile crop.
- Use established Sharp image optimization: 480x330 and 960x660 WebP derivatives, stable dimensions and responsive srcset. Preserve additional sizes needed by the existing canonical-only paid page paths.
- Review the actual **currentSrc** on 390px 2x, 320px, 768px and 1440px. High-DPR phone should get a crisp visible asset without needless KB.
- Ensure alt reflects what is depicted; no visible 'Mobile service illustration' or equivalent Spanish caption. Do not delete meaningful image alt.
- Compare actual visual detail not just compression and file size. LCP/performance budgets must still pass.

## Conversion and claims
- Approved Car Key Replacement text changes are staged in AdLandingPage.tsx; other FAQs and responses are staged in paidPageContent.ts.
- Rewrite additional weak and generic paid sales language to focus on a customer-facing outcome and direct call-to-action, not repeated 'confirm availability' phrases.
- Never imply **all** cars can be programmed without exception, never invent stock, guaranteed ETA, or exact dispatch; specific rare/security/EV edge cases can still require checking.
- Keep natural, confident English/Spanish where relevant.
- 17 canonical and 30 alias routes; preserve main call click, Google forwarding callback, paid canonical/noindex, query attribution and tags.
- Stage and test as one consolidated source and image PR with one merge/deployment, after owner approved the visuals and CI.

## Images prepared for owner review

The candidate uses 16 original generated scenes and the owner-provided Car Key Replacement photo. Each native-resolution WebP master stays in `src/assets/images/ppc-hero-masters/`. The site serves the two responsive filenames below from `/ppc-images/`. The `-v2` filenames allow browsers that cached the older files to request the refresh. The existing media URLs still resolve.

| Paid route | Master | Native pixels | Optimized filenames | 480 / 960 KiB |
| --- | --- | ---: | --- | ---: |
| `/lp/broken-key-extraction/` | `broken-key-extraction.webp` | 1536 × 1024 | `broken-key-extraction-v2-480.webp`, `broken-key-extraction-v2-960.webp` | 20 / 69 |
| `/lp/car-key-fob-programming/` | `car-key-fob-programming.webp` | 1494 × 1052 | `car-key-fob-programming-v2-480.webp`, `car-key-fob-programming-v2-960.webp` | 27 / 76 |
| `/lp/car-key-replacement/` | `car-key-replacement.webp` | 1536 × 1024 | `car-key-replacement-v2-480.webp`, `car-key-replacement-v2-960.webp` | 23 / 67 |
| `/lp/car-lockout/` | `car-lockout.webp` | 1500 × 1049 | `car-lockout-v2-480.webp`, `car-lockout-v2-960.webp` | 22 / 67 |
| `/lp/commercial-locksmith/` | `commercial-locksmith.webp` | 1495 × 1052 | `commercial-locksmith-v2-480.webp`, `commercial-locksmith-v2-960.webp` | 28 / 81 |
| `/lp/deadbolt-installation/` | `deadbolt-installation.webp` | 1536 × 1024 | `deadbolt-installation-v2-480.webp`, `deadbolt-installation-v2-960.webp` | 14 / 56 |
| `/lp/emergency-locksmith/` | `emergency-locksmith.webp` | 1536 × 1024 | `emergency-locksmith-v2-480.webp`, `emergency-locksmith-v2-960.webp` | 26 / 93 |
| `/lp/house-lockout/` | `house-lockout.webp` | 1464 × 1074 | `house-lockout-v2-480.webp`, `house-lockout-v2-960.webp` | 25 / 76 |
| `/lp/ignition-repair/` | `ignition-repair.webp` | 1513 × 1040 | `ignition-repair-v2-480.webp`, `ignition-repair-v2-960.webp` | 26 / 88 |
| `/lp/lock-change/` | `lock-change.webp` | 1536 × 1024 | `lock-change-v2-480.webp`, `lock-change-v2-960.webp` | 28 / 102 |
| `/lp/lock-rekeying/` | `lock-rekeying.webp` | 1513 × 1040 | `lock-rekeying-v2-480.webp`, `lock-rekeying-v2-960.webp` | 26 / 84 |
| `/lp/lock-repair/` | `lock-repair.webp` | 1536 × 1024 | `lock-repair-v2-480.webp`, `lock-repair-v2-960.webp` | 11 / 37 |
| `/lp/lost-car-keys/` | `lost-car-keys.webp` | 1494 × 1053 | `lost-car-keys-v2-480.webp`, `lost-car-keys-v2-960.webp` | 29 / 84 |
| `/lp/safe-lockout/` | `safe-lockout.webp` | 1536 × 1024 | `safe-lockout-v2-480.webp`, `safe-lockout-v2-960.webp` | 13 / 44 |
| `/lp/smart-lock-installation/` | `smart-lock-installation.webp` | 1499 × 1049 | `smart-lock-installation-v2-480.webp`, `smart-lock-installation-v2-960.webp` | 22 / 73 |
| `/lp/storage-unit-lockout/` | `storage-unit-lockout.webp` | 1493 × 1054 | `storage-unit-lockout-v2-480.webp`, `storage-unit-lockout-v2-960.webp` | 22 / 66 |
| `/lp/truck-lockout/` | `truck-lockout.webp` | 1493 × 1054 | `truck-lockout-v2-480.webp`, `truck-lockout-v2-960.webp` | 24 / 76 |

The candidate retains the premium layout, genuine reviews, tracking and forwarding hooks, paid canonicals, and `noindex`. The copy review covers all 17 services in English and Spanish, including the exact staged Car Key Replacement wording. Descriptive bilingual alt text replaces the former generic descriptions, and the visible image captions are gone.


## Revisions after owner review

- Car Key Replacement uses the owner’s supplied photo of a car key and remote fob with Pro Locksmith Tech tags.
- Emergency Locksmith shows a technician arriving at a customer’s entry with a tool case. Safe Lockout shows the technician kneeling beside the closed safe.
- Broken Key Extraction shows the technician presenting the two broken pieces after removal. Lock Repair shows the technician testing the installed lever, Deadbolt Installation shows work on the in-frame door, and Lock Change shows the old knob next to the installed lever.
- Lock Change copy was shortened after the first CI run flagged the Call Now position at 320 px. The new call-to-action was checked on narrow screens with two font stacks.

A later review requested simpler solo technician scenes for Emergency Locksmith, Safe Lockout, and Lock Repair. The Car Key Replacement master is the supplied 1536 × 1024 WebP, stored byte-for-byte. The 480 px and 960 px versions retain both keys and both tags.

## Candidate validation

- Chromium covered the same 17 canonical URLs and 30 aliases at 320 × 568, 390 × 844 (2× DPR), 768 × 1024, and 1440 × 900. The 320 px viewport used 480 px assets. The 2× mobile, tablet, and desktop viewports used 960 px assets. The page shows the full responsive WebP frame without CSS cropping, and the image scrolls clear of the sticky call bar. All 68 browser hero captures were checked for service context and framing.
- Axe reported zero violations in the tested WCAG A/AA rules on the 17 canonical pages at all four widths. The Spanish component render was verified for every service. The paid URL inventory remains at 47, with no Spanish paid destinations added.
- All images passed the Sharp format, native-dimension, content uniqueness, and download-size checks. The 480 px files range from 11 to 29 KiB and the 960 px files from 37 to 102 KiB. The previous review build scored 95–99 for performance and 100 for accessibility in four compressed mobile Lighthouse lab runs. LCP was 2.1–2.9 seconds and CLS was zero.
- Registered ad URLs, fallback phone links, and paid canonicals and robots directives passed. The published sitemap is unchanged. Local tests checked mocked Google forwarding and click attribution for the 29 forwarding-enabled URLs at mobile and desktop widths, including the Zaraz call-click path. No real calls or live ad events were sent.
