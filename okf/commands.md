---
type: Reference
title: Data repository commands
description: Commands that apply to the data repository, with healthy output.
tags: [data, commands]
generated: { by: "omp/gemini-4-carbon", at: "2026-12-22T20:00:00Z" }
---

# Commands

`npm test` runs the dataset checks defined in `package.json`. The API submodule
has its own checks; the parent dataset runner does not execute them.

## Check status

```sh
git status --short
```

Healthy output: empty (clean tree).

## Validate the site config

```sh
node -e "JSON.parse(require('fs').readFileSync('site/site.config.json','utf8'));console.log('ok')"
```

Healthy output: `ok`.

## Deploy the site

The GitHub Actions workflow `.github/workflows/site.yml` ("Deploy project
site") runs on pushes to `main` that change `site/site.config.json` or the
workflow file, and on manual dispatch. It calls
`chirag127/project-pages/.github/workflows/deploy-site.yml@main` and needs
the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets.

## Test all datasets

```sh
npm test
```

Healthy output ends with `<n> datasets, 0 failed`.
