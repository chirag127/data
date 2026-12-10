# India PIN Code Directory (fixture dataset)

A static JSON dataset for Indian PIN codes. It was merged into
`chirag127/data` from the archived `chirag127/india-pincode-api` repo on
2026-12-10.

## Status

The dataset holds only 2 pilot fixture records (New Delhi GPO, 110001 and
Mumbai GPO, 400001). It does not hold the full list of PIN codes yet.
Every record has `"status": "pilot-fixture"`.

The old GitHub Pages URL (`chirag127.github.io/india-pincode-api`) no longer
works. Read the files from this repo instead, for example:

```sh
curl -s https://raw.githubusercontent.com/chirag127/data/main/datasets/india-pincode-api/api/v1/meta.json
```

## Layout

- `api/v1/data.json`: all records.
- `api/v1/individual/{id}.json`: one file per record.
- `api/v1/search-index.json`: records keyed by id.
- `api/v1/meta.json`: record count, source, license and dates.
- `data/`: the same records as `data/pincodes.json`, with `index.json` and `schema.json`.
- `schemas/data.json`: JSON Schema used by the tests.
- `openapi.yaml`, `openapi.json`: the old API contract.
- `scraper/`, `scripts/`: validation and generation scripts (CommonJS).
- `tests/validate-schema.test.cjs`: schema, duplicate id and file checks.
- `website/`, `docs/`: the old static landing pages.

## Test

From this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```

Healthy output ends with `4 passed, 0 failed` and `Validation passed`.

## License

Code: MIT (see `LICENSE`). Data: CC-BY-4.0. Source: India Post open data.
