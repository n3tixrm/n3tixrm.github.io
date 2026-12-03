# mcdowell.dev

The personal site of Ryan McDowell: Microsoft 365 specialist, Modern Workplace Solutions Architect and founder of [Netix Digital](https://netix.digital).

It runs entirely on [Cloudflare Workers](https://developers.cloudflare.com/workers/). The pages are static files served with [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), and a small Worker sits in front of them.

## What the Worker does

| Route | Behaviour |
| --- | --- |
| every response | Adds a strict Content-Security-Policy, HSTS, `nosniff`, frame denial, a referrer policy and a permissions policy, plus per-type `Cache-Control` |
| HTML pages | Renders the content module into `[data-render]` sections and stamps request-time details into `[data-edge]` elements with `HTMLRewriter`: the Cloudflare location that served the page, the current year, and the missing path on the 404 page |
| `/linkedin`, `/in`, `/github`, `/gh`, `/netix` | Short links (302) |
| `/vcard`, `/ryan-mcdowell.vcf` | Generated vCard 4.0 contact card |
| `www.mcdowell.dev/*` | 301 to the apex domain |
| anything not found | `public/404.html` with a 404 status |
| non-GET/HEAD | 405 |

Links and contact-card details live in [`src/site.ts`](src/site.ts).

## Editing the words

Everything the page says is in **[`public/content.js`](public/content.js)**: name and title, the statement, the services, the tool stack (five discipline groups), the technology partners, the career path (grouped by employer, no dates), the personal projects, the links, the connect sequence, the command palette and the five console sessions in the hero. Edit that one file to change content; nothing in the styles or scripts needs to change.

The same module is used twice:

- The Worker imports it ([`src/render.ts`](src/render.ts)) and renders the services, stack, technology partners, career path, statement, links and a completed first console session into the HTML on every request, so the page is complete and readable before any script runs (and for readers without JavaScript).
- The browser imports it for the live console (`public/console.js`), the connect sequence and the command palette.

A console session is a discipline colour, a prompt and a list of steps; each step is a command (an array of plain strings and `[tokenClass, text]` pairs for syntax highlighting) and an output (`lines`, `kv`, `table`, `bars`, `donut`, `timeseries`, `json` or `progress`). The output kinds are documented at the top of the sessions in `content.js`. Keep sample numbers obviously small; the only real figure on the site is the 35,000+ managed ChromeOS devices.

## Brand

The site is the "Systems" identity. The brand pack in **[`brand/`](brand/)** is the source of truth: read [`brand/BRAND.md`](brand/BRAND.md) for the rules and [`brand/CLAUDE.md`](brand/CLAUDE.md) for the site brief; tokens are in [`brand/tokens/`](brand/tokens/), artwork in `brand/logos/`, `brand/icons/` and `brand/social/`, and the reusable "Built by RM" badges for other projects in `brand/badges/` (not used on this site).

- **Colour:** aubergine `#1A0D24` canvas, plum `#513A64` rules, coral `#FF6B4A` for action and identity (highlighted words, the primary button, the active marker). Surfaces `#24172E` / `#30213B`, text `#F8F4F7`, muted `#BFB4C8`. The tokens are declared once at the top of `public/styles.css`, copied from `brand/tokens/brand.css`.
- **Disciplines:** five colours, mapped by meaning and never used as filled cards: endpoint blue (`pwsh`, Endpoint & devices), M365 lavender (`kql`, Microsoft 365 core), identity green (`graph`, Identity & security), observability amber (`metrics`, Observability), automation pink (`gam`, Automation). They appear as edge rules, tab markers and underlines, mono labels and console syntax. Semantic success / warning / error colours are separate from brand coral; the 404 uses error, not coral.
- **Type:** Space Grotesk for display, Inter for body and UI, JetBrains Mono for the console and technical labels. Self-hosted latin variable subsets (taken from the `@fontsource-variable/*` 5.3.0 packages) live in `public/fonts/` with metric-matched local fallbacks (`size-adjust` / `ascent-override`) so text does not shift when the web fonts arrive; licences in [`public/fonts/OFL.txt`](public/fonts/OFL.txt).
- **Geometry:** 6px radius, 1px borders, a 1200px measure, `clamp(20px, 4vw, 64px)` gutters. The monogram's diagonals recur as the coral cut on the hero divider, the angled top of the Stack band, the diamond markers, and the plum field behind the Contact section (the same composition as `brand/social/og.png`).
- **Assets in use:** `public/brand/` holds only what the pages reference (`favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `og.png`, `symbol-dark.svg`); `public/favicon.ico` sits at the root for browsers that ask for it there. The header mark is the symbol's SVG paths inlined. To change artwork, update `brand/` and copy the file across.

## The front end

- **Hero:** a multi-session console on a plum-bordered surface. Five shells (`pwsh`, `kql`, `gam`, `graph`, `metrics`) take turns: a command types itself, the result animates in (Format-List, tables, bars, a donut, timecharts, a JSON tree, a counter), then the next session gets the floor. Tabs are a proper `tablist` (click or arrow keys), squared with a discipline-coloured underline, and the results introduce Ryan.
- **About:** editorial two-column (index column, statement column), pinned with a word-by-word scrub reveal; highlighted words in coral.
- **Services:** six ruled cards, one per specialism, each with a short top rule in its colour.
- **Stack:** an architectural ruled list, one row per discipline with a coloured edge rule, the tools as a slash-separated list and the two real figures on the right. Beneath it, the technology partners as a ruled two-column index.
- **Large portrait screens:** on a rotated monitor or wall display (portrait, at least 900px wide and 1200px tall) type and spacing follow the viewport height, the hero fills the first screen with the tagline set large under the console, and sections stack in one column.
- **Career path:** a thin timeline rule with diamond markers; the current employer's marker is coral.
- **Contact:** "Open to consulting." with a coral primary action and understated secondary links, against a plum field carrying the monogram.
- Also: a connect sequence of about a second that plays once per device (never on Save-Data or 2G/3G connections, skippable with any key), a scroll progress rail, a ⌘K / Ctrl K / `/` command palette (which can also run a console session), a small dot-and-ring cursor on fine pointers, a bottom-sheet menu on phones, and a Conditional Access-styled 404.

It is plain HTML, CSS and JavaScript with two vendored libraries (GSAP and Lenis); there is no build step. Lenis is fetched only on fine-pointer devices with motion on, and the 404 page loads no script at all.

Also built in: a Pause / Play / Replay control on the console (each session takes one turn, then it rests), a print stylesheet (light, no chrome, links spelled out), forced-colours support for Windows high contrast, and graceful fallbacks if the animation library or the content module fails to load (the page drops to its static form).

- `prefers-reduced-motion` (or the footer's **Motion** toggle, stored in `localStorage`) turns off the connect sequence, smooth scrolling, scroll choreography, the cursor and all looping animation. The console shows every session completed; tabs still switch between them. The toggle applies live, without a reload: the scroll scenes are built inside one `gsap.context()` that is reverted and rebuilt.
- Everything reads without JavaScript; JS only adds motion and the palette.
- The console pauses when it is off screen or the tab is hidden, and the connect overlay has a timeout so it can never trap the page.

## Project layout

```
brand/             the Systems brand pack: rules, tokens, logos, icons, social images, badges
public/            static site, deployed as-is
  index.html       the page (sections marked data-render are filled by the Worker)
  404.html         "Access blocked": a Conditional Access-style not-found page
  content.js       ALL the words: person, statement, services, stack, partners, career, links, boot lines, palette, console sessions
  console.js       the multi-session console engine (typing, renderers, charts, tabs)
  styles.css       design tokens, layout, section styles, reduced-motion rules
  boot.js          runs before first paint: motion preference and connect-overlay flag
  app.js           choreography: connect sequence, hero intro, GSAP/ScrollTrigger scenes, palette, cursor
  brand/           the brand assets the pages reference (favicon, touch icon, manifest icons, og.png, symbol)
  favicon.ico      the legacy favicon at the root
  vendor/          GSAP 3.15 (core, ScrollTrigger, SplitText) and Lenis 1.3, see vendor/LICENSES.md
  fonts/           self-hosted Space Grotesk, Inter, JetBrains Mono (OFL)
src/               the Worker (index.ts routes, render.ts content rendering, site.ts links and vCard)
test/              Worker tests, run inside workerd via @cloudflare/vitest-pool-workers
wrangler.jsonc     Worker config, assets binding, custom domains, preview environment
```

Everything loads from its own origin, so the CSP stays at `'self'` with no inline scripts or styles (the tests check this). Fonts and the versioned vendor files are served with a one-year immutable cache.

## Develop

```sh
npm install
npm run dev        # http://localhost:8787
npm run check      # type-check (includes public/content.js)
npm test           # Worker tests in the Workers runtime
```

The social image and icons come straight from the brand pack, so there is no image-rendering script any more. `playwright-core` is kept as a dev dependency for ad-hoc visual checks against `npm run dev`.

## Deploy

Pushes to `main` run CI (type-check, tests, a dry-run bundle). The workflow then deploys with `wrangler deploy` if these repository secrets are set:

- `CLOUDFLARE_API_TOKEN`: an API token with the **Edit Cloudflare Workers** template permissions, scoped to the `mcdowell.dev` zone
- `CLOUDFLARE_ACCOUNT_ID`

Without them, the deploy job is skipped and leaves a notice. To deploy by hand, run `npx wrangler login && npm run deploy`. `npm run deploy:preview` publishes a routeless copy on `*.workers.dev` for checking before DNS moves.

### Moving mcdowell.dev from GitHub Pages

`wrangler.jsonc` attaches `mcdowell.dev` and `www.mcdowell.dev` as Worker [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Cloudflare creates the DNS records and certificates on deploy. That requires:

1. The `mcdowell.dev` zone is active on the same Cloudflare account.
2. The existing GitHub Pages `A`/`CNAME` records for `mcdowell.dev` and `www` are deleted, because custom domains can't take over a hostname that already has a record.
3. GitHub Pages is turned off for this repository (**Settings → Pages**), so it stops serving the old site.

Production answers only on the custom domains (`workers_dev` is off); the `preview` environment is the one on `*.workers.dev`.

## Licence

Code is MIT (see [LICENSE](LICENSE)). Fonts are under the SIL Open Font License; see [`public/fonts/OFL.txt`](public/fonts/OFL.txt). Vendored libraries keep their own licences; see [`public/vendor/LICENSES.md`](public/vendor/LICENSES.md). The brand artwork in `brand/` is Ryan McDowell's.
