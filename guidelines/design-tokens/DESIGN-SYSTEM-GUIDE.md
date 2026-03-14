# Nova News — Canonical Design System Guide

> **Version**: 3.1 — 2026-03-11 (NovaNews brand colors fully implemented)
> **Scope**: Every design token used across the React prototype and WordPress block theme.
> **Rule**: This file is the single source of truth. If a value here conflicts with `theme.css` or `theme.json`, fix the implementation — not this document.

---

## Table of Contents

1. [Typography](#1-typography)
2. [Brand Colours](#2-brand-colours)
3. [UI / Semantic Colours](#3-ui--semantic-colours)
4. [Dark Mode Colours](#4-dark-mode-colours)
5. [Spacing](#5-spacing)
6. [Container & Layout](#6-container--layout)
7. [Shadows](#7-shadows)
8. [Borders & Radii](#8-borders--radii)
9. [Z-Index](#9-z-index)
10. [Transitions & Easing](#10-transitions--easing)

---

## 1. Typography

### 1.1 Font Families (2 tokens)

| Token | CSS Variable | Value | Usage |
|:---|:---|:---|:---|
| `heading` | `--font-heading` | `'Raleway', sans-serif` | H1–H4, brand display headings, category tags |
| `body` | `--font-inter` | `'Inter', sans-serif` | P1–P5, body text, paragraphs, lists, metadata, UI elements |

> **Note**: Nova News uses Raleway for all major display text and Inter for readable body text. 

### 1.2 Font Weights

| Token | Numeric | Font | Usage |
|:---|:---|:---|:---|
| `regular` | `400` | Raleway / Inter | Default weight for body text |
| `medium` | `500` | Inter | Navigation links, strong text |
| `semibold` | `600` | Raleway / Inter | Headings, buttons, labels |
| `bold` | `700` | Raleway / Inter | Emphasized text |

### 1.3 Heading Rules

| Rule | Value |
|:---|:---|
| H1–H4 font | `Raleway` — always via `var(--font-heading)` |
| H5–H6 font | `Inter` |
| Heading case | **Sentence case** or **Title Case** as appropriate for English/Afrikaans context |
| Brand name | `<em>Nova News</em>` — always italicised in running body text |

---

## 2. Brand Colours

### 2.1 Primary Colors

| Token Name | CSS Variable | Hex | Dark Mode Hex | Usage |
|:---|:---|:---|:---|:---|
| `Brand Red` | `--custom-primary` | `#D3000D` | `#D3000D` | Logo, primary accents, display elements |
| `Brand Red (Hover)` | `--custom-primary-2` | `#D70025` | `#D70025` | Buttons, hover states, interactive elements |
| `Brand Navy` | `--brand-navy` | `#09082F` | `#09082F` | Headers, dark backgrounds, footer |
| `Navy Light` | `--brand-navy-light` | `#11104D` | `#8EADC8` | Secondary accents (inverted in dark mode) |
| `Navy Dark` | `--brand-navy-dark` | `#06051F` | `#06051F` | Pressed/active states |

### 2.2 WordPress Preset Slugs

These map to the CSS variables above via `--wp--preset--color--{slug}`:

| Slug | CSS Variable | Description |
|:---|:---|:---|
| `primary` | `--custom-primary` | `#D3000D` |
| `primary-alt` | `--custom-primary-2` | `#D70025` |
| `secondary` | `--brand-navy` | `#09082F` |
| `secondary-accent` | `--brand-navy-light` | `#11104D` |

> **Implementation Note**: Variable names (`--custom-primary`, `--brand-navy`) are retained from the Die Papier codebase for backwards compatibility. Values have been updated to NovaNews brand colors.

---

## 3. UI / Semantic Colours

| Token | CSS Variable | Light | Dark | Usage |
|:---|:---|:---|:---|:---|
| `background` | `--background` | `#FFFFFF` | `#0F1923` | Page bg |
| `foreground` | `--foreground` | `#2c2c2c` | `#E8E8ED` | Default text |
| `card` | `--card` | `#FFFFFF` | `#162233` | Card bg |
| `card-foreground` | `--card-foreground` | `#2c2c2c` | `#E8E8ED` | Card text |
| `popover` | `--popover` | `#FFFFFF` | `#162233` | Popover bg |
| `popover-foreground` | `--popover-foreground` | `#2c2c2c` | `#E8E8ED` | Popover text |
| `primary` | `--primary` | `#D70025` | `#D70025` | Primary actions |
| `primary-foreground` | `--primary-foreground` | `#FFFFFF` | `#FFFFFF` | Text on primary |
| `secondary` | `--secondary` | `#09082F` | `#1E3044` | Secondary bg |
| `secondary-foreground` | `--secondary-foreground` | `#FFFFFF` | `#B0C8DC` | Text on secondary |
| `muted` | `--muted` | `#F0F0F0` | `#1E3044` | Muted bg |
| `muted-foreground` | `--muted-foreground` | `#636375` | `#95A3B1` | Muted text |
| `border` | `--border` | `#959595` | `#333333` | Default border |
| `input` | `--input` | `#DDDDDD` | `#253D54` | Input borders |
| `ring` | `--ring` | `#D70025` | `#D70025` | Focus rings |

---

## 4. Dark Mode Colours

### 4.1 Hardcoded Overrides (Tailwind classes)

#### Backgrounds

| Light Class | Dark Override |
|:---|:---|
| `bg-white` | `dark:bg-[#0F1923]` |
| `bg-gray-50` | `dark:bg-[#0D1520]` |
| `bg-gray-100` | `dark:bg-[#162233]` |
| `bg-[#F0F0F0]` | `dark:bg-[#1E3044]` |
| `bg-[#09082F]` | `dark:bg-[#0A1018]` |
| `bg-[#D70025]` | `dark:bg-[#D70025]` |

#### Text

| Light Class | Dark Override |
|:---|:---|
| `text-[#09082F]` | `dark:text-[#E8E8ED]` |
| `text-[#2c2c2c]` | `dark:text-[#E8E8ED]` |
| `text-[#D70025]` | `dark:text-[#D70025]` |
| `text-[#282828]` | `dark:text-[#D3D3D3]` |

---

## 5. Spacing

### 5.1 CSS Custom Properties (8 tokens)

| Token | CSS Variable | Value | Usage |
|:---|:---|:---|:---|
| `space-10` | `--space-10` | `0.25rem` (4px) | Tight gaps |
| `space-20` | `--space-20` | `0.5rem` (8px) | Small padding |
| `space-30` | `--space-30` | `0.75rem` (12px) | — |
| `space-40` | `--space-40` | `1rem` (16px) | Standard padding |
| `space-50` | `--space-50` | `1.25rem` (20px) | — |
| `space-60` | `--space-60` | `1.5rem` (24px) | Medium separation |
| `space-80` | `--space-80` | `2rem` (32px) | Section separation, post-breadcrumbs `pt-8` |
| `space-100` | `--space-100` | `2.5rem` (40px) | Large section separation |

---

## 6. Container & Layout

### 6.1 Container Tokens (4 tokens)

| Token | Value | Usage |
|:---|:---|:---|
| `container-standard` | `w-full mx-auto max-w-[1440px] px-[clamp(1rem,4vw,2rem)]` | All page content |
| `container-wide` | `w-full mx-auto max-w-[1440px] px-4` | Hero sections, e-edition viewer |
| `container-narrow` | `max-w-3xl mx-auto` | Long-form reading (articles, policies) |
| `container-full` | `w-full` | Full-bleed backgrounds (inner uses standard) |

---

## 7. Shadows

Standard light-mode shadows are invisible on dark backgrounds. The `.dark` selector defines stronger shadow tokens.

| Token | CSS Variable | CSS Value |
|:---|:---|:---|
| `dark-100` | `--shadow-dark-100` | `0 1px 2px rgba(0,0,0,0.5)` |
| `dark-200` | `--shadow-dark-200` | `0 1px 4px rgba(0,0,0,0.3)` |
| `dark-300` | `--shadow-dark-300` | `0 4px 12px rgba(0,0,0,0.4)` |
| `dark-400` | `--shadow-dark-400` | `0 10px 15px rgba(0,0,0,0.5)` |

---

## 8. Borders & Radii

### 8.1 Border Radius (5 tokens)

| Token | CSS Variable | Value | Usage |
|:---|:---|:---|:---|
| `radius-sm` | `--radius-sm` | `calc(0.5rem - 4px)` = `4px` | Small elements |
| `radius-md` | `--radius-md` | `calc(0.5rem - 2px)` = `6px` | Inputs |
| `radius-lg` | `--radius` | `0.5rem` = `8px` | Cards, buttons (default) |
| `radius-xl` | `--radius-xl` | `calc(0.5rem + 4px)` = `12px` | Large cards, heroes |
| `radius-full` | — | `9999px` | Badges, avatars, pills |

---

## Usage Rules

1. **Always use CSS variables** (`var(--custom-primary)`) or Tailwind semantic classes rather than hardcoded hex values.
2. **Every light colour** must have a corresponding `dark:` override.
3. **Container pattern** is non-negotiable: `w-full mx-auto max-w-[1440px] px-[clamp(1rem,4vw,2rem)]`.
4. **Brand name** "Nova News" always italicised in body text with `<em>`.
5. **Never use `#E82C27` or `#172134`** — these are legacy "Die Papier" tokens.
6. **No Roboto Serif** — V3 uses `Raleway` for all major headings.