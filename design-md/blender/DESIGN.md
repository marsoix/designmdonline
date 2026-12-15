---
version: alpha
name: Blender-design-analysis
description: "Blender design language: Blender is a professional 3D workspace: charcoal panels, a bright orange accent and a viewport that always owns most of the screen. The system is anchored on #242424 with #ea7600 as the primary action color and #f2f2f2 carrying type. A viewport surrounded by dockable panels, a top menu bar and a properties editor on the right; the marketing site uses dark renders."

colors:
  primary: "#ea7600"
  primary-deep: "#ee8f2e"
  primary-soft: "#7d4914"
  on-primary: "#ffffff"
  ink: "#f2f2f2"
  ink-secondary: "#ceced2"
  muted: "#a1a1aa"
  canvas: "#242424"
  surface: "#2d2d2d"
  surface-strong: "#343434"
  hairline: "#3a3a3a"
  hairline-strong: "#626262"
  accent: "#eda155"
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
  md: 3px
  lg: 7px
  xl: 11px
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
  viewport-panel:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  tool-icon:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  property-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  menu-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  render-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
---

## Overview

Blender is a professional 3D workspace: charcoal panels, a bright orange accent and a viewport that always owns most of the screen. Up close, the system reads as a near-black-first interface: `#242424` carries the page, `#f2f2f2` carries the words, and `#ea7600` is the single saturated voice. A viewport surrounded by dockable panels, a top menu bar and a properties editor on the right; the marketing site uses dark renders.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 3px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Dark charcoal UI so renders pop
- Orange for active and primary
- 3px radii
- Dense 11px panel labels
- Mono for values
- Single-accent hierarchy: `#ea7600` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#3a3a3a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ea7600` | Brand |
| `primary-deep` | `#ee8f2e` | Brand |
| `primary-soft` | `#7d4914` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#f2f2f2` | Text |
| `ink-secondary` | `#ceced2` | Text |
| `muted` | `#a1a1aa` | Text |
| `canvas` | `#242424` | Surface |
| `surface` | `#2d2d2d` | Surface |
| `surface-strong` | `#343434` | Surface |

`#242424` is the canvas and `#2d2d2d` is the first surface above it. `#f2f2f2` is the default text color, with `#a1a1aa` for secondary copy and `#3a3a3a` for every divider. `#ea7600` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A viewport surrounded by dockable panels, a top menu bar and a properties editor on the right; the marketing site uses dark renders.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#3a3a3a` divider separates most regions, and `#2d2d2d` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 3px (default) to 11px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Viewport panel** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Tool icon** - canvas fill with a hairline boundary and typography from the body ramp.
- **Property row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Menu bar** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Render button** - filled with the primary color, pill-shaped, and used once per viewport.

## Do's and Don'ts

**Do**
- Keep #ea7600 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#3a3a3a`) for structure; reserve real shadows for overlays only.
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
