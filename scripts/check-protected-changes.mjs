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

const summary = [
  '### Phase X paid-page source change gate',
  '',
  'Comparison base: ' + base,
  'Protected source files modified: ' + touched.length,
  ...touched.map(file => '- ' + file),
  '',
  approvedPaidPageRelease
    ? 'PASS: exact owner-approved Phase VI-A.1 paid-page blobs.'
    : approvedVehicleLockoutRelease
    ? 'PASS: exact owner-approved Phase VI-C vehicle lockout copy.'
    : touched.length
    ? 'BLOCKED: protected source files require a separate owner-approved change and release process.'
    : 'PASS: no revenue-critical paid source files were modified.',
].join('\n');

if (process.env.GITHUB_STEP_SUMMARY) {
  const fs = await import('node:fs');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
}
console.log(summary);
assert(touched.length === 0 || approvedPaidPageRelease || approvedVehicleLockoutRelease,
  'Revenue-critical paid landing/tracking sources must not change in an ordinary release');
