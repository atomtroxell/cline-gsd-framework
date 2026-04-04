# GSD Usage Examples

Three scenarios that cover most of how GSD gets used day-to-day.

---

## Scenario 1: Starting a Brand New Project

**Goal:** Scaffold a new TypeScript + React project and have GSD initialize all its state so Cline knows what it's building from day one.

### Step 1 — Install GSD into an empty directory

```bash
mkdir my-app && cd my-app
git clone https://github.com/atomtroxell/cline-gsd-framework.git .gsd-framework
.gsd-framework/scripts/install.sh
```

Or if GSD is already installed globally, just open the empty directory in VS Code.

### Step 2 — Run `/gsd-new-project`

In Cline, type `/gsd-new-project`. Cline will ask:

- **Project name** — e.g., `my-app`
- **Description** — e.g., `Customer dashboard for ACME Corp`
- **Tech stack** — e.g., `TypeScript, React, Vite, Tailwind`
- **Target platform** — e.g., `Web`

### What happens next

Cline creates the project scaffold:

```
my-app/
  src/
    components/
    hooks/
    utils/
  public/
  package.json        (with scripts: dev, build, test, lint)
  tsconfig.json
  vite.config.ts
  .eslintrc.js
  .gitignore
  README.md
```

And initializes the GSD state layer:

```
gsd/
  activeContext.md    — Phase: Inventory. Project name, tech stack, goals.
  progress.md         — Phase gate checklist, all unchecked.
  TODO.md             — First tasks: review scaffold, run dev server, confirm dependencies.
  logs/               — (empty, ready for phase logs)
```

Cline then opens a clean context window (via `new_task`) with the Inventory phase pre-loaded, ready to start planning.

### Key outcome

The project is ready to code. No more copying configs from old projects or fighting with boilerplate. Run `npm install && npm run dev` and there's a working app.

---

## Scenario 2: Adding GSD to an Existing Project

**Goal:** A project has been running for months with no GSD. Add GSD so Cline can understand the current state and start working from a known baseline.

### Step 1 — Install GSD into the existing project

```bash
cd /path/to/existing-project
git clone https://github.com/atomtroxell/cline-gsd-framework.git /tmp/gsd
/tmp/gsd/scripts/install.sh
```

Or manually:

```bash
cp -r /tmp/gsd/.clinerules/gsd-commands .clinerules/
cp /tmp/gsd/.clinerules/AGENTIC-KERNEL.md .clinerules/
```

### Step 2 — Run `/gsd-inventory`

In Cline, type `/gsd-inventory`. No questions needed upfront — Cline reads the codebase directly.

**What Cline does automatically:**

1. Lists all files and directories
2. Reads `package.json` to identify framework, scripts, and dependencies
3. Uses `list_code_definition_names` to map all functions, classes, and exported types across `src/`
4. Reads `tsconfig.json`, `.eslintrc`, `README.md` if present
5. Scans for common patterns: auth, API routes, database models, test files
6. Checks git log for recent commit history
7. Identifies tech debt signals: TODO comments, large files, missing tests

**What gets created:**

```
gsd/
  activeContext.md    — Project name, tech stack detected, current phase (Inventory),
                        architecture summary, key files list, open questions
  progress.md         — Phase checklist starting at Inventory → Plan
  TODO.md             — Immediate actions: address any gaps found in inventory
  logs/
    phase-inventory-2026-04-04.md   — Full inventory report with health score
```

### Step 3 — Review and proceed

After inventory, Cline presents a health score (0–100) and a summary of what it found. From here, run `/gsd-plan-phase` to plan the first phase of GSD-managed work.

**Example inventory output:**

```
📊 Project Health Score: 72/100

Technologies detected: TypeScript, Express, Prisma, Jest
Source files: 47 (.ts/.tsx)
Test coverage: Partial (22 test files found)
Tech debt: 3 items (2 TODO comments, 1 large file >500 lines)

Documentation:
  ✅ README.md present
  ❌ No API documentation found
  ⚠️  No architecture docs

Next: Run /gsd-plan-phase to define the first phase of work.
```

### Key outcome

