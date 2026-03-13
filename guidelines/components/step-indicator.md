# StepIndicator

## Purpose

`StepIndicator` displays a numbered sequence of steps to explain a process or workflow. Each step has a title and description. Use it for onboarding flows, how-it-works sections, or setup guides.

## Import

```tsx
import { StepIndicator } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `steps` | `Step[]` | *required* | Array of step objects |

### Step object

| Property | Type | Description |
|----------|------|-------------|
| `title` | `string` | Step heading |
| `description` | `string` | Brief explanation of the step |

## Examples

### How it works

```tsx
<StepIndicator
  steps={[
    { title: 'Sign Up', description: 'Create your free account in under a minute.' },
    { title: 'Customize', description: 'Pick a template and add your content.' },
    { title: 'Launch', description: 'Publish your site and start getting traffic.' },
  ]}
/>
```

### Two-step process

```tsx
<StepIndicator
  steps={[
    { title: 'Order Online', description: 'Browse products and add to cart.' },
    { title: 'Get It Delivered', description: 'Free delivery within 2 business days.' },
  ]}
/>
```

## Do's and Don'ts

**Do:**
- Keep step titles short (2-4 words).
- Use 3-5 steps for the best visual balance.
- Place inside a `Section` with a heading like "How It Works".

**Don't:**
- Don't use more than 6 steps -- simplify the process or break it into phases.
- Don't write long descriptions -- one sentence per step is ideal.
- Don't use this for a checklist or feature list -- use `Checklist` or `FeatureGrid` instead.
