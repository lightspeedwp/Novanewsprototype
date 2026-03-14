# Task Management & Lifecycle

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Define task lifecycle, cleanup procedures, and status tracking

## Overview

This guideline defines how tasks are created, tracked, updated, archived, and cleaned up throughout the NovaNews project lifecycle. It establishes a single source of truth for task management and ensures consistency across all project phases.

---

## Task Hierarchy

```
/tasks/
├── task-list.md                    # MASTER task list (single source of truth)
├── [task-name]-tasks.md           # Individual task files (active)
└── archive/                        # Completed task files (historical reference)
    └── YYYY/
        └── [task-name]-tasks.md
```

---

## Master Task List (`/tasks/task-list.md`)

### Purpose

- **Single source of truth** for all project tasks
- **Index** of all active and completed task files
- **Status tracker** for overall project progress
- **Next priority indicator** for "continue" workflow

### Structure

```markdown
# NovaNews Task List

**Last Updated**: YYYY-MM-DD  
**Active Tasks**: X  
**Completed Tasks**: Y  
**Total Tasks**: Z

---

## 🔄 Next Priority

**Current Focus**: [Task Name]  
**Priority**: P0 | P1 | P2 | P3  
**Status**: ⏸️ In Progress | 🔄 Next | 📋 Open  
**File**: `/tasks/[task-name]-tasks.md`  
**Estimated Effort**: X hours

---

## P0 — Critical (Business Blocking)

### ✅ [Completed Task Name] (YYYY-MM-DD)
- **File**: ~~`/tasks/[task-name]-tasks.md`~~ (archived)
- **Report**: `/reports/[task-name]-complete-YYYY-MM-DD.md`
- **Effort**: X hours

### ⏸️ [In Progress Task Name]
- **File**: `/tasks/[task-name]-tasks.md`
- **Status**: 15/20 tasks complete (75%)
- **Estimated Effort**: 5 hours remaining

---

## P1 — High (User Impact)

### 📋 [Open Task Name]
- **File**: `/tasks/[task-name]-tasks.md`
- **Status**: Not started
- **Estimated Effort**: 8 hours

---

## P2 — Medium (Quality/Optimization)

[...]

---

## P3 — Low (Nice to Have)

[...]

---

## Completed Archive

[Links to archived task files in `/tasks/archive/YYYY/`]
```

### Status Indicators

| Icon | Status | Meaning |
|:----:|:-------|:--------|
| ✅ | Complete | Task finished, report generated, archived |
| ⏸️ | In Progress | Currently being worked on |
| 🔄 | Next | Queued to start next |
| 📋 | Open | Not started, no blockers |
| ⏳ | Pending | Blocked by dependencies |
| ❌ | Cancelled | Task no longer needed |

---

## Individual Task Files

### Naming Convention

```
/tasks/[task-name]-tasks.md
```

**Examples**:
```
/tasks/link-safemigration-tasks.md
/tasks/system-cleanup-tasks.md
/tasks/novanews-brand-migration-tasks.md
```

### Structure Template

```markdown
# [Task Name] — Task List

**Created**: YYYY-MM-DD  
**Priority**: P0 | P1 | P2 | P3  
**Orchestrator**: `/prompts/[orchestrator].md` (if applicable)  
**Estimated Effort**: X-Y hours  
**Status**: ⏸️ In Progress | 📋 Open | ✅ Complete

---

## Overview

[2-4 sentence description of task scope and objectives]

---

## Prerequisites

- [ ] Dependency 1 complete
- [ ] Dependency 2 available
- [ ] Required files exist

---

## Task List

### Phase 1: [Phase Name] (X-Y hours)

- [ ] Task 1 — [Description]
- [ ] Task 2 — [Description]
- [ ] Task 3 — [Description]

### Phase 2: [Phase Name] (X-Y hours)

- [ ] Task 4 — [Description]
- [ ] Task 5 — [Description]

---

## Completion Criteria

- [ ] All tasks marked complete
- [ ] Report generated
- [ ] Documentation updated
- [ ] Production ready verified

---

## Related Files

- **Orchestrator**: `/prompts/[orchestrator].md`
- **Guidelines**: `/guidelines/[category]/[guideline].md`
- **Report**: `/reports/[task-name]-complete-YYYY-MM-DD.md` (once complete)
```

---

## Task Lifecycle

### 1. Creation

**When to Create**:
- New feature request
- Bug fix requiring multiple steps
- Refactoring project
- Audit/cleanup initiative
- Migration/upgrade project

