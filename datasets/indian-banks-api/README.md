# Indian Banks Directory

A static JSON dataset for Indian scheduled commercial banks (IFSC prefix,
headquarters and type).

Status: scaffold. It holds one placeholder record, not real bank data. Do not
rely on it until real records from the RBI public list are added.

## Files

- `api/v1/data.json`: all records.
- `api/v1/individual/{id}.json`: one file per record.
- `api/v1/search-index.json`: records keyed by id.
- `api/v1/meta.json`: record count, source, license and update times.
- `data/`: source data and the original source schema.
- `schemas/data.json`: JSON Schema used by the checks.
- `openapi.yaml`, `openapi.json`: the API contract.
- `scripts/`: validate, and regenerate the individual files, index and meta.
- `scraper/index.cjs`: checks the existing data and writes a fixture.
- `website/index.html`: the old landing page.

## Use

```sh
curl -s https://raw.githubusercontent.com/chirag127/data/main/datasets/indian-banks-api/api/v1/meta.json
```

## Test

From the repository root:

```sh
node datasets/indian-banks-api/tests/validate-schema.test.cjs
node datasets/indian-banks-api/scripts/validate.cjs
```

Healthy output ends with `3 passed, 0 failed` and `Validation passed`.

## License

Data: CC-BY-4.0. Code: MIT (see `LICENSE`).
