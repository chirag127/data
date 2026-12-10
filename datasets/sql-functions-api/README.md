# SQL Functions

SQL aggregate, string, date and math functions across major databases.

- **Base URL:** https://raw.githubusercontent.com/chirag127/data/main/datasets/sql-functions-api/
- **Contract:** [openapi.yaml](./openapi.yaml)
- **Repository:** https://github.com/chirag127/data/tree/main/datasets/sql-functions-api

This dataset is still a scaffold. `api/v1/data.json` holds one placeholder
record with `status: "scaffold"`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/data.json` | SQL Functions records |
| `GET` | `/api/v1/individual/{id}.json` | Get single record |
| `GET` | `/api/v1/search-index.json` | Search index |
| `GET` | `/api/v1/meta.json` | Dataset metadata |

## Layout

- `api/v1/`: records, per-record files, search index and metadata.
- `schemas/data.json`: JSON Schema for `data.json`.
- `scripts/`: generators for the per-record files, search index and metadata,
  and a required-field check.
- `tests/validate-schema.test.cjs`: schema, duplicate-ID and per-record-file tests.
- `openapi.yaml`: OpenAPI 3.1 description. Its `servers` URL still names the
  retired GitHub Pages site.
- `LICENSE`: CC0 1.0 (public domain).

## Checks

Run from this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```

When the data changes, write the derived files again:

```sh
node scripts/generate-individual.cjs
node scripts/generate-search-index.cjs
node scripts/generate-meta.cjs
```

## History

Moved from the archived repository `chirag127/sql-functions-api` on 2026-12-10.
The old GitHub Pages URL is retired. Use the raw GitHub URLs above.

## License

CC0-1.0. Source: public database docs.
