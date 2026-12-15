---
version: alpha
name: Newgrounds (2003)-design-analysis
description: "Newgrounds (2003) design language: Newgrounds was a flash portal: a black page, orange accents and a grid of crude, wonderful browser games. The system is anchored on #000000 with #ff6600 as the primary action color and #ffffff carrying type. A header with the tank logo, a game grid and a sidebar of top scores."

colors:
  primary: "#ff6600"
  primary-deep: "#ff822e"
  primary-soft: "#732e00"
  on-primary: "#ffffff"
  ink: "#ffffff"
  ink-secondary: "#e8e8e8"
  muted: "#cccccc"
  canvas: "#000000"
  surface: "#111111"
  surface-strong: "#222222"
  hairline: "#333333"
  hairline-strong: "#606060"
  accent: "#ff9c59"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "Arial"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Arial"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Arial"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Arial"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Arial"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Arial"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Arial"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Arial, sans-serif"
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
  game-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  score-list:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  nav-link:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  banner:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  comment-box:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Newgrounds was a flash portal: a black page, orange accents and a grid of crude, wonderful browser games. Up close, the system reads as a near-black-first interface: `#000000` carries the page, `#ffffff` carries the words, and `#ff6600` is the single saturated voice. A header with the tank logo, a game grid and a sidebar of top scores.

Typographically, Arial handles display sizes while Arial keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Black canvas
- Orange accents
- 0px radius
- Arial 11px
- Dense thumbnails
- Single-accent hierarchy: `#ff6600` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#333333` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff6600` | Brand |
| `primary-deep` | `#ff822e` | Brand |
| `primary-soft` | `#732e00` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#ffffff` | Text |
| `ink-secondary` | `#e8e8e8` | Text |
| `muted` | `#cccccc` | Text |
| `canvas` | `#000000` | Surface |
| `surface` | `#111111` | Surface |
| `surface-strong` | `#222222` | Surface |

`#000000` is the canvas and `#111111` is the first surface above it. `#ffffff` is the default text color, with `#cccccc` for secondary copy and `#333333` for every divider. `#ff6600` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Arial, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A header with the tank logo, a game grid and a sidebar of top scores.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#333333` divider separates most regions, and `#111111` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Game card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Score list** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Nav link** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Banner** - canvas fill with a hairline boundary and typography from the body ramp.
- **Comment box** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #ff6600 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Arial ramp before reaching for color.
- Use the hairline (`#333333`) for structure; reserve real shadows for overlays only.
- Let near-black surfaces stay quiet so the content carries the page.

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
