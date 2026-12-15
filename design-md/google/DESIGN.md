---
version: alpha
name: Google-design-analysis
description: "Google design language: Google's identity is a white search surface interrupted by exactly one colorful moment: the four-color mark and the pill-shaped search field that anchors every page. The system is anchored on #ffffff with #1a73e8 as the primary action color and #202124 carrying type. A centered search column and a sparse top bar keep the page almost empty, with results revealed as a dense list below."

colors:
  primary: "#1a73e8"
  primary-deep: "#155ebe"
  primary-soft: "#d6e6fb"
  on-primary: "#ffffff"
  ink: "#202124"
  ink-secondary: "#3c3f43"
  muted: "#5f6368"
  canvas: "#ffffff"
  surface: "#f8f9fa"
  surface-strong: "#e9ebed"
  hairline: "#dadce0"
  hairline-strong: "#b1b3b7"
  accent: "#ea4335"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Google Sans"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Google Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Google Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Google Sans"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Google Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Google Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Google Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Google Sans, Roboto, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Google Sans, Roboto, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Google Sans, Roboto, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Google Sans, Roboto, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Google Sans, Roboto, Arial, sans-serif"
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
  search-pill:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  filled-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  text-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  result-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  chip-filter:
    backgroundColor: {colors.surface}
    textColor: {colors.ink-secondary}
    typography: {typography.caption}
    rounded: {rounded.pill}
    padding: 4px 10px
---

## Overview

Google's identity is a white search surface interrupted by exactly one colorful moment: the four-color mark and the pill-shaped search field that anchors every page. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#202124` carries the words, and `#1a73e8` is the single saturated voice. A centered search column and a sparse top bar keep the page almost empty, with results revealed as a dense list below.

Typographically, Google Sans handles display sizes while Google Sans keeps body copy readable. Display sizes sit at weight 700 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Four brand colors never appear at once outside the logo
- The search pill is the only large shape
- Roboto carries body copy
- Icons are outlined at 24px
- Single-accent hierarchy: `#1a73e8` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#dadce0` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#1a73e8` | Brand |
| `primary-deep` | `#155ebe` | Brand |
| `primary-soft` | `#d6e6fb` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#202124` | Text |
| `ink-secondary` | `#3c3f43` | Text |
| `muted` | `#5f6368` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f8f9fa` | Surface |
| `surface-strong` | `#e9ebed` | Surface |

`#ffffff` is the canvas and `#f8f9fa` is the first surface above it. `#202124` is the default text color, with `#5f6368` for secondary copy and `#dadce0` for every divider. `#1a73e8` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Google Sans, 700 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Google Sans, Roboto, Arial, sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A centered search column and a sparse top bar keep the page almost empty, with results revealed as a dense list below.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#dadce0` divider separates most regions, and `#f8f9fa` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Search pill** - filled with the primary color, pill-shaped, and used once per viewport.
- **Filled button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Text button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Result card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Chip filter** - surface fill with no border; color is reserved for genuinely semantic states.

## Do's and Don'ts

**Do**
- Keep #1a73e8 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Google Sans ramp before reaching for color.
- Use the hairline (`#dadce0`) for structure; reserve real shadows for overlays only.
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
