---
type: Architecture
title: Data repository architecture
description: The data repository owns 24 open dataset folders, a project site, and an independent market-sentiment API submodule.
tags: [data, layout, datasets, submodules]
generated: { by: "omp/gemini-4-carbon", at: "2026-12-22T20:00:00Z" }
---

# Architecture

- `datasets/` holds 24 open dataset folders with schemas, records or pilot fixtures,
  and tests. The README describes each folder's coverage; many contain placeholder
  records, and RBI policy rates has only a schema.
- `package.json` defines `npm test` through `scripts/test-all.cjs`.
- `apis/fear-greed-index-api/` (added 2026-12-10): Git submodule of
  `chirag127/fear-greed-index-api`, a live static JSON API for market
  sentiment that collects hourly and serves from
  https://chirag127.github.io/fear-greed-index-api/. It stays its own repo
  because outside consumers use its Pages URL and its Actions schedule.
  `npm test` does not run it; its own test is `node scripts/verify.mjs`.
- Project site: `site/site.config.json` feeds the shared
  `chirag127/project-pages` reusable workflow, which builds and deploys to
  Cloudflare Pages project `data` at https://data-esg.pages.dev.
- `.gitignore` ignores the site build output (`site/dist/`) and `.wrangler/`.
- Remote: `https://github.com/chirag127/data`. It is public.
- `datasets/india-parliament-api/`: Indian Parliamentary Constituencies scaffold (one placeholder record), moved from the archived `chirag127/india-parliament-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/tds-rates/`: merged 2026-12-10 from `chirag127/tds-rates-api`
  (archived scaffold, one placeholder record, CC-BY-4.0). Test:
  `node datasets/tds-rates/tests/validate-schema.test.cjs`.
