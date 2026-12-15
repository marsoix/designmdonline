---
version: alpha
name: Photopea-design-analysis
description: "Photopea design language: Photopea is a familiar desktop editor in a tab: grey chrome, a blue accent and panels dense enough for professional work. The system is anchored on #323232 with #4a90e2 as the primary action color and #e8e8e8 carrying type. Tool strip left, document canvas center, layers and properties right; the marketing page is a single light screen."

colors:
  primary: "#4a90e2"
  primary-deep: "#6ba4e7"
  primary-soft: "#3d5c81"
  on-primary: "#ffffff"
  ink: "#e8e8e8"
  ink-secondary: "#c8c8c8"
  muted: "#a0a0a0"
  canvas: "#323232"
  surface: "#3d3d3d"
  surface-strong: "#444444"
  hairline: "#4a4a4a"
  hairline-strong: "#6d6d6d"
  accent: "#81afe4"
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
  tool-icon:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  layer-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  property-input:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  menu-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
---

## Overview

Photopea is a familiar desktop editor in a tab: grey chrome, a blue accent and panels dense enough for professional work. Up close, the system reads as a near-black-first interface: `#323232` carries the page, `#e8e8e8` carries the words, and `#4a90e2` is the single saturated voice. Tool strip left, document canvas center, layers and properties right; the marketing page is a single light screen.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 2px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Grey chrome around the canvas
- Blue for selection and active tools
- 2px radii
- 11px labels
- Mono for dimensions
- Single-accent hierarchy: `#4a90e2` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#4a4a4a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#4a90e2` | Brand |
| `primary-deep` | `#6ba4e7` | Brand |
| `primary-soft` | `#3d5c81` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#e8e8e8` | Text |
| `ink-secondary` | `#c8c8c8` | Text |
| `muted` | `#a0a0a0` | Text |
| `canvas` | `#323232` | Surface |
| `surface` | `#3d3d3d` | Surface |
| `surface-strong` | `#444444` | Surface |

`#323232` is the canvas and `#3d3d3d` is the first surface above it. `#e8e8e8` is the default text color, with `#a0a0a0` for secondary copy and `#4a4a4a` for every divider. `#4a90e2` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Tool strip left, document canvas center, layers and properties right; the marketing page is a single light screen.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#4a4a4a` divider separates most regions, and `#3d3d3d` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 2px (default) to 10px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Tool icon** - canvas fill with a hairline boundary and typography from the body ramp.
- **Layer row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Property input** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Menu item** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Primary button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.

## Do's and Don'ts

**Do**
- Keep #4a90e2 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#4a4a4a`) for structure; reserve real shadows for overlays only.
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
