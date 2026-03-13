# Card

## Purpose

`Card` is a surface container for grouping related content. Use the companion components `CardHeader`, `CardTitle`, and `CardDescription` for consistent card anatomy. `ContentBlock` is a colored content region for highlighting key information within or outside a card.

## Import

```tsx
import { Card, CardHeader, CardTitle, CardDescription, ContentBlock } from 'paloma-ds';
```

## Props

### Card

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls internal padding and spacing |

### CardHeader / CardTitle / CardDescription

These extend their respective HTML attributes (`div`, `h3`, `p`) and accept only `className` plus standard HTML props. No custom props.

### ContentBlock

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'pink' \| 'blue' \| 'dark'` | `'pink'` | Background color theme |

## Examples

### Standard card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Free Plan</CardTitle>
    <CardDescription>Perfect for getting started</CardDescription>
  </CardHeader>
  <p>Includes 5 projects and basic analytics.</p>
</Card>
```

### Card sizes

```tsx
<Card size="sm">Compact card</Card>
<Card size="lg">Spacious card</Card>
```

### ContentBlock variants

```tsx
<ContentBlock variant="pink">
  <h3>Did you know?</h3>
  <p>95% of customers see results in the first week.</p>
</ContentBlock>

<ContentBlock variant="dark">
  <h3>Pro Tip</h3>
  <p>Combine with the Checklist component for feature lists.</p>
</ContentBlock>
```

## Do's and Don'ts

**Do:**
- Use `CardTitle` and `CardDescription` inside `CardHeader` for consistent typography.
- Match `Card` size to the density of content -- use `sm` for dashboards, `lg` for feature highlights.
- Use `ContentBlock` to visually break up long pages with colored callouts.

**Don't:**
- Don't nest a `Card` inside another `Card`.
- Don't use `ContentBlock` as a page-level section -- use `Section` instead.
- Don't mix multiple `ContentBlock` variants in the same visual row; keep it consistent.
