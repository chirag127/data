# AGENTS.md

## What this repo is

`data` is the umbrella repository for small static JSON datasets.
Each dataset lives in its own folder under `datasets/`.
It also has a small project site on Cloudflare Pages: <https://data-esg.pages.dev>

## Layout

- `README.md`: what the repo is and how to clone it.
- `datasets/<name>/`: one dataset each, with data, schema, OpenAPI file and tests.
- `site/site.config.json`: content for the project site, including privacy notes.
- `.github/workflows/site.yml`: deploys the site through the shared
  `chirag127/project-pages` reusable workflow.
- `apis/<name>/`: live, auto-updating APIs that keep their own repo, added as
  Git submodules (for example `apis/fear-greed-index-api`). Change them in
  their own repo, then bump the submodule pointer here.
- `okf/`: OKF v0.3 knowledge bundle. Start at `okf/index.md`.

## Commands

There is no build or lint step and no dependencies.

Run every dataset test (`scripts/test-all.cjs`):

```sh
npm test
```

Healthy output ends with `<n> datasets, 0 failed`.

Check the tree:

```sh
git status --short
```

Healthy output: empty (clean tree).

Check that the site config is valid JSON:

```sh
node -e "JSON.parse(require('fs').readFileSync('site/site.config.json','utf8'));console.log('ok')"
```

Healthy output:

```text
ok
```

Test a dataset (example):

```sh
node datasets/india-parliament-api/tests/validate-schema.test.cjs
```

Healthy output ends with `3 passed, 0 failed`.

Test the mime-types dataset (Node test runner):

```sh
node --test datasets/mime-types-api/tests/
```

Healthy output includes `pass 4` and `fail 0`.

Deploy the site: push a change to `site/site.config.json` or
`.github/workflows/site.yml` on `main`, or run the "Deploy project site"
workflow by hand. It needs the `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` repo secrets.

## Constraints

- The repo is public. Keep private details, local paths, work emails and
  secrets out of every commit.
- Default branch is `main`; keep its history linear. Short-lived PR-topic
  branches may prepare a PR before it is open. This permission does not authorize
  automatic commits, pushes, worktrees, PR publication, or deployments. Do not
  switch a shared checkout with unrelated work or another active owner.
- Commit with the GitHub noreply address.
- When data is added, update `site/site.config.json` (stats and the `legal`
  block) and the OKF notes in the same change.
- Keep knowledge in `okf/`. Do not create `CLAUDE.md` or `log.md`.

## Knowledge

Read `okf/index.md` first. It links the architecture and commands notes.
