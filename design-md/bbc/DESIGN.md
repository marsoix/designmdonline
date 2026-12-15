---
version: alpha
name: BBC-design-analysis
description: "BBC design language: The BBC is a public-information system: Reith typography, red section markers and a dense grid that puts headlines first. The system is anchored on #ffffff with #bb1919 as the primary action color and #111111 carrying type. A modular front page of story blocks, a top nav of sections and article pages with a narrow measure and media above."

colors:
  primary: "#bb1919"
  primary-deep: "#991515"
  primary-soft: "#f3d6d6"
  on-primary: "#ffffff"
  ink: "#111111"
  ink-secondary: "#343434"
  muted: "#5f5f5f"
  canvas: "#ffffff"
  surface: "#f5f5f5"
  surface-strong: "#ededed"
  hairline: "#e5e5e5"
  hairline-strong: "#b6b6b6"
  accent: "#801616"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Reith Serif', Georgia, serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Reith Sans', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Reith Sans', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Reith Sans', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Reith Sans', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Reith Sans', Arial, sans-serif"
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
  button-primary:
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
  section-tab:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  media-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  headline:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  share-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
---

## Overview

The BBC is a public-information system: Reith typography, red section markers and a dense grid that puts headlines first. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#111111` carries the words, and `#bb1919` is the single saturated voice. A modular front page of story blocks, a top nav of sections and article pages with a narrow measure and media above.

Typographically, Reith Serif handles display sizes while Reith Sans keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Red only for section markers and brand
- 0px radius
- Reith Sans for UI and Reith Serif for editorial
- Dense 14px metadata
- Single-accent hierarchy: `#bb1919` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e5e5` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#bb1919` | Brand |
| `primary-deep` | `#991515` | Brand |
| `primary-soft` | `#f3d6d6` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#111111` | Text |
| `ink-secondary` | `#343434` | Text |
| `muted` | `#5f5f5f` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f5f5` | Surface |
| `surface-strong` | `#ededed` | Surface |

`#ffffff` is the canvas and `#f5f5f5` is the first surface above it. `#111111` is the default text color, with `#5f5f5f` for secondary copy and `#e5e5e5` for every divider. `#bb1919` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Reith Serif", Georgia, serif, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Reith Sans", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A modular front page of story blocks, a top nav of sections and article pages with a narrow measure and media above.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e5e5` divider separates most regions, and `#f5f5f5` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Story block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Section tab** - canvas fill with a hairline boundary and typography from the body ramp.
- **Media card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Headline** - canvas fill with a hairline boundary and typography from the body ramp.
- **Share row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.

## Do's and Don'ts

**Do**
- Keep #bb1919 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Reith Sans ramp before reaching for color.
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
