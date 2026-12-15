---
version: alpha
name: ChatGPT-design-analysis
description: "ChatGPT design language: ChatGPT's interface is deliberately quiet: a warm off-white page, near-black type and a single centered composer that keeps the conversation the only object on screen. The system is anchored on #ffffff with #10a37f as the primary action color and #0d0d0d carrying type. A centered column with a large greeting, the composer and suggestion chips; once a conversation starts the column fills with plain-text turns and the composer sticks to the bottom."

colors:
  primary: "#10a37f"
  primary-deep: "#0d8668"
  primary-soft: "#d4eee8"
  on-primary: "#ffffff"
  ink: "#0d0d0d"
  ink-secondary: "#393941"
  muted: "#6e6e80"
  canvas: "#ffffff"
  surface: "#f7f7f8"
  surface-strong: "#eeeeef"
  hairline: "#e5e5e5"
  hairline-strong: "#b5b5b5"
  accent: "#0f6f57"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Söhne'"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Söhne'"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Söhne'"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Söhne'"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Söhne'"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Söhne'"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Söhne'"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Söhne', ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Söhne', ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Söhne', ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Söhne', ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Söhne', ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, sans-serif"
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
  suggestion-chip:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  sidebar-item:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xs}
    padding: 14px 20px
  message-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

ChatGPT's interface is deliberately quiet: a warm off-white page, near-black type and a single centered composer that keeps the conversation the only object on screen. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#0d0d0d` carries the words, and `#10a37f` is the single saturated voice. A centered column with a large greeting, the composer and suggestion chips; once a conversation starts the column fills with plain-text turns and the composer sticks to the bottom.

Typographically, Söhne handles display sizes while Söhne keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 12px, which keeps the interface generously rounded.

**Key Characteristics:**
- No brand chrome around the chat
- Söhne-like grotesque at 400 and 600
- The composer is a large rounded rectangle with a hairline border and a small dark send button
- Green only in the logo
- Single-accent hierarchy: `#10a37f` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e5e5` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#10a37f` | Brand |
| `primary-deep` | `#0d8668` | Brand |
| `primary-soft` | `#d4eee8` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#0d0d0d` | Text |
| `ink-secondary` | `#393941` | Text |
| `muted` | `#6e6e80` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f7f7f8` | Surface |
| `surface-strong` | `#eeeeef` | Surface |

`#ffffff` is the canvas and `#f7f7f8` is the first surface above it. `#0d0d0d` is the default text color, with `#6e6e80` for secondary copy and `#e5e5e5` for every divider. `#10a37f` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Söhne", 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Söhne", ui-sans-serif, -apple-system, "Segoe UI", Helvetica, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A centered column with a large greeting, the composer and suggestion chips; once a conversation starts the column fills with plain-text turns and the composer sticks to the bottom.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e5e5` divider separates most regions, and `#f7f7f8` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 8px (inputs and small controls) through 12px (default) to 20px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Composer** - canvas fill with a hairline boundary and typography from the body ramp.
- **Send button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Suggestion chip** - surface fill with no border; color is reserved for genuinely semantic states.
- **Sidebar item** - sits on canvas with a single hairline divider; no elevation and no blur.
- **Message block** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #10a37f for primary actions, active states and one accent moment per view.
- Build hierarchy with the Söhne ramp before reaching for color.
- Use the hairline (`#e5e5e5`) for structure; reserve real shadows for overlays only.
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
