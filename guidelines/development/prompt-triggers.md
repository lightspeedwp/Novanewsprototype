# Prompt Trigger System

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Define trigger words that activate specific orchestrator prompts

## Overview

The NovaNews project uses **trigger words** to quickly activate orchestrator prompts. When a user types a trigger word, the AI should immediately recognize it and execute the corresponding orchestrator workflow.

---

## Active Triggers

### `cleanup`

**Activates**: `/prompts/cleanup.md`

**Recognition Pattern**:
- User message contains only: `cleanup`, `clean up`, `cleanup please`, or `run cleanup`
- User message starts with: `cleanup:`, `CLEANUP`, or `@cleanup`

**Action**:
1. Acknowledge: "Running cleanup orchestrator..."
2. Execute all 7 phases from `/prompts/cleanup.md` in single session
3. Generate cleanup report
4. Present summary

**Example User Input**:
```
cleanup
```
```
run cleanup
```
```
CLEANUP
```

---

### `continue`

**Activates**: `/prompts/continue.md`

**Recognition Pattern**:
- User message contains only: `continue`, `next`, `continue please`, or `next task`
- User message starts with: `continue:`, `CONTINUE`, or `@continue`

**Action**:
1. Read `/tasks/task-list.md`
2. Identify next logical task
3. Execute task workflow per `/prompts/continue.md`
4. Update status and generate report if needed
5. Present completion summary

**Example User Input**:
```
continue
```
```
next task
```
```
CONTINUE
```

---

### `cleanup + continue`

**Combined Workflow**: Run cleanup first, then continue with next task

**Recognition Pattern**:
- User message contains: `cleanup and continue`, `cleanup then continue`, or `cleanup + continue`

**Action**:
1. Execute `/prompts/cleanup.md` (all 7 phases)
2. Present cleanup summary
3. Immediately execute `/prompts/continue.md` (task workflow)
4. Present task completion summary

**Example User Input**:
```
cleanup and continue
```
```
cleanup then continue
```
```
cleanup + continue
```

---

### `process reports`

**Activates**: `/prompts/reports-to-tasks-orchestrator.md`

**Recognition Pattern**:
- User message contains: `process reports`, `reports to tasks`, `sync reports`, or `audit reports`
- User message starts with: `@reports`, `REPORTS`, or `process:`

**Action**:
1. Acknowledge: "Processing reports folder..."
2. Execute all 7 phases from `/prompts/reports-to-tasks-orchestrator.md` in single session
3. Review reports > 7 days old for completion
4. Extract tasks from incomplete reports
5. Create/update task lists in `/tasks/`
6. Synchronize master task list
7. Generate final report

**Example User Input**:
```
process reports
```
```
reports to tasks
```
```
sync reports
```
```
PROCESS REPORTS
```

**Duration**: 60-90 minutes (comprehensive audit + task extraction)

---

## Trigger Recognition Guidelines

### For AI Assistants

When you receive a user message:

1. **Check for exact triggers** (case-insensitive):
   - `cleanup`, `clean up`, `CLEANUP`
   - `continue`, `next`, `CONTINUE`
   - `cleanup and continue`, `cleanup then continue`

2. **If trigger detected**:
   - Do NOT ask clarifying questions
   - Do NOT explain what you'll do (unless first time with user)
   - Immediately begin executing the orchestrator
   - Follow orchestrator phases exactly as written

3. **If trigger + additional context**:
   - Example: "cleanup and then fix the homepage"
   - Execute trigger workflow first
   - Then address additional request

4. **If ambiguous**:
   - Example: "can you help me continue?"
   - Use `ask_question` tool to confirm: "Do you want me to run the continue orchestrator to work on the next task?"

---

## Creating New Triggers

To add a new trigger word:

1. **Create orchestrator prompt** in `/prompts/[name].md`
2. **Document trigger** in this file under "Active Triggers"
3. **Update `/tasks/task-list.md`** if trigger relates to recurring workflow
4. **Test trigger** by typing it and verifying AI response

### Trigger Naming Conventions

- **Short and memorable**: 1-2 words max
- **Action-oriented**: Use verbs (`cleanup`, `continue`, `audit`, `build`)
- **Unambiguous**: Avoid words used in normal conversation
- **Consistent casing**: Document both lowercase and UPPERCASE variants

---

## Benefits of Trigger System

✅ **Speed**: No need to explain what you want, just type trigger word  
✅ **Consistency**: Same workflow executed every time  
✅ **Documentation**: Orchestrators provide detailed steps  
✅ **Efficiency**: Reduces context switching and explanation overhead  
✅ **Scalability**: Easy to add new triggers as project evolves  

---

## Related Files

- `/prompts/cleanup.md` — Cleanup orchestrator (triggered by `cleanup`)
- `/prompts/continue.md` — Continue orchestrator (triggered by `continue`)
- `/guidelines/development/report-conventions.md` — Report naming and structure guidelines
- `/guidelines/development/task-management.md` — Task lifecycle and cleanup procedures
- `/guidelines/development/protected-files.md` — Files that must never be deleted

---

## Examples in Practice

### Example 1: Daily Workflow

**User**: `cleanup`

**AI Response**:
> Running cleanup orchestrator. Auditing root folder, validating imports, verifying routes, updating documentation, and synchronizing dev tools...  
> _(executes 7 phases)_  
> Cleaned up 3 files from root directory, verified 452 imports (0 broken), confirmed 229 routes active, archived 2 completed tasks, and synchronized all 8 dev tool browsers. Full details in `/reports/system-cleanup-2026-03-13.md`.

---

### Example 2: Continuing Work

**User**: `continue`

**AI Response**:
> Reading task list... Next task identified: Link → SafeLink Migration (P1). Proceeding with migration across remaining 80 files...  
> _(executes task)_  
> Completed Link → SafeLink migration. Updated 80 files across 6 directories, eliminating all React warnings from Figma inspector props. Migration is now 100% complete with all navigation using SafeLink wrapper.

---

### Example 3: Combined Workflow

**User**: `cleanup and continue`

**AI Response**:
> Running cleanup orchestrator first...  
> _(executes cleanup)_  
> Cleanup complete. Proceeding with next task...  
> _(executes continue)_  
> Completed system cleanup and Link → SafeLink migration. See reports for details.

---

## Notes

- Triggers are **case-insensitive** (`cleanup` = `CLEANUP` = `Cleanup`)
- Triggers can include **politeness words** (`cleanup please`, `continue thanks`)
- Multiple triggers in one message execute **sequentially** (cleanup → continue)
- If user types trigger by mistake, they can interrupt with new message
- Triggers work in **Figma Make environment only** (browser-based, no terminal access)