# Cleanup Orchestrator

**Version**: 1.0.0  
**Last Updated**: 2026-03-13  
**Session Type**: Single-session comprehensive cleanup  
**Estimated Duration**: 20-30 minutes

## Purpose

Comprehensive codebase maintenance audit that cleans up the file system, validates routes and imports, updates documentation, and synchronizes dev tools data. This orchestrator runs as a **single session** with immediate execution.

## Critical Reminders

⚠️ **FIGMA MAKE ENVIRONMENT**: You are working in Figma Make, a browser-based React development environment. Do NOT instruct users to:
- Refresh their browser
- Clear browser cache
- Run terminal commands (npm, git, etc.)
- Restart development servers
- Check console errors (use application state instead)

✅ **DO**: Make all changes through file editing tools, verify imports programmatically, and update documentation in-place.

## Execution Phases

Execute all phases sequentially in a **single session**. Do not pause between phases.

---

### Phase 1: Root Folder Cleanup (5-8 min)

**Objective**: Remove obsolete reports, orphaned files, and organize root directory.

#### Tasks
1. **Audit Root Directory**
   - Read `/` directory listing
   - Identify files that don't belong in root:
     - Obsolete reports (check against `/reports/` for duplicates)
     - Temporary files (`.tmp`, `.bak`, etc.)
     - Legacy configuration files (superseded by current config)
     - Orphaned documentation files
   
2. **Protected Files** (DO NOT DELETE)
   - Read `/guidelines/development/protected-files.md` for complete list
   - Core files: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `pnpm-lock.yaml`
   - Documentation: `README.md`, `CHANGELOG.md`, `Guidelines.md`
   - Directories: `/src/`, `/public/`, `/guidelines/`, `/prompts/`, `/tasks/`, `/reports/`, `/scripts/`

3. **Execute Cleanup**
   - Delete obsolete files using `delete_tool`
   - Document deletions in cleanup report

4. **Verify Structure**
   - Confirm root folder contains only essential files
   - Verify all directories are organized

---

### Phase 2: Import Validation (5-8 min)

**Objective**: Detect and report broken imports across CSS, JS, and TS files.

#### Tasks
1. **CSS Import Validation**
   - Read `/src/main.tsx` to identify CSS import chain
   - For each CSS file, verify:
     - File exists at specified path
     - All `@import` statements reference valid files
     - No circular import dependencies
   - Search for orphaned CSS files (not imported anywhere)

2. **JavaScript/TypeScript Import Validation**
   - Search for import statements: `file_search` with pattern `^import .* from ['"]`
   - Verify each import path resolves correctly:
     - Relative imports (`./`, `../`) point to existing files
     - Alias imports (`@/`) resolve correctly
     - Package imports exist in `package.json`
   - Check for:
     - Broken relative paths
     - Missing file extensions where required
     - Typos in import paths

3. **Component Import Analysis**
   - Verify all components in `/src/app/components/` are imported somewhere
   - Flag unused components (imported nowhere, not in dev tools)
   - Check for circular dependencies

4. **Document Findings**
   - List all broken imports with file locations
   - List orphaned files
   - Add to cleanup report

---

### Phase 3: Route Verification & Additions (5-7 min)

**Objective**: Ensure all pages are registered in routes and detect missing routes.

#### Tasks
1. **Route Audit**
   - Read `/src/app/routes.tsx` to get all registered paths
   - Read `/src/app/pages/` directory recursively
   - Cross-reference: find page files without routes

2. **Missing Route Detection**
   - For each orphaned page file:
     - Determine logical URL path based on filename/location
     - Check if route should exist (production vs dev-only pages)
   - Verify dev tool pages are under `/ontwikkelaar/*` routes
   - Verify production pages have appropriate routes

3. **Route Registration**
   - Add missing routes to `/src/app/routes.tsx`
   - Follow existing patterns:
     - Production pages: direct routes
     - Dev pages: under `/ontwikkelaar/` namespace
     - Lazy-loaded routes for large pages
   - Preserve route groupings (dev tools, WooCommerce, etc.)

4. **Redirect Validation**
   - Verify all redirect targets exist
   - Check for redirect loops
   - Ensure legacy URL redirects are valid

