# ProductDisplay

## Purpose

`ProductDisplay` is a product hero section that combines an image, product details, pricing, and an optional badge. Use it as the primary display on a product detail page.

## Import

```tsx
import { ProductDisplay } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `image` | `React.ReactNode` | *required* | Product image or media |
| `badge` | `string` | `undefined` | Overlay badge text (e.g., "Best Seller") |
| `name` | `string` | *required* | Product name (rendered as `<h1>`) |
| `rating` | `React.ReactNode` | `undefined` | Rating component (e.g., `<StarRating />`) |
| `description` | `string` | *required* | Product description |
| `currentPrice` | `string` | *required* | Current price text |
| `originalPrice` | `string` | `undefined` | Struck-through original price |
| `saveText` | `string` | `undefined` | Savings callout (e.g., "Save 20%") |
| `children` | `React.ReactNode` | `undefined` | Additional content below the price (buttons, options, etc.) |

## Examples

### Full product display

```tsx
<ProductDisplay
  image={<img src="/products/serum.jpg" alt="Vitamin C Serum" />}
  badge="Best Seller"
  name="Vitamin C Brightening Serum"
  rating={<StarRating value={4.8} count={2340} />}
  description="A powerful antioxidant serum that brightens and evens skin tone."
  currentPrice="$29.99"
  originalPrice="$39.99"
  saveText="Save 25%"
>
  <Button size="lg" fullWidth>Add to Cart</Button>
</ProductDisplay>
```

### Minimal product display

```tsx
<ProductDisplay
  image={<img src="/products/cream.jpg" alt="Face Cream" />}
  name="Daily Moisturizer"
  description="Lightweight hydration for all skin types."
  currentPrice="$19.99"
>
  <Button fullWidth>Buy Now</Button>
</ProductDisplay>
```

### With checklist

```tsx
<ProductDisplay
  image={<img src="/products/kit.jpg" alt="Starter Kit" />}
  name="Skincare Starter Kit"
  description="Everything you need for a complete routine."
  currentPrice="$49.99"
  originalPrice="$69.99"
  saveText="Save $20"
>
  <Checklist variant="coral" items={['Cleanser', 'Toner', 'Moisturizer', 'Sunscreen']} />
  <Button size="lg" fullWidth>Add to Cart</Button>
</ProductDisplay>
```

## Do's and Don'ts

**Do:**
- Use `StarRating` for the `rating` prop for consistency.
- Provide `originalPrice` and `saveText` together to highlight discounts.
- Add action buttons or forms as `children`.

**Don't:**
- Don't use more than one `ProductDisplay` per page.
- Don't pass plain text as `image` -- always use an `<img>` or media element.
- Don't omit the `description` -- it is a required prop.
