---
version: alpha
name: Adobe-design-analysis
description: "Adobe design language: Adobe splits into two voices: a white, red-accented marketing site and a dark, tool-dense application chrome where the canvas is the only bright surface. The system is anchored on #ffffff with #eb1000 as the primary action color and #2c2c2c carrying type. Marketing pages are editorial bands with product imagery; apps use a dark grey shell, a left tool strip and panels on panels."

colors:
  primary: "#eb1000"
  primary-deep: "#c10d00"
  primary-soft: "#fbd4d1"
  on-primary: "#ffffff"
  ink: "#2c2c2c"
  ink-secondary: "#4a4a4a"
  muted: "#6e6e6e"
  canvas: "#ffffff"
  surface: "#f5f5f5"
  surface-strong: "#ebebeb"
  hairline: "#e1e1e1"
  hairline-strong: "#b9b9b9"
  accent: "#1473e6"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Adobe Clean'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Adobe Clean'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Adobe Clean'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Adobe Clean'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Adobe Clean'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Adobe Clean'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Adobe Clean'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Adobe Clean', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Adobe Clean', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Adobe Clean', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Adobe Clean', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Adobe Clean', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 3px
  md: 4px
  lg: 8px
  xl: 12px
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
  panel-header:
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
  product-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  slider:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Adobe splits into two voices: a white, red-accented marketing site and a dark, tool-dense application chrome where the canvas is the only bright surface. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#2c2c2c` carries the words, and `#eb1000` is the single saturated voice. Marketing pages are editorial bands with product imagery; apps use a dark grey shell, a left tool strip and panels on panels.

Typographically, Adobe Clean handles display sizes while Adobe Clean keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 4px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Red only in marketing and the logo
- Apps stay neutral grey so the artwork owns the color
- 4px radii
- 12px UI type in apps
- Single-accent hierarchy: `#eb1000` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e1e1e1` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#eb1000` | Brand |
| `primary-deep` | `#c10d00` | Brand |
| `primary-soft` | `#fbd4d1` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#2c2c2c` | Text |
| `ink-secondary` | `#4a4a4a` | Text |
| `muted` | `#6e6e6e` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f5f5` | Surface |
| `surface-strong` | `#ebebeb` | Surface |

`#ffffff` is the canvas and `#f5f5f5` is the first surface above it. `#2c2c2c` is the default text color, with `#6e6e6e` for secondary copy and `#e1e1e1` for every divider. `#eb1000` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Adobe Clean", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Adobe Clean", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Marketing pages are editorial bands with product imagery; apps use a dark grey shell, a left tool strip and panels on panels.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e1e1e1` divider separates most regions, and `#f5f5f5` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 4px (default) to 12px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Tool icon** - canvas fill with a hairline boundary and typography from the body ramp.
- **Panel header** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Product card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Slider** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #eb1000 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Adobe Clean ramp before reaching for color.
- Use the hairline (`#e1e1e1`) for structure; reserve real shadows for overlays only.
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
