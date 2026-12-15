---
version: alpha
name: Disney+-design-analysis
description: "Disney+ design language: Disney+ is a cinematic dark theater: a deep navy canvas, an electric blue glow and franchise tiles that do the storytelling. The system is anchored on #0e0b2e with #0063e5 as the primary action color and #f9f9f9 carrying type. A brand rail, a hero billboard and horizontal rows of franchise tiles; the player is full-bleed."

colors:
  primary: "#0063e5"
  primary-deep: "#2e7fea"
  primary-soft: "#083380"
  on-primary: "#ffffff"
  ink: "#f9f9f9"
  ink-secondary: "#d4d2e3"
  muted: "#a7a3c7"
  canvas: "#0e0b2e"
  surface: "#161240"
  surface-strong: "#201b4c"
  hairline: "#2a2458"
  hairline-strong: "#58537b"
  accent: "#5798ec"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "'Avenir'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Avenir'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Avenir'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Avenir'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Avenir'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Avenir'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Avenir'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Avenir', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Avenir', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Avenir', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Avenir', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Avenir', -apple-system, 'Segoe UI', sans-serif"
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
  franchise-tile:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  play-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  carousel-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  brand-rail:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  badge:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Disney+ is a cinematic dark theater: a deep navy canvas, an electric blue glow and franchise tiles that do the storytelling. Up close, the system reads as a near-black-first interface: `#0e0b2e` carries the page, `#f9f9f9` carries the words, and `#0063e5` is the single saturated voice. A brand rail, a hero billboard and horizontal rows of franchise tiles; the player is full-bleed.

Typographically, Avenir handles display sizes while Avenir keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Deep navy canvas
- Blue glow for primary
- 8px tile radius
- Posters carry color
- 13px metadata
- Single-accent hierarchy: `#0063e5` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#2a2458` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0063e5` | Brand |
| `primary-deep` | `#2e7fea` | Brand |
| `primary-soft` | `#083380` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#f9f9f9` | Text |
| `ink-secondary` | `#d4d2e3` | Text |
| `muted` | `#a7a3c7` | Text |
| `canvas` | `#0e0b2e` | Surface |
| `surface` | `#161240` | Surface |
| `surface-strong` | `#201b4c` | Surface |

`#0e0b2e` is the canvas and `#161240` is the first surface above it. `#f9f9f9` is the default text color, with `#a7a3c7` for secondary copy and `#2a2458` for every divider. `#0063e5` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Avenir", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Avenir", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A brand rail, a hero billboard and horizontal rows of franchise tiles; the player is full-bleed.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#2a2458` divider separates most regions, and `#161240` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Franchise tile** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Play button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Carousel row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Brand rail** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Badge** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #0063e5 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Avenir ramp before reaching for color.
- Use the hairline (`#2a2458`) for structure; reserve real shadows for overlays only.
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
