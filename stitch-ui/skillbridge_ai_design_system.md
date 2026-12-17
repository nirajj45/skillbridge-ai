---
name: "SkillBridge AI — Liquid Glass Design System"
description: "Airy, light-mode Liquid Glass design system for an AI education and career intelligence SaaS platform."
---

## Overview

SkillBridge AI is an AI-powered education and career intelligence platform designed for students, career switchers, and academic advisors. The interface evokes clarity, optimism, and analytical precision through a **Liquid Glass** aesthetic: an airy alabaster canvas illuminated by subtle mint and pale sky-blue ambient mesh gradients, paired with frosted translucent white glass cards (`70%` opacity, `1px` crisp white borders, and soft diffused elevation shadows).

Deep slate typography anchors every metric and skill insight with high-contrast legibility, while emerald green signals verified readiness and career alignment, and warm amber highlights priority skill gaps—never purple gradients.

## Colors

The palette preserves the core alabaster ground (`#F3F6FA`), deep slate ink (`#0F172A`), emerald green (`#059669`), and warm amber (`#D97706`), paired with tonal spreads for accessible containers, glass borders, and ambient mesh washes.

- **Alabaster & Glass Surfaces:** `#F3F6FA` forms the base canvas; frosted white cards (`rgba(255, 255, 255, 0.70)`) sit above subtle mint (`#BEFFDC`) and pale sky-blue (`#E0F2FE`) ambient mesh gradients.
- **Deep Slate Ink:** `#0F172A` for primary headings and data figures, `#43474B` for secondary metadata, and `#5B5F62` for muted captions.
- **Emerald Green (`#059669`) & Warm Amber (`#D97706`):** Emerald represents readiness, ATS match strength, and verified skills; warm amber highlights priority skill gaps and recommended focus areas. No purple gradients are permitted anywhere in the system.

```yaml
colors:
  alabaster: "#F3F6FA"
  deep-slate: "#0F172A"
  emerald-green: "#059669"
  warm-amber: "#D97706"
  ambient-mint: "#BEFFDC"
  ambient-sky: "#E0F2FE"
  surface: "#F3F6FA"
  on-surface: "#0F172A"
  surface-container-low: "#FBFCFF"
  surface-container: "#FFFFFF"
  surface-container-high: "#EEF1F5"
  on-surface-variant: "#43474B"
  outline: "#74777B"
  outline-variant: "#E0E3E7"
  primary: "#006C4A"
  on-primary: "#FFFFFF"
  primary-container: "#BEFFDC"
  on-primary-container: "#002114"
  secondary: "#904D00"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFEDE3"
  on-secondary-container: "#4D2600"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#410002"
  neutral-10: "#181C1F"
  neutral-30: "#43474B"
  neutral-40: "#5B5F62"
  neutral-60: "#8D9195"
  neutral-80: "#C3C7CB"
  neutral-90: "#E0E3E7"
  neutral-95: "#EEF1F5"
```

## Typography

**Red Hat Display** brings geometric clarity and modern authority to page titles, bento card headers, and hero metrics. **Commissioner** provides clean, highly legible humanist proportions for body copy, navigation labels, and skill badges. **Red Hat Mono** handles tabular ATS scores, percentages, and technical skill tags.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-lg:
    fontFamily: "Red Hat Mono"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop dashboards use a floating left navigation rail (`256px` wide, inset `20px` from the viewport edge) paired with a fluid main workspace (`max-w-[1280px]`) organized into a `2x2` bento grid with `20px`–`24px` gutters. On smaller viewports (`< 1024px`), the sidebar collapses cleanly behind a top bar toggle and the bento grid stacks to a single column. A strict `4px`/`8px` spacing scale keeps internal card padding (`24px`) distinct from page gutters (`24px`–`32px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is expressed through **Liquid Glass** translucency and soft ambient shadows rather than heavy outlines:

- **Base Canvas:** Soft alabaster (`#F3F6FA`) with large, low-opacity radial mesh gradients in mint (`#BEFFDC`) and pale sky-blue (`#E0F2FE`) positioned behind the bento grid.
- **Frosted Glass Cards & Floating Sidebar:** `bg-white/70` (`70%` white opacity) with `backdrop-blur-xl`, a crisp `1px` soft white border (`border-white/80` or `ring-1 ring-white/80`), and diffused slate-tinted ambient elevation shadows (`0 12px 36px -8px rgba(15, 23, 42, 0.06), 0 2px 8px -2px rgba(15, 23, 42, 0.03)`).
- **Interactive Pills & Nested Wells:** Subtle inner glass wells (`bg-white/55`, `1px` `border-white/70`) or solid primary action pills without heavy drop shadows.

## Shapes

Generous, organic radii reinforce the airy Liquid Glass aesthetic. Floating sidebars and primary bento cards use `24px` (`xl`) corners, nested dropzones and inner metric panels use `16px` (`lg`), navigation items and compact controls use `12px` (`md`), and status badges, pills, and action buttons use `9999px` (`full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are fluid and weightless, avoiding jarring snaps. Interactive pills, navigation items, and upload dropzones respond within `150ms` using `transform` and `opacity` or background tint shifts.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, analytical, and clear. Speak directly to student readiness and actionable next steps without hype or buzzwords.
- **Capitalisation:** Sentence case for card subtitles, helper copy, and skill descriptions; Title Case for navigation items, card titles, and primary action buttons.
- **Numbers & Metrics:** Always apply `tabular-nums` to ATS scores, match percentages, and skill ratings (e.g., `82/100`, `94% Match`).
- **Negative Constraints:** Never use purple or indigo gradients, dark-mode neon glows, or decorative `01 / 02` numbered badges.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
