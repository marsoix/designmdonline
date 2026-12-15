---
version: alpha
name: Rive-design-analysis
description: "Rive design language: Rive is a dark motion editor: a signal-red accent, a timeline that dominates the lower half and state-machine panels that stay technical. The system is anchored on #0b0b0b with #ff4d4d as the primary action color and #f5f5f5 carrying type. A stage at the top, a timeline below and inspector panels on the right; the marketing site shows animated demos on black."

colors:
  primary: "#ff4d4d"
  primary-deep: "#ff6d6d"
  primary-soft: "#792929"
  on-primary: "#ffffff"
  ink: "#f5f5f5"
  ink-secondary: "#d0d0d0"
  muted: "#a3a3a3"
  canvas: "#0b0b0b"
  surface: "#151515"
  surface-strong: "#202020"
  hairline: "#2a2a2a"
  hairline-strong: "#575757"
  accent: "#fc8888"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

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
  timeline-track:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  keyframe:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  state-node:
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
  property-input:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
---

## Overview

Rive is a dark motion editor: a signal-red accent, a timeline that dominates the lower half and state-machine panels that stay technical. Up close, the system reads as a near-black-first interface: `#0b0b0b` carries the page, `#f5f5f5` carries the words, and `#ff4d4d` is the single saturated voice. A stage at the top, a timeline below and inspector panels on the right; the marketing site shows animated demos on black.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 4px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Black canvas for motion previews
- Red for the playhead and active states
- 4px radius
- Mono for values
- Dense 11px labels
- Single-accent hierarchy: `#ff4d4d` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2a2a2a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff4d4d` | Brand |
| `primary-deep` | `#ff6d6d` | Brand |
| `primary-soft` | `#792929` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#f5f5f5` | Text |
| `ink-secondary` | `#d0d0d0` | Text |
| `muted` | `#a3a3a3` | Text |
| `canvas` | `#0b0b0b` | Surface |
| `surface` | `#151515` | Surface |
| `surface-strong` | `#202020` | Surface |

`#0b0b0b` is the canvas and `#151515` is the first surface above it. `#f5f5f5` is the default text color, with `#a3a3a3` for secondary copy and `#2a2a2a` for every divider. `#ff4d4d` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A stage at the top, a timeline below and inspector panels on the right; the marketing site shows animated demos on black.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2a2a2a` divider separates most regions, and `#151515` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 4px (default) to 12px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Timeline track** - canvas fill with a hairline boundary and typography from the body ramp.
- **Keyframe** - canvas fill with a hairline boundary and typography from the body ramp.
- **State node** - canvas fill with a hairline boundary and typography from the body ramp.
- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Property input** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.

## Do's and Don'ts

**Do**
- Keep #ff4d4d for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#2a2a2a`) for structure; reserve real shadows for overlays only.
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
