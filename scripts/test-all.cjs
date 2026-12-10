// Runs the tests of every dataset under datasets/ and checks that
// site/site.config.json is valid JSON.
// A dataset test is datasets/<name>/test.cjs or datasets/<name>/tests/*.test.cjs.
// Run: npm test   (or: node scripts/test-all.cjs)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
JSON.parse(fs.readFileSync(path.join(root, 'site/site.config.json'), 'utf8'));
console.log('site/site.config.json: valid JSON');

const dir = path.join(root, 'datasets');
const names = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((n) => fs.statSync(path.join(dir, n)).isDirectory()).sort()
  : [];
let failed = 0;
for (const name of names) {
  const tests = [];
  const single = path.join(dir, name, 'test.cjs');
  if (fs.existsSync(single)) tests.push(single);
  const testsDir = path.join(dir, name, 'tests');
  if (fs.existsSync(testsDir)) {
    for (const f of fs.readdirSync(testsDir).sort()) {
      if (f.endsWith('.test.cjs')) tests.push(path.join(testsDir, f));
    }
  }
  if (!tests.length) { console.log(`WARN ${name}: no tests`); continue; }
  for (const t of tests) {
    console.log(`== ${name}: ${path.relative(root, t)}`);
    try { execFileSync(process.execPath, [t], { stdio: 'inherit', cwd: path.dirname(t) }); }
    catch { console.error(`FAIL ${name}`); failed++; }
  }
}
console.log(`${names.length} datasets, ${failed} failed`);
process.exit(failed ? 1 : 0);
