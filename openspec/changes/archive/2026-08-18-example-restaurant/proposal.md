## Why

The portfolio needs a library of reusable one-page landing designs to showcase layout, styling, and theming work. A restaurant landing page ("WorldPlate" reference) is the first of these examples; it demonstrates the dark warm palette, asymmetric layouts, glassmorphism, and a clear section-per-component convention that can be reused for future example sites.

## What Changes

- Add a self-contained restaurant landing page example at `src/pages/examples/restaurant.astro` that only imports and orders section components.
- Add a `src/components/restaurant/` folder containing section components (`Nav`, `Hero`, `Promo`, `Menu`, `Featured`, `Testimonials`, `Chefs`, `Footer`), `data.ts` for all copy and repeated data, and `tokens.css` for `:root` design tokens.
- Add `assets/` under `src/components/restaurant/` with built SVG/texture assets (bracket SVGs, hero underline, faint plate graphic, subtle bg texture) and imagery resolved from supplied cutouts or Unsplash URLs.
- Enforce the shared example-site conventions: one section per component, scoped styles reading from tokens, no global styles beyond tokens, no CSS framework, minimal client JS kept scoped to the one component that needs it (mobile nav toggle).
- Establish the shared conventions block as the standard contract for all future example sites.

## Capabilities

### New Capabilities
- `restaurant-site`: The restaurant landing page example — all sections (Hero, Promo, Menu, Featured, Testimonials, Chefs), content model in `data.ts`, and the `tokens.css` token set that other example sites will copy.

### Modified Capabilities
<!-- None: no existing specs are affected. -->

## Impact

- **Pages**: adds `src/pages/examples/restaurant.astro` (no existing route changes).
- **Components**: adds `src/components/restaurant/**` (no existing components touched; existing top-level portfolio components are untouched).
- **Dependencies**: none new required — Astro already present; `@fontsource-variable/inter` already a dependency; Sora font assumed for headings and added via Fontsource if confirmed available.
- **Styles**: no changes to existing global styles; tokens are scoped to the example folder.