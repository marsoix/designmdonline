---
version: alpha
name: Amazon-design-analysis
description: "Amazon design language: Amazon's design language is retail utility at maximum density: a white grid of products, a navy top bar, and the orange smile reserved for prices and the buy action. The system is anchored on #ffffff with #ff9900 as the primary action color and #0f1111 carrying type. Search dominates the header, categories stack in a left rail, and product cards pack price, rating and delivery promise into the smallest possible space."

colors:
  primary: "#ff9900"
  primary-deep: "#d17d00"
  primary-soft: "#ffedd1"
  on-primary: "#ffffff"
  ink: "#0f1111"
  ink-secondary: "#2f3131"
  muted: "#565959"
  canvas: "#ffffff"
  surface: "#f7f8f8"
  surface-strong: "#e6e9e9"
  hairline: "#d5d9d9"
  hairline-strong: "#a9adad"
  accent: "#146eb4"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Amazon Ember'"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Amazon Ember'"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Amazon Ember'"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Amazon Ember'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Amazon Ember'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Amazon Ember'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Amazon Ember'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Amazon Ember', Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Amazon Ember', Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Amazon Ember', Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Amazon Ember', Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Amazon Ember', Arial, sans-serif"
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
  button-primary:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  search-bar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
  buy-box:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  product-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  star-rating:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  deal-badge:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Amazon's design language is retail utility at maximum density: a white grid of products, a navy top bar, and the orange smile reserved for prices and the buy action. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#0f1111` carries the words, and `#ff9900` is the single saturated voice. Search dominates the header, categories stack in a left rail, and product cards pack price, rating and delivery promise into the smallest possible space.

Typographically, Amazon Ember handles display sizes while Amazon Ember keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Orange is a price and CTA signal, never a background
- The navy header anchors the page
- Arial fallbacks keep it plain
- Every card repeats the same information order
- Single-accent hierarchy: `#ff9900` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#d5d9d9` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff9900` | Brand |
| `primary-deep` | `#d17d00` | Brand |
| `primary-soft` | `#ffedd1` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#0f1111` | Text |
| `ink-secondary` | `#2f3131` | Text |
| `muted` | `#565959` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f7f8f8` | Surface |
| `surface-strong` | `#e6e9e9` | Surface |

`#ffffff` is the canvas and `#f7f8f8` is the first surface above it. `#0f1111` is the default text color, with `#565959` for secondary copy and `#d5d9d9` for every divider. `#ff9900` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Amazon Ember", 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Amazon Ember", Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Search dominates the header, categories stack in a left rail, and product cards pack price, rating and delivery promise into the smallest possible space.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#d5d9d9` divider separates most regions, and `#f7f8f8` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Search bar** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Buy box** - canvas fill with a hairline boundary and typography from the body ramp.
- **Product card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Star rating** - canvas fill with a hairline boundary and typography from the body ramp.
- **Deal badge** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #ff9900 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Amazon Ember ramp before reaching for color.
- Use the hairline (`#d5d9d9`) for structure; reserve real shadows for overlays only.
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