**Creation Process**:
1. Create task file: `/tasks/[task-name]-tasks.md`
2. Use template above
3. Define phases and subtasks
4. Estimate effort
5. Add to `/tasks/task-list.md` under appropriate priority
6. Create orchestrator if task is complex (> 20 subtasks)

---

### 2. In Progress

**Status Update**:
```markdown
### ⏸️ Link → SafeLink Migration
- **File**: `/tasks/link-safemigration-tasks.md`
- **Status**: 65/80 tasks complete (81%)
- **Estimated Effort**: 2 hours remaining
```

**Task File Updates**:
- Mark completed subtasks with ✅
- Add completion timestamps
- Update progress percentages
- Document blockers or issues

**Example**:
```markdown
### Phase 1: Homepage Components (2-3 hours)

- ✅ Task 1 — Update Hero.tsx (2026-03-13, 15:30)
- ✅ Task 2 — Update NewsSection.tsx (2026-03-13, 15:45)
- ⏸️ Task 3 — Update Footer.tsx (blocked: waiting for design approval)
- [ ] Task 4 — Update Navigation.tsx
```

---

### 3. Completion

**When Complete**:
- All subtasks marked ✅
- Report generated (if required)
- Documentation updated
- Production readiness verified

**Completion Process**:
1. **Update task file**:
   ```markdown
   **Status**: ✅ Complete (2026-03-13)
   **Report**: `/reports/[task-name]-complete-2026-03-13.md`
   **Actual Effort**: X hours
   ```

2. **Update `/tasks/task-list.md`**:
   ```markdown
   ### ✅ Link → SafeLink Migration (2026-03-13)
   - **File**: ~~`/tasks/link-safemigration-tasks.md`~~ (archived)
   - **Report**: `/reports/link-safemigration-complete-2026-03-13.md`
   - **Effort**: 6 hours
   ```

3. **Update `Guidelines.md`**:
   ```markdown
   ## 🎉 **LATEST COMPLETION**: Link → SafeLink Migration (2026-03-13)
   
   **Priority**: P1 — Code Quality
   **Status**: ✅ **COMPLETE**
   **Report**: `/reports/link-safemigration-complete-2026-03-13.md`
   
   [Summary of accomplishment]
   ```

4. **Generate report** (see `/guidelines/development/report-conventions.md`)

5. **Archive task file** (if > 3 months old and superseded)

---

### 4. Archiving

**When to Archive**:
- Task file is > 3 months old AND
- Task is complete AND
- Task is no longer actively referenced

**Archive Process**:
1. Create archive folder: `/tasks/archive/YYYY/`
2. Move task file: `/tasks/[task-name]-tasks.md` → `/tasks/archive/2026/[task-name]-tasks.md`
3. Update link in `/tasks/task-list.md`:
   ```markdown
   ### ✅ Old Task (2026-01-15)
   - **File**: `/tasks/archive/2026/old-task-tasks.md`
   - **Report**: `/reports/old-task-complete-2026-01-15.md`
   ```

**Do NOT Archive**:
- Tasks completed < 3 months ago
- Tasks actively referenced in documentation
- Master task list (`/tasks/task-list.md`)

---

### 5. Deletion

**When to Delete**:
- Task was cancelled
- Task file is duplicate
- Task file has errors and was replaced

**Deletion Process**:
1. Verify task file is NOT referenced in:
   - `/tasks/task-list.md`
   - `Guidelines.md`
   - Any reports
2. Document deletion reason
3. Remove from `/tasks/task-list.md`:
   ```markdown
   ### ❌ Cancelled Task (2026-03-10)
   - **Reason**: No longer needed due to design change
   - **File**: Deleted
   ```
4. Delete using `delete_tool`

**Protected Task Files** (NEVER delete):
- `/tasks/task-list.md` (master list)
- Active task files (status: ⏸️ or 🔄)
- Recently completed tasks (< 3 months)

---

## Cleanup Procedures

### Weekly Cleanup (via `/prompts/cleanup.md`)

**Checklist**:
- ✅ Update task statuses in `/tasks/task-list.md`
- ✅ Mark completed subtasks with ✅
- ✅ Update progress percentages
- ✅ Archive completed tasks > 3 months old
- ✅ Remove cancelled tasks
- ✅ Verify all task files are linked from master list
- ✅ Verify all completed tasks have reports

**Automated by** `/prompts/cleanup.md` Phase 5

---

### Quarterly Cleanup

**Checklist**:
- ✅ Archive all completed tasks from previous quarter
- ✅ Review open tasks (are they still relevant?)
- ✅ Update effort estimates based on actual time spent
- ✅ Consolidate similar tasks
- ✅ Re-prioritize tasks (P0/P1/P2/P3)

