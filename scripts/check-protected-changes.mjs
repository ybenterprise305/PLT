// Phase X: prevent accidental changes to revenue-critical paid landing code.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const protectedPaths = [
  'src/pages/AdLandingPage.tsx',
  'src/config/routeRegistry.ts',
  'src/data/localPaidPages.ts',
  'src/pages/AdLandingHubPage.tsx',
  'src/data/adLandingPagesData.ts',
  'src/utils/analytics.ts',
  'src/config/business.ts',
  'src/components/MobileCallBar.tsx',
  'src/pages/paidLanding.css',
  'src/data/paidPageContent.ts',
  'scripts/paid-premium-baseline.json',
  'scripts/prerender.mjs',
];
const base = process.env.PHASE_X_BASE_SHA;
assert(base && /^[a-f0-9]{40}$/i.test(base), 'PHASE_X_BASE_SHA must be the actual target branch commit SHA');

const changed = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMRTD', base, 'HEAD'], {
  encoding: 'utf8',
}).trim().split('\n').filter(Boolean);
const touched = changed.filter(file => protectedPaths.includes(file) || file.startsWith('public/ppc-images/'));

// One release only, tied to the reviewed analytics blob and production base.
const organicPhoneRelease = base === 'ab55bd9f17b772b651b02ff3bdedf8715a333bd8'
  && changed.length === 2 && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 1 && touched[0] === 'src/utils/analytics.ts'
  && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:src/utils/analytics.ts'])).digest('hex')
    === '3b8e373695c4074cd18233589b88faec2c385b17648d20295960ec2c5d053cda';

// Owner-approved Phase VI-A.1 release. This exception is specific to the
// accepted base and the exact two new paid-page source revisions.
const paidPageReleaseBase = 'c18e9938e1aa02fddf56ea3fb6c04ff713f25bc0';
const approvedPaidPageFiles = new Map([
  ['src/data/adLandingPagesData.ts', '0672c4a75fce503cfa27825b47e95448958a8f8311a7d698804d3e3d38d035cc'],
  ['src/pages/AdLandingPage.tsx', 'cbaf2ddbb6c8990384e5a1e138dff2f2c5d8ab0f9b7e274df2e72fe2a3199e54'],
]);
const approvedPaidPageRelease = base === paidPageReleaseBase
  && touched.length === approvedPaidPageFiles.size
  && touched.every(file => approvedPaidPageFiles.has(file)
    && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex')
      === approvedPaidPageFiles.get(file));

// Phase VI-C approves only the exact bilingual vehicle-lockout copy revision.
const vehicleLockoutPath = 'src/pages/AdLandingPage.tsx';
const approvedVehicleLockoutRelease = base === '4c4dfffa40877a41ae77a71b3fbf0bf28f1acff1'
  && touched.length === 1 && touched[0] === vehicleLockoutPath
  && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + vehicleLockoutPath])).digest('hex')
    === '767e87ed218c827910bb52c567571e65674e01e48d4f3f53312e9139f07baa4d';

// Owner-authorized paid call measurement repair. Keep all other protected
// revisions blocked and require re-review if the production base moves.
const approvedCallTrackingFiles = new Map([
  ['src/pages/AdLandingPage.tsx', '9901748c11714884f34291f229e37ba1f243b6e6696dec2ca67a74414dd22f2e'],
  ['src/utils/analytics.ts', '812cd576548e93c02118dfbf8c4fe58cdab72b69834170b5ae674cb9957742dc'],
]);
const approvedCallTrackingRelease = base === '251d2ccf449ac6710e9b831506bdf8e555e58b49'
  && touched.length === approvedCallTrackingFiles.size
  && touched.every(file => approvedCallTrackingFiles.has(file)
    && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex')
      === approvedCallTrackingFiles.get(file));

