# Paloma Design System — Rules for Figma-to-Code Integration

## Overview

This is the **Paloma Health Design System** — a healthcare-focused, stack-agnostic design system used across all Paloma Health products. It provides CSS custom properties (tokens), a Tailwind preset, and a full component library. The system is designed for a clean, trustworthy healthcare aesthetic with warm coral accents on a cool navy base.

**Figma file:** `Paloma-Design-System` (file key: `lkgm2pdsOlVcmVZ6QV0JJL`)

### Figma Pages
| Page | Node ID | Contents |
|---|---|---|
| **Foundations** | `0:1` | Color palette, typography, spacing, border radius, buttons, illustrations, icons, UI illustrations, hero illustrations, molecular graphics, logos |
| **Backgrounds** | `1:5236` | Decorative background compositions with blobs, testimonial card layout |
| **Design Templates** | `1:12` | Carousels, social media ads, marketing materials, presentation slides, email templates |

### Project Files
| File | Purpose |
|---|---|
| `design-system.css` | Full CSS reference with tokens, base styles, and all components |
| `tailwind.preset.js` | Drop-in Tailwind preset for any Tailwind project |
| `DESIGN-SYSTEM.md` | Full documentation with usage examples |
| `*.png` | Visual reference screenshots (homepage, membership, kit page, vitamin page) |

---

## 1. Design Tokens (from Figma Foundations page)

The Figma file is the **source of truth**. CSS tokens in `design-system.css` and Tailwind mappings in `tailwind.preset.js` should be kept in sync.

### Colors — Brand Palette (Figma-Authoritative)

| Figma Name | Figma Hex | CSS Token | Tailwind | Usage |
|---|---|---|---|---|
| Primary Navy | `#354E79` | `--color-blue` | `paloma-blue` | Primary — headings, nav, body text |
| Navy Dark | `#173461` | `--color-blue-dark` | `paloma-blue-dark` | Hover/pressed state, dark sections |
| Navy Light | `#5778B1` | `--color-navy-light` | `paloma-navy-light` | Lighter navy accent |
| Coral | `#FB897B` | `--color-coral` | `paloma-coral` | Accent — CTA buttons, highlights |
| Coral Light | `#FCE3D9` | `--color-coral-light` | `paloma-coral-light` | Soft coral backgrounds |
| Coral Pale | `#FFF7F4` | `--color-light-pink` | `paloma-light-pink` | Softest background tint |
| BG Blue Light | `#DCE5F8` | `--color-light-blue` | `paloma-light-blue` | Borders, light backgrounds |
| BG Lavender | `#F0EEF9` | `--color-lavender` | `paloma-lavender` | Soft purple-tinted background |

