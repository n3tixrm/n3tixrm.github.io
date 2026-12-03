# Implementation brief: reskin mcdowell.dev

Read BRAND.md and tokens/brand.css and inspect reference/approved-concept-board.png. Use the actual supplied SVG artwork rather than approximating with text or icons. This is a visual refactor, not a rebuild.

## 1. Audit before editing
Inspect repository, framework, existing CSS variables, responsive layouts, routing, animation, terminal data, keyboard handlers, analytics and metadata. Identify components and map their styles to the new tokens. Do not assume a framework or overwrite existing CSS wholesale. Public page was reviewed 28 Nov 2026; source code and rendered behaviour have not been tested. If repository differs, preserve repository functionality. Record files changed.

## 2. Section-by-section mapping
- Boot sequence: preserve connecting sessions and press-any-key skip; use aubergine backdrop, coral progress/brand accents and mono text. Do not delay load or remove bypass.
- Header: compact RM symbol plus existing name or domain lockup; retain About, Stack, Career, Contact and command menu shortcut. Desktop header horizontal; small screens preserve menu access and keyboard behaviour. Active nav coral underline with text indication.
- Hero: keep name, professional roles and consulting availability. Use strong Space Grotesk heading, quieter supporting type, green status dot with label, plum divider. Retain existing interactive console as focal point. Keep tagline, no invented claims.
- Console: preserve all five sessions (pwsh, kql, gam, graph, metrics), cycling, tab switching, commands, output, connection details and existing data. Use near-dark plum surface, mono text, fine border, coral focus outline, semantic syntax colours. Tabs horizontally scroll if needed; scroll long code inside console, not page. Keep existing stable height and avoid layout shifts. Maintain legible status and metrics. Do not turn sample outputs into purported live personal data.
- About: editorial two-column desktop layout where existing structure permits, single column on mobile; retain wording and Netix links. Section number mono/coral; heading and body high contrast.
- Stack: preserve five existing categories (Endpoint & devices, Microsoft 365 core, Identity & security, Observability, Automation), tooling lists and existing metrics. Apply discipline tokens as small edge rules, labels and icons; avoid five full-colour cards. Use existing ordering and responsive layout. Keep code/terminal relationships intact.
- Career: preserve chronology, employer links, titles and descriptions. Use subtle timeline rule, plum dividers and coral active markers; no invented employment details.
- Contact: preserve consulting CTA, LinkedIn, GitHub, Netix and contact card. Coral primary action with dark text; understated secondary links. Keep existing interaction targets.
- Footer: RM symbol, copyright, source link, edge location and motion toggle; retain all existing behaviour.
- Command palette: raised surface, visible focus, existing shortcut, Escape, search, empty state and keyboard navigation. Preserve semantics, focus return and existing commands.

## 3. Assets and metadata
Copy assets to framework-appropriate public/static folder; use dark SVG logo in default dark theme, light variant if needed. Update favicon SVG/ICO, apple-touch-icon, theme-color #1A0D24 and Open Graph/Twitter image to social/og.png. Preserve existing canonical URL, title and description unless explicitly approved. Do not add PWA functionality just because icons exist. Use existing font loading mechanism or install licensed fonts; no font files provided. Add fallbacks and avoid blocking first paint.

## 4. Responsive and accessibility
Check widths 320, 375, 768, 1024, 1440. Preserve meaningful heading order, skip link, accessible names, focus rings, tab navigation, command menu and motion toggle. Respect prefers-reduced-motion, including boot and console animation. Verify contrast and touch targets, no horizontal page overflow, no unexpected clipping, no layout shifts. Keep semantic status colours distinct from brand colours. Check light mode only if supported; otherwise do not introduce a theme toggle.

## 5. Acceptance checks
Run existing build, lint, tests and type checks. Compare before/after screenshots for desktop and mobile. Test all console tabs, automatic cycling, boot bypass, menu keyboard controls, section anchors, external links, contact card, motion settings and source link. Confirm assets and metadata resolve without 404s. Report changed files, test results and unresolved issues. Do not claim tests passed if unavailable. Preserve all content and functional behaviour unless user approves changes.


## Project attribution
Use the optional Built by RM footer badge family in `badges/` for projects built by McDowell. See `badges/README.md` for accessible link markup and `badges/preview.html` for variants. Link to https://mcdowell.dev. Choose a layout and colourway suited to the host project, preserving its own identity.
