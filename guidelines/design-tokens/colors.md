# Colors

**Last updated**: 2026-03-11
**Version**: 3.1

> **Status**: ✅ **NovaNews brand colors fully implemented**. All CSS files updated with new color values. Variable names (`--custom-primary`, `--brand-navy`) retained for backwards compatibility.

## Brand Palette

| Token | CSS Variable | Slug | Value | Description |
|:---|:---|:---|:---|:---|
| `Brand Red` | `--custom-primary` | `primary` | `#D3000D` | Primary brand color, logo text. |
| `Brand Red (Alt)` | `--custom-primary-2` | `primary-alt` | `#D70025` | Buttons, hover states, accents. |
| `Brand Navy` | `--brand-navy` | `secondary` | `#09082F` | Deep navy for backgrounds and footer. |
| `Navy Light` | `--brand-navy-light` | `secondary-accent` | `#11104D` | Lighter navy for accents and hovers. |
| `Navy Dark` | `--brand-navy-dark` | — | `#06051F` | Pressed/active states. |
| `White` | `--base` | `base` | `#FFFFFF` | Primary background color. |
| `Tint` | `--base-2` | `tertiary` | `#F0F0F0` | Secondary background / muted surfaces. |
| `Border Base` | `--base-3` | `border-light` | `#959595` | Default border color. |
| `Foreground` | `--contrast` | `main` | `#2c2c2c` | Primary body text. |
| `Muted Foreground` | `--muted-foreground` | `main-accent` | `#636375` | Secondary text, captions. |
| `Text Link Red` | `--text-link-red` | `accent` | `#D3000D` | Body-size inline text links (accessible). |

> **Note**: CSS variable names are inherited from the Die Papier codebase for backwards compatibility. All values have been updated to NovaNews brand colors.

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