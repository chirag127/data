# JEE Syllabus

JEE Main and Advanced syllabus with topics and weightage.

> Moved from the archived `chirag127/jee-syllabus-api` repository on 2026-12-10.
> The old GitHub Pages URL (`chirag127.github.io/jee-syllabus-api`) is retired.
> The data now lives in `datasets/jee-syllabus/` of `chirag127/data`.
> The data is a scaffold with one placeholder record. Real syllabus data is still to be added.

- **Contract:** [openapi.yaml](./openapi.yaml)
- **Repository:** <https://github.com/chirag127/data/tree/main/datasets/jee-syllabus>

This is a static JSON dataset. The committed JSON is the database.

## Files

| Path | Purpose |
| --- | --- |
| `api/v1/data.json` | All records |
| `api/v1/individual/{id}.json` | One record |
| `api/v1/search-index.json` | Search index |
| `api/v1/meta.json` | Dataset metadata |
| `schemas/data.json` | JSON Schema for `api/v1/data.json` |
| `scripts/` | Generators and validator |
| `tests/validate-schema.test.cjs` | Schema test |

## Data and metadata

The record count, source, retrieval time and schema version are in
[`api/v1/meta.json`](./api/v1/meta.json). Declared source: NTA public
notification. See [`NOTICE.md`](./NOTICE.md).

Data licensing: CC-BY-4.0. Code licensing: MIT (see [`LICENSE`](./LICENSE)).

## Local verification

From the root of `chirag127/data`:

```bash
node datasets/jee-syllabus/scripts/validate.cjs
node datasets/jee-syllabus/tests/validate-schema.test.cjs
```
