# {Token Category} — Design Tokens

**Version**: 1.0.0  
**Created**: YYYY-MM-DD  
**Last Updated**: YYYY-MM-DD  
**Purpose**: Define all {token category} tokens for the NovaNews design system

---

## Overview

{Brief introduction explaining what these tokens represent, their role in the design system, and when they should be used. Include the scope (e.g., "covers all spacing values from 4px to 80px").}

---

## Token Philosophy

### Design Principles
{Why these token values were chosen. What design principles guide the scale/values?}

### Naming Convention
{Explain the naming pattern used for these tokens}
- **Pattern**: `--{category}-{variant}-{modifier}`
- **Example**: `--color-primary-500`, `--spacing-large`

---

## Token Definitions

### Light Mode Tokens

```css
:root {
  /* {Category} — {Subcategory} */
  --{token-name-1}: {value};  /* {Description} */
  --{token-name-2}: {value};  /* {Description} */
  --{token-name-3}: {value};  /* {Description} */
}
```

### Dark Mode Tokens

```css
.dark {
  /* {Category} — {Subcategory} (Dark Mode Overrides) */
  --{token-name-1}: {value};  /* {Description} */
  --{token-name-2}: {value};  /* {Description} */
}
```

---

## Token Scale

{If applicable, show the full scale visually}

| Token | Value | Use Case | Example |
|:------|:------|:---------|:--------|
| `--{name}-xs` | {value} | {When to use} | {Visual example or component} |
| `--{name}-sm` | {value} | {When to use} | {Visual example or component} |
| `--{name}-md` | {value} | {When to use} | {Visual example or component} |
| `--{name}-lg` | {value} | {When to use} | {Visual example or component} |
| `--{name}-xl` | {value} | {When to use} | {Visual example or component} |

---

## Usage Guidelines

### When to Use

{Clear rules about when these tokens should be used}

✅ **Do use for**:
- {Scenario 1}
- {Scenario 2}
- {Scenario 3}

❌ **Don't use for**:
- {Scenario 1 — use {alternative} instead}
- {Scenario 2 — use {alternative} instead}

### Token Selection Guide

{How to choose between different token values}

1. **{Size/Variant} ({token-name})**: Use for {specific use case}
2. **{Size/Variant} ({token-name})**: Use for {specific use case}
3. **{Size/Variant} ({token-name})**: Use for {specific use case}

---

## React/Tailwind Mapping

### Tailwind Utilities

{If applicable, show how these tokens map to Tailwind classes}

| Token | Tailwind Class | Example |
|:------|:---------------|:--------|
| `--{token-name}` | `.{tailwind-class}` | `<div className="{tailwind-class}">` |
| `--{token-name}` | `.{tailwind-class}` | `<div className="{tailwind-class}">` |

### React Usage

```tsx
// Using CSS variable directly
<div style={{ {cssProperty}: 'var(--{token-name})' }}>
  {Content}
</div>

// Using Tailwind class
<div className="{tailwind-class}">
  {Content}
</div>
```

---

## WordPress Preset Alignment

{How these tokens map to WordPress theme.json presets}

### Theme.json Configuration

```json
{
  "settings": {
    "{category}": {
      "{subcategory}": [
        {
          "slug": "{slug}",
          "name": "{Display Name}",
          "{property}": "{value}"
        }
      ]
    }
  }
}
```

### Generated CSS Classes

WordPress automatically generates these utility classes:

```css
.has-{slug}-{property} { {property}: var(--wp--preset--{category}--{slug}) !important; }
```

**Usage in WordPress blocks**:
```html
<p class="has-{slug}-{property}">Text</p>
```

---

## Examples

### Example 1: {Use Case}

**Context**: {When you'd use this pattern}

**React Implementation**:
```tsx
{Code example}
```

**WordPress Implementation**:
```html
{Block markup example}
```

**Result**: {What this achieves}

---

### Example 2: {Use Case}

**Context**: {When you'd use this pattern}

**React Implementation**:
```tsx
{Code example}
```

**WordPress Implementation**:
```html
{Block markup example}
```

**Result**: {What this achieves}

---

## Dark Mode Considerations

### Automatic Handling
{Which tokens automatically adapt in dark mode}

### Manual Overrides
{When and how to manually override for dark mode}

```css
.dark {
  /* Override specific token for dark mode */
  --{token-name}: {dark-mode-value};
}
```

---

## Accessibility

### WCAG Compliance
{How these tokens ensure accessibility — e.g., color contrast ratios, touch target sizes}

### Screen Reader Considerations
{If applicable, how these tokens affect screen reader experience}

### Reduced Motion
{If applicable, how these tokens respect prefers-reduced-motion}

---

## Component Usage

{List components that use these tokens}

| Component | Tokens Used | Purpose |
|:----------|:------------|:--------|
| `{ComponentName}` | `--{token-1}`, `--{token-2}` | {How they're used} |
| `{ComponentName}` | `--{token-1}`, `--{token-2}` | {How they're used} |

---

## Related Tokens

### Complementary Token Sets
{Other token categories that work with these}

- **`{category}`** → Use for {purpose}
- **`{category}`** → Use for {purpose}

### Token Combinations
{Common patterns of using multiple token types together}

---

## Migration Notes

{If applicable, notes about migrating from old tokens or other systems}

### From Legacy System
| Old Token | New Token | Notes |
|:----------|:----------|:------|
| `--old-{name}` | `--{token-name}` | {Migration notes} |

---

## Troubleshooting

### Common Issues

**Issue 1: {Problem}**  
**Solution**: {How to fix}

**Issue 2: {Problem}**  
**Solution**: {How to fix}

---

## Related Files

### Design Token Guidelines
- `/guidelines/design-tokens/DESIGN-SYSTEM-GUIDE.md` — Master design system reference
- `/guidelines/design-tokens/{related-token}.md` — {Description}

### CSS Files
- `/src/styles/theme-tokens.css` — Token definitions
- `/src/styles/theme-dark.css` — Dark mode overrides

### React Components
- `/src/app/components/{component}.tsx` — {Description}

### WordPress Theme
- `/wordpress-export/themes/die-papier-theme/theme.json` — WordPress presets
- `/wordpress-export/themes/die-papier-theme/styles/presets/{category}.json` — Preset definitions

---

## Checklist

Use this checklist when using these tokens:

- [ ] Token exists in both light and dark mode (if applicable)
- [ ] Token used instead of hardcoded value
- [ ] Tailwind mapping correct (if applicable)
- [ ] WordPress preset aligned (if applicable)
- [ ] Accessibility requirements met
- [ ] Component updated to use token

---

## Version History

- **v1.0.0** (YYYY-MM-DD) — Initial token definitions
