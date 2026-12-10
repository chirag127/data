# UPSC Civil Services Syllabus

> UPSC CSE prelims and mains syllabus with optional subjects

**Category:** education · **Data:** UPSC public notification · **License:** CC-BY-4.0 · **Updates:** yearly

Status: scaffold. The data holds one placeholder record (`status: scaffold`).

- **Base URL:** https://raw.githubusercontent.com/chirag127/data/main/datasets/upsc-syllabus-api/
- **Contract:** [openapi.yaml](./openapi.yaml)
- **Repository:** https://github.com/chirag127/data/tree/main/datasets/upsc-syllabus-api

## API Endpoints

All endpoints are static JSON files served from raw GitHub URLs.

| Endpoint | Format |
|----------|--------|
| `/data.json` | JSON |
| `/data/upsc.json` | JSON |
| `/api/v1/data.json` | JSON |
| `/api/v1/individual/{id}.json` | JSON |
| `/api/v1/search-index.json` | JSON |
| `/api/v1/meta.json` | JSON |

## Usage

```bash
curl https://raw.githubusercontent.com/chirag127/data/main/datasets/upsc-syllabus-api/data.json
```

```javascript
const res = await fetch('https://raw.githubusercontent.com/chirag127/data/main/datasets/upsc-syllabus-api/data.json');
const data = await res.json();
```

## Data

- Source: UPSC public notification
- License: CC-BY-4.0 (see `LICENSE` and `NOTICE.md`)
- Last updated: `2026-08-25T03:10:21.936Z`

See `data/` for raw JSON and `data/schema.json` for the schema.

## Checks

Run from this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```

## History

Moved from the archived repository `chirag127/upsc-syllabus-api` on 2026-12-10.
The old GitHub Pages URL (`https://chirag127.github.io/upsc-syllabus-api/`) is retired.
Use the raw GitHub URLs under `https://raw.githubusercontent.com/chirag127/data/main/datasets/upsc-syllabus-api/`.

## License

CC-BY-4.0
