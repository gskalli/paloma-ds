# ExpertCard

## Purpose

`ExpertCard` displays an expert endorsement with their photo, name, credentials, and a pull quote. Use it to add authority and trust to product or service pages.

## Import

```tsx
import { ExpertCard } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | *required* | Expert's name |
| `credentials` | `string` | *required* | Title, degrees, or affiliation |
| `quote` | `string` | *required* | Expert endorsement quote |
| `image` | `string` | `undefined` | Photo URL |

## Examples

### With photo

```tsx
<ExpertCard
  name="Dr. Sarah Chen"
  credentials="Board-Certified Dermatologist, MD"
  quote="This formulation uses clinically proven ingredients at effective concentrations."
  image="/experts/sarah.jpg"
/>
```

### Without photo

```tsx
<ExpertCard
  name="Prof. James Wright"
  credentials="PhD, Nutritional Science"
  quote="The research behind this product is solid and well-documented."
/>
```

### Inside a section

```tsx
<Section variant="light-pink">
  <h2>Expert Approved</h2>
  <ExpertCard
    name="Dr. Maria Lopez"
    credentials="Clinical Psychologist"
    quote="An evidence-based approach to stress management."
    image="/experts/maria.jpg"
  />
</Section>
```

## Do's and Don'ts

**Do:**
- Include real credentials to establish authority.
- Keep quotes to 1-2 sentences.
- Use a professional headshot for the image.

**Don't:**
- Don't fabricate expert endorsements.
- Don't use `ExpertCard` for customer testimonials -- use `TestimonialCard` instead.
- Don't display more than 2-3 expert cards on a single page.
