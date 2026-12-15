---
version: alpha
name: Salesforce-design-analysis
description: "Salesforce design language: Salesforce is enterprise CRM: a sky-blue accent, white record pages and a density that assumes you live in the app. The system is anchored on #ffffff with #00a1e0 as the primary action color and #1b1b1b carrying type. A left app launcher, a record page with tabs and a right activity rail; the marketing site is blue-banded and editorial."

colors:
  primary: "#00a1e0"
  primary-deep: "#0084b8"
  primary-soft: "#d1eef9"
  on-primary: "#ffffff"
  ink: "#1b1b1b"
  ink-secondary: "#3a3f44"
  muted: "#5f6b76"
  canvas: "#ffffff"
  surface: "#f5fafd"
  surface-strong: "#ebf4f9"
  hairline: "#e0edf5"
  hairline-strong: "#b5bfc5"
  accent: "#09729b"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Salesforce Sans'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Salesforce Sans'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Salesforce Sans'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Salesforce Sans'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Salesforce Sans'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Salesforce Sans'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Salesforce Sans'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Salesforce Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Salesforce Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Salesforce Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Salesforce Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Salesforce Sans', -apple-system, 'Segoe UI', sans-serif"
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
  record-row:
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
  path-stepper:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  data-table:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  lightning-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Salesforce is enterprise CRM: a sky-blue accent, white record pages and a density that assumes you live in the app. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1b1b1b` carries the words, and `#00a1e0` is the single saturated voice. A left app launcher, a record page with tabs and a right activity rail; the marketing site is blue-banded and editorial.

Typographically, Salesforce Sans handles display sizes while Salesforce Sans keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 4px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Salesforce blue for primary
- 4px radius
- Dense 13px app type
- Tables everywhere
- White canvas
- Single-accent hierarchy: `#00a1e0` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e0edf5` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#00a1e0` | Brand |
| `primary-deep` | `#0084b8` | Brand |
| `primary-soft` | `#d1eef9` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1b1b1b` | Text |
| `ink-secondary` | `#3a3f44` | Text |
| `muted` | `#5f6b76` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5fafd` | Surface |
| `surface-strong` | `#ebf4f9` | Surface |

`#ffffff` is the canvas and `#f5fafd` is the first surface above it. `#1b1b1b` is the default text color, with `#5f6b76` for secondary copy and `#e0edf5` for every divider. `#00a1e0` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Salesforce Sans", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Salesforce Sans", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left app launcher, a record page with tabs and a right activity rail; the marketing site is blue-banded and editorial.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e0edf5` divider separates most regions, and `#f5fafd` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 4px (default) to 12px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Record row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Primary button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Path stepper** - canvas fill with a hairline boundary and typography from the body ramp.
- **Data table** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Lightning card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.

## Do's and Don'ts

**Do**
- Keep #00a1e0 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Salesforce Sans ramp before reaching for color.
- Use the hairline (`#e0edf5`) for structure; reserve real shadows for overlays only.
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
