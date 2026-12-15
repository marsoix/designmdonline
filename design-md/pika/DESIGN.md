---
version: alpha
name: Pika-design-analysis
description: "Pika design language: Pika is playful without being childish: a warm blush page, a candy-pink generate button, and video cards that stay the center of attention. The system is anchored on #fff7f5 with #ff4d8d as the primary action color and #1a1a1a carrying type. A centered prompt with example videos below, and a creation view that pairs a preview player with a compact settings rail."

colors:
  primary: "#ff4d8d"
  primary-deep: "#d13f74"
  primary-soft: "#ffd8e2"
  on-primary: "#ffffff"
  ink: "#1a1a1a"
  ink-secondary: "#453e3d"
  muted: "#7a6a68"
  canvas: "#fff7f5"
  surface: "#ffe9e6"
  surface-strong: "#f8e1de"
  hairline: "#f0d9d6"
  hairline-strong: "#c1afad"
  accent: "#af3b65"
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
  xs: 12px
  sm: 14px
  md: 16px
  lg: 20px
  xl: 24px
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
  prompt-box:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  generate-pill:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  video-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  style-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  progress-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Pika is playful without being childish: a warm blush page, a candy-pink generate button, and video cards that stay the center of attention. Up close, the system reads as a paper-first interface: `#fff7f5` carries the page, `#1a1a1a` carries the words, and `#ff4d8d` is the single saturated voice. A centered prompt with example videos below, and a creation view that pairs a preview player with a compact settings rail.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 16px, which keeps the interface generously rounded.

**Key Characteristics:**
- Blush canvas instead of pure white
- Pink only for generation
- Pill controls
- Rounded 16px media
- Friendly sentence-case labels
- Single-accent hierarchy: `#ff4d8d` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#f0d9d6` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff4d8d` | Brand |
| `primary-deep` | `#d13f74` | Brand |
| `primary-soft` | `#ffd8e2` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1a1a1a` | Text |
| `ink-secondary` | `#453e3d` | Text |
| `muted` | `#7a6a68` | Text |
| `canvas` | `#fff7f5` | Surface |
| `surface` | `#ffe9e6` | Surface |
| `surface-strong` | `#f8e1de` | Surface |

`#fff7f5` is the canvas and `#ffe9e6` is the first surface above it. `#1a1a1a` is the default text color, with `#7a6a68` for secondary copy and `#f0d9d6` for every divider. `#ff4d8d` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A centered prompt with example videos below, and a creation view that pairs a preview player with a compact settings rail.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#f0d9d6` divider separates most regions, and `#ffe9e6` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 12px (inputs and small controls) through 16px (default) to 24px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Prompt box** - canvas fill with a hairline boundary and typography from the body ramp.
- **Generate pill** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Video card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Style chip** - surface fill with no border; color is reserved for genuinely semantic states.
- **Progress bar** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #ff4d8d for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#f0d9d6`) for structure; reserve real shadows for overlays only.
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
