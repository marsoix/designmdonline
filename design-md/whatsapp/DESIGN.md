---
version: alpha
name: WhatsApp-design-analysis
description: "WhatsApp design language: WhatsApp is a utility messenger: a green brand, a chat wallpaper and white bubbles where the conversation is the only hierarchy. The system is anchored on #efeae2 with #25d366 as the primary action color and #111b21 carrying type. A chat list and an open conversation on desktop; a single column with a persistent composer on mobile."

colors:
  primary: "#25d366"
  primary-deep: "#1ead54"
  primary-soft: "#cbe6cc"
  on-primary: "#141414"
  ink: "#111b21"
  ink-secondary: "#37444c"
  muted: "#667781"
  canvas: "#efeae2"
  surface: "#ffffff"
  surface-strong: "#f4f6f7"
  hairline: "#e9edef"
  hairline-strong: "#b9bfc2"
  accent: "#075e54"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "system-ui"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "system-ui"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "system-ui"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "system-ui"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "system-ui"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "system-ui"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "system-ui"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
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
  chat-bubble:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  composer:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  send-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  chat-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  status-dot:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

WhatsApp is a utility messenger: a green brand, a chat wallpaper and white bubbles where the conversation is the only hierarchy. Up close, the system reads as a paper-first interface: `#efeae2` carries the page, `#111b21` carries the words, and `#25d366` is the single saturated voice. A chat list and an open conversation on desktop; a single column with a persistent composer on mobile.

Typographically, system-ui handles display sizes while system-ui keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Green for brand and sent states
- 8px bubble radius with one sharp corner
- Wallpaper in soft beige
- 15px message type
- Single-accent hierarchy: `#25d366` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e9edef` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#25d366` | Brand |
| `primary-deep` | `#1ead54` | Brand |
| `primary-soft` | `#cbe6cc` | Brand |
| `on-primary` | `#141414` | Text |
| `ink` | `#111b21` | Text |
| `ink-secondary` | `#37444c` | Text |
| `muted` | `#667781` | Text |
| `canvas` | `#efeae2` | Surface |
| `surface` | `#ffffff` | Surface |
| `surface-strong` | `#f4f6f7` | Surface |

`#efeae2` is the canvas and `#ffffff` is the first surface above it. `#111b21` is the default text color, with `#667781` for secondary copy and `#e9edef` for every divider. `#25d366` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - system-ui, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - system-ui, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A chat list and an open conversation on desktop; a single column with a persistent composer on mobile.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e9edef` divider separates most regions, and `#ffffff` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Chat bubble** - canvas fill with a hairline boundary and typography from the body ramp.
- **Composer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Send button** - the only saturated fill on the page; hover deepens the primary rather than changing hue.
- **Chat row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Status dot** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #25d366 for primary actions, active states and one accent moment per view.
- Build hierarchy with the system-ui ramp before reaching for color.
- Use the hairline (`#e9edef`) for structure; reserve real shadows for overlays only.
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
