## Why

The portfolio hosts a library of reusable one-page landing designs. The restaurant example established the shared conventions and dark/warm glass aesthetic. The trades/electrician ("FIXORA") example is the polar opposite of that site — a light, warm, editorial home-services page — which proves the conventions hold across mood ranges: cream/espresso contrast, big serif headlines, and photography-heavy bento collages instead of dark glass.

## What Changes

- Add a self-contained trades/electrician landing page example at `src/pages/examples/trades.astro` that only imports and orders section components.
- Add `src/components/trades/` with section components (`Nav`, `Hero`, `Stories`, `Solutions`, `EasyLiving`, `ElegantCare`, `ProfessionalCare`, `Footer`), `data.ts` for all copy plus repeated arrays, `tokens.css` for the cream/espresso `:root` tokens, and `assets/` (only for imagery as needed — icons come from `lucide-astro`).
- Add the editorial serif display font (Fraunces, else Instrument Serif) via Fontsource; body stays on a grotesque sans already available (`@fontsource-variable/inter`); reuse the existing `lucide-astro` dependency for all UI glyphs.
- Follow the identical shared-conventions block from the restaurant site: one section per component, scoped styles reading from tokens, data-driven content, no CSS framework, single client nav toggle.

## Capabilities

### New Capabilities
- `trades-site`: The trades/electrician landing page example — bright editorial mood with cream/espresso token set, serif display headings, photography-heavy asymmetric bento sections, and `lucide-astro` icon usage.

### Modified Capabilities
<!-- None: no existing specs are affected. -->

## Impact

- **Pages**: adds `src/pages/examples/trades.astro` (no existing route changes).
- **Components**: adds `src/components/trades/**` + `assets/`; existing components (including `restaurant/`) untouched.
- **Dependencies**: adds one Fontsource serif package (`@fontsource-variable/fraunces`, else `@fontsource-variable/instrument-serif`); `lucide-astro` and `@fontsource-variable/inter` already present.
- **Styles**: no changes to existing global styles; tokens scoped to the example folder.
- **Examples index**: if `src/components/ExampleSites.astro` lists example sites, add the trades card entry so it is reachable from the portfolio (verify during implementation).