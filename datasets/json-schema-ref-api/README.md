# JSON Schema Keywords (`json-schema-ref-api`)

Static JSON dataset scaffold for JSON Schema draft 2020-12 keywords with descriptions and examples.

- **Status:** scaffold (1 placeholder record; source `json-schema.org`)
- **Contract:** [openapi.yaml](./openapi.yaml)
- **Data license:** CC0-1.0
- **Code license:** MIT (see [LICENSE](./LICENSE))
- **Origin:** Merged from archived `chirag127/json-schema-ref-api` (which previously consolidated `chirag127/json-schema-ref`).

## Layout

- `api/v1/data.json`: dataset records
- `api/v1/individual/{id}.json`: per-record JSON files
- `api/v1/search-index.json`: ID lookup index
- `api/v1/meta.json`: dataset metadata
- `schemas/data.json`: JSON Schema for `api/v1/data.json`
- `scraper/index.cjs`: validation/refresh stub
- `scripts/`: validation and artifact generation scripts
- `tests/validate-schema.test.cjs`: schema and file-integrity checks

## Verification

```sh
node datasets/json-schema-ref-api/scripts/validate.cjs
node datasets/json-schema-ref-api/tests/validate-schema.test.cjs
```
