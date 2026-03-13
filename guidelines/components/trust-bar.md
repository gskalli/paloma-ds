# TrustBar

## Purpose

`TrustBar` displays a row of partner or client logos to build credibility. Place it below the hero or in a social proof section.

## Import

```tsx
import { TrustBar } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `undefined` | Optional heading above the logos (e.g., "Trusted by") |
| `logos` | `TrustBarLogo[]` | *required* | Array of logo objects |

### TrustBarLogo object

| Property | Type | Description |
|----------|------|-------------|
| `src` | `string` | Image URL |
| `alt` | `string` | Accessible alt text |

## Examples

### With title

```tsx
<TrustBar
  title="Trusted by leading brands"
  logos={[
    { src: '/logos/acme.svg', alt: 'Acme' },
    { src: '/logos/globex.svg', alt: 'Globex' },
    { src: '/logos/initech.svg', alt: 'Initech' },
    { src: '/logos/umbrella.svg', alt: 'Umbrella' },
  ]}
/>
```

### Without title

```tsx
<TrustBar
  logos={[
    { src: '/logos/a.svg', alt: 'Company A' },
    { src: '/logos/b.svg', alt: 'Company B' },
    { src: '/logos/c.svg', alt: 'Company C' },
  ]}
/>
```

## Do's and Don'ts

**Do:**
- Use 4-6 logos for a balanced row.
- Always provide meaningful `alt` text for each logo.
- Use SVGs or uniformly sized images for consistency.

**Don't:**
- Don't use low-resolution or inconsistently sized logos.
- Don't include more than 8 logos -- it becomes cluttered.
- Don't place the trust bar inside a card; it works best as a standalone section element.
