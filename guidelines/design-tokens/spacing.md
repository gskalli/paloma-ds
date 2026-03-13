# Spacing, Radius, Shadow & Layout Tokens

Spacing scale, border radii, shadow levels, breakpoints, and container widths for the Paloma Design System.

---

## Spacing Scale

A consistent 4px base unit. Use these tokens instead of arbitrary pixel values.

| Token | Value | Common Usage |
|---|---|---|
| **space-1** | 4px | Tight inner gaps (icon-to-label spacing). |
| **space-2** | 8px | Compact padding (badges, small chips). |
| **space-3** | 12px | Default inner padding for small elements. |
| **space-4** | 16px | Standard padding inside cards and inputs. |
| **space-5** | 20px | Comfortable padding; gap between related items. |
| **space-6** | 24px | Section inner padding (mobile). |
| **space-8** | 32px | Gap between content blocks. |
| **space-10** | 40px | Section inner padding (desktop). |
| **space-12** | 48px | Large vertical spacing between sections. |
| **space-16** | 64px | Extra-large vertical spacing; hero top/bottom padding. |

## Border Radius

| Token | Value | Usage |
|---|---|---|
| **sm** | 4px | Subtle rounding (badges, tooltips). |
| **md** | 6px | Checkboxes, small interactive elements. |
| **lg** | 8px | Inputs, selects, form elements. |
| **xl** | 20px | Inner content blocks, prominent rounding. |
| **2xl** | 24px | Cards, featured cards, image containers. |
| **pill** | 300px | Fully rounded buttons and tags. Default for all buttons. |
| **full** | 9999px | Perfect circle (avatars, icon containers). |

## Shadows

| Token | Effect | Usage |
|---|---|---|
| **sm** | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift for flat cards. |
| **md** | `0 4px 6px rgba(0,0,0,0.07)` | Default card shadow. Interactive card hover state. |
| **lg** | `0 10px 15px rgba(0,0,0,0.1)` | Elevated elements (dropdowns, modals, popovers). |

## Breakpoints

Mobile-first. Styles apply from the breakpoint upward.

| Token | Min-Width | Target |
|---|---|---|
| **sm** | 640px | Large phones / small tablets. |
| **md** | 768px | Tablets. |
| **lg** | 1024px | Laptops / small desktops. |
| **xl** | 1280px | Large desktops. |

## Container Max-Widths

Use these to constrain content width within sections.

| Token | Max-Width | Usage |
|---|---|---|
| **narrow** | 576px | Narrow content columns (forms, single-column text). |
| **content** | 896px | Default content width (articles, feature grids). |
| **page** | 1024px | Full page-width constraint (navigation, wide layouts). |
