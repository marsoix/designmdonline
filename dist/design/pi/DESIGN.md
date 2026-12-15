---
version: alpha
name: Pi-design-analysis
description: "Pi design language: Pi is a warm conversational companion: a cream page, soft serif-flavored type and bubbles that feel more like a letter than a chat app. The system is anchored on #faf7f2 with #b4532a as the primary action color and #1f1d1a carrying type. A single centered conversation with generous margins, a floating composer and a small avatar."

colors:
  primary: "#b4532a"
  primary-deep: "#944422"
  primary-soft: "#edd9ce"
  on-primary: "#ffffff"
  ink: "#1f1d1a"
  ink-secondary: "#43403b"
  muted: "#6f6a63"
  canvas: "#faf7f2"
  surface: "#f3ede4"
  surface-strong: "#ede6db"
  hairline: "#e6ded2"
  hairline-strong: "#bab4aa"
  accent: "#7c5cff"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Georgia', serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Georgia', serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Georgia', serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Georgia', serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Georgia', serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Georgia', serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Georgia', serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 16px
  sm: 18px
  md: 20px
  lg: 24px
  xl: 28px
  pill: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  huge: 64px

components:
  message-bubble:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  composer:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  send-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  suggestion-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  avatar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Pi is a warm conversational companion: a cream page, soft serif-flavored type and bubbles that feel more like a letter than a chat app. Up close, the system reads as a paper-first interface: `#faf7f2` carries the page, `#1f1d1a` carries the words, and `#b4532a` is the single saturated voice. A single centered conversation with generous margins, a floating composer and a small avatar.

Typographically, Georgia handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 20px, which keeps the interface generously rounded.

**Key Characteristics:**
- Cream instead of white
- Serif for the assistant voice
- 20px bubble radius
- 16px body
- No hard shadows
- Single-accent hierarchy: `#b4532a` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e6ded2` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#b4532a` | Brand |
| `primary-deep` | `#944422` | Brand |
| `primary-soft` | `#edd9ce` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1f1d1a` | Text |
| `ink-secondary` | `#43403b` | Text |
| `muted` | `#6f6a63` | Text |
| `canvas` | `#faf7f2` | Surface |
| `surface` | `#f3ede4` | Surface |
| `surface-strong` | `#ede6db` | Surface |

`#faf7f2` is the canvas and `#f3ede4` is the first surface above it. `#1f1d1a` is the default text color, with `#6f6a63` for secondary copy and `#e6ded2` for every divider. `#b4532a` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Georgia", serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A single centered conversation with generous margins, a floating composer and a small avatar.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e6ded2` divider separates most regions, and `#f3ede4` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 16px (inputs and small controls) through 20px (default) to 28px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Message bubble** - canvas fill with a hairline boundary and typography from the body ramp.
- **Composer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Send button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Suggestion chip** - surface fill with no border; color is reserved for genuinely semantic states.
- **Avatar** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #b4532a for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#e6ded2`) for structure; reserve real shadows for overlays only.
- Let paper surfaces stay quiet so the content carries the page.

**Don't**
- Don't introduce a second saturated accent to compensate for a weak layout.
- Don't fill large areas with the primary color; it loses its meaning as an action signal.
- Don't mix radii outside the scale (xs through xl, plus pill).
- Don't set body copy below 13px or in a weight heavier than 500.

## Responsive Behavior

- **Desktop (>= 1200px)** - full navigation, multi-column grids, and the largest display size once per page.
- **Tablet (768-1199px)** - navigation collapses to a menu button; grids drop to two columns; display sizes step down one level.
- **Mobile (< 768px)** - single column, 16px side margins, body copy never below 15px, and primary actions become full-width.

## Iteration Guide

1. Read this file before writing UI and treat the tokens as the source of truth.
2. Start with layout and typography; add color last.
3. Use exactly one primary action per screen.
4. Check every new color against the palette - if it is not here, it is not part of the system.
5. Preserve the radius scale; do not invent intermediate values.
