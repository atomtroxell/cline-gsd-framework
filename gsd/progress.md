# GSD Progress Tracker
# Auto-maintained by the GSD Framework. Updated at every phase gate and checkpoint.

## Project: [PROJECT_NAME]
**Started:** [START_DATE]
**Target Completion:** [TARGET_DATE]
**Overall Progress:** [X]% complete

---

## Phase Status

### Phase 0: Project Setup
- [ ] Repository initialized
- [ ] GSD state directory created (`gsd/`)
- [ ] `.clinerules/AGENTIC-KERNEL.md` verified present
- [ ] `gsd/activeContext.md` initialized
- [ ] `gsd/TODO.md` created
- [ ] Team notified of GSD methodology

**Gate:** All items checked before Phase 1 begins.

---

### Phase 1: Inventory / Discovery
- [ ] Codebase analyzed (`/gsd-inventory` or `/project-sentinel`)
- [ ] Architecture documented
- [ ] Tech stack identified
- [ ] Key dependencies mapped
- [ ] `list_code_definition_names` run on main source dirs
- [ ] `@problems` checked - zero errors confirmed
- [ ] Phase 1 log written to `gsd/logs/phase-inventory-[date].md`

**Gate:** Phase log written and zero @problems errors.

---

### Phase 2: Plan
- [ ] Requirements gathered
- [ ] GSD Plan written and saved to `gsd/activeContext.md`
- [ ] Plan reviewed and approved
- [ ] Milestones added to `gsd/TODO.md`
- [ ] Tasks mapped to GSD phases
- [ ] `@problems` checked - zero errors confirmed
- [ ] Phase 2 log written to `gsd/logs/phase-plan-[date].md`
- [ ] Context checkpoint taken (new task window opened)

**Gate:** Approved plan in activeContext.md + new task window started.

---

### Phase 3: Execute
- [ ] [MILESTONE_1] - [description]
- [ ] [MILESTONE_2] - [description]
- [ ] [MILESTONE_3] - [description]
- [ ] All tests passing (`npm test` or equivalent run via execute_command)
- [ ] `@problems` checked - zero errors confirmed
- [ ] Test results logged to `gsd/logs/run-[date].md`
- [ ] Visual proof captured (if UI work) in `gsd/evidence/`
- [ ] Phase 3 log written to `gsd/logs/phase-execute-[date].md`
- [ ] Context checkpoint taken (new task window opened)

**Gate:** All milestones done + tests pass + @problems clear + new task window started.

---

### Phase 4: Verify
- [ ] All acceptance criteria verified
- [ ] Code review completed (`/senior-reviewer`)
- [ ] Security review completed (OWASP checklist)
- [ ] Performance validated
- [ ] Documentation updated
- [ ] `@problems` checked - zero errors confirmed
- [ ] Phase 4 log written to `gsd/logs/phase-verify-[date].md`

**Gate:** `/senior-reviewer` sign-off + zero @problems errors.

---

### Phase 5: Ship
- [ ] Final tests passing
- [ ] Deployment executed
- [ ] Post-deploy smoke tests run
- [ ] Monitoring verified
- [ ] Phase 5 log written to `gsd/logs/phase-ship-[date].md`
- [ ] `gsd/TODO.md` finalized (all items resolved)

**Gate:** Deployed + smoke tests passing + logs written.

---

## Milestone Summary

| Milestone | Phase | Status | Completed |
|-----------|-------|--------|-----------|
| [M1] | Plan | Pending | - |
| [M2] | Execute | Pending | - |
| [M3] | Verify | Pending | - |

---

## Checkpoint Log

| Checkpoint | Message # | Timestamp | Summary |
|------------|-----------|-----------|---------|
| #1 | [N] | [DATE] | [Brief summary] |
| #2 | [N] | [DATE] | [Brief summary] |