GSD now understands the codebase. `gsd/activeContext.md` is the source of truth for all future Cline tasks — every command reads it first, so Cline never starts blind again.

---

## Scenario 3: Planning a New Phase on a GSD Project

**Goal:** The project is already using GSD. The authentication feature shipped last week. Now it's time to plan the dashboard feature.

**Prerequisite:** `gsd/activeContext.md` exists and reflects the completed auth phase.

### Step 1 — Run `/gsd-plan-phase`

In Cline, type `/gsd-plan-phase`. Cline will ask:

- **Phase name** — e.g., `Dashboard Feature`
- **Primary objective** — e.g., `Build the main user dashboard with metrics, recent activity, and quick actions`
- **Constraints** — e.g., `Must use existing auth context. No new backend endpoints this phase.`
- **Starting point** — e.g., `src/pages/` (or leave blank to let Cline figure it out)

### What happens next

Cline does a planning analysis:

1. Reads `gsd/activeContext.md` to understand current project state
2. Reads `gsd/progress.md` to see which phases are complete
3. Runs `list_code_definition_names` on `src/` to map existing components
4. Analyzes the objective and breaks it into ordered tasks
5. Estimates effort and identifies dependencies

**Example plan output:**

```
📋 Dashboard Feature — Phase Plan

Tasks (in order):
  1. Create DashboardPage component and route (depends on: auth context)
  2. Build MetricsCard component (atoms: icon, number, label)
  3. Build ActivityFeed component with pagination
  4. Build QuickActions component with permission gating
  5. Wire metrics data from existing /api/stats endpoint
  6. Write tests for each component
  7. Run full verification (tsc, jest, build)

Estimated effort: 2–4 hours
Risk: Low — no new backend work required

Dependencies: AuthContext (src/context/AuthContext.tsx)
Key files to modify: src/pages/, src/components/, src/routes.tsx
```

### Step 2 — Approve the plan

Cline asks: "Proceed with this plan?" Once confirmed, it:

- Writes the approved plan to `gsd/activeContext.md`
- Updates `gsd/TODO.md` with the ordered task list
- Writes a phase log to `gsd/logs/phase-plan-2026-04-04.md`
- Opens a clean context window (via `new_task`) with the Execute phase loaded

### Step 3 — Execute

The new Cline window opens with full context already loaded. Run `/gsd-execute-phase` and Cline works through the task list, writing the implementation manifest to `gsd/logs/` and delegating actual file edits to its native agent loop.

### Step 4 — Verify and Ship

After execution:
- `/gsd-verify-work` — validates implementation against the plan, runs OWASP checklist, checks quality gates
- `/gsd-ship` — pre-flight check, backup, deploy

### Key outcome

The entire dashboard feature from plan to ship leaves a full audit trail in `gsd/logs/`. The next phase starts from a clean, accurate `gsd/activeContext.md` with no stale context from the dashboard work.

---

## Common Patterns

**Full lifecycle — new feature:**
```
/gsd-plan-phase → /gsd-execute-phase → /gsd-verify-work → /gsd-ship
```

**Before starting something risky or complex:**
```
/project-sentinel → /gsd-plan-phase → /gsd-execute-phase
```

**Debugging a production issue:**
```
/root-cause-protocol → /architect-builder → /gsd-execute-phase → /gsd-verify-work
```

**Code quality check mid-sprint:**
```
/senior-reviewer → /gsd-execute-phase (fix findings) → /gsd-verify-work
```

**Improving existing code iteratively:**
```
/recursive-improver → /gsd-verify-work
```

---

## Tips

**Let GSD read the state files — don't summarize them in your prompt.** GSD commands read `gsd/activeContext.md` automatically on boot. Just run the command; no need to paste context into the chat.

**Commit `gsd/` to git** (except `gsd/backups/` if the backups are large). The state files are a useful record of what happened and why.

**If a context window gets long before a phase completes**, GSD will checkpoint automatically at message 15 (DeepSeek) or 20 (Claude/GPT-4). State is saved to `gsd/activeContext.md` and the work continues in a fresh window.

**Quality gates are not skippable.** If `tsc --noEmit` reports errors, Cline will not mark a phase complete. Fix the errors first.
