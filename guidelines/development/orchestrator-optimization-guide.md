# Orchestrator & Prompt System Optimization Guide

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Document optimization strategies for the prompt trigger and orchestrator system

## Overview

This guide explains the optimization strategies implemented in the NovaNews prompt trigger system, including design decisions, benefits, and recommendations for future enhancements.

---

## System Architecture

### Three-Layer Structure

```
User Input (Trigger Words)
    ↓
Guidelines.md (Quick Reference)
    ↓
Prompt Triggers Guideline (Recognition & Routing)
    ↓
Orchestrator Prompts (Detailed Workflows)
    ↓
Supporting Guidelines (Conventions & Rules)
```

---

## Implemented Optimizations

### 1. Trigger Word System

**Location**: `/guidelines/development/prompt-triggers.md`

**Benefits**:
- ✅ **Instant execution** — No need to explain requirements
- ✅ **Consistency** — Same workflow every time
- ✅ **Reduced cognitive load** — User types one word instead of paragraph
- ✅ **Self-documenting** — Triggers listed in Guidelines.md
- ✅ **Scalable** — Easy to add new triggers

**Implementation**:
```
User types: "cleanup"
AI recognizes trigger
AI executes: /prompts/cleanup.md (all 7 phases)
AI presents: Summary + cleanup report
```

**Trigger Recognition Patterns**:
- Case-insensitive matching (`cleanup` = `CLEANUP`)
- Politeness variations (`cleanup please`, `run cleanup`)
- Combined triggers (`cleanup and continue`)

---

### 2. Single-Session Orchestrators

**Example**: `/prompts/cleanup.md`

**Optimization**: All phases execute in ONE session (no pausing between phases)

**Benefits**:
- ✅ **Speed** — 20-30 min vs 2-3 hours with pauses
- ✅ **Completeness** — No risk of forgetting later phases
- ✅ **Atomicity** — Either all phases complete or none
- ✅ **User experience** — Fire and forget, come back to results

**Design Pattern**:
```markdown
## Execution Phases

Execute all phases sequentially in a **single session**. Do not pause between phases.

### Phase 1: [Task] (5-8 min)
[detailed steps]

### Phase 2: [Task] (5-8 min)
[detailed steps]

...

### Phase 7: Final Verification (2-3 min)
[detailed steps]
```

---

### 3. Standardized Report Naming

**Location**: `/guidelines/development/report-conventions.md`

**Format**: `/reports/[task-name]-[YYYY-MM-DD].md`

**Benefits**:
- ✅ **Predictable** — AI and users can locate reports easily
- ✅ **Chronological** — Date-based sorting works naturally
- ✅ **Searchable** — Consistent naming enables grep/search
- ✅ **Self-explanatory** — Name describes content

**Examples**:
```
/reports/system-cleanup-2026-03-13.md
/reports/link-safemigration-complete-2026-03-13.md
/reports/novanews-brand-migration-complete-2026-03-11.md
```

**Special Types**:
```
[task-name]-audit-[date].md          # Audits
[task-name]-phase-[N]-[date].md      # Phase reports
[task-name]-complete-[date].md       # Final reports
```

---

### 4. Task Lifecycle Management

**Location**: `/guidelines/development/task-management.md`

**Optimization**: Single source of truth (`/tasks/task-list.md`) + individual task files

**Benefits**:
- ✅ **No confusion** — One master file shows all tasks
- ✅ **Detailed breakdowns** — Individual files have subtasks
- ✅ **Easy cleanup** — Archive completed tasks > 3 months
- ✅ **Progress tracking** — Status updates in one place

**Architecture**:
```
/tasks/
├── task-list.md              # MASTER (never delete)
├── active-task-1.md         # Current work
├── active-task-2.md         # Upcoming work
└── archive/
    └── 2026/
        └── old-task.md      # Historical reference
```

**Status Flow**:
```
📋 Open → 🔄 Next → ⏸️ In Progress → ✅ Complete → Archive
```

---

### 5. Protected Files System

**Location**: `/guidelines/development/protected-files.md`

**Optimization**: Explicit list of never-delete files prevents accidents

**Benefits**:
- ✅ **Safety** — No accidental deletion of critical files
- ✅ **Automation** — Cleanup scripts can check this list
- ✅ **Documentation** — Clear which files are essential
- ✅ **Recovery** — If deleted, this list guides restoration

**Categories**:
- Configuration files (package.json, tsconfig.json, etc.)
- Documentation files (README.md, CHANGELOG.md, Guidelines.md)
- Core directories (/src/, /public/, /guidelines/, etc.)
- System components (ImageWithFallback, SafeLink, etc.)
- Dev tools (30+ pages, 18+ components, 9+ data files)
- Active reports (< 3 months old)
- Master task list

