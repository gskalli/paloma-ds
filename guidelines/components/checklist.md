# Checklist

## Purpose

`Checklist` renders a styled list of items with checkmarks. Use it to display feature lists, benefits, or included items. The variant controls the check icon color.

## Import

```tsx
import { Checklist } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLUListElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `string[]` | *required* | Array of list item strings |
| `variant` | `'default' \| 'coral' \| 'blue'` | `'default'` | Color of the checkmarks |

## Examples

### Default checklist

```tsx
<Checklist
  items={[
    'Unlimited projects',
    'Priority support',
    'Custom domain',
    'Advanced analytics',
  ]}
/>
```

### Coral variant

```tsx
<Checklist
  variant="coral"
  items={[
    'Free shipping',
    '30-day returns',
    '1-year warranty',
  ]}
/>
```

### Blue variant inside a card

```tsx
<Card>
  <CardTitle>What's included</CardTitle>
  <Checklist
    variant="blue"
    items={[
      'Access to all templates',
      'Community support',
      'Weekly updates',
    ]}
  />
</Card>
```

## Do's and Don'ts

**Do:**
- Use `Checklist` inside pricing cards or feature sections.
- Keep items to short phrases (not full sentences).
- Match the variant color to the surrounding theme (e.g., `blue` in a blue section).

**Don't:**
- Don't use `Checklist` for ordered steps -- use `StepIndicator` instead.
- Don't put more than 8 items in a single checklist.
- Don't use it for navigation or links -- it is a display-only list.
