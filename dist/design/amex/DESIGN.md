---
version: alpha
name: American Express-design-analysis
description: "American Express design language: American Express is institutional confidence: an Amex-blue accent, white service surfaces and card imagery that carries the brand. The system is anchored on #ffffff with #006fcf as the primary action color and #1b1b1b carrying type. A top nav with a member login CTA, wide editorial bands and card-shaped product blocks; the app uses a dense account dashboard."

colors:
  primary: "#006fcf"
  primary-deep: "#005baa"
  primary-soft: "#d1e5f6"
  on-primary: "#ffffff"
  ink: "#1b1b1b"
  ink-secondary: "#3a3f44"
  muted: "#5f6b76"
  canvas: "#ffffff"
  surface: "#f4f8fc"
  surface-strong: "#ebf0f6"
  hairline: "#e1e8f0"
  hairline-strong: "#b5bbc1"
  accent: "#095290"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Helvetica Neue'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Helvetica Neue'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Helvetica Neue'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Helvetica Neue'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Helvetica Neue'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Helvetica Neue'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Helvetica Neue'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Helvetica Neue', Arial, sans-serif"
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
  account-tile:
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
  offer-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

American Express is institutional confidence: an Amex-blue accent, white service surfaces and card imagery that carries the brand. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1b1b1b` carries the words, and `#006fcf` is the single saturated voice. A top nav with a member login CTA, wide editorial bands and card-shaped product blocks; the app uses a dense account dashboard.

Typographically, Helvetica Neue handles display sizes while Helvetica Neue keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 4px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Amex blue for primary
- 4px radius
- 16px body and 13px dashboard
- No gradients outside hero imagery
- Single-accent hierarchy: `#006fcf` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e1e8f0` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#006fcf` | Brand |
| `primary-deep` | `#005baa` | Brand |
| `primary-soft` | `#d1e5f6` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1b1b1b` | Text |
| `ink-secondary` | `#3a3f44` | Text |
| `muted` | `#5f6b76` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f4f8fc` | Surface |
| `surface-strong` | `#ebf0f6` | Surface |

`#ffffff` is the canvas and `#f4f8fc` is the first surface above it. `#1b1b1b` is the default text color, with `#5f6b76` for secondary copy and `#e1e8f0` for every divider. `#006fcf` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Helvetica Neue", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Helvetica Neue", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A top nav with a member login CTA, wide editorial bands and card-shaped product blocks; the app uses a dense account dashboard.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e1e8f0` divider separates most regions, and `#f4f8fc` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 4px (default) to 12px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Card feature** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Primary button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Account tile** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Nav link** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Offer card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.

## Do's and Don'ts

**Do**
- Keep #006fcf for primary actions, active states and one accent moment per view.
- Build hierarchy with the Helvetica Neue ramp before reaching for color.
- Use the hairline (`#e1e8f0`) for structure; reserve real shadows for overlays only.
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
