<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# ANAN STUDIO — Project Rules

## Brand Identity

- **Brand Name:** Anan Studio (أنان ستوديو)
- **Type:** Premium Pilates & Wellness Studio
- **Logo:** `public/anan-studio-logo.png` — NEVER recreate, recolor, or replace without explicit approval
- **Visual Identity:** Elegance, Wellness, Movement, Strength, Balance, Mindfulness, Premium Quality

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.4.6 | App Router, SSR/SSG |
| React | 19.3.0 | UI Components |
| TypeScript | 5.9.3 | Type Safety (strict mode) |
| Tailwind CSS | 4.3.3 | Utility-first CSS |
| next-intl | 4.16.2 | Internationalization |
| GSAP | 3.15.1 | Scroll-driven animations |
| @gsap/react | 2.1.2 | React GSAP integration |
| Framer Motion | 14.14.0 | UI micro-interactions |
| Lucide React | latest | Icons |

## Routing Architecture

- **Default locale:** `en` (no prefix)
- **Arabic locale:** `/ar` prefix
- **Locale prefix strategy:** `as-needed`

### Routes

| English | Arabic |
|---|---|
| `/` | `/ar` |
| `/classes` | `/ar/classes` |
| `/about` | `/ar/about` |
| `/pricing` | `/ar/pricing` |
| `/contact` | `/ar/contact` |
| `/articles` | `/ar/articles` |
| `/articles/[slug]` | `/ar/articles/[slug]` |

## Design System — Single Source of Truth

**Use root `DESIGN.md` as the visual design system. `src/styles/tokens.css` is the single source of truth for runtime CSS values mapped from it.**

Current user direction overrides the dark palette described in `DESIGN.md`: use a light site theme with dark text and surfaces. Keep dark treatments only where needed for cinematic photography and contrast.

When a supplied page or section reference defines the composition, reproduce its proportions, hierarchy, image crop, spacing, and element placement closely. Apply colors and typography from `DESIGN.md`, while preserving Anan Studio's identity and official logo.

Animate every newly implemented section with deliberate, scoped GSAP motion. Use `useGSAP()` and React refs, clean up on unmount, use `gsap.matchMedia()` for responsive behavior, and honor `prefers-reduced-motion`. Motion must reinforce the reference without delaying content or obscuring controls.

### Critical Color Rules

1. Every brand color must be defined in `tokens.css`
2. Never write HEX/RGB brand colors directly in components
3. Never introduce arbitrary Tailwind color values
4. Never create separate color systems for pages
5. Tailwind CSS v4 consumes tokens via `@theme inline` in `globals.css`
6. When a brand color changes, the entire website must update from one file

### Color Derivation

Use centralized tokens for the current light theme and retain the emerald brand accent. Keep the supplied logo unchanged even where its original colors differ from the site palette.

## Arabic Typography — CRITICAL

- Font: Noto Kufi Arabic (separate from English font)
- Arabic line heights are MORE GENEROUS than English to prevent overlap
- Arabic display: `line-height: 1.3` | English display: `line-height: 1.05`
- Arabic body: `line-height: 1.8` | English body: `line-height: 1.6`
- Never use `line-height: 1` for Arabic text
- Never clip Arabic diacritics with `overflow: hidden`
- Use logical CSS properties (`margin-inline`, `padding-inline`, etc.)

## GSAP Engineering Rules

1. Use GSAP only inside Client Components
2. Use `useGSAP()` from `@gsap/react` with scoped contexts
3. Use React refs, not global selectors
4. Clean up animations on unmount (context.revert)
5. Never let GSAP and Framer Motion control the same properties
6. Use `gsap.matchMedia()` for responsive behavior
7. Respect `prefers-reduced-motion`

## Component Architecture

- Server Components by default
- Client Components only when necessary (interactivity, browser APIs)
- DRY principles without over-abstraction
- Properly typed props with TypeScript interfaces
- Single responsibility per component

## Responsive Design

- Large desktop → Small mobile
- Mobile is a carefully designed experience, not compressed desktop
- Verify Arabic AND English layouts independently

## Approval Workflow

**NEVER proceed to the next task without explicit user approval.**

After completing a task:
1. Report what was done
2. List files created/modified
3. Mention remaining issues
4. STOP and wait for approval
