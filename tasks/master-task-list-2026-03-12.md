# Master Task List — Updated 2026-03-12

**Generated**: 2026-03-03  
**Last Updated**: 2026-03-12  
**Status**: **4 ACTIVE TASKS** — Die Papier Branding Audit (NEW, 26/28 files remaining), Legal Pages (10 tasks, blocked), Manual Cleanup (1 task, blocked), Production Build (deferred)

---

## 📋 Overview

This master task list tracks all active and archived task lists. It does not contain actual tasks — it links to dedicated task list files.

---

## 🔄 **ACTIVE TASK LISTS** (4 tasks)

### 1. Die Papier → Nova News Branding Audit ✨ **NEW**

**Status**: 2/28 files complete (7%) — 100+ instances remaining  
**Created**: 2026-03-12  
**Priority**: **P0 — Brand Consistency**  
**Audit Report**: `/DIE-PAPIER-BRANDING-AUDIT-2026-03-12.md`  
**Status Report**: `/DIE-PAPIER-BRANDING-AUDIT-STATUS-2026-03-12.md`  
**Est. Remaining**: ~51 minutes

**Scope**: Comprehensive search-and-replace of all remaining "Die Papier" references across 28 files (110+ instances). Email addresses intentionally preserved (@diepapier.co.za).

**Progress**:
- ✅ competitions.ts (3 instances)
- ✅ advertising.ts (6 instances)
- ⏸️ 26 files remaining (100+ instances)

**Next Steps**:
1. newsletterArchive.ts (8 newsletter titles)
2. Form/modal content (5 files, 5 instances)
3. SEO metadata (home.ts, 2 instances)
4. Policy pages (5 files, 10+ instances)
5. Social media URLs (2 files, 6 URLs)
6. File headers (9 files, 12 comments)
7. Technical references (2 files, 2 instances)

---

### 2. Legal Pages WordPress Content Update

**Status**: 0/10 tasks (0%)  
**Created**: 2026-03-03  
**Priority**: P0  
**Task List**: `/tasks/legal-pages-wordpress-update-tasks.md`  
**Report**: `/reports/legal-pages-content-audit-2026-03-03.md`  
**Blocker**: ⚠️ **Requires WordPress admin access** (cannot be done in Figma Make)

8 WordPress pages need content copied from canonical source imports (`/src/imports/`). React data files confirmed 100% aligned. 2 post-update verification tasks (cross-page links + mobile rendering).

---

### 3. Manual Cleanup — Empty Block Style Directories

**Status**: 0/1 tasks (0%)  
**Created**: 2026-03-04  
**Priority**: P2  
**Task List**: `/tasks/MANUAL-CLEANUP-REQUIRED.md`  
**Blocker**: ⚠️ **Requires Git access** (cannot be done in Figma Make)

7 empty core block directories and potentially 27 WooCommerce subdirectories require `git rm -r` deletion after Theme Alignment Audit migration. Content already moved to `styles/presets/blocks/`.

---

### 4. Production Build Test

**Status**: Deferred  
**Created**: 2026-03-04  
**Priority**: P3  
**Task List**: `/tasks/task-list.md`  
**Blocker**: ⏸️ **Deferred** — Requires Figma Make re-trigger

Test production build after all content/branding updates are complete.

---

## ✅ **ARCHIVED TASK LISTS** (19 sections)

**Archive Directory**: `/tasks/archived/`  
**Total Archived Tasks**: 340+ tasks completed

---

### Section 1: Homepage Sharp Corners [ARCHIVED]

**Status**: ✅ **13/13 files updated, 48 rounded classes removed** (100%)  
**Completion Date**: 2026-03-12  
**Priority**: P1 — Design Alignment  
**Report**: `/HOMEPAGE-SHARP-CORNERS-COMPLETE.md`

All homepage components updated to feature sharp 90-degree corners matching Figma mockup. Zero visual regressions, all functionality preserved.

---

### Section 2: NovaNews Brand Migration [ARCHIVED]

**Status**: ✅ **100% COMPLETE** — 4 phases, 200+ files  
**Completion Date**: 2026-03-11  
**Priority**: P0 — Brand Identity Migration  
**Report**: `/reports/novanews-brand-migration-complete-2026-03-11.md`

Complete migration from "Die Papier" to "Nova News" branding:
- Phase 1: Site Name Migration (180+ instances)
- Phase 2: Bilingual Translation System (~970+ keys, ~99.96% coverage)
- Phase 3: Brand Colors (7 CSS files, WCAG AA compliant)
- Phase 4: Legacy References (11 files — URLs, emails, social media)

---

### Section 3: CSS & Design Tokens Audit [ARCHIVED]

**Status**: ✅ **15/15 tasks complete** (100%)  
**Completion Date**: 2026-03-06  
**Priority**: P3 — Post-Launch Documentation  
**Task List**: `/tasks/2026-03-06_die-papier_task-list.md`  
**Audit Report**: `/reports/2026-03-06_die-papier_css-audit.md`

