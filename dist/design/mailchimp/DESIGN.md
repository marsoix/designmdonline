---
version: alpha
name: Mailchimp-design-analysis
description: "Mailchimp design language: Mailchimp is the most editorial of the email tools: a yellow accent, a serif display voice and illustrations that soften the dashboard. The system is anchored on #ffffff with #ffe01b as the primary action color and #241c15 carrying type. A left campaign nav, a campaign builder in the center and a right checklist; the marketing site is a magazine of campaign stories."

colors:
  primary: "#ffe01b"
  primary-deep: "#d1b816"
  primary-soft: "#fff9d6"
  on-primary: "#141414"
  ink: "#241c15"
  ink-secondary: "#443c33"
  muted: "#6b6357"
  canvas: "#ffffff"
  surface: "#fffdf2"
  surface-strong: "#f8f4e2"
  hairline: "#f0ead2"
  hairline-strong: "#c3bda8"
  accent: "#b29b19"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "'Means', Georgia, serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "'Graphik', -apple-system, 'Segoe UI', sans-serif"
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
  campaign-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  primary-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  editor-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  audience-row:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-tabular}
    rounded: {rounded.sm}
    padding: 10px 12px
  illustration-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
---

## Overview

Mailchimp is the most editorial of the email tools: a yellow accent, a serif display voice and illustrations that soften the dashboard. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#241c15` carries the words, and `#ffe01b` is the single saturated voice. A left campaign nav, a campaign builder in the center and a right checklist; the marketing site is a magazine of campaign stories.

Typographically, Means handles display sizes while Graphik keeps body copy readable. Display sizes sit at weight 400 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- Yellow as a brand field with black type
- Serif display
- 8px radius
- 14px app type
- Illustration over photography
- Single-accent hierarchy: `#ffe01b` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#f0ead2` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#ffe01b` | Brand |
| `primary-deep` | `#d1b816` | Brand |
| `primary-soft` | `#fff9d6` | Brand |
| `on-primary` | `#141414` | Text |
| `ink` | `#241c15` | Text |
| `ink-secondary` | `#443c33` | Text |
| `muted` | `#6b6357` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#fffdf2` | Surface |
| `surface-strong` | `#f8f4e2` | Surface |

`#ffffff` is the canvas and `#fffdf2` is the first surface above it. `#241c15` is the default text color, with `#6b6357` for secondary copy and `#f0ead2` for every divider. `#ffe01b` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - "Means", Georgia, serif, 400 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 500 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - "Graphik", -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

A left campaign nav, a campaign builder in the center and a right checklist; the marketing site is a magazine of campaign stories.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#f0ead2` divider separates most regions, and `#fffdf2` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Campaign card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Primary button** - compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner.
- **Editor block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Audience row** - tabular figures, hairline row dividers, and a hover fill one step above canvas.
- **Illustration block** - canvas fill with a hairline boundary and typography from the body ramp.

## Do's and Don'ts

**Do**
- Keep #ffe01b for primary actions, active states and one accent moment per view.
- Build hierarchy with the Graphik ramp before reaching for color.
- Use the hairline (`#f0ead2`) for structure; reserve real shadows for overlays only.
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
