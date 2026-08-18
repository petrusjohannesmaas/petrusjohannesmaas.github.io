## Context

The restaurant example is implemented (`src/components/restaurant/` + `src/pages/examples/restaurant.astro`) and `lucide-astro` is already a dependency. The trades site introduces the second, brighter mood: enamel cream backgrounds, espresso dark sections, and editorial serif display type. It is intentionally the visual opposite of the restaurant site so the conventions demonstrate range.

## Goals / Non-Goals

**Goals:**
- Deliver a self-contained trades page at `src/pages/examples/trades.astro` + `src/components/trades/**` following the exact shared-conventions block already used by the restaurant site.
- Palette limited to cream/espresso/warm orange, with green (`--accent-2`) reserved for small badge/check icons only. No cold grays or blues anywhere.
- Display headings in a real high-contrast editorial serif (Fraunces, else Instrument Serif) via Fontsource; body in the existing Inter grotesque.
- All UI glyphs from `lucide-astro`; separation through cream/espresso contrast and rounded `--radius` frames, not drop-shadows.

**Non-Goals:**
- No server rendering, data fetching, CMS, or client framework components.
- No routing — single landing page.
- No hand-built icon SVGs — everything glyph-like comes from `lucide-astro`.
- No migration of existing components; no changes to the restaurant example.

## Decisions

1. **Editorial serif for display headings only.**
   Fraunces Variable (wght axis, upright) loaded from Fontsource for H1/H2 display text; Inter Variable (already installed) for body/UI. Rationale: the build spec demands genuine editorial serif contrast, and Fontsource is the established pattern (no external network at build). Alternatives (Instrument Serif, system serif) rejected — Instrument Serif is a fallback pick, system serif fails the "real serif" rule.

2. **Cream/espresso/one-accent system; green only as micro-accent.**
   Light sections on `--bg` cream, dark sections on `--bg-dark` espresso, `--accent` used for pills, circular icon buttons, and tag dots; `--accent-2` green reserved solely for check/badge circular icons at 16–24px scale. Rationale: keeps the "home services = trustworthy" feel without turning multi-hue. Violations of the palette are a spec failure.

3. **Icons centralized behind a data/lucide mapping.**
   Components import only `lucide-astro` components (e.g. `ArrowUpRight`, `Check`, `Star`, `Phone`, `Mail`). Rationale: no hand-drawn glyphs, consistent stroke weight. Alternative (custom SVG sprite) rejected — duplicates what lucide already gives with zero maintenance cost.

4. **Photography-first layout, asymmetric bento.**
   Each section uses `data.ts` photo arrays with explicit aspect ratios and `--radius`/`--radius-pill` frames. Bento sections (EasyLiving, ElegantCare) are authored as intentionally asymmetric grids (one tall cell, one wide cell, small captions), never a uniform equal-cell grid. Rationale: spec rule; flattening is a spec failure.

5. **Two-tone dark/light alternation.**
   Sections alternate: Hero/Solutions/EasyLiving light (cream), Stories/ElegantCare/ProfessionalCare/Footer dark (espresso). Rationale: gives natural rhythm and mirrors the reference's editorial pacing.

6. **Footer watermark is real oversized type.**
   The "SERVICE AND REPAIR" watermark is a low-opacity display-serif text element laid at the base, clipped/hidden on overflow, not an image or decorative SVG. Rationale: anti-trope rule.

7. **Single nav toggle remains the only client JS.**
   Below `768px` the Nav center links collapse behind a toggle contained in `Nav.astro`. No other scripts.

## Risks / Trade-offs

- [Fraunces or Instrument Serif unavailable in Fontsource] → Mitigation: fall back to the other serif, then to `@fontsource-variable/playfair-display` as last resort; display token (`--font-display`) switches once, components unchanged.
- [Contact/dark-sections legibility on espresso] → Mitigation: `--text-invert` for all dark-section copy; verify contrast with `--accent` pills on espresso.
- [Unsplash URLs rot or mismatch tone] → Mitigation: centralize in `data.ts`, warm-filtered captions, explicit aspect ratios so layout survives a bad URL.
- [Bento sections drift into equal grids] → Mitigation: tasks call out explicit asymmetric cell sizing (tall + wide + small) and verify visually; kept as hard requirement in specs.
- [Watermark watermark misreads as decoration] → Mitigation: rendered as real text with low opacity and capped height; task verifies it reads as type, not a graphic.