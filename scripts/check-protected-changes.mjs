// Phase X: prevent accidental changes to revenue-critical paid landing code.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const protectedPaths = [
  'src/pages/AdLandingPage.tsx',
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
  ['src/data/paidPageContent.ts', '22526a9fe43b529a6846db102ca905f227f90dd302889370e8cb924506ad8cf4'],
  ['scripts/paid-premium-baseline.json', 'f3d38db6f51b50d81cb1d85ae1a0764b724ec7ef6e64a2f94289a20a88defe86'],
  ['scripts/optimize-service-images.mjs', '6c68bb3ecf4fcf951736d40766e1a08393b906d0d9a667397757617cb795c8ef'],
]);
const approvedPaidImageRefresh = base === '54dafb3b9a57a3e123e975408b2f92c353fdea0d'
  && touched.length === 4
  && touched.every(file => paidImageRefreshFiles.has(file))
  && [...paidImageRefreshFiles].every(([file, digest]) =>
    createHash('sha256').update(execFileSync('git', ['show', 'HEAD:' + file])).digest('hex') === digest)
  && execFileSync('git', ['rev-parse', 'HEAD:src/assets/images/ppc-hero-masters'], { encoding: 'utf8' }).trim()
    === '615cc9f062511867fa94efc37b2015776eb0259b';

const summary = [
  '### Phase X paid-page source change gate',
  '',
  'Comparison base: ' + base,
  'Protected source files modified: ' + touched.length,
  ...touched.map(file => '- ' + file),
  '',
  approvedPaidImageRefresh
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
assert(touched.length === 0 || approvedPaidPageRelease || approvedVehicleLockoutRelease || approvedCallTrackingRelease || approvedPremiumPaidRelease || approvedPaidImageRefresh,
  'Revenue-critical paid landing/tracking sources must not change in an ordinary release');
