# PricingCard

## Purpose

`PricingCard` and its sub-components compose a pricing tier. Use `featured` to visually highlight the recommended plan. The sub-components provide consistent structure for plan name, price, feature list, and action button.

## Import

```tsx
import {
  PricingCard,
  PricingPlanName,
  PricingAmount,
  PricingFeatures,
  PricingAction,
} from 'paloma-ds';
```

## Props

### PricingCard

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `featured` | `boolean` | `undefined` | Adds `is-featured` class for visual emphasis |
| `label` | `string` | `undefined` | Sets a `data-label` attribute (e.g., "Most Popular") |

### PricingPlanName

Extends `React.HTMLAttributes<HTMLHeadingElement>`. Renders an `<h3>`. No custom props.

### PricingAmount

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `currency` | `string` | `'$'` | Currency symbol |
| `value` | `string` | *required* | Price value |
| `period` | `string` | `undefined` | Billing period text (e.g., "/month") |
| `originalPrice` | `string` | `undefined` | Struck-through original price for discounts |

### PricingFeatures

Extends `React.HTMLAttributes<HTMLUListElement>`. Renders a `<ul>`. No custom props.

### PricingAction

Extends `React.HTMLAttributes<HTMLDivElement>`. Container for the CTA button. No custom props.

## Examples

### Standard pricing tier

```tsx
<PricingCard>
  <PricingPlanName>Starter</PricingPlanName>
  <PricingAmount value="9" period="/month" />
  <PricingFeatures>
    <li>5 projects</li>
    <li>Basic analytics</li>
    <li>Email support</li>
  </PricingFeatures>
  <PricingAction>
    <Button variant="outline" fullWidth>Choose Starter</Button>
  </PricingAction>
</PricingCard>
```

### Featured plan with discount

```tsx
<PricingCard featured label="Most Popular">
  <PricingPlanName>Pro</PricingPlanName>
  <PricingAmount value="29" period="/month" originalPrice="$49/month" />
  <PricingFeatures>
    <li>Unlimited projects</li>
    <li>Advanced analytics</li>
    <li>Priority support</li>
  </PricingFeatures>
  <PricingAction>
    <Button variant="primary" fullWidth>Choose Pro</Button>
  </PricingAction>
</PricingCard>
```

### Side-by-side pricing

```tsx
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
  <PricingCard>
    <PricingPlanName>Free</PricingPlanName>
    <PricingAmount value="0" />
    <PricingAction><Button variant="outline" fullWidth>Get Started</Button></PricingAction>
  </PricingCard>
  <PricingCard featured label="Best Value">
    <PricingPlanName>Pro</PricingPlanName>
    <PricingAmount value="29" period="/month" />
    <PricingAction><Button fullWidth>Choose Pro</Button></PricingAction>
  </PricingCard>
  <PricingCard>
    <PricingPlanName>Enterprise</PricingPlanName>
    <PricingAmount value="99" period="/month" />
    <PricingAction><Button variant="outline" fullWidth>Contact Sales</Button></PricingAction>
  </PricingCard>
</div>
```

## Do's and Don'ts

**Do:**
- Use `featured` on exactly one plan to guide user choice.
- Use `originalPrice` to show discount savings.
- Keep feature lists to 4-6 items per plan.

**Don't:**
- Don't mark multiple plans as `featured`.
- Don't omit the `PricingAction` -- every plan should have a clear CTA.
- Don't use `PricingCard` outside of a pricing section context.
