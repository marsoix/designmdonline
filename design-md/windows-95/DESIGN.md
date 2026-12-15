---
version: alpha
name: Windows 95-design-analysis
description: "Windows 95 design language: Windows 95 is the original beige-box interface: a teal desktop, grey beveled chrome and a navy title bar with pixel typography. The system is anchored on #008080 with #000080 as the primary action color and #000000 carrying type. A desktop of icons, a taskbar at the bottom and overlapping windows with title bars and menu strips."

colors:
  primary: "#000080"
  primary-deep: "#2e2e97"
  primary-soft: "#004680"
  on-primary: "#ffffff"
  ink: "#000000"
  ink-secondary: "#1d1d1d"
  muted: "#404040"
  canvas: "#008080"
  surface: "#c0c0c0"
  surface-strong: "#a0a0a0"
  hairline: "#808080"
  hairline-strong: "#646464"
  accent: "#000053"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "Tahoma"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Tahoma"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Tahoma"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Tahoma"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Tahoma"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Tahoma"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Tahoma"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'MS Sans Serif', Tahoma, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'MS Sans Serif', Tahoma, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'MS Sans Serif', Tahoma, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'MS Sans Serif', Tahoma, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'MS Sans Serif', Tahoma, sans-serif"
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
  window-chrome:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  start-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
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
---

## Overview

Windows 95 is the original beige-box interface: a teal desktop, grey beveled chrome and a navy title bar with pixel typography. Up close, the system reads as a near-black-first interface: `#008080` carries the page, `#000000` carries the words, and `#000080` is the single saturated voice. A desktop of icons, a taskbar at the bottom and overlapping windows with title bars and menu strips.

Typographically, Tahoma handles display sizes while MS Sans Serif keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Hard 2px bevels and no radius
- Teal desktop
- Navy title bars
- MS Sans Serif at 11px
- 16-color restraint
- Single-accent hierarchy: `#000080` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#808080` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#000080` | Brand |
| `primary-deep` | `#2e2e97` | Brand |
| `primary-soft` | `#004680` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#000000` | Text |
| `ink-secondary` | `#1d1d1d` | Text |
| `muted` | `#404040` | Text |
| `canvas` | `#008080` | Surface |
| `surface` | `#c0c0c0` | Surface |
| `surface-strong` | `#a0a0a0` | Surface |

`#008080` is the canvas and `#c0c0c0` is the first surface above it. `#000000` is the default text color, with `#404040` for secondary copy and `#808080` for every divider. `#000080` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Tahoma, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "MS Sans Serif", Tahoma, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A desktop of icons, a taskbar at the bottom and overlapping windows with title bars and menu strips.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#808080` divider separates most regions, and `#c0c0c0` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Window chrome** - canvas fill with a hairline boundary and typography from the body ramp.
- **Start button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Menu bar** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Dialog** - canvas panel over a dimmed scrim, radius one step above cards.
- **Icon** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #000080 for primary actions, active states and one accent moment per view.
- Build hierarchy with the MS Sans Serif ramp before reaching for color.
- Use the hairline (`#808080`) for structure; reserve real shadows for overlays only.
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