**NOTE:** The CSS file has slightly different hex values in some cases (e.g., `#344f79` vs Figma's `#354E79`). When implementing from Figma, use the Figma hex values. The differences are subtle but the Figma file is authoritative.

### Colors — Semantic

| Token | Value | Usage |
|---|---|---|
| `--color-success` | `#14b8a6` | Confirmations, active states, form focus rings |
| `--color-warning` | `#f59e0b` | Caution indicators |
| `--color-error` | `#ef4444` | Validation errors, destructive actions |
| `--color-info` | `#3b82f6` | Informational highlights |

### Colors — Neutrals (Slate scale)

`--color-slate-50` (#f8fafc) through `--color-slate-700` (#334155). Use for muted backgrounds, borders, and secondary text — **never use raw grays**, always use the slate palette.

### Background/Foreground Aliases

| Token | Maps To | Usage |
|---|---|---|
| `--fg-primary` | Primary Navy | All primary text — NOT black |
| `--fg-secondary` | 60% opacity navy | Supporting/secondary text |
| `--fg-tertiary` | 50% opacity navy | Least prominent text |
| `--fg-muted` | 70% opacity navy | Subtle but readable |
| `--bg-muted` | slate-50 | Muted section backgrounds |
| `--bg-accent-soft` | Coral Pale | Soft accent backgrounds |
| `--bg-accent-blue` | BG Blue Light | Blue accent backgrounds |

**CRITICAL: Text color is ALWAYS a shade of navy (#354E79), never black or gray. This is a core brand rule.**

---

## 2. Typography (from Figma Foundations page)

### Fonts
- **Display & H1:** Playfair Display (serif), Bold 700
- **H2:** Poppins (sans-serif), Bold 700
- **H3:** Poppins (sans-serif), SemiBold 600
- **Body & UI:** Poppins (sans-serif), weights: 300 (light), 400 (regular), 500 (medium), 600 (semibold)

**IMPORTANT:** Only Display and H1 use Playfair Display. H2 and H3 use Poppins per the Figma spec.

### Loading Fonts

**Google Fonts (HTML):**
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Next.js (App Router):**
```tsx
import { Playfair_Display, Poppins } from 'next/font/google';
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['700'], variable: '--font-heading' });
const poppins = Poppins({ subsets: ['latin'], weight: ['300','400','500','600','700'], variable: '--font-body' });
// Apply: <body className={`${playfair.variable} ${poppins.variable}`}>
```

**Tailwind classes:** `font-heading` (Playfair), `font-body` (Poppins)

### Type Scale (Figma-Authoritative)

| Role | Figma Spec | Size | Font | Weight |
|---|---|---|---|---|
| Display / Hero | Playfair Display Bold | **60px** | Playfair Display | 700 |
| H1 | Playfair Display Bold | **40px** | Playfair Display | 700 |
| H2 | Poppins Bold | **28px** | Poppins | 700 |
| H3 | Poppins SemiBold | **20px** | Poppins | 600 |
| Body | Poppins Regular | 16px | Poppins | 400 |
| Caption / Small | Poppins Regular | 12px | Poppins | 400 |

### CSS Token Mapping

| Role | CSS Token | Tailwind |
|---|---|---|
| Display | `--text-5xl` (3.75rem/60px) | `text-display` |
| H1 | `--text-4xl` (2.5rem/40px) | `text-h1` |
| H2 | `--text-3xl` (1.75rem/28px) | `text-h2` |
| H3 | `--text-xl` (1.25rem/20px) | `text-h3` |
| H4 | `--text-lg` (1.125rem/18px) | `text-h4` |
| Body | `--text-base` (1rem/16px) | `text-body` |
| Body small | `--text-sm` (0.875rem/14px) | `text-body-sm` |
| Caption | `--text-xs` (0.75rem/12px) | `text-caption` |

**NOTE:** The CSS tokens match the Figma spec.

### Responsive Scaling
- Display: scales up to 60px on desktop (Figma spec)
- H1: 36px mobile → 40-48px desktop
- H2: 28px (Figma) — use across breakpoints

### Overline/Eyebrow
Poppins, 12px, semibold 600, uppercase, wide tracking, coral color. Class: `.overline`

---

## 3. Spacing

Uses a consistent 4px-base scale via `--space-{n}` tokens:

| Token | Value | Common Use |
|---|---|---|
| `--space-1` | 4px | Tight gaps, icon padding |
| `--space-2` | 8px | Inline gaps, small padding |
| `--space-3` | 12px | Small component padding |
| `--space-4` | 16px | Default gap, card padding (sm) |
| `--space-5` | 20px | Medium gaps |
| `--space-6` | 24px | Card padding (md), section gaps |
| `--space-8` | 32px | Card padding (lg), section spacing |
| `--space-10` | 40px | Large component spacing |
| `--space-12` | 48px | Section vertical padding |
| `--space-16` | 64px | Large section padding |
| `--space-20` | 80px | Major section spacing |
| `--space-24` | 96px | Hero section padding |

---

## 4. Border Radius (Figma-Authoritative)

| Figma Name | Figma Value | CSS Token | Usage |
|---|---|---|---|
| sm | 4px | `--radius-sm` | Small badges |
| md | 8px | `--radius-md` | Checkboxes, small elements |
| lg | 12px | `--radius-lg` | Inputs, selects |
| xl | **20px** | `--radius-xl` | Inner content blocks |
| 2xl | **24px** | `--radius-2xl` | Cards |
| pill | **300px** | `--radius-pill` | **ALL buttons** |
| full | 9999px | `--radius-full` | Circular badges, avatars |

**NOTE:** The Figma and CSS values are now in sync.

**CRITICAL: All buttons MUST use pill shape. This is non-negotiable.**

---

## 5. Shadows

| Token | Tailwind | Usage |
|---|---|---|
| `--shadow-sm` | `shadow-card` | Cards, subtle elevation |
| `--shadow-md` | `shadow-md` | Dropdowns, popovers |
| `--shadow-lg` | `shadow-lg` | Modals, tooltips |

---

## 6. Components

### Buttons (Figma-Authoritative)

All buttons: **pill shape** (border-radius: 300px), Poppins font, medium weight.

The Figma defines **4 distinct button variants**:

| Figma Name | CSS Classes | Background | Text | Usage |
|---|---|---|---|---|
| **Primary** | `.btn .btn-blue` | Navy `#354E79` | white | Main actions (Learn More, Sign Up) |
| **Secondary (Outline)** | `.btn .btn-outline` | transparent | Navy `#354E79` | Secondary actions |
| **CTA / Coral** | `.btn .btn-primary` | Coral `#FB897B` | white | High-emphasis CTAs (Get Started, Book a Visit) |
| **Disabled** | `.btn:disabled` | 50% opacity | — | Inactive state |

**IMPORTANT:** In Figma, "Primary" = navy blue and "CTA" = coral. The CSS `.btn-primary` class maps to coral. When implementing from Figma, match the visual intent: use coral for CTAs and navy for standard primary actions.

Sizes: `.btn-sm` (8px 16px), `.btn-md` (10px 24px), `.btn-lg` (12px 32px)

**Tailwind equivalent for coral CTA:**
```html
<button class="inline-flex items-center justify-center font-medium rounded-full px-6 py-2.5
               bg-[#FB897B] text-white hover:opacity-90 transition-colors">
  Get Started
</button>
```

**Tailwind equivalent for navy primary:**
```html
<button class="inline-flex items-center justify-center font-medium rounded-full px-6 py-2.5
               bg-[#354E79] text-white hover:bg-[#173461] transition-colors">
  Learn More
</button>
```

### Cards

- Background: white
- Border: `1px solid #DCE5F8` (BG Blue Light)
- Radius: 24px (Figma 2xl)
- Shadow: `shadow-sm`
- Padding: sm=16px, md=24px, lg=32px

Content block variants inside cards:
- `.block-pink` — bg Coral Pale `#FFF7F4`
- `.block-blue` — bg BG Blue Light `#DCE5F8`
- `.block-dark` — bg Navy `#354E79` + white text

### Form Inputs

- Border-radius: 8px (md)
- Padding: 10px 16px
- Border: `1px solid #cbd5e1` (slate-300)
- Focus: border `#14b8a6` (teal), ring `0 0 0 3px #99f6e4`
- Error: border `#fca5a5` (red-300), ring `0 0 0 3px #fecaca`

### Section Backgrounds

Alternate these to create visual rhythm across pages:

| Class | Background | Usage |
|---|---|---|
| `.section-white` | `#ffffff` | Default content |
| `.section-light-blue` | `#DCE5F8` | Feature highlights, "How It Works" |
| `.section-light-pink` | `#FFF7F4` | Soft CTA bands, testimonials |
| `.section-lavender` | `#F0EEF9` | Soft purple sections |
| `.section-blue` | `#354E79` | Dark sections — **inverts ALL text to white** |
| `.section-muted` | `#f8fafc` | FAQ, secondary content |

### Background Compositions (from Figma Backgrounds page)

The Backgrounds page (`1:5236`) provides three reusable compositions:
1. **"good back"** — BG Blue Light base with coral and navy blob overlays, illustrations, and logo badge
2. **"good front"** — Coral Pale base with navy blob overlays, reversed layout
3. **Testimonial card** — Navy circle background with quote text, patient name/location, and quote marks

These use decorative blob shapes (ellipses) positioned absolutely. Blobs use Navy and Coral colors at varying opacities.

### Hero Sections

**Split hero** (text + image side by side): `.hero-split` with `.hero-split-content` and `.hero-split-image`
**Centered hero**: `.hero-centered` with `.hero-actions` for button group

### Other Components

All defined in `design-system.css` with full class names:
- **Announcement Bar** (`.announcement-bar`) — Dark navy top-of-page banner
- **Step Indicator** (`.steps` > `.step`) — Numbered process steps with CSS counter
- **Pricing Card** (`.pricing-card`, `.is-featured`) — With featured variant (coral border + badge)
- **Trust/Logo Bar** (`.trust-bar`) — Grayscale logos, full color on hover
- **Star Ratings** (`.star-rating`) — Inline and large display variants
- **Testimonials** (`.testimonial-grid` > `.testimonial`) — With avatar, stars, quote
- **FAQ Accordion** (`.faq` > `.faq-item`) — Toggle with `.is-open`
- **Feature Grid** (`.feature-grid` > `.feature-card`) — Icon + title + description
- **Team Cards** (`.team-grid` > `.team-member`) — Photo + name + role + bio
- **Product Display** (`.product-hero`) — Image with badge + info + pricing
- **Stat Grid** (`.stat-grid` > `.stat`) — Large numbers with labels
- **Expert Card** (`.expert-card`) — Photo + credentials + quote
- **Checklist** (`.checklist`) — Teal checkmarks; variants: `.checklist-coral`, `.checklist-blue`
- **CTA Banner** (`.cta-banner`) — Variants: `.cta-banner-coral`, `.cta-banner-blue`
- **Decorative Blobs** (`.decor-blob`, `.decor-dots`) — Background visual interest

---

## 7. Illustrations & Assets (from Figma Foundations page)

### Illustration Library

The Figma Foundations page contains a comprehensive illustration library organized by category:

**Character/Scene Illustrations:**
Avocado, Chat_bubble, Doc_with_sample, files, Fingerprick, kit_3d, Medication_tube_single, computer_chart, Paper_Airplane, 2pills, Plate, report, Telemedicine_consult, Multiple_medications

**Icon-Style Illustrations:**
icon_medicine, icon_scale, icon_card, Icon_moon, icon_kit, icon_plate, Icon_cloud, icon_drop, icon_tablets

**People:**
Female_doctor, Male_doctor, Group portraits

**UI Illustrations (with shaped backgrounds):**
Payment information, Subscriptions, Pharmacy, Legal, your doctor, Support, Account — each in a shaped container with navy outline

**Hero Illustrations:**
Character scenes, nutrition illustration, doctor consultation, care team — larger format for hero sections

**Molecular/Hormone Graphics:**
Abstract hormone and molecular blob shapes in brand colors — used as decorative elements

### Logo

Two logo variants available:
1. **Full color on white** — Navy text "Paloma" with coral/navy bird icon
2. **White on dark** — White text with light bird icon (for dark navy sections)

---

## 8. Design Templates (from Figma Design Templates page)

The Design Templates page (`1:12`) contains production-ready templates:

### Social Media / Carousels
- Multi-slide Instagram/social carousels with health education content
- Consistent typography hierarchy: Playfair Display headlines, Poppins body
- Navy + coral color scheme with blob decorations
- Include Paloma logo watermark

### Marketing Materials
- Doctor profile cards
- Patient testimonial layouts
- "How It Works" process flows
- Membership/pricing presentations

### Presentation Slides
- Clinical outcomes data visualization
- Patient statistics (bar charts, metrics)
- Team/founder introductions
- Pregnancy/thyroid health information
- Feature comparison layouts

### Email Templates
- Patient communication templates
- Consistent header/footer with Paloma branding

---

## 9. Layout & Responsive

### Containers

| Class / Tailwind | Max-width | Usage |
|---|---|---|
| `.container-narrow` / `max-w-narrow` | 576px | Forms, auth pages |
| `.container-content` / `max-w-content` | 896px | Articles, reports |
| `.container` / `max-w-page` | 1024px | Default page |
| `.container-wide` | 1280px | Full-width layouts |

### Breakpoints

| Name | Width | Usage |
|---|---|---|
| `sm` | 640px | Tablet — 2-column layouts |
| `md` | 768px | Small desktop |
| `lg` | 1024px | Desktop — 3-column layouts |
| `xl` | 1280px | Wide desktop |

### Z-Index Scale

`--z-base` (0), `--z-dropdown` (10), `--z-sticky` (20), `--z-header` (30), `--z-overlay` (40), `--z-modal` (50), `--z-toast` (60)

---

## 10. Design Principles (MUST FOLLOW)

1. **Clean & trustworthy** — Healthcare aesthetic, generous whitespace, no clutter
2. **Serif + Sans pairing** — Playfair Display for Display/H1 headings (authority), Poppins for H2/H3/body (readability). Never use other fonts.
3. **Warm accents on cool base** — Coral CTAs pop against navy/white backgrounds
4. **Two primary button styles** — Navy for standard primary actions, Coral for high-emphasis CTAs
5. **Pill buttons** — ALL buttons use fully-rounded pill shape (300px radius). Never squared or slightly-rounded.
6. **Soft borders** — Use BG Blue Light (`#DCE5F8`) for borders, NOT harsh grays
7. **Mobile-first** — Single column → multi-column responsive progression
8. **Navy text, not black** — All text uses Navy (`#354E79`) as the base color, never pure black
9. **Alternating sections** — Pages alternate between white, light-blue, light-pink, lavender, and dark-navy section backgrounds
10. **Decorative blobs** — Use coral and navy blob shapes as background decorations for visual warmth

---

## 11. Figma-to-Code Mapping Rules

When translating Figma designs to code for Paloma:

### Color Mapping
- Navy text/headings → `--color-blue` / `text-paloma-blue` (snap `#354E79` to token)
- Dark navy hover/bg → `--color-blue-dark` / `bg-paloma-blue-dark`
- Coral buttons/accents → `--color-coral` / `bg-paloma-coral` (snap `#FB897B` to token)
- Light coral backgrounds → `--color-coral-light` (Figma: `#FCE3D9`)
- Pale pink/cream backgrounds → `--color-light-pink` / `bg-paloma-light-pink`
- Light blue borders/backgrounds → `--color-light-blue` / `bg-paloma-light-blue`
- Lavender backgrounds → `--color-lavender` / `bg-paloma-lavender`

### Typography Mapping
- Large serif headings (Display/H1) → `font-heading` (Playfair Display Bold)
- Sans-serif H2 (bold, ~28px) → `font-body font-bold` (Poppins Bold)
- Sans-serif H3 (semibold, ~20px) → `font-body font-semibold` (Poppins SemiBold)
- Body text → `font-body` (Poppins Regular)
- Uppercase small text with tracking → `.overline` class
- Snap Figma font sizes to the nearest CSS token value

### Component Mapping
- Rounded pill buttons → Use `.btn` + variant class, or Tailwind `rounded-full`
- Navy filled buttons → `.btn-blue` or `bg-paloma-blue text-white rounded-full`
- Coral filled buttons → `.btn-primary` or `bg-paloma-coral text-white rounded-full`
- Outline buttons → `.btn-outline` or `border-2 border-paloma-blue text-paloma-blue rounded-full`
- Cards with light borders → `.card` or `rounded-[24px] border border-paloma-light-blue shadow-card`
- Full-width colored bands → Use `.section-{variant}` classes
- Numbered process steps → `.steps` > `.step`
- Star ratings → `.star-rating`
- Checklists with icons → `.checklist` with variant
- Decorative blobs → `.decor-blob` positioned absolutely

### Spacing Mapping
- Snap Figma spacing values to the nearest `--space-{n}` token
- Common Figma spacings: 4→space-1, 8→space-2, 12→space-3, 16→space-4, 20→space-5, 24→space-6, 32→space-8, 40→space-10, 48→space-12, 64→space-16, 80→space-20, 96→space-24

### Stack Integration
- **Vanilla HTML/CSS**: Import `design-system.css` directly, use CSS classes
- **Tailwind projects**: Add `tailwind.preset.js` as a preset, use extended utility classes
- **Next.js**: Use `next/font/google` with `--font-heading` and `--font-body` CSS variables
- **React**: Use CSS classes or map to Tailwind utilities; components can wrap the CSS class patterns

---

## 12. Accessibility Requirements

- All interactive elements MUST have `:focus-visible` ring (2px offset, brand color)
- Primary text on white = high contrast ratio (WCAG AAA) — maintain this
- Error states use BOTH color AND text (never color alone)
- Labels must be properly associated with inputs
- Semantic heading hierarchy: h1 > h2 > h3 > h4 (never skip levels)

---

## 13. Animations

Two standard animations available:
- `fade-in` — 0.3s ease-out, translateY(8px) → 0
- `slide-up` — 0.4s ease-out, translateY(16px) → 0

Tailwind: `animate-fade-in`, `animate-slide-up`

Transitions: `--transition-fast` (150ms), `--transition-base` (200ms), `--transition-slow` (300ms)