- `datasets/indian-foods-api/`: Indian Foods scaffold (one placeholder record), moved from the archived `chirag127/indian-foods-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/usb-standards/`: USB standards scaffold (one placeholder record), moved from the archived `chirag127/usb-standards-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/rbi-policy-rates/`: RBI policy rates JSON Schema only (no records), merged on 2026-12-10 from the archived `chirag127/rbi-rates-api` (CC-BY-4.0), whose rate values were all null. The source repo was deleted after the merge, so its GitHub Pages URL no longer works. The merged schema fixes two source bugs: the `id` pattern was uppercase only and `value` was typed as an object.
- `datasets/jee-syllabus/`: JEE Main and Advanced syllabus scaffold (one placeholder record), moved from the archived `chirag127/jee-syllabus-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/india-railway-stations-api/`: Indian Railway Stations scaffold (one placeholder record), moved from the archived `chirag127/india-railway-stations-api` on 2026-12-10. Its GitHub Pages URL is retired. Test: `node datasets/india-railway-stations-api/tests/validate-schema.test.cjs`.
- `datasets/ipo-performance/`: Indian IPO listing performance scaffold (one placeholder record), merged from the archived `chirag127/ipo-performance-api` on 2026-12-10, which was then deleted. Its GitHub Pages URL is retired. Data CC-BY-4.0, code MIT.
- `datasets/indian-spices/`: Indian Spices scaffold (one placeholder record, CC-BY-4.0), moved from the archived `chirag127/indian-spices-api` on 2026-12-10. Its GitHub Pages URL is retired. Test: `node datasets/indian-spices/tests/validate-schema.test.cjs`.
- `datasets/mobile-chipsets/`: Mobile chipsets scaffold (one placeholder record), moved from the archived `chirag127/mobile-chipsets-api` on 2026-12-10. Its GitHub Pages URL is retired; OpenAPI and schema URLs point at raw files in this repo. Test: `node datasets/mobile-chipsets/tests/validate-schema.test.cjs`.
- `datasets/indian-crops-api/`: Indian Crops scaffold (one placeholder record, CC-BY-4.0), moved from the archived `chirag127/indian-crops-api` on 2026-12-10. Its GitHub Pages URL is retired. Test: `node datasets/indian-crops-api/tests/validate-schema.test.cjs`.
- `datasets/india-pincode-api/`: India PIN Code Directory fixture (2 pilot records), moved from the archived `chirag127/india-pincode-api` on 2026-12-10. Its GitHub Pages URL is retired; links point at raw GitHub URLs in this repo.
- `datasets/regex-tokens/`: Regex Tokens scaffold (one placeholder record, CC0-1.0), moved from the archived `chirag127/regex-tokens-api` on 2026-12-10. Its GitHub Pages URL is retired. Test: `node datasets/regex-tokens/tests/validate-schema.test.cjs`.
- `datasets/linux-commands-api/`: Linux Commands scaffold (one placeholder record), moved from the archived `chirag127/linux-commands-api` on 2026-12-10. Its GitHub Pages URL is retired. Test: `node datasets/linux-commands-api/tests/validate-schema.test.cjs`.
- `datasets/sql-functions-api/`: SQL Functions scaffold (one placeholder record, CC0-1.0), moved from the archived `chirag127/sql-functions-api` on 2026-12-10, which was then deleted. Its GitHub Pages URL no longer works. Test: `node datasets/sql-functions-api/tests/validate-schema.test.cjs`. Known gap: its schema `id` pattern is uppercase only, but the record id is lowercase; the tests check required fields only.
- `datasets/mime-types-api/`: sample MIME type mapping (6 records), moved from the archived `chirag127/mime-types-api` on 2026-12-10. Its GitHub Pages URL is retired; use the raw GitHub URL. Test: `node --test datasets/mime-types-api/tests/`.
- `datasets/wifi-standards/`: 802.11 Wi-Fi standards scaffold (one placeholder record, CC0-1.0), merged from the archived `chirag127/wifi-standards-api` on 2026-12-10, which was then deleted; its GitHub Pages URL is retired and its OpenAPI server URL and schema `$id` point at raw.githubusercontent.com. Test: `node datasets/wifi-standards/tests/validate-schema.test.cjs`.
- `datasets/languages/`: merged 2026-12-10 from `chirag127/languages-api`
  (archived scaffold, one placeholder record, CC0-1.0). Its GitHub Pages URL is
  retired. Test: `node datasets/languages/tests/validate-schema.test.cjs`.
- `datasets/upsc-syllabus-api/`: UPSC Civil Services Syllabus scaffold (one placeholder record, CC-BY-4.0), moved from the archived `chirag127/upsc-syllabus-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/india-holidays-api/`: India public holidays pilot fixture (3 records), moved from the archived `chirag127/india-holidays-api` on 2026-12-10. Its GitHub Pages URL is retired. A copy is also in `chirag127/apis` under `datasets/india-holidays-api`.
- `npm test` runs `scripts/test-all.cjs`: it checks the site config and runs every `datasets/<name>/test.cjs` and `datasets/<name>/tests/*.test.cjs`.
- `datasets/programming-languages-api/`: Programming Languages scaffold (one placeholder record, CC0-1.0), moved from the archived `chirag127/programming-languages-api` on 2026-12-10. The source repo was deleted after the merge, so its GitHub Pages URL no longer works. The merged schema fixes the uppercase-only `id` pattern.
- `datasets/math-formulas-api/`: Mathematics Formulas scaffold (one placeholder record), moved from the archived `chirag127/math-formulas-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/indian-banks-api/`: Indian scheduled commercial banks scaffold (one placeholder record), moved from the archived `chirag127/indian-banks-api` on 2026-12-10. Its GitHub Pages URL is retired.
- `datasets/json-schema-ref-api/`: JSON Schema draft 2020-12 keywords scaffold (one placeholder record), moved from the archived `chirag127/json-schema-ref-api` on 2026-12-10. Its GitHub Pages URL is retired.
