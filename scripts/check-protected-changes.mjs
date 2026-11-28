// Phase X: prevent accidental changes to revenue-critical paid landing code.
import assert from 'node:assert/strict';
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
const approved = process.env.PHASE_X_PAID_APPROVED === 'true';
assert(base && /^[a-f0-9]{40}$/i.test(base), 'PHASE_X_BASE_SHA must be the actual target branch commit SHA');

const changed = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMRTD', base, 'HEAD'], {
  encoding: 'utf8',
}).trim().split('\n').filter(Boolean);
const touched = changed.filter(file => protectedPaths.includes(file) || file.startsWith('public/ppc-images/'));

const summary = [
  '### Phase X paid-page source change gate',
  '',
  'Comparison base: ' + base,
  'Protected source files modified: ' + touched.length,
  ...touched.map(file => '- ' + file),
  '',
  touched.length
    ? approved ? 'Explicit override label found: review these approved changes carefully.' : 'BLOCKED: protected source files require explicit owner approval.'
    : 'PASS: no revenue-critical paid source files were modified.',
].join('\n');

if (process.env.GITHUB_STEP_SUMMARY) {
  const fs = await import('node:fs');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
}
console.log(summary);
assert(!touched.length || approved,
  'Revenue-critical paid landing/tracking file changed without the approved-paid-tracking-change label');
