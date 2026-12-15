---
version: alpha
name: Nickelodeon (2001)-design-analysis
description: "Nickelodeon (2001) design language: Nickelodeon in 2001 was a kids' playground: orange splats, chunky type and show thumbnails everywhere. The system is anchored on #ffffff with #ff6600 as the primary action color and #000000 carrying type. A splashy header, a show grid and a sidebar of games."

colors:
  primary: "#ff6600"
  primary-deep: "#d15400"
  primary-soft: "#ffe3d1"
  on-primary: "#ffffff"
  ink: "#000000"
  ink-secondary: "#262626"
  muted: "#555555"
  canvas: "#ffffff"
  surface: "#fff5ee"
  surface-strong: "#ffe1c4"
  hairline: "#ffcc99"
  hairline-strong: "#c79f77"
  accent: "#33cc33"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Comic Sans MS'"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Comic Sans MS'"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Comic Sans MS'"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Comic Sans MS'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Comic Sans MS'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Comic Sans MS'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Comic Sans MS'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Comic Sans MS', 'Gill Sans', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Comic Sans MS', 'Gill Sans', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Comic Sans MS', 'Gill Sans', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Comic Sans MS', 'Gill Sans', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Comic Sans MS', 'Gill Sans', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 3px
  md: 0px
  lg: 4px
  xl: 8px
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
  button-primary:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  show-tile:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  splat-shape:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  nav-link:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  game-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  banner:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Nickelodeon in 2001 was a kids' playground: orange splats, chunky type and show thumbnails everywhere. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#000000` carries the words, and `#ff6600` is the single saturated voice. A splashy header, a show grid and a sidebar of games.

Typographically, Comic Sans MS handles display sizes while Comic Sans MS keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Orange dominant
- Comic Sans and Gill Sans mix
- 0px radius
- Loud secondary colors
- Dense thumbnails
- Single-accent hierarchy: `#ff6600` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#ffcc99` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff6600` | Brand |
| `primary-deep` | `#d15400` | Brand |
| `primary-soft` | `#ffe3d1` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#000000` | Text |
| `ink-secondary` | `#262626` | Text |
| `muted` | `#555555` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#fff5ee` | Surface |
| `surface-strong` | `#ffe1c4` | Surface |

`#ffffff` is the canvas and `#fff5ee` is the first surface above it. `#000000` is the default text color, with `#555555` for secondary copy and `#ffcc99` for every divider. `#ff6600` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Comic Sans MS", 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Comic Sans MS", "Gill Sans", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A splashy header, a show grid and a sidebar of games.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#ffcc99` divider separates most regions, and `#fff5ee` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Show tile** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Splat shape** - canvas fill with a hairline boundary and typography from the body ramp.
- **Nav link** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Game card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Banner** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #ff6600 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Comic Sans MS ramp before reaching for color.
- Use the hairline (`#ffcc99`) for structure; reserve real shadows for overlays only.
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
