---
name: "Atelier"
description: "A calm, minimalist personal lifestyle design system with soft off-white surfaces, dark charcoal typography, and a muted slate-blue accent."
---

## Overview

Atelier is a personal lifestyle design system crafted for unhurried daily curation. It balances editorial warmth with quiet functional clarity—pairing a light neutral canvas, soft off-white cards, and dark charcoal ink with a muted slate-blue accent. The aesthetic is minimalist and tactile, relying on generous whitespace, subtle ambient shadows, and crisp typographic hierarchy rather than heavy borders or visual noise.

## Colors

The palette pairs a muted slate-blue primary (`#315371` / `#4A6B8A`) with warm off-white neutral surfaces and deep charcoal ink (`#1A1C1E`). Color is applied with restraint: surfaces establish hierarchy through gentle tonal steps, while the muted blue accent highlights active navigation, primary actions, and interactive focus states.

```yaml
colors:
  accent: "#4A6B8A"
  accent-soft: "#E8F2FF"
  success: "#2E6B4E"
  on-success: "#FFFFFF"
  success-container: "#D8F3E5"
  on-success-container: "#133E2A"
  warning: "#8A5A19"
  on-warning: "#FFFFFF"
  warning-container: "#FFE8C7"
  on-warning-container: "#4A2E05"
  light:
    primary: "#315371"
    on-primary: "#FFFFFF"
    primary-container: "#4A6B8A"
    on-primary-container: "#D8EAFF"
    secondary: "#54606D"
    on-secondary: "#FFFFFF"
    secondary-container: "#D7E4F4"
    on-secondary-container: "#3C4855"
    tertiary: "#6A4A19"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFE5C5"
    on-tertiary-container: "#452B00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F6F5F3"
    on-background: "#1A1C1E"
    surface: "#F6F5F3"
    surface-dim: "#E5E3DF"
    surface-bright: "#FAF9F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FAF9F7"
    surface-container: "#F1F0EC"
    surface-container-high: "#EAE8E3"
    surface-container-highest: "#E3E1DB"
    on-surface: "#1A1C1E"
    surface-variant: "#DFE3EA"
    on-surface-variant: "#42474D"
    outline: "#73777E"
    outline-variant: "#C2C7CE"
    inverse-surface: "#2F3033"
    inverse-on-surface: "#F1F0F3"
    inverse-primary: "#A8CAED"
  dark:
    primary: "#A8CAED"
    on-primary: "#0B334F"
    primary-container: "#4A6B8A"
    on-primary-container: "#D8EAFF"
    secondary: "#BBC8D7"
    on-secondary: "#26323D"
    secondary-container: "#3C4855"
    on-secondary-container: "#D7E4F4"
    tertiary: "#ECBF83"
    on-tertiary: "#452B00"
    tertiary-container: "#85622F"
    on-tertiary-container: "#FFE5C5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E5"
    surface: "#121316"
    surface-dim: "#121316"
    surface-bright: "#38393C"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1A1C1E"
    surface-container: "#1E2022"
    surface-container-high: "#292A2C"
    surface-container-highest: "#333537"
    on-surface: "#E3E2E5"
    surface-variant: "#42474D"
    on-surface-variant: "#C2C7CE"
    outline: "#8C9198"
    outline-variant: "#42474D"
    inverse-surface: "#E3E2E5"
    inverse-on-surface: "#2F3033"
    inverse-primary: "#406180"
```

## Typography

A refined editorial pairing balances warmth with everyday legibility. **Crimson Pro** brings subtle literary character to greetings and section titles, **Commissioner** handles all interface controls, tasks, and body copy with clean humanist proportions, and **Spline Sans Mono** renders temperatures, dates, and compact metadata with tabular precision.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Commissioner"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop dashboard uses a fixed 240px left navigation sidebar paired with a fluid main canvas organized as a Bento grid (max-width 1280px, centered with generous outer breathing room). All spacing follows a strict 4px/8px grid so cards, sidebar items, and typographic baselines align effortlessly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is achieved primarily through tonal layering—soft off-white cards (`surface-container-low` / `surface-container-lowest`) resting on a warm light-neutral canvas (`surface`). Interactive cards and the weather widget use subtle, extra-diffused ambient shadows (`0 2px 10px rgba(26, 28, 30, 0.04)`) and whisper-thin hairline borders (`outline-variant` at low opacity) rather than heavy drop shadows.

## Shapes

Corners are softly rounded to feel approachable and calm. Main Bento cards use generous `lg` (`20px`) or `md` (`16px`) radii, nested thumbnails and inputs step down to `DEFAULT` (`12px`), and status/priority badges use `full` (`9999px`) pill geometry.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is quiet and tactile. Hover and checkbox state transitions resolve in 120ms with an `ease-out` curve, while card hover lifts use subtle `translateY(-2px)` transforms without shifting layout. Respect `prefers-reduced-motion` across all transitions.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is warm, concise, and personal—addressing the user directly without corporate jargon. Use sentence case for task items, navigation labels, and card titles. Dates and weather metrics use clean, scannable formats (`Monday, Dec 14` and `64°F`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
