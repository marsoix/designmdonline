---
version: alpha
name: GitHub Actions-design-analysis
description: "GitHub Actions design language: GitHub Actions lives inside the GitHub shell: dark panels, workflow YAML and blue links with green checks as the only status color. The system is anchored on #0d1117 with #2f81f7 as the primary action color and #e6edf3 carrying type. A workflow file view with a left file tree, YAML center and run results below; repository pages keep the same shell."

colors:
  primary: "#2f81f7"
  primary-deep: "#5498f8"
  primary-soft: "#1c437c"
  on-primary: "#ffffff"
  ink: "#e6edf3"
  ink-secondary: "#bdc5cd"
  muted: "#8b949e"
  canvas: "#0d1117"
  surface: "#161b22"
  surface-strong: "#232930"
  hairline: "#30363d"
  hairline-strong: "#585e65"
  accent: "#6fa7f6"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "'Mona Sans'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Mona Sans'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Mona Sans'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Mona Sans'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Mona Sans'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Mona Sans'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Mona Sans'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Mona Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Mona Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Mona Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Mona Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Mona Sans', -apple-system, 'Segoe UI', sans-serif"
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
  workflow-run:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  yaml-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  status-check:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  log-viewer:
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
---

## Overview

GitHub Actions lives inside the GitHub shell: dark panels, workflow YAML and blue links with green checks as the only status color. Up close, the system reads as a near-black-first interface: `#0d1117` carries the page, `#e6edf3` carries the words, and `#2f81f7` is the single saturated voice. A workflow file view with a left file tree, YAML center and run results below; repository pages keep the same shell.

Typographically, Mona Sans handles display sizes while Mona Sans keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 6px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- GitHub dark palette
- Blue for links
- Green for success
- 6px radius
- Mono YAML and logs
- Single-accent hierarchy: `#2f81f7` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#30363d` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#2f81f7` | Brand |
| `primary-deep` | `#5498f8` | Brand |
| `primary-soft` | `#1c437c` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#e6edf3` | Text |
| `ink-secondary` | `#bdc5cd` | Text |
| `muted` | `#8b949e` | Text |
| `canvas` | `#0d1117` | Surface |
| `surface` | `#161b22` | Surface |
| `surface-strong` | `#232930` | Surface |

`#0d1117` is the canvas and `#161b22` is the first surface above it. `#e6edf3` is the default text color, with `#8b949e` for secondary copy and `#30363d` for every divider. `#2f81f7` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Mona Sans", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Mona Sans", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A workflow file view with a left file tree, YAML center and run results below; repository pages keep the same shell.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#30363d` divider separates most regions, and `#161b22` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 6px (default) to 14px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Workflow run** - canvas fill with a hairline boundary and typography from the body ramp.
- **YAML block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Status check** - surface fill with no border; color is reserved for genuinely semantic states.
- **Log viewer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Primary button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.

## Do's and Don'ts

**Do**
- Keep #2f81f7 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Mona Sans ramp before reaching for color.
- Use the hairline (`#30363d`) for structure; reserve real shadows for overlays only.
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