5. **Update Route Count**
   - Count total routes (including nested children)
   - Document in cleanup report

---

### Phase 4: Documentation Updates (5-8 min)

**Objective**: Synchronize documentation with current codebase state.

#### Tasks
1. **Update CHANGELOG.md**
   - Add new entry for cleanup session:
     ```markdown
     ## [Unreleased]
     
     ### Changed
     - System maintenance: Root folder cleanup, import validation, route verification
     - Deleted X obsolete report files from root directory
     - Added X missing routes to routes.tsx
     - Fixed X broken imports
     
     ### Removed
     - [List specific files deleted]
     ```

2. **Update Guidelines.md**
   - Add completion entry at top:
     ```markdown
     ## 🎉 **LATEST COMPLETION**: System Cleanup (YYYY-MM-DD)
     
     **Priority**: P2 — Codebase Health
     **Status**: ✅ **COMPLETE**
     **Report**: `/reports/system-cleanup-YYYY-MM-DD.md`
     
     ### Cleanup Summary
     - Root Folder: X files deleted
     - Imports: X broken imports fixed, Y orphaned files identified
     - Routes: X routes added, Y total routes active
     - Documentation: CHANGELOG, Guidelines, Sitemap, DevTools updated
     ```

3. **Update Site Structure Documentation**
   - If new routes added, update relevant guideline files:
     - `/guidelines/development/file-organization.md`
     - Route-specific guidelines if applicable

---

### Phase 5: Task & Report Management (3-5 min)

**Objective**: Clean up completed tasks and organize reports.

#### Tasks
1. **Read Master Task List**
   - Open `/tasks/task-list.md`
   - Identify all task files referenced
   - Check status of each task file

2. **Archive Completed Tasks**
   - For each task file marked "✅ COMPLETE":
     - Verify associated report exists in `/reports/`
     - Delete task file from `/tasks/` folder
     - Keep reference in `/tasks/task-list.md` with link to report

3. **Clean Up Reports Folder**
   - Read `/reports/` directory
   - Organize reports by:
     - Date-based reports (keep)
     - Superseded reports (move to `/reports/archive/` or delete)
     - Duplicate reports (keep latest, delete others)
   - Verify all reports referenced in `Guidelines.md` exist

4. **Update Task List Status**
   - Update `/tasks/task-list.md`:
     - Mark completed tasks with ✅ and report link
     - Update "Next Priority" section
     - Remove references to deleted task files
     - Add estimated completion dates

5. **Protected Reports** (DO NOT DELETE)
   - Latest completion reports referenced in `Guidelines.md`
   - Master audit reports (theme alignment, system stability, etc.)
   - Production readiness reports

---

### Phase 6: Dev Tools Data Synchronization (5-7 min)

**Objective**: Update dev tool browsers with accurate counts and data from codebase.

#### Tasks
1. **Pattern Browser**
   - Count patterns in `/die-papier-theme/patterns/`
   - Update comment in `PatternBrowser.tsx` with accurate count
   - Verify `patternBrowserData.ts` has all patterns listed
   - Check for duplicate IDs

2. **Template Browser**
   - Count templates in `/die-papier-theme/templates/`
   - Update comment in `TemplateBrowser.tsx`
   - Verify `templateBrowserData.ts` accuracy

3. **Template Part Browser**
   - Count parts in `/die-papier-theme/parts/`
   - Update `templatePartBrowserData.ts`
   - Verify area categorization matches `/die-papier-theme/inc/parts.php`

4. **Block Style Browser**
   - Count block style variations in `/die-papier-theme/styles/blocks/`
   - Update `blockStyleBrowserData.ts`
   - Verify block type categorization

5. **Section Styles Browser**
   - Count section styles in `/die-papier-theme/styles/sections/`
   - Update `sectionStylesData.ts`
   - Verify active vs deprecated styles

6. **Blocks Browser**
   - Update block counts in `blockBrowserData.ts`:
     - React components count
     - WordPress core blocks count
     - WooCommerce blocks count
     - Third-party blocks count

7. **Icon Browser**
   - Verify icon count matches Lucide React library
   - Update any outdated references

