---
version: alpha
name: Microsoft-design-analysis
description: "Microsoft design language: Microsoft's Fluent language is a calm, document-first enterprise surface where the four-square mark supplies the only primary color and the blue CTA stays small. The system is anchored on #ffffff with #0067b8 as the primary action color and #242424 carrying type. Wide content bands on white, a persistent top nav with a mega-menu, and dense cards aligned to a strict 4px grid."

colors:
  primary: "#0067b8"
  primary-deep: "#005497"
  primary-soft: "#d1e4f2"
  on-primary: "#ffffff"
  ink: "#242424"
  ink-secondary: "#3f3f3f"
  muted: "#616161"
  canvas: "#ffffff"
  surface: "#f3f2f1"
  surface-strong: "#eae9e7"
  hairline: "#e1dfdd"
  hairline-strong: "#b7b6b4"
  accent: "#f25022"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Segoe UI'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Segoe UI'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Segoe UI'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Segoe UI'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Segoe UI'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Segoe UI'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Segoe UI'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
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
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  command-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  input:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  badge:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Microsoft's Fluent language is a calm, document-first enterprise surface where the four-square mark supplies the only primary color and the blue CTA stays small. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#242424` carries the words, and `#0067b8` is the single saturated voice. Wide content bands on white, a persistent top nav with a mega-menu, and dense cards aligned to a strict 4px grid.

Typographically, Segoe UI handles display sizes while Segoe UI keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 4px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Fluent's 4px radius everywhere
- Segoe UI at 600 for headings
- Neutral greys do most of the hierarchy
- Blue only for links and primary actions
- Single-accent hierarchy: `#0067b8` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e1dfdd` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0067b8` | Brand |
| `primary-deep` | `#005497` | Brand |
| `primary-soft` | `#d1e4f2` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#242424` | Text |
| `ink-secondary` | `#3f3f3f` | Text |
| `muted` | `#616161` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f3f2f1` | Surface |
| `surface-strong` | `#eae9e7` | Surface |

`#ffffff` is the canvas and `#f3f2f1` is the first surface above it. `#242424` is the default text color, with `#616161` for secondary copy and `#e1dfdd` for every divider. `#0067b8` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Segoe UI", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Wide content bands on white, a persistent top nav with a mega-menu, and dense cards aligned to a strict 4px grid.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e1dfdd` divider separates most regions, and `#f3f2f1` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 4px (default) to 12px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Primary button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Command bar** - canvas fill with a hairline boundary and typography from the body ramp.
- **Input** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Badge** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #0067b8 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Segoe UI ramp before reaching for color.
- Use the hairline (`#e1dfdd`) for structure; reserve real shadows for overlays only.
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
