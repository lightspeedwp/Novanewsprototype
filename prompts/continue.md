# Continue Orchestrator

**Version**: 1.0.0  
**Last Updated**: 2026-03-13  
**Session Type**: Task continuation workflow  
**Estimated Duration**: Variable (depends on next task)

## Purpose

Resume work on the next logical task from the project task list. This orchestrator reads the current task status, identifies the highest-priority incomplete task, and begins execution.

## Critical Reminders

⚠️ **FIGMA MAKE ENVIRONMENT**: You are working in Figma Make, a browser-based React development environment. Do NOT instruct users to:
- Refresh their browser
- Clear browser cache  
- Run terminal commands (npm, git, etc.)
- Restart development servers
- Check browser console errors

✅ **DO**: Make all changes through file editing tools, work within the React application state, and update documentation programmatically.

---

## Execution Flow

### Step 1: Read Master Task List (1 min)

**Action**: Read `/tasks/task-list.md`

**Analysis**:
1. Identify current status section
2. Find highest-priority incomplete task:
   - Look for status markers: `⏸️ In Progress`, `🔄 Next`, `📋 Open`, `⏳ Pending`
   - Priority order: P0 → P1 → P2 → P3
3. Check if task list file is referenced:
   - If `task-list.md` contains task details: proceed with those tasks
   - If `task-list.md` points to separate file: read that file

---

### Step 2: Load Task Details (1-2 min)

**Action**: Read the identified task file (or task section)

**Extract**:
- **Task name** and **priority level**
- **Orchestrator reference** (if exists)
- **Task list** (individual tasks/subtasks)
- **Estimated effort**
- **Dependencies** (blocked by other tasks?)
- **Completion criteria**

---

### Step 3: Verify Prerequisites (1 min)

**Check**:
1. **Dependencies met?** 
   - Are blocking tasks marked complete?
   - Are required files/data available?

2. **Orchestrator exists?**
   - If task references orchestrator, does it exist in `/prompts/`?
   - Should you follow orchestrator or work directly?

3. **Guidelines available?**
   - Are relevant guidelines in `/guidelines/` folder?
   - Do you need to create supporting documentation?

**Decision**:
- ✅ **Prerequisites met**: Proceed to Step 4
- ❌ **Prerequisites NOT met**: Document blocker, ask user for clarification, or select next task

---

### Step 4: Execute Task (Variable duration)

**Action**: Begin working on the identified task

**Approach**:
1. **If orchestrator exists**: Follow orchestrator phases methodically
2. **If no orchestrator**: Break task into logical subtasks and execute sequentially
3. **Apply guidelines**: Reference relevant guidelines from `/guidelines/` folder

**During Execution**:
- Use `think` tool to organize complex logic
- Update task progress as you complete subtasks
- Document decisions and changes
- Create reports for significant milestones

---

### Step 5: Update Task Status (2-3 min)

**Action**: Update task tracking files

**Updates**:
1. **Task file** (e.g., `/tasks/[task-name]-tasks.md`):
   - Mark completed subtasks with ✅
   - Update progress percentages
   - Add completion timestamps

2. **Master task list** (`/tasks/task-list.md`):
   - Update task status (In Progress → Complete)
   - Add completion date
   - Link to report (if generated)

3. **Guidelines.md**:
   - If task complete, add completion entry:
     ```markdown
     ## 🎉 **LATEST COMPLETION**: [Task Name] (YYYY-MM-DD)
     
     **Priority**: PX — [Category]
     **Status**: ✅ **COMPLETE**
     **Report**: `/reports/[report-name].md`
     
     [Brief summary of what was accomplished]
     ```

---

### Step 6: Generate Report (2-3 min)

**Action**: Create completion report (if task warrants it)

**Report Naming**: `/reports/[task-name]-[YYYY-MM-DD].md`

**Report Template**:
```markdown
# [Task Name] — Completion Report

**Date**: YYYY-MM-DD  
**Priority**: PX  
**Orchestrator**: `/prompts/[orchestrator].md` (if applicable)  
**Estimated Effort**: X hours  
**Actual Effort**: Y hours  
**Status**: ✅ Complete

## Summary

[2-3 sentence overview of what was accomplished]

## Changes Made

| Category | Files Changed | Impact |
|:---------|:-------------:|:-------|
| [Category 1] | X | [Description] |
| [Category 2] | Y | [Description] |

## Detailed Changes

### [Category 1]
- [Specific change 1]
- [Specific change 2]

### [Category 2]
- [Specific change 1]
- [Specific change 2]

## Files Modified

- `/path/to/file1.tsx` — [What changed]
- `/path/to/file2.ts` — [What changed]

## Production Readiness

✅ [Checklist item 1]  
✅ [Checklist item 2]  
✅ [Checklist item 3]  

## Next Steps

[What should be done next, or reference to next task]
```

**When to Create Reports**:
- ✅ Task took > 2 hours
- ✅ Task modified > 10 files
- ✅ Task is P0 or P1 priority
- ✅ Task required by orchestrator
- ❌ Minor updates (< 5 files, < 30 min)

---

### Step 7: Communicate Completion (1 min)

**Action**: Present summary to user

**Output Format**:
1. **Brief introduction** (1-2 sentences):
   - "Completed [Task Name]. Here's what was implemented:"

2. **Summary paragraph** (2-3 sentences):
   - Key accomplishments
   - Files changed count
   - Impact summary

3. **Optional bullet points** (2-3 max):
   - Critical changes or next steps

**Example**:
> Completed Link → SafeLink migration across all homepage components. Updated 13 files to replace react-router Link imports with SafeLink, eliminating React warnings from Figma inspector props. All homepage navigation now uses the safe link wrapper while maintaining full routing functionality.

---

## Task Selection Priority

If `/tasks/task-list.md` has multiple open tasks, select based on:

1. **Priority Level**: P0 > P1 > P2 > P3
2. **Status**: `🔄 Next` > `⏸️ In Progress` > `📋 Open` > `⏳ Pending`
3. **Dependencies**: Select tasks with no blockers first
4. **Logical Flow**: Select tasks that build on recently completed work

---

## Edge Cases

### No Open Tasks
- **Action**: Inform user, suggest running `/prompts/cleanup.md` or ask for next priority
- **Output**: "All tasks in `/tasks/task-list.md` are complete. Run cleanup to verify codebase health, or provide next task priority."

### Blocked Task
- **Action**: Document blocker, skip to next available task
- **Output**: "Task X is blocked by [dependency]. Proceeding with Task Y instead."

### Missing Orchestrator
- **Action**: Work directly on task, create simple subtask breakdown
- **Output**: "No orchestrator found. Breaking task into [N] subtasks and proceeding."

### Unclear Task Description
- **Action**: Use `ask_question` tool to clarify with user
- **Output**: Ask specific question about task scope, requirements, or priority

---

## Success Criteria

- ✅ Identified next logical task from `/tasks/task-list.md`
- ✅ Verified prerequisites and dependencies
- ✅ Executed task (or meaningful progress made)
- ✅ Updated task status in task files
- ✅ Generated report (if applicable)
- ✅ Updated `Guidelines.md` (if task complete)
- ✅ Communicated completion/progress to user

---

## Notes

- Can be triggered by typing "continue" (see `/guidelines/development/prompt-triggers.md`)
- Safe to run multiple times (will pick up next task each time)
- Always reads current state from `/tasks/task-list.md` (single source of truth)
- Works with or without orchestrators
- Respects task dependencies and priority levels
- Creates reports only when warranted (not for minor updates)
