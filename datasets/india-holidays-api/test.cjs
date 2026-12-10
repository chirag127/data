// Checks the india-holidays dataset: schema fields, id format, unique ids,
// and that meta.json recordCount matches data.json.
// Run: node datasets/india-holidays-api/test.cjs
const fs = require('fs');
const path = require('path');
const read = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));

const schema = read('schema.json');
const data = read('data.json');
const meta = read('meta.json');
const failures = [];

if (!Array.isArray(data)) failures.push('data.json is not an array');
const idPattern = new RegExp(schema.items.properties.id.pattern);
for (const item of data) {
  for (const field of schema.items.required) {
    if (!(field in item)) failures.push(`${item.id ?? 'unknown'}: missing ${field}`);
  }
  if (!idPattern.test(item.id)) failures.push(`${item.id}: id does not match ${idPattern}`);
  if (Number.isNaN(Date.parse(item.id))) failures.push(`${item.id}: id is not a valid date`);
}
const ids = data.map((d) => d.id);
const dupes = ids.filter((x, i) => ids.indexOf(x) !== i);
if (dupes.length) failures.push(`duplicate ids: ${dupes.join(', ')}`);
if (meta.recordCount !== data.length) {
  failures.push(`meta.recordCount ${meta.recordCount} != data.length ${data.length}`);
}

if (failures.length) {
  for (const f of failures) console.error('FAIL', f);
  process.exit(1);
}
console.log(`india-holidays: ${data.length} records, all checks passed`);
