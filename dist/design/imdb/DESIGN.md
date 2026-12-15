---
version: alpha
name: IMDb-design-analysis
description: "IMDb design language: IMDb is a reference library: a yellow rating accent, dense lists and posters that organize films by every possible axis. The system is anchored on #ffffff with #f5c518 as the primary action color and #1b1b1b carrying type. A search-first header, a poster grid and a title page with cast, ratings and trivia in long sections."

colors:
  primary: "#f5c518"
  primary-deep: "#c9a214"
  primary-soft: "#fdf5d5"
  on-primary: "#141414"
  ink: "#1b1b1b"
  ink-secondary: "#3d3d3d"
  muted: "#666666"
  canvas: "#ffffff"
  surface: "#f7f7f7"
  surface-strong: "#eeeeee"
  hairline: "#e5e5e5"
  hairline-strong: "#b9b9b9"
  accent: "#a98a19"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Inter"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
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
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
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
  title-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  rating-badge:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  cast-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  search-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  watchlist-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
---

## Overview

IMDb is a reference library: a yellow rating accent, dense lists and posters that organize films by every possible axis. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1b1b1b` carries the words, and `#f5c518` is the single saturated voice. A search-first header, a poster grid and a title page with cast, ratings and trivia in long sections.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Yellow for brand and ratings
- 8px radius
- Dark poster imagery
- Dense 14px metadata
- Tabular ratings
- Single-accent hierarchy: `#f5c518` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e5e5` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#f5c518` | Brand |
| `primary-deep` | `#c9a214` | Brand |
| `primary-soft` | `#fdf5d5` | Brand |
| `on-primary` | `#141414` | Text |
| `ink` | `#1b1b1b` | Text |
| `ink-secondary` | `#3d3d3d` | Text |
| `muted` | `#666666` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f7f7f7` | Surface |
| `surface-strong` | `#eeeeee` | Surface |

`#ffffff` is the canvas and `#f7f7f7` is the first surface above it. `#1b1b1b` is the default text color, with `#666666` for secondary copy and `#e5e5e5` for every divider. `#f5c518` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A search-first header, a poster grid and a title page with cast, ratings and trivia in long sections.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e5e5` divider separates most regions, and `#f7f7f7` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Title card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Rating badge** - surface fill with no border; color is reserved for genuinely semantic states.
- **Cast row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Search bar** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Watchlist button** - filled with the primary color, pill-shaped, and used once per viewport.

## Do's and Don'ts

**Do**
- Keep #f5c518 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#e5e5e5`) for structure; reserve real shadows for overlays only.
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
