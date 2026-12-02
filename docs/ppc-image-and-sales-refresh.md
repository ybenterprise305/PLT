# PPC landing pages — owner-directed imagery and sales-copy refresh

## Status
December 1, 2026. Owner requested stronger copy and a new, clear, high-resolution service-specific hero for **every** canonical paid page. Implementation PR is in progress. **Do not merge or deploy the text edits alone**; include final approved images and complete regression tests in the same consolidated release.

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
