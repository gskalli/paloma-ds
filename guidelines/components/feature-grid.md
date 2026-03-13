# FeatureGrid & FeatureCard

## Purpose

`FeatureCard` displays a single feature with an optional icon, title, and description. `FeatureGrid` provides a responsive grid layout for arranging multiple feature cards. Use the `dark` prop on `FeatureCard` for dark-themed sections.

## Import

```tsx
import { FeatureGrid, FeatureCard } from 'paloma-ds';
```

## Props

### FeatureCard

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `React.ReactNode` | `undefined` | Icon or emoji rendered above the title |
| `title` | `string` | *required* | Feature heading |
| `description` | `string` | *required* | Brief explanation |
| `dark` | `boolean` | `undefined` | Applies dark variant styling (`feature-card-dark`) |

### FeatureGrid

Extends `React.HTMLAttributes<HTMLDivElement>`. No custom props. Provides grid layout.

## Examples

### Standard feature grid

```tsx
<FeatureGrid>
  <FeatureCard
    icon={<span>⚡</span>}
    title="Fast Performance"
    description="Optimized for speed with lazy loading and code splitting."
  />
  <FeatureCard
    icon={<span>🔒</span>}
    title="Secure by Default"
    description="Built-in HTTPS, CSRF protection, and input sanitization."
  />
  <FeatureCard
    icon={<span>📱</span>}
    title="Responsive Design"
    description="Looks great on every device, from mobile to desktop."
  />
</FeatureGrid>
```

### Dark variant for blue/dark sections

```tsx
<Section variant="blue">
  <FeatureGrid>
    <FeatureCard dark title="Analytics" description="Real-time insights into user behavior." />
    <FeatureCard dark title="Integrations" description="Connect with 100+ tools." />
    <FeatureCard dark title="API Access" description="Full REST and GraphQL API." />
  </FeatureGrid>
</Section>
```

### Without icons

```tsx
<FeatureGrid>
  <FeatureCard title="Easy Setup" description="Get started in under 5 minutes." />
  <FeatureCard title="24/7 Support" description="Our team is always here to help." />
</FeatureGrid>
```

## Do's and Don'ts

**Do:**
- Use 3 or 6 feature cards per grid for the best visual balance.
- Use `dark` when placing cards on a dark or blue `Section`.
- Keep descriptions to 1-2 sentences.

**Don't:**
- Don't mix `dark` and non-dark cards in the same grid.
- Don't use `FeatureCard` for long-form content -- keep it brief.
- Don't use `FeatureGrid` with only one card -- just use the card directly.