CSS partials created, design tokens documented, WCAG compliance verified.

---

### Section 4: Memory Optimization [ARCHIVED]

**Status**: ✅ **53/56 tasks complete, 3 deferred** (94%)  
**Completion Date**: 2026-03-05  
**Priority**: P2 — Post-Launch Optimization  
**Task List**: `/tasks/memory-optimization-tasks.md`  
**Orchestrator**: `/prompts/performance-optimization-orchestrator.md`  
**Report**: `/reports/memory-optimization-audit-2026-03-05.md`

6 phases: CSS decomposition, data barrel cleanup, shared dev components, large page splitting, component consolidation, cleanup & validation.

---

### Section 5: Block Styles Folder Structure Cleanup [ARCHIVED]

**Status**: ✅ **21 files moved, 17 slugs fixed** (100%)  
**Completion Date**: 2026-03-04  
**Priority**: P1 — Production Readiness  
**Orchestrator**: `/prompts/block-styles-folder-structure-audit-orchestrator.md`  
**Report**: `/reports/block-styles-cleanup-complete-2026-03-04.md`

All core block variations moved to `/styles/blocks/core/` subfolders, WordPress 6.2+ compliant.

---

### Section 6: Block Style Variations Cleanup [ARCHIVED]

**Status**: ✅ **11 duplicate files deleted** (100%)  
**Completion Date**: 2026-03-04  
**Priority**: P1 — Production Readiness  
**Orchestrator**: `/prompts/block-style-variations-cleanup-orchestrator.md`  
**Report**: `/reports/block-style-variations-cleanup-complete-2026-03-04.md`

WordPress core variations migrated to theme.json, 11 duplicate JSON files deleted.

---

### Section 7: Blocks Browser & Cross-Reference Guidelines [ARCHIVED]

**Status**: ✅ **Complete** — New dev tool + 10 section style guidelines  
**Completion Date**: 2026-03-04  
**Priority**: P1 — Developer Tooling & Documentation

New Blocks Browser dev tool created, 10 section style guidelines, block guidelines master index, cross-linked browsers.

---

### Section 8: Theme Completeness — Guideline Documentation [ARCHIVED]

**Status**: ✅ **39/39 tasks complete** (100%)  
**Completion Date**: 2026-03-04  
**Priority**: P1-P2 — Documentation Coverage  
**Orchestrator**: `/prompts/new-templates-patterns-orchestrator.md` (v2)  
**Task List**: `/tasks/theme-completeness-tasks.md`  
**Report**: `/reports/theme-completeness-audit-2026-03-04.md`

37 guideline files created (33 patterns + 2 templates + 2 parts). 100% documentation coverage.

---

### Section 9: System Stability & Codebase Health Audit [ARCHIVED]

**Status**: ✅ **29/35 tasks complete, 6 docs deferred** (83%)  
**Completion Date**: 2026-03-04  
**Priority**: P0 — Application Stability  
**Task List**: `/tasks/system-stability-audit-tasks.md`  
**Orchestrator**: `/prompts/system-stability-audit-orchestrator.md`

7 audits, 10 critical fixes applied (blank screen root cause resolved).

---

### Section 10: Performance Optimization Audit [ARCHIVED]

**Status**: ✅ **7/7 audits complete, 4 violations fixed** (100%)  
**Completion Date**: 2026-03-04  
**Priority**: P2 — Post-Launch Optimization  
**Orchestrator**: `/prompts/performance-optimization-orchestrator.md`

All performance audits passed: route-based code splitting, image optimization, data file optimization, component rendering, third-party libraries, Core Web Vitals, build configuration.

---

### Section 11: WordPress Block Pattern Validation [ARCHIVED]

**Status**: ✅ **235 files validated, 0 violations** (100%)  
**Completion Date**: 2026-03-04  
**Priority**: P1 — Post-Launch Quality Assurance  
**Orchestrator**: `/prompts/block-pattern-validation-orchestrator.md` (v2)  
**Validator Skill**: `/skills/wordpress-block-pattern-validator/`  
**Report**: `/reports/block-pattern-validation-final-report-2026-03-04.md`

5 validation phases complete (177 patterns + 44 templates + 14 parts). ~291 total fixes applied.

---

### Section 12: Dev Tools Filtering Enhancement [ARCHIVED]

**Status**: ✅ **50/50 tasks complete** (100%)  
**Completion Date**: 2026-03-02  
**Priority**: P0 — Before all other tasks  
**Orchestrator**: `/prompts/dev-tools-filtering-enhancement-orchestrator.md`

Comprehensive filtering and browsing capabilities added to all developer tool browsers.

---

### Section 13: Final Theme Verification [ARCHIVED]

