# Mobile Chipsets

Snapdragon, MediaTek and Exynos chipsets with specs and benchmark scores.

Status: scaffold. The dataset holds one placeholder record. No real chipset
data has been added yet.

This folder came from the archived repository `chirag127/mobile-chipsets-api`,
which was merged into `chirag127/data` on 2026-12-10. The old GitHub Pages URL
(`https://chirag127.github.io/mobile-chipsets-api/`) no longer works.

- Base URL (raw files): https://raw.githubusercontent.com/chirag127/data/main/datasets/mobile-chipsets
- Contract: [openapi.yaml](./openapi.yaml)

## Files

| Path | Purpose |
| --- | --- |
| `api/v1/data.json` | All records |
| `api/v1/individual/{id}.json` | One record |
| `api/v1/search-index.json` | Search index |
| `api/v1/meta.json` | Dataset metadata |
| `data/` | Source records and schema |
| `schemas/data.json` | Schema used by the tests |
| `scripts/` | Generators and the validator |
| `scraper/` | Scraper stub |
| `tests/` | Schema test |

## Test

Run from the repository root:

```sh
node datasets/mobile-chipsets/tests/validate-schema.test.cjs
node datasets/mobile-chipsets/scripts/validate.cjs
```

Healthy output ends with `3 passed, 0 failed` and `Validation passed`.

## License

Data: CC-BY-4.0. Code: MIT. Copyright (c) 2026 Chirag Singhal.
