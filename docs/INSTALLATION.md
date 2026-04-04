# Installation

> **Note:** This is the Cline-specific GSD adaptation, not the official GSD framework. See [gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done) for the original.

## Requirements

- [Cline](https://github.com/cline/cline) VS Code extension (v2.x or later)
- Node.js 18+ (for the install/manifest scripts)
- An API key configured in Cline (DeepSeek, Anthropic, OpenAI, etc.)

---

## How GSD Gets Installed

GSD works by placing two things into your project (or globally into your home directory):

1. **`.clinerules/gsd-commands/`** — the 16 `.cline` command files that Cline loads as slash commands
2. **`.clinerules/AGENTIC-KERNEL.md`** — the boot rules file that Cline reads at the start of every task

The `gsd/` state directory (activeContext.md, progress.md, TODO.md, logs/) is created automatically the first time you run `/gsd-new-project` or `/gsd-inventory`. You don't create it manually.

---

## Install Options

### Option 1 — Project Install (Recommended)

Adds GSD to a single project. Anyone who clones the project will get the same commands.

```bash
# From the cline-gsd-framework directory:
./scripts/install.sh --target /path/to/your/project

# Or from your project directory:
/path/to/cline-gsd-framework/scripts/install.sh
```

This copies `.clinerules/` into your project root. Commit it to git so the whole project has GSD.

### Option 2 — Global Install

Makes GSD commands available in every project you open.

```bash
./scripts/install.sh --global
```

Copies commands to `~/.clinerules/gsd-commands/` and the AGENTIC-KERNEL to `~/.clinerules/`. Cline picks these up automatically across all projects.

### Option 3 — Manual Copy

If you prefer to see exactly what lands where:

```bash
# From cline-gsd-framework/:

# Copy the commands
cp -r .clinerules/gsd-commands /path/to/your/project/.clinerules/

# Copy the boot rules
cp .clinerules/AGENTIC-KERNEL.md /path/to/your/project/.clinerules/
```

---

## Verifying the Install

After installing, run the test script:

```bash
./scripts/test-installation.sh
```

Or verify manually in VS Code: open a project with the GSD files, open Cline, and type `/gsd` — you should see the commands appear in the typeahead.

**If commands don't appear:** restart VS Code. Cline reloads `.clinerules/` on startup.

---

## First Run

### Starting a new project

Open the project directory in VS Code with Cline and run:

```
/gsd-new-project
```

Cline will ask for the project name, description, tech stack, and target platform, then scaffold the project structure and initialize the `gsd/` state layer.

### Adding GSD to an existing project

Run:

```
/gsd-inventory
```

This scans the codebase, reads package.json and key config files, documents what it finds, and writes the initial `gsd/activeContext.md`, `gsd/progress.md`, and `gsd/TODO.md`. After inventory, GSD knows where the project stands and is ready for `/gsd-plan-phase`.

---

## Upgrading

If you installed an earlier version:

```bash
./scripts/upgrade.sh
```

This replaces the command files while leaving your `gsd/` state directory (activeContext.md, logs/, etc.) untouched.

---

## Uninstalling

```bash
# Remove from a specific project
rm -rf /path/to/project/.clinerules/gsd-commands
rm /path/to/project/.clinerules/AGENTIC-KERNEL.md

# Remove global install
rm -rf ~/.clinerules/gsd-commands
rm ~/.clinerules/AGENTIC-KERNEL.md
```

The `gsd/` state directory in your projects is separate — remove it if you want, or keep it as a record of completed work.

---

## Troubleshooting

**Commands not appearing in Cline**
Cline loads `.clinerules/` on startup. Restart VS Code if you installed after opening the project.

**"Cannot find module" errors**
Make sure you're on Node.js 18+. The `.cline` files use `module.exports` (CommonJS) — no transpilation needed.

**Commands appear but do nothing**
Check that the `.cline` files have content. Open one (e.g., `gsd-plan-phase.cline`) — it should have `module.exports = { name, execute: async (context, tools) => { ... } }`.

**gsd/ directory not created**
Run `/gsd-new-project` or `/gsd-inventory`. These commands create the state directory. Don't create it manually.

**DeepSeek not calling tools correctly**
Use the direct DeepSeek API, not Ollama. Ollama's tool calling is unreliable. In Cline settings, set the provider to DeepSeek API with a direct API key.