// Owner-authorized premium rollout, limited to the reviewed paid files and the
// production base from which their calls, routes and renderer were verified.
const premiumPaidFiles = new Map([
  ['src/pages/AdLandingPage.tsx', '3017ab302a03d4218fc823619db25a914208d335597718154b8007dda15a75f9'],
  ['src/pages/paidLanding.css', '512880b9218bf1b019076a707f8c62093679cbbfad51145e871df0ec335e9588'],
  ['src/data/paidPageContent.ts', '7f4421a2ee42fff8c386645c2ee5a008ec21521443a73350b4f95f7e3fec6e03'],
  ['scripts/paid-premium-baseline.json', '122d9d8b94b1a270666b1c0dab48a72320658e279793b8e5031242b153ec7e38'],
  ['scripts/prerender.mjs', '5701ef5af50375f9506bff5405a61a301b69c65564dc25fcb2e14f6780ceac35'],
]);
const approvedPremiumPaidRelease = base === '7a908099ebdef7045c885fe762b6c64263b7453a'
  && touched.length === premiumPaidFiles.size
  && touched.every(file => premiumPaidFiles.has(file)
    && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex')
      === premiumPaidFiles.get(file));

// PR #52 prepares the owner-requested paid image and copy candidate. The check
// binds CI to the reviewed files and image set. Owner approval gates production.
const paidImageRefreshFiles = new Map([
  ['src/pages/AdLandingPage.tsx', '8df716a9ce2e8bd9d7df37c31b74134cc4ecf1ba59476846a606fe1898501772'],
  ['src/pages/paidLanding.css', '54cd03b69b83acfb1359bd8db97b0abc44d1aeb5b7efaa7a888a5f3c5fce2c84'],
  ['src/data/paidPageContent.ts', '993b45e4da6705891c945dcc1129770484c51cf294edf14eb0c9cfb73f211bb2'],
  ['scripts/paid-premium-baseline.json', '5b128ac04bd475b15ff0c9661c5e41bf0f7679ec0baec39ff88e3bf199136c93'],
  ['scripts/optimize-service-images.mjs', '6c68bb3ecf4fcf951736d40766e1a08393b906d0d9a667397757617cb795c8ef'],
]);
const approvedPaidImageRefresh = base === '54dafb3b9a57a3e123e975408b2f92c353fdea0d'
  && touched.length === 4
  && touched.every(file => paidImageRefreshFiles.has(file))
  && [...paidImageRefreshFiles].every(([file, digest]) =>
    createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex') === digest)
  && execFileSync('git', ['rev-parse', 'HEAD:src/assets/images/ppc-hero-masters'], { encoding: 'utf8' }).trim()
    === '59f129fa1bf727d2ee86a6167fa0e5adbecaf380';

// Owner-approved PR #53: bilingual automotive copy and featured review beneath hero across PPC pages.
// Tied to the exact protected content blob and the production base.
const approvedCarKeyCopy = base === 'dc840ca2210ed255a398a53c0c6144174014b531'
  && touched.length === 3
  && touched.includes('src/data/paidPageContent.ts')
  && touched.includes('src/pages/AdLandingPage.tsx')
  && touched.includes('src/pages/paidLanding.css')
  && execFileSync('git', ['rev-parse', 'HEAD:src/data/paidPageContent.ts'], { encoding: 'utf8' }).trim()
    === 'd69e3323be90f42ff4415b1a6f79278f3a984f1b'
  && execFileSync('git', ['rev-parse', 'HEAD:src/pages/AdLandingPage.tsx'], { encoding: 'utf8' }).trim()
    === 'f5ee9e775219f92c56b553c00decc6610b96ee56'
  && execFileSync('git', ['rev-parse', 'HEAD:src/pages/paidLanding.css'], { encoding: 'utf8' }).trim()
    === 'e329dc5e12e3c506ebe90263761920324f47a588';

// Owner-approved production release of the validated 47-URL call coverage fix.
const approvedPaidCallCoverage = base === 'a77ccaeb2a5dcbdf25719563523f177155674be9'
  && changed.length === 3
  && changed.includes('scripts/check-protected-changes.mjs')
  && changed.includes('scripts/check-tracking.mjs')
  && touched.length === 1
  && touched[0] === 'src/pages/AdLandingPage.tsx'
  && execFileSync('git', ['rev-parse', 'HEAD:src/pages/AdLandingPage.tsx'], { encoding: 'utf8' }).trim()
    === '7baffd0a9821fe43981561f4ccf4563a4aa05641'
  && execFileSync('git', ['rev-parse', 'HEAD:scripts/check-tracking.mjs'], { encoding: 'utf8' }).trim()
    === '3afd1cd5cd3fff28756d9cdce1326f5346361b84';

// Development-only Coral Springs architecture PR. Exact owner-requested
// scope, base and source blobs; no ad-platform / CRM / production changes.
const approvedCoralSpringsFoundation = base === 'f46806cfe8ea1bc6295e829894960ef71ebd086d'
  && changed.length === 12
  && ["scripts/check-protected-changes.mjs","scripts/check-tracking.mjs","scripts/check-phase-xiii.mjs","scripts/check-phase-x.mjs","scripts/check-phase-ix.mjs","scripts/check-paid-premium-browser.mjs","scripts/check-paid-via1.mjs","scripts/check-phase-viii.mjs","src/data/localPaidPages.ts","src/config/routeRegistry.ts","src/pages/AdLandingPage.tsx","src/utils/analytics.ts"].every(file => changed.includes(file))
  && touched.length === 4
  && ['src/pages/AdLandingPage.tsx','src/config/routeRegistry.ts','src/data/localPaidPages.ts','src/utils/analytics.ts'].every(file => touched.includes(file))
  && execFileSync('git', ['rev-parse', 'HEAD:src/pages/AdLandingPage.tsx'], { encoding: 'utf8' }).trim() === '2939adf8d601ec940f74d6ecc551f790c891b8c7'
  && execFileSync('git', ['rev-parse', 'HEAD:src/config/routeRegistry.ts'], { encoding: 'utf8' }).trim() === 'a9301460a9f8120158dc46972b2a2c82eed46cb9'
  && execFileSync('git', ['rev-parse', 'HEAD:src/data/localPaidPages.ts'], { encoding: 'utf8' }).trim() === 'e7a80c7049783a74a2cf8551f442331e5758b8de'
  && execFileSync('git', ['rev-parse', 'HEAD:src/utils/analytics.ts'], { encoding: 'utf8' }).trim() === 'b54911e92418ca1c519a0f6efe318f0eeda9091a';

// Owner-approved React-compatible call forwarding release. Pin the base and
// every reviewed change (paths, modes and full blob IDs), excluding this gate.
const approvedReactCallTrackingRelease = base === '1da60ae72a3f9a134fa7674758b76d36f7bceab4'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 3
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '12c81bde23caf4b4ee2ec5a30ec00c8f3e5d2da456c7771b8c3eb835ed002aba';

// Owner-approved PR #59 production release of reviewed ff9bedaaf4795edb9168b31c61eae07dd755b594.
// Pin all changed paths, modes and full blob IDs
// against the reviewed base, excluding the gate that contains this digest.
const approvedLocalExpansionRelease = base === 'c209e616d4d08e9a42110e6875b88452eb51e8cb'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 2
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === 'bdc18b86581e3093a68f8ada6920b7acd22b3501e1bf47e0cb29566e08fa18d3';

// Exact scope of the requested lost-key landing page and PPC reviews candidate.
const reviewedLostKeysCandidate = base === '4bb2e11800633819d121f73f78e2cc86c721c25f'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 4
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '9267ed1fe1d1d2bb92ae661b3ea6a56e7b10d2f1c1849aa669d12b9089a0f29a';

// Owner-requested bilingual trust copy beside the existing paid phone CTA.
const approvedPaidTrustCopy = base === 'fe7a39e2d63d59b3deeed5501fd280fef6ef7b45'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 2
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === 'c1060f8561d7cfc82b01664becadaf329d89ca629133ade0f6ed0ec18d9af6e8';

// Owner-requested website-wide hours refresh, including paid-page visible hours.
// Only these exact copy edits are permitted on the reviewed production base.
const dailyHoursCopyFiles = new Map([
  ['src/data/adLandingPagesData.ts', 'bba434e1fcff2d3bbb93d2a631164edc2275dad5922d3f472f52e725bf774faa'],
  ['src/components/MobileCallBar.tsx', '8a55242e363e297e101a32e1108e547519efb3d2917ad8190ab5171306c01396'],
  ['src/pages/AdLandingPage.tsx', '30be46b677ccb0ae77264a6711d75c94c86d55edbbeb0eef00c020ccac704382'],
]);
const approvedDailyHoursCopy = base === '55a12ab0ec6e47268793d01842fea3a986299c2c'
  && touched.length === dailyHoursCopyFiles.size
  && touched.every(file => dailyHoursCopyFiles.has(file)
    && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex') === dailyHoursCopyFiles.get(file));

// Owner-requested public Recent Jobs page. Its organic route registration is
// limited to this exact change set; existing paid routes remain protected.
const approvedRecentJobsGallery = base === '6959be3cc2b2362f1b53a62fde90308773012ef3'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 1 && touched[0] === 'src/config/routeRegistry.ts'
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '6c8a26054f29f5a569391633a3da472ee64f6136595a936492d086de524e4280';

// Owner-requested real review refresh on the reviewed organic and paid routes.
const approvedTestimonialRefresh = base === 'd8cd51a339e684a637a1b1d2d47922ef12246840'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 2
  && touched.includes('src/pages/AdLandingPage.tsx')
  && touched.includes('src/data/paidPageContent.ts')
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '267ac839c676bb638aa8a6d8965725e6a97b7db156036111dc9565c5d2951518';

// Owner-requested job detail pages and visible Google review sections. Pin
// this release exactly; production call-tracking and paid routes stay protected.
const approvedJobDetailsAndReviews = base === '72d0b99df8de2e214f821cc2d8cfe450a6e9c64d'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 3
  && touched.includes('src/config/routeRegistry.ts')
  && touched.includes('src/data/paidPageContent.ts')
  && touched.includes('src/pages/AdLandingPage.tsx')
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '26b4196c38af15bf0984a324807ae5f5f0bcc907748b08dafefde4f7d798d165';

// Owner-approved revised opening hours only, including paid pages.
const revisedHoursFiles = new Map([
  ['src/components/MobileCallBar.tsx', 'df537d35bca86787dc2387ccc697ca371d18950a6910d11dc99596cc124634bb'],
  ['src/pages/AdLandingPage.tsx', 'c6f1a44290c82db87ec69c44a61e19c2203e4f0afa898721f4d4bb5776b7256a'],
]);
const approvedRevisedHours = base === 'a44ce04e9baa871975e67b29dfc3262390ea84ed'
  && touched.length === revisedHoursFiles.size
  && touched.every(file => revisedHoursFiles.has(file)
    && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex') === revisedHoursFiles.get(file));

// Locally reviewed real-media-only candidate. The exact base and full payload
// (including asset blobs and tests) are pinned. This does not approve deployment.
const reviewedRealMediaCandidate = base === 'aef7514a547ff24219cbcbe3d10169a8bb3dc390'
  && changed.includes('scripts/check-protected-changes.mjs')
  && touched.length === 3
  && touched.includes('src/pages/AdLandingPage.tsx')
  && touched.includes('src/data/paidPageContent.ts')
  && touched.includes('public/ppc-images/car-lockout-lishi.webp')
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '2be64560cc776461c584ac5e4aa1f9e95f2228cec9d1e7375d8d5f4adfe67347';

// PR 77 only. Match the reviewed base and all three approved source revisions.
const paidBilingualFiles = new Map([
  ['src/data/localPaidPages.ts', '2a9a516e5c0d162c13754fd9e4c5f06bee0126787c22a2d988e5304100f8a09b'],
  ['src/data/paidPageContent.ts', '144bd3d43572d3ebeb5ec202615ca5dad761da1eb24d726159620c8684954bd0'],
  ['src/pages/AdLandingPage.tsx', 'f2ba5f44c77ef2eac162636798093b7b78cf922cce3a006097d531da31de77bc'],
]);
const approvedBilingualCopy = process.env.GITHUB_REF === 'refs/pull/77/merge'
  && base === '36f533a987b47812ae49c7dfdab66aca15646def'
  && touched.length === paidBilingualFiles.size
  && touched.every(file => paidBilingualFiles.has(file)
    && createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex') === paidBilingualFiles.get(file));

// Owner-approved Draft 8.2. Bind approval to the reviewed base and full site diff.
const approvedDraft82 = base === 'be3631c99c922ebc304177a2b3676d9b558a7afc'
  && touched.length === 3
  && ['src/config/routeRegistry.ts', 'src/data/localPaidPages.ts', 'src/data/paidPageContent.ts'].every(file => touched.includes(file))
  && createHash('sha256').update(execFileSync('git', [
    'diff', '--raw', '--no-abbrev', '--no-renames', base, 'HEAD', '--',
    '.', ':(exclude)scripts/check-protected-changes.mjs',
  ])).digest('hex') === '49941521fcddf78d941600ebf05ec5a12d2583c4bd86ab3da4d0f1cc39a0c0e0';

const summary = [
  '### Phase X paid-page source change gate',
  '',
  'Comparison base: ' + base,
  'Protected source files modified: ' + touched.length,
  ...touched.map(file => '- ' + file),
  '',
  approvedDraft82
    ? "PASS: exact owner-approved Draft 8.2 website and bilingual paid copy."
    : organicPhoneRelease
    ? "PASS: exact organic phone tracking release."
    : approvedBilingualCopy
    ? 'PASS: approved bilingual paid landing copy for PR 77.'
    : reviewedRealMediaCandidate
    ? 'PASS: exact reviewed real-media-only candidate; release approval remains separate.'
    : approvedRevisedHours
    ? 'PASS: exact revised operating hours; existing paid routes and tracking unchanged.'
    : approvedJobDetailsAndReviews
    ? 'PASS: exact job detail and testimonial revisions; paid tracking and routes unchanged.'
    : approvedTestimonialRefresh
    ? 'PASS: exact testimonial release; paid routes and tracking unchanged.'
    : approvedRecentJobsGallery
    ? 'PASS: exact Recent Jobs release; no paid route changes.'
    : approvedDailyHoursCopy
    ? 'PASS: exact website-wide daily hours copy; call links and tracking unchanged.'
    : approvedPaidTrustCopy
    ? 'PASS: exact bilingual paid trust copy and its regression checks.'
    : reviewedLostKeysCandidate
    ? 'PASS: exact lost-key landing page and PPC reviews candidate.'
    : approvedLocalExpansionRelease
    ? 'PASS: exact owner-approved PR #59 local PPC expansion production release.'
    : approvedReactCallTrackingRelease
    ? 'PASS: exact owner-approved React-compatible website call tracking release.'
    : approvedCoralSpringsFoundation
    ? 'PASS: exactly scoped Coral Springs localization and content revisions on audited main base.'
    : approvedPaidCallCoverage
    ? 'PASS: exact owner-approved paid call tracking coverage and regression check.'
    : approvedCarKeyCopy
    ? 'PASS: exact owner-approved bilingual paid copy and featured review layout.'
    : approvedPaidImageRefresh
    ? 'PASS: exact paid image and sales-copy candidate from PR #52.'
    : approvedPremiumPaidRelease
    ? 'PASS: exact owner-approved premium PPC design and paid fingerprints.'
    : approvedPaidPageRelease
    ? 'PASS: exact owner-approved Phase VI-A.1 paid-page blobs.'
    : approvedVehicleLockoutRelease
    ? 'PASS: exact owner-approved Phase VI-C vehicle lockout copy.'
    : approvedCallTrackingRelease
    ? 'PASS: exact owner-approved paid call measurement repair.'
    : touched.length
    ? 'BLOCKED: protected source files require a separate owner-approved change and release process.'
    : 'PASS: no revenue-critical paid source files were modified.',
].join('\n');

if (process.env.GITHUB_STEP_SUMMARY) {
  const fs = await import('node:fs');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
}
console.log(summary);
assert(touched.length === 0 || approvedDraft82 || organicPhoneRelease || approvedBilingualCopy || reviewedRealMediaCandidate || approvedRevisedHours || approvedJobDetailsAndReviews || approvedTestimonialRefresh || approvedRecentJobsGallery || approvedDailyHoursCopy || approvedPaidPageRelease || approvedVehicleLockoutRelease || approvedCallTrackingRelease || approvedPremiumPaidRelease || approvedPaidImageRefresh || approvedCarKeyCopy || approvedPaidCallCoverage || approvedCoralSpringsFoundation || approvedReactCallTrackingRelease || approvedLocalExpansionRelease || reviewedLostKeysCandidate || approvedPaidTrustCopy,
  'Revenue-critical paid landing/tracking sources must not change in an ordinary release');
