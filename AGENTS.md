# Project Memory

> **Purpose**: Operational context loaded every AI session.
> **Usage**: AI reads this file automatically at session start.
> **Customize**: Replace `[PLACEHOLDER]` values with your project specifics.
> **Note**: This is the **AI-Driven Project Starter** — a template covering DEV + QA + TAE workflows across 14 fases.

---

## Quick Start

```bash
# Run linting and formatting
bun run lint
bun run format

# Update template from upstream
bun run up

# Sync OpenAPI spec
bun run api:sync

# Xray TMS CLI
bun run xray

# Process & optimize presentation video
bun run video:process "/path/to/raw-video.mp4" [slug]
```

**Start a Dev Session:**

1. Load: `.prompts/us-dev-workflow.md`
2. Follow the 14-fase workflow (Fases 6-9 for dev)
3. Reference `.context/guidelines/DEV/` for coding standards

**Start a QA Session:**

1. Load: `.prompts/us-qa-workflow.md`
2. Follow Fases 10-12 (Exploratory → Documentation → Automation)
3. Reference `.context/guidelines/QA/` for testing standards

**Write a New Test:**

1. Load: `.context/guidelines/TAE/kata-ai-index.md`
2. Use prompt: `.prompts/fase-12-test-automation/e2e/e2e-coding.md` (E2E)
   or `.prompts/fase-12-test-automation/integration/integration-coding.md` (API)
3. Follow KATA patterns

**Generate/Update Project Documentation:**

```bash
# Use this prompt to regenerate README.md and update CLAUDE.md
@.prompts/project-doc-setup.md
```

---

## Project Identity

> Replace placeholders with your project details.

| Aspect             | Value                                                     |
| ------------------ | --------------------------------------------------------- |
| **Name**           | [Your Project Name]                                       |
| **Type**           | [e.g., B2B Web Platform, E-commerce, SaaS]                |
| **Stack**          | [e.g., React + TypeScript (FE), Node.js (BE), PostgreSQL] |
| **Target Repo**    | [Path to application repository]                          |
| **Starter Repo**   | [Path to this project-starter repository]                 |
| **Test Framework** | Playwright + KATA + Allure                                |

**TL;DR Flow:**

```
[User Action] → [System Process] → [Outcome]
```

---

## Fundamental Rules (Always in Memory)

### TypeScript Patterns

| Pattern        | Rule                                                                      |
| -------------- | ------------------------------------------------------------------------- |
| **Parameters** | Max 2 positional. 3+ → use object parameter                               |
| **Utilities**  | Only agnostic utilities go to `tests/utils/`                              |
| **Locators**   | Inline in ATCs. Extract only if used 2+ times                             |
| **Imports**    | Always use aliases (`@api/`, `@schemas/`, `@utils/`). No relative imports |
| **Types**      | Define interfaces at top of file, after imports                           |
| **Errors**     | Public methods: fail fast. Utilities: silent fail (return null)           |

**DRY - Context Matters:**

- `api/schemas/` = OpenAPI type facades (`@schemas/{domain}.types`)
- `tests/utils/` = Agnostic utilities only (works for API + UI)
- `UiBase` = All Playwright/Page helpers
- `ApiBase` = All HTTP helpers
- `TestContext` = Shared across both (config, faker)

→ **Full details**: `.context/guidelines/TAE/typescript-patterns.md`

### KATA Architecture

```
TestContext (Layer 1) - Config, Faker, utilities
    ↓ extends
ApiBase / UiBase (Layer 2) - HTTP / Playwright helpers
    ↓ extends
YourApi / YourPage (Layer 3) - ATCs live here
    ↓ used by
TestFixture (Layer 4) - Dependency injection
    ↓ used by
Test Files - Orchestrate ATCs
```

**ATC Rules:**

- ATC = Complete test case (mini-flow), NOT single interaction
- ATCs are atomic: don't call other ATCs
- Use Steps module for reusable ATC chains
- Fixed assertions inside ATC, test-level assertions in test file
- Equivalence Partitioning: same output = one parameterized ATC

**Fixture Selection:**
| Test Type | Fixture | Browser? |
|-----------|---------|----------|
| API only | `{ api }` | No (lazy) |
| UI only | `{ ui }` | Yes |
| Hybrid | `{ test }` | Yes |

→ **Full details**: `.context/guidelines/TAE/kata-architecture.md`

### Git Flow

**Branches:**

```
main     ← Production (PRs from staging)
staging  ← Integration (AI commits here)
feature/* ← Task-specific branches
fix/*    ← Bug-fix branches
```

**Commit Prefixes:**
| Prefix | Use |
|--------|-----|
| `feat:` | New functionality |
| `fix:` | Bug correction |
| `test:` | Tests added/modified |
| `docs:` | Documentation only |
| `refactor:` | Code restructuring |
| `chore:` | Maintenance tasks |

