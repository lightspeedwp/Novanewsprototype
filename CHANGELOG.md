# Changelog

All notable changes to the NovaNews (formerly Die Papier) project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Comprehensive Translations Update (2026-03-14) — 34 new translation keys for category pages and common UI
- Category page translations (17 EN + 17 AF) — unique descriptions for all 7 categories
- Common UI translations (previous, next, page, of, by, in, on) — pagination and metadata labels
- Category hero section translations — "Latest from {category}", "Popular now"
- SEO-optimized category meta descriptions in English and Afrikaans
- Route Verification & Navigation Fixes (2026-03-14) — comprehensive route verification across all pages
- Footer legal menu translation keys (5 EN + 5 AF) — Legal, Cookie Policy, AI Policy, Comment Policy, Returns Policy
- Footer and Mobile Menu Navigation Expansion (2026-03-14) — comprehensive link coverage for improved UX
- Footer expanded from 4 to 5 columns with complete site navigation (Categories, Content, Services, Nova News, Legal)
- Mobile menu expanded with Weather and Verkeer links in secondary navigation (11 total links)
- Sitemap link added to bottom footer row (legal links section) for easy access
- Legal footer section now includes 6 policy links (Privacy, Terms, Cookie, AI, Comment, Returns)
- Reports-to-Tasks Orchestrator created (2026-03-13) — automated report processing and task extraction
- Process reports trigger (`process reports`, `reports to tasks`) — 7-phase orchestrator
- Report cleanup automation — systematically reviews reports > 7 days old
- Task extraction system — automatically creates/updates task lists from reports
- Master task list synchronization — auto-updates completion statuses
- Prompt Trigger System created (2026-03-13) — two orchestrators (`cleanup`, `continue`) with supporting guidelines
- Cleanup orchestrator (7 phases, single-session) — automated system maintenance
- Continue orchestrator (task workflow) — automated task continuation from master task list
- Trigger word recognition system — type `cleanup` or `continue` to activate workflows
- Report conventions guideline — standardized naming, lifecycle, templates
- Task management guideline — master task list structure, status tracking, archival
- Protected files guideline — 200+ files safeguarded from accidental deletion
- Orchestrator optimization guide — best practices and future enhancement roadmap
- System Maintenance & Cleanup cycle completed (2026-03-13) — comprehensive codebase health verification
- Homepage Sharp Corners implementation — all 48 rounded class instances removed from 13 homepage components
- Comprehensive sitemap update with 92+ static pages, 8 CPT routes, and complete content inventory
- Die Papier → Nova News Branding Audit initiated (110+ instances identified across 28 files)
- Task list archival system with `/tasks/archived/` directory
- Reports archival system with `/reports/archived/` directory
- Master task list comprehensive update (2026-03-12)

### Changed

- Language toggle button styling updated with light mode support (navy text, white background, improved visibility)
- Category page SEO meta descriptions now unique for all 7 categories (EN + AF)
- Footer navigation now includes all important site links organized into 5 logical columns
- Mobile menu secondary section expanded from 9 to 11 links with icons for all items
- Footer legal links updated to include sitemap as the last item
- NovaNews homepage design now features sharp 90-degree corners throughout (matches Figma mockup)
- All homepage cards, buttons, badges, and navigation elements converted from rounded to sharp corners
- Hero.tsx, Poll.tsx, NewsCard.tsx, MultimediaSection.tsx, ObituariesSection.tsx, ArchiveSection.tsx, CompetitionsSection.tsx, EventsSection.tsx, HeroSlider.tsx, SponsoredInFeed.tsx, and 3 sidebar components updated
- Home.tsx QuoteSlider component updated to sharp corners
- Sitemap data file updated with NovaNews branding and comprehensive page listings
- Sitemap page header updated from "Die Papier" to "Nova News"
- SITEMAP_PAGES expanded from 70 to 92+ pages
- SITEMAP_CPTS enhanced with descriptions for all 8 content types
- Branding audit progress: competitions.ts (3 instances) and advertising.ts (6 instances) updated to Nova News

### Fixed

- Policy route inconsistencies corrected (Comment Policy: `/beleid/kommentaarbeleid`, Returns Policy: `/beleid/terugsendingsbeleid`)
- Footer legal menu translation keys added (5 EN + 5 AF) — all links now properly translated
- Navigation links updated to match actual routes in routes.tsx
- Remaining "Die Papier" references identified in 26 files (catalogued in branding audit report)

### Removed

- 12 orphaned markdown files deleted from root directory (superseded completion reports)
  - DIE-PAPIER-BRANDING-AUDIT-2026-03-12.md
  - DIE-PAPIER-BRANDING-AUDIT-STATUS-2026-03-12.md
  - DOCUMENTATION-CLEANUP-COMPLETE-2026-03-12.md
  - FIG MA-PROPS-FIX-GUIDE.md
  - HOMEPAGE-SHARP-CORNERS-COMPLETE.md
  - NEXT-STEPS.md
  - PROPOSED-BLOCKGAP-MARGIN-STRATEGY.md
  - README-DEVELOPERS.md
  - ROUNDED-REMOVAL-COMPLETE.md
  - ROUNDED-REMOVAL-VERIFICATION.md
  - SITEMAP-UPDATE-COMPLETE-2026-03-12.md
  - TASK-UPDATE-SUMMARY-2026-03-12.md