---

### 6. Figma Make Environment Awareness

**Implemented Across All Orchestrators**

**Critical Reminders**:
```markdown
⚠️ **FIGMA MAKE ENVIRONMENT**: You are working in Figma Make, a browser-based React development environment. Do NOT instruct users to:
- Refresh their browser
- Clear browser cache
- Run terminal commands (npm, git, etc.)
- Restart development servers
- Check console errors

✅ **DO**: Make all changes through file editing tools, verify imports programmatically, and update documentation in-place.
```

**Benefits**:
- ✅ **No confusion** — AI doesn't suggest impossible actions
- ✅ **Better UX** — User doesn't get frustrated with invalid instructions
- ✅ **Faster resolution** — AI uses correct tools immediately

---

## Advanced Optimization Recommendations

### 1. Trigger Aliases (Future Enhancement)

**Concept**: Multiple trigger words for same orchestrator

**Example**:
```
cleanup = clean = tidy = organize
continue = next = resume = proceed
```

**Implementation**:
```markdown
### `cleanup` (aliases: `clean`, `tidy`, `organize`)

**Activates**: `/prompts/cleanup.md`
```

**Benefits**:
- More natural language interaction
- Accommodates different user preferences
- Reduces need for exact keyword recall

---

### 2. Parameterized Triggers (Future Enhancement)

**Concept**: Triggers with optional parameters

**Example**:
```
cleanup --quick          # Skip dev tools sync
cleanup --deep           # Include archived files audit
continue --priority=P0   # Only P0 tasks
continue --task=X        # Specific task by name
```

**Implementation**:
```markdown
### `cleanup [--quick | --deep]`

**Default**: Standard 7-phase cleanup
**--quick**: Phases 1-4 only (skip task/report management, dev tools sync)
**--deep**: All 7 phases + archive audit + orphaned file scan
```

**Benefits**:
- Flexibility for different scenarios
- Speed vs thoroughness tradeoff
- Power user options

---

### 3. Orchestrator Chaining (Future Enhancement)

**Concept**: Define sequences of orchestrators

**Example**:
```
pre-deploy = cleanup + continue + build + test
```

**Implementation**:
```markdown
### `pre-deploy`

**Activates**: Orchestrator chain
1. `/prompts/cleanup.md`
2. `/prompts/continue.md` (finish all P0/P1 tasks)
3. `/prompts/build-verification.md`
4. `/prompts/test-suite.md`
```

**Benefits**:
- Complex workflows in one command
- Repeatable deployment processes
- Reduced human error

---

### 4. Status Persistence (Future Enhancement)

**Concept**: Remember where you left off between sessions

**Example**:
```
User (Session 1): continue
AI: Working on task X, completed 15/20 subtasks
[User leaves]

User (Session 2): continue
AI: Resuming task X at subtask 16/20
```

**Implementation**:
- Store current task state in `/tasks/.current-session.json`
- Cleanup orchestrator updates this file
- Continue orchestrator reads it first

**Benefits**:
- Seamless session continuity
- No lost progress
- Automatic context restoration

---

### 5. Interactive Orchestrators (Future Enhancement)

**Concept**: Orchestrators that ask questions during execution

**Example**:
```
cleanup
  Phase 1: Root folder cleanup
    Found 5 old reports. Archive or delete?
      [A] Archive all
      [D] Delete all
      [R] Review individually
```

**Implementation**:
- Use `ask_question` tool during orchestrator execution
- Provide sensible defaults for non-interactive mode
- Document decision points in orchestrator

**Benefits**:
- User control for ambiguous situations
- Learn from user decisions (future AI training)
- Safety for destructive operations

---

### 6. Orchestrator Templates (Current)

**Concept**: Reusable orchestrator structure for new workflows

**Template**: `/prompts/_template-orchestrator.md`

```markdown
# [Orchestrator Name]

**Version**: 1.0.0
**Last Updated**: YYYY-MM-DD
**Session Type**: Single-session | Multi-session
**Estimated Duration**: X-Y minutes

## Purpose

[1-2 sentence description]

## Critical Reminders

⚠️ **FIGMA MAKE ENVIRONMENT**: [standard reminder]

## Execution Phases

### Phase 1: [Name] (X-Y min)
**Objective**: [goal]
**Tasks**: [list]

### Phase 2: [Name] (X-Y min)
...

## Output Format

[How to present results]

## Success Criteria

- ✅ [criterion 1]
- ✅ [criterion 2]
```

**Benefits**:
- Faster orchestrator creation
- Consistent structure
- Built-in best practices

---

## Best Practices for Orchestrator Design

### 1. Granular Time Estimates

