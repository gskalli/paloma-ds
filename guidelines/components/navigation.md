# Navigation, NavPills, NavPill

## Purpose

`Navigation` is the main site header/nav bar with slots for a logo, nav links (children), and a CTA button. `NavPills` and `NavPill` provide a pill-style tab navigation for switching between views or filtering content.

## Import

```tsx
import { Navigation, NavPills, NavPill } from 'paloma-ds';
```

## Props

### Navigation

Extends `React.HTMLAttributes<HTMLElement>`. Renders a `<header>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `logo` | `React.ReactNode` | `undefined` | Logo element rendered at the start |
| `cta` | `React.ReactNode` | `undefined` | CTA button rendered at the end |

### NavPills

Extends `React.HTMLAttributes<HTMLDivElement>`. No custom props. Container for `NavPill` buttons.

### NavPill

Extends `React.ButtonHTMLAttributes<HTMLButtonElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isActive` | `boolean` | `undefined` | Applies `is-active` styling |

## Examples

### Site navigation

```tsx
<Navigation
  logo={<a href="/"><img src="/logo.svg" alt="Paloma" /></a>}
  cta={<Button size="sm">Sign Up</Button>}
>
  <a href="/features">Features</a>
  <a href="/pricing">Pricing</a>
  <a href="/about">About</a>
</Navigation>
```

### Pill navigation

```tsx
<NavPills>
  <NavPill isActive>All</NavPill>
  <NavPill>Skincare</NavPill>
  <NavPill>Haircare</NavPill>
  <NavPill>Body</NavPill>
</NavPills>
```

### NavPills with click handler

```tsx
const [active, setActive] = useState('all');

<NavPills>
  {['all', 'new', 'popular'].map((tab) => (
    <NavPill key={tab} isActive={active === tab} onClick={() => setActive(tab)}>
      {tab.charAt(0).toUpperCase() + tab.slice(1)}
    </NavPill>
  ))}
</NavPills>
```

## Do's and Don'ts

**Do:**
- Place `Navigation` at the top of every page, below `AnnouncementBar` if present.
- Use `NavPills` for content filtering or tabbed views within a section.
- Keep nav links to 3-5 items.

**Don't:**
- Don't nest `NavPills` inside `Navigation` -- they serve different purposes.
- Don't use `NavPill` for page-level navigation -- use regular links in `Navigation`.
- Don't put complex dropdowns inside `Navigation` -- keep it flat.
