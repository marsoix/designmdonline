---
version: alpha
name: Wikipedia-design-analysis
description: "Wikipedia design language: Wikipedia is pure information architecture: a serif wordmark, blue links, dense prose and a left rail of languages and tools. The system is anchored on #ffffff with #3366cc as the primary action color and #202122 carrying type. A left navigation and language rail, a long article column with an infobox on the right and a table of contents above the prose."

colors:
  primary: "#3366cc"
  primary-deep: "#2a54a7"
  primary-soft: "#dae3f6"
  on-primary: "#ffffff"
  ink: "#202122"
  ink-secondary: "#373a3d"
  muted: "#54595d"
  canvas: "#ffffff"
  surface: "#f8f9fa"
  surface-strong: "#cdd1d6"
  hairline: "#a2a9b1"
  hairline-strong: "#858b92"
  accent: "#d33"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Linux Libertine', Georgia, serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Linux Libertine', Georgia, serif"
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
  article-link:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  infobox:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  toc:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  edit-tab:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  citation:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Wikipedia is pure information architecture: a serif wordmark, blue links, dense prose and a left rail of languages and tools. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#202122` carries the words, and `#3366cc` is the single saturated voice. A left navigation and language rail, a long article column with an infobox on the right and a table of contents above the prose.

Typographically, one family does the whole job, with size and weight carrying the hierarchy. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Link blue (#3366cc) for almost everything
- Red for missing pages
- Serif headings and sans body
- 0px radius
- Density over polish
- Single-accent hierarchy: `#3366cc` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#a2a9b1` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#3366cc` | Brand |
| `primary-deep` | `#2a54a7` | Brand |
| `primary-soft` | `#dae3f6` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#202122` | Text |
| `ink-secondary` | `#373a3d` | Text |
| `muted` | `#54595d` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f8f9fa` | Surface |
| `surface-strong` | `#cdd1d6` | Surface |

`#ffffff` is the canvas and `#f8f9fa` is the first surface above it. `#202122` is the default text color, with `#54595d` for secondary copy and `#a2a9b1` for every divider. `#3366cc` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Linux Libertine", Georgia, serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Linux Libertine", Georgia, serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left navigation and language rail, a long article column with an infobox on the right and a table of contents above the prose.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#a2a9b1` divider separates most regions, and `#f8f9fa` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Article link** - canvas fill with a hairline boundary and typography from the body ramp.
- **Infobox** - canvas fill with a hairline boundary and typography from the body ramp.
- **TOC** - canvas fill with a hairline boundary and typography from the body ramp.
- **Edit tab** - canvas fill with a hairline boundary and typography from the body ramp.
- **Citation** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #3366cc for primary actions, active states and one accent moment per view.
- Build hierarchy with the Linux Libertine ramp before reaching for color.
- Use the hairline (`#a2a9b1`) for structure; reserve real shadows for overlays only.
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
