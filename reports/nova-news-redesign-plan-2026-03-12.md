# Nova News Complete Redesign Plan

**Date**: 2026-03-12  
**Priority**: P0 — Brand Design Alignment  
**Status**: 🔄 **IN PROGRESS**  

---

## Executive Summary

Complete redesign of the NovaNews website to fully align with Nova News design tokens as defined in `/guidelines/design-tokens/DESIGN-SYSTEM-GUIDE.md`.

**Key Changes**:
1. **Typography**: Replace Roboto Serif → Raleway for all headings (H1-H4)
2. **Colors**: Verify all Nova News brand colors are correctly implemented
3. **Spacing**: Ensure consistent spacing tokens across all components
4. **Components**: Update all React components to use Nova News design system

---

## Phase 1: Typography System Update

### 1.1 Font Family Migration

**Current Issue**: 
- `--font-heading` is set to `"Roboto Serif", serif` in theme.css (line 59)
- Should be `"Raleway", sans-serif` per design guide

**Files to Update**:
- `/src/styles/theme.css` (line 59)
- `/src/styles/theme-tokens.css` 
- `/src/styles/fonts.css` (verify Raleway is imported)

**Impact**: 
- All H1-H4 headings across the site
- Category tags, brand display headings
- ~200+ heading instances across all pages

### 1.2 Font Import Verification

**Check**:
- Raleway font family properly imported in fonts.css
- Remove Roboto Serif import if no longer needed (but check first - might be used in other contexts)
- Verify Inter is properly imported for body text

---

## Phase 2: Color System Verification

### 2.1 Brand Colors

**NovaNews Brand Palette**:
- Primary Red: `#D3000D` (`--custom-primary`)
- Primary Alt: `#D70025` (`--custom-primary-2`)
- Brand Navy: `#09082F` (`--brand-navy`)
- Navy Light: `#11104D` (`--brand-navy-light`)
- Navy Dark: `#06051F` (`--brand-navy-dark`)

**Action**:
- ✅ Verify these are correctly set in theme-tokens.css
- ✅ Check for any legacy Die Papier colors (#E82C27, #172134)
- ✅ Update dark mode overrides

### 2.2 Component Color Audit

**Scan all components** for:
- Hardcoded hex values (should use CSS variables)
- Legacy Die Papier colors
- Missing dark mode overrides

---

## Phase 3: Component Redesign

### 3.1 Homepage Components

**Files**:
- Hero sections
- Article cards
- Category sections
- Navigation
- Footer

**Updates Needed**:
- Typography: Raleway for all headings
- Colors: Nova News brand palette
- Spacing: Consistent token usage
- Dark mode: Full support

### 3.2 Page Components

**Categories**:
- Article pages
- Category archives
- Author pages
- E-Editions
- Subscribe pages
- Policy pages
- Contact pages

**Updates Needed**:
- Hero sections → Nova News design
- Headings → Raleway font
- Buttons → Nova News colors
- Cards → Nova News styling

### 3.3 UI Components

**Files**:
- Buttons
- Cards
- Forms
- Modals
- Navigation
- Headers/Footers

**Updates Needed**:
- Color scheme alignment
- Typography consistency
- Spacing standardization

---

## Phase 4: CSS System Update

### 4.1 Theme CSS Files

**Priority Order**:
1. `/src/styles/theme-tokens.css` — Fix font-heading token
2. `/src/styles/fonts.css` — Verify Raleway import
3. `/src/styles/theme-dark.css` — Dark mode colors
4. `/src/styles/theme-base.css` — Base styles
5. `/src/styles/article-content.css` — Article typography

### 4.2 Component-Specific CSS

**Audit**:
- Remove any inline styles using old colors
- Replace with CSS variables
- Add missing dark mode support

---

## Phase 5: Verification & Testing

### 5.1 Visual Regression Testing

**Check**:
- All pages render correctly
- No broken layouts
- Dark mode works properly
- Fonts load correctly

### 5.2 Typography Verification

**Scan**:
- All H1-H4 use Raleway
- All body text uses Inter
- Font weights are correct
- Line heights are appropriate

### 5.3 Color Verification

**Scan**:
- All Nova News colors in use
- No legacy Die Papier colors
- Dark mode colors correct
- Proper contrast ratios (WCAG AA)

---

## Implementation Order

### ✅ Phase 1: Core Typography (PRIORITY 1)
1. Update theme-tokens.css → Raleway font-heading
2. Update theme.css → Raleway font-heading (reference)
3. Verify fonts.css → Raleway imported
4. Test: Check 5 major pages for font rendering

### 🔄 Phase 2: Color System Audit (PRIORITY 2)
1. Scan all .ts/.tsx files for hardcoded colors
2. Replace with CSS variables
3. Add missing dark mode overrides
4. Test: Check color consistency

### 🔄 Phase 3: Component Updates (PRIORITY 3)
1. Homepage components (13 files)
2. Page components (30+ files)
3. UI components (20+ files)
4. Test: Visual regression check

### 🔄 Phase 4: Final Polish (PRIORITY 4)
1. Spacing consistency check
2. Shadow usage verification
3. Border radius alignment
4. Final visual QA

---

## Success Criteria

✅ **Typography**: 
- All H1-H4 use Raleway (0 Roboto Serif instances)
- All body text uses Inter
- Font weights consistent

✅ **Colors**: 
- 100% Nova News brand colors
- 0 legacy Die Papier colors
- Full dark mode support

✅ **Spacing**: 
- Consistent token usage
- No hardcoded spacing values
- Responsive scaling works

✅ **Components**: 
- All pages redesigned
- Visual consistency achieved
- No broken layouts

✅ **Dark Mode**: 
- All pages support dark mode
- Proper color overrides
- Good contrast ratios

---

## Estimated Effort

| Phase | Tasks | Files | Hours |
|:------|:-----:|:-----:|:-----:|
| Phase 1 — Typography | 5 | 3 | 0.5 |
| Phase 2 — Colors | 10 | 15 | 2 |
| Phase 3 — Components | 50 | 60+ | 8 |
| Phase 4 — Polish | 10 | 20 | 2 |
| **TOTAL** | **75** | **~100** | **12.5** |

---

**Next Steps**: Begin Phase 1 — Core Typography Update
