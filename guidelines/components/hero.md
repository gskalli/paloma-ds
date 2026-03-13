# Hero

## Purpose

Hero sections are the first thing users see on a page. Paloma offers two layouts:

- **HeroSplit** -- text on one side, image on the other. Best for product pages and landing pages with a key visual.
- **HeroCentered** -- centered text with optional action buttons below. Best for simple, text-focused landing pages.

## Import

```tsx
import { HeroSplit, HeroCentered } from 'paloma-ds';
```

## Props

### HeroSplit

Extends `React.HTMLAttributes<HTMLElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | *required* | Text content (headline, subheading, CTAs) |
| `image` | `React.ReactNode` | *required* | Image or media element displayed alongside content |

### HeroCentered

Extends `React.HTMLAttributes<HTMLElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | *required* | Main content (headline, description) |
| `actions` | `React.ReactNode` | `undefined` | Rendered in a separate `hero-actions` container below the content |

## Examples

### Split hero with image

```tsx
<HeroSplit image={<img src="/hero.jpg" alt="Product screenshot" />}>
  <h1>Build Beautiful Landing Pages</h1>
  <p>Ship faster with pre-built components.</p>
  <Button size="lg">Get Started</Button>
</HeroSplit>
```

### Centered hero with actions

```tsx
<HeroCentered
  actions={
    <>
      <Button size="lg">Start Free Trial</Button>
      <ButtonLink href="/demo" variant="outline" size="lg">Watch Demo</ButtonLink>
    </>
  }
>
  <h1>The Design System for Startups</h1>
  <p>Everything you need to launch your next product.</p>
</HeroCentered>
```

### Minimal centered hero

```tsx
<HeroCentered>
  <h1>Coming Soon</h1>
  <p>We are working on something exciting.</p>
</HeroCentered>
```

## Do's and Don'ts

**Do:**
- Use `HeroSplit` when you have a strong visual (product photo, illustration, screenshot).
- Use `HeroCentered` for announcement pages or when the message is the hero.
- Pass CTA buttons through the `actions` prop on `HeroCentered` for proper spacing.

**Don't:**
- Don't use both hero types on the same page.
- Don't put complex layouts (grids, forms) inside the hero -- keep it focused on one message.
- Don't omit the `image` prop on `HeroSplit` -- use `HeroCentered` instead if you have no image.
