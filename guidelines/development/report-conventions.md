# Report Conventions

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Standardize report creation, naming, structure, and lifecycle

## Overview

This guideline defines conventions for creating, naming, organizing, and cleaning up reports in the `/reports/` directory. Following these conventions ensures consistency, discoverability, and efficient maintenance.

---

## Report Naming Conventions

### Standard Format

```
/reports/[task-name]-[YYYY-MM-DD].md
```

**Components**:
- `[task-name]`: Lowercase, kebab-case description of task (e.g., `system-cleanup`, `link-safemigration`)
- `[YYYY-MM-DD]`: ISO date format (e.g., `2026-03-13`)
- `.md`: Markdown extension

**Examples**:
```
/reports/system-cleanup-2026-03-13.md
/reports/link-safe-migration-complete-2026-03-13.md
/reports/novanews-brand-migration-complete-2026-03-11.md
```

---

### Special Report Types

#### Audit Reports
```
/reports/[audit-name]-audit-[YYYY-MM-DD].md
```

**Example**: `/reports/css-audit-2026-03-06.md`

#### Phase/Progress Reports
```
/reports/[task-name]-phase-[N]-[YYYY-MM-DD].md
/reports/[task-name]-progress-[YYYY-MM-DD].md
```

**Examples**:
```
/reports/block-pattern-validation-phase-3-progress.md
/reports/theme-completeness-audit-2026-03-04.md
```

#### Final/Complete Reports
```
/reports/[task-name]-complete-[YYYY-MM-DD].md
/reports/[task-name]-final-report-[YYYY-MM-DD].md
```

**Examples**:
```
/reports/free-eeditions-migration-complete-2026-03-13.md
/reports/block-pattern-validation-final-report-2026-03-04.md
```

---

## Report Structure Template

Every report should follow this structure:

```markdown
# [Task Name] — [Report Type]

**Date**: YYYY-MM-DD  
**Priority**: P0 | P1 | P2 | P3  
**Orchestrator**: `/prompts/[orchestrator].md` (if applicable)  
**Task List**: `/tasks/[task-name]-tasks.md` (if applicable)  
**Estimated Effort**: X hours  
**Actual Effort**: Y hours (optional)  
**Status**: ✅ Complete | ⏸️ In Progress | 🔄 Ongoing

---

## Summary

[2-4 sentence overview of what was accomplished or current state]

---

## [Section 1: Context/Overview]

[Background information, problem statement, or audit scope]

---

## [Section 2: Changes Made / Findings]

| Category | Metric | Details |
|:---------|:------:|:--------|
| [Category 1] | X files | [Description] |
| [Category 2] | Y changes | [Description] |
| **TOTAL** | **Z** | **[Summary]** |

### Detailed Changes

#### [Category 1]
- [Specific change 1]
- [Specific change 2]

#### [Category 2]
- [Specific change 1]
- [Specific change 2]

---

## Files Modified

- `/path/to/file1.tsx` — [Description of change]
- `/path/to/file2.ts` — [Description of change]
- `/path/to/file3.css` — [Description of change]

---

## Production Readiness

✅ [Checklist item 1]  
✅ [Checklist item 2]  
✅ [Checklist item 3]  
✅ [Checklist item 4]  

---

## Next Steps

[What should be done next, or reference to next task/orchestrator]

**Recommended**: Run `/prompts/[next-orchestrator].md` or continue with [next task].

---

## Related Files

- **Orchestrator**: `/prompts/[orchestrator].md`
- **Task List**: `/tasks/[task-name]-tasks.md`
- **Guidelines**: `/guidelines/[category]/[relevant-guideline].md`
- **Previous Report**: `/reports/[previous-report].md` (if part of series)

```

---

## Report Lifecycle

### 1. Creation

**When to Create**:
- ✅ Task took > 2 hours
- ✅ Task modified > 10 files
- ✅ Task is P0 or P1 priority
- ✅ Task completed major milestone
- ✅ Orchestrator requires report
- ❌ Minor updates (< 5 files, < 30 minutes)

**Creation Process**:
1. Use template above
2. Name per conventions
3. Fill all required sections
4. Link from `Guidelines.md` and task file
5. Commit to `/reports/` folder

---

### 2. Active Use

**Reports are "active" when**:
- Referenced in `Guidelines.md` "LATEST COMPLETION" section
- Linked from `/tasks/task-list.md` as completion proof
- Part of ongoing multi-phase task (progress reports)

**Protection**:
- ✅ Do NOT delete active reports
- ✅ Do NOT move active reports to `/reports/archive/`
- ✅ Keep active reports in root `/reports/` folder

---

### 3. Archiving

**When to Archive**:
- Report is > 3 months old AND
- Report is superseded by newer report AND
- Report is no longer referenced in `Guidelines.md`

**Archive Process**:
1. Create `/reports/archive/YYYY/` folder (e.g., `/reports/archive/2026/`)
2. Move old report: `/reports/old-report.md` → `/reports/archive/2026/old-report.md`
3. Update any links in documentation (if still referenced)

---

### 4. Deletion

**When to Delete**:
- Report is duplicate (same content as another report)
- Report is superseded and has no historical value
- Report contains errors and was replaced

