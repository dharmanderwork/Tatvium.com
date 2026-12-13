---
version: alpha
name: Apple
description: "Light interface measured from apple.com: SF Pro Display type with SF Pro Text, deep blue accents, tonal surfaces and pill-shaped controls."
colors:
  background: "#F5F5F7"
  surface: "#F5F5F7"
  on-surface: "#1D1D1F"
  on-background: "#1D1D1F"
  on-surface-variant: "#313131"
  on-surface-muted: "#444445"
  surface-container-low: "#FFFFFF"
  overlay: "#0000007A"
  overlay-strong: "#D2D2D7A3"
  outline: "#00000029"
  primary: "#00224D"
  on-primary: "#FFFFFF"
  inverse-surface: "#000000"
  secondary: "#0071E3"
  tertiary: "#0066CC"
typography:
  headline-display:
    fontFamily: SF Pro Display
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.005em
  headline-lg:
    fontFamily: SF Pro Display
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
  headline-md:
    fontFamily: SF Pro Text
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.47
    letterSpacing: -0.011em
  headline-sm:
    fontFamily: SF Pro Display
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: 0.007em
  body-md:
    fontFamily: SF Pro Display
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.19
    letterSpacing: 0.011em
  body-sm:
    fontFamily: SF Pro Text
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: -0.01em
  label-md:
    fontFamily: SF Pro Text
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: -0.022em
  label-sm:
    fontFamily: SF Pro Text
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.29
    letterSpacing: -0.016em
  headline-display-mobile:
    fontFamily: SF Pro Display
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.13
    letterSpacing: 0.002em
rounded:
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 9.6px
  lg: 20px
  xl: 37px
  gutter: 12px
  margin: 12px
  container: 2560px
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 11px 21px
    height: 44px
  button-primary-hover:
    backgroundColor: "#0076DF"
  button-outline:
    textColor: "{colors.tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 11px 21px
    height: 44px
  button-outline-hover:
    backgroundColor: "#0076DF"
    textColor: "{colors.on-primary}"
  button-ghost:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-sm}"
    rounded: 0px
    padding: 0px 8px
  link:
    textColor: "#000000B8"
---

# Apple Design System

## Overview

The interface is light, built on **Snow (#F5F5F7)** with **Charcoal (#1D1D1F)** text, and **Deep Blue (#00224D)** as the main accent.

Type is set in **SF Pro Display** and **SF Pro Text**. Headlines run large with tight negative tracking; body text is 21px. The surface language is flat. Controls are pill-shaped.

Measured from [apple.com](https://www.apple.com/) on December 12, 2026 at 1440×900 and 390×844 from 381 rendered elements. Values are computed styles from the live page, not the original source files.

## Colors

The palette has 13 roles.

- **Snow (#F5F5F7):** Page background, seen 1 time. Token `background`, CSS `--sk-fill-tertiary`.
- **Charcoal (#1D1D1F):** Primary text and headings, seen 15 times. Token `on-surface`, CSS `--sk-body-text-color`.
- **Graphite (#313131):** Secondary text, seen 12 times. Token `on-surface-variant`.
- **Graphite (#444445):** Muted text and metadata, seen 22 times. Token `on-surface-muted`, CSS `--sk-glyph-gray-secondary-alt-alpha`.
- **White (#FFFFFF):** Raised areas one step from the page, seen 1 time. Token `surface-container-low`, CSS `--sk-fill`.
- **Near Black 48% (#0000007A):** Translucent fill for cards and controls, seen 7 times. Token `overlay`.
- **Silver 64% (#D2D2D7A3):** Stronger translucent fill, seen 1 time. Token `overlay-strong`.
- **Near Black 16% (#00000029):** Borders and dividers, seen 1 time. Token `outline`, CSS `--sk-fill-gray-tertiary-alpha`.
- **Deep Blue (#00224D):** Brand color on large areas. Token `primary`.
- **White (#FFFFFF):** Text and icons on primary. Token `on-primary`.
- **Near Black (#000000):** High-contrast fills, seen 19 times. Token `inverse-surface`, CSS `--sk-focus-color-alt`.
- **Vivid Blue (#0071E3):** Secondary buttons, seen 9 times. Token `secondary`, CSS `--sk-focus-color`.
- **Blue (#0066CC):** Accent in text, fills and borders, seen 21 times. Token `tertiary`, CSS `--sk-body-link-color`.

## Typography

**SF Pro Display** and **SF Pro Text** share the interface. Fallback stack: `SF Pro Display, SF Pro Icons, Helvetica Neue, Helvetica`.

- **headline-display:** SF Pro Display 56px at weight 600, line height 1.07, tracking -0.005em (32px on mobile). Page title (h1).
- **headline-lg:** SF Pro Display 40px at weight 600, line height 1.1. Section headings (h2).
- **headline-md:** SF Pro Text 34px at weight 600, line height 1.47, tracking -0.011em. Sub-section headings.
- **headline-sm:** SF Pro Display 28px at weight 400, line height 1.14, tracking 0.007em. Card and feature titles.
- **body-md:** SF Pro Display 21px at weight 400, line height 1.19, tracking 0.011em. Primary body and lead copy.
- **body-sm:** SF Pro Text 12px at weight 400, line height 1.33, tracking -0.01em. Captions, legal copy, and compact UI metadata.
- **label-md:** SF Pro Text 17px at weight 400, line height 1.47, tracking -0.022em. Primary pill controls and buttons.
- **label-sm:** SF Pro Text 14px at weight 600, line height 1.29, tracking -0.016em. Compact labels and sub-navigation.
- **headline-display-mobile:** SF Pro Display 32px at weight 600, line height 1.13, tracking 0.002em. Mobile page title (h1).

## Elevation & Surface Rules

- **Flat Surface Language:** Do not use drop shadows (`box-shadow` / `shadow-*`) on cards, buttons, navigation dropdowns, or modals.
- **Tonal Separation:** Create hierarchy exclusively through tonal steps between **Snow (#F5F5F7)**, **White (#FFFFFF)**, and **Near Black (#000000)** paired with **Near Black 16% (#00000029)** hairline borders.
- **Accent Discipline:** Do not use **Deep Blue (#00224D)** for large backgrounds or body text. Reserve `#00224D` for brand lockups, eyebrows, key highlights, and icon accents; use `#000000` for high-contrast dark inverse bands.

## Components & Controls

- **Primary Button (`button-primary`):** Vivid Blue (`#0071E3`) fill, White (`#FFFFFF`) text, `17px` SF Pro Text (`tracking -0.022em`), `height: 44px`, `padding: 11px 21px`, `border-radius: 9999px` (pill). Hover fill `#0076DF`.
- **Outline Button (`button-outline`):** Transparent fill with `#0066CC` border & text, `17px` SF Pro Text, `height: 44px`, `padding: 11px 21px`, `border-radius: 9999px` (pill). Hover fill `#0076DF` with `#FFFFFF` text.
- **Ghost Button (`button-ghost`):** `#313131` text, `12px` SF Pro Text, `padding: 0 8px`, `border-radius: 0px`.
- **Links:** `#000000B8` for standard navigation and footer links; `#0066CC` for inline content links and accents.

## Spacing & Motion

- **Spacing Tokens:** `xs: 4px`, `sm: 8px`, `md: 9.6px`, `lg: 20px`, `xl: 37px`, `gutter: 12px`, `margin: 12px`, `container: 2560px`.
- **Motion:** Keep interface transitions fast and crisp (`<= 0.32s`, using `cubic-bezier(0.4, 0, 0.6, 1)` or `ease-in-out`). Ambient loops run smoothly without distracting from content.
