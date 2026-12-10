# Regex Tokens

> Common regex patterns and tokens with descriptions

**Category:** dev-ref · **Data:** Reference compilation · **License:** CC0-1.0 · **Updates:** manual

## API Endpoints

All endpoints are served as static JSON from raw GitHub URLs under
`https://raw.githubusercontent.com/chirag127/data/main/datasets/regex-tokens/`.

| Endpoint | Format |
|----------|--------|
| `/data/tokens.json` | JSON |
| `/data/patterns.json` | JSON |

## Usage

```bash
curl https://raw.githubusercontent.com/chirag127/data/main/datasets/regex-tokens/data.json
```

```javascript
const res = await fetch('https://raw.githubusercontent.com/chirag127/data/main/datasets/regex-tokens/data.json');
const data = await res.json();
```

## Data

- Source: Reference compilation
- License: CC0-1.0
- Last updated: `2026-08-25T03:10:21.814Z`

See `data/` for raw JSON and `data/schema.json` for the schema.

## Documentation

The API reference is in [`openapi.yaml`](./openapi.yaml) and [`docs/index.html`](./docs/index.html).

## Contributing

Issues and PRs welcome. Ensure `data/schema.json` validates all data files.

## License

CC0-1.0

## History

Moved from the archived repository `chirag127/regex-tokens-api` on 2026-12-10.
The old GitHub Pages URL is retired. Use the raw GitHub URLs above.

Run the checks from this folder:

```sh
node tests/validate-schema.test.cjs
node scripts/validate.cjs
```
