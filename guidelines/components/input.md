# Input, Select, Textarea, Checkbox

## Purpose

Form primitives for collecting user data. Each component supports a `label` prop that automatically wires up accessible `<label>` / `htmlFor` associations. `Input`, `Select`, and `Textarea` support an `error` state for validation feedback.

## Import

```tsx
import { Input, Select, Textarea, Checkbox } from 'paloma-ds';
```

## Props

### Input

Extends `React.InputHTMLAttributes<HTMLInputElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Renders a `<label>` above the input |
| `error` | `boolean` | `undefined` | Applies error styling (`is-error` class) |

### Select

Extends `React.SelectHTMLAttributes<HTMLSelectElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Renders a `<label>` above the select |
| `error` | `boolean` | `undefined` | Applies error styling |

### Textarea

Extends `React.TextareaHTMLAttributes<HTMLTextAreaElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Renders a `<label>` above the textarea |
| `error` | `boolean` | `undefined` | Applies error styling |

### Checkbox

Extends `React.InputHTMLAttributes<HTMLInputElement>` (without `type`).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Renders an inline label next to the checkbox |

## Examples

### Basic form fields

```tsx
<Input label="Email" type="email" placeholder="you@example.com" />
<Textarea label="Message" rows={4} placeholder="Tell us more..." />
<Select label="Plan">
  <option value="free">Free</option>
  <option value="pro">Pro</option>
</Select>
<Checkbox label="I agree to the terms" />
```

### Error state

```tsx
<Input label="Email" error placeholder="you@example.com" />
<Select label="Country" error>
  <option value="">Select a country</option>
</Select>
```

### Without labels

```tsx
<Input placeholder="Search..." />
<Checkbox />
```

## Do's and Don'ts

**Do:**
- Always provide a `label` for accessibility unless the field has a visible label rendered separately.
- Use the `error` prop together with an error message below the field.
- Use `Textarea` for multi-line input and `Input` for single-line.

**Don't:**
- Don't use `Textarea` when a single-line `Input` would suffice.
- Don't set `error` without explaining the error to the user.
- Don't wrap `Checkbox` in an additional `<label>` -- the component handles it internally when `label` is provided.
