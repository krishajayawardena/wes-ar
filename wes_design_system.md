---
name: "WES Heritage AR"
description: "An editorial gallery design system for WES, an open-web Augmented Reality archive of traditional Sri Lankan ritual masks."
---

## Overview

WES is a public, open-web Augmented Reality cultural archive dedicated to traditional Sri Lankan ritual masks—Raksha, Kolam, Ata Paliya, and Sanni Yakuma. The interface evokes a contemporary museum exhibition: warm parchment surfaces, lacquered vermilion accents, and generous negative space that lets intricate hand-carved mask photography and scannable AR QR codes command attention without visual clutter. No login or account chrome ever interrupts the visitor's exploration.

## Colors

The palette draws from traditional Sri Lankan mask lacquerwork: deep vermilion crimson (`#7D1017` / `#9E2A2B`) as the primary ceremonial anchor, burnished brass-amber (`#9B4500`) for secondary highlights and trending indicators, and deep peacock teal (`#00464C`) as a tertiary accent. Surfaces rest on warm gallery parchment (`#FFF8F5` and `#FAF2EE`) in light mode and rich obsidian-umber (`#161311`) in dark mode, with high-contrast ink (`#1E1B19` / `#E9E1DD`).

```yaml
colors:
  light:
    primary: "#7D1017"
    on-primary: "#FFFFFF"
    primary-container: "#9E2A2B"
    on-primary-container: "#FFB9B4"
    secondary: "#9B4500"
    on-secondary: "#FFFFFF"
    secondary-container: "#FD8A42"
    on-secondary-container: "#682C00"
    tertiary: "#00464C"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#005F67"
    on-tertiary-container: "#8FD6DF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F5"
    on-background: "#1E1B19"
    surface: "#FFF8F5"
    surface-dim: "#E0D8D5"
    surface-bright: "#FFF8F5"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FAF2EE"
    surface-container: "#F4ECE8"
    surface-container-high: "#EEE7E3"
    surface-container-highest: "#E9E1DD"
    on-surface: "#1E1B19"
    surface-variant: "#FCDBD8"
    on-surface-variant: "#58413F"
    outline: "#8B716F"
    outline-variant: "#DFBFBC"
    inverse-surface: "#33302D"
    inverse-on-surface: "#F7EFEB"
    inverse-primary: "#FFB3AE"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB3AE"
    on-primary: "#68000C"
    primary-container: "#9E2A2B"
    on-primary-container: "#FFB9B4"
    secondary: "#FFB68E"
    on-secondary: "#532200"
    secondary-container: "#AB4C00"
    on-secondary-container: "#FFE2D5"
    tertiary: "#8BD2DB"
    on-tertiary: "#00363B"
    tertiary-container: "#005F67"
    on-tertiary-container: "#8FD6DF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#161311"
    on-background: "#E9E1DD"
    surface: "#161311"
    surface-dim: "#161311"
    surface-bright: "#3C3836"
    surface-container-lowest: "#100E0C"
    surface-container-low: "#1E1B19"
    surface-container: "#221F1D"
    surface-container-high: "#2D2927"
    surface-container-highest: "#383432"
    on-surface: "#E9E1DD"
    surface-variant: "#58413F"
    on-surface-variant: "#DFBFBC"
    outline: "#A78A88"
    outline-variant: "#58413F"
    inverse-surface: "#E9E1DD"
    inverse-on-surface: "#33302D"
    inverse-primary: "#AB3333"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Faustina** anchors display titles, mask names, and editorial section headings with sculptural serif character. **Poppins** handles body descriptions, navigation, and UI controls for crisp geometric legibility. **Red Hat Mono** is reserved for AR character codes, QR identifiers, and tabular view counts.

```yaml
typography:
  display-lg:
    fontFamily: "Faustina"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Faustina"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Faustina"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Faustina"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Faustina"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Faustina"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Desktop layouts use a 12-column fixed-max-width grid (`1280px` container) with `32px` page margins and `24px` column gutters. Horizontal sub-category galleries extend cleanly with smooth horizontal snap-scrolling (`gap-6`) so each character card and its rectangular QR box remain comfortably legible side by side. Spacing adheres to a strict `4px` / `8px` rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container-lowest`) paired with subtle `1px` `outline-variant` hairlines rather than heavy drop shadows. Rectangular QR containers sit on crisp white (`surface-container-lowest`) with a clean `outline-variant` border to guarantee reliable smartphone camera scanning.

## Shapes

Cards, category panels, and imagery use measured `12px` (`md`) and `16px` (`lg`) corners to feel refined and architectural. QR code boxes use crisp `8px` (`DEFAULT`) corners inside a rectangular frame so the QR matrix is never clipped or distorted. Interactive pills and category chips use `full` (`9999px`) rounding.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm and deliberate, like turning pages in an exhibition catalog. Hover states on character cards and navigation links respond in `150ms`, while horizontal scroll snapping and panel transitions settle in `250ms` with an ease-out curve. Decorative looping animations are avoided.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is curatorial, respectful, and concise—written in sentence case for descriptions and title case for traditional mask names (e.g., *Naga Raksha*, *Gara Yakka*). Every action button names its direct outcome (`Launch AR View`, `Explore Raksha`, `Scroll Next`). No login prompts, user-account jargon, or marketing buzzwords appear anywhere in the interface.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
