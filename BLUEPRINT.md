# LaVille Barber Supply — Design Blueprint

## Overall direction & vibe

This design serves working barbers and groomers with a clean, professional, and trustworthy aesthetic that balances modern e-commerce conventions with blue-collar authenticity. The palette anchors on a deep navy primary and a warm terra-cotta accent, creating a masculine yet approachable tone. Typography is bold and condensed for headings, paired with a legible sans-serif body, reinforcing clarity and no-nonsense utility.

## Section-by-section breakdown

### Header

Sticky navigation with white background and subtle shadow. Contains logo (max-height ~12–16 on desktop), centered search bar on desktop (full-width rounded pill in slate-100 background), and right-aligned navigation links plus cart button. Mobile: logo left, hamburger menu right; search and nav collapse into a slide-down drawer below header on tap. Cart button is a rounded-full navy button with white text. Nav links are semibold, small text.

### Hero

Two-column grid on desktop (single column stacked on mobile). Left column: small badge (rounded-full, terra-cotta background at 10% opacity, uppercase, tracking-widest, font-black, xs size), massive uppercase condensed heading in navy (5xl–7xl responsive), body copy in slate-600 (lg size, relaxed leading, max-w-xl), and two CTAs below (primary terra-cotta filled, secondary outlined). Right column: card with gradient background (slate-100 to white, rounded-2rem, shadow-xl, padding) containing a placeholder product image (rounded-1.5rem, object-contain, height 64–80). Background is white.

### Category pills

Horizontal grid (2 cols mobile, 4 tablet, 8 desktop) of rounded-2xl pill buttons on slate-50 background. Each pill has padding, centered bold text, sm size. Entire section has white background with top and bottom borders. Compact vertical padding (py-5).

### Product grid (Popular products)

Section heading with overline label (xs, uppercase, tracking-widest, terra-cotta) and large condensed uppercase heading. "View all" link aligned right on desktop. Four-column grid on desktop (2 on tablet, 1 on mobile). Each card: white background, rounded-3xl, shadow-sm. Image area is slate-100 with object-contain, height 52. Content padding: label (xs, bold, terra-cotta) indicating SALE/PRE-ORDER/category, product title (extrabold, min-height to keep alignment), price (black for current, line-through slate-400 for original if on sale), full-width navy rounded-full CTA button. All cards have consistent internal spacing.

### Service cards

Three-column grid (single column mobile). First card is navy background with white text; remaining two are white with shadow-sm. Each card is rounded-3xl with padding. Heading is condensed uppercase (text-3xl), body is muted (white/75 on dark, slate-600 on light).

### Social proof / Testimonial

Navy background section with white text. Three-column grid (stat on left, quote spanning two columns on right). Stat shows large condensed number (5xl, font-black) with muted explanation below. Quote is in a rounded-3xl card with white/10 background and padding.

### CTA / Visit

Centered content card with white background, rounded-2rem, shadow-sm, padding. Condensed uppercase heading in navy (4xl–5xl), body copy (slate-600, max-w-xl, centered), and terra-cotta rounded-full button linking to email.

### Footer

White background, small text (slate-600). Flexbox row on desktop (space-between), stacked on mobile. Left: copyright. Right: phone and disclaimer. Minimal padding.

## Typography

**Heading font:** 'Barlow Condensed', sans-serif — used for all display headings, always uppercase, weights 600–900 (primarily 800 and 900/black). Tight leading (.9 on hero). Applied via `.head` class.

**Body font:** 'Inter', sans-serif — weights 400 (body copy), 600 (nav, labels), 800–900 (buttons, product titles). Body copy typically 16–18px (text-base to text-lg) with relaxed leading (leading-8). Labels and tags are xs or sm, often with uppercase, tracking-widest, and font-black for punch.

## Color palette

- **Primary (Navy):** `#013861` — main brand color, used for headings, primary nav button, product CTA buttons, and dark hero section background.
- **Accent (Terra-cotta):** `#bb4027` — used for badges, labels, overline text, and primary hero CTA. Appears at 10% opacity for badge backgrounds.
- **Background:** `#f6f7f8` — very light warm gray, body background.
- **Surface (White):** `#ffffff` — cards, header, footer, product cards.
- **Foreground (Slate-950):** `#020617` (Tailwind slate-950) — primary text on light backgrounds.
- **Muted (Slate-600):** `#475569` — body copy, secondary text.
- **Slate-100:** `#f1f5f9` — search bar background, image card backgrounds, light surfaces.
- **Slate-300:** `#cbd5e1` — borders for outlined buttons and mobile menu.
- **White opacity variants:** `white/10`, `white/75` for overlays and muted text on dark backgrounds.

## Spacing & layout

**Container:** `max-w-7xl` (1280px) with `mx-auto` and horizontal padding `px-4`.

**Vertical rhythm:** Sections use `py-10` to `py-16` on desktop, `py-5` to `py-12` on mobile. Internal spacing relies on `gap-3` to `gap-8` in grids, `mt-3` to `mt-7` for stacked content.

**Grid:** Responsive grids with `grid-cols-1` default, breakpoints at `sm:` (640px), `md:` (768px), `lg:` (1024px). Common patterns: 2-col mobile → 4-col tablet → 8-col desktop (categories); 1 → 2 → 4 (products); 1 → 3 (service cards).

**Border radius:** Small elements (badges, pills) use `rounded-full`. Cards and surfaces use `rounded-2xl` to `rounded-3xl` (1–1.5rem). Hero image card uses `rounded-[2rem]` outer, `rounded-[1.5rem]` inner.

## Unique visual treatments

**Gradient card in hero:** `bg-gradient-to-br from-slate-100 to-white` with `shadow-xl` and generous border-radius creates a soft, elevated platform for the featured image.

**Badge styling:** Small rounded-full chips with 10% opacity background of the accent color, uppercase, extreme letter-spacing, and font-black weight — used for labels like "FAMILY-OWNED OVER 60 YEARS" and product tags.

**Condensed uppercase headings:** All major headings use Barlow Condensed in uppercase with tight leading, creating a bold, industrial, no-frills personality.

**Subtle shadows:** Most cards use `shadow-sm` for a gentle lift; hero image card uses `shadow-xl` for more drama.

**Color blocking:** Navy section with white text creates strong contrast and visual anchor mid-page.

**Consistent button style:** Rounded-full buttons with bold text, either filled (navy or terra-cotta) or outlined (border-slate-300). Padding `px-5 py-3` to `px-8 py-4`.

**Mobile menu:** Hidden by default, toggles visibility with inline script. Slides down below header with border-top, includes search and stacked nav links.

**Object-contain images:** Product and hero images use `object-contain` to preserve aspect ratios within fixed-height containers, avoiding crops.