**Rules:**

- One commit = one responsibility
- Clear messages (someone should understand without seeing code)
- Push to `main` only after user confirmation
- PRs for ticket work: `feature/TICKET-ID-desc` → staging/main
- NO AI attribution in commit messages

→ **Full details**: `.prompts/git-flow.md`

---

## Context Loading by Task

| Task                    | Load These Files                                                     |
| ----------------------- | -------------------------------------------------------------------- |
| **Develop a Feature**   | `project-dev-guide.md` + `guidelines/DEV/spec-driven-development.md` |
| **Write E2E Test**      | `kata-ai-index.md` + `e2e-testing-patterns.md`                       |
| **Write API Test**      | `kata-ai-index.md` + `api-testing-patterns.md`                       |
| **Write Unit Test**     | `guidelines/DEV/code-standards.md`                                   |
| **Exploratory Testing** | `project-test-guide.md` + `guidelines/QA/exploratory-testing.md`     |
| **Understand System**   | `business-data-map.md` + `PRD/user-journeys.md`                      |
| **Code Review**         | `.prompts/fase-8-code-review/review-pr.md`                           |

**Living Code Examples:**

- API Component: `tests/components/api/` (any `*Api.ts`)
- UI Component: `tests/components/ui/` (any `*Page.ts`)
- Test File: `tests/e2e/` or `tests/integration/`

---

## MCPs Available

| MCP            | When to Use                                |
| -------------- | ------------------------------------------ |
| **Playwright** | E2E testing, UI automation, screenshots    |
| **OpenAPI**    | API endpoint exploration, contract testing |
| **DBHub**      | Database queries, data validation          |
| **Atlassian**  | Jira/Xray test management                  |
| **Context7**   | Official library documentation             |
| **Tavily**     | Web search, troubleshooting                |

**Decision Rule:**

- Context7 for "how to use X" (official docs)
- Tavily for "how to solve X" (community solutions)

---

## CLI Tools

| Script                  | Usage                                 | Documentation                                     |
| ----------------------- | ------------------------------------- | ------------------------------------------------- |
| `bun xray`              | TMS sync (import/export/sync)         | `cli/xray/` (self-documented)                     |
| `bun run api:sync`      | Sync OpenAPI spec + generate types    | `cli/sync-openapi.ts`                             |
| `bun run up`            | Update template from upstream         | `cli/update-template.js`                          |
| `bun run lint`          | Lint codebase with ESLint             | `eslint.config.js`                                |
| `bun run format`        | Format with Prettier                  | `.prettierrc`                                     |
| `bun run video:process` | Process & optimize presentation video | `.context/guidelines/DEV/video-asset-pipeline.md` |

**Run `bun <script> --help`** for usage details.

---

## Skills (Claude Code)

> Pre-built skills available in `.claude/skills/`. These are loaded automatically by Claude Code.

| Skill                     | Trigger                  | Description                                                                                                     |
| ------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| **playwright-cli**        | `/playwright-cli`        | Browser automation: screenshots, tracing, video recording, session management, request mocking, test generation |
| **xray-cli**              | `/xray-cli`              | Xray Cloud test management: create tests, manage executions, import results, backup/restore                     |
| **frontend-design**       | `/frontend-design`       | Create distinctive, production-grade frontend interfaces with high design quality                               |
| **next-best-practices**   | `/next-best-practices`   | Next.js best practices: file conventions, RSC boundaries, data patterns, metadata, error handling               |
| **next-cache-components** | `/next-cache-components` | Next.js Cache Components: PPR, use cache directive, cacheLife, cacheTag, updateTag                              |
| **next-upgrade**          | `/next-upgrade`          | Upgrade Next.js to latest version following official migration guides and codemods                              |

**Note:** Skills are committed to the repo so anyone who clones the project gets them out of the box. User-specific settings (`.claude/settings.local.json`) are gitignored.

---

## Test Project Structure

```
tests/
├── components/
│   ├── TestContext.ts        # Layer 1: Config + Faker
│   ├── TestFixture.ts        # Layer 4: Unified fixture
│   ├── api/
│   │   ├── ApiBase.ts        # Layer 2: HTTP client
│   │   └── [YourApi.ts]      # Layer 3: Domain components
│   ├── ui/
│   │   ├── UiBase.ts         # Layer 2: Page base
│   │   └── [YourPage.ts]     # Layer 3: Domain components
│   └── steps/                # Reusable step chains (preconditions)
├── e2e/                      # E2E tests
├── integration/              # API tests
└── data/fixtures/            # Test data JSON
```

---

## Critical Test Priorities

> Update with your project's priorities.

