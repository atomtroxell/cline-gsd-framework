# GSD Definition of Done (DoD)
# Version: 0.0.2 - Updated with Native Tool Hooks
#
# Every task must pass ALL applicable gates before being marked Complete.
# These are mandatory, not optional checklists.

---

## Universal Gates (Required for ALL tasks)

### Gate 1: @problems - Zero Errors
```
Check the VS Code Problems panel via @problems.
PASS: Zero errors. Warnings must be noted but do not block.
FAIL: Any active errors exist.
Action on FAIL: Fix errors before marking complete. Do NOT mark "done" with active errors.
```

**Statement on fail:**
> "Cannot mark complete - @problems shows [N] active errors. Fixing before closing task."

### Gate 2: Terminal Verification
```
Identify test/build scripts from package.json (or equivalent).
Run via: execute_command("npm test 2>&1 | tail -30")
Run via: execute_command("npm run build 2>&1 | tail -15")
Write output summary to: gsd/logs/run-{YYYY-MM-DD-HH-MM}.md
PASS: Tests exit 0, build succeeds.
FAIL: Any test failures or build errors.
```

### Gate 3: State File Updated
```
gsd/activeContext.md must be updated with:
  - Files modified
  - Decisions made
  - Exact resume point
  - Milestone status change (if any)
```

### Gate 4: TODO.md Updated
```
gsd/TODO.md must reflect current task status:
  - Completed tasks checked off
  - New tasks discovered added
  - Blocked items documented with reason
```

---

## Phase-Specific Gates

### Plan Phase Gates
- [ ] Requirements documented in `gsd/activeContext.md`
- [ ] Plan explicitly approved by user
- [ ] Milestones added to `gsd/TODO.md` and `gsd/progress.md`
- [ ] Architecture mapped using `list_code_definition_names` (no manual asking)
- [ ] @problems: Zero errors
- [ ] Phase log written to `gsd/logs/phase-plan-{date}.md`
- [ ] **New Task Window:** `/newtask` or `new_task` tool called to begin Execute phase with clean context

**Plan Phase Log Template (gsd/logs/phase-plan-{date}.md):**
```markdown
# Phase: Plan - Log
Date: {DATE}
Duration: {DURATION}
Model: {MODEL} ({PROVIDER})

## What Was Planned
{SUMMARY}

## Architecture Decisions
- {DECISION}: {RATIONALE}

## Milestones Defined
1. {MILESTONE}
2. {MILESTONE}

## Approved Plan
{PLAN SUMMARY}

## Next Phase Context
{HANDOFF SUMMARY FOR NEW TASK WINDOW}
```

---

### Execute Phase Gates
- [ ] Implementation complete per approved plan
- [ ] @problems: Zero errors (mandatory)
- [ ] Tests passing: `execute_command("npm test")` exits 0
- [ ] Test output logged to `gsd/logs/run-{date}.md`
- [ ] Visual proof captured (UI tasks only - see model limitations below)
- [ ] No code was written before Plan phase approval
- [ ] Phase log written to `gsd/logs/phase-execute-{date}.md`
- [ ] **New Task Window:** `/newtask` called to begin Verify phase

**Visual Proof - Model-Dependent:**
- **DeepSeek V3.2+:** `browser_action` unavailable. Use `execute_command("curl -s -o /dev/null -w '%{http_code}' localhost:PORT")` to verify server responds. Note manual visual check required.
- **Claude / GPT-4:** Use `browser_action` to screenshot `localhost:PORT`. Save to `gsd/evidence/{task}-{date}.png`.

**Execute Phase Log Template (gsd/logs/phase-execute-{date}.md):**
```markdown
# Phase: Execute - Log
Date: {DATE}
Duration: {DURATION}
Model: {MODEL} ({PROVIDER})

## What Was Built
{SUMMARY}

## Files Changed
- {FILE}: {CHANGE DESCRIPTION}

## Test Results
- Command: {TEST COMMAND}
- Result: {PASS/FAIL}
- Output: see gsd/logs/run-{date}.md

## Visual Verification
- Method: {browser_action screenshot | curl health check | manual}
- Evidence: {gsd/evidence/filename.png | N/A - DeepSeek}
- Result: {PASS/FAIL}

## Architectural Notes
{ANYTHING WORTH PRESERVING FOR THE VERIFY PHASE}
```

---

### Verify Phase Gates
- [ ] All acceptance criteria verified against plan
- [ ] `/senior-reviewer` executed and report reviewed
- [ ] Security checklist (OWASP Top 10) reviewed
- [ ] @problems: Zero errors
- [ ] Tests passing
- [ ] Audit summary generated via `summarize_task` (or manual summary)
- [ ] Summary written to `gsd/logs/phase-verify-{date}.md`
- [ ] **New Task Window:** `/newtask` called to begin Ship phase

**Verify Phase Log Template (gsd/logs/phase-verify-{date}.md):**
```markdown
# Phase: Verify - Log
Date: {DATE}
Duration: {DURATION}
Model: {MODEL} ({PROVIDER})

## Senior Review Summary
Rating: {A/B/C/D/F}
Critical Issues: {N}
High Priority Issues: {N}

## Acceptance Criteria Results
- [x] {CRITERION}: PASS
- [ ] {CRITERION}: FAIL - {REASON}

## Security Review
OWASP checklist: {PASS/PARTIAL/FAIL}
Key findings: {SUMMARY}

## Production Readiness
Score: {X}/100
Level: {Not Ready | Near Ready | Production Ready}

## Sign-Off
Status: {APPROVED | BLOCKED}
Reason (if blocked): {REASON}
```

---

### Ship Phase Gates
- [ ] Final deployment executed
- [ ] Post-deploy smoke tests run via `execute_command`
- [ ] Monitoring/alerting verified active
- [ ] `gsd/TODO.md` finalized (all items resolved or documented)
- [ ] `gsd/progress.md` marked complete
- [ ] Phase log written to `gsd/logs/phase-ship-{date}.md`
- [ ] Project retrospective noted in `gsd/activeContext.md`

---

## Checkpoint Gate (Context Management)

When message count approaches threshold (13 messages for DeepSeek, 18 for others):

- [ ] `gsd/activeContext.md` updated with full "Save Game" state
- [ ] `gsd/progress.md` updated with milestone status
- [ ] `gsd/TODO.md` updated
- [ ] Checkpoint log written to `gsd/logs/checkpoint-{date}.md`
- [ ] `new_task` tool or `/newtask` proposed to user

**This gate is non-negotiable. Context drift is worse than the interruption.**
