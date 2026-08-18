## Purpose

TBD

## Requirements

### Requirement: Site page structure
The restaurant example SHALL live at `src/pages/examples/restaurant.astro` and SHALL contain no markup or logic of its own — it MUST only import and order section components.
Each section SHALL be a single Astro component under `src/components/restaurant/`, and the folder MUST contain `data.ts` (all copy and repeated arrays) and `tokens.css` (`:root` design tokens).

#### Scenario: Page only orders sections
- **WHEN** the page file is inspected
- **THEN** it contains imports and ordering of section components and no other markup or logic

#### Scenario: Folder layout is complete
- **WHEN** the `src/components/restaurant/` folder is inspected
- **THEN** it contains `Nav`, `Hero`, `Promo`, `Menu`, `Featured`, `Testimonials`, `Chefs`, `Footer` components plus `data.ts`, `tokens.css`, and `assets/`

### Requirement: Content is data-driven
All repeated or editable content (nav links, menu items, featured dishes, testimonials, chef bios, footer links, social icons) SHALL be defined in `data.ts` and mapped in templates. Content MUST NOT be hardcoded inline in components.

#### Scenario: Copy lives in data.ts
- **WHEN** any section renders repeated text or arrays
- **THEN** the source values are read from `data.ts` and templated, with no inline literals in components

### Requirement: Design token system
The site SHALL define tokens in `tokens.css` on `:root` covering: `--bg: #0E0E0E`, `--surface: #161616`, `--accent: #F5851F`, `--accent-hover: #FF9838`, `--text: #F5F5F5`, `--text-muted: #9AA0A6`, glass tokens, `--border`, `--blur`, `--radius: 24px`, `--radius-pill: 999px`, and `--maxw: 1180px`.
Components SHALL style themselves via scoped `<style>` reading only from these tokens. No CSS framework and no global styles beyond tokens SHALL be introduced.

#### Scenario: Tokens defined in root
- **WHEN** `tokens.css` is loaded
- **THEN** the exact named tokens above are defined on `:root` with the given values

#### Scenario: Scoped styling
- **WHEN** a component is styled
- **THEN** its styles are scoped to the component, read only from tokens, with no framework utilities and no new globals

### Requirement: Single accent hue, no filler imagery
The palette SHALL be exactly a dark near-black background plus one warm orange accent — no purple/blue, no multi-stop gradients, no gradient-filled buttons. Buttons SHALL be flat `--accent` pills with `--accent-hover` on hover; cards SHALL use glass surfaces with a 1px border rather than heavy drop-shadows. Images SHALL come from supplied cutouts or fitting Unsplash URLs; an aspect-locked `--surface` box is allowed only when no fitting image exists. Never use lorem or gradient filler.

#### Scenario: Buttons are flat accent pills
- **WHEN** a button is rendered
- **THEN** it uses a flat `--accent` fill, `--accent-hover` on hover, and no gradient or glow

#### Scenario: Cards use glass borders
- **WHEN** a card is rendered
- **THEN** it uses a glass surface and thin border instead of a heavy drop-shadow

#### Scenario: No filler imagery
- **WHEN** an image slot has no supplied asset
- **THEN** a fitting Unsplash URL by subject is used, and only if none exists is an aspect-locked `--surface` block rendered; gradient/lorem placeholders are never used

### Requirement: Warm glow on food figures
The warm orange glow SHALL be a low-opacity radial (from `--accent` to transparent) placed only behind food cutout imagery, never as a free-floating blurred background blob.

#### Scenario: Glow attached to food cutouts
- **WHEN** a food cutout figure is displayed
- **THEN** a low-opacity `--accent` radial glow behind it is the only glow on the page

### Requirement: SVG decorative assets
Bracket SVGs flanking section titles (`assets/bracket-l.svg`, `assets/bracket-r.svg`), the hero squiggle `assets/underline.svg`, a faint circular plate graphic (`assets/plate.svg`), and a subtle background texture (`assets/texture.png`, ~4% opacity) SHALL be authored as local assets and used instead of CSS underlines or emoji.

#### Scenario: Decorative assets used
- **WHEN** section titles and hero are rendered
- **THEN** bracket SVGs and the hero squiggle underline are rendered from the local SVG assets, not as CSS underlines or emoji

### Requirement: Section token structure

#### Scenario: menu-grid-adaptive
- **WHEN** the Menu section renders
- **THEN** it is a responsive grid using `repeat(auto-fit, minmax(260px, 1fr))` of `--surface` cards each with image, price badge, name, one-line description, and `--accent` price

### Requirement: Testimonials and chefs

#### Scenario: testimonials-row
- **WHEN** the Testimonials section renders
- **THEN** it shows a bracketed title and three glass cards with avatar, name, star rating, and quote, with a warm glow behind the row

#### Scenario: chefs-wide-card
- **WHEN** the Chefs section renders
- **THEN** it shows a bracketed title and one wide glass card with chef figure left, paragraph right, and an accent "View All" pill

### Requirement: Promo card
The Promo section SHALL render a frosted `--glass-light` card pulled up over the hero with negative top margin, shaped like a ticket with circular notches in the left/right edges, containing the offer text, avatar stack, "50% offer" and dish cutout, and a small star row, all in dark text on the light card.

#### Scenario: Promo renders ticket card
- **WHEN** the Promo section renders
- **THEN** a frosted light ticket-shaped card with notch circles, title + avatars + "People grabbed the offer", bold "50% offer" + dish cutout, and star row is displayed over the hero base

### Requirement: Nav with mobile toggle
The Nav SHALL be a sticky pill container with wordmark, center links where the active link sits in a solid white pill, and an accent "Sign in / Register" entry. Below `768px`, center links SHALL collapse behind a toggle — this toggle being the only client-side JS in the build.

#### Scenario: Nav collapses on mobile
- **WHEN** the viewport is below 768px
- **THEN** center links are hidden behind a toggle that reveals them, via the only client script in the build

### Requirement: Footer
The Footer SHALL be a solid dark block with a wordmark + blurb column, link-list columns, a newsletter column with email input and accent Subscribe pill, and a social row plus copyright line below.

#### Scenario: Footer renders full block
- **WHEN** the Footer section renders
- **THEN** wordmark/blurb, link lists, newsletter form, and social row plus copyright are displayed as specified
