---
version: alpha
name: Reddit-design-analysis
description: "Reddit design language: Reddit is a conversation-first feed: white cards, a compact vote rail on the left, and orange reserved for the upvote and the brand mark. The system is anchored on #ffffff with #ff4500 as the primary action color and #1c1c1c carrying type. A left sidebar of communities, a center feed of post cards and a right rail of widgets on desktop; everything collapses to one column on mobile."

colors:
  primary: "#ff4500"
  primary-deep: "#d13900"
  primary-soft: "#ffded1"
  on-primary: "#ffffff"
  ink: "#1c1c1c"
  ink-secondary: "#374145"
  muted: "#576f76"
  canvas: "#ffffff"
  surface: "#f6f7f8"
  surface-strong: "#eeeff2"
  hairline: "#e5e7eb"
  hairline-strong: "#b9babd"
  accent: "#b0370a"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'IBM Plex Sans'"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.2px

rounded:
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 18px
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
  upvote-pill:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  post-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  join-button:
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
  community-avatar:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Reddit is a conversation-first feed: white cards, a compact vote rail on the left, and orange reserved for the upvote and the brand mark. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1c1c1c` carries the words, and `#ff4500` is the single saturated voice. A left sidebar of communities, a center feed of post cards and a right rail of widgets on desktop; everything collapses to one column on mobile.

Typographically, IBM Plex Sans handles display sizes while IBM Plex Sans keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 10px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Orange only on upvote and logo
- Cards at 10px with inner elements at 4px
- IBM Plex Sans gives a slightly literary tone
- Vote counts in tabular figures
- Single-accent hierarchy: `#ff4500` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e7eb` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ff4500` | Brand |
| `primary-deep` | `#d13900` | Brand |
| `primary-soft` | `#ffded1` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1c1c1c` | Text |
| `ink-secondary` | `#374145` | Text |
| `muted` | `#576f76` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f6f7f8` | Surface |
| `surface-strong` | `#eeeff2` | Surface |

`#ffffff` is the canvas and `#f6f7f8` is the first surface above it. `#1c1c1c` is the default text color, with `#576f76` for secondary copy and `#e5e7eb` for every divider. `#ff4500` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "IBM Plex Sans", 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left sidebar of communities, a center feed of post cards and a right rail of widgets on desktop; everything collapses to one column on mobile.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e7eb` divider separates most regions, and `#f6f7f8` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 6px (inputs and small controls) through 10px (default) to 18px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Upvote pill** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Post card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Join button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Search bar** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.
- **Community avatar** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #ff4500 for primary actions, active states and one accent moment per view.
- Build hierarchy with the IBM Plex Sans ramp before reaching for color.
- Use the hairline (`#e5e7eb`) for structure; reserve real shadows for overlays only.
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
