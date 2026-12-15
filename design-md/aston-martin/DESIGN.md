---
version: alpha
name: Aston Martin-design-analysis
description: "Aston Martin design language: Aston Martin is racing-green luxury: cinematic photography, a restrained palette and specs presented like a heritage document. The system is anchored on #0a0a0a with #005640 as the primary action color and #f5f5f5 carrying type. A model hero, heritage story sections and a configurator with a technical summary."

colors:
  primary: "#005640"
  primary-deep: "#2e7462"
  primary-soft: "#062c22"
  on-primary: "#ffffff"
  ink: "#f5f5f5"
  ink-secondary: "#d0d0d0"
  muted: "#a3a3a3"
  canvas: "#0a0a0a"
  surface: "#121a17"
  surface-strong: "#1b2520"
  hairline: "#233029"
  hairline-strong: "#515b56"
  accent: "#568e7f"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Georgia, serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Georgia, serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Georgia, serif"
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
  model-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  spec-table:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  configurator-step:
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
  story-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Aston Martin is racing-green luxury: cinematic photography, a restrained palette and specs presented like a heritage document. Up close, the system reads as a near-black-first interface: `#0a0a0a` carries the page, `#f5f5f5` carries the words, and `#005640` is the single saturated voice. A model hero, heritage story sections and a configurator with a technical summary.

Typographically, Georgia handles display sizes while Helvetica Neue keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Racing green accent
- Black canvas
- 0px radius
- Cinematic imagery
- Serif display accents
- Single-accent hierarchy: `#005640` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#233029` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#005640` | Brand |
| `primary-deep` | `#2e7462` | Brand |
| `primary-soft` | `#062c22` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#f5f5f5` | Text |
| `ink-secondary` | `#d0d0d0` | Text |
| `muted` | `#a3a3a3` | Text |
| `canvas` | `#0a0a0a` | Surface |
| `surface` | `#121a17` | Surface |
| `surface-strong` | `#1b2520` | Surface |

`#0a0a0a` is the canvas and `#121a17` is the first surface above it. `#f5f5f5` is the default text color, with `#a3a3a3` for secondary copy and `#233029` for every divider. `#005640` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Georgia, serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Helvetica Neue", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A model hero, heritage story sections and a configurator with a technical summary.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#233029` divider separates most regions, and `#121a17` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Model card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Spec table** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Configurator step** - canvas fill with a hairline boundary and typography from the body ramp.
- **Primary button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Story block** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #005640 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Helvetica Neue ramp before reaching for color.
- Use the hairline (`#233029`) for structure; reserve real shadows for overlays only.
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
