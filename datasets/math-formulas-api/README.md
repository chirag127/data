# Mathematics Formulas

Algebra, calculus, trigonometry, geometry, and statistics formulas

- **Base URL:** https://raw.githubusercontent.com/chirag127/data/main/datasets/math-formulas-api/
- **Contract:** [openapi.yaml](./openapi.yaml)
- **Repository:** https://github.com/chirag127/data/tree/main/datasets/math-formulas-api

This is a static JSON API. No authentication, no server, and no rate limit. The committed JSON is the database.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/data.json` | Mathematics Formulas |
| `GET` | `/api/v1/individual/{id}.json` | Get single record |
| `GET` | `/api/v1/search-index.json` | Search index |
| `GET` | `/api/v1/meta.json` | Dataset metadata |

## Data and metadata

The current record count, source, retrieval time, and schema version are published at [`/api/v1/meta.json`](https://raw.githubusercontent.com/chirag127/data/main/datasets/math-formulas-api/api/v1/meta.json). The static data lives under `api/v1/`.

Data licensing: CC0-1.0. Code licensing: MIT. See `openapi.yaml` and the repository license for details.

## Local verification

```bash
ls api/v1
curl -s https://raw.githubusercontent.com/chirag127/data/main/datasets/math-formulas-api/api/v1/meta.json
```

## History

Moved from the archived repository `chirag127/math-formulas-api` on 2026-12-10.
The old GitHub Pages URL is retired. Use the raw GitHub URLs under `https://raw.githubusercontent.com/chirag127/data/main/datasets/math-formulas-api/`.

Run the checks from this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```
