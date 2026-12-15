---
version: alpha
name: Windows XP-design-analysis
description: "Windows XP design language: Windows XP is the glossy Luna era: blue gradient chrome, a green start button and rounded corners trying very hard to look friendly. The system is anchored on #245edb with #3c9d3c as the primary action color and #000000 carrying type. A blue taskbar, a photographic desktop wallpaper and windows with thick title bars and gradient buttons."

colors:
  primary: "#3c9d3c"
  primary-deep: "#5faf5f"
  primary-soft: "#2f7a93"
  on-primary: "#ffffff"
  ink: "#000000"
  ink-secondary: "#212121"
  muted: "#4a4a4a"
  canvas: "#245edb"
  surface: "#ece9d8"
  surface-strong: "#c6c5bc"
  hairline: "#a0a0a0"
  hairline-strong: "#7d7d7d"
  accent: "#276627"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "Tahoma"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Tahoma"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Tahoma"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Tahoma"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Tahoma"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Tahoma"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Tahoma"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Tahoma, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Tahoma, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Tahoma, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Tahoma, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Tahoma, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 3px
  md: 3px
  lg: 7px
  xl: 11px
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
  taskbar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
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

Windows XP is the glossy Luna era: blue gradient chrome, a green start button and rounded corners trying very hard to look friendly. Up close, the system reads as a near-black-first interface: `#245edb` carries the page, `#000000` carries the words, and `#3c9d3c` is the single saturated voice. A blue taskbar, a photographic desktop wallpaper and windows with thick title bars and gradient buttons.

Typographically, Tahoma handles display sizes while Tahoma keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 3px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Glossy gradients
- 3px rounded window corners
- Green start
- Tahoma at 11px
- Photographic wallpaper
- Single-accent hierarchy: `#3c9d3c` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#a0a0a0` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#3c9d3c` | Brand |
| `primary-deep` | `#5faf5f` | Brand |
| `primary-soft` | `#2f7a93` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#000000` | Text |
| `ink-secondary` | `#212121` | Text |
| `muted` | `#4a4a4a` | Text |
| `canvas` | `#245edb` | Surface |
| `surface` | `#ece9d8` | Surface |
| `surface-strong` | `#c6c5bc` | Surface |

`#245edb` is the canvas and `#ece9d8` is the first surface above it. `#000000` is the default text color, with `#4a4a4a` for secondary copy and `#a0a0a0` for every divider. `#3c9d3c` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Tahoma, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Tahoma, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A blue taskbar, a photographic desktop wallpaper and windows with thick title bars and gradient buttons.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#a0a0a0` divider separates most regions, and `#ece9d8` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 3px (default) to 11px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Window chrome** - canvas fill with a hairline boundary and typography from the body ramp.
- **Start button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Taskbar** - canvas fill with a hairline boundary and typography from the body ramp.
- **Dialog** - canvas panel over a dimmed scrim, radius one step above cards.
- **Icon** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #3c9d3c for primary actions, active states and one accent moment per view.
- Build hierarchy with the Tahoma ramp before reaching for color.
- Use the hairline (`#a0a0a0`) for structure; reserve real shadows for overlays only.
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
