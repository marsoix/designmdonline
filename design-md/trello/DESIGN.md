---
version: alpha
name: Trello-design-analysis
description: "Trello design language: Trello is a board-first tool: a saturated blue workspace holding white lists, with almost all chrome reduced to small grey icons. The system is anchored on #f4f5f7 with #0c66e4 as the primary action color and #172b4d carrying type. Horizontal columns of stacked cards, each list a white panel with a header and an add-card affordance; the board background is the brand."

colors:
  primary: "#0c66e4"
  primary-deep: "#0a54bb"
  primary-soft: "#cadbf4"
  on-primary: "#ffffff"
  ink: "#172b4d"
  ink-secondary: "#394a67"
  muted: "#626f86"
  canvas: "#f4f5f7"
  surface: "#ffffff"
  surface-strong: "#eff0f3"
  hairline: "#dfe1e6"
  hairline-strong: "#b3b9c4"
  accent: "#0079bf"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Charlie Display'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Charlie Display'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Charlie Display'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Charlie Display'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Charlie Display'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Charlie Display'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Charlie Display'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Charlie Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Charlie Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Charlie Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Charlie Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Charlie Display', -apple-system, 'Segoe UI', sans-serif"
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
  list-panel:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  add-card-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  board-header:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  label-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Trello is a board-first tool: a saturated blue workspace holding white lists, with almost all chrome reduced to small grey icons. Up close, the system reads as a paper-first interface: `#f4f5f7` carries the page, `#172b4d` carries the words, and `#0c66e4` is the single saturated voice. Horizontal columns of stacked cards, each list a white panel with a header and an add-card affordance; the board background is the brand.

Typographically, Charlie Display handles display sizes while Charlie Display keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Blue board canvas with white list panels
- 8px card radius
- 13px dense card type
- Labels are small colored bars, not large badges
- Drag handles appear only on hover
- Single-accent hierarchy: `#0c66e4` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#dfe1e6` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0c66e4` | Brand |
| `primary-deep` | `#0a54bb` | Brand |
| `primary-soft` | `#cadbf4` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#172b4d` | Text |
| `ink-secondary` | `#394a67` | Text |
| `muted` | `#626f86` | Text |
| `canvas` | `#f4f5f7` | Surface |
| `surface` | `#ffffff` | Surface |
| `surface-strong` | `#eff0f3` | Surface |

`#f4f5f7` is the canvas and `#ffffff` is the first surface above it. `#172b4d` is the default text color, with `#626f86` for secondary copy and `#dfe1e6` for every divider. `#0c66e4` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Charlie Display", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Charlie Display", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Horizontal columns of stacked cards, each list a white panel with a header and an add-card affordance; the board background is the brand.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#dfe1e6` divider separates most regions, and `#ffffff` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **List panel** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Add card button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Board header** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Label chip** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #0c66e4 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Charlie Display ramp before reaching for color.
- Use the hairline (`#dfe1e6`) for structure; reserve real shadows for overlays only.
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
