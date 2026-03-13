# DecorativeBlobs, DecorativeDots, DecorWrapper

## Purpose

Decorative background elements that add visual polish to sections. `DecorativeBlobs` renders colored gradient blobs, `DecorativeDots` renders a dot pattern, and `DecorWrapper` provides a positioning container with `position: relative` for layering decorations behind content.

## Import

```tsx
import { DecorativeBlobs, DecorativeDots, DecorWrapper } from 'paloma-ds';
```

## Props

### DecorativeBlobs

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'coral' \| 'blue'` | `'coral'` | Blob color theme |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Blob size |

### DecorativeDots

Extends `React.HTMLAttributes<HTMLDivElement>`. No custom props. Accepts `className` and `style` for positioning.

### DecorWrapper

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | *required* | Content and decorative elements |

## Examples

### Blob behind content

```tsx
<DecorWrapper>
  <DecorativeBlobs variant="coral" size="lg" style={{ position: 'absolute', top: -40, right: -60 }} />
  <h2>Our Story</h2>
  <p>We started with a simple idea...</p>
</DecorWrapper>
```

### Dots pattern

```tsx
<DecorWrapper>
  <DecorativeDots style={{ position: 'absolute', bottom: 0, left: 0 }} />
  <Card>
    <CardTitle>Feature Highlight</CardTitle>
    <CardDescription>Something special about your product.</CardDescription>
  </Card>
</DecorWrapper>
```

### Combined decorations

```tsx
<DecorWrapper>
  <DecorativeBlobs variant="blue" size="sm" style={{ position: 'absolute', top: 0, left: -20 }} />
  <DecorativeDots style={{ position: 'absolute', bottom: -10, right: 0 }} />
  <Section variant="white">
    <h2>Why Choose Us</h2>
  </Section>
</DecorWrapper>
```

## Do's and Don'ts

**Do:**
- Always wrap decorative elements in a `DecorWrapper` so they layer correctly.
- Use `style` with `position: absolute` to place blobs and dots.
- Use sparingly -- one or two decorations per section.

**Don't:**
- Don't overuse decorations -- too many blobs make the page feel cluttered.
- Don't let decorations obscure text or interactive elements.
- Don't use decorations without a `DecorWrapper` -- they need the positioning context.
