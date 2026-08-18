## 1. Scaffold example site

- [ ] 1.1 Add the editorial serif display font via Fontsource (`@fontsource-variable/fraunces`; if unavailable use `@fontsource-variable/instrument-serif`, else `@fontsource-variable/playfair-display` as last resort) and import it in the page or layout alongside the existing Inter Variable
- [ ] 1.2 Create `src/components/trades/tokens.css` with the full `:root` token set from the spec (`--bg`, `--bg-dark`, `--surface`, `--accent`, `--accent-2`, `--text`, `--text-invert`, `--text-muted`, `--border`, `--radius`, `--radius-pill`, `--maxw`) plus `--font-display` (serif) and `--font-body` (grotesque) family tokens
- [ ] 1.3 Create `src/components/trades/data.ts` with all copy and repeated arrays: nav links, hero (`heading,cta,note,rating,images`), story captions/photos, solution photo array, EasyLiving cards, ElegantCare cards, benefit rows, footer link columns, contact info, social icons
- [ ] 1.4 Create `src/components/trades/assets/` for photographic imagery only (no icon SVGs — glyphs come from `lucide-astro`)
- [ ] 1.5 Create `src/pages/examples/trades.astro` that only imports and orders section components
- [ ] 1.6 Add the trades card to `src/components/ExampleSites.astro` (e.g. name "Trades & Electrician", slug `trades`, appropriate lucide icon) so the example is reachable from the portfolio

## 2. Core sections

- [ ] 2.1 Build `Nav.astro`: cream rounded bar, `FIXORA` wordmark with small `--accent` dot, center links from `data.ts` (one with dropdown caret), dark pill "Book Service" with `ArrowUpRight`; collapse center links behind the only client toggle below `768px`
- [ ] 2.2 Build `Hero.astro`: light, left serif H1 + `--accent` "Schedule Now" pill + muted line; center-right portrait in `--radius` frame; right rail with "4.8" + `Star` rating, caption, secondary photo; props `heading,cta,note,rating,images`
- [ ] 2.3 Build `Stories.astro`: `--bg-dark`/`--text-invert`, small pill tag "Smart Care Solutions", centered serif headline, top-right "View Our Stories" link + `--accent` circular `ArrowUpRight`, left/bottom captioned photo cards, `--accent-2` circular badge beside a service line

## 3. Photo/solution sections

- [ ] 3.1 Build `Solutions.astro`: light, serif heading with one small inline icon, asymmetric collage of tradesperson photos in `--radius` frames with caption + supporting paragraph; photo array from `data.ts`
- [ ] 3.2 Build `EasyLiving.astro`: light asymmetric bento — serif heading, `--accent` "Schedule Now" pill + "Learn Our Services" link with icon; cards from `data.ts` ("Complete solutions for modern living" with product photo, "Easy living services" with Services / Home Repair toggle pill pair, "Trusted doorstep" with product photo)
- [ ] 3.3 Build `ElegantCare.astro`: `--bg-dark` bento of cream cards — headline card with avatar stack + caption, "Your home deserves the best" card with product photo, "Sparking joy in every connection" card with photo + "Learn More", one tall tradesperson portrait card; asymmetric layout; data-driven

## 4. Lower sections

- [ ] 4.1 Build `ProfessionalCare.astro`: `--bg-dark`; left framed worker portrait + `--accent` circular "Contact Our Specialists" button; center serif headline + two benefit rows each ending in `--accent` circular `ArrowUpRight`; `--accent-2` circular `Check` badge with short line; right framed building photo
- [ ] 4.2 Build `Footer.astro`: `--bg-dark`; `FIXORA` wordmark, email + phone; three link columns (Company / Service / Quick Links) from `data.ts` with trailing `ArrowUpRight` per row; social icon row; copyright + policy links; oversized low-opacity serif "SERVICE AND REPAIR" watermark text spanning the base

## 5. Asset resolution & verification

- [ ] 5.1 Resolve imagery: supplied assets first, else fitting Unsplash people/work/product/building photos by URL, else aspect-locked `--surface` boxes; centralize in `data.ts` with explicit aspect ratios; avatars as Unsplash portrait thumbnails or small round `--surface` circles
- [ ] 5.2 Enforce anti-trope rules: verify cream/espresso/orange palette (green only on small badges), real display serif on headings, consistent `--radius` frames, intentionally asymmetric bento layouts, pill/circular button shapes, watermark as oversized real type
- [ ] 5.3 Run the build (`npm run build`, astro build) and confirm the page compiles; run lint if configured and fix issues
- [ ] 5.4 Verify `src/pages/examples/trades.astro` renders the full ordered page and that the portfolio examples index links to `/examples/trades` (dev server check)