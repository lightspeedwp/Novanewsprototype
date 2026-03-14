# Protected Files & Folders

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Define files and folders that must NEVER be deleted during cleanup operations

## Overview

This guideline lists all protected files and folders in the NovaNews codebase. These files are **critical to project functionality** and must not be deleted during automated cleanup, refactoring, or maintenance operations.

---

## ⚠️ Critical Warning

**DO NOT DELETE** any files or folders listed in this guideline without explicit user approval. Deletion of protected files can break:
- Build process
- Application functionality
- Development tools
- Documentation integrity
- Version control

---

## Root-Level Protected Files

### Configuration Files

```
/package.json              # npm dependencies and scripts
/tsconfig.json             # TypeScript configuration
/vite.config.ts            # Vite build configuration
/index.html                # Application entry point
/.gitignore                # Git ignore rules
/pnpm-lock.yaml            # Dependency lock file (DO NOT MODIFY OR DELETE)
```

**Never delete, modify only with extreme caution**

---

### Documentation Files

```
/README.md                 # Project overview
/CHANGELOG.md              # Version history
/Guidelines.md             # Master guidelines index
```

**Never delete, update during cleanup/completion workflows**

---

## Protected Directories

### Core Application Directories

```
/src/                      # All React source code
  /app/                    # Application code
    /components/           # React components
    /pages/                # Page components
    /data/                 # Data files
    /routes.tsx            # Route configuration
    /main.tsx              # Application entry point
  /styles/                 # CSS files
  /imports/                # Figma imports (SVGs, assets)
```

**Never delete entire directories, only individual files with justification**

---

### Asset Directories

```
/public/                   # Public assets
  /images/                 # Image files
  /icons/                  # Icon files
  /fonts/                  # Font files (if any)
```

**Never delete, only add or update files**

---

### Documentation Directories

```
/guidelines/               # All guidelines (100+ files)
  /development/            # Development guidelines
  /design-tokens/          # Design system documentation
  /wordpress-migration/    # WordPress migration guides
  /components/             # Component guidelines
  /styles/                 # Style guidelines
  /content/                # Content guidelines
  /data-structure/         # Data model documentation

/prompts/                  # Orchestrator prompts
/tasks/                    # Task files (active tasks protected)
/reports/                  # Report files (active reports protected)
/scripts/                  # Shell scripts and utilities
```

**Cleanup allowed**: Completed tasks (> 3 months), archived reports  
**Never delete**: Active tasks, recent reports, all guidelines

---

### WordPress Theme Directory

```
/die-papier-theme/         # WordPress theme files
  /patterns/               # Block patterns (177 files)
  /templates/              # Block templates (44 files)
  /parts/                  # Template parts (14 files)
  /styles/                 # Block styles, section styles
    /blocks/               # Block style variations
    /sections/             # Section style variations
    /presets/              # Design presets
  /inc/                    # PHP includes
  /functions.php           # Theme functions
  /theme.json              # Theme configuration
```

**Never delete entire folders, only individual files with WordPress expertise approval**

---

## Protected Components

### System Components

From `/guidelines/development/dev-tools-protection.md`:

```
/src/app/components/figma/ImageWithFallback.tsx   # Figma asset loader
/src/app/components/common/SafeLink.tsx           # Safe routing wrapper
/src/app/components/common/ErrorBoundary.tsx      # Error handling
/src/app/components/common/SEO.tsx                # SEO metadata
```

**Never delete, critical to application functionality**

---

### Dev Tool Components (18 files)

```
/src/app/components/dev/DevSearchBar.tsx
/src/app/components/dev/DevFilterBar.tsx
/src/app/components/dev/DevCopyButton.tsx
/src/app/components/dev/DevEmptyState.tsx
/src/app/components/dev/DevStatsBar.tsx
/src/app/components/dev/DevCodePanel.tsx
/src/app/components/dev/DevFullScreenMenu.tsx
/src/app/components/dev/DevNav.tsx
/src/app/components/dev/GuidelineViewer.tsx
/src/app/components/dev/CodeViewer.tsx
/src/app/components/dev/PatternCard.tsx
/src/app/components/dev/TemplateCard.tsx
/src/app/components/dev/TemplatePartCard.tsx
/src/app/components/dev/BlockStyleCard.tsx
/src/app/components/dev/SectionStyleCard.tsx
/src/app/components/dev/BlockCard.tsx
/src/app/components/dev/IconGrid.tsx
/src/app/components/dev/PresetPanel.tsx
```

**Never delete, see dev-tools-protection.md for details**

---

### Layout Components (2 files)

```
/src/app/components/layouts/ThankYouLayout.tsx
/src/app/components/layouts/SubmitFormLayout.tsx
```

**Never delete, shared across multiple pages**

---

## Protected Dev Tool Pages (30+ files)

```
/src/app/pages/dev/DevHub.tsx
/src/app/pages/dev/PatternBrowser.tsx
/src/app/pages/dev/TemplateBrowser.tsx
/src/app/pages/dev/TemplatePartBrowser.tsx
/src/app/pages/dev/BlockBrowser.tsx
/src/app/pages/dev/BlockStyleBrowser.tsx
/src/app/pages/dev/SectionStyles.tsx
/src/app/pages/dev/IconBrowser.tsx
/src/app/pages/dev/PresetsBrowser.tsx
/src/app/pages/dev/Foundations.tsx
/src/app/pages/dev/WordPressMigration.tsx
[... and 20+ more dev browser pages]
```