**Deletion Process**:
1. Verify report is NOT referenced in:
   - `Guidelines.md`
   - `/tasks/task-list.md`
   - Any active task files
2. Verify report is NOT linked from other reports
3. Document deletion in cleanup report
4. Delete using `delete_tool`

**Protected Reports** (NEVER delete):
- Latest completion reports in `Guidelines.md`
- Master audit reports (theme alignment, system stability, etc.)
- Final phase reports (block validation final, migration complete, etc.)

---

## Directory Organization

```
/reports/
├── system-cleanup-2026-03-13.md          # Active cleanup reports
├── link-safe-migration-complete-2026-03-13.md
├── free-eeditions-migration-complete-2026-03-13.md
├── novanews-brand-migration-complete-2026-03-11.md
├── block-pattern-validation-final-report-2026-03-04.md
├── theme-completeness-audit-2026-03-04.md
├── ...
└── archive/                               # Old reports (> 3 months)
    └── 2026/
        ├── old-report-1.md
        └── old-report-2.md
```

**Rules**:
- Root `/reports/` folder: Active and recent reports only
- `/reports/archive/YYYY/`: Old reports organized by year
- Maximum 50 files in root `/reports/` folder (archive rest)

---

## Report Metadata

### Front Matter (Optional)

For complex reports, consider YAML front matter:

```markdown
---
title: "NovaNews Brand Migration — Complete"
date: 2026-03-11
priority: P0
status: complete
orchestrator: /prompts/novanews-brand-migration-orchestrator.md
tags: [branding, migration, production-ready]
---

# NovaNews Brand Migration — Complete

...
```

**Benefits**:
- Machine-readable metadata
- Easy to parse for automation
- Consistent across reports

**Required Fields**:
- `title`: Report title
- `date`: ISO date (YYYY-MM-DD)
- `status`: `complete`, `in-progress`, `ongoing`

**Optional Fields**:
- `priority`: P0, P1, P2, P3
- `orchestrator`: Path to orchestrator
- `tags`: Array of tags for categorization

---

## Summary Tables

All reports should include summary table for quick reference:

```markdown
## Summary

| Category | Changes | Status |
|:---------|:-------:|:------:|
| Files Modified | 42 | ✅ |
| Routes Added | 7 | ✅ |
| Broken Imports | 0 | ✅ |
| Tasks Completed | 15/15 | ✅ |
| Production Ready | Yes | ✅ |
```

**Guidelines**:
- Use emoji status indicators: ✅ (done), ⏸️ (in progress), ❌ (failed)
- Include totals row
- Center-align numbers
- Left-align text

---

## Linking Reports

### From Guidelines.md

```markdown
## 🎉 **LATEST COMPLETION**: System Cleanup (2026-03-13)

**Priority**: P2 — Codebase Health  
**Status**: ✅ **COMPLETE**  
**Report**: `/reports/system-cleanup-2026-03-13.md`
```

### From Task Files

```markdown
## Status

✅ **COMPLETE** (2026-03-13)

**Report**: `/reports/link-safe-migration-complete-2026-03-13.md`
```

### From Other Reports

```markdown
## Related Reports

- **Previous Phase**: `/reports/block-pattern-validation-phase-2-progress.md`
- **Next Phase**: `/reports/block-pattern-validation-phase-4-5-progress.md`
- **Final Report**: `/reports/block-pattern-validation-final-report-2026-03-04.md`
```

---

## Cleanup Checklist

When running `/prompts/cleanup.md`, verify:

- ✅ All active reports exist in `/reports/` root
- ✅ All active reports are linked from `Guidelines.md` or task files
- ✅ No duplicate reports (same content, different names)
- ✅ Old reports (> 3 months) moved to `/reports/archive/YYYY/`
- ✅ Orphaned reports (not linked anywhere) evaluated for deletion
- ✅ Total reports in root < 50 (archive if exceeded)

---

## Examples

### Good Report Names ✅

```
/reports/system-cleanup-2026-03-13.md
/reports/css-audit-2026-03-06.md
/reports/novanews-brand-migration-complete-2026-03-11.md
/reports/block-pattern-validation-final-report-2026-03-04.md
```

### Bad Report Names ❌

```
/reports/report1.md                        # Not descriptive
/reports/System_Cleanup_March_13.md       # Wrong format (underscores, text month)
/reports/cleanup.md                        # No date
/reports/2026-03-13-system-cleanup.md     # Date first (should be last)
```

---

## Related Files

- `/prompts/cleanup.md` — Cleanup orchestrator (creates reports)
- `/prompts/continue.md` — Continue orchestrator (creates reports)
- `/guidelines/development/task-management.md` — Task lifecycle guidelines
- `/guidelines/development/protected-files.md` — Protected report list
- `/tasks/task-list.md` — Master task list (links to reports)

---

## Notes

- Reports are **documentation artifacts**, not code
- Keep reports **concise but complete** (2-4 pages ideal)
- Use **tables and lists** for scanability
- Include **production readiness checklists**
- Link to **related files** for context
- Archive **old reports** to keep `/reports/` folder manageable
- Protect **active completion reports** (referenced in Guidelines.md)
