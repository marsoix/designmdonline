---
version: alpha
name: The New York Times-design-analysis
description: "The New York Times design language: The New York Times is print logic on screen: a black masthead, a serif hierarchy and column rules that organize dense information. The system is anchored on #ffffff with #121212 as the primary action color and #121212 carrying type. A multi-column front page on desktop, collapsing to a single reading column; article pages are a narrow measure with generous type."

colors:
  primary: "#121212"
  primary-deep: "#0f0f0f"
  primary-soft: "#d4d4d4"
  on-primary: "#ffffff"
  ink: "#121212"
  ink-secondary: "#383838"
  muted: "#666666"
  canvas: "#ffffff"
  surface: "#f7f7f5"
  surface-strong: "#ededec"
  hairline: "#e2e2e2"
  hairline-strong: "#b4b4b4"
  accent: "#121212"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Cheltenham', Georgia, serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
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
  headline-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  article-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  section-nav:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  byline:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  pull-quote:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

The New York Times is print logic on screen: a black masthead, a serif hierarchy and column rules that organize dense information. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#121212` carries the words, and `#121212` is the single saturated voice. A multi-column front page on desktop, collapsing to a single reading column; article pages are a narrow measure with generous type.

Typographically, Cheltenham handles display sizes while Helvetica Neue keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Black and white only
- Serif for headlines, sans for UI
- 1px rules
- 0px radius
- 20px article body at 1.5 line height
- Single-accent hierarchy: `#121212` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e2e2e2` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#121212` | Brand |
| `primary-deep` | `#0f0f0f` | Brand |
| `primary-soft` | `#d4d4d4` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#121212` | Text |
| `ink-secondary` | `#383838` | Text |
| `muted` | `#666666` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f7f7f5` | Surface |
| `surface-strong` | `#ededec` | Surface |

`#ffffff` is the canvas and `#f7f7f5` is the first surface above it. `#121212` is the default text color, with `#666666` for secondary copy and `#e2e2e2` for every divider. `#121212` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Cheltenham", Georgia, serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Helvetica Neue", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A multi-column front page on desktop, collapsing to a single reading column; article pages are a narrow measure with generous type.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e2e2e2` divider separates most regions, and `#f7f7f5` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Headline block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Article card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Section nav** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Byline** - canvas fill with a hairline boundary and typography from the body ramp.
- **Pull quote** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #121212 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Helvetica Neue ramp before reaching for color.
- Use the hairline (`#e2e2e2`) for structure; reserve real shadows for overlays only.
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
