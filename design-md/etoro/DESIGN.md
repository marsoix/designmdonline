---
version: alpha
name: eToro-design-analysis
description: "eToro design language: eToro is a dark trading floor with a green accent: charts, position tables and a social feed of traders sharing calls. The system is anchored on #0b0b0b with #6abf4b as the primary action color and #ffffff carrying type. A watchlist on the left, a chart center and a trader feed on the right; the app stays dense on every screen."

colors:
  primary: "#6abf4b"
  primary-deep: "#85cb6b"
  primary-soft: "#365c28"
  on-primary: "#ffffff"
  ink: "#ffffff"
  ink-secondary: "#d6d6d6"
  muted: "#a3a3a3"
  canvas: "#0b0b0b"
  surface: "#151515"
  surface-strong: "#202020"
  hairline: "#2a2a2a"
  hairline-strong: "#595959"
  accent: "#9ed58a"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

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
  stock-chart:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  trade-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  trader-post:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  watchlist-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  position-table:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
---

## Overview

eToro is a dark trading floor with a green accent: charts, position tables and a social feed of traders sharing calls. Up close, the system reads as a near-black-first interface: `#0b0b0b` carries the page, `#ffffff` carries the words, and `#6abf4b` is the single saturated voice. A watchlist on the left, a chart center and a trader feed on the right; the app stays dense on every screen.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Dark terminal
- Green for buy and gains
- Red for sell and losses
- 8px radius
- Dense 12px tables
- Avatars in the social feed
- Single-accent hierarchy: `#6abf4b` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2a2a2a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#6abf4b` | Brand |
| `primary-deep` | `#85cb6b` | Brand |
| `primary-soft` | `#365c28` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#ffffff` | Text |
| `ink-secondary` | `#d6d6d6` | Text |
| `muted` | `#a3a3a3` | Text |
| `canvas` | `#0b0b0b` | Surface |
| `surface` | `#151515` | Surface |
| `surface-strong` | `#202020` | Surface |

`#0b0b0b` is the canvas and `#151515` is the first surface above it. `#ffffff` is the default text color, with `#a3a3a3` for secondary copy and `#2a2a2a` for every divider. `#6abf4b` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A watchlist on the left, a chart center and a trader feed on the right; the app stays dense on every screen.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2a2a2a` divider separates most regions, and `#151515` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Stock chart** - canvas fill with a hairline boundary and typography from the body ramp.
- **Trade button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Trader post** - canvas fill with a hairline boundary and typography from the body ramp.
- **Watchlist row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Position table** - tabular figures, hairline row dividers, and a hover fill one step above canvas.

## Do's and Don'ts

**Do**
- Keep #6abf4b for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#2a2a2a`) for structure; reserve real shadows for overlays only.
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
