# Component Overview

This file lists every component in Paloma Design System, grouped by purpose. Use the decision tree at the bottom to quickly pick the right component.

---

## Layout & Structure

| Component | Purpose |
|---|---|
| **Section** | Full-width colored band that wraps page sections. Use the `variant` prop (`white`, `light-blue`, `light-pink`, `blue`, `muted`) to set the background. |
| **Navigation** | Site header with logo, navigation links, and optional CTA button. |
| **AnnouncementBar** | Thin banner pinned to the top of the page for promotions or alerts. |

## Hero & Landing

| Component | Purpose |
|---|---|
| **HeroSplit** | Two-column hero: text/CTA on one side, image on the other. Best for landing pages. |
| **HeroCentered** | Single-column centered hero with headline, subtext, and CTA. Best when no hero image is needed. |
| **CTABanner** | Full-width call-to-action band with headline, body text, and button. Use between content sections to drive conversion. |

## Content

| Component | Purpose |
|---|---|
| **Card** | Generic container with optional image, title, body, and footer. Use for any boxed content. |
| **FeatureGrid** | Grid wrapper for FeatureCard items. |
| **FeatureCard** | Icon + heading + description block. Use inside FeatureGrid to highlight product features or benefits. |
| **StepIndicator** | Numbered step sequence. Use to explain a process (e.g., "How It Works"). |
| **Checklist** | List of items with checkmark icons. Use for benefit lists or feature comparisons. |

## Commerce

| Component | Purpose |
|---|---|
| **PricingCard** | Pricing tier card with plan name, price, feature list, and CTA. Use multiple side-by-side for plan comparison. |
| **ProductDisplay** | Product page hero with image, name, description, price, and add-to-cart CTA. |
| **StatGrid** | Grid wrapper for Stat items. |
| **Stat** | Single metric display (number + label). Use inside StatGrid for key figures. |

## Social Proof

| Component | Purpose |
|---|---|
| **StarRating** | Inline star icons (1–5) with optional count label. |
| **RatingBreakdown** | Detailed rating display with average score, star distribution bars, and total review count. |
| **TestimonialCard** | Single customer quote with name, avatar, and optional role. |
| **TestimonialGrid** | Grid wrapper for TestimonialCard items. |
| **TrustBar** | Horizontal row of partner/press logos. Use for "As seen in" or "Trusted by" sections. |
| **ExpertCard** | Doctor or expert endorsement card with photo, name, credentials, and quote. |

## Form

| Component | Purpose |
|---|---|
| **Input** | Text input field with label, placeholder, and validation states. |
| **Select** | Dropdown select with label and options. |
| **Textarea** | Multi-line text input with label. |
| **Checkbox** | Checkbox with label text. |

## UI Primitives

| Component | Purpose |
|---|---|
| **Button** | Primary interactive element. Variants: `primary` (coral), `secondary` (outlined), `ghost`. |
| **ButtonLink** | Anchor styled as a Button. Use when the CTA navigates to a URL. |
| **Badge** | Small label/tag for status or category. |
| **ProgressBar** | Horizontal progress indicator. |
| **Tooltip** | Contextual popup on hover or focus. |

## Decorative

| Component | Purpose |
|---|---|
| **DecorativeBlobs** | Organic blob shapes for background decoration. |
| **DecorativeDots** | Dot-grid pattern for background decoration. |
| **DecorWrapper** | Wrapper that positions decorative elements around its children. |

---

## Decision Tree

Use this to pick the right component quickly:

- **Need a full-width colored section wrapper?** → `Section`
- **Need a site header with navigation?** → `Navigation`
- **Need a top-of-page announcement?** → `AnnouncementBar`
- **Need a hero with an image?** → `HeroSplit`
- **Need a hero without an image?** → `HeroCentered`
- **Need a call-to-action section between content?** → `CTABanner`
- **Need a generic content box?** → `Card`
- **Need to showcase features with icons?** → `FeatureGrid` + `FeatureCard`
- **Need to show a process or steps?** → `StepIndicator`
- **Need a benefit/feature checklist?** → `Checklist`
- **Need pricing comparison?** → `PricingCard` (one per tier)
- **Need a product detail display?** → `ProductDisplay`
- **Need to display key metrics?** → `StatGrid` + `Stat`
- **Need star ratings inline?** → `StarRating`
- **Need a detailed rating breakdown?** → `RatingBreakdown`
- **Need customer testimonials?** → `TestimonialGrid` + `TestimonialCard`
- **Need a logo/trust bar?** → `TrustBar`
- **Need a doctor or expert endorsement?** → `ExpertCard`
- **Need a form field?** → `Input`, `Select`, `Textarea`, or `Checkbox`
- **Need a clickable action?** → `Button` (in-page action) or `ButtonLink` (navigates to URL)
- **Need a status tag?** → `Badge`
- **Need a progress indicator?** → `ProgressBar`
- **Need background decoration?** → `DecorWrapper` with `DecorativeBlobs` or `DecorativeDots`
