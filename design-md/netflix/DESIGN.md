---
version: alpha
name: Netflix-design-analysis
description: "Netflix design language: Netflix is a dark theater: a black canvas, one red accent, and a wall of posters that does the color work. The system is anchored on #141414 with #e50914 as the primary action color and #ffffff carrying type. A full-bleed billboard hero fades into horizontal carousels with minimal chrome and a top nav that turns solid on scroll."

colors:
  primary: "#e50914"
  primary-deep: "#ea353e"
  primary-soft: "#720f14"
  on-primary: "#ffffff"
  ink: "#ffffff"
  ink-secondary: "#dddddd"
  muted: "#b3b3b3"
  canvas: "#141414"
  surface: "#1f1f1f"
  surface-strong: "#292929"
  hairline: "#333333"
  hairline-strong: "#606060"
  accent: "#ee5f66"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "Netflix Sans"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Netflix Sans"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Netflix Sans"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Netflix Sans"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Netflix Sans"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Netflix Sans"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Netflix Sans"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Netflix Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Netflix Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Netflix Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Netflix Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Netflix Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 10px
  xl: 14px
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
  play-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  poster-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  carousel-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  top-nav:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  rating-badge:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Netflix is a dark theater: a black canvas, one red accent, and a wall of posters that does the color work. Up close, the system reads as a near-black-first interface: `#141414` carries the page, `#ffffff` carries the words, and `#e50914` is the single saturated voice. A full-bleed billboard hero fades into horizontal carousels with minimal chrome and a top nav that turns solid on scroll.

Typographically, Netflix Sans handles display sizes while Netflix Sans keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 6px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Black canvas with white type
- Red only for the logo and primary play
- Posters supply saturation
- Rows overflow horizontally with peeking cards
- Single-accent hierarchy: `#e50914` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#333333` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#e50914` | Brand |
| `primary-deep` | `#ea353e` | Brand |
| `primary-soft` | `#720f14` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#ffffff` | Text |
| `ink-secondary` | `#dddddd` | Text |
| `muted` | `#b3b3b3` | Text |
| `canvas` | `#141414` | Surface |
| `surface` | `#1f1f1f` | Surface |
| `surface-strong` | `#292929` | Surface |

`#141414` is the canvas and `#1f1f1f` is the first surface above it. `#ffffff` is the default text color, with `#b3b3b3` for secondary copy and `#333333` for every divider. `#e50914` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Netflix Sans, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Netflix Sans, "Helvetica Neue", Helvetica, Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A full-bleed billboard hero fades into horizontal carousels with minimal chrome and a top nav that turns solid on scroll.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#333333` divider separates most regions, and `#1f1f1f` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 6px (default) to 14px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Play button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Poster card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Carousel row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Top nav** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Rating badge** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #e50914 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Netflix Sans ramp before reaching for color.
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
