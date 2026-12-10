# mime-types-api

A small sample dataset that maps MIME types to a display name and file
extensions. It holds 6 records: JSON, HTML, CSS, PDF, PNG and JPEG.

It came from the archived `chirag127/mime-types-api` repository, which served
the same file on GitHub Pages. That repository and its Pages URL are gone.

## Files

- `api/v1/data.json`: the records.
- `schemas/data.json`: JSON Schema for one record (`id`, `name`, `extensions`).
- `tests/validate.test.cjs`: checks fields, patterns and uniqueness.
- `LICENSE`: MIT.

## Record shape

```json
{ "id": "application/json", "name": "JSON", "extensions": [".json"] }
```

## Test

From the repository root:

```sh
node --test datasets/mime-types-api/tests/
```

## Raw URL

<https://raw.githubusercontent.com/chirag127/data/main/datasets/mime-types-api/api/v1/data.json>
