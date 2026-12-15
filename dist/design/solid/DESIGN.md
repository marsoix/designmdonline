---
version: alpha
name: Solid-design-analysis
description: "Solid design language: Solid is a slate-blue developer docs site: dark code panels, a sky accent for links and a tone that stays technical. The system is anchored on #0f172a with #38bdf8 as the primary action color and #e2e8f0 carrying type. Three-column docs with a left nav, code-heavy prose and a right TOC."

colors:
  primary: "#38bdf8"
  primary-deep: "#5cc9f9"
  primary-soft: "#216287"
  on-primary: "#ffffff"
  ink: "#e2e8f0"
  ink-secondary: "#bfc9d7"
  muted: "#94a3b8"
  canvas: "#0f172a"
  surface: "#1e293b"
  surface-strong: "#293548"
  hairline: "#334155"
  hairline-strong: "#5a6677"
  accent: "#74ccf5"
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
  code-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  nav-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  playground-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  callout:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  search:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
---

## Overview

Solid is a slate-blue developer docs site: dark code panels, a sky accent for links and a tone that stays technical. Up close, the system reads as a near-black-first interface: `#0f172a` carries the page, `#e2e8f0` carries the words, and `#38bdf8` is the single saturated voice. Three-column docs with a left nav, code-heavy prose and a right TOC.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 6px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Slate canvas
- Sky blue for links
- 6px radius
- Mono code
- Minimal imagery
- Single-accent hierarchy: `#38bdf8` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#334155` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#38bdf8` | Brand |
| `primary-deep` | `#5cc9f9` | Brand |
| `primary-soft` | `#216287` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#e2e8f0` | Text |
| `ink-secondary` | `#bfc9d7` | Text |
| `muted` | `#94a3b8` | Text |
| `canvas` | `#0f172a` | Surface |
| `surface` | `#1e293b` | Surface |
| `surface-strong` | `#293548` | Surface |

`#0f172a` is the canvas and `#1e293b` is the first surface above it. `#e2e8f0` is the default text color, with `#94a3b8` for secondary copy and `#334155` for every divider. `#38bdf8` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Three-column docs with a left nav, code-heavy prose and a right TOC.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#334155` divider separates most regions, and `#1e293b` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 6px (default) to 14px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Code block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Nav item** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Playground button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Callout** - canvas fill with a hairline boundary and typography from the body ramp.
- **Search** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.

## Do's and Don'ts

**Do**
- Keep #38bdf8 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
- Use the hairline (`#334155`) for structure; reserve real shadows for overlays only.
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
