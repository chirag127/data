# IPO Performance dataset

Historical IPO listing performance and subscription data for India. This
dataset is a scaffold: `api/v1/data.json` holds one placeholder record with
`status: scaffold`.

It came from the former `chirag127/ipo-performance-api` repository, which was
merged here on 2026-12-10 and then deleted. Its GitHub Pages site no longer exists.

- Source: BSE/NSE public data. Data license: CC-BY-4.0. Code license: MIT
  (see `LICENSE`).

## Files

- `api/v1/data.json`: all records.
- `api/v1/individual/<id>.json`: one file per record.
- `api/v1/search-index.json`: records keyed by ID.
- `api/v1/meta.json`: dataset metadata.
- `schemas/data.json`: JSON Schema for the records.
- `openapi.yaml`: OpenAPI 3.1 description.
- `scraper/`, `scripts/`, `tests/`: Node scripts for checks and regeneration.

## Use

```sh
curl https://raw.githubusercontent.com/chirag127/data/main/datasets/ipo-performance/api/v1/data.json
```

## Test

Run from this folder (Node.js, no dependencies):

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```

Healthy output ends with `3 passed, 0 failed` and `Validation passed`.

## Regenerate

```sh
node scripts/generate-individual.cjs
node scripts/generate-search-index.cjs
node scripts/generate-meta.cjs
```