**Manual process** (not automated)

---

## Task Prioritization

### Priority Levels

| Priority | Definition | Response Time | Examples |
|:---------|:-----------|:--------------|:---------|
| **P0** | Critical — Blocks business/production | Immediate | Build failures, broken routes, data loss |
| **P1** | High — Significant user impact | 1-2 days | Missing features, broken navigation, warnings |
| **P2** | Medium — Quality/optimization | 1-2 weeks | Performance, documentation, refactoring |
| **P3** | Low — Nice to have | When time allows | Cosmetic changes, enhancements |

### Re-Prioritization

Tasks can be re-prioritized based on:
- **Business needs** (new requirements)
- **User feedback** (reported issues)
- **Dependencies** (unblocked tasks move up)
- **Effort vs impact** (quick wins move up)

**Process**:
1. Update priority in task file
2. Move task to new priority section in `/tasks/task-list.md`
3. Document reason for re-prioritization
4. Update "Next Priority" section if needed

---

## Next Priority System

The "Next Priority" section in `/tasks/task-list.md` indicates what should be worked on next when running `/prompts/continue.md`.

### Selection Criteria

1. **Highest priority incomplete task** (P0 > P1 > P2 > P3)
2. **No blocking dependencies**
3. **Logical continuation** of recent work
4. **Estimated effort fits session** (< 4 hours ideal)

### Example

```markdown
## 🔄 Next Priority

**Current Focus**: Link → SafeLink Migration  
**Priority**: P1  
**Status**: ⏸️ In Progress (65/80 tasks complete)  
**File**: `/tasks/link-safemigration-tasks.md`  
**Estimated Effort**: 2 hours remaining
```

**When this task completes**, update to next task:

```markdown
## 🔄 Next Priority

**Current Focus**: Dev Tools Data Sync  
**Priority**: P2  
**Status**: 📋 Open  
**File**: `/tasks/dev-tools-sync-tasks.md`  
**Estimated Effort**: 3-4 hours
```

---

## Status Tracking

### Progress Tracking

**In task files**:
```markdown
**Status**: 15/20 tasks complete (75%)
```

**In master task list**:
```markdown
### ⏸️ Task Name
- **Status**: 15/20 tasks complete (75%)
```

**Update frequency**:
- After completing each subtask
- Before pausing work on task
- When running `/prompts/cleanup.md`

---

### Blockers

**Documenting blockers**:
```markdown
### Phase 2: Component Updates

- ✅ Task 4 — Update Header (2026-03-13)
- ⏳ Task 5 — Update Footer (blocked: waiting for design approval)
- [ ] Task 6 — Update Sidebar
```

**In master task list**:
```markdown
### ⏳ Task Name
- **File**: `/tasks/task-name-tasks.md`
- **Status**: Blocked by: Design approval needed
- **Estimated Effort**: 3 hours (once unblocked)
```

**Resolving blockers**:
1. Update blocker status when resolved
2. Change status from ⏳ to 🔄 (next)
3. Update "Next Priority" if applicable

---

## Integration with Orchestrators

### Orchestrator → Task File

**Orchestrators** (in `/prompts/`) reference task files for detailed subtask lists:

```markdown
# Cleanup Orchestrator

**Task List**: `/tasks/system-cleanup-tasks.md` (optional)

## Phase 1: Root Folder Cleanup

See `/tasks/system-cleanup-tasks.md` for detailed subtask list.
```

### Continue Orchestrator Flow

1. `/prompts/continue.md` reads `/tasks/task-list.md`
2. Identifies "Next Priority" task
3. Loads task file (e.g., `/tasks/link-safemigration-tasks.md`)
4. Executes subtasks
5. Updates progress
6. Generates report (if complete)
7. Updates status in master task list

---

## Related Files

- `/tasks/task-list.md` — Master task list (single source of truth)
- `/prompts/cleanup.md` — Cleanup orchestrator (updates task status)
- `/prompts/continue.md` — Continue orchestrator (reads task list)
- `/guidelines/development/report-conventions.md` — Report creation guidelines
- `/guidelines/development/protected-files.md` — Protected task files list
- `/guidelines/development/prompt-triggers.md` — Trigger word system

---

## Notes

- **Master task list** is single source of truth (update it FIRST)
- **Task files** provide detailed subtask breakdowns
- **Complete tasks** should have reports (per report conventions)
- **Archive old tasks** to keep `/tasks/` folder manageable
- **Never delete** master task list or active task files
- **Update regularly** (weekly via cleanup orchestrator)
- **Re-prioritize** as needed based on business requirements
