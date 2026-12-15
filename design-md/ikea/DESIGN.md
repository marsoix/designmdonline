---
version: alpha
name: IKEA-design-analysis
description: "IKEA design language: IKEA is practical retail: a blue-and-yellow brand, product grids with measurements and plain type that prioritizes price and dimensions. The system is anchored on #ffffff with #0058a3 as the primary action color and #111111 carrying type. A mega-menu, product categories and a dense product grid; product pages pair photography with dimensions and price."

colors:
  primary: "#0058a3"
  primary-deep: "#004886"
  primary-soft: "#d1e1ee"
  on-primary: "#ffffff"
  ink: "#111111"
  ink-secondary: "#343a3e"
  muted: "#5f6b76"
  canvas: "#ffffff"
  surface: "#f5f8fb"
  surface-strong: "#ebf0f5"
  hairline: "#e1e8ef"
  hairline-strong: "#b3b9be"
  accent: "#ffdb00"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Noto Sans'"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Noto Sans'"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Noto Sans'"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Noto Sans'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Noto Sans'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Noto Sans'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Noto Sans'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Noto Sans', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Noto Sans', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Noto Sans', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Noto Sans', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Noto Sans', Arial, sans-serif"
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
  button-primary:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  product-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  price-label:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
  dimension-list:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  add-to-cart:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  category-tile:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

IKEA is practical retail: a blue-and-yellow brand, product grids with measurements and plain type that prioritizes price and dimensions. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#111111` carries the words, and `#0058a3` is the single saturated voice. A mega-menu, product categories and a dense product grid; product pages pair photography with dimensions and price.

Typographically, Noto Sans handles display sizes while Noto Sans keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 4px, which keeps the interface crisp and architectural.

**Key Characteristics:**
- Blue and yellow only in brand moments
- 4px radius
- Dimensions in small type
- Dense grids
- 14px body
- Single-accent hierarchy: `#0058a3` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e1e8ef` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#0058a3` | Brand |
| `primary-deep` | `#004886` | Brand |
| `primary-soft` | `#d1e1ee` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#111111` | Text |
| `ink-secondary` | `#343a3e` | Text |
| `muted` | `#5f6b76` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f8fb` | Surface |
| `surface-strong` | `#ebf0f5` | Surface |

`#ffffff` is the canvas and `#f5f8fb` is the first surface above it. `#111111` is the default text color, with `#5f6b76` for secondary copy and `#e1e8ef` for every divider. `#0058a3` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Noto Sans", 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Noto Sans", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A mega-menu, product categories and a dense product grid; product pages pair photography with dimensions and price.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e1e8ef` divider separates most regions, and `#f5f8fb` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 2px (inputs and small controls) through 4px (default) to 12px (modals), with a pill for buttons and tags. The near-square corners are part of the identity: resist rounding them further.

## Components

- **Product card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Price label** - surface fill with no border; color is reserved for genuinely semantic states.
- **Dimension list** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Add to cart** - canvas fill with a hairline boundary and typography from the body ramp.
- **Category tile** - canvas fill, hairline border, and padding from the xl step of the spacing scale.

## Do's and Don'ts

**Do**
- Keep #0058a3 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Noto Sans ramp before reaching for color.
- Use the hairline (`#e1e8ef`) for structure; reserve real shadows for overlays only.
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
