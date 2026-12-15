---
version: alpha
name: Luma AI-design-analysis
description: "Luma AI design language: Luma frames generation as an exhibit: a dark room where video and 3D captures glow, with violet reserved for the generate action. The system is anchored on #0b0b0f with #7c5cff as the primary action color and #f5f5f5 carrying type. Full-bleed media cards in a responsive grid, a floating prompt dock and a thin top nav that does not compete with the imagery."

colors:
  primary: "#7c5cff"
  primary-deep: "#9479ff"
  primary-soft: "#3e2f7b"
  on-primary: "#ffffff"
  ink: "#f5f5f5"
  ink-secondary: "#cdcdd0"
  muted: "#9b9ba3"
  canvas: "#0b0b0f"
  surface: "#16161d"
  surface-strong: "#212128"
  hairline: "#2b2b33"
  hairline-strong: "#57575e"
  accent: "#a692fc"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Inter"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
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
  xs: 12px
  sm: 14px
  md: 16px
  lg: 20px
  xl: 24px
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
  prompt-dock:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  generate-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  media-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  model-tab:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  progress-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Luma frames generation as an exhibit: a dark room where video and 3D captures glow, with violet reserved for the generate action. Up close, the system reads as a near-black-first interface: `#0b0b0f` carries the page, `#f5f5f5` carries the words, and `#7c5cff` is the single saturated voice. Full-bleed media cards in a responsive grid, a floating prompt dock and a thin top nav that does not compete with the imagery.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 16px, which keeps the interface generously rounded.

**Key Characteristics:**
- Dark canvas so media glows
- Violet only on generate
- Floating dock at the bottom
- 16px radius on media
- Mono timestamps
- Single-accent hierarchy: `#7c5cff` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2b2b33` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#7c5cff` | Brand |
| `primary-deep` | `#9479ff` | Brand |
| `primary-soft` | `#3e2f7b` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#f5f5f5` | Text |
| `ink-secondary` | `#cdcdd0` | Text |
| `muted` | `#9b9ba3` | Text |
| `canvas` | `#0b0b0f` | Surface |
| `surface` | `#16161d` | Surface |
| `surface-strong` | `#212128` | Surface |

`#0b0b0f` is the canvas and `#16161d` is the first surface above it. `#f5f5f5` is the default text color, with `#9b9ba3` for secondary copy and `#2b2b33` for every divider. `#7c5cff` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Full-bleed media cards in a responsive grid, a floating prompt dock and a thin top nav that does not compete with the imagery.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2b2b33` divider separates most regions, and `#16161d` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 12px (inputs and small controls) through 16px (default) to 24px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Prompt dock** - canvas fill with a hairline boundary and typography from the body ramp.
- **Generate button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Media card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Model tab** - canvas fill with a hairline boundary and typography from the body ramp.
- **Progress bar** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #7c5cff for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#2b2b33`) for structure; reserve real shadows for overlays only.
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
