# Brendan Flynn’s portfolio

[Portfolio](https://bk-del.github.io/) · [ARVP project](https://bk-del.github.io/#/projects/arvp)

The editable React, TypeScript and Vite application lives on `main`.

## Local development

Use the Node version in `.nvmrc`. Run `npm ci` once, then `npm run dev`.
Open [localhost:5173](http://localhost:5173/). On the original WSL checkout,
`bash scripts/local.sh` selects the local Node runtime.

Edit page copy in `src/sections/`, experience and links in
`src/data/portfolio.ts`, and ARVP case studies in `src/data/arvpStories.ts`.
The site serves optimized files from `public/`. Run `npm run assets` to
regenerate hero and robot images from `asset-sources/`. Run
`node scripts/optimize-arvp.mjs` to regenerate ARVP crops from the linked JPEGs.

## Checks and release

Run `npm run lint` and `npm run build`. Install Chromium once with
`npx playwright install chromium`, then run `npm run test:e2e`.
Use `npm run preview` to inspect the production build on port 4173.

Pull requests and pushes to main run checks only. GitHub Pages currently
serves the root of the `gh-pages` branch. Keep it intact until migration.

For the first approved release through Actions, change Settings → Pages →
Source to GitHub Actions. Then select Actions → Portfolio → Run workflow
on `main`. This builds, tests and publishes only `dist/`. Subsequent
releases use the same manual trigger. Verify the homepage and ARVP link
after each release.

## Quality and security

Use `npm run format` to apply Prettier. Run `npm run check` with Chromium
installed to check formatting, ESLint, Stylelint, TypeScript, the production
build and browser tests. Stylelint skips selector specificity ordering in
compact.css because unrelated sections share element selectors.

Run `npm audit` to check the complete lockfile. CI blocks high and critical
findings, including development dependencies. Dependabot checks npm packages
and pinned GitHub Actions weekly. Keep secrets out of client-side code and
Vite environment variables exposed to the browser.
