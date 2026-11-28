# Built by RM
Four layouts: horizontal 142×44, compact 112×32, stacked 88×76, symbol 44×44 (CSS pixels). Seven colourways per layout. SVGs use the existing vector monogram and standard sans-serif text; PNGs are 2x. Transparent-dark is for dark backgrounds, transparent-light for light backgrounds. Symbol-only is for constrained spaces; prefer explicit attribution.

Copy the selected SVG into the project public assets and wrap it in a semantic link (not a button):

```html
<a class="mcdowell-credit" href="https://mcdowell.dev" aria-label="Built by RM">
  <img src="/assets/horizontal-transparent-dark.svg" width="142" height="44" alt="Built by RM">
</a>
```
```css
.mcdowell-credit { display:inline-flex; align-items:center; min-height:44px; min-width:44px; border-radius:6px; }
.mcdowell-credit img { display:block; max-width:100%; height:auto; }
.mcdowell-credit:hover { opacity:.85; }
.mcdowell-credit:focus-visible { outline:2px solid currentColor; outline-offset:4px; }
```
Use same-tab navigation by default. For new tabs add target="_blank" rel="noopener noreferrer" and announce the new tab. Verify contrast on the actual footer and avoid stretching. Open preview.html locally to compare and test links. No scripts or tracking.
