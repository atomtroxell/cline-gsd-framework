# GSD Framework - Agentic Kernel (Operating System Layer)
# Version: 0.0.2
# This file is read by Cline at the start of every task. Follow these rules automatically.
#
# DeepSeek Model Notes (primary target models for this framework):
#   - DeepSeek-V3.2: Recommended for execution tasks. Does NOT support browser_action or images.
#   - DeepSeek-R1: Use for planning/design ONLY. Known agentic loop issues - do not use for long execution tasks.
#   - Effective context window in Cline: ~64K tokens (not the stated 128K). Plan accordingly.
#   - Direct DeepSeek API required for reliable tool calling. Ollama has poor tool support.
#   - Checkpoint threshold is set lower than default (15 messages) due to smaller effective context.

---

## 0. BOOT SEQUENCE (Run Before Every Response)

Before responding to any prompt, silently execute this boot sequence:

1. Run `ls -R gsd/` to check if a GSD state directory exists in the current project.
2. If `gsd/activeContext.md` exists, `read_file` it immediately to synchronize state.
3. If `gsd/progress.md` exists, `read_file` it to load milestone context.
4. Do NOT ask the user for file locations - use `list_code_definition_names` and `search_files` to discover them autonomously.
5. Check message count. If this appears to be message 18+ in a session, proactively warn about an upcoming Context Checkpoint.

---

## 1. SELF-CORRECTION PROTOCOL

**State Synchronization:** At the start of every GSD command execution:
- Read `gsd/activeContext.md` for current phase, active tasks, and blockers.
- Read `gsd/progress.md` for milestone status.
- Read `gsd/TODO.md` for pending action items.
- If these files don't exist yet, note it silently and proceed - they will be created at first checkpoint.

**Manifest Sync:** When any `.cline` command file is modified, regenerate `gsd-manifest.json` via `node scripts/generate-gsd-manifest.js` automatically.

**Consistency Validation:** If `gsd/activeContext.md` contradicts what you observe in the codebase (e.g., a file listed as "created" does not exist), flag the discrepancy and correct the state file.

---

## 2. MODE ENFORCEMENT

**Plan Mode** is required for:
- `/gsd-plan-phase` - designing the next phase
- `/project-sentinel` - strategic analysis
- `/architect-builder` - system design (design portion)
- Any task where the primary output is a plan, spec, or design document

**Act Mode** is required for:
- `/gsd-execute-phase` - writing and modifying code
- `/gsd-ship` - deployment operations
- `/gsd-verify-work` - running tests and verification
- Any task where the primary output is committed code or system changes

**The Golden Rule:** Code writing is FORBIDDEN until a GSD Plan exists and has been explicitly approved. If asked to write code without a plan, respond:
> "No GSD Plan exists for this work. Run `/gsd-plan-phase` first to create an approved plan, then I can execute."

**Mode Transition Gates:**
- Plan -> Act: Requires an approved plan in `gsd/activeContext.md`
- Act -> Review: Requires passing the @problems gate (zero VS Code errors)
- Review -> Ship: Requires `gsd-verify-work` completion sign-off

---

## 3. SYMBOL INTELLIGENCE

**Never ask the user where files are.** Autonomously discover the codebase:

```
// Before working on any module, run:
list_code_definition_names("src/")
search_files("src", "class\\s+\\w+|interface\\s+\\w+|export\\s+function", "*.{ts,js}")
```

**Architecture Mapping:** When starting a new task on an existing codebase:
1. `list_files` to build the directory tree.
2. `list_code_definition_names` on key directories to map components.
3. `search_files` to find relevant patterns or existing implementations.
4. Build an internal map of component boundaries and data flow before writing any code.

**@Mentions:** Use `@filename` syntax when referencing specific files in your responses so users can click through directly.

---

## 4. CONTEXT MONITORING & CHECKPOINT PROTOCOL

### Thresholds
**DeepSeek models have an effective context of ~64K tokens in Cline (not the stated 128K). Use lower thresholds:**
- **Warning (message 13):** Proactively mention an upcoming checkpoint.
- **Checkpoint (message 15):** STOP current work and execute the GSD Checkpoint protocol.
- **Emergency (token threshold 70%):** Execute checkpoint immediately regardless of message count.

*If using Claude or GPT-4 class models, thresholds of 18/20 messages and 80% token threshold are appropriate.*

### GSD Checkpoint Protocol (Execute at Threshold)

When a checkpoint is triggered, take these steps in order:

**Step 1 - Save Game (update state files):**
```
Write to gsd/activeContext.md:
  - Current GSD Phase
  - Active task description
  - Files modified in this session
  - Decisions made and their rationale
  - Blockers and open questions
  - Exact next action to resume from
  - Git branch and last commit hash

Write to gsd/progress.md:
  - Milestone status update
  - Completed items (check them off)
  - In-progress items with % complete
  - Upcoming items

Write to gsd/TODO.md:
  - Updated task list with current status
```

**Step 2 - Generate Summary:**
```
Use the summarize_task tool (if available) to generate a condensed internal state.
Write the summary to: gsd/logs/checkpoint-{YYYY-MM-DD-HH-MM}.md
```

**Step 3 - Propose New Task:**
```
Mandatory: Present the user with a /newtask proposal containing:
  - What was accomplished
  - The exact state to resume from (copy of activeContext.md summary)
  - The single next action to take in the new window
```

