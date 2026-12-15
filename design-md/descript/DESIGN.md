---
version: alpha
name: Descript-design-analysis
description: "Descript design language: Descript turns editing into text editing: a light document-like editor, a blue selection color, and waveforms that stay secondary to the transcript. The system is anchored on #ffffff with #3b82f6 as the primary action color and #1a1a1a carrying type. Transcript in the center, media library on the left and a timeline below; the marketing site pairs a dark hero with light product shots."

colors:
  primary: "#3b82f6"
  primary-deep: "#306bca"
  primary-soft: "#dce9fd"
  on-primary: "#ffffff"
  ink: "#1a1a1a"
  ink-secondary: "#3e4248"
  muted: "#6b7280"
  canvas: "#ffffff"
  surface: "#f5f7fa"
  surface-strong: "#edeff3"
  hairline: "#e5e7eb"
  hairline-strong: "#b8babd"
  accent: "#2f5ea9"
  success: "#15803d"
  warning: "#b45309"
  danger: "#b91c1c"

typography:
  display-xxl:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: -1.4px
  display-xl:
    fontFamily: "Inter"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-lg:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.1px
  heading-sm:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-tabular:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.2px
  caption:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0px
  micro:
    fontFamily: "Inter, -apple-system, 'Segoe UI', sans-serif"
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
  transcript-block:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  playhead:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  media-card:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.lg}
    padding: 20px
  export-button:
    backgroundColor: {colors.primary}
    textColor: {colors.on-primary}
    typography: {typography.body-md}
    rounded: {rounded.pill}
    padding: 10px 18px
  waveform:
    backgroundColor: {colors.canvas}
    textColor: {colors.ink}
    typography: {typography.body-md}
    rounded: {rounded.md}
    padding: 10px 12px
---

## Overview

Descript turns editing into text editing: a light document-like editor, a blue selection color, and waveforms that stay secondary to the transcript. Up close, the system reads as a paper-first interface: `#ffffff` carries the page, `#1a1a1a` carries the words, and `#3b82f6` is the single saturated voice. Transcript in the center, media library on the left and a timeline below; the marketing site pairs a dark hero with light product shots.

Typographically, Inter handles display sizes while Inter keeps body copy readable. Display sizes sit at weight 600 with negative tracking; body sizes relax to 400. Corners land at 8px, which keeps the interface softly rounded without becoming playful.

**Key Characteristics:**
- The transcript is the primary surface
- Blue for selection and primary actions
- Waveform in muted grey
- 8px radius
- Mono timestamps
- Single-accent hierarchy: `#3b82f6` is reserved for actions and active states, never decoration.
- Hairline-first structure: `#e5e7eb` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#3b82f6` | Brand |
| `primary-deep` | `#306bca` | Brand |
| `primary-soft` | `#dce9fd` | Brand |
| `on-primary` | `#ffffff` | Text |
| `ink` | `#1a1a1a` | Text |
| `ink-secondary` | `#3e4248` | Text |
| `muted` | `#6b7280` | Text |
| `canvas` | `#ffffff` | Surface |
| `surface` | `#f5f7fa` | Surface |
| `surface-strong` | `#edeff3` | Surface |

`#ffffff` is the canvas and `#f5f7fa` is the first surface above it. `#1a1a1a` is the default text color, with `#6b7280` for secondary copy and `#e5e7eb` for every divider. `#3b82f6` is the action color; its soft tint (`primary-soft`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - Inter, 600 at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - 600 at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - Inter, -apple-system, "Segoe UI", sans-serif, 400 at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

Transcript in the center, media library on the left and a timeline below; the marketing site pairs a dark hero with light product shots.

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px `#e5e7eb` divider separates most regions, and `#f5f7fa` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from 4px (inputs and small controls) through 8px (default) to 16px (modals), with a pill for buttons and tags. The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill.

## Components

- **Transcript block** - canvas fill with a hairline boundary and typography from the body ramp.
- **Playhead** - canvas fill with a hairline boundary and typography from the body ramp.
- **Media card** - canvas fill, hairline border, and padding from the xl step of the spacing scale.
- **Export button** - filled with the primary color, pill-shaped, and used once per viewport.
- **Waveform** - one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow.

## Do's and Don'ts

**Do**
- Keep #3b82f6 for primary actions, active states and one accent moment per view.
- Build hierarchy with the Inter ramp before reaching for color.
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
