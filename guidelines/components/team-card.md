# TeamCard & TeamGrid

## Purpose

`TeamCard` displays a team member with their name, role, optional bio, and photo. `TeamGrid` arranges multiple team cards in a responsive grid layout. Use them for "About Us" or "Meet the Team" sections.

## Import

```tsx
import { TeamCard, TeamGrid } from 'paloma-ds';
```

## Props

### TeamCard

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | *required* | Team member name |
| `role` | `string` | *required* | Job title or role |
| `bio` | `string` | `undefined` | Short biography |
| `image` | `string` | `undefined` | Photo URL |

### TeamGrid

Extends `React.HTMLAttributes<HTMLDivElement>`. No custom props. Provides grid layout.

## Examples

### Team section

```tsx
<TeamGrid>
  <TeamCard
    name="Alice Johnson"
    role="CEO & Founder"
    bio="10+ years building products that people love."
    image="/team/alice.jpg"
  />
  <TeamCard
    name="Bob Martinez"
    role="CTO"
    bio="Former Google engineer. Passionate about scalable systems."
    image="/team/bob.jpg"
  />
  <TeamCard
    name="Carol Lin"
    role="Head of Design"
    image="/team/carol.jpg"
  />
</TeamGrid>
```

### Without photos

```tsx
<TeamGrid>
  <TeamCard name="Dana Kim" role="Engineer" bio="Full-stack developer specializing in React." />
  <TeamCard name="Eli Park" role="Designer" bio="Crafting intuitive user experiences." />
</TeamGrid>
```

## Do's and Don'ts

**Do:**
- Use consistent photo sizes and aspect ratios across all team cards.
- Keep bios to one sentence.
- Use `TeamGrid` for 3-8 team members.

**Don't:**
- Don't mix cards with and without photos in the same grid if possible.
- Don't write multi-paragraph bios -- link to a full profile instead.
- Don't use `TeamCard` for testimonials -- use `TestimonialCard` instead.
