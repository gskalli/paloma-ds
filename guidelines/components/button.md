# Button

## Purpose

`Button` renders a styled `<button>` element. `ButtonLink` renders a styled `<a>` element with identical visual options. Use `Button` for actions and `ButtonLink` for navigation that should look like a button.

## Import

```tsx
import { Button, ButtonLink } from 'paloma-ds';
```

## Props

### Button

Extends `React.ButtonHTMLAttributes<HTMLButtonElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'blue' \| 'outline' \| 'ghost'` | `'primary'` | Visual style of the button |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls padding and font size |
| `fullWidth` | `boolean` | `undefined` | When truthy, the button stretches to fill its container |

### ButtonLink

Extends `React.AnchorHTMLAttributes<HTMLAnchorElement>`. Same custom props as `Button`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'blue' \| 'outline' \| 'ghost'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls padding and font size |
| `fullWidth` | `boolean` | `undefined` | Stretches to fill container |

## Examples

### Basic variants

```tsx
<Button variant="primary">Get Started</Button>
<Button variant="blue">Learn More</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost">Skip</Button>
```

### Sizes and full width

```tsx
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button fullWidth>Full-Width Button</Button>
```

### ButtonLink for navigation

```tsx
<ButtonLink href="/pricing" variant="blue" size="lg">
  View Pricing
</ButtonLink>
```

## Do's and Don'ts

**Do:**
- Use `primary` for the main call-to-action on a page.
- Use `outline` or `ghost` for secondary actions to create visual hierarchy.
- Use `ButtonLink` when the action navigates to a new URL.
- Pair a `primary` button with an `outline` or `ghost` button for dual-action layouts.

**Don't:**
- Don't place two `primary` buttons side by side -- pick one primary and one secondary.
- Don't use `ButtonLink` for actions that don't navigate (use `Button` instead).
- Don't set `fullWidth` on buttons inside narrow containers where it would look odd.
- Don't override the `className` to replicate an existing variant -- use the `variant` prop.
