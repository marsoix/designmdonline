---
version: alpha
name: Bloomberg-design-analysis
description: "Bloomberg design language: Bloomberg is information density with authority: a black terminal surface, amber data accents and editorial headlines that never feel casual. The system is anchored on #000000 with #ffb800 as the primary action color and #f5f5f5 carrying type. Terminal panels packed with numbers; the media site uses a black masthead and a dense headline grid."

colors:
  primary: "#ffb800"
  primary-deep: "#ffc52e"
  primary-soft: "#735300"
  on-primary: "#141414"
  ink: "#f5f5f5"
  ink-secondary: "#d0d0d0"
  muted: "#a3a3a3"
  canvas: "#000000"
  surface: "#111111"
  surface-strong: "#1e1e1e"
  hairline: "#2a2a2a"
  hairline-strong: "#575757"
  accent: "#fccd56"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Bloomberg Serif', Georgia, serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Bloomberg Sans', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Bloomberg Sans', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Bloomberg Sans', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Bloomberg Sans', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Bloomberg Sans', Arial, sans-serif"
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
  data-table:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  headline-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  ticker:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  terminal-panel:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
---

## Overview

Bloomberg is information density with authority: a black terminal surface, amber data accents and editorial headlines that never feel casual. Up close, the system reads as a near-black-first interface: `#000000` carries the page, `#f5f5f5` carries the words, and `#ffb800` is the single saturated voice. Terminal panels packed with numbers; the media site uses a black masthead and a dense headline grid.

Typographically, Bloomberg Serif handles display sizes while Bloomberg Sans keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 2px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Black canvas
- Amber for terminal data
- Dense 12px mono
- Red for negative numbers
- Editorial serif headlines on the media site
- Single-accent hierarchy: `#ffb800` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2a2a2a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ffb800` | Brand |
| `primary-deep` | `#ffc52e` | Brand |
| `primary-soft` | `#735300` | Brand |
| `on-primary` | `#141414` | Text |
| `ink` | `#f5f5f5` | Text |
| `ink-secondary` | `#d0d0d0` | Text |
| `muted` | `#a3a3a3` | Text |
| `canvas` | `#000000` | Surface |
| `surface` | `#111111` | Surface |
| `surface-strong` | `#1e1e1e` | Surface |

`#000000` is the canvas and `#111111` is the first surface above it. `#f5f5f5` is the default text color, with `#a3a3a3` for secondary copy and `#2a2a2a` for every divider. `#ffb800` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Bloomberg Serif", Georgia, serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Bloomberg Sans", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Terminal panels packed with numbers; the media site uses a black masthead and a dense headline grid.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2a2a2a` divider separates most regions, and `#111111` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 2px (default) to 10px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Data table** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Headline card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Ticker** - canvas fill with a hairline boundary and typography from the body ramp.
- **Terminal panel** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Primary button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.

## Do's and Don'ts

**Do**
- Keep #ffb800 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Bloomberg Sans ramp before reaching for color.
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
