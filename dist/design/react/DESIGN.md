---
version: alpha
name: React-design-analysis
description: "React design language: React's docs are a dark-navy code environment punctuated by the cyan atom: technical, calm and almost entirely typographic. The system is anchored on #ffffff with #087ea4 as the primary action color and #23272f carrying type. Sticky left nav, a centered prose measure with inline sandboxes and a right-hand TOC; the dark theme is the default reading mode."

colors:
  primary: "#087ea4"
  primary-deep: "#076786"
  primary-soft: "#d3e8ef"
  on-primary: "#ffffff"
  ink: "#23272f"
  ink-secondary: "#3e4453"
  muted: "#5e687e"
  canvas: "#ffffff"
  surface: "#f6f7f9"
  surface-strong: "#eef0f2"
  hairline: "#e6e8eb"
  hairline-strong: "#bbbec2"
  accent: "#149eca"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Optimistic Display'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Optimistic Display'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Optimistic Display'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Optimistic Display'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Optimistic Display'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Optimistic Display'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Optimistic Display'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Optimistic Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Optimistic Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Optimistic Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Optimistic Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Optimistic Display', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 8px
  sm: 10px
  md: 12px
  lg: 16px
  xl: 20px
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
  code-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  sandbox:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  sidebar-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  note-callout:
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

React's docs are a dark-navy code environment punctuated by the cyan atom: technical, calm and almost entirely typographic. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#23272f` carries the words, and `#087ea4` is the single saturated voice. Sticky left nav, a centered prose measure with inline sandboxes and a right-hand TOC; the dark theme is the default reading mode.

Typographically, Optimistic Display handles display sizes while Optimistic Display keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 12px, which keeps the interface generously rounded.

**Key Characteristics:**
- Cyan only for links and the logo
- Dark navy canvas in dark mode
- Mono for code
- 12px radius on sandbox panels
- Generous line height for long docs
- Single-accent hierarchy: `#087ea4` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e6e8eb` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#087ea4` | Brand |
| `primary-deep` | `#076786` | Brand |
| `primary-soft` | `#d3e8ef` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#23272f` | Text |
| `ink-secondary` | `#3e4453` | Text |
| `muted` | `#5e687e` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f6f7f9` | Surface |
| `surface-strong` | `#eef0f2` | Surface |

`#ffffff` is the canvas and `#f6f7f9` is the first surface above it. `#23272f` is the default text color, with `#5e687e` for secondary copy and `#e6e8eb` for every divider. `#087ea4` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Optimistic Display", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Optimistic Display", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Sticky left nav, a centered prose measure with inline sandboxes and a right-hand TOC; the dark theme is the default reading mode.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e6e8eb` divider separates most regions, and `#f6f7f9` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 8px (inputs and small controls) through 12px (default) to 20px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Code block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Sandbox** - canvas fill with a hairline boundary and typography from the body ramp.
- **Sidebar item** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Note callout** - canvas fill with a hairline boundary and typography from the body ramp.
- **Search** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.

## Do's and Don'ts

**Do**
- Keep #087ea4 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Optimistic Display ramp before reaching for color.
- Use the hairline (`#e6e8eb`) for structure; reserve real shadows for overlays only.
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
