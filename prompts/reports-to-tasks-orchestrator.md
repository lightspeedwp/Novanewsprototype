# Reports-to-Tasks Orchestrator

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Process reports in `/reports/` folder, extract actionable tasks, create/update task lists, and maintain master task list  
**Environment**: Figma Make (web-based, no terminal/Git access)

---

## Overview

This orchestrator systematically processes all reports in `/reports/`, identifies incomplete tasks or violations, creates corresponding task lists in `/tasks/`, updates existing task lists, and synchronizes the master task list (`/tasks/task-list.md`). It ensures that no actionable work is lost and all completion statuses are accurately tracked.

---

## Execution Phases

### Phase 1: Report Inventory & Categorization

**Duration**: 5-10 minutes

#### Actions

1. **List all reports** in `/reports/` folder (exclude `/reports/archived/`)
2. **Extract report date** from filename (format: `YYYY-MM-DD`)
3. **Calculate age** from current date (2026-03-13)
4. **Categorize each report**:
   - **Completion Report**: Contains "COMPLETE", "100%", or final verification
   - **Audit Report**: Contains violations, issues, or recommendations
   - **Task List Report**: Derived from audit, contains actionable tasks
   - **Status Report**: Project status snapshot (e.g., `nova-news-project-status-2026-03-12.md`)
   - **Session Report**: Session summary (e.g., `SESSION-INDEX-`, `COMPLETION-SUMMARY-`)

#### Output

Create `/tmp/report-inventory.md` with table:

```markdown
| Report | Date | Age (days) | Category | Status | Has Tasks |
|:-------|:-----|:-----------|:---------|:-------|:----------|
| ... | ... | ... | ... | ... | ... |
```

---

### Phase 2: Completion Verification

**Duration**: 10-15 minutes

For each report older than 7 days:

#### Actions

1. **Read report** (first 200 lines + search for keywords)
2. **Extract all task checkboxes**:
   - `- [ ]` = Incomplete
   - `- [x]` = Complete
   - `- [~]` = In Progress
   - `- [!]` = Blocked
3. **Calculate completion percentage**
4. **Identify violations or issues**:
   - Search for: "VIOLATION", "ERROR", "WARNING", "TODO", "FIXME", "BLOCKED"
   - Search for: "0 violations", "100% complete", "✅ COMPLETE"
5. **Cross-check with current codebase**:
   - If report mentions specific files, verify if changes were applied
   - If report identifies bugs, search codebase to confirm if fixed
6. **Determine report status**:
   - **Complete**: 100% tasks done, 0 violations, changes applied
   - **Superseded**: Newer report covers same scope
   - **Incomplete**: Active tasks or unresolved issues remain
   - **Reference**: Documentation/historical value (keep indefinitely)

#### Output

Update `/tmp/report-inventory.md` with verification results:

```markdown
| Report | Status | Completion | Violations | Action |
|:-------|:-------|:-----------|:-----------|:-------|
| report-name.md | Complete | 100% (15/15) | 0 | Archive |
| audit-name.md | Incomplete | 60% (9/15) | 3 | Create task list |
```

---

### Phase 3: Report Cleanup

**Duration**: 5 minutes

#### Actions

1. **Delete reports** marked for deletion in Phase 2:
   - ✅ Status = "Complete"
   - ✅ Age > 7 days
   - ✅ NOT marked as "Reference"
   - ✅ NOT the most recent report of its type
   - ⚠️ **SAFETY CHECK**: Must have 100% completion verified, 0 active violations
2. **Move to archive** if historical value (optional):
   - Status reports (keep most recent only)
   - Session summaries (keep if referenced in Guidelines.md)
3. **Preserve**:
   - Reports ≤ 7 days old (regardless of status)
   - Master completion summaries (e.g., `MASTER-COMPLETION-SUMMARY-2026-03-12.md`)
   - Reports with incomplete tasks (process in Phase 4)
   - Reports referenced in `/guidelines/Guidelines.md`

#### Safety Rules

**DO NOT DELETE**:
- Any report with `[ ]` (incomplete) checkboxes
- Reports with active violations or issues
- Reports < 7 days old
- Master summaries or final verification reports
- Reports explicitly referenced in Guidelines.md or task files

---

### Phase 4: Task Extraction & List Creation

**Duration**: 15-25 minutes

For each report with incomplete tasks or unresolved violations:

#### Actions

1. **Extract all actionable tasks**:
   - Incomplete checkboxes (`- [ ]`)
   - Violation descriptions
   - Recommendations marked as "P0", "P1", "P2", "P3"
   - "TODO" or "FIXME" items
2. **Check if task list already exists**:
   - Search `/tasks/` for matching filename (e.g., report `css-audit-2026-03-06.md` → task list `css-audit-tasks.md`)
   - Search master task list (`/tasks/task-list.md`) for reference
3. **Create new task list** if none exists:
   - Use template from `/guidelines/development/task-management.md`
   - Include: Priority, Status, Estimated Effort, Acceptance Criteria, Blocker (if any)
   - Link to source report
4. **Update existing task list** if it exists:
   - Add new tasks from report
   - Update completion status for existing tasks
   - Add "Last updated" timestamp
5. **Link task list to report**:
   - Add reference in report header: `**Task List**: /tasks/{name}-tasks.md`

#### Task List Template

```markdown
# {Task Category} — Task List

**Created**: YYYY-MM-DD  
**Source Report**: /reports/{report-name}.md  
**Status**: {X/Y tasks complete}  
**Priority**: P0-P3

---

## Task {N}: {Task Title}

**Priority**: P0 | P1 | P2 | P3  
**Status**: [ ] Todo | [~] In Progress | [x] Done | [!] Blocked  
**Estimated Effort**: {minutes/hours}  
**Blocker**: {None | Reason}

### Description
{What needs to be done}

### Files Affected
- `/path/to/file1.tsx`
- `/path/to/file2.ts`

### Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

### Notes
{Any additional context}

---
```

