# Brendan Flynn — personal portfolio

A single-page engineering portfolio for Brendan Flynn, an Engineering Physics graduate from the University of Alberta with a Minor in Computer Science. An alpine introduction leads into underwater robotics, an aerial capstone, professional perception software, applied ML projects, and personal photography.

**This project is local only. Nothing has been deployed, pushed, or committed. There is no Git remote, deployment workflow, publishing script, or public site URL.**

## Portfolio reading layout

The homepage keeps the alpine introduction and presents two selected robotics
projects, professional experience, and a smaller research entry. The ARVP
project opens at `/#/projects/arvp`, with visible battery, layout, and recovery
case studies and expandable technical detail. Case links support direct reload
and browser history. Correct-AI appears in professional experience.

Regenerate ARVP display crops with `node scripts/optimize-arvp.mjs` using the
project's local Node runtime. Supplied JPEGs are preserved; displayed crops
link to the originals. Targeted layout/navigation checks are in
`tests/reader-layout.spec.ts`.

## Local preview

Use Linux Node.js 22.12 or newer (the tested version is in `.nvmrc`). Dependencies are pinned in `package-lock.json`.

```bash
cd /home/user/projects/brendan-portfolio
npm install
npm run dev
```

Open **http://localhost:5173/** in your Windows browser. The server uses the WSL-compatible `0.0.0.0` bind and a fixed port; an occupied port produces an error instead of silently changing the URL. Stop with Ctrl+C.

### This WSL workspace

The original shell resolved `npm` to a Windows installation and had no Linux `node` on PATH. A checksum-verified official Node.js 22.23.2 runtime is installed in the ignored `.tools/node/` directory. No global shell configuration was changed. In a new WSL terminal, use:

```bash
cd /home/user/projects/brendan-portfolio
export PATH="$PWD/.tools/node/bin:$PATH"
npm run dev
```

Or use the local helper, which selects that runtime automatically:

```bash
bash scripts/local.sh
```

The dev and preview servers bind to `0.0.0.0` for Windows access through WSL2. Use `npm run dev -- --host 127.0.0.1` if you prefer loopback-only on a setup that supports it. No tunnel, external host, firewall changes, or public preview service is used.

Windows access to `http://localhost:5173/` was verified with a successful HTTP 200 response during local review.

## Commands

```bash
npm run dev         # localhost:5173
npm run typecheck   # strict TypeScript checks
npm run lint        # ESLint, including React Hooks rules
npm run build       # typecheck + optimized static output in dist/
npm run preview     # production preview at http://localhost:4173/
npm run assets      # regenerate optimized image derivatives
npm run test:e2e    # local Chromium integration/accessibility tests
```

The helper accepts the script name too: `bash scripts/local.sh build` or `bash scripts/local.sh preview`. Install browser binaries on a fresh machine with `npx playwright install chromium`. This workspace already has Chromium in ignored `.cache/ms-playwright/`; the test configuration finds it automatically. Playwright starts the dev server when needed and reuses one already running locally.

## Stack and design

- React, TypeScript, and Vite; no client router or server-side runtime required.
- Custom Canvas 2D particle simulation, SVG route/linework, CSS transitions, and Intersection/Resize Observers. No Three.js or heavyweight animation dependency.
- Self-hosted open-source Manrope Variable and IBM Plex Mono fonts from Fontsource. No font CDN, analytics, external embeds, or runtime third-party requests.
- A clean derivative of the latest Concept 03 supplies the mountain environment. All interface text is semantic HTML; the route is SVG. Native scrolling advances a small camera scale and route progression.
- Kenai (blue), Koda (red/dark), and Arctos (open-frame water launch) each receive a large photographic study. Team work and individual contributions are described separately.
- The drone pipeline supports pointer and keyboard selection. Each stage identifies physical testing, simulated controls, or intended mission behavior. The page does not claim end-to-end autonomy.
- The light photography chapter creates a deliberate change of pace after the engineering work.

## Update content and external links

Edit **`src/data/portfolio.ts`** for biography, education, focus areas, robot records, ARVP roles, employment, mission stages, software projects, stack, and personal interests.

The `links` object in that same file is the central configuration for GitHub, LinkedIn, UAlberta, ARVP, project repositories, **email**, and **resume**.

`email` and `resume` are deliberately empty. No invented email address or temporary résumé URL is shown. Set `email` to your real email address. For a résumé, add your PDF under `public/` and set `resume: 'brendan-flynn-resume.pdf'`, or use an approved external HTTPS URL. Optional links appear automatically once configured. Update the LinkedIn URL there if necessary.

