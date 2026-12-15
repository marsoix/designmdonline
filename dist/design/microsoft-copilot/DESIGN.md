---
version: alpha
name: Microsoft Copilot-design-analysis
description: "Microsoft Copilot design language: Copilot extends Fluent into an assistant: a white conversation shell, blue primary actions, and a soft ribbon of suggestion chips above the composer. The system is anchored on #ffffff with #0078d4 as the primary action color and #1b1b1f carrying type. A centered chat column with a persistent composer, a left history rail and a top bar that keeps the Copilot mark small."

colors:
  primary: "#0078d4"
  primary-deep: "#0062ae"
  primary-soft: "#d1e7f7"
  on-primary: "#ffffff"
  ink: "#1b1b1f"
  ink-secondary: "#3b3b3d"
  muted: "#616161"
  canvas: "#ffffff"
  surface: "#f5f5f5"
  surface-strong: "#ebebeb"
  hairline: "#e0e0e0"
  hairline-strong: "#b5b5b6"
  accent: "#d946ef"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Segoe UI'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Segoe UI'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Segoe UI'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Segoe UI'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Segoe UI'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Segoe UI'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Segoe UI'"
    fontSize: 18px
    fontWeight: 600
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
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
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
  sidebar-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
---

## Overview

Copilot extends Fluent into an assistant: a white conversation shell, blue primary actions, and a soft ribbon of suggestion chips above the composer. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1b1b1f` carries the words, and `#0078d4` is the single saturated voice. A centered chat column with a persistent composer, a left history rail and a top bar that keeps the Copilot mark small.

Typographically, Segoe UI handles display sizes while Segoe UI keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Fluent 4px radii on controls
- Segoe UI
- Blue only for actions
- The gradient lives in the mark, not the UI
- 14px body in chat
- Single-accent hierarchy: `#0078d4` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e0e0e0` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0078d4` | Brand |
| `primary-deep` | `#0062ae` | Brand |
| `primary-soft` | `#d1e7f7` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1b1b1f` | Text |
| `ink-secondary` | `#3b3b3d` | Text |
| `muted` | `#616161` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f5f5` | Surface |
| `surface-strong` | `#ebebeb` | Surface |

`#ffffff` is the canvas and `#f5f5f5` is the first surface above it. `#1b1b1f` is the default text color, with `#616161` for secondary copy and `#e0e0e0` for every divider. `#0078d4` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Segoe UI", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A centered chat column with a persistent composer, a left history rail and a top bar that keeps the Copilot mark small.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e0e0e0` divider separates most regions, and `#f5f5f5` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Composer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Suggestion chip** - surface fill with no border; color is reserved for genuinely semantic states.
- **Send button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Chat turn** - canvas fill with a hairline boundary and typography from the body ramp.
- **Sidebar item** - sits on canvas with a single hairline divider; no elevation and no blur.

## Do's and Don'ts

**Do**
- Keep #0078d4 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Segoe UI ramp before reaching for color.
- Use the hairline (`#e0e0e0`) for structure; reserve real shadows for overlays only.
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