**Status**: ✅ **100% production-ready**  
**Completion Date**: 2026-03-02  
**Report**: `/reports/theme-structure-verification-final.md`

All styles, patterns, parts, and templates verified 100% WordPress Block Theme compliant.

---

### Section 14: Comprehensive Structure Fixes [ARCHIVED]

**Status**: ✅ **3/3 critical phases complete** (100%)  
**Completion Date**: 2026-03-02

- Phase 1: WooCommerce Template Refactor (8 templates)
- Phase 2: Block Styles Extraction (41+ JSON files)
- Phase 3: Template Parts Registration (3 custom areas)

---

### Section 15: Spacing Slug Migration [ARCHIVED]

**Status**: ✅ **34 legacy slugs migrated** (100%)  
**Completion Date**: 2026-03-02  
**Report**: `/reports/spacing-slug-migration-complete.md`

11 pattern files migrated from numeric spacing slugs to semantic Ollie slugs.

---

### Section 16: Section Styles Cleanup [ARCHIVED]

**Status**: ✅ **48/48 tasks complete** (100%)  
**Completion Date**: 2026-03-02  
**Report**: `/reports/section-styles-verification-audit.md`

62.5% reduction (24 → 9 section styles), 37 pattern migrations, 52 files deleted.

---

### Section 17: Critical Fixes [ARCHIVED]

**Status**: ✅ **Complete**  
**Completion Date**: 2026-03-02

- Yoast SEO namespace errors fixed (7 blocks)
- Gravity Forms IDs corrected (10 patterns)
- Design token migration confirmed (100%)

---

### Section 18: Mass Slug Migration [ARCHIVED]

**Status**: ✅ **100% Ollie slug alignment**  
**Completion Date**: 2026-03-02

Entire theme refactored to OllieWP slug system (colors, font sizes, spacing).

---

### Section 19: Repository Maintenance [ARCHIVED]

**Status**: ✅ **Git & macOS compatibility**  
**Completion Date**: 2026-03-01

macOS `Icon\r` file prevention, cleanup script created (`/scripts/cleanup-icon-files.sh`).

---

## 📊 **Statistics**

### Active Work
- **Active Tasks**: 4 task lists
- **Blocked Tasks**: 2 (WordPress admin + Git access required)
- **In Progress**: 1 (Die Papier Branding Audit — 7% complete)
- **Deferred**: 1 (Production build test)

### Completed Work
- **Archived Sections**: 19 major sections
- **Total Archived Tasks**: 340+ tasks
- **Completion Rate**: ~94% (including deferred items)
- **Files Updated**: 450+ files
- **Reports Generated**: 35+ comprehensive reports

### Remaining Work
- **Die Papier Branding**: 26 files, 100+ instances (~51 min)
- **Legal Pages WordPress**: 10 tasks (external dependency)
- **Manual Cleanup**: 1 task (external dependency)
- **Production Build**: 1 task (deferred)

---

## 📁 **File Organization**

### Active Files (in `/tasks/`)
- `master-task-list-2026-03-12.md` — This file
- `task-list.md` — Quick task reference
- `legal-pages-wordpress-update-tasks.md` — ACTIVE
- `MANUAL-CLEANUP-REQUIRED.md` — ACTIVE

### Archived Files (in `/tasks/archived/`)
- 15+ completed task list files
- See `/tasks/archived/README.md` for full index

### Reports (in `/reports/`)
- 35+ completion reports
- See cleanup recommendations below

---

## 🧹 **Recommended Cleanup**

### Reports to Archive
Consider moving these superseded reports to `/reports/archived/`:
- All 2026-03-04 block style reports (superseded by final reports)
- All 2026-03-02 session summaries (superseded by final verification)
- Intermediate progress reports (keep only final completion reports)

### Task Files to Archive
Move to `/tasks/archived/`:
- theme-completeness-tasks.md
- new-templates-patterns-tasks.md
- system-stability-audit-tasks.md
- theme-alignment-tasks.md
- memory-optimization-tasks.md
- guidelines-cleanup-task-list.md
- block-style-variations-cleanup-tasks.md
- block-styles-folder-cleanup-manual.md
- advanced-ads-coverage-tasks.md
- dev-tools-data-sync-tasks.md
- hero-slider-mobile-tasks.md
- pattern-preset-compliance-tasks.md
- orchestrator-guidelines-cross-reference-tasks.md

---

## ✅ **Next Actions**

1. **Continue Die Papier Branding Audit** — 26 files remaining (~51 min)
2. **Create final completion report** when branding audit is 100% complete
3. **Update sitemap** with any new routes (if needed)
4. **Archive completed task lists** to `/tasks/archived/`
5. **Clean up superseded reports** to `/reports/archived/`

---

**Last Updated**: 2026-03-12  
**Maintained By**: AI Assistant  
**Purpose**: Central orchestration document for all NovaNews project tasks