| Priority | Flow                                             | Business Impact                                      | Status |
| -------- | ------------------------------------------------ | ---------------------------------------------------- | ------ |
| Critical | Bilingual i18n Switcher (EN default / ES toggle) | Global recruiter access & local market credibility   | [x]    |
| Critical | Theme Switcher & Persistence (Dark / Light)      | High contrast WCAG AA reading comfort on all devices | [x]    |
| Critical | Bilingual CV Download & Hero Social Icons        | Direct resume conversion & WCAG AA brand visibility  | [x]    |
| High     | Outbound Verified Repositories (5 Repos)         | Tangible proof of code quality & architecture        | [x]    |
| High     | Contact Actions (Mailto & Clipboard Toast)       | Zero-friction lead conversion for recruiters         | [x]    |

---

## Discovery Progress

> Track which discovery prompts have been completed.

| Phase                  | Status | Output Files                                                                        |
| ---------------------- | ------ | ----------------------------------------------------------------------------------- |
| Fase 1: Constitution   | Done   | `idea/*`                                                                            |
| Fase 2: Architecture   | Done   | `PRD/*`, `SRS/*`                                                                    |
| Fase 3: Infrastructure | Done   | `SRS/infrastructure.md`                                                             |
| Context Generators     | Done   | `business-data-map`, `api-architecture`, `project-dev-guide`, `project-test-guide`  |
| Fase 4: Specification  | Done   | `PBI/epic-tree.md`, `PBI/epics/*/epic.md`, `PBI/epics/*/stories/*/story.md`         |
| Fase 5: Shift-Left     | Done   | `PBI/epics/*/feature-test-plan.md`, `PBI/epics/*/stories/*/acceptance-test-plan.md` |
| Fase 6: Planning       | Done   | `PBI/epics/*/feature-implementation-plan.md`, `stories/*/implementation-plan.md`    |

---

## Access Configuration

### Configured

- [ ] Playwright MCP (browser automation)
- [ ] Database MCP (data validation)
- [ ] Atlassian MCP (Jira integration)
- [ ] OpenAPI MCP (API exploration)
- [ ] Context7 MCP (library documentation)
- [ ] Bun runtime
- [ ] ESLint + Prettier
- [ ] Husky pre-commit hooks
- [ ] GitHub Actions workflows

### Pending

- [ ] Staging environment URLs in `.env`
- [ ] Test user credentials in `.env`
- [ ] TMS credentials (Xray)

---

## Testing Decisions

| Aspect        | Decision                   | Rationale         |
| ------------- | -------------------------- | ----------------- |
| **Priority**  | [API first / E2E first]    | [Reason]          |
| **Browsers**  | [Chromium / multi-browser] | [Reason]          |
| **Test Data** | [Faker / fixtures / both]  | [Reason]          |
| **Isolation** | Each test independent      | Standard practice |

---

## Known Issues & Blockers

| Issue               | Severity          | Status          |
| ------------------- | ----------------- | --------------- |
| [Issue description] | [HIGH/MEDIUM/LOW] | [Open/Resolved] |

---

## Session Log

> Log significant changes per session. Delete old entries as needed.

### 2026-12-03 - Bilingual CV Download Button & Theme-Adaptive Hero Social Icons

- Added updated resume asset `docs/cv/CV_Marttin_Roman_T_Av00_261117.pdf` and exposed `#download-cv-btn` strictly between **LinkedIn** and **Contact** in `index.html`.
- Added bilingual dictionary keys (`btn_download_cv`: `'Download CV'` / `'Descargar CV'`) across `translations.en` and `translations.es`.
- Restored missing **GitHub** and **LinkedIn** hero icons (removed upstream in `lucide@1.84.0`):
  - GitHub Dark Mode: `docs/img/github-dark-gradient.png` (`9.20:1` contrast on `bg-slate-900`).
  - GitHub Light Mode: inline Octicons SVG (`15.8:1` contrast on `bg-white`).
  - LinkedIn: inline official vector SVG (`6.02:1` Light / `9.58:1` Dark contrast).
- Extended Playwright KATA E2E suite (`TestContext.ts`, `PortfolioPage.ts`, `portfolio.spec.ts`) to 9 E2E tests validating button sequence, EN/ES PDF downloads, and Dark/Light icon visibility.

### 2026-11-10 - Bilingual Hero Positioning, Bio Synthesis & Video Caption Updates

- Updated `hero_title` across default HTML, `translations.en`, and `translations.es` to:
  `| 🤖 AI Agentic Engineer | ⚙️  Backend Developer | 💻 QA Automation SDET 🧪 |`.
- Updated `video_caption` across default HTML, `translations.en`, and `translations.es` to reflect "AI Agentic Developer / SDET".
- Synthesized and deployed compact, high-impact `hero_bio` in English and Spanish capturing full backend, AI agentic, and SDET lifecycle competencies.
- Updated Playwright KATA UI assertions in `tests/components/ui/PortfolioPage.ts` for English and Spanish locales.
- Verified all 7 Playwright E2E tests pass locally and in CI.

