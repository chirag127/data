# Programming Languages

> Major programming languages with paradigms, typing, versions, and extensions

**Category:** dev-ref · **Data:** Public data · **License:** CC0-1.0 · **Updates:** quarterly

## API Endpoints

Static JSON files are stored in this folder and served via raw GitHub URLs under `https://raw.githubusercontent.com/chirag127/data/main/datasets/programming-languages-api/`.

| Endpoint | Format |
| ---------- | -------- |
| `/api/v1/data.json` | JSON |
| `/api/v1/individual/{id}.json` | JSON |
| `/api/v1/search-index.json` | JSON |
| `/api/v1/meta.json` | JSON |
| `/data/languages.json` | JSON |
| `/data/index.json` | JSON |

## Usage

```bash
curl https://raw.githubusercontent.com/chirag127/data/main/datasets/programming-languages-api/data.json
```

```javascript
const res = await fetch('https://raw.githubusercontent.com/chirag127/data/main/datasets/programming-languages-api/data.json');
const data = await res.json();
```

## Data

- Source: Public data
- License: CC0-1.0
- Last updated: `2026-08-25T03:10:21.594Z`

See `data/` for raw JSON and `data/schema.json` for the schema.

## Documentation

Browse the repository folder at <https://github.com/chirag127/data/tree/main/datasets/programming-languages-api> or inspect `openapi.yaml` and `openapi.json`.

## Verification

Run the checks from this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```

## History

Moved from the archived repository `chirag127/programming-languages-api` on 2026-12-10.
The old GitHub Pages URL is retired; use raw GitHub URLs under `https://raw.githubusercontent.com/chirag127/data/main/datasets/programming-languages-api/`.

## Contributing

Issues and PRs welcome. Ensure `data/schema.json` validates all data files.

## License

CC0-1.0
