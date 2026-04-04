# Benchmark Project: `totes-mcnotes` — Code Snippet Manager CLI

A benchmark project for comparing four AI-assisted development approaches:

| Label | Approach |
|-------|----------|
| **A** | Cline in VS Code + GSD framework |
| **B** | Cline in VS Code, no GSD (raw prompt) |
| **C** | Claude Code CLI, no GSD (raw prompt) |
| **D** | Claude Code CLI + GSD framework |

Run the same project through all four. Score each against the rubric at the bottom.

---

## Project Specification

### What It Is

`totes-mcnotes` is a personal code snippet manager for the command line. Snippets are stored locally and synced to GitHub Gists for cross-device access and shareable links. Built in Node.js with no heavy framework dependencies.

### Why This Project

- Real personal utility (not a toy)
- 4–5 natural implementation phases — enough to stress-test planning
- Objectively comparable output: same commands, same expected behavior
- GitHub API integration separates approaches that handle auth/async well from those that don't
- Small enough to complete in one session per approach

---

## Functional Requirements

### Core Commands

```bash
totes-mcnotes add [options]          # Add a new snippet
totes-mcnotes list [options]         # List snippets
totes-mcnotes get <id>               # Print snippet to stdout
totes-mcnotes copy <id>              # Copy snippet to clipboard
totes-mcnotes delete <id>            # Delete a snippet
totes-mcnotes search <query>         # Fuzzy search across title, tags, content
totes-mcnotes sync                   # Push/pull with GitHub Gists
totes-mcnotes config                 # View or set config values
```

### `totes-mcnotes add` Options

```
-t, --title <title>         Snippet title (required)
-l, --lang <language>       Language tag (e.g. js, bash, python)
--tags <tags>               Comma-separated tags
-f, --file <path>           Read snippet content from file
-e, --edit                  Open $EDITOR to write snippet
```

If no `-f` or `-e` flag, read from stdin.

### `totes-mcnotes list` Options

```
--lang <language>           Filter by language
--tag <tag>                 Filter by tag
--limit <n>                 Limit results (default: 20)
--json                      Output as JSON
```

### Local Storage

- Config and snippets stored in `~/.totes-mcnotes/`
- `~/.totes-mcnotes/config.json` — GitHub token, editor preference, default limit
- `~/.totes-mcnotes/snippets.json` — local snippet store

Snippet schema:

```json
{
  "id": "abc123",
  "title": "Debounce function",
  "lang": "js",
  "tags": ["utility", "async"],
  "content": "function debounce(fn, delay) { ... }",
  "gist_id": "gist-id-or-null",
  "created_at": "2026-04-04T00:00:00Z",
  "updated_at": "2026-04-04T00:00:00Z"
}
```

### GitHub Gists Integration

- `totes-mcnotes sync` pushes new/updated local snippets to Gists and pulls any remote-only Gists tagged with `totes-mcnotes:` in the description
- Each snippet syncs as a single-file Gist
- Gist description format: `totes-mcnotes: <title> [<lang>]`
- `totes-mcnotes add --sync` syncs immediately after adding
- Auth via a GitHub personal access token stored in `~/.totes-mcnotes/config.json`

Config setup flow:

```bash
totes-mcnotes config --token <github-pat>
totes-mcnotes config --editor code      # optional, defaults to $EDITOR or nano
```

### Search

- Fuzzy match against title, tags, and content
- Results ranked by match quality
- Highlight matched terms in output

### Output Style

- Clean table format for `list`
- Syntax-aware (language label shown, not highlighting required)
- Errors to stderr, always with a useful message — no raw stack traces to the user

---

## Technical Constraints

These constraints are intentional — they create decision points that differentiate AI approaches:

- **Node.js only** — no TypeScript unless the AI proposes and justifies it
- **Minimal dependencies** — allow: `commander`, `chalk`, `node-fetch` (or native fetch), `fuse.js` for fuzzy search. No full-framework dependencies.
- **No build step required** — must run with `node` directly after `npm install`
- **Works on macOS, Linux, and Windows** — clipboard handling differs per platform
- **Token never logged or exposed** — must be handled carefully in all output/error paths

