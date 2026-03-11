# Colors

**Last updated**: 2026-03-09
**Version**: 3.0

> **Status**: Updated for Nova News. All "Die Papier" tokens have been replaced with the new palette.

## Brand Palette

| Token | Slug | Value | Description |
|:---|:---|:---|:---|
| `Brand Red` | `primary` | `#D3000D` | Primary brand color, logo text. |
| `Brand Red (Alt)` | `primary-alt` | `#D70025` | Buttons, hover states, accents. |
| `Brand Navy` | `secondary` | `#09082F` | Deep navy for backgrounds and footer. |
| `Navy Light` | `secondary-accent` | `#11104D` | Lighter navy for accents and hovers. |
| `White` | `base` | `#FFFFFF` | Primary background color. |
| `Tint` | `tertiary` | `#F0F0F0` | Secondary background / muted surfaces. |
| `Border Base` | `border-light` | `#959595` | Default border color. |
| `Foreground` | `main` | `#2c2c2c` | Primary body text. |
| `Muted Foreground` | `main-accent` | `#636375` | Secondary text, captions. |
| `Text Link Red` | `accent` | `#D3000D` | Body-size inline text links. |

## UI Presets (theme.json mapping)

| Name | Slug | Color | Usage |
|:---|:---|:---|:---|
| **Background** | `base` | `#FFFFFF` | Main page background |
| **Muted BG** | `tertiary` | `#F0F0F0` | Muted sections, card backgrounds |
| **Foreground** | `main` | `#2c2c2c` | Primary text |
| **Muted Text** | `main-accent` | `#636375` | Secondary text / captions |
| **Primary** | `primary` | `#D3000D` | Logo, display text |
| **Primary Alt** | `primary-alt` | `#D70025` | Primary buttons, hover state |
| **Secondary** | `secondary` | `#09082F` | Navy sections / Footer |
| **Secondary Alt** | `secondary-accent` | `#11104D` | Navy hover state |
| **Border** | `border-light` | `#959595` | Default borders |
| **Link** | `accent` | `#D3000D` | Inline links |

---

## WordPress Utility Classes

WordPress generates utility classes from `theme.json` color slugs:

- **Text**: `.has-{slug}-color` (e.g., `.has-primary-color`, `.has-main-accent-color`)
- **Background**: `.has-{slug}-background-color` (e.g., `.has-secondary-background-color`)

---

## Dark Mode Implementation

Dark mode values are defined in `theme.json` style variations or via CSS custom properties in `theme.css`.

| Token | Light Value | Dark Value |
|:---|:---|:---|
| `base` | `#FFFFFF` | `#0F1923` |
| `main` | `#2c2c2c` | `#E8E8ED` |
| `main-accent` | `#636375` | `#95A3B1` |
| `accent` | `#D3000D` | `#D70025` |
| `tertiary` | `#F0F0F0` | `#162233` |
| `border-light` | `#959595` | `#333333` |
