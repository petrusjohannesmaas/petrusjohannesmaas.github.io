## 1. Scaffold example site

- [x] 1.1 Install `Sora` font via Fontsource (`@fontsource-variable/sora` if available, else static `@fontsource/sora`); if unavailable, note fallback to Inter Variable for headings
- [x] 1.2 Create `src/components/restaurant/tokens.css` with the full `:root` token set from the spec (`--bg`, `--surface`, `--accent`, `--accent-hover`, `--text`, `--text-muted`, glass tokens, `--border`, `--blur`, `--radius`, `--radius-pill`, `--maxw`)
- [x] 1.3 Create `src/components/restaurant/data.ts` with all copy and repeated arrays: nav links, hero, promo, menu items (`{img,name,desc,price}`), featured dishes, testimonials (`{avatar,name,stars,quote}`), chefs, footer links, social icons
- [x] 1.4 Create `src/components/restaurant/assets/` with authored assets: `bracket-l.svg`, `bracket-r.svg`, `underline.svg`, `plate.svg`, and `texture.png` (~4% opacity bg overlay)
- [x] 1.5 Create `src/pages/examples/restaurant.astro` that only imports and orders section components

## 2. Core sections

- [x] 2.1 Build `Nav.astro`: sticky pill container (`--glass-dark`, `--border`), "World"/"Plate" wordmark split accent/text, center links from `data.ts` with active link in solid white pill, accent "Sign in / Register", collapse below 768px behind the only client toggle in the build
- [x] 2.2 Build `Hero.astro`: left-aligned two columns; H1 with accent word + `underline.svg` squiggle, muted paragraph, solid accent pill CTA with trailing arrow; right food cutout with warm glow (`--accent → transparent` radial) placed only behind the figure; props `heading,highlight,body,cta,image`
- [x] 2.3 Build `Promo.astro`: frosted `--glass-light` card with negative top margin pulled over hero; ticket shape with circular notches (SVG mask or `--bg` pseudo-element circles); left title + avatar stack + "People grabbed the offer", right bold "50% offer" + dish cutout + star row; dark text on the light card
- [x] 2.4 Build `Menu.astro`: 3-col responsive grid `repeat(auto-fit,minmax(260px,1fr))`, `--surface` cards with thin border, image + price badge top-left, name, one-line description, `--accent` price; data mapped from `data.ts`

## 3. Lower sections

- [x] 3.1 Build `Featured.astro` ("Our Best Delivered"): bracketed title, faint circular `plate.svg` graphic centered behind content, 1–2 wide `--glass-dark` cards with dish cutout left, text right (name, description, price, accent "Order Now" pill + small square icon-button); data-driven
- [x] 3.2 Build `Testimonials.astro` ("What They Say"): bracketed title with `Say` in `--accent`, 3 `--glass-dark` cards (avatar, name, star rating, quote) in a row, warm glow behind the row
- [x] 3.3 Build `Chefs.astro` ("Meet Our Chefs"): bracketed title, one wide `--glass-dark` card with chef cutout left, paragraph right, accent "View All" pill, warm glow behind the figure
- [x] 3.4 Build `Footer.astro`: solid dark; wordmark + blurb column, link-list columns from `data.ts`, newsletter column (email input + accent Subscribe pill), social icon row + copyright line below

## 4. Asset resolution & verification

- [x] 4.1 Resolve imagery: use supplied cutout PNGs where provided, else fitting Unsplash food/portrait photos by URL, else aspect-locked `--surface` boxes; centralize in `data.ts` with explicit `aspect-ratio` on image containers
- [x] 4.2 Enforce anti-trope rules: verify single accent hue, flat accent pill buttons, glass + 1px border cards, left-aligned/asymmetric layout, glows attached only to food imagery, no lorem/gradient filler
- [x] 4.3 Run `npm run build` (astro build) and confirm the page compiles; run lint (`npm run lint` if configured) and fix issues
- [x] 4.4 Verify `src/pages/examples/restaurant.astro` renders as the full ordered page with all sections (dev server check)
