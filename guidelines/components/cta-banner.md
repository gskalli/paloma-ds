# CTABanner

## Purpose

`CTABanner` is a full-width call-to-action section with a colored background. Use it near the bottom of a page to drive conversions. It renders a `<section>` element.

## Import

```tsx
import { CTABanner } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'coral' \| 'blue'` | `'coral'` | Background color theme |

## Examples

### Coral CTA (default)

```tsx
<CTABanner>
  <h2>Ready to get started?</h2>
  <p>Join thousands of happy customers today.</p>
  <Button size="lg">Start Free Trial</Button>
</CTABanner>
```

### Blue CTA

```tsx
<CTABanner variant="blue">
  <h2>Need a custom solution?</h2>
  <p>Talk to our sales team for enterprise pricing.</p>
  <ButtonLink href="/contact" variant="outline" size="lg">Contact Sales</ButtonLink>
</CTABanner>
```

### Minimal CTA

```tsx
<CTABanner variant="coral">
  <h2>Don't miss out</h2>
  <Button size="lg">Sign Up Now</Button>
</CTABanner>
```

## Do's and Don'ts

**Do:**
- Place the `CTABanner` near the end of the page, before the footer.
- Use `coral` for primary conversion actions and `blue` for secondary ones.
- Include a clear heading and a single CTA button.

**Don't:**
- Don't use more than one `CTABanner` per page.
- Don't put forms or complex layouts inside the banner -- keep it simple.
- Don't place it directly after another colored section with a similar background; add contrast.
