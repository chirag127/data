# data

## What it is

This repository is the umbrella for small static JSON datasets. Each dataset sits in its own folder under `datasets/`.

## Install

Clone the repository:

```sh
git clone https://github.com/chirag127/data.git
```

There are no dependencies to install.

## Run

Nothing to run. The datasets are static JSON files.

## Test

Run every dataset test at once:

```sh
npm test
```

Each dataset has its own tests. For example:

```sh
node datasets/india-parliament-api/tests/validate-schema.test.cjs
```

## Configuration

There is no configuration.

## Project layout

- `README.md`: this file.
- `datasets/`: one folder per dataset.
- `okf/`: OKF v0.3 knowledge bundle. Start at `okf/index.md`.

## Datasets

Each dataset lives in its own folder under `datasets/` with its data, schema, OpenAPI file and tests.

- [`datasets/india-parliament-api/`](datasets/india-parliament-api/): Indian Parliamentary Constituencies (Lok Sabha and Rajya Sabha), scaffold with one placeholder record. Moved from `chirag127/india-parliament-api`.
- [`datasets/tds-rates`](datasets/tds-rates/): Indian TDS rates by section and payee type (scaffold, one placeholder record). Merged from `chirag127/tds-rates-api`.
- [`datasets/indian-foods-api/`](datasets/indian-foods-api/): Indian Foods (dishes with ingredients, calories and dietary info), scaffold with one placeholder record. Moved from `chirag127/indian-foods-api`.
- [`datasets/usb-standards/`](datasets/usb-standards/): USB 2.0/3.x/4 standards with speeds, connectors and power delivery, scaffold with one placeholder record. Moved from `chirag127/usb-standards-api`.
- [`datasets/rbi-policy-rates/`](datasets/rbi-policy-rates/): RBI policy rates (repo rate, reverse repo rate, CRR, SLR, SDF), JSON Schema only, no records yet. Adapted from `chirag127/rbi-rates-api` (CC-BY-4.0), which was archived and then deleted; its GitHub Pages URL no longer works.
- [`datasets/jee-syllabus/`](datasets/jee-syllabus/): JEE Main and Advanced syllabus, scaffold with one placeholder record. Moved from `chirag127/jee-syllabus-api`.
- [`datasets/india-railway-stations-api/`](datasets/india-railway-stations-api/): Indian Railway Stations, scaffold with one placeholder record. Moved from `chirag127/india-railway-stations-api`.
- [`datasets/ipo-performance/`](datasets/ipo-performance/README.md): Indian IPO listing performance and subscription data, scaffold with one placeholder record. Merged from the former `chirag127/ipo-performance-api` repository.
- [`datasets/indian-spices/`](datasets/indian-spices/): Indian Spices (botanical name, flavor profile, medicinal properties), scaffold with one placeholder record. Moved from `chirag127/indian-spices-api`.
- [`datasets/mobile-chipsets/`](datasets/mobile-chipsets/): Snapdragon, MediaTek and Exynos chipsets with specs and benchmark scores, scaffold with one placeholder record. Moved from `chirag127/mobile-chipsets-api`.
- [`datasets/indian-crops-api/`](datasets/indian-crops-api/): Indian Crops (season, soil type and yield), scaffold with one placeholder record. Moved from `chirag127/indian-crops-api`.
- [`datasets/india-pincode-api/`](datasets/india-pincode-api/): India PIN Code Directory, 2 pilot fixture records (New Delhi GPO and Mumbai GPO). Moved from `chirag127/india-pincode-api`.
- [`datasets/regex-tokens/`](datasets/regex-tokens/): Regex Tokens (common regex patterns and tokens), scaffold with one placeholder record, CC0-1.0. Moved from `chirag127/regex-tokens-api`.
- [`datasets/linux-commands-api/`](datasets/linux-commands-api/): Common Linux commands with descriptions and examples (scaffold, one placeholder record). Moved from `chirag127/linux-commands-api`.
- [`datasets/sql-functions-api/`](datasets/sql-functions-api/): SQL aggregate, string, date and math functions across major databases, scaffold with one placeholder record. Moved from `chirag127/sql-functions-api`.
- [`datasets/mime-types-api/`](datasets/mime-types-api/): sample MIME type to extension mapping (6 records: JSON, HTML, CSS, PDF, PNG, JPEG). Moved from `chirag127/mime-types-api`.
- [`datasets/wifi-standards/`](datasets/wifi-standards/README.md): 802.11 Wi-Fi standards from legacy to Wi-Fi 7, scaffold with one placeholder record. Merged from `chirag127/wifi-standards-api`.
- [`datasets/languages/`](datasets/languages/): World Languages (ISO 639) with name, native name and speakers count (scaffold, one placeholder record, CC0-1.0). Merged from `chirag127/languages-api`.
- [`datasets/upsc-syllabus-api/`](datasets/upsc-syllabus-api/): UPSC Civil Services Syllabus (prelims, mains and optional subjects), scaffold with one placeholder record. Moved from `chirag127/upsc-syllabus-api`.
- [`datasets/india-holidays-api/`](datasets/india-holidays-api/): India public holidays, pilot fixture with 3 records (not a complete list). Moved from `chirag127/india-holidays-api`.
- [`datasets/programming-languages-api/`](datasets/programming-languages-api/): Major programming languages with paradigms and typing, scaffold with one placeholder record. Moved from `chirag127/programming-languages-api`.
- [`datasets/math-formulas-api/`](datasets/math-formulas-api/): Mathematics Formulas (algebra, calculus, trigonometry, geometry and statistics), scaffold with one placeholder record. Moved from `chirag127/math-formulas-api`.
- [`datasets/indian-banks-api/`](datasets/indian-banks-api/): Indian scheduled commercial banks (IFSC prefix, headquarters, type), scaffold with one placeholder record. Moved from `chirag127/indian-banks-api`.
- [`datasets/json-schema-ref-api/`](datasets/json-schema-ref-api/): JSON Schema draft 2020-12 keywords, scaffold with one placeholder record. Moved from `chirag127/json-schema-ref-api`.
