---
version: alpha
name: YouTube-design-analysis
description: "YouTube design language: YouTube is a thumbnail-first video grid where the red play mark is the only brand moment and the interface itself stays grey and quiet. The system is anchored on #ffffff with #ff0033 as the primary action color and #0f0f0f carrying type. A fixed top bar with search, a collapsible left rail, and a responsive grid of 16:9 thumbnails with two-line titles below."

colors:
  primary: "#ff0033"
  primary-deep: "#d1002a"
  primary-soft: "#ffd1da"
  on-primary: "#ffffff"
  ink: "#0f0f0f"
  ink-secondary: "#333333"
  muted: "#606060"
  canvas: "#ffffff"
  surface: "#f9f9f9"
  surface-strong: "#efefef"
  hairline: "#e5e5e5"
  hairline-strong: "#b6b6b6"
  accent: "#065fd4"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Roboto"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Roboto"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Roboto"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Roboto"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Roboto"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Roboto"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Roboto"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Roboto, Arial, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 18px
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
  search-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  play-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  video-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  chip-filter:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  subscribe-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
---

## Overview

YouTube is a thumbnail-first video grid where the red play mark is the only brand moment and the interface itself stays grey and quiet. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#0f0f0f` carries the words, and `#ff0033` is the single saturated voice. A fixed top bar with search, a collapsible left rail, and a responsive grid of 16:9 thumbnails with two-line titles below.

Typographically, Roboto handles display sizes while Roboto keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 10px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Red is limited to the logo, play and subscribed states
- Thumbnails carry the color
- 10px radius on video cards
- Roboto at 500 for titles
- Single-accent hierarchy: `#ff0033` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e5e5` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff0033` | Brand |
| `primary-deep` | `#d1002a` | Brand |
| `primary-soft` | `#ffd1da` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#0f0f0f` | Text |
| `ink-secondary` | `#333333` | Text |
| `muted` | `#606060` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f9f9f9` | Surface |
| `surface-strong` | `#efefef` | Surface |

`#ffffff` is the canvas and `#f9f9f9` is the first surface above it. `#0f0f0f` is the default text color, with `#606060` for secondary copy and `#e5e5e5` for every divider. `#ff0033` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Roboto, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Roboto, Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A fixed top bar with search, a collapsible left rail, and a responsive grid of 16:9 thumbnails with two-line titles below.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e5e5` divider separates most regions, and `#f9f9f9` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 6px (inputs and small controls) through 10px (default) to 18px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Search bar** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Play button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Video card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Chip filter** - surface fill with no border; color is reserved for genuinely semantic states.
- **Subscribe button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.

## Do's and Don'ts

**Do**
- Keep #ff0033 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Roboto ramp before reaching for color.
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