### 2026-11-07 - Video Asset SOP, AI Fit Presentation Ingestion & CI Automation

- Created permanent Video Asset Pipeline Standard Operating Procedure in [`.context/guidelines/DEV/video-asset-pipeline.md`](.context/guidelines/DEV/video-asset-pipeline.md).
- Authored automated optimization script [`scripts/process-video.sh`](scripts/process-video.sh) and exposed via `package.json` (`video:process`).
- Ingested raw video `2026-11-07 12-32-14_Marttin_Roman_AI_Fit_English_1_min_21_sec_Full_HD.mp4`:
  - Transcoded to web-optimized `docs/videos/marttin-roman-ai-fit-presentation.mp4` (25.5 MB, 1080p 60fps, `-movflags +faststart`).
  - Extracted high-resolution preview poster `docs/img/video-poster.jpg` (108 KB).
- Updated `index.html`:
  - Updated video element sources and fallback links.
  - Updated section title and badges (`AI Fit Presentation` / `Presentación AI Fit`, `01:21 • Full HD 60fps`).
  - Preserved UX policies: `autoplay`, `loop`, `playsinline`, and floating `#video-unmute-overlay` sound toggle.
- Extended Playwright KATA testing suite:
  - `TestContext.ts`: Added `expectedVideoSlug: 'marttin-roman-ai-fit-presentation.mp4'`.
  - `PortfolioPage.ts`: Updated `verifyPresentationVideo()` to assert dynamically configured video slug.
  - Verified test suite with `npx playwright test` (7/7 passed).
- Created GitHub Actions CI workflow [`.github/workflows/e2e.yml`](.github/workflows/e2e.yml) running on `push` and `pull_request` to `main`.
- Resolved GitHub Pages `syncing_files` 10-minute timeout:
  - Root cause: Absence of `.nojekyll` triggered Jekyll build of 470+ repository files, and `upload-pages-artifact` dereferenced the video symlink (`tar --dereference`), duplicating the 25.5 MB video to 51 MB archive.
  - Fix: Added root `.nojekyll` file and removed duplicate symlink, reducing deploy time from >10 min timeout to 8 seconds (`pages-build-deployment` Run #42422935770 succeeded). Live deployment verified.

### 2026-11-06 - Google Cloud Credentials & Verification Suite Expansion

- Added "Certifications & Cloud Badges" section to `index.html` featuring Google Cloud Computing Foundations Certificate, Credly badges, and Google Cloud Skills Boost profile.
- Added verified Credly badge asset `docs/img/google-cloud-computing-foundations-certificate.png`.
- Added complete English and Spanish `i18n` dictionary mappings for all credential titles, badges, and action buttons.
- Extended Playwright KATA testing suite:
  - `TestContext.ts`: Added `expectedCredentials` URLs array.
  - `PortfolioPage.ts`: Added `certBadgeImg` locator and `verifyOutboundCertifications()` ATC.
  - `portfolio.spec.ts`: Added E2E verification test for credentials and security attributes (`_blank`, `noopener noreferrer`).
  - `playwright.config.ts`: Adjusted worker count to 2 to ensure resilient concurrent static asset delivery.
- Verified test suite with `npx playwright test` (7/7 passed in 7.4s).

### 2026-10-30 - Fase 6: Implementation Planning (FIP & SIP)

- Authored 7 Feature Implementation Plans (`feature-implementation-plan.md`) covering all epics in `.context/PBI/epics/`.
- Authored 15 Story Implementation Plans (`implementation-plan.md`) covering critical user stories across:
  - `EPIC-PORT-1` (i18n client dictionary, declarative `data-i18n` binding, storage synchronization).
  - `EPIC-PORT-2` (Theme switching, 0ms FOUC `<head>` inline script, WCAG 2.1 AA tokens).
  - `EPIC-PORT-5` (Autonomous QA engine showcase, 3-layer architecture cards, verified public GitHub repos).
  - `EPIC-PORT-6` (Secured outbound LinkedIn, pre-configured mailto, dual-strategy clipboard copy with toast).
- Mapped all Acceptance Test Plan test cases directly to code implementation steps.
- Verified test suite with `npx playwright test` (5/5 passed in 2.4s).

---

## Next Actions

1. **Fase 10-12: Test Documentation & Test Automation**
   - [ ] Expand automated Playwright test coverage for edge cases identified in Shift-Left ATPs (e.g., storage corruption tolerance, rapid toggling, viewport boundary tests).
2. **Fase 10: Exploratory Testing**
   - [ ] Execute structured exploratory tour on the live deployment.

---

**Last Updated**: 2026-12-03
**Session Count**: 9
