---
version: alpha
name: RuneScape (2004)-design-analysis
description: "RuneScape (2004) design language: RuneScape was a medieval world: brown stone panels, pixel type and a dense HUD of inventory, stats and chat. The system is anchored on #3d2b1f with #8b6b3f as the primary action color and #ffd700 carrying type. A game canvas surrounded by HUD panels: inventory right, chat bottom, stats left."

colors:
  primary: "#8b6b3f"
  primary-deep: "#a08662"
  primary-soft: "#60482d"
  on-primary: "#ffffff"
  ink: "#ffd700"
  ink-secondary: "#e6c73e"
  muted: "#c8b48a"
  canvas: "#3d2b1f"
  surface: "#5a4430"
  surface-strong: "#634b34"
  hairline: "#6b5138"
  hairline-strong: "#8c6e2c"
  accent: "#b49129"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"

typography:
  display-xxl:
    fontFamily: "'Times New Roman'"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Times New Roman'"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Times New Roman'"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Times New Roman'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Times New Roman'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Times New Roman'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Times New Roman'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Times New Roman', serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Times New Roman', serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Times New Roman', serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Times New Roman', serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Times New Roman', serif"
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
  inventory-grid:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  stat-panel:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  chat-box:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  action-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  minimap:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

RuneScape was a medieval world: brown stone panels, pixel type and a dense HUD of inventory, stats and chat. Up close, the system reads as a near-black-first interface: `#3d2b1f` carries the page, `#ffd700` carries the words, and `#8b6b3f` is the single saturated voice. A game canvas surrounded by HUD panels: inventory right, chat bottom, stats left.

Typographically, Times New Roman handles display sizes while Times New Roman keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 0px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Stone-brown chrome
- Times-like pixel font
- 0px radius
- Dense HUD
- Gold highlights
- Single-accent hierarchy: `#8b6b3f` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#6b5138` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#8b6b3f` | Brand |
| `primary-deep` | `#a08662` | Brand |
| `primary-soft` | `#60482d` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#ffd700` | Text |
| `ink-secondary` | `#e6c73e` | Text |
| `muted` | `#c8b48a` | Text |
| `canvas` | `#3d2b1f` | Surface |
| `surface` | `#5a4430` | Surface |
| `surface-strong` | `#634b34` | Surface |

`#3d2b1f` is the canvas and `#5a4430` is the first surface above it. `#ffd700` is the default text color, with `#c8b48a` for secondary copy and `#6b5138` for every divider. `#8b6b3f` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Times New Roman", 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Times New Roman", serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A game canvas surrounded by HUD panels: inventory right, chat bottom, stats left.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#6b5138` divider separates most regions, and `#5a4430` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 0px (default) to 8px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Inventory grid** - canvas fill with a hairline boundary and typography from the body ramp.
- **Stat panel** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Chat box** - canvas fill with a hairline boundary and typography from the body ramp.
- **Action button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Minimap** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #8b6b3f for primary actions, active states and one accent moment per view.
- Build hierarchy with the Times New Roman ramp before reaching for color.
- Use the hairline (`#6b5138`) for structure; reserve real shadows for overlays only.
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