**Never delete, see `/guidelines/development/dev-tools-protection.md` for complete list**

---

## Protected Data Files (Active Dev Tools)

```
/src/app/data/patternBrowserData.ts        # 177 patterns
/src/app/data/templateBrowserData.ts       # 44 templates
/src/app/data/templatePartBrowserData.ts   # 14 parts
/src/app/data/blockBrowserData.ts          # 70+ blocks
/src/app/data/blockStyleBrowserData.ts     # 59 variations
/src/app/data/sectionStylesData.ts         # 9 section styles
/src/app/data/designTokens.ts              # Design system tokens
/src/app/data/categoryArticles.ts          # Mock article data
/src/app/data/index.ts                     # Data exports (production only)
```

**Never delete, critical to dev tools functionality**

---

## Protected Reports (Active Completions)

Reports referenced in `Guidelines.md` under "LATEST COMPLETION" or recent completion sections:

```
/reports/system-maintenance-cleanup-2026-03-13.md
/reports/free-eeditions-migration-complete-2026-03-13.md
/reports/legacy-comment-cleanup-complete-2026-03-12.md
/reports/nova-news-redesign-complete-2026-03-12.md
/reports/novanews-branding-audit-final-complete-2026-03-12.md
/reports/novanews-brand-migration-complete-2026-03-11.md
/reports/block-pattern-validation-final-report-2026-03-04.md
/reports/theme-completeness-audit-2026-03-04.md
/reports/block-styles-cleanup-complete-2026-03-04.md
/reports/block-styles-folder-structure-cleanup-complete-2026-03-04.md
/reports/system-stability-audit-tasks.md
[... and other reports < 3 months old]
```

**Archive** (move to `/reports/archive/YYYY/`) only after > 3 months AND superseded by newer report

---

## Protected Task Files (Active Tasks)

```
/tasks/task-list.md        # MASTER task list (NEVER DELETE)
/tasks/[active-task].md    # Any task with status: ⏸️ In Progress, 🔄 Next, 📋 Open
```

**Delete only** completed tasks > 3 months old (move to `/tasks/archive/YYYY/`)

---

## Cleanup Safe Zones

### Safe to Delete (with verification)

1. **Orphaned reports** (> 3 months old, not referenced anywhere)
2. **Duplicate reports** (same content, keep latest)
3. **Superseded reports** (replaced by newer final report)
4. **Completed task files** (> 3 months old, report exists)
5. **Temporary files** (`.tmp`, `.bak`, `~` files)
6. **Legacy files** (explicitly marked as obsolete)

### Verification Checklist Before Deletion

Before deleting ANY file:
- [ ] File is NOT in protected files list above
- [ ] File is NOT referenced in `Guidelines.md`
- [ ] File is NOT referenced in `/tasks/task-list.md`
- [ ] File is NOT referenced in any active task file
- [ ] File is NOT referenced in any active report
- [ ] File is NOT imported by any code file
- [ ] File is NOT part of build process (package.json scripts, etc.)
- [ ] Deletion is documented in cleanup report

---

## Cleanup Orchestrator Integration

When running `/prompts/cleanup.md`, the orchestrator must:

1. **Read this file** to get protected files list
2. **Verify** each file before deletion against protected list
3. **Skip deletion** if file matches ANY protected pattern
4. **Document** all deletions in cleanup report
5. **Flag** any unexpected protected file deletions for user review

---

## Emergency Recovery

If a protected file is accidentally deleted:

1. **Stop immediately** — Do not continue cleanup
2. **Notify user** — Explain what was deleted
3. **Check version control** — File may be recoverable from Git history
4. **Regenerate if possible** — Some files can be recreated (reports, task files)
5. **Document incident** — Add to cleanup report

**Note**: In Figma Make environment, files cannot be recovered from Git. Prevention is critical.

---

## Adding New Protected Files

To add a new file to the protected list:

1. **Identify file** — Path and purpose
2. **Categorize** — Configuration, documentation, component, data, etc.
3. **Update this file** — Add to appropriate section above
4. **Update cleanup orchestrator** — If orchestrator explicitly checks files
5. **Document reason** — Why file is protected

**Example**:
```markdown
### New Protected Component

/src/app/components/critical/NewFeature.tsx   # Critical business logic
```

---

## Related Files

- `/prompts/cleanup.md` — Cleanup orchestrator (MUST read this file)
- `/guidelines/development/dev-tools-protection.md` — Dev tool protection rules
- `/guidelines/development/report-conventions.md` — Report lifecycle
- `/guidelines/development/task-management.md` — Task lifecycle
- `/guidelines/development/file-organization.md` — File placement rules

---

## Summary

**Protected Categories**:
- ✅ Configuration files (package.json, tsconfig.json, vite.config.ts, index.html, .gitignore, pnpm-lock.yaml)
- ✅ Documentation files (README.md, CHANGELOG.md, Guidelines.md)
- ✅ Core directories (/src/, /public/, /guidelines/, /prompts/, /tasks/, /reports/, /die-papier-theme/)
- ✅ System components (ImageWithFallback, SafeLink, ErrorBoundary, SEO)
- ✅ Dev tool components (18 files)
- ✅ Dev tool pages (30+ files)
- ✅ Dev tool data files (9 files)
- ✅ Active reports (< 3 months old)
- ✅ Active task files (status: ⏸️, 🔄, 📋)
- ✅ Master task list (/tasks/task-list.md)

**Total Protected Files**: 200+ files across all categories

**When in doubt**: DO NOT DELETE. Ask user for confirmation.
