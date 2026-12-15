---
version: alpha
name: Robinhood-design-analysis
description: "Robinhood design language: Robinhood is a black trading app lit by green: oversized charts, tabular prices and a serif voice in marketing that feels almost editorial. The system is anchored on #000000 with #00c805 as the primary action color and #ffffff carrying type. A portfolio header, a large chart and a scrollable watchlist; the marketing site uses cream backgrounds and serif headlines."

colors:
  primary: "#00c805"
  primary-deep: "#2ed232"
  primary-soft: "#005a02"
  on-primary: "#ffffff"
  ink: "#ffffff"
  ink-secondary: "#d6d6d6"
  muted: "#a3a3a3"
  canvas: "#000000"
  surface: "#111111"
  surface-strong: "#1e1e1e"
  hairline: "#2a2a2a"
  hairline-strong: "#595959"
  accent: "#59db5d"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "'Georgia', serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Georgia', serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Georgia', serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Georgia', serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Georgia', serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Georgia', serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Georgia', serif"
    fontSize: 18px
    fontWeight: 500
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
  xs: 8px
  sm: 10px
  md: 12px
  lg: 16px
  xl: 20px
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
  buy-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  watchlist-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  balance-header:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  toggle:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Robinhood is a black trading app lit by green: oversized charts, tabular prices and a serif voice in marketing that feels almost editorial. Up close, the system reads as a near-black-first interface: `#000000` carries the page, `#ffffff` carries the words, and `#00c805` is the single saturated voice. A portfolio header, a large chart and a scrollable watchlist; the marketing site uses cream backgrounds and serif headlines.

Typographically, Georgia handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 12px, which keeps the interface generously rounded.

**Key Characteristics:**
- Black canvas
- Green for gains and primary
- Red for losses only
- 12px radius cards
- Tabular figures
- Serif in marketing and sans in the app
- Single-accent hierarchy: `#00c805` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2a2a2a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#00c805` | Brand |
| `primary-deep` | `#2ed232` | Brand |
| `primary-soft` | `#005a02` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#ffffff` | Text |
| `ink-secondary` | `#d6d6d6` | Text |
| `muted` | `#a3a3a3` | Text |
| `canvas` | `#000000` | Surface |
| `surface` | `#111111` | Surface |
| `surface-strong` | `#1e1e1e` | Surface |

`#000000` is the canvas and `#111111` is the first surface above it. `#ffffff` is the default text color, with `#a3a3a3` for secondary copy and `#2a2a2a` for every divider. `#00c805` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Georgia", serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A portfolio header, a large chart and a scrollable watchlist; the marketing site uses cream backgrounds and serif headlines.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2a2a2a` divider separates most regions, and `#111111` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 8px (inputs and small controls) through 12px (default) to 20px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Stock chart** - canvas fill with a hairline boundary and typography from the body ramp.
- **Buy button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Watchlist row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Balance header** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Toggle** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #00c805 for primary actions, active states and one accent moment per view.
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
