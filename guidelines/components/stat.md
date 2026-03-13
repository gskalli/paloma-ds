# Stat & StatGrid

## Purpose

`Stat` displays a single metric with a large value and label. `StatGrid` accepts an array of stats and renders them in a responsive grid. Use for social proof or key metrics sections.

## Import

```tsx
import { Stat, StatGrid } from 'paloma-ds';
```

## Props

### Stat

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | *required* | The metric value (e.g., "10K+") |
| `label` | `string` | *required* | Description of the metric |

### StatGrid

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `stats` | `StatData[]` | *required* | Array of `{ value, label }` objects |

## Examples

### StatGrid

```tsx
<StatGrid
  stats={[
    { value: '10K+', label: 'Happy Customers' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Support' },
    { value: '50+', label: 'Integrations' },
  ]}
/>
```

### Individual Stat

```tsx
<Stat value="4.9/5" label="Average Rating" />
```

### Stats in a section

```tsx
<Section variant="light-blue">
  <h2>Our Impact</h2>
  <StatGrid
    stats={[
      { value: '1M+', label: 'Users Worldwide' },
      { value: '500K', label: 'Projects Created' },
      { value: '150', label: 'Countries' },
    ]}
  />
</Section>
```

## Do's and Don'ts

**Do:**
- Use `StatGrid` for 3-4 stats in a row for visual balance.
- Keep values short and impactful (use abbreviations like "10K+").
- Place stats in a contrasting `Section` to make them stand out.

**Don't:**
- Don't use more than 6 stats in a single grid.
- Don't write long labels -- keep them to 2-3 words.
- Don't use `Stat` for data that changes frequently (use a dashboard component instead).
