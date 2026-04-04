# Cline GSD Framework

**Get Shit Done — a structured, state-aware workflow system for [Cline](https://github.com/cline/cline)**

GSD gives Cline a persistent "save game" layer and a suite of structured commands so it can plan, execute, verify, and ship work across multiple context windows without losing state or needing constant hand-holding.

---

> **Note:** This is not the official GSD framework. It is inspired by and based on the methodology from [gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done) — go check that out if you want the full, model-agnostic GSD experience. This repo is a **Cline-specific adaptation** built around my personal workflow, using Cline's slash command system, `.clinerules`, and `new_task` handoffs. It diverges significantly from upstream and is not maintained by or affiliated with the original GSD project.

---

## Why GSD?

Cline is powerful, but raw Cline has two friction points on real projects:

1. **Context exhaustion** — after 15–20 messages, conversation history grows stale and response quality degrades.
2. **No persistent state** — every new task starts blind. Cline has to rediscover the codebase, re-read plans, and re-derive decisions from scratch.

GSD solves both. Every command reads from and writes to a `gsd/` state directory in your project. Phase handoffs use Cline's `new_task` tool to open a clean context window with the full project state pre-loaded. The result is a Cline that *remembers* what it's doing, even across days of work.

---

## How It Works

### The `gsd/` State Layer

Every GSD project maintains a state directory:

```
gsd/
  activeContext.md    — Current phase, active task, decisions, blockers ("the save game")
  progress.md         — Milestone tracker with phase gate checklist
  TODO.md             — Task list synced to current phase
  logs/               — Phase summaries, checkpoint logs, test output
  evidence/           — Screenshots and visual proof (UI tasks)
  backups/            — Pre-deploy project snapshots
```

This directory is created automatically when you run `/gsd-new-project` or `/gsd-inventory`.

### The Phase Loop

GSD organizes work into discrete phases with quality gates between each one:

```
Inventory → Plan → Execute → Verify → Ship
```

Each phase command reads the current state, does its work, writes updated state, and opens a clean context window handoff to the next phase. You never lose your place.

### Quality Gates

Before any phase transition, GSD enforces:
- **@problems gate** — `npx tsc --noEmit` must report zero errors
- **Test gate** — `npm test` must pass
- **Build gate** — `npm run build` must succeed
- **OWASP checklist** — Security patterns checked via `search_files` before ship

---

## Commands

### Core Workflow (run these in order)

| Command | What it does |
|---|---|
| `/gsd-inventory` | Analyze an existing codebase and initialize the `gsd/` state layer |
| `/gsd-new-project` | Scaffold a new project and initialize GSD state |
| `/gsd-plan-phase` | Break the next chunk of work into a detailed, ordered task list |
| `/gsd-execute-phase` | Implement the plan — hands off to Cline's agent loop via `new_task` |
| `/gsd-verify-work` | Validate implementation against the plan + run OWASP checklist |
| `/gsd-ship` | Pre-flight checks, backup, deploy, health check |

### Specialist Commands (use anytime)

| Command | What it does |
|---|---|
| `/project-sentinel` | Strategic analysis before starting large features or risky changes |
| `/architect-builder` | Design AND implement a system component in one workflow |
| `/schema-first-api-builder` | Design API schema first, then generate types and implementation |
| `/atomic-ui-factory` | Build a full design system with atoms → molecules → organisms |
| `/senior-reviewer` | Expert code review with architectural, security, and production lens |
| `/root-cause-protocol` | Systematic bug diagnosis — find the actual cause, not just symptoms |
| `/recursive-improver` | Iterative improvement loop with checkpoints to prevent context exhaustion |
| `/multi-agent-handoff` | Coordinate complex work across multiple specialized agent modes |

### Kanban Variants

`/gsd-kanban-new-project` and `/gsd-kanban-inventory` add Cline Kanban board integration for visual workflow tracking.

---

## Getting Started

### Option A: New Project from Scratch

```bash
# 1. Clone the framework into your new project directory
git clone https://github.com/atomtroxell/cline-gsd-framework.git my-project
cd my-project

# 2. Run the install script to add GSD to your project
./scripts/install.sh

# 3. Open the project in VS Code with Cline, then run:
# /gsd-new-project
```

Cline will ask you for the project name, description, and tech stack, then scaffold the entire project structure and initialize the `gsd/` state layer.

### Option B: Add GSD to an Existing Project

```bash
# 1. Clone the framework
git clone https://github.com/atomtroxell/cline-gsd-framework.git
cd cline-gsd-framework

# 2. Install into your existing project
./scripts/install.sh --target /path/to/your/project

# 3. Open your project in VS Code with Cline, then run:
# /gsd-inventory
```

`/gsd-inventory` scans your codebase, documents what it finds, and writes the initial `gsd/` state files so GSD knows where you stand before planning begins.

### Option C: Global Install (available in all projects)

```bash
./scripts/install.sh --global
```

This copies the GSD commands to `~/.clinerules/gsd-commands/` and `AGENTIC-KERNEL.md` to `~/.clinerules/`, making them available in every project you open.

---

## The AGENTIC-KERNEL

`.clinerules/AGENTIC-KERNEL.md` is read by Cline at the start of every task. It defines:

- **Boot sequence** — read `gsd/activeContext.md` before doing anything
- **Mode enforcement** — no code writing without an approved GSD plan
- **Context checkpoint protocol** — save state and open a clean window at message 15 (lower threshold for DeepSeek; 20 for Claude/GPT-4)
- **@problems gate** — zero VS Code errors required before marking anything complete
- **Symbol intelligence** — use `list_code_definition_names` to map the codebase autonomously (never ask the user where files are)

---

## Model Compatibility

| Model | Notes |
|---|---|
| **DeepSeek V3.2** | Primary target. No `browser_action` (no image support). Checkpoint at message 15. |
| **DeepSeek R1** | Use for planning/design only. Known agentic loop issues — avoid long execution tasks. |
| **Claude Sonnet/Opus** | Full support including `browser_action`. Checkpoint at message 20. |
| **GPT-4 class** | Full support. Checkpoint at message 20. |

---

## Project Structure (this repo)

```
cline-gsd-framework/
  .clinerules/
    AGENTIC-KERNEL.md           — Boot rules loaded by Cline every task
    gsd-commands/               — 16 executable .cline command files
      gsd-new-project.cline
      gsd-inventory.cline
      gsd-plan-phase.cline
      gsd-execute-phase.cline
      gsd-verify-work.cline
      gsd-ship.cline
      project-sentinel.cline
      architect-builder.cline
      ... (10 more)
  .cline/
    01-core-workflows/          — Markdown methodology reference docs
    02-kanban-integration/      — Kanban integration docs
  docs/
    INSTALLATION.md             — Full installation guide
  examples/
    basic-usage.md              — Walkthrough of the 3 core scenarios
  scripts/
    install.sh                  — Installation script (bash)
    customize.sh                — Customization helper
    test-installation.sh        — Verify install is correct
    upgrade.sh                  — Upgrade from previous version
  gsd/                          — Framework's own GSD state (meta!)
```

---

## Requirements

- [Cline](https://github.com/cline/cline) v2.x or later (VS Code extension)
- Node.js 18+ (for running the install/manifest scripts)
- An API key configured in Cline (DeepSeek, Anthropic, OpenAI, etc.)

---

## License

MIT — see [LICENSE](LICENSE)
