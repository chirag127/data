# World Languages

ISO 639 languages with name, native name and speakers count. Data license: CC0-1.0. Code license: MIT.

Status: scaffold. `api/v1/data.json` holds one placeholder record.

Merged on 2026-12-10 from `chirag127/languages-api`, which was archived and then deleted. Its old GitHub Pages URL (`https://chirag127.github.io/languages-api/`) is retired.

## Files

- `api/v1/data.json`: all records. `api/v1/individual/<id>.json`: one record.
- `api/v1/meta.json` and `api/v1/search-index.json`: metadata and search index.
- `data/` and `schemas/`: raw data and JSON schemas.
- `openapi.json`, `openapi.yaml`: API description (reference from the archived API).
- `scripts/`: generators and a validator. `scraper/`: a no-op validator for static data.

## Use

```sh
curl https://raw.githubusercontent.com/chirag127/data/main/datasets/languages/api/v1/data.json
```

## Test

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```
