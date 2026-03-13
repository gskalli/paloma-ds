# Typography Tokens

Font families, size scale, and usage rules for the Paloma Design System.

---

## Font Families

| Family | Weight Range | Role |
|---|---|---|
| **Playfair Display** | 700 (Bold) | Display and H1 headings only. Serif typeface that conveys warmth and authority. |
| **Poppins** | 300–700 (Light to Bold) | H2–H4 headings, body text, buttons, labels, captions, navigation — everything except Display/H1. |

### Poppins Weights

| Weight | Name | Usage |
|---|---|---|
| 300 | Light | Large display text, subtle secondary text. |
| 400 | Regular | Body text, form labels, input values. |
| 500 | Medium | Button labels, navigation links, emphasized body text. |
| 600 | Semi-Bold | H3/H4 headings, subheadings within cards, stat values, bold UI labels. |
| 700 | Bold | H2 headings. |

## Size Scale

| Token | Size | Line Height | Font | Weight | Typical Element |
|---|---|---|---|---|---|
| **display** | 60px | 1.2 | Playfair Display | Bold 700 | Hero headlines, landing page titles. |
| **h1** | 40px | 1.2 | Playfair Display | Bold 700 | Page titles, primary section headings. |
| **h2** | 28px | 1.3 | Poppins | Bold 700 | Section headings. |
| **h3** | 20px | 1.4 | Poppins | SemiBold 600 | Card titles, subsection headings. |
| **h4** | 18px | 1.5 | Poppins | SemiBold 600 | Minor headings, feature card titles. |
| **body** | 16px | 1.6 | Poppins | Regular 400 | Default body text, paragraphs, list items. |
| **body-sm** | 14px | 1.5 | Poppins | Regular 400 | Secondary text, captions in context, helper text. |
| **caption** | 12px | 1.4 | Poppins | Regular 400 | Fine print, timestamps, disclaimers. |

## Usage Rules

- **Use Playfair Display only for Display and H1 headings.** Never use it for H2–H4, body text, buttons, labels, or navigation.
- **Use Poppins Bold (700) for H2 headings.** This provides visual weight without the serif formality.
- **Use Poppins SemiBold (600) for H3 and H4 headings.** Lighter than H2 but still distinct from body text.
- **Use Poppins for everything else.** Body copy, buttons, form elements, navigation, badges, tooltips.
- **Never use Playfair for body text.** It is a display serif and becomes hard to read at body sizes or in long passages.
- **Headings should use navy (#354E79)** as their default color. On dark (navy) section backgrounds, headings switch to white.
- **Body text should use navy (#354E79) or slate-500 (#64748b)** depending on emphasis. Use navy for primary paragraphs, slate for secondary/supporting text.
- **Maintain hierarchy.** Do not skip heading levels (e.g., do not jump from h1 to h3). Use the scale in order to preserve visual hierarchy.
