# Indian Spices

Indian spices with botanical name, flavor profile, and medicinal properties

- **Base URL:** https://raw.githubusercontent.com/chirag127/data/main/datasets/indian-spices/
- **Contract:** [openapi.yaml](./openapi.yaml)
- **Repository:** https://github.com/chirag127/data/tree/main/datasets/indian-spices

This is a static JSON API. No authentication, no server, and no rate limit. The committed JSON is the database.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/data.json` | Indian Spices |
| `GET` | `/api/v1/individual/{id}.json` | Get single record |
| `GET` | `/api/v1/search-index.json` | Search index |
| `GET` | `/api/v1/meta.json` | Dataset metadata |

## Data and metadata

The current record count, source, retrieval time, and schema version are published at [`/api/v1/meta.json`](https://raw.githubusercontent.com/chirag127/data/main/datasets/indian-spices/api/v1/meta.json). The static data lives under `api/v1/`.

Data licensing: CC-BY-4.0. Code licensing: MIT. See `openapi.yaml` and the repository license for details.

## Local verification

```bash
ls api/v1
curl -s https://raw.githubusercontent.com/chirag127/data/main/datasets/indian-spices/api/v1/meta.json
```

## History

Moved from the archived repository `chirag127/indian-spices-api` on 2026-12-10.
The old GitHub Pages URL is retired. Use the raw GitHub URLs under `https://raw.githubusercontent.com/chirag127/data/main/datasets/indian-spices/`.

Run the checks from this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```
