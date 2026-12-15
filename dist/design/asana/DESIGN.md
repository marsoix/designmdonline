---
version: alpha
name: Asana-design-analysis
description: "Asana design language: Asana is a calm work surface: white boards on warm grey chrome, coral for the one action that matters and typography that stays out of the way. The system is anchored on #ffffff with #f06a6a as the primary action color and #151b1d carrying type. A left rail of projects, a kanban board of cards and a right detail pane; the primary CTA sits in the top bar as a compact pill."

colors:
  primary: "#f06a6a"
  primary-deep: "#c55757"
  primary-soft: "#fce4e4"
  on-primary: "#ffffff"
  ink: "#151b1d"
  ink-secondary: "#394148"
  muted: "#64707d"
  canvas: "#ffffff"
  surface: "#f9f8f8"
  surface-strong: "#f1efee"
  hairline: "#e8e6e4"
  hairline-strong: "#bab9b8"
  accent: "#4573d2"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Inter"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Inter"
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
  board-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  pill-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  tab-underline:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  avatar-stack:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  status-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Asana is a calm work surface: white boards on warm grey chrome, coral for the one action that matters and typography that stays out of the way. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#151b1d` carries the words, and `#f06a6a` is the single saturated voice. A left rail of projects, a kanban board of cards and a right detail pane; the primary CTA sits in the top bar as a compact pill.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Coral for primary actions only
- Blue for links
- 8px card radius
- Dense 13px metadata
- Generous 16-24px gutters between board columns
- Single-accent hierarchy: `#f06a6a` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e8e6e4` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#f06a6a` | Brand |
| `primary-deep` | `#c55757` | Brand |
| `primary-soft` | `#fce4e4` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#151b1d` | Text |
| `ink-secondary` | `#394148` | Text |
| `muted` | `#64707d` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f9f8f8` | Surface |
| `surface-strong` | `#f1efee` | Surface |

`#ffffff` is the canvas and `#f9f8f8` is the first surface above it. `#151b1d` is the default text color, with `#64707d` for secondary copy and `#e8e6e4` for every divider. `#f06a6a` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left rail of projects, a kanban board of cards and a right detail pane; the primary CTA sits in the top bar as a compact pill.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e8e6e4` divider separates most regions, and `#f9f8f8` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Board card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Pill button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Tab underline** - canvas fill with a hairline boundary and typography from the body ramp.
- **Avatar stack** - canvas fill with a hairline boundary and typography from the body ramp.
- **Status chip** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #f06a6a for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#e8e6e4`) for structure; reserve real shadows for overlays only.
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
