# Tooltip

## Purpose

`Tooltip` shows a small popup with additional information when the user hovers over or focuses on the trigger element. Use it for supplementary hints that don't need to be visible at all times.

## Import

```tsx
import { Tooltip } from 'paloma-ds';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `React.ReactNode` | *required* | Content displayed inside the tooltip popup |
| `children` | `React.ReactElement` | *required* | The trigger element |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Placement of the tooltip relative to the trigger |

## Examples

### Basic tooltip

```tsx
<Tooltip content="Copy to clipboard">
  <button>Copy</button>
</Tooltip>
```

### Position variants

```tsx
<Tooltip content="Above" position="top"><button>Top</button></Tooltip>
<Tooltip content="Below" position="bottom"><button>Bottom</button></Tooltip>
<Tooltip content="Left side" position="left"><button>Left</button></Tooltip>
<Tooltip content="Right side" position="right"><button>Right</button></Tooltip>
```

### Rich tooltip content

```tsx
<Tooltip content={<span><strong>Pro tip:</strong> Use keyboard shortcuts for faster navigation</span>}>
  <button>Help</button>
</Tooltip>
```

## Do's and Don'ts

**Do:**
- Use `top` (default) for most cases -- it is the most expected position.
- Keep tooltip text short -- a few words or one sentence.
- Use tooltips for non-essential information that enhances understanding.

**Don't:**
- Don't put interactive elements (links, buttons) inside a tooltip -- they are not keyboard-accessible.
- Don't use tooltips for critical information that users must see.
- Don't use tooltips on touch-only devices for essential functionality (hover is not available).
