# Guidelines Templates — Usage Guide

**Version**: 1.0.0  
**Created**: 2026-03-13  
**Purpose**: Standardize documentation structure across all guideline types

---

## Overview

The `/guidelines/_templates/` folder contains standardized templates for creating consistent, high-quality documentation. Each template provides a predefined structure with clear sections, ensuring all necessary information is captured.

---

## Available Templates

### 1. General Guidelines Template

**File**: `/guidelines/_templates/general-guideline-template.md`  
**Use for**: Process documentation, best practices, conventions

**Structure**:
- Overview
- Purpose & Scope
- Key Concepts
- Guidelines & Rules
- Examples
- Related Files
- Version History

---

### 2. Design Token Guideline Template

**File**: `/guidelines/_templates/design-token-template.md`  
**Use for**: All design token documentation (colors, typography, spacing, etc.)

**Structure**:
- Token Overview
- Token Definitions (with CSS variables)
- Usage Guidelines
- Dark Mode Variants
- React/Tailwind Mapping
- WordPress Preset Alignment
- Examples
- Related Tokens

**Required for**:
- Colors, Typography, Spacing, Shadows, Borders, Radii
- Buttons, Forms, Icons, Navigation
- Animations, Responsive breakpoints

---

### 3. Component Guideline Template

**File**: `/guidelines/_templates/component-guideline-template.md`  
**Use for**: React components, WordPress blocks, UI patterns

**Structure**:
- Component Overview
- Props/Attributes
- Usage Examples
- Design Tokens Used
- Accessibility Considerations
- WordPress Block Mapping (if applicable)
- Related Components

---

### 4. Pattern Guideline Template

**File**: `/guidelines/_templates/pattern-guideline-template.md`  
**Use for**: WordPress block patterns

**Structure**:
- Pattern Overview
- Block Composition
- Template Usage
- Variations
- Content Guidelines
- Related Patterns

---

### 5. Template Guideline Template

**File**: `/guidelines/_templates/template-guideline-template.md`  
**Use for**: WordPress FSE templates

**Structure**:
- Template Overview
- Template Hierarchy
- Parts Used
- Patterns Included
- React Page Mapping
- Customization Options

---

### 6. Report Template

**File**: `/guidelines/_templates/report-template.md`  
**Use for**: Audit reports, completion reports, status reports

**Structure**:
- Executive Summary
- Changes Made
- Metrics & Statistics
- Files Modified
- Verification Results
- Next Steps
- Related Files

---

### 7. Task List Template

**File**: `/guidelines/_templates/task-list-template.md`  
**Use for**: Actionable task lists extracted from reports or planning documents

**Structure**:
- Task Overview
- Priority & Status
- Individual Tasks (with acceptance criteria)
- Blockers
- Estimated Effort
- Related Reports

---

### 8. Orchestrator Prompt Template

**File**: `/guidelines/_templates/orchestrator-template.md`  
**Use for**: Multi-phase orchestrator prompts

**Structure**:
- Overview & Purpose
- Execution Phases (detailed)
- Environment Reminders
- Protected Files
- Related Guidelines
- Success Criteria
- Invocation Instructions

---

### 9. Strategy Guideline Template

**File**: `/guidelines/_templates/strategy-guideline-template.md`  
**Use for**: Migration strategies, integration strategies, architectural decisions

**Structure**:
- Strategy Overview
- Problem Statement
- Proposed Solution
- Implementation Steps
- Trade-offs & Considerations
- Success Metrics
- Related Guidelines

---

## How to Use Templates

### Step 1: Choose Template

Select the appropriate template based on what you're documenting:
- **Design system elements** → design-token-template.md
- **React/WordPress components** → component-guideline-template.md
- **Process or convention** → general-guideline-template.md
- **Audit or completion** → report-template.md
- **Work items** → task-list-template.md
- **Automation workflow** → orchestrator-template.md

### Step 2: Copy Template

Copy the template file content:
```bash
# Example
cp /guidelines/_templates/design-token-template.md /guidelines/design-tokens/new-token.md
```

### Step 3: Fill In Sections

Replace placeholder text with actual content:
- Update title and metadata (Version, Created, Purpose)
- Fill in all required sections
- Remove sections that don't apply (mark as "N/A" if keeping structure)
- Add examples specific to your documentation

### Step 4: Cross-Reference

Link to related files:
- Other guidelines
- Component files
- WordPress theme files
- React components
- Task lists or reports

### Step 5: Review Checklist

Before committing, verify:
- [ ] All required sections filled in
- [ ] Version number and date added
- [ ] Purpose statement clear
- [ ] Examples provided where needed
- [ ] Related files linked
- [ ] No placeholder text remaining
- [ ] Markdown formatting correct

---

## Template Naming Conventions

### Guideline Files
- **Format**: `{topic}-guideline.md` or `{topic}.md`
- **Examples**: `colors.md`, `typography.md`, `button-component.md`

### Design Token Files
- **Format**: `{token-category}.md`
- **Examples**: `colors.md`, `spacing.md`, `shadows.md`

### Component Guidelines
- **Format**: `{component-name}.md`
- **Examples**: `button.md`, `card.md`, `hero-slider.md`

### Reports
- **Format**: `{report-type}-{YYYY-MM-DD}.md` or `{descriptive-name}-{YYYY-MM-DD}.md`
- **Examples**: `css-audit-2026-03-13.md`, `system-cleanup-2026-03-13.md`

### Task Lists
- **Format**: `{category}-tasks.md`
- **Examples**: `css-cleanup-tasks.md`, `migration-tasks.md`

### Orchestrators
- **Format**: `{workflow-name}.md` or `{workflow-name}-orchestrator.md`
- **Examples**: `cleanup.md`, `reports-to-tasks-orchestrator.md`

---

## Required vs Optional Sections

### Always Required
- Title with clear name
- Version, Created date, Purpose
- Overview or Summary section
- At least one example
- Related Files section

### Optional (Depends on Type)
- Version History (for frequently updated docs)
- Migration Path (for deprecated features)
- Troubleshooting (for complex systems)
- Performance Considerations (for optimization docs)
- Accessibility Notes (for UI components)

---

## When to Create New Template

Create a new template when:
1. You're documenting a **new type** of content repeatedly
2. Existing templates don't fit the structure needed
3. A pattern emerges across 3+ similar documents
4. Consistency is critical for that documentation type

**Process**:
1. Identify common structure across similar docs
2. Create template in `/guidelines/_templates/`
3. Update this file (`_templates.md`) with new template description
4. Use template for future documentation of that type

---

## Related Files

- `/guidelines/_templates/general-guideline-template.md`
- `/guidelines/_templates/design-token-template.md`
- `/guidelines/_templates/component-guideline-template.md`
- `/guidelines/_templates/pattern-guideline-template.md`
- `/guidelines/_templates/template-guideline-template.md`
- `/guidelines/_templates/report-template.md`
- `/guidelines/_templates/task-list-template.md`
- `/guidelines/_templates/orchestrator-template.md`
- `/guidelines/_templates/strategy-guideline-template.md`
- `/guidelines/development/file-organization.md` — File placement rules

---

## Version History

- **v1.0.0** (2026-03-13) — Initial template system creation with 9 templates
