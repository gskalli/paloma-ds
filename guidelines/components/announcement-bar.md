# AnnouncementBar

## Purpose

`AnnouncementBar` is a top-of-page banner for time-sensitive messages such as promotions, product launches, or important notices. Place it above the navigation.

## Import

```tsx
import { AnnouncementBar } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | *required* | Banner content (text, links, etc.) |

## Examples

### Simple announcement

```tsx
<AnnouncementBar>
  Free shipping on all orders over $50!
</AnnouncementBar>
```

### Announcement with link

```tsx
<AnnouncementBar>
  New: We just launched v2.0! <a href="/changelog">See what's new</a>
</AnnouncementBar>
```

### Announcement with badge

```tsx
<AnnouncementBar>
  <Badge variant="coral" size="sm">Limited</Badge> Spring sale -- 30% off all plans
</AnnouncementBar>
```

## Do's and Don'ts

**Do:**
- Place the `AnnouncementBar` at the very top of the page, before `Navigation`.
- Keep the message short -- one sentence or less.
- Use links to direct users to more information.

**Don't:**
- Don't use more than one `AnnouncementBar` on a page.
- Don't put long paragraphs or complex layouts inside the bar.
- Don't use it as a persistent navigation element -- it is for temporary, high-priority messages.
