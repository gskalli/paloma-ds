# StarRating & RatingBreakdown

## Purpose

`StarRating` renders a 5-star rating display with an optional numeric value and review count. `RatingBreakdown` shows a detailed bar-chart breakdown of ratings by star level. Use them together for product review sections.

## Import

```tsx
import { StarRating, RatingBreakdown } from 'paloma-ds';
```

## Props

### StarRating

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | *required* | Rating value (0-5). Rounded for star fill. |
| `count` | `number` | `undefined` | Number of reviews. Displayed as "(N reviews)". |
| `showValue` | `boolean` | `true` | Whether to show the numeric value next to stars |

### RatingBreakdown

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `ratings` | `RatingRow[]` | *required* | Array of per-star-level data |
| `average` | `number` | *required* | Overall average rating |
| `totalReviews` | `number \| string` | *required* | Total review count |

### RatingRow object

| Property | Type | Description |
|----------|------|-------------|
| `stars` | `number` | Star level (1-5) |
| `percentage` | `number` | Percentage of reviews at this level |

## Examples

### Inline star rating

```tsx
<StarRating value={4.5} count={1234} />
```

### Stars without value

```tsx
<StarRating value={3} showValue={false} />
```

### Full rating breakdown

```tsx
<RatingBreakdown
  average={4.5}
  totalReviews={2048}
  ratings={[
    { stars: 5, percentage: 68 },
    { stars: 4, percentage: 20 },
    { stars: 3, percentage: 7 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 2 },
  ]}
/>
```

## Do's and Don'ts

**Do:**
- Pair `StarRating` with `RatingBreakdown` on product detail pages.
- Use `StarRating` alone for compact displays (cards, lists).
- Order `ratings` from 5 stars down to 1 star.

**Don't:**
- Don't use `StarRating` for input -- it is display-only.
- Don't fabricate review counts; show real data.
- Don't hide `showValue` when the context lacks other rating context.