The multimodal pipeline links to the supplied GitHub profile because a project-specific repository URL was not provided. Replace that project's `href` when one is available. Review the current employer description when your role changes. Titles, descriptions, and basic social metadata live in `index.html`; add the real canonical and social image URLs only after a future hosting decision.

## Project structure

```text
src/
  components/       # header and reusable small UI elements
  data/portfolio.ts # all editable portfolio content and links
  effects/          # time-based, pointer-reactive particle canvas
  hooks/            # motion preference and progressive reveals
  sections/         # hero, about, robotics, drone, work, projects, beyond, contact
  styles/           # visual system and responsive styles
public/
  favicon.svg
  assets/
    hero/           # original personal photographs; unchanged
    robots/         # original robot/drone photographs; unchanged
    concepts/       # original design references; unchanged
    derived/        # clean environment and optimized WebP assets
scripts/
  local.sh          # convenient use of this workspace's local Node runtime
  optimize-assets.mjs
tests/              # navigation, mission, images, motion, overflow, WCAG checks
```

See `ASSET_MANIFEST.md` for the original asset identities and `ASSET_NOTES.md` for derivative provenance, the image-edit prompt, and image dimensions.

## Replace or add photography

1. Keep original references intact. Add new source photography with a descriptive filename under the appropriate `public/assets/` folder.
2. Add a WebP conversion to `scripts/optimize-assets.mjs` and run `npm run assets`. Change filename references in `src/data/portfolio.ts` or the relevant section.
3. Set correct intrinsic `width`/`height` and descriptive alt text. Preserve aspect ratio; use an intentional `object-position` for crops.
4. The existing optimization script removes the black screenshot borders from the ski images. Kenai and Koda use a conservative flood-fill mask of near-white background pixels connected to the image edge, preserving original hardware pixels. Arctos and the annotated drone image are only encoded to WebP.
5. The hero has separate desktop/mobile images. If replacing the composition, update both the mobile crop and the SVG route coordinates in `Hero.tsx`.

## Accessibility and performance

Semantic sections, a skip link, visible keyboard focus, native focus-area disclosures, a keyboard-controlled mission tablist, and a mobile menu with Escape/focus handling. All information is available without interacting with the decorative scene.

Reduced motion follows the OS preference. The footer also lets a visitor pause ambient animation; that choice is saved locally, and the system's reduced-motion preference takes priority. Canvas loops pause when offscreen or the tab is hidden, cap pixel density at 1.5, and reduce particle counts for touch devices. Scroll-driven transforms are scheduled once per animation frame. Images below the hero lazy-load with intrinsic dimensions, and the hero is preloaded in the appropriate size.

The hero's dedicated `AlpineSnow` renderer and `alpineWind` simulation provide far, mid-depth, and foreground powder with separate wind response, softness, and parallax. Pointer velocity injects short directional wakes; turns add temporary curl, and particle drag eases the flow back into ambient gusts. A bounded pool of spindrift follows the foreground ridge in both image crops. Hero scroll gradually increases wind and reveals reserve particles. Route proximity gently calms and redirects snow along the local path tangent while lifting node brightness. Feathered quiet areas suppress snow over the actual text, navigation, CTA, and route-label bounds. The underwater effect remains separate.

Hero weather uses at most 245 airborne particles plus 24 terrain particles on desktop; narrow screens or coarse pointers use at most 72 plus 8, a 1.25 pixel-density cap, simpler turbulence, and a 30 fps redraw target. Desktop rendering also falls back to 30 fps after sustained slow frames. Reduced motion leaves only a static atmospheric layer. `tests/alpine-snow.spec.ts` checks directional response and recovery, scroll intensity, bounded mobile pools, route proximity, render callback timing, and offscreen/reduced-motion pausing. For a loopback-only preview alongside an existing server, use `bash scripts/local.sh dev --host 127.0.0.1 --port 5174` and open `http://127.0.0.1:5174/`.

The test suite checks five sizes (1920×1080, 1366×768, 820×1180, 390×844, 320×740), local image loading, mission keyboard controls, mobile navigation, saved motion preference, and automated WCAG A/AA rules with axe. Automated accessibility checks complement the manual visual review; they are not a complete accessibility certification.

## GitHub Pages — a later manual decision

**Do not deploy as part of local review.** There is no remote or deployment automation configured. The single-page architecture uses section anchors and a relative Vite base (`./`) with base-aware asset helpers, so static hosting in a repository subdirectory is straightforward.

If you later explicitly decide to publish: review the working tree and all `public/` assets, configure the desired repository/domain, decide which original reference assets should be included, build locally, and publish only the reviewed static output from `dist/` using your chosen manual process. The current build copies `public/` including the original references; do that asset review before publication. See the [official Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages) when that decision is made. This README does not perform any external action.
