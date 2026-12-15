---
version: alpha
name: Discord-design-analysis
description: "Discord design language: Discord's identity is a dense dark chat shell with soft surfaces stacked like cards and a single blurple action color that reads friendly rather than corporate. The system is anchored on #313338 with #5865f2 as the primary action color and #f2f3f5 carrying type. Three columns - server rail, channel list and message stream - each on a slightly different dark surface, with modals floating above at larger radii."

colors:
  primary: "#5865f2"
  primary-deep: "#7681f4"
  primary-soft: "#434a8c"
  on-primary: "#ffffff"
  ink: "#f2f3f5"
  ink-secondary: "#d7d9de"
  muted: "#b5bac1"
  canvas: "#313338"
  surface: "#2b2d31"
  surface-strong: "#35373c"
  hairline: "#3f4147"
  hairline-strong: "#66686d"
  accent: "#8e97f3"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "'gg sans'"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'gg sans'"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'gg sans'"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'gg sans'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'gg sans'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'gg sans'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'gg sans'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'gg sans', 'Noto Sans', Helvetica, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'gg sans', 'Noto Sans', Helvetica, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'gg sans', 'Noto Sans', Helvetica, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'gg sans', 'Noto Sans', Helvetica, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'gg sans', 'Noto Sans', Helvetica, Arial, sans-serif"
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
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  message-input:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  channel-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  user-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  modal:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.xl}
    padding: 24px
---

## Overview

Discord's identity is a dense dark chat shell with soft surfaces stacked like cards and a single blurple action color that reads friendly rather than corporate. Up close, the system reads as a near-black-first interface: `#313338` carries the page, `#f2f3f5` carries the words, and `#5865f2` is the single saturated voice. Three columns - server rail, channel list and message stream - each on a slightly different dark surface, with modals floating above at larger radii.

Typographically, gg sans handles display sizes while gg sans keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Blurple is the only saturated color
- Surfaces step from near-black to #313338
- Radii are soft but pill only for avatars
- Playful microcopy inside a serious layout
- Single-accent hierarchy: `#5865f2` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#3f4147` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#5865f2` | Brand |
| `primary-deep` | `#7681f4` | Brand |
| `primary-soft` | `#434a8c` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#f2f3f5` | Text |
| `ink-secondary` | `#d7d9de` | Text |
| `muted` | `#b5bac1` | Text |
| `canvas` | `#313338` | Surface |
| `surface` | `#2b2d31` | Surface |
| `surface-strong` | `#35373c` | Surface |

`#313338` is the canvas and `#2b2d31` is the first surface above it. `#f2f3f5` is the default text color, with `#b5bac1` for secondary copy and `#3f4147` for every divider. `#5865f2` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "gg sans", 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "gg sans", "Noto Sans", Helvetica, Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Three columns - server rail, channel list and message stream - each on a slightly different dark surface, with modals floating above at larger radii.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#3f4147` divider separates most regions, and `#2b2d31` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Primary button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Message input** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Channel row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **User card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Modal** - canvas panel over a dimmed scrim, radius one step above cards.

## Do's and Don'ts

**Do**
- Keep #5865f2 for primary actions, active states and one accent moment per view.
- Build hierarchy with the gg sans ramp before reaching for color.
- Use the hairline (`#3f4147`) for structure; reserve real shadows for overlays only.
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
