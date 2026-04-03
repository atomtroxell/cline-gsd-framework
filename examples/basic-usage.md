# How to Actually Use the GSD Framework

This isn't some theoretical guide - these are real examples of how you'd use the GSD Framework in your actual work.

## Example 1: Starting a New Project (The Basics)

**Command:** `/gsd-new-project`

**What you're doing:** You want to create a new TypeScript/React app and don't want to deal with all the boilerplate.

**How it works:**

1. **Cline asks you for the basics:**
   - Project name: `my-react-app` (obviously)
   - Brief description: `A modern React application with TypeScript` 
   - Target platform: `Web` (or mobile, CLI, whatever)
   - Primary tech stack: `TypeScript, React, Vite` (or whatever you're into)

2. **Cline does the boring setup work:**
   - Creates a proper project structure (following best practices, not just random folders)
   - Sets up all the config files (package.json, tsconfig.json, etc.)
   - Initializes a git repository (because you should always use version control)
   - Creates basic React components (so you have something to start with)
   - Sets up development scripts (so you can actually run the thing)

3. **What you get:** A fully functional React project that's ready for you to start coding. No more "npm init" and copying configs from old projects.

## Example 2: Planning a Phase (Breaking Down Work)

**Command:** `/gsd-plan-phase`

**What you're doing:** You have an existing project and need to figure out how to implement the authentication feature without missing anything important.

**How it works:**

1. **Cline asks about what you're planning:**
   - Phase name: `Authentication Implementation` 
   - Primary objective: `Add user authentication with JWT`
   - Constraints: `Must work with existing backend API`

2. **Cline does the planning work:**
   - Looks at your current project structure (what's already there)
   - Breaks authentication down into actual tasks:
     1. Create authentication context/store (state management)
     2. Implement login/logout components (UI)
     3. Add protected routes (security)
     4. Set up token management (the important stuff)
   - Figures out dependencies and risks (what needs to happen first, what could go wrong)
   - Creates a real implementation plan (not just a to-do list)

3. **What you get:** A detailed plan that tells you exactly what to build, in what order, and what to watch out for.

## Example 3: Strategic Analysis (Before You Waste Time)

**Command:** `/project-sentinel`

**What you're doing:** You're thinking about adding real-time chat support to your e-commerce platform, but you want to know if it's a good idea before spending weeks on it.

**How it works:**

1. **Cline asks about your idea:**
   - Project name: `E-commerce Platform`
   - Feature: `Real-time chat support`
   - Goals: `Improve customer support, reduce response time`

2. **Cline does strategic analysis:**
   - Looks at the context (does this make sense for your project?)
   - Assesses architectural risks (will this break everything?)
   - Reviews implementation feasibility (can this actually be built?)
   - Gives it a success probability score (is this likely to work?)

3. **What you get:** A strategic brief that tells you:
   - The executive summary (should you do this or not?)
   - Top 5 risks (what could go wrong)
   - Architecture recommendations (how to build it if you decide to)
   - Success probability (percentage chance it'll actually help)
   - Critical path items (what absolutely must work)

## Example 4: Design & Implementation (All in One)

**Command:** `/architect-builder`

**What you're doing:** You need to design AND implement a payment processing system. You don't want to spend weeks designing something that can't be built.

**How it works:**

1. **Cline asks for requirements:**
   - System: `Payment Processing`
   - Requirements: `Handle multiple payment methods, PCI compliance, retry logic`

2. **Cline does design AND implementation:**
   - **Phase 1: Design** - Analyzes what you need, designs the system components (PaymentGateway, TransactionManager, etc.), creates API contracts, documents decisions
   - **Phase 2: Build** - Immediately implements the core abstractions based on the design, creates working code, tests the architectural decisions

3. **What you get:** A complete system design AND the actual working implementation code. No more designing in a vacuum.

## Example 5: Code Review (Like Having a Senior Developer Look at Your Code)

**Command:** `/senior-reviewer`

**What you're doing:** You've written a checkout form component and want someone to review it before you merge it. But you don't have a senior developer handy.

**How it works:**

1. **Cline asks what to review:**
   - Code location: `src/components/CheckoutForm.tsx`
   - Purpose: `Handles checkout process with validation`

2. **Cline reviews like a senior developer:**
   - Reads and analyzes your actual code
   - Checks for: code quality and readability, architectural alignment, performance issues, security problems, testing coverage
   - Gives you actionable feedback (not just "this looks good")

3. **What you get:** Expert code review with specific recommendations on what to fix and how to improve it.

## Example 6: Finding the Actual Problem (Not Just Symptoms)

**Command:** `/root-cause-protocol`

**What you're doing:** Users can't complete purchases intermittently. It happens in production but you can't reproduce it locally. You need to figure out what's actually broken.

**How it works:**

1. **Cline asks about the problem:**
   - Symptom: `Purchase fails randomly for some users`
   - Context: `Occurs in production, not reproducible locally`

2. **Cline does systematic problem diagnosis:**
   - Analyzes the problem systematically (not just guessing)
   - Generates and tests hypotheses (what could be causing this?)
   - Looks for patterns in the data (when does it happen? to whom?)
   - Identifies the actual root cause (not just surface symptoms)

3. **What you get:** A root cause analysis that tells you:
   - The actual problem (e.g., race condition in payment processing)
   - Evidence supporting the conclusion (why we think this is it)
   - Recommended fix (how to solve it)
   - Prevention strategies (how to avoid it in the future)

## Tips for Actually Using This Stuff

### 1. Be Clear About What You Want
- Be specific about requirements and constraints
- Include relevant technical details (what stack, what dependencies)
- Mention existing codebase (so it knows what's already there)

### 2. Trust the Process
- These workflows were designed by people who've actually built things
- Follow the structured approach (it works better than winging it)
- Don't skip the analysis phases (they save time later)

### 3. Make It Yours
- Update slash commands with your personal preferences (run the customization script)
- Adjust methodology files if needed (but keep them style-agnostic)
- Add your own workflows following the same pattern

### 4. Work Iteratively (Like a Human)
- Start with `/project-sentinel` for big decisions
- Use `/gsd-new-project` for new projects
- Plan phases with `/gsd-plan-phase`
- Execute with `/gsd-execute-phase`
- Verify with `/gsd-verify-work`
- Ship with `/gsd-ship`

## Common Workflow Patterns

### Complete Project Lifecycle
```
/project-sentinel → /gsd-new-project → /gsd-plan-phase → 
/gsd-execute-phase → /gsd-verify-work → /gsd-ship
```

### Design-Implementation Loop
```
/architect-builder → /senior-reviewer → /recursive-improver
```

### Problem-Solving Flow  
```
/root-cause-protocol → /architect-builder → /gsd-execute-phase
```

## When Things Don't Work

If a slash command isn't working:
1. Check that you have a personal agent file configured (you need this)
2. Verify the slash command file references your agent correctly (run the customization script)
3. Ensure methodology files are in the correct location (check the installation)
4. Restart Cline if commands don't appear (the classic fix)

See [INSTALLATION.md](../docs/INSTALLATION.md) for more troubleshooting tips. The goal is to get you building things faster, not fighting with setup. 🚀