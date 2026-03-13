# Color Tokens

All colors used in the Paloma Design System, with hex values and usage guidance.

---

## Brand Colors

| Token | Hex | Usage |
|---|---|---|
| **Primary Navy** | `#354E79` | Primary headings, body text, icon color. The dominant color in the system. |
| **Navy Dark** | `#173461` | Hover/active state for navy elements. Dark section backgrounds. |
| **Navy Light** | `#5778B1` | Lighter navy accent. Secondary blue for illustrations, lighter UI elements. |
| **Coral** | `#FB897B` | Primary CTA button fill and accent color. Decorative highlights, hover states. |
| **Coral Light** | `#FCE3D9` | Soft coral backgrounds. Subtle warmth for cards or highlight areas. |
| **Coral Pale / Light Pink** | `#FFF7F4` | Soft background for alternating sections. Barely-there warmth. |
| **BG Blue Light** | `#DCE5F8` | Light borders, input outlines, subtle background tints. |
| **Lavender** | `#F0EEF9` | Soft purple-tinted background. Alternative to light-blue for variety. |

## Neutrals

| Token | Hex | Usage |
|---|---|---|
| **White** | `#ffffff` | Page background, card background, button text on coral. |
| **Slate 50** | `#f8fafc` | Muted section background. Barely off-white. |
| **Slate 100** | `#f1f5f9` | Dividers, subtle borders. |
| **Slate 200** | `#e2e8f0` | Input borders (default state). |
| **Slate 300** | `#cbd5e1` | Disabled text, placeholder text. |
| **Slate 400** | `#94a3b8` | Secondary/muted text. |
| **Slate 500** | `#64748b` | Body text (alternative to navy). |
| **Slate 600** | `#475569` | Strong secondary text. |
| **Slate 700** | `#334155` | High-contrast text when navy is not appropriate. |

## Semantic Colors

| Token | Hex | Usage |
|---|---|---|
| **Success** | `#14b8a6` | Success states, positive indicators, checkmarks. |
| **Warning** | `#f59e0b` | Warning banners, caution indicators, star ratings. |
| **Warning Dark** | `#92400e` | Dark warning text (e.g., badge text on warning background). |
| **Error** | `#ef4444` | Error states, validation messages, destructive actions. |
| **Info** | `#3b82f6` | Informational banners, help text, links. |

## Section Background Variants

Use the `Section` component's `variant` prop to set these backgrounds:

| Variant | Color | When to use |
|---|---|---|
| `white` | `#ffffff` | Default. Use for most content sections. |
| `light-blue` | `#DCE5F8` | Alternate background for visual rhythm. Good for feature sections. |
| `light-pink` | `#FFF7F4` | Alternate background. Good for testimonials or softer sections. |
| `lavender` | `#F0EEF9` | Soft purple tint. Alternative to light-blue for variety. |
| `blue` | `#354E79` | Dark background with white text. Use for CTAs or footers. |
| `muted` | `#f8fafc` | Subtle off-white. Use when light-blue or light-pink feels too strong. |

---

## Do / Don't

- **DO** use coral for primary CTA buttons.
- **DON'T** use coral for body text — it lacks sufficient contrast on light backgrounds.
- **DO** use navy (`#354E79`) for headings and primary text.
- **DON'T** use pure black (`#000000`) for text — always use navy or slate tones.
- **DO** alternate section backgrounds (white → light-blue → white → light-pink → lavender) for visual rhythm on long pages.
- **DON'T** stack two sections with the same background color next to each other.
- **DO** use semantic colors (success, error, warning, info) for their intended purpose only.
- **DON'T** repurpose semantic colors for decorative use.
