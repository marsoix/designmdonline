---
version: alpha
name: Neopets (2002)-design-analysis
description: "Neopets (2002) design language: Neopets was a cartoon world: a yellow canvas, mascot illustrations and a sidebar of games and shops. The system is anchored on #fff7c2 with #3b6fb6 as the primary action color and #1b1b1b carrying type. A top banner, a left sidebar of locations and a main content panel with illustrations."

colors:
  primary: "#3b6fb6"
  primary-deep: "#305b95"
  primary-soft: "#dcdfc0"
  on-primary: "#ffffff"
  ink: "#1b1b1b"
  ink-secondary: "#3f3b36"
  muted: "#6b6357"
  canvas: "#fff7c2"
  surface: "#fffdf0"
  surface-strong: "#f4edc5"
  hairline: "#e8dc9a"
  hairline-strong: "#bbb27e"
  accent: "#305280"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Trebuchet MS'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Trebuchet MS'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Trebuchet MS'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Trebuchet MS'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Trebuchet MS'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Trebuchet MS'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Trebuchet MS'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Trebuchet MS', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Trebuchet MS', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Trebuchet MS', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Trebuchet MS', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Trebuchet MS', sans-serif"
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
  game-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  sidebar-link:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  pet-widget:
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
  button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
---

## Overview

Neopets was a cartoon world: a yellow canvas, mascot illustrations and a sidebar of games and shops. Up close, the system reads as a paper-first interface: `#fff7c2` carries the page, `#1b1b1b` carries the words, and `#3b6fb6` is the single saturated voice. A top banner, a left sidebar of locations and a main content panel with illustrations.

Typographically, Trebuchet MS handles display sizes while Trebuchet MS keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Bright yellow field
- 0px radius
- Trebuchet 12px
- Cartoon illustration
- Dense link sidebars
- Single-accent hierarchy: `#3b6fb6` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e8dc9a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#3b6fb6` | Brand |
| `primary-deep` | `#305b95` | Brand |
| `primary-soft` | `#dcdfc0` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1b1b1b` | Text |
| `ink-secondary` | `#3f3b36` | Text |
| `muted` | `#6b6357` | Text |
| `canvas` | `#fff7c2` | Surface |
| `surface` | `#fffdf0` | Surface |
| `surface-strong` | `#f4edc5` | Surface |

`#fff7c2` is the canvas and `#fffdf0` is the first surface above it. `#1b1b1b` is the default text color, with `#6b6357` for secondary copy and `#e8dc9a` for every divider. `#3b6fb6` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Trebuchet MS", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Trebuchet MS", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A top banner, a left sidebar of locations and a main content panel with illustrations.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e8dc9a` divider separates most regions, and `#fffdf0` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Game card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Sidebar link** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Pet widget** - canvas fill with a hairline boundary and typography from the body ramp.
- **Banner** - canvas fill with a hairline boundary and typography from the body ramp.
- **Button** - filled with the primary color, pill-shaped, and used once per viewport.

## Do's and Don'ts

**Do**
- Keep #3b6fb6 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Trebuchet MS ramp before reaching for color.
- Use the hairline (`#e8dc9a`) for structure; reserve real shadows for overlays only.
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
