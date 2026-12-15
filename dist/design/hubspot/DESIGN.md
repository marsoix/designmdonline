---
version: alpha
name: HubSpot-design-analysis
description: "HubSpot design language: HubSpot is an orange-accented CRM: white records, dense tables and a friendly marketing voice that contrasts with the utilitarian app. The system is anchored on #ffffff with #ff7a59 as the primary action color and #1b1b23 carrying type. A left CRM nav, a record view with tabs and an activity timeline, and a right insights rail."

colors:
  primary: "#ff7a59"
  primary-deep: "#d16449"
  primary-soft: "#ffe7e1"
  on-primary: "#ffffff"
  ink: "#1b1b23"
  ink-secondary: "#3d414f"
  muted: "#667085"
  canvas: "#ffffff"
  surface: "#f9f7f6"
  surface-strong: "#f1edec"
  hairline: "#e8e3e1"
  hairline-strong: "#bbb7b7"
  accent: "#af5946"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Lexend"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Lexend"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Lexend"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Lexend"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Lexend"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Lexend"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Lexend"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lexend, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Lexend, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Lexend, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Lexend, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Lexend, -apple-system, 'Segoe UI', sans-serif"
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
  contact-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  timeline-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  filter-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  search-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
---

## Overview

HubSpot is an orange-accented CRM: white records, dense tables and a friendly marketing voice that contrasts with the utilitarian app. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1b1b23` carries the words, and `#ff7a59` is the single saturated voice. A left CRM nav, a record view with tabs and an activity timeline, and a right insights rail.

Typographically, Lexend handles display sizes while Lexend keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 6px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Orange for primary
- 6px radius
- 13px dense app type
- Lexend headings
- Color reserved for status and actions
- Single-accent hierarchy: `#ff7a59` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e8e3e1` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff7a59` | Brand |
| `primary-deep` | `#d16449` | Brand |
| `primary-soft` | `#ffe7e1` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1b1b23` | Text |
| `ink-secondary` | `#3d414f` | Text |
| `muted` | `#667085` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f9f7f6` | Surface |
| `surface-strong` | `#f1edec` | Surface |

`#ffffff` is the canvas and `#f9f7f6` is the first surface above it. `#1b1b23` is the default text color, with `#667085` for secondary copy and `#e8e3e1` for every divider. `#ff7a59` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Lexend, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Lexend, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left CRM nav, a record view with tabs and an activity timeline, and a right insights rail.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e8e3e1` divider separates most regions, and `#f9f7f6` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 6px (default) to 14px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Contact row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Primary button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Timeline item** - canvas fill with a hairline boundary and typography from the body ramp.
- **Filter chip** - surface fill with no border; color is reserved for genuinely semantic states.
- **Search bar** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.

## Do's and Don'ts

**Do**
- Keep #ff7a59 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Lexend ramp before reaching for color.
- Use the hairline (`#e8e3e1`) for structure; reserve real shadows for overlays only.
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