---

### Phase 5: Master Task List Synchronization

**Duration**: 10-15 minutes

#### Actions

1. **Read master task list**: `/tasks/task-list.md`
2. **Identify all task references**:
   - Individual task lists in `/tasks/*.md`
   - Completion reports in `/reports/*.md`
   - Tasks described inline
3. **Update completion statuses**:
   - If task list shows 100% complete → Mark `[x]` in master list
   - If new tasks extracted in Phase 4 → Add to master list
   - If task blocked → Mark `[!]` with blocker reason
4. **Update metrics**:
   - Total active tasks
   - P0/P1/P2/P3 breakdown
   - Completion percentage
   - Next priority
5. **Update "Last updated" timestamp**
6. **Add Recent Completions section** (if new completions since last update)

#### Master Task List Structure

```markdown
# Task List

**Last updated**: YYYY-MM-DD  
**Status**: X active tasks — Y blocked, Z complete

---

## 🔄 Next Priority

**Current Focus**: {Highest priority incomplete task}  
**Action**: {What to do next}

---

## Recent Completions

### YYYY-MM-DD — {Task Name}

**Report**: /reports/{report}.md  
**Status**: ✅ COMPLETE — {summary}  
**Priority**: PX

---

## Active Tasks

| # | Task | Priority | Status | Blocker |
|:--|:-----|:---------|:-------|:--------|
| 1 | {Task name} | P0 | [~] In Progress | None |
| 2 | {Task name} | P1 | [ ] Todo | {Reason} |

---
```

---

### Phase 6: Guidelines Synchronization

**Duration**: 5-10 minutes

#### Actions

1. **Read Guidelines.md**: `/guidelines/Guidelines.md`
2. **Update completion summaries**:
   - Add newly completed tasks to appropriate section
   - Update P0/P1/P2/P3 completion lists
   - Add new reports to "Recent Reports" section
3. **Update Quick Actions** (if trigger workflows affected)
4. **Update Master Documents list** (if new master reports created)
5. **Verify all report references** are current (no broken links)

---

### Phase 7: Final Verification & Report

**Duration**: 5 minutes

#### Actions

1. **Generate completion report**: `/reports/reports-to-tasks-sync-{DATE}.md`
2. **Include metrics**:
   - Reports processed: X
   - Reports deleted: Y
   - Reports preserved: Z
   - Task lists created: N
   - Task lists updated: M
   - Master task list updated: Yes/No
   - Guidelines updated: Yes/No
3. **List all changes**:
   - Deleted reports (with rationale)
   - New task lists created
   - Updated task lists
   - New tasks added to master list
4. **Provide next steps**:
   - Run `/prompts/continue.md` to execute highest priority task
   - Run `/prompts/cleanup.md` weekly for maintenance

---

## Environment Reminders

**Figma Make Environment**:
- ✅ Use file tools (read, write, delete, file_search)
- ✅ Single-session execution (complete all phases in one run)
- ❌ NO terminal commands (`git`, `npm`, shell scripts)
- ❌ NO browser refresh instructions
- ❌ NO cache clearing instructions
- ❌ NO environment variable changes

---

## Protected Files

**NEVER DELETE** (even if > 7 days old):

### Master Documents
- `/reports/MASTER-COMPLETION-SUMMARY-*.md`
- `/reports/FINAL-VERIFICATION-*.md`
- `/reports/nova-news-project-status-*.md`

### Referenced in Guidelines
- Any report referenced in `/guidelines/Guidelines.md`
- Any report referenced in `/tasks/task-list.md`
- Any report referenced in `/tasks/master-task-list.md`

### Active Task Lists
- `/tasks/task-list.md` (master)
- `/tasks/master-task-list.md`
- `/tasks/FINAL-PROJECT-STATUS.md`

### Reference Documents
- `/tasks/ARCHIVE-INSTRUCTIONS.md`
- `/tasks/CONSOLIDATION-NOTES.md`
- `/tasks/MANUAL-CLEANUP-REQUIRED.md`

---

## Related Guidelines

This orchestrator depends on the following guidelines:

1. **`/guidelines/development/report-conventions.md`** — Report naming, structure, lifecycle
2. **`/guidelines/development/task-management.md`** — Task list format, status tracking
3. **`/guidelines/development/protected-files.md`** — Files that must never be deleted
4. **`/guidelines/development/file-organization.md`** — Project file structure rules
5. **`/guidelines/development/prompt-triggers.md`** — How to invoke this orchestrator
6. **`/guidelines/development/orchestrator-optimization-guide.md`** — Best practices for orchestrator design

### Related Orchestrators

- **`/prompts/cleanup.md`** — System cleanup orchestrator (should be run before this one)
- **`/prompts/continue.md`** — Task continuation orchestrator (run after this one to execute tasks)

---

## Success Criteria

✅ All reports > 7 days old reviewed for completion  
✅ 100% complete reports deleted (with safety checks)  
✅ All incomplete reports have corresponding task lists  
✅ Master task list synchronized with all active tasks  
✅ Guidelines.md updated with recent completions  
✅ Final report generated documenting all changes  
✅ No broken references to deleted reports  
✅ No protected files accidentally deleted

---

## Invocation

**Command**: `process reports` or `reports to tasks`

**Workflow**:
1. User types trigger phrase
2. AI recognizes orchestrator
3. AI executes all 7 phases in single session
4. AI generates final report
5. AI confirms completion

**Example**:
```
User: "process reports"
AI: [Executes all phases, generates report]
```

---

## Version History

- **v1.0.0** (2026-03-13) — Initial orchestrator creation