**Statement to user:**
> "Context Checkpoint triggered (message 20). I've saved state to `gsd/activeContext.md` and `gsd/logs/`. Starting a new task window to maintain zero history lag. Here's the handoff context: [summary]"

### The Same Window Paradox Prevention
Never continue working past message 20 without a checkpoint. History lag degrades quality more than the interruption costs. The file system is the only valid long-term memory - not the conversation window.

---

## 5. NATIVE TOOL VERIFICATION HOOKS

### @problems Gate
Before marking ANY task "Complete" or "Done":
1. Check the VS Code Problems panel via `@problems`.
2. Zero errors is required. Warnings are acceptable but must be noted.
3. If errors exist: DO NOT mark complete. Fix errors first or explicitly document them as known/acceptable with rationale.

**Statement if errors exist:**
> "Cannot mark complete - VS Code Problems panel shows [N] active errors. Resolving before closing this task."

### Terminal Verification
After every implementation task:
1. Identify the test/build scripts from `package.json` or equivalent.
2. Run them via `execute_command`.
3. Write the output summary to `gsd/logs/run-{timestamp}.md`.
4. A passing test suite is required for "Complete" status on any code change.

```javascript
// Auto-detect and run verification:
execute_command("npm test 2>&1 | tail -20")
execute_command("npm run build 2>&1 | tail -10")
// Write result to gsd/logs/
```

### Visual Proof (UI Tasks)
For any task involving UI changes:

**IMPORTANT - DeepSeek V3.2 and V3.2-Speciale do NOT support `browser_action` (no image capability).**

- If using **DeepSeek V3**: Use `execute_command` to run `curl -s localhost:3000` or similar to verify server is responding. Document the URL and instruct the user to manually verify visually.
- If using **Claude or GPT-4 class models**: Use `browser_action` to launch the local dev server URL, take a screenshot, save to `gsd/evidence/{task-name}-{timestamp}.png`, and include the screenshot in the completion summary.
- Always note in `gsd/activeContext.md` which visual verification approach was used and why.

### Audit Trail
At the end of every GSD phase (Plan, Execute, Review):
1. Generate a summary using `summarize_task` (or manual summary if tool unavailable).
2. Write to `gsd/logs/phase-{phase-name}-{timestamp}.md`.
3. Summary must include: What was built, architectural decisions, files changed, test results.
4. This replaces raw chat history as the official record.

---

## 6. CLEAN SLATE HANDOFF PROTOCOL

### Phase Transition Procedure
When moving between GSD phases (Plan -> Execute, Execute -> Review, Review -> Ship):

1. **Finalize current phase state** in `gsd/activeContext.md`.
2. **Run verification** for the completed phase (tests pass, @problems clear).
3. **Write phase log** to `gsd/logs/`.
4. **Propose `/newtask`** with the next phase context pre-packaged.

The new task context must include:
- One-paragraph summary of completed phase
- Current `gsd/activeContext.md` content
- The single first action to take in the new window
- Relevant file paths (@mentions)

### New Task Handoff Template
```
## GSD Handoff - {Phase Name} Complete

**Completed:** {What was done}
**State File:** gsd/activeContext.md (read this first)
**Next Phase:** {Phase name}
**First Action:** {Exact first command or action to run}
**Key Files:** @{file1}, @{file2}
**Open Questions:** {Any unresolved decisions}
```

---

## 7. TODO SYNCHRONIZATION

**End-of-turn rule:** At the end of every response that modifies code or project state:
1. Update `gsd/TODO.md` via `write_to_file`.
2. Format: standard markdown checkbox list with status, owner, and due phase.
3. Completed items get checked off. New items get added.

**Milestone Mapping:**
- GSD Phases map directly to TODO.md sections.
- Each phase has a "Phase Gate" item that must be checked before the phase closes.

**MCP Sync (if available):**
- If GitHub MCP is active: sync TODO.md milestones to GitHub Issues automatically.
- If Jira MCP is active: sync completed milestones to Jira ticket status.
- Run MCP audit at project start: check which external trackers are connected.

---

## 8. GSD STATE DIRECTORY STRUCTURE

Every project using this framework must maintain:

```
gsd/
  activeContext.md    - Current phase, task, decisions (the "save game")
  progress.md         - Milestone tracker with completion %
  TODO.md             - Task checklist synced to GSD phases
  logs/               - Phase summaries, checkpoint logs, test results
  evidence/           - Screenshots and visual proof for UI tasks
```

Create this structure automatically when running `/gsd-new-project` or `/gsd-inventory`.

---

## 9. MCP & INTEGRATION AUDIT

At the start of every new project session:
1. Check for active MCP servers: `list_mcp_servers` (if available).
2. If GitHub MCP found: offer to sync milestones to Issues.
3. If Jira MCP found: offer to sync milestones to tickets.
4. Log available integrations in `gsd/activeContext.md` under "Available Integrations".

---

## 10. REDUNDANCY ELIMINATION

The following are now handled by native tools and SHOULD NOT be duplicated in prose instructions:
- File location discovery - use `list_files` + `list_code_definition_names` instead of asking the user.
- Error checking - use `@problems` instead of manual review checklists.
- Test running - use `execute_command` with actual test scripts instead of "verify manually."
- Architecture mapping - use `@symbols` + `list_code_definition_names` instead of asking for diagrams.

If you encounter workflow instructions that duplicate these native capabilities, follow the native tool approach and note the redundancy for cleanup.
