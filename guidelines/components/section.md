# Section

## Purpose

`Section` is a full-width page section with a colored background. Use it to visually separate content areas on a landing page. The variant prop controls the background color, which is useful for creating alternating background patterns.

## Import

```tsx
import { Section } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'white' \| 'light-blue' \| 'light-pink' \| 'blue' \| 'muted'` | `'white'` | Background color of the section |

## Examples

### Single section

```tsx
<Section variant="light-blue">
  <h2>Why Choose Us</h2>
  <p>We deliver results that matter.</p>
</Section>
```

### Alternating backgrounds

```tsx
<Section variant="white">
  <h2>Features</h2>
</Section>
<Section variant="light-pink">
  <h2>Testimonials</h2>
</Section>
<Section variant="white">
  <h2>Pricing</h2>
</Section>
<Section variant="light-blue">
  <h2>FAQ</h2>
</Section>
```

### Dark section

```tsx
<Section variant="blue">
  <h2 style={{ color: 'white' }}>Ready to get started?</h2>
  <Button variant="primary">Sign Up Free</Button>
</Section>
```

## Do's and Don'ts

**Do:**
- Alternate between `white` and a tinted variant (`light-blue`, `light-pink`, `muted`) to create visual rhythm.
- Use `blue` for high-contrast CTA sections near the bottom of a page.
- Nest other Paloma components (cards, grids, etc.) inside sections.

**Don't:**
- Don't use two adjacent sections with the same variant -- alternate for visual separation.
- Don't nest `Section` inside another `Section`.
- Don't use `Section` for small inline blocks -- use `ContentBlock` instead.