8. **Update Sitemap Page**
   - Read current route structure
   - Update `/src/app/pages/Sitemap.tsx` with:
     - Accurate route count
     - New routes added in Phase 3
     - Correct categorization (production vs dev)

---

### Phase 7: Final Verification & Report (2-3 min)

**Objective**: Verify all changes and generate cleanup report.

#### Tasks
1. **Verification Checklist**
   - ✅ Root folder contains only essential files
   - ✅ Zero broken CSS imports
   - ✅ Zero broken JS/TS imports
   - ✅ All pages have routes
   - ✅ No redirect loops
   - ✅ CHANGELOG.md updated
   - ✅ Guidelines.md updated
   - ✅ Completed tasks archived
   - ✅ Dev tools data synchronized
   - ✅ Sitemap page updated

2. **Generate Cleanup Report**
   - Create `/reports/system-cleanup-YYYY-MM-DD.md`:
     ```markdown
     # System Cleanup Report — YYYY-MM-DD
     
     **Orchestrator**: `/prompts/cleanup.md` v1.0.0
     **Execution Time**: X minutes
     **Status**: ✅ Complete
     
     ## Summary
     
     | Category | Changes | Status |
     |:---------|:-------:|:------:|
     | Root Folder | X files deleted | ✅ |
     | CSS Imports | X verified, Y broken | ✅ |
     | JS/TS Imports | X verified, Y broken | ✅ |
     | Routes | X added, Y total | ✅ |
     | Tasks Archived | X files | ✅ |
     | Reports Cleaned | X files | ✅ |
     | Dev Tools Synced | 8 browsers | ✅ |
     | Documentation | 3 files updated | ✅ |
     
     ## Detailed Changes
     
     ### Root Folder Cleanup
     - Deleted: [list files]
     - Reason: [why each was deleted]
     
     ### Import Validation
     - Broken CSS imports: [list or "None"]
     - Broken JS/TS imports: [list or "None"]
     - Orphaned files: [list or "None"]
     
     ### Routes Added
     - [List new routes with paths]
     - Total routes: X
     
     ### Tasks & Reports
     - Tasks archived: [list]
     - Reports cleaned: [list]
     
     ### Dev Tools Updates
     - Pattern Browser: X patterns
     - Template Browser: X templates
     - Template Part Browser: X parts
     - Block Style Browser: X variations
     - Section Styles Browser: X styles
     - Blocks Browser: X blocks
     - Sitemap: X total routes
     
     ## Production Readiness
     
     ✅ File system organized
     ✅ Zero broken imports
     ✅ All routes registered
     ✅ Documentation current
     ✅ Dev tools synchronized
     
     **Next Steps**: Run `/prompts/continue.md` to proceed with next task list.
     ```

3. **Summary Output**
   - Present cleanup summary to user
   - Highlight any issues requiring manual attention
   - Confirm production readiness status

---

## Output Format

Present results as:

1. **Brief introduction** (1-2 sentences): "Completed comprehensive system cleanup audit. Here's what was updated:"

2. **Use tools to execute all phases** (no pausing between phases)

3. **Final summary** (1 paragraph + bullet points):
   - "Cleaned up X files from root directory, verified Y imports (Z broken), added W routes, archived V completed tasks, and synchronized all 8 dev tool browsers. Full details in cleanup report."
   - Optional 2-3 bullet points for critical findings

---

## Success Criteria

- ✅ All 7 phases completed in single session
- ✅ Root folder contains only essential files
- ✅ Zero broken imports (or documented for manual fix)
- ✅ All pages have routes registered
- ✅ CHANGELOG.md and Guidelines.md updated
- ✅ Completed tasks archived, reports organized
- ✅ Dev tools data 100% accurate
- ✅ Cleanup report generated
- ✅ Production readiness confirmed

---

## Notes

- This orchestrator is designed for **regular maintenance** (weekly/bi-weekly)
- Can be triggered by typing "cleanup" (see `/guidelines/development/prompt-triggers.md`)
- Always creates timestamped report for audit trail
- Does not modify production code, only documentation and organization
- Safe to run multiple times (idempotent operations)
