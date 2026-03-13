# ProgressBar

## Purpose

`ProgressBar` displays a horizontal bar indicating progress or completion percentage. Includes an accessible `progressbar` ARIA role. Use it for loading states, goal tracking, or survey progress.

## Import

```tsx
import { ProgressBar } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | *required* | Progress percentage (0-100). Clamped automatically. |
| `label` | `string` | `undefined` | Text label shown above the bar |
| `showValue` | `boolean` | `undefined` | Shows the percentage value above the bar |
| `color` | `'teal' \| 'blue' \| 'coral' \| 'amber' \| 'red'` | `'teal'` | Fill color |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Track height |

## Examples

### Basic progress bar

```tsx
<ProgressBar value={65} label="Profile Completion" showValue />
```

### Color variants

```tsx
<ProgressBar value={90} color="teal" label="Storage" showValue />
<ProgressBar value={50} color="blue" label="Upload" showValue />
<ProgressBar value={25} color="coral" label="Goal" showValue />
<ProgressBar value={10} color="red" label="Quota" showValue />
```

### Sizes

```tsx
<ProgressBar value={75} size="sm" />
<ProgressBar value={75} size="md" />
<ProgressBar value={75} size="lg" />
```

## Do's and Don'ts

**Do:**
- Use `showValue` when the exact percentage is meaningful to the user.
- Use semantic colors (`red` for warnings, `teal` for healthy).
- Provide a `label` for accessibility (it is used as `aria-label`).

**Don't:**
- Don't animate the value rapidly -- it is a display component, not a loading spinner.
- Don't use it for navigation progress -- use `StepIndicator` for multi-step flows.
- Don't pass values outside 0-100 (they are clamped, but the intent should be clear).
