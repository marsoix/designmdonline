---
version: alpha
name: Accenture-design-analysis
description: "Accenture design language: Accenture is corporate consulting: a purple accent, white editorial pages and case studies that balance ambition with evidence. The system is anchored on #ffffff with #a100ff as the primary action color and #1b1b1b carrying type. A wide hero, case-study cards and a report library; inner pages use a narrow prose measure."

colors:
  primary: "#a100ff"
  primary-deep: "#8400d1"
  primary-soft: "#eed1ff"
  on-primary: "#ffffff"
  ink: "#1b1b1b"
  ink-secondary: "#3f3c44"
  muted: "#6b6576"
  canvas: "#ffffff"
  surface: "#faf5ff"
  surface-strong: "#f5ebff"
  hairline: "#f0e0ff"
  hairline-strong: "#c1b5cd"
  accent: "#7209af"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Graphik'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Graphik'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Graphik'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Graphik'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Graphik'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Graphik'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Graphik'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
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
  case-study-card:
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
  report-tile:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  nav-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  stat-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Accenture is corporate consulting: a purple accent, white editorial pages and case studies that balance ambition with evidence. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1b1b1b` carries the words, and `#a100ff` is the single saturated voice. A wide hero, case-study cards and a report library; inner pages use a narrow prose measure.

Typographically, Graphik handles display sizes while Graphik keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Purple for brand and primary
- 0px radius
- 16px body
- Editorial photography
- Dense report metadata
- Single-accent hierarchy: `#a100ff` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#f0e0ff` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#a100ff` | Brand |
| `primary-deep` | `#8400d1` | Brand |
| `primary-soft` | `#eed1ff` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1b1b1b` | Text |
| `ink-secondary` | `#3f3c44` | Text |
| `muted` | `#6b6576` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#faf5ff` | Surface |
| `surface-strong` | `#f5ebff` | Surface |

`#ffffff` is the canvas and `#faf5ff` is the first surface above it. `#1b1b1b` is the default text color, with `#6b6576` for secondary copy and `#f0e0ff` for every divider. `#a100ff` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Graphik", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Graphik", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A wide hero, case-study cards and a report library; inner pages use a narrow prose measure.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#f0e0ff` divider separates most regions, and `#faf5ff` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Case study card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Report tile** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Nav item** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Stat block** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #a100ff for primary actions, active states and one accent moment per view.
- Build hierarchy with the Graphik ramp before reaching for color.
- Use the hairline (`#f0e0ff`) for structure; reserve real shadows for overlays only.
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
