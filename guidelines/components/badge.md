# Badge

## Purpose

`Badge` is a small inline label used to highlight status, category, or metadata. Use it alongside headings, cards, or list items to draw attention to key attributes.

## Import

```tsx
import { Badge } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLSpanElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'blue' \| 'coral' \| 'success' \| 'warning' \| 'error'` | `'blue'` | Color theme |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls font size and padding |

## Examples

### Variants

```tsx
<Badge variant="blue">New</Badge>
<Badge variant="coral">Sale</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Expired</Badge>
```

### Sizes

```tsx
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

### Badge in context

```tsx
<CardHeader>
  <CardTitle>
    Enterprise Plan <Badge variant="coral" size="sm">Popular</Badge>
  </CardTitle>
</CardHeader>
```

## Do's and Don'ts

**Do:**
- Use semantic variants (`success`, `warning`, `error`) to convey status.
- Keep badge text short -- one or two words.
- Use `sm` size when placing badges inline with body text.

**Don't:**
- Don't use badges for long descriptive text -- use a callout or `ContentBlock` instead.
- Don't stack more than two badges next to each other; it clutters the UI.
- Don't rely on color alone to convey meaning -- the text should also be descriptive.
