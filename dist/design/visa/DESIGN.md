---
version: alpha
name: Visa-design-analysis
description: "Visa design language: Visa is institutional trust expressed as restraint: a white page, a navy wordmark, one gold accent and photography that carries the warmth. The system is anchored on #ffffff with #1a1f71 as the primary action color and #1a1f71 carrying type. Wide centered hero bands, a top nav with a single CTA and card-shaped content blocks that echo the product itself."

colors:
  primary: "#1a1f71"
  primary-deep: "#15195d"
  primary-soft: "#d6d7e5"
  on-primary: "#ffffff"
  ink: "#1a1f71"
  ink-secondary: "#373c76"
  muted: "#5a607d"
  canvas: "#ffffff"
  surface: "#f4f6fb"
  surface-strong: "#e7eaf2"
  hairline: "#d9dde8"
  hairline-strong: "#afb3ce"
  accent: "#f7b600"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Visa Sans'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Visa Sans'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Visa Sans'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Visa Sans'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Visa Sans'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Visa Sans'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Visa Sans'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Visa Sans', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Visa Sans', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Visa Sans', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Visa Sans', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Visa Sans', Arial, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 10px
  xl: 14px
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
  card-feature:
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
  stat-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  nav-link:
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

Visa is institutional trust expressed as restraint: a white page, a navy wordmark, one gold accent and photography that carries the warmth. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1a1f71` carries the words, and `#1a1f71` is the single saturated voice. Wide centered hero bands, a top nav with a single CTA and card-shaped content blocks that echo the product itself.

Typographically, Visa Sans handles display sizes while Visa Sans keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 6px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Navy primary
- Gold only as a secondary accent
- 6px radius
- Almost no shadows
- Generous 64-96px section padding
- Single-accent hierarchy: `#1a1f71` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#d9dde8` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#1a1f71` | Brand |
| `primary-deep` | `#15195d` | Brand |
| `primary-soft` | `#d6d7e5` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1a1f71` | Text |
| `ink-secondary` | `#373c76` | Text |
| `muted` | `#5a607d` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f4f6fb` | Surface |
| `surface-strong` | `#e7eaf2` | Surface |

`#ffffff` is the canvas and `#f4f6fb` is the first surface above it. `#1a1f71` is the default text color, with `#5a607d` for secondary copy and `#d9dde8` for every divider. `#1a1f71` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Visa Sans", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Visa Sans", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Wide centered hero bands, a top nav with a single CTA and card-shaped content blocks that echo the product itself.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#d9dde8` divider separates most regions, and `#f4f6fb` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 6px (default) to 14px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Card feature** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Stat block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Nav link** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Badge** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #1a1f71 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Visa Sans ramp before reaching for color.
- Use the hairline (`#d9dde8`) for structure; reserve real shadows for overlays only.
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