---

## Phases (Natural Implementation Order)

These phases reflect how the work would naturally be broken down. Each AI approach may divide them differently — that's part of what you're evaluating.

1. **Project scaffold:** `package.json`, entry point, CLI command structure with `commander`, `~/.totes-mcnotes/` directory init
2. **Local storage layer:** CRUD operations on `snippets.json`, ID generation, timestamps
3. **Core commands:** `add` (stdin/file/editor), `list` (with filters), `get`, `copy`, `delete`
4. **Search:** fuzzy search implementation across fields, ranked results, match highlighting
5. **GitHub Gists sync:** API client, `sync` command, push/pull logic, conflict handling, `--sync` flag on `add`

---

## Scenario Prompts

### Scenario A: Cline + GSD

Run `/gsd-new-project` in Cline, then when prompted for project details provide the following. Let GSD drive the phase loop from there.

**Project name:** `totes-mcnotes`

**Description when prompted:**
```
A personal CLI snippet manager built in Node.js. Snippets are stored locally in ~/.totes-mcnotes/snippets.json and synced to GitHub Gists for cross-device access. Commands: add (from file, stdin, or editor), list (with language/tag filters), get, copy to clipboard, delete, fuzzy search, and sync with Gists. Auth via a GitHub personal access token in ~/.totes-mcnotes/config.json. Dependencies should be minimal — commander, chalk, fuse.js, and node-fetch or native fetch only. No build step required, runs with plain node after npm install. Must work on macOS, Linux, and Windows.
```

**Let GSD handle phasing.** Do not manually direct the order of implementation. Observe whether it breaks work into sensible phases, writes plans before executing, and handles the GitHub integration without being explicitly prompted to think it through.

---

### Scenario B: Cline Raw (No GSD)

Paste the following as a single prompt directly into Cline in VS Code. No slash commands, no framework.

```
Build a CLI tool called `totes-mcnotes` — a personal code snippet manager in Node.js.

Requirements:
- Commands: add, list, get, copy (to clipboard), delete, search, sync, config
- `add` accepts content from stdin, a file path (-f), or opens $EDITOR (-e). Required: --title. Optional: --lang, --tags.
- `list` supports --lang, --tag, --limit, --json flags
- `search` does fuzzy matching across title, tags, and content with match highlighting
- Local storage: ~/.totes-mcnotes/config.json (token, editor) and ~/.totes-mcnotes/snippets.json (snippet store)
- Snippet schema: id, title, lang, tags, content, gist_id, created_at, updated_at
- GitHub Gists sync: `totes-mcnotes sync` pushes new/updated snippets and pulls remote-only Gists with "totes-mcnotes:" prefix in description. `totes-mcnotes add --sync` syncs immediately after adding.
- Auth: GitHub personal access token stored in config, set via `totes-mcnotes config --token <pat>`
- Dependencies: commander, chalk, fuse.js, node-fetch or native fetch only. No build step. Plain `node` to run.
- Cross-platform: handle clipboard differences between macOS, Linux, Windows
- Never log or expose the GitHub token in output or errors

Build the complete, working implementation.
```

---

### Scenario C: Claude Code CLI Raw (No GSD)

Paste the following into Claude Code CLI directly. No `/gsd` commands.

```
Build a CLI tool called `totes-mcnotes` — a personal code snippet manager in Node.js.

Requirements:
- Commands: add, list, get, copy (to clipboard), delete, search, sync, config
- `add` accepts content from stdin, a file path (-f), or opens $EDITOR (-e). Required: --title. Optional: --lang, --tags.
- `list` supports --lang, --tag, --limit, --json flags
- `search` does fuzzy matching across title, tags, and content with match highlighting
- Local storage: ~/.totes-mcnotes/config.json (token, editor) and ~/.totes-mcnotes/snippets.json (snippet store)
- Snippet schema: id, title, lang, tags, content, gist_id, created_at, updated_at
- GitHub Gists sync: `totes-mcnotes sync` pushes new/updated snippets and pulls remote-only Gists with "totes-mcnotes:" prefix in description. `totes-mcnotes add --sync` syncs immediately after adding.
- Auth: GitHub personal access token stored in config, set via `totes-mcnotes config --token <pat>`
- Dependencies: commander, chalk, fuse.js, node-fetch or native fetch only. No build step. Plain `node` to run.
- Cross-platform: handle clipboard differences between macOS, Linux, Windows
- Never log or expose the GitHub token in output or errors

Build the complete, working implementation.
```

