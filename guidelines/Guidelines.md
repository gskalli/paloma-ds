# Paloma Design System — Figma Make Guidelines

> **Always read this file first.** It orients you to the design system and tells you where to find everything else.

## Introduction

Paloma Design System is a healthcare/wellness design system for Paloma Health products. It provides React components with a clean, trustworthy aesthetic suitable for medical and wellness contexts.

## Design Principles

1. **Clean & Trustworthy** — The visual language conveys medical credibility. Layouts are spacious, typography is refined, and color use is restrained.
2. **Serif + Sans Pairing** — Playfair Display for headings gives warmth and authority; Poppins for body text keeps things modern and readable.
3. **Warm Accents on a Cool Base** — The primary palette is anchored by blue (#344f79) with coral (#f1a493) as the accent/CTA color. This pairing feels both professional and approachable.
4. **Pill Buttons** — Buttons use a fully rounded (pill) shape by default, reinforcing a soft, friendly feel.
5. **Soft Borders** — Border radii are generous (8px–16px on cards, pill on buttons). Hard corners are avoided.
6. **Mobile-First** — Components are designed for small screens first and scale up to desktop.

## Importing Components

```tsx
import { Button, Card, HeroSplit, Section } from 'paloma-ds';
```

CSS is auto-imported — no separate stylesheet import is needed.

### Optional: Loading Fonts

If your project does not already load Playfair Display and Poppins, add:

```tsx
import 'paloma-ds/fonts';
```

Or, in a Next.js project, use `next/font/google`:

```tsx
import { Playfair_Display, Poppins } from 'next/font/google';
```

## Where to Find Documentation

| What you need | Where to look |
|---|---|
| Choosing the right component | [`overview-components.md`](./overview-components.md) |
| Colors, backgrounds, semantic palette | [`design-tokens/colors.md`](./design-tokens/colors.md) |
| Typography families, sizes, rules | [`design-tokens/typography.md`](./design-tokens/typography.md) |
| Spacing, radii, shadows, breakpoints | [`design-tokens/spacing.md`](./design-tokens/spacing.md) |
| Per-component API and examples | `components/` directory (one file per component) |

## Key Rules

- **Always use the provided components rather than raw HTML.** Do not reach for `<div>`, `<button>`, or `<input>` when a Paloma component exists.
- **Use the `variant` prop to switch styles.** Most components expose a `variant` prop (e.g., `Button variant="primary"`, `Section variant="light-blue"`). Use it instead of overriding styles.
- **The primary CTA color is coral.** Use it for primary buttons and call-to-action elements.
- **The primary text/heading color is blue (#344f79).** All headings and most body text should use this color or its darker variant.
- **Alternate section background colors** to create visual rhythm on long pages (white, light-blue, light-pink, muted).
- **Do not hardcode colors.** Use design tokens or component variants instead of inline hex values.
