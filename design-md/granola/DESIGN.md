---
version: alpha
name: Granola-design-analysis
description: "Granola design language: Granola feels like a paper notebook: a warm cream page, a restrained green accent and notes that read as prose rather than database rows. The system is anchored on #fbf9f4 with #2f5d3a as the primary action color and #1c1b17 carrying type. A list of meetings on the left and a long note column on the right, with a floating composer at the bottom."

colors:
  primary: "#2f5d3a"
  primary-deep: "#274c30"
  primary-soft: "#d6ddd3"
  on-primary: "#ffffff"
  ink: "#1c1b17"
  ink-secondary: "#413f37"
  muted: "#6f6a5e"
  canvas: "#fbf9f4"
  surface: "#f3efe6"
  surface-strong: "#ebe6db"
  hairline: "#e3ddd0"
  hairline-strong: "#b7b2a7"
  accent: "#28462e"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Georgia', 'Times New Roman', serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Georgia', 'Times New Roman', serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Georgia', 'Times New Roman', serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Georgia', 'Times New Roman', serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Georgia', 'Times New Roman', serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Georgia', 'Times New Roman', serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Georgia', 'Times New Roman', serif"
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
  note-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  composer:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  meeting-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  action-item-checkbox:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  summary-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Granola feels like a paper notebook: a warm cream page, a restrained green accent and notes that read as prose rather than database rows. Up close, the system reads as a paper-first interface: `#fbf9f4` carries the page, `#1c1b17` carries the words, and `#2f5d3a` is the single saturated voice. A list of meetings on the left and a long note column on the right, with a floating composer at the bottom.

Typographically, Georgia handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 10px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Cream instead of white
- Green used sparingly
- Serif for note headings
- 10px radius
- Generous line height
- Single-accent hierarchy: `#2f5d3a` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e3ddd0` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#2f5d3a` | Brand |
| `primary-deep` | `#274c30` | Brand |
| `primary-soft` | `#d6ddd3` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1c1b17` | Text |
| `ink-secondary` | `#413f37` | Text |
| `muted` | `#6f6a5e` | Text |
| `canvas` | `#fbf9f4` | Surface |
| `surface` | `#f3efe6` | Surface |
| `surface-strong` | `#ebe6db` | Surface |

`#fbf9f4` is the canvas and `#f3efe6` is the first surface above it. `#1c1b17` is the default text color, with `#6f6a5e` for secondary copy and `#e3ddd0` for every divider. `#2f5d3a` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Georgia", "Times New Roman", serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A list of meetings on the left and a long note column on the right, with a floating composer at the bottom.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e3ddd0` divider separates most regions, and `#f3efe6` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 6px (inputs and small controls) through 10px (default) to 18px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Note card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Composer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Meeting row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Action item checkbox** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Summary chip** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #2f5d3a for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#e3ddd0`) for structure; reserve real shadows for overlays only.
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
