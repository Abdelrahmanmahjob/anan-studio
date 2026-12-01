# ANAN STUDIO — Design References

> Last Updated: 2026-11-30

## Asset Inventory

### Logo

| File | Type | Location | Status |
|---|---|---|---|
| `anan-studio-logo.png` | Brand Logo | `public/anan-studio-logo.png` | ✅ Available |

#### Logo Analysis

- **Description:** Dual-swoosh abstract logo
- **Top swoosh:** Green — preserve the supplied asset colors
- **Bottom swoosh:** Gray — preserve the supplied asset colors
- **Style:** Pixelated/digital dissolve effect at the extremities
- **Background:** Transparent PNG
- **Usage:** Primary brand mark, to be used in navigation and branding

### Visual References

| File | Page | Section | Status |
|---|---|---|---|
| `hero-&-navbar.png` | Home | Navbar + Hero | ✅ Provided as a visual reference |
| `classes.png` | Home | Classes showcase | ✅ Provided as a visual reference |
| `quote.png` | Home | Mindful movement statement | ✅ Provided as a visual reference |
| `{59BEE34F-F097-40D4-8730-3BF48C382279}.png` | Home | Weekly schedule tabs | ✅ Provided as a visual reference |
| `hero.png` | Class Detail | Class intro + hero image | ✅ Provided as a visual reference |
| `class-schedule.png` | Class Detail | Schedule preview | ✅ Provided as a visual reference |
| `{FCA5ABDE-274E-4CC3-A963-CA04322DFDB5}.png` | Class Detail | Class benefits | ✅ Provided as a visual reference |
| `about-class.png` | Class Detail | About + audience | ✅ Provided as a visual reference |

> The reference is attached in the conversation and is used as a layout specification. It is not inserted as a production image.

### Class detail references

- **Page:** Class detail (`/classes/[slug]`)
- **Section:** Hero, schedule preview, benefits, about, and intended audience
- **Layout:** Centered class intro above a wide photographic hero with overlaid class facts; schedule cards and benefits on the light surface; editorial about row followed by an audience image mosaic.
- **Typography:** Wide tracked uppercase headings, clear body copy, compact uppercase schedule labels.
- **Colors:** Light cream content surface with a deep green hero and audience section; use Anan Studio design tokens and fonts.
- **Spacing:** Generous section spacing, rounded photography, and softly rounded schedule cards.
- **Images:** Use supplied reference only as a specification. Production photos are expected at the paths listed in the implementation report.
- **Interactive Elements:** Booking action, class card navigation to the matching slug, and schedule link.
- **Type:** Visual Reference
- **Implementation Status:** Completed; visual review awaits production photos

### `hero-&-navbar.png`

- **Page:** Home
- **Section:** Navbar + Hero
- **Layout:** Full-screen cinematic image; compact horizontal navbar across the top; three evenly distributed labels above a very large, bottom-aligned studio wordmark.
- **Typography:** Clean geometric sans-serif; small uppercase tracked labels; oversized heavy wordmark.
- **Colors:** Apply the palette from root `DESIGN.md`; do not copy Movva's brand identity.
- **Spacing:** Wide top navigation with consistent outer margins; labels sit between the header and wordmark.
- **Images:** Full-bleed movement photography with a dark overlay; keep focal subject visible behind the lower wordmark.
- **Interactive Elements:** Six page links, locale switch, filled booking CTA, outlined classes CTA; responsive mobile menu.
- **Type:** Visual Reference
- **Implementation Status:** Awaiting Approval

### `classes.png`

- **Page:** Home
- **Section:** Classes showcase
- **Layout:** Centered heading and supporting line above an asymmetric three-column image grid; first card spans two rows.
- **Typography:** Centered uppercase display heading; clear class names positioned over each image.
- **Colors:** Use the root `DESIGN.md` palette; preserve Anan Studio branding.
- **Spacing:** Generous space above and below the intro; narrow, consistent gutters between images.
- **Images:** Five distinct class photos with dark text contrast overlays. Production images are expected at the paths listed in the implementation report.
- **Interactive Elements:** Each image card links to the Classes page.
- **Type:** Visual Reference
- **Implementation Status:** Awaiting Approval

### `quote.png`

- **Page:** Home
- **Section:** Mindful movement statement
- **Layout:** Centered eyebrow and four lines of large editorial copy, with two small pill-cropped photos embedded inline.
- **Typography:** Wide tracked uppercase display text with a compact uppercase eyebrow.
- **Colors:** Use the Anan Studio carbon surface, on-dark text, and primary accent tokens.
- **Spacing:** Large centered content block with generous vertical padding.
- **Images:** Production URLs are `/images/home/quote-portrait.webp` and `/images/home/quote-movement.webp`.
- **Interactive Elements:** None; scroll reveal animation respects reduced-motion settings.
- **Type:** Visual Reference
- **Implementation Status:** Completed; production photos to be added

### Weekly schedule tabs

- **Page:** Home
- **Section:** Weekly schedule preview
- **Layout:** Centered heading and short description, seven day tabs, three horizontal class cards for the active day, and a centered full-schedule action.
- **Typography:** Tracked uppercase section heading and class names; clear times and instructor names.
- **Colors:** Use the Anan Studio light surface, elevated surface, dark text, and brand accent tokens.
- **Spacing:** Centered tab control above a three-column desktop card row; cards stack on smaller screens.
- **Images:** Reuse the existing class photos and detail audience photos at their `/images/...` URLs.
- **Interactive Elements:** Day tabs replace the three schedule cards; transitions respect reduced-motion settings.
- **Type:** Visual Reference
- **Implementation Status:** Completed with labeled dummy schedule data

## Reference Analysis Template

When a new reference image is provided, analyze it using this template:

```
### [filename]

- **Page:** [target page]
- **Section:** [target section]
- **Layout:** [description]
- **Typography:** [fonts, sizes, hierarchy]
- **Colors:** [observed colors]
- **Spacing:** [notable spacing patterns]
- **Images:** [image treatment, cropping, overlays]
- **Interactive Elements:** [buttons, links, hover states]
- **Type:** Visual Reference / Production Asset
- **Implementation Status:** Not Started / In Progress / Completed
```

## Unresolved Design Questions

1. **Typography files:** `DESIGN.md` names Space Grotesk, Geist, and JetBrains Mono; local files currently include Inter, Playfair Display, and Noto Kufi Arabic. The home reference uses the available geometric Inter fallback until design-system fonts are supplied.
2. **Additional page references:** No screenshots for Classes, About, Pricing, Contact, or Articles pages have been provided yet.

## Important Rules

- Visual references are PRIMARY VISUAL SPECIFICATIONS, not optional inspiration
- Never redesign a referenced section without approval
- Never replace provided imagery with stock images
- Reference brands (e.g., "Movva") are for design inspiration only — all branding must be Anan Studio
- A screenshot used as a design reference must NOT be automatically inserted as a production image
