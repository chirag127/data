# RBI policy rates (schema only)

This folder holds the JSON Schema for a dataset of Reserve Bank of India
policy rates: repo rate, reverse repo rate, CRR, SLR and SDF.

## Status

- Only the schema is here. There are no data records yet.
- The source repository had two records (repo rate and reverse repo rate),
  and every value was null with status `awaiting-source-refresh`. That data
  was not copied.
- Planned source: rbi.org.in. Planned update cadence: monthly.

## Files

- `schema.json`: JSON Schema (draft 2020-12) for an array of rate records.

## Changes from the source

The source had two schema files that disagreed. This schema merges them:

- Required fields: `id`, `name`, `unit` and `status`.
- `id` pattern is lowercase (`^[a-z0-9-]+$`). The source pattern was
  uppercase only and rejected the source's own IDs, such as `repo-rate`.
- `value` is a number or null. The source typed it as an object.

## Attribution

Adapted from `chirag127/rbi-rates-api` (archived, then deleted), licensed
CC-BY-4.0. Copyright 2026 Chirag Singhal.
