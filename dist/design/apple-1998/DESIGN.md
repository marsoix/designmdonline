---
version: alpha
name: Apple (1998)-design-analysis
description: "Apple (1998) design language: Apple in 1998 was the iMac era: a white page, Garamond headlines and a colorful translucent product with a single tagline. The system is anchored on #ffffff with #000000 as the primary action color and #000000 carrying type. A centered product hero, a short row of navigation links and a footer of small legal text."

colors:
  primary: "#000000"
  primary-deep: "#000000"
  primary-soft: "#d1d1d1"
  on-primary: "#ffffff"
  ink: "#000000"
  ink-secondary: "#2e2e2e"
  muted: "#666666"
  canvas: "#ffffff"
  surface: "#f7f7f7"
  surface-strong: "#e2e2e2"
  hairline: "#cccccc"
  hairline-strong: "#9f9f9f"
  accent: "#00aaff"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Georgia"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Georgia"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Georgia"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Georgia"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Georgia"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Georgia"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Georgia"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Georgia, 'Times New Roman', serif"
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
  product-hero:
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
  tagline-block:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  footer:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  color-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Apple in 1998 was the iMac era: a white page, Garamond headlines and a colorful translucent product with a single tagline. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#000000` carries the words, and `#000000` is the single saturated voice. A centered product hero, a short row of navigation links and a footer of small legal text.

Typographically, Georgia handles display sizes while Georgia keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- White canvas
- Black Garamond display
- 0px radius
- Bright product color
- Tiny 10px legal text
- Single-accent hierarchy: `#000000` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#cccccc` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#000000` | Brand |
| `primary-deep` | `#000000` | Brand |
| `primary-soft` | `#d1d1d1` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#000000` | Text |
| `ink-secondary` | `#2e2e2e` | Text |
| `muted` | `#666666` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f7f7f7` | Surface |
| `surface-strong` | `#e2e2e2` | Surface |

`#ffffff` is the canvas and `#f7f7f7` is the first surface above it. `#000000` is the default text color, with `#666666` for secondary copy and `#cccccc` for every divider. `#000000` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Georgia, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Georgia, "Times New Roman", serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A centered product hero, a short row of navigation links and a footer of small legal text.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#cccccc` divider separates most regions, and `#f7f7f7` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Product hero** - canvas fill with a hairline boundary and typography from the body ramp.
- **Nav link** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Tagline block** - surface fill with no border; color is reserved for genuinely semantic states.
- **Footer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Color chip** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #000000 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Georgia ramp before reaching for color.
- Use the hairline (`#cccccc`) for structure; reserve real shadows for overlays only.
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
