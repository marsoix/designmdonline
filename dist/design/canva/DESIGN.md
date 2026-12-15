---
version: alpha
name: Canva-design-analysis
description: "Canva design language: Canva's language is optimistic and template-first: a white workspace, a violet-to-teal gradient reserved for brand moments and rounded everything. The system is anchored on #ffffff with #8b3dff as the primary action color and #0d1216 carrying type. A left tool rail, a centered canvas and a right properties panel; the home screen leads with large template thumbnails and a single search field."

colors:
  primary: "#8b3dff"
  primary-deep: "#7232d1"
  primary-soft: "#eadcff"
  on-primary: "#ffffff"
  ink: "#0d1216"
  ink-secondary: "#313a43"
  muted: "#5c6b7a"
  canvas: "#ffffff"
  surface: "#f2f4f7"
  surface-strong: "#eaecf0"
  hairline: "#e1e4e8"
  hairline-strong: "#b2b6ba"
  accent: "#00c4cc"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Canva Sans'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Canva Sans'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Canva Sans'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Canva Sans'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Canva Sans'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Canva Sans'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Canva Sans'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Canva Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Canva Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Canva Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Canva Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Canva Sans', -apple-system, 'Segoe UI', sans-serif"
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
  template-card:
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
  tool-icon:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  search-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  color-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Canva's language is optimistic and template-first: a white workspace, a violet-to-teal gradient reserved for brand moments and rounded everything. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#0d1216` carries the words, and `#8b3dff` is the single saturated voice. A left tool rail, a centered canvas and a right properties panel; the home screen leads with large template thumbnails and a single search field.

Typographically, Canva Sans handles display sizes while Canva Sans keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 10px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Gradient only on brand surfaces
- Violet primary
- 10px radius on cards
- Thumbnails carry most of the color
- Friendly 15px body
- Single-accent hierarchy: `#8b3dff` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e1e4e8` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#8b3dff` | Brand |
| `primary-deep` | `#7232d1` | Brand |
| `primary-soft` | `#eadcff` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#0d1216` | Text |
| `ink-secondary` | `#313a43` | Text |
| `muted` | `#5c6b7a` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f2f4f7` | Surface |
| `surface-strong` | `#eaecf0` | Surface |

`#ffffff` is the canvas and `#f2f4f7` is the first surface above it. `#0d1216` is the default text color, with `#5c6b7a` for secondary copy and `#e1e4e8` for every divider. `#8b3dff` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Canva Sans", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Canva Sans", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left tool rail, a centered canvas and a right properties panel; the home screen leads with large template thumbnails and a single search field.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e1e4e8` divider separates most regions, and `#f2f4f7` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 6px (inputs and small controls) through 10px (default) to 18px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Template card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Tool icon** - canvas fill with a hairline boundary and typography from the body ramp.
- **Search bar** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Color chip** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #8b3dff for primary actions, active states and one accent moment per view.
- Build hierarchy with the Canva Sans ramp before reaching for color.
- Use the hairline (`#e1e4e8`) for structure; reserve real shadows for overlays only.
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
