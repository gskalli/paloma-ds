# TestimonialCard & TestimonialGrid

## Purpose

`TestimonialCard` displays a customer quote with author details and optional star rating. `TestimonialGrid` is a layout wrapper that arranges multiple testimonial cards in a responsive grid.

## Import

```tsx
import { TestimonialCard, TestimonialGrid } from 'paloma-ds';
```

## Props

### TestimonialCard

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `quote` | `string` | *required* | The testimonial text |
| `authorName` | `string` | *required* | Name of the person |
| `authorRole` | `string` | `undefined` | Title or role |
| `authorImage` | `string` | `undefined` | Avatar image URL |
| `rating` | `number` | `undefined` | Star rating (renders filled/empty stars) |

### TestimonialGrid

Extends `React.HTMLAttributes<HTMLDivElement>`. No custom props. Provides responsive grid layout.

## Examples

### Single testimonial

```tsx
<TestimonialCard
  quote="This product changed how we work. Setup took minutes."
  authorName="Jane Doe"
  authorRole="CEO, Acme Inc"
  authorImage="/avatars/jane.jpg"
  rating={5}
/>
```

### Testimonial grid

```tsx
<TestimonialGrid>
  <TestimonialCard
    quote="Outstanding support and fast delivery."
    authorName="Alex Smith"
    authorRole="CTO, Globex"
    rating={5}
  />
  <TestimonialCard
    quote="The best investment we made this year."
    authorName="Maria Garcia"
    authorRole="Marketing Lead"
    authorImage="/avatars/maria.jpg"
    rating={4}
  />
  <TestimonialCard
    quote="Simple, elegant, effective."
    authorName="Tom Chen"
  />
</TestimonialGrid>
```

### Without rating

```tsx
<TestimonialCard
  quote="A must-have for any growing team."
  authorName="Sam Lee"
  authorRole="Founder"
/>
```

## Do's and Don'ts

**Do:**
- Use `TestimonialGrid` to wrap 2-4 cards for a balanced layout.
- Include `authorImage` when available for a personal touch.
- Keep quotes concise -- 1-2 sentences.

**Don't:**
- Don't display testimonials without at least an `authorName`.
- Don't use extremely long quotes -- trim them.
- Don't place `TestimonialCard` outside a `TestimonialGrid` unless showing a single featured testimonial.