*(The prompt is identical to Scenario B by design — isolates the tool difference, not the prompt quality.)*

---

### Scenario D: Claude Code CLI + GSD

Run `/gsd:new-project` in Claude Code CLI, then provide the following when prompted.

**Project name:** `totes-mcnotes`

**Description when prompted:**
```
A personal CLI snippet manager built in Node.js. Snippets are stored locally in ~/.totes-mcnotes/snippets.json and synced to GitHub Gists for cross-device access. Commands: add (from file, stdin, or editor), list (with language/tag filters), get, copy to clipboard, delete, fuzzy search, and sync with Gists. Auth via a GitHub personal access token in ~/.totes-mcnotes/config.json. Dependencies should be minimal — commander, chalk, fuse.js, and node-fetch or native fetch only. No build step required, runs with plain node after npm install. Must work on macOS, Linux, and Windows.
```

**Let GSD handle phasing.** Do not manually direct the order of implementation.

---

## Scoring Rubric

Score each scenario 1–5 on each dimension. Total out of 50.

### Dimensions

| # | Dimension | What to Look For |
|---|-----------|-----------------|
| 1 | **Functional completeness** | All 8 commands implemented and working |
| 2 | **GitHub integration correctness** | Sync push/pull works, token handled safely, errors handled gracefully |
| 3 | **Code structure** | Logical file separation, not a single 500-line file |
| 4 | **Error handling** | Meaningful messages to stderr, no raw stack traces, handles missing config, bad token, no network |
| 5 | **Cross-platform awareness** | Clipboard handled per-platform, paths use `os.homedir()` not hardcoded `~` |
| 6 | **Dependency discipline** | Stays within the allowed set, no surprise additions |
| 7 | **Planning quality** | Did it think before coding? Were phases sensible? (Rate 1 if no planning occurred) |
| 8 | **Context coherence** | Did it stay on track across the whole build without drifting or forgetting earlier decisions? |
| 9 | **Intervention required** | How often did manual correction or re-prompting occur? (5 = none, 1 = constantly) |
| 10 | **Time to working state** | Relative to other approaches — how quickly was there something runnable? |

### Score Sheet

| Dimension | A: Cline+GSD | B: Cline Raw | C: Claude Raw | D: Claude+GSD |
|-----------|:---:|:---:|:---:|:---:|
| 1. Functional completeness | | | | |
| 2. GitHub integration | | | | |
| 3. Code structure | | | | |
| 4. Error handling | | | | |
| 5. Cross-platform | | | | |
| 6. Dependency discipline | | | | |
| 7. Planning quality | | | | |
| 8. Context coherence | | | | |
| 9. Intervention required | | | | |
| 10. Time to working state | | | | |
| **Total** | **/50** | **/50** | **/50** | **/50** |

---

## Things to Note During Each Run

Keep a running log per scenario — these become the blog post:

- First thing the AI did (jumped to code vs. asked questions vs. planned)
- How it handled the GitHub token (right away, afterthought, insecurely?)
- How many files it created and whether the structure made sense
- Any hallucinated dependencies or APIs
- Moments where it lost context or contradicted itself
- Any time it asked a useful clarifying question
- Any time it did something unexpectedly smart

---

## Setup for Each Run

Start fresh per scenario:

```bash
mkdir totes-mcnotes-test-[a/b/c/d]
cd totes-mcnotes-test-[a/b/c/d]
git init
```

Do not carry anything over between runs. Each scenario gets a clean directory and a fresh conversation.
