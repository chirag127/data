// Checks the mime-types dataset against its schema rules.
// Run: node --test datasets/mime-types-api/tests/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const schema = read('schemas/data.json');
const data = read('api/v1/data.json');
const props = schema.items.properties;

test('data is a non-empty array', () => {
  assert.ok(Array.isArray(data));
  assert.ok(data.length > 0);
});

test('every record has the required fields and no extra fields', () => {
  for (const item of data) {
    for (const field of schema.items.required) {
      assert.ok(field in item, `${item.id}: missing ${field}`);
    }
    for (const key of Object.keys(item)) {
      assert.ok(key in props, `${item.id}: unknown field ${key}`);
    }
  }
});

test('ids and extensions match the schema patterns', () => {
  const idRe = new RegExp(props.id.pattern);
  const extRe = new RegExp(props.extensions.items.pattern);
  for (const item of data) {
    assert.match(item.id, idRe);
    assert.ok(item.name.length > 0);
    assert.ok(item.extensions.length > 0, `${item.id}: no extensions`);
    for (const ext of item.extensions) assert.match(ext, extRe);
  }
});

test('ids and extensions are unique', () => {
  const ids = data.map(d => d.id);
  assert.strictEqual(new Set(ids).size, ids.length, 'duplicate id');
  const exts = data.flatMap(d => d.extensions);
  assert.strictEqual(new Set(exts).size, exts.length, 'duplicate extension');
});
