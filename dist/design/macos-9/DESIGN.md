---
version: alpha
name: Mac OS 9-design-analysis
description: "Mac OS 9 design language: Mac OS 9 is platinum chrome and pinstripes: a grey desktop, a menu bar with rainbow accents and window controls that feel like hardware. The system is anchored on #dcdcdc with #0055aa as the primary action color and #000000 carrying type. A menu bar at the top, a desktop with icons and windows with pinstriped title bars."

colors:
  primary: "#0055aa"
  primary-deep: "#00468b"
  primary-soft: "#b4c4d3"
  on-primary: "#ffffff"
  ink: "#000000"
  ink-secondary: "#262626"
  muted: "#555555"
  canvas: "#dcdcdc"
  surface: "#eeeeee"
  surface-strong: "#bbbbbb"
  hairline: "#888888"
  hairline-strong: "#6a6a6a"
  accent: "#00376f"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Chicago, Geneva, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geneva, 'Helvetica Neue', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Geneva, 'Helvetica Neue', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Geneva, 'Helvetica Neue', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Geneva, 'Helvetica Neue', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Geneva, 'Helvetica Neue', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 3px
  md: 2px
  lg: 6px
  xl: 10px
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
  window-chrome:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  menu-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  dialog:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xl}
    padding: 24px
  icon:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  trash:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Mac OS 9 is platinum chrome and pinstripes: a grey desktop, a menu bar with rainbow accents and window controls that feel like hardware. Up close, the system reads as a paper-first interface: `#dcdcdc` carries the page, `#000000` carries the words, and `#0055aa` is the single saturated voice. A menu bar at the top, a desktop with icons and windows with pinstriped title bars.

Typographically, Chicago handles display sizes while Geneva keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 2px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Pinstriped title bars
- 2px radius
- Platinum grey
- Chicago for display and Geneva for UI
- 1-bit icons
- Single-accent hierarchy: `#0055aa` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#888888` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0055aa` | Brand |
| `primary-deep` | `#00468b` | Brand |
| `primary-soft` | `#b4c4d3` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#000000` | Text |
| `ink-secondary` | `#262626` | Text |
| `muted` | `#555555` | Text |
| `canvas` | `#dcdcdc` | Surface |
| `surface` | `#eeeeee` | Surface |
| `surface-strong` | `#bbbbbb` | Surface |

`#dcdcdc` is the canvas and `#eeeeee` is the first surface above it. `#000000` is the default text color, with `#555555` for secondary copy and `#888888` for every divider. `#0055aa` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Chicago, Geneva, sans-serif, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Geneva, "Helvetica Neue", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A menu bar at the top, a desktop with icons and windows with pinstriped title bars.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#888888` divider separates most regions, and `#eeeeee` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 2px (default) to 10px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Window chrome** - canvas fill with a hairline boundary and typography from the body ramp.
- **Menu bar** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Dialog** - canvas panel over a dimmed scrim, radius one step above cards.
- **Icon** - canvas fill with a hairline boundary and typography from the body ramp.
- **Trash** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #0055aa for primary actions, active states and one accent moment per view.
- Build hierarchy with the Geneva ramp before reaching for color.
- Use the hairline (`#888888`) for structure; reserve real shadows for overlays only.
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
