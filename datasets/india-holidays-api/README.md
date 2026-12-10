# India public holidays

Static JSON for India public holidays.

The dataset holds only 3 pilot fixture records: Republic Day (2026-01-26),
Independence Day (2026-08-15) and Gandhi Jayanti (2026-10-02). Each record has
`status: "pilot-fixture"`. It is not a complete holiday list. Do not use it as a
real calendar.

## Files

- `data.json`: the records (`id` is the date, `name`, `country`, `status`).
- `meta.json`: record count, license and update notes.
- `schema.json`: JSON Schema for `data.json`.
- `openapi.yaml`: contract for reading the raw files.
- `LICENSE`: MIT license from the source repository.
- `test.cjs`: checks fields, date ids, unique ids and the record count.

## Read the data

```sh
curl -s https://raw.githubusercontent.com/chirag127/data/main/datasets/india-holidays-api/data.json
```

## Test

```sh
node datasets/india-holidays-api/test.cjs
```

Healthy output: `india-holidays: 3 records, all checks passed`.

## Origin

Moved here on 2026-12-10 from the archived repository
`chirag127/india-holidays-api`, which was deleted after the merge. Its GitHub
Pages URL `chirag127.github.io/india-holidays-api` no longer works. The data is
public domain. The code is MIT, as in the original repository.
