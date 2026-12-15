---
version: alpha
name: Jira-design-analysis
description: "Jira design language: Jira is an information-dense issue tracker: white panels, blue links and primary actions, and a table or board that never wastes a pixel. The system is anchored on #ffffff with #0c66e4 as the primary action color and #172b4d carrying type. A left project rail, a sticky filter bar and issue rows or board columns with tight 13px metadata and status lozenges."

colors:
  primary: "#0c66e4"
  primary-deep: "#0a54bb"
  primary-soft: "#d3e3fa"
  on-primary: "#ffffff"
  ink: "#172b4d"
  ink-secondary: "#394a67"
  muted: "#626f86"
  canvas: "#ffffff"
  surface: "#f7f8f9"
  surface-strong: "#ebedf0"
  hairline: "#dfe1e6"
  hairline-strong: "#b3b9c4"
  accent: "#0052cc"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Atlassian Sans'"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Atlassian Sans'"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Atlassian Sans'"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Atlassian Sans'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Atlassian Sans'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Atlassian Sans'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Atlassian Sans'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Atlassian Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Atlassian Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Atlassian Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Atlassian Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Atlassian Sans', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 2px
  sm: 3px
  md: 3px
  lg: 7px
  xl: 11px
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
  issue-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  status-lozenge:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  filter-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  avatar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Jira is an information-dense issue tracker: white panels, blue links and primary actions, and a table or board that never wastes a pixel. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#172b4d` carries the words, and `#0c66e4` is the single saturated voice. A left project rail, a sticky filter bar and issue rows or board columns with tight 13px metadata and status lozenges.

Typographically, Atlassian Sans handles display sizes while Atlassian Sans keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 3px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Blue is both link and action
- 3px radii keep controls crisp
- Status colors are pastel lozenges
- 13px base type in the app and 16px in marketing
- Single-accent hierarchy: `#0c66e4` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#dfe1e6` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0c66e4` | Brand |
| `primary-deep` | `#0a54bb` | Brand |
| `primary-soft` | `#d3e3fa` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#172b4d` | Text |
| `ink-secondary` | `#394a67` | Text |
| `muted` | `#626f86` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f7f8f9` | Surface |
| `surface-strong` | `#ebedf0` | Surface |

`#ffffff` is the canvas and `#f7f8f9` is the first surface above it. `#172b4d` is the default text color, with `#626f86` for secondary copy and `#dfe1e6` for every divider. `#0c66e4` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Atlassian Sans", 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Atlassian Sans", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left project rail, a sticky filter bar and issue rows or board columns with tight 13px metadata and status lozenges.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#dfe1e6` divider separates most regions, and `#f7f8f9` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 3px (default) to 11px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Issue row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Status lozenge** - surface fill with no border; color is reserved for genuinely semantic states.
- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Filter bar** - canvas fill with a hairline boundary and typography from the body ramp.
- **Avatar** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #0c66e4 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Atlassian Sans ramp before reaching for color.
- Use the hairline (`#dfe1e6`) for structure; reserve real shadows for overlays only.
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
