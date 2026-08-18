## Context

The portfolio is an Astro 7 project with `@fontsource-variable/inter` already installed and one-page layout with top-level section components in `src/components/`. There are no example sites yet, so this change establishes the first one — a restaurant landing page — and the shared conventions block that future example sites must follow.

## Goals / Non-Goals

**Goals:**
- Deliver a fully self-contained restaurant example at `src/pages/examples/restaurant.astro` + `src/components/restaurant/**`, with zero coupling to existing top-level components or global styles.
- Keep one section = one component; the page file only imports and orders sections.
- Enforce exactly two hues: near-black (`#0E0E0E` backgrounds) and one warm orange accent (`#F5851F`).
- Make all copy, menu items, testimonials, chefs, footer links, social icons, and repeated arrays live in `data.ts` and be mapped in templates.
- Provide a reusable token set (`tokens.css`) that other example sites copy verbatim as their starting point.

**Non-Goals:**
- No server rendering, data fetching, or client framework components.
- No routing/multiple pages — single landing page.
- No CMS or content collections; static data only.
- No migration or support of existing top-level components.
- No interactive JS beyond the mobile nav toggle.

## Decisions

1. **One folder per site, tokens-first.**
   Every site lives in `src/components/<site>/` with its own `tokens.css`, `data.ts`, and `assets/`. Rationale: keeps examples isolated, makes each a copy-and-paste demonstration. Alternative (shared global tokens) rejected — it couples examples together and defeats the "self-contained" goal.

2. **Scoped `<style>` per component; no CSS framework.**
   Each component carries its own scoped Astro `<style>` reading only from tokens. Rationale: matches the repo's no-framework styling direction and the shared conventions. Tailwind/Flowbite exist in the stack for business modules (see available skills) but are out of scope for example sites.

3. **Fonts via Fontsource, not remote links.**
   `@fontsource-variable/inter` is already a dependency. `Sora` (700/800 for headings) will be added via `@fontsource-variable/sora` if it exists, else `@fontsource/sora` static weights. Rationale: no network dependency at build time, consistent with the existing setup. Fallback if Sora is unavailable: keep Inter Variable for both, heavier weight + tighter letter-spacing for headings.

4. **Imagery: supplied cutouts first, Unsplash URLs second, aspect-locked `--surface` placeholder last.**
   No gradients or lorem filler for any image slot. Warm glow is a low-opacity radial `--accent → transparent` placed only behind food cutout figures. Rationale: keeps the "food-forward" feel without the glow degenerating into free-floating blurred orbs.

5. **SVG decorative assets are hand-built in `assets/`.**
   `bracket-l.svg`, `bracket-r.svg`, `underline.svg`, faint `plate.svg`, and subtle `texture.png` (~4% opacity bg overlay) are authored, not stock-sourced. Rationale: they must match the exact token color and stroke weight.

6. **Only one interactive bit: the mobile nav toggle.**
   Below `768px`, Nav center links collapse into a toggle. All other sections are static. The script lives inside `Nav.astro` only.

7. **Sticky pill nav with active-link pill indicator.**
   Nav is a sticky `--glass-dark` pill; active link sits in a solid white pill, sign-in/register text in accent. Rationale: asymmetric, warm, matches reference; avoids centered nav tropes.

## Risks / Trade-offs

- [Sora webfont may be unconfirmed/unavailable] → Mitigation: fallback to Inter Variable headings; token remains unchanged; no visual break.
- [Unsplash URLs can rot or change aspect] → Mitigation: centralize image URLs in `data.ts` so they're single-point editable; use explicit `aspect-ratio` on image containers so layout holds if a URL 404s.
- [Food cutout PNGs not supplied] → Mitigation: use fitting Unsplash food photography by URL; only exact-likely cutouts get the radial glow treatment.
- [One token set shared across examples may drift] → Mitigation: convention says copy the block verbatim into each site; verify with a diff during review.
- [Scope creep into interactivity] → Mitigation: guardrail — no client JS outside the nav toggle; any future addition needs its own change.