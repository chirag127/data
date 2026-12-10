---
type: Reference
description: Commands that apply to the data repository, with healthy output.
tags: [data, commands]
generated: { by: claude-code, at: 2026-12-10 }
---

# Commands

The repository has no local build, test or lint command. Git, a JSON check
and the CI site deploy apply.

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
