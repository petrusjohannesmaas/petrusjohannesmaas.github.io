## ADDED Requirements

### Requirement: Site page structure
The trades example SHALL live at `src/pages/examples/trades.astro` and SHALL contain no markup or logic of its own — it MUST only import and order section components.
Each section SHALL be a single Astro component under `src/components/trades/`, and the folder MUST contain `data.ts` (all copy and repeated arrays), `tokens.css` (`:root` design tokens), and `assets/`.

#### Scenario: Page only orders sections
- **WHEN** the page file is inspected
- **THEN** it contains imports and ordering of section components and no other markup or logic

#### Scenario: Folder layout is complete
- **WHEN** the `src/components/trades/` folder is inspected
- **THEN** it contains `Nav`, `Hero`, `Stories`, `Solutions`, `EasyLiving`, `ElegantCare`, `ProfessionalCare`, `Footer` components plus `data.ts`, `tokens.css`, and `assets/`

### Requirement: Content is data-driven
All repeated or editable content (nav links, hero copy, story captions, solution photos, bento cards, benefit rows, footer links, social icons, contact info) SHALL be defined in `data.ts` and mapped in templates. Content MUST NOT be hardcoded inline in components.

#### Scenario: Copy lives in data.ts
- **WHEN** any section renders repeated text or arrays
- **THEN** the source values are read from `data.ts` and templated, with no inline literals in components

### Requirement: Design token system
The site SHALL define tokens in `tokens.css` on `:root` covering: `--bg: #EEE6D8`, `--bg-dark: #2A1512`, `--surface: #F7F2E9`, `--accent: #E8722E`, `--accent-2: #2F7D4F`, `--text: #1A120E`, `--text-invert: #F1EADD`, `--text-muted: #7A6F63`, `--border`, `--radius: 18px`, `--radius-pill: 999px`, and `--maxw: 1200px` (plus font-family tokens for the editorial serif and grotesque sans).
Components SHALL style themselves via scoped `<style>` reading only from these tokens.

#### Scenario: Tokens defined in root
- **WHEN** `tokens.css` is loaded
- **THEN** the exact named tokens above are defined on `:root` with the given values

#### Scenario: Scoped styling
- **WHEN** a component is styled
- **THEN** its styles are scoped to the component, read only from tokens, with no framework utilities and no new globals

### Requirement: Palette discipline
The palette SHALL be limited to warm cream (`--bg`), espresso (`--bg-dark`), warm orange accent (`--accent`), and warm near-black/cream text; `--accent-2` green SHALL appear only on small badge/check icons. No cold grays, no blues, no gradients SHALL be used anywhere. Separation SHALL come from cream/espresso contrast and `--radius` frames, not heavy drop-shadows.

#### Scenario: No cold hues
- **WHEN** the rendered page is inspected for color
- **THEN** every used color resolves to the defined warm tokens and no gray/blue/gradient values appear

#### Scenario: Green is micro-accent only
- **WHEN** `--accent-2` is used
- **THEN** it appears only as a small circular badge/check icon (roughly 16–24px) and nowhere else

### Requirement: Typography
Display headings SHALL use a real high-contrast editorial serif (Fraunces from Fontsource, else Instrument Serif) via Fontsource; body and UI SHALL use the grotesque sans already installed (Inter Variable). No default system serif and no sans-serif-faking-a-serif SHALL be used for display headings.

#### Scenario: Display serif in use
- **WHEN** an H1 or section headline renders
- **THEN** it is set in the Fontsource editorial serif with visible weight/contrast against body text

### Requirement: Icons from lucide-astro
All UI glyphs (arrow-up-right, check, star, phone, mail, social marks) SHALL come from `lucide-astro` components imported into the relevant section. No hand-built icon SVGs or icon images SHALL be authored.

#### Scenario: Glyphs come from lucide
- **WHEN** any icon glyph is rendered
- **THEN** it is a `lucide-astro` component and no custom icon SVG asset exists in `assets/`

### Requirement: Nav with mobile toggle
The Nav SHALL be a cream rounded bar with a wordmark carrying a small `--accent` dot, center links from `data.ts` (one with a dropdown caret), and a dark pill "Book Service" with `arrow-up-right`. Below `768px`, center links SHALL collapse behind a toggle — the only client-side JS in the build.