### Documentation

- Added `/reports/system-maintenance-cleanup-2026-03-13.md` — comprehensive maintenance cycle report
- ~~Added `/HOMEPAGE-SHARP-CORNERS-COMPLETE.md`~~ (deleted — superseded by reports in `/reports/`)
- ~~Added `/ROUNDED-REMOVAL-VERIFICATION.md`~~ (deleted)
- ~~Added `/ROUNDED-REMOVAL-COMPLETE.md`~~ (deleted)
- ~~Added `/SITEMAP-UPDATE-COMPLETE-2026-03-12.md`~~ (deleted)
- ~~Added `/TASK-UPDATE-SUMMARY-2026-03-12.md`~~ (deleted)
- ~~Added `/DIE-PAPIER-BRANDING-AUDIT-2026-03-12.md`~~ (deleted)
- ~~Added `/DIE-PAPIER-BRANDING-AUDIT-STATUS-2026-03-12.md`~~ (deleted)
- Added `/tasks/master-task-list-2026-03-12.md` — updated master orchestrator
- Added `/tasks/archived/README.md` — archive management guide (15+ completed task lists)
- Added `/reports/archived/README.md` — superseded reports archive guide (10+ reports)

### Project Management

- 15+ completed task lists documented for archival
- 10+ superseded reports documented for archival
- 4 active tasks tracked (1 in progress, 2 blocked, 1 deferred)
- 19 major project sections archived (340+ tasks completed)

## [1.0.0] - 2026-03-11

### Added

- NovaNews Brand Migration — complete rebranding from "Die Papier" to "Nova News" (180+ instances)
- Bilingual translation system with ~970+ translation keys (~99.96% coverage)
- English as default language with full Afrikaans translation support
- LanguageContext system for dynamic content translation
- LanguageToggle component for user language switching

### Changed

- All site branding updated to "Nova News" across 200+ files
- Brand colors updated to NovaNews specifications (#D3000D red, #09082F navy)
- Logo updated with NovaNews colors
- Typography system using Raleway (headings) + Inter (body)
- Domain references updated to novanews.co.za
- Social media handles updated to /novanews
- Contact emails updated to @novanews.co.za
- SEO metadata updated for NovaNews brand
- 7 CSS files updated with new brand colors
- 11 component files updated with translation support

### Documentation

- Updated `/guidelines/design-tokens/DESIGN-SYSTEM-GUIDE.md` with NovaNews brand colors
- Updated `/guidelines/design-tokens/colors.md` with new color palette
- Added `/reports/novanews-brand-migration-complete-2026-03-11.md` — migration report

## [0.9.0] - 2026-03-04 - 2026-03-06

### Added

- Block Browser component with category-based visual previews (`BlockPreview.tsx`)
- Manual cleanup documentation at `/tasks/MANUAL-CLEANUP-REQUIRED.md` (7 empty block directories requiring Git deletion)
- Comprehensive data verification report at `/reports/data-verification-cross-check-2026-03-04.md`
- Performance Optimization Audit — 7/7 audits complete, 4 violations fixed
- Block Pattern Validation — 235 files validated, 0 violations, 100% production ready
- CSS & Design Tokens Audit — 15/15 tasks complete
- `prefers-reduced-motion` support (WCAG 2.1 SC 2.3.3 compliance)
- `--color-focus-ring` token (light: `#E82C27`, dark: `#F06560`)
- Dark mode WP shadow preset bridge (`--wp--preset--shadow--*` → `--shadow-dark-*`)
- Complete dark shadow token scale (7 tokens) documented in shadows.md

### Changed

- All 10 inc/ PHP files now use `DiePapierTema\\\\includes` namespace with `__NAMESPACE__` hook references
- Presets.php description updated to reflect auto-discovery architecture
- Inc Folder Browser data updated (removed 4 obsolete entries: enqueue.php, block-styles.php, parts.php, section-styles.php)
- Template Browser data synchronized to 49 templates (updated documentation from incorrect 33 count)
- Pattern Browser data synchronized to 177 patterns (updated comment from outdated 130 count)
- Updated Guidelines.md with file organization rules, Supabase policy, and changelog references
- Corrected `@layer` assignments (4 files)
- Removed duplicate `markdown-prose.css` imports (2 files)
- Deduplicated heading font-family rules
- Updated `designTokens.ts` source reference
- Repurposed `theme.css` as canonical single-file reference

### Fixed

- Added `loading="lazy"` and `decoding="async"` to images in Cart.tsx and Checkout.tsx

### Removed

- 9 orphaned `default.json` files from block style directories (content migrated to `styles/presets/blocks/`)

### Documentation

- Added `--placeholder`, `--color-focus-ring`, `--text-link-red` to DESIGN-SYSTEM-GUIDE.md
- Documented all 7 `--shadow-dark-*` tokens in shadows.md
- Documented intentional `:visited` link style omission in article-content.css
- Added `/reports/2026-03-06_die-papier_css-audit.md`
- Added `/reports/2026-03-06_die-papier_task-list.md`