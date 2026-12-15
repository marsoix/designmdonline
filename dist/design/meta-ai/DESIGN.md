---
version: alpha
name: Meta AI-design-analysis
description: "Meta AI design language: Meta AI is a friendly, social-scale assistant: a white chat shell, a blue gradient mark and rounded pills that feel at home in Facebook or Instagram. The system is anchored on #ffffff with #0064e0 as the primary action color and #1c1e21 carrying type. A centered chat column with a composer and suggestion chips; embedded variants compress into a floating bubble inside other Meta apps."

colors:
  primary: "#0064e0"
  primary-deep: "#0052b8"
  primary-soft: "#d1e3f9"
  on-primary: "#ffffff"
  ink: "#1c1e21"
  ink-secondary: "#3d3f42"
  muted: "#65676b"
  canvas: "#ffffff"
  surface: "#f5f7fb"
  surface-strong: "#edeff3"
  hairline: "#e4e6eb"
  hairline-strong: "#b8babf"
  accent: "#a033ff"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Optimistic Display'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Optimistic Display'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Optimistic Display'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Optimistic Display'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Optimistic Display'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Optimistic Display'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Optimistic Display'"
    fontSize: 18px
    fontWeight: 600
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
  xs: 16px
  sm: 18px
  md: 20px
  lg: 24px
  xl: 28px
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
  composer:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  suggestion-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  send-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  chat-turn:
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

Meta AI is a friendly, social-scale assistant: a white chat shell, a blue gradient mark and rounded pills that feel at home in Facebook or Instagram. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1c1e21` carries the words, and `#0064e0` is the single saturated voice. A centered chat column with a composer and suggestion chips; embedded variants compress into a floating bubble inside other Meta apps.

Typographically, Optimistic Display handles display sizes while Optimistic Display keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 20px, which keeps the interface generously rounded.

**Key Characteristics:**
- Blue gradient only in the mark
- 20px pill composer
- 15px body
- Avatars ahead of every turn
- No dense chrome
- Single-accent hierarchy: `#0064e0` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e4e6eb` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0064e0` | Brand |
| `primary-deep` | `#0052b8` | Brand |
| `primary-soft` | `#d1e3f9` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1c1e21` | Text |
| `ink-secondary` | `#3d3f42` | Text |
| `muted` | `#65676b` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f7fb` | Surface |
| `surface-strong` | `#edeff3` | Surface |

`#ffffff` is the canvas and `#f5f7fb` is the first surface above it. `#1c1e21` is the default text color, with `#65676b` for secondary copy and `#e4e6eb` for every divider. `#0064e0` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Optimistic Display", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Optimistic Display", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A centered chat column with a composer and suggestion chips; embedded variants compress into a floating bubble inside other Meta apps.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e4e6eb` divider separates most regions, and `#f5f7fb` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 16px (inputs and small controls) through 20px (default) to 28px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Composer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Suggestion chip** - surface fill with no border; color is reserved for genuinely semantic states.
- **Send button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Chat turn** - canvas fill with a hairline boundary and typography from the body ramp.
- **Avatar** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #0064e0 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Optimistic Display ramp before reaching for color.
- Use the hairline (`#e4e6eb`) for structure; reserve real shadows for overlays only.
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
