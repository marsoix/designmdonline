---
version: alpha
name: Coolors-design-analysis
description: "Coolors design language: Coolors is a white stage for color: oversized swatches, tiny UI labels and a keyboard-first flow that keeps the palette the hero. The system is anchored on #ffffff with #111111 as the primary action color and #111111 carrying type. Five full-height color columns on desktop, collapsing to stacked swatches on mobile, with a toolbar floating above."

colors:
  primary: "#111111"
  primary-deep: "#0e0e0e"
  primary-soft: "#d4d4d4"
  on-primary: "#ffffff"
  ink: "#111111"
  ink-secondary: "#3a3a3a"
  muted: "#6b6b6b"
  canvas: "#ffffff"
  surface: "#f5f5f5"
  surface-strong: "#ededed"
  hairline: "#e5e5e5"
  hairline-strong: "#b6b6b6"
  accent: "#111111"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Inter"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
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
  swatch-column:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  generate-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  lock-toggle:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  export-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  palette-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
---

## Overview

Coolors is a white stage for color: oversized swatches, tiny UI labels and a keyboard-first flow that keeps the palette the hero. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#111111` carries the words, and `#111111` is the single saturated voice. Five full-height color columns on desktop, collapsing to stacked swatches on mobile, with a toolbar floating above.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- The palette is the layout
- The UI is small and monochrome
- 8px radius
- Mono hex values
- Instant keyboard feedback
- Single-accent hierarchy: `#111111` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e5e5` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#111111` | Brand |
| `primary-deep` | `#0e0e0e` | Brand |
| `primary-soft` | `#d4d4d4` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#111111` | Text |
| `ink-secondary` | `#3a3a3a` | Text |
| `muted` | `#6b6b6b` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f5f5` | Surface |
| `surface-strong` | `#ededed` | Surface |

`#ffffff` is the canvas and `#f5f5f5` is the first surface above it. `#111111` is the default text color, with `#6b6b6b` for secondary copy and `#e5e5e5` for every divider. `#111111` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Five full-height color columns on desktop, collapsing to stacked swatches on mobile, with a toolbar floating above.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e5e5` divider separates most regions, and `#f5f5f5` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Swatch column** - canvas fill with a hairline boundary and typography from the body ramp.
- **Generate button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Lock toggle** - canvas fill with a hairline boundary and typography from the body ramp.
- **Export button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Palette row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.

## Do's and Don'ts

**Do**
- Keep #111111 for primary actions, active states and one accent moment per view.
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
