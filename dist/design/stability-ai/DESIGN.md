---
version: alpha
name: Stability AI-design-analysis
description: "Stability AI design language: Stability AI presents generation as a dark studio wall: near-black surfaces, a violet glow behind model names, and imagery doing all the expressive work. The system is anchored on #0a0a0a with #8b5cf6 as the primary action color and #ffffff carrying type. A dark gallery grid of generated images with a slim top nav and model cards that open into playground panels with prompt inputs at the bottom."

colors:
  primary: "#8b5cf6"
  primary-deep: "#a079f8"
  primary-soft: "#442f74"
  on-primary: "#ffffff"
  ink: "#ffffff"
  ink-secondary: "#d5d5d9"
  muted: "#a1a1aa"
  canvas: "#0a0a0a"
  surface: "#141414"
  surface-strong: "#1f1f1f"
  hairline: "#2a2a2a"
  hairline-strong: "#595959"
  accent: "#b495f9"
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
  xs: 8px
  sm: 10px
  md: 12px
  lg: 16px
  xl: 20px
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
  prompt-input:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  generate-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  image-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  model-selector:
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

Stability AI presents generation as a dark studio wall: near-black surfaces, a violet glow behind model names, and imagery doing all the expressive work. Up close, the system reads as a near-black-first interface: `#0a0a0a` carries the page, `#ffffff` carries the words, and `#8b5cf6` is the single saturated voice. A dark gallery grid of generated images with a slim top nav and model cards that open into playground panels with prompt inputs at the bottom.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 12px, which keeps the interface generously rounded.

**Key Characteristics:**
- Images are the only color
- Violet accents the brand
- The prompt box is the largest control
- 12px radius on image tiles
- Mono for model names
- Single-accent hierarchy: `#8b5cf6` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2a2a2a` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#8b5cf6` | Brand |
| `primary-deep` | `#a079f8` | Brand |
| `primary-soft` | `#442f74` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#ffffff` | Text |
| `ink-secondary` | `#d5d5d9` | Text |
| `muted` | `#a1a1aa` | Text |
| `canvas` | `#0a0a0a` | Surface |
| `surface` | `#141414` | Surface |
| `surface-strong` | `#1f1f1f` | Surface |

`#0a0a0a` is the canvas and `#141414` is the first surface above it. `#ffffff` is the default text color, with `#a1a1aa` for secondary copy and `#2a2a2a` for every divider. `#8b5cf6` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A dark gallery grid of generated images with a slim top nav and model cards that open into playground panels with prompt inputs at the bottom.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2a2a2a` divider separates most regions, and `#141414` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 8px (inputs and small controls) through 12px (default) to 20px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Prompt input** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Generate button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Image card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Model selector** - canvas fill with a hairline boundary and typography from the body ramp.
- **Slider** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #8b5cf6 for primary actions, active states and one accent moment per view.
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