✅ **Good**: "Phase 1: Root Cleanup (5-8 min)"  
❌ **Bad**: "Phase 1: Cleanup (unknown time)"

**Benefit**: User knows what to expect, can plan sessions

---

### 2. Clear Success Criteria

✅ **Good**: "Zero broken imports detected"  
❌ **Bad**: "Imports validated"

**Benefit**: Objective measurement of completion

---

### 3. Atomic Phases

✅ **Good**: Phase completes one logical unit (e.g., "Root Folder Cleanup")  
❌ **Bad**: Phase does multiple unrelated tasks (e.g., "Cleanup and Documentation")

**Benefit**: Easier to debug, pause/resume, or skip phases

---

### 4. Explicit File References

✅ **Good**: "Read `/tasks/task-list.md` to identify next priority"  
❌ **Bad**: "Check task list for next priority"

**Benefit**: No ambiguity, AI knows exact file to read

---

### 5. Protective Checks

✅ **Good**: "Read `/guidelines/development/protected-files.md` before deletion"  
❌ **Bad**: "Delete old files"

**Benefit**: Prevents accidental deletion of critical files

---

### 6. Output Format Specification

✅ **Good**: "Present 1 paragraph summary + 2-3 bullet points"  
❌ **Bad**: "Present summary"

**Benefit**: Consistent, concise user communication

---

## Measuring Orchestrator Effectiveness

### Metrics

1. **Execution Time**
   - Estimated vs actual
   - Goal: ±20% accuracy

2. **Completion Rate**
   - Tasks completed vs skipped
   - Goal: >95% completion

3. **Error Rate**
   - Phases that fail or require retries
   - Goal: <5% error rate

4. **User Satisfaction**
   - Did orchestrator accomplish goal?
   - Goal: 100% satisfaction

5. **Repeat Usage**
   - How often is orchestrator triggered?
   - Goal: Regular usage (indicates value)

---

## Future Enhancements Roadmap

### Short Term (1-3 months)

1. **Trigger aliases** — Multiple words for same orchestrator
2. **Orchestrator template** — Reusable structure for new workflows
3. **Interactive mode** — Ask questions during execution for ambiguous situations

### Medium Term (3-6 months)

4. **Parameterized triggers** — `cleanup --quick`, `continue --priority=P0`
5. **Status persistence** — Remember where you left off between sessions
6. **Orchestrator metrics** — Track execution time, completion rate, errors

### Long Term (6-12 months)

7. **Orchestrator chaining** — `pre-deploy = cleanup + continue + build + test`
8. **Smart scheduling** — "Run cleanup every Friday at 5pm"
9. **Orchestrator marketplace** — Share orchestrators across projects
10. **AI learning** — Orchestrators improve based on usage patterns

---

## Related Files

- `/prompts/cleanup.md` — Cleanup orchestrator
- `/prompts/continue.md` — Continue orchestrator
- `/guidelines/development/prompt-triggers.md` — Trigger system documentation
- `/guidelines/development/report-conventions.md` — Report naming and lifecycle
- `/guidelines/development/task-management.md` — Task lifecycle
- `/guidelines/development/protected-files.md` — Protected files list

---

## Contributing New Orchestrators

### Checklist

Before creating a new orchestrator:

- [ ] Orchestrator has clear, single purpose
- [ ] Estimated duration is reasonable (< 4 hours ideal)
- [ ] All phases are atomic and well-defined
- [ ] Success criteria are objective and measurable
- [ ] Output format is specified
- [ ] Figma Make environment reminder included
- [ ] Protected files check included (if deleting files)
- [ ] Related files section included
- [ ] Trigger word added to `/guidelines/development/prompt-triggers.md`
- [ ] Reference added to `/guidelines/Guidelines.md`

### Naming Conventions

- Filename: `/prompts/[orchestrator-name].md` (kebab-case)
- Trigger word: Short, memorable, action-oriented (verb)
- Title: `# [Orchestrator Name]` (Title Case)

### Testing

Before deploying new orchestrator:

1. Test with real data (not mock scenarios)
2. Verify all file paths are correct
3. Confirm time estimates are realistic
4. Check output format is clear and concise
5. Verify trigger word doesn't conflict with existing triggers

---

## Conclusion

The NovaNews prompt trigger and orchestrator system provides a powerful, scalable framework for automating repetitive workflows. By following these optimization strategies and best practices, you can create efficient, reliable orchestrators that improve developer productivity and codebase quality.

**Key Takeaways**:
- ✅ Trigger words enable instant execution
- ✅ Single-session orchestrators maximize speed
- ✅ Standardized conventions improve predictability
- ✅ Protected files system prevents accidents
- ✅ Figma Make awareness ensures correct tool usage
- ✅ Future enhancements will add more flexibility and intelligence