#### Scenario: Nav collapses on mobile
- **WHEN** the viewport is below 768px
- **THEN** center links are hidden behind a toggle that reveals them, via the only client script in the build

### Requirement: Hero layout
The Hero SHALL be light with a large serif H1, an `--accent` pill CTA with a muted supporting line, and a center-right portrait in a `--radius` frame plus a right rail showing a rating ("4.8" + `star`) with caption and a smaller secondary photo below. Content driven by props `heading`, `cta`, `note`, `rating`, `images`.

#### Scenario: Hero renders asym layout
- **WHEN** the Hero section renders
- **THEN** it shows serif heading + accent pill on the left, framed portrait center-right, and the rating rail with secondary photo on the right

### Requirement: Stories dark section
Stories SHALL be a `--bg-dark` section in `--text-invert` with a small pill tag, a centered serif headline, a "View Our Stories" link + `--accent` circular `arrow-up-right` button top-right, small captioned photo cards along the left/bottom, and a small `--accent-2` circular badge beside a service line.

#### Scenario: Stories renders dark editorial block
- **WHEN** the Stories section renders
- **THEN** tag, centered serif headline, top-right link/circular button, captioned photos, and the green badge service line render as specified

### Requirement: Solutions collage
Solutions SHALL be light with a serif heading showing one small inline icon and an asymmetric collage of tradesperson photos in `--radius` frames, a caption, and a short supporting paragraph. The photo array SHALL come from `data.ts`.

#### Scenario: Solutions renders collage
- **WHEN** the Solutions section renders
- **THEN** the heading with inline icon, asymmetric `--radius` photo collage, caption, and paragraph are displayed from the data-driven photo array

### Requirement: EasyLiving bento
EasyLiving SHALL be a light bento collage with a serif heading, an `--accent` "Schedule Now" pill and a "Learn Our Services" link with icon, plus cards mapped from `data.ts`: a "Complete solutions for modern living" card with product photo, an "Easy living services" card carrying the Services / Home Repair toggle pill pair, and a "Trusted doorstep" card with a product photo. The bento SHALL be intentionally asymmetric.

#### Scenario: EasyLiving renders asymmetric bento
- **WHEN** the EasyLiving section renders
- **THEN** heading + pill/link and the three card types appear in a non-uniform (asymmetric) grid from `data.ts`

### Requirement: ElegantCare bento
ElegantCare SHALL be a `--bg-dark` bento of cream cards over espresso: a headline card with avatar stack + caption, a "Your home deserves the best" card with product photo, a "Sparking joy in every connection" card with photo + "Learn More", and one tall tradesperson portrait card. Data-driven and intentionally asymmetric.

#### Scenario: ElegantCare renders dark bento
- **WHEN** the ElegantCare section renders
- **THEN** the four cream card types render over the espresso background in an asymmetric layout from `data.ts`

### Requirement: ProfessionalCare
ProfessionalCare SHALL be a `--bg-dark` section with a worker portrait in a frame plus an `--accent` circular "Contact Our Specialists" button on the left, a centered serif headline with two benefit rows each ending in an `--accent` circular `arrow-up-right`, an `--accent-2` circular check badge with a short line, and an architectural building photo in a frame on the right.

#### Scenario: ProfessionalCare renders composition
- **WHEN** the ProfessionalCare section renders
- **THEN** portrait+button, serif headline with benefit rows and circular accents, the green check badge line, and the framed building photo are displayed

### Requirement: Footer with watermark
The Footer SHALL be `--bg-dark` with the wordmark, email + phone, three link columns from `data.ts` (Company / Service / Quick Links) each row with a trailing `arrow-up-right`, a social icon row, copyright + policy links, and an oversized low-opacity "SERVICE AND REPAIR" watermark rendered as real display-serif type spanning the base.

#### Scenario: Footer renders full block
- **WHEN** the Footer section renders
- **THEN** wordmark, contact, link columns, social row, legal row, and the oversized low-opacity serif watermark are displayed