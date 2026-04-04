# GSD Methodology: New Project Workflow (Kanban-Enhanced)

**Clean, style-agnostic project initialization framework with Cline Kanban integration**

## Purpose
Systematic approach to initializing new software projects with integrated Kanban workflow management. This methodology focuses on structure, setup, and best practices without embedded personal style preferences, while providing seamless Kanban board integration.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your coding style to the output
4. **Kanban Integration**: This workflow automatically creates and manages Kanban boards

## Mode Switching Protocol

### Phase 1: Initial Analysis (PLAN MODE)
- **Purpose**: Understand project requirements and constraints
- **Activities**: Requirements gathering, context analysis, feasibility assessment
- **Mode**: PLAN MODE (analysis and planning)

### Phase 2: Kanban Setup (ACT MODE) 
- **Purpose**: Initialize Kanban board and project structure
- **Activities**: Create Kanban board, set up project directories, initialize git
- **Mode**: ACT MODE (implementation and execution)

### Phase 3: Project Scaffolding (ACT MODE)
- **Purpose**: Create project scaffolding and development environment
- **Activities**: Create configuration files, set up tooling, create documentation
- **Mode**: ACT MODE (implementation and execution)

## Methodology

### Project Initialization Phase with Kanban Integration

I need to start a new project with integrated Kanban workflow. Before writing any code, follow this structured approach:

  ### **Phase 1: Efficient Project Context Analysis (PLAN MODE)**

  **Switch to PLAN MODE** for requirements analysis and planning.

  **IMPORTANT: Use efficient scanning patterns**
  - **pattern-based analysis**: Check for existing GSD/Kanban patterns before deep analysis
  - **metadata-first scanning**: Start with gsd-manifest.json, package.json, README.md if they exist
  - **high-level scanning**: Use `list_files . --recursive=false` for top-level view only
  - **deferred analysis**: Only read specific files when patterns indicate necessity
  - **template-based approach**: Use common project templates to avoid over-analysis

  1. **Efficient Project Context Analysis**
     - Ask for: Project name, brief description, target platform (web, mobile, TV, CLI, etc.)
     - Determine: Primary language/framework, deployment target, any existing constraints
     - **Pattern detection**: Check for existing project patterns in directory structure
     - **Kanban Integration**: Determine appropriate Kanban board structure based on project type and existing patterns

  2. **Kanban Board Planning with Pattern Efficiency**
     - Plan board columns: Backlog → Planning → Execution → Verification → Shipping → Done
     - Define initial tasks for project setup phase based on common patterns
     - Plan task dependencies and parallel execution strategy using known GSD workflow patterns
     - **Avoid over-analysis**: Use template-based approach for common project types

### **Phase 2: Kanban Board & Project Setup (ACT MODE)**

**Switch to ACT MODE** for implementation.

3. **Kanban Board Creation**
   - Create new Kanban board for the project
   - Set up standard GSD columns with appropriate workflows
   - Create initial task cards for project setup phase
   - Configure auto-commit and dependency chain settings

4. **Project Structure Creation**
   - Create standard project structure based on industry best practices
   - Set up basic configuration files (package.json, .gitignore, etc.)
   - Initialize git repository with initial commit
   - **Kanban Integration**: Link git repository to Kanban board

### **Phase 3: Development Environment Setup (ACT MODE)**

5. **Development Environment Configuration**
   - Configure tooling (development server, testing, linting if applicable)
   - Set up basic development scripts
   - Create environment configuration template
   - **Kanban Integration**: Create script shortcuts in Kanban settings

6. **Documentation Setup with Kanban Tasks**
   - Create README with project structure and Kanban workflow instructions
   - Add basic documentation files
   - Set up any required configuration
   - **Kanban Integration**: Create documentation tasks in appropriate columns

### **Phase 4: Initial Task Creation (PLAN MODE)**

**Switch to PLAN MODE** for task planning.

7. **Initial Task Planning**
   - Break down first phase of work into manageable tasks
   - Create task cards in Backlog column
   - Define task dependencies and priorities
   - Estimate effort and assign resources

### **Proactive Guidance Protocol**

**After each phase completion, Cline must proactively guide the user to the next obvious step:**

#### Phase Completion Guidance Rules:
1. **Always provide a clear summary** of what was accomplished in the completed phase
2. **Explicitly ask "What would you like to do next?"** with the most logical next step as the first option
3. **Provide 2-3 contextually appropriate next steps** based on the current project state
4. **Include Kanban-specific guidance** for board management and task progression
5. **Maintain workflow momentum** by reducing decision paralysis

#### Phase-Specific Guidance Prompts:

**After Phase 1 (Context Analysis):**
```
✅ **Phase 1 Complete: Project Analysis & Planning**
- Project context analyzed: [PROJECT_NAME]
- Requirements gathered and documented
- Kanban board structure planned

**What would you like to do next?**
1. **Proceed to Phase 2: Create Kanban board and project structure** (Recommended)
2. Review and modify the project analysis
3. Adjust Kanban board planning before implementation
```

**After Phase 2 (Kanban & Project Setup):**
```
✅ **Phase 2 Complete: Kanban Board & Project Setup**
- Kanban board created with GSD workflow columns
- Project directory structure established
- Git repository initialized with initial commit

**What would you like to do next?**
1. **Proceed to Phase 3: Set up development environment** (Recommended)
2. Review Kanban board configuration
3. Add additional project setup tasks to Backlog
```

**After Phase 3 (Development Environment):**
```
✅ **Phase 3 Complete: Development Environment Setup**
- Development tooling configured
- Script shortcuts created in Kanban
- Documentation initialized

**What would you like to do next?**
1. **Proceed to Phase 4: Create initial task cards** (Recommended)
2. Test development environment setup
3. Review and enhance documentation
```

**After Phase 4 (Initial Task Creation):**
```
✅ **Phase 4 Complete: Initial Task Planning**
- First phase of work broken down into tasks
- Task cards created in Backlog column
- Dependencies and priorities defined

**What would you like to do next?**
1. **Begin execution: Move first task to Planning column** (Recommended)
2. Review and adjust task breakdown
3. Add more detailed task descriptions or acceptance criteria
4. Start the first task in Execution column
```

### Methodology Principles

- **Structured approach:** Follow systematic project initialization
- **Best practices:** Apply industry-standard patterns
- **Flexibility:** Adapt to project requirements
- **Completeness:** Set up all essential project components
- **Kanban Integration:** Seamless workflow management from day one
- **Mode Awareness:** Proper Plan/Act mode switching for each phase

### Action Plan

Before proceeding, I need to provide:
- Project name: [I'll provide]
- Brief description: [I'll provide]  
- Target platform: [I'll provide]
- Primary tech stack: [I'll provide or use sensible defaults]

Once I provide this information, proceed immediately with:

**Phase 1 (PLAN MODE):**
1. Analyzing project requirements and constraints
2. Planning Kanban board structure
3. Defining initial task breakdown

**Phase 2 (ACT MODE):**
4. Creating Kanban board and project structure
5. Initializing git repository and configuration
6. Setting up development environment

**Phase 3 (ACT MODE):**
7. Creating documentation and script shortcuts
8. Configuring Kanban board settings

**Phase 4 (PLAN MODE):**
9. Creating initial task cards in Backlog
10. Defining dependencies and priorities

**Do not ask for confirmation on standard setup steps.** Use judgment for common patterns. Flag only genuinely critical decisions.

### Kanban Integration Notes

#### Board Management Commands
```
# Initialize Kanban board for this project
kanban init --project-name "[PROJECT_NAME]" --template gsd-workflow

# Create initial task cards
kanban create-task "Project Setup: Directory Structure" --column "Backlog"
kanban create-task "Project Setup: Configuration Files" --column "Backlog"
kanban create-task "Project Setup: Development Environment" --column "Backlog"

# Link tasks in dependency chain
kanban link-task [TASK1_ID] [TASK2_ID]
```

#### Auto-Commit Configuration
- Enable auto-commit for completed tasks
- Configure auto-PR for shipping phase
- Set up quality gates between Verification and Shipping columns

#### Script Shortcuts
- Create `npm run dev` shortcut for testing
- Create build and test shortcuts
- Create deployment shortcuts for shipping phase

### Mode Switching Implementation

#### Explicit Mode Transitions
1. **Start in PLAN MODE** for requirements analysis
2. **Switch to ACT MODE** after analysis complete
3. **Return to PLAN MODE** for task planning
4. **Final execution in ACT MODE**

#### Mode Transition Triggers
- **To PLAN MODE**: When analysis, planning, or review is needed
- **To ACT MODE**: When implementation, execution, or setup is needed
- **Automatic Transitions**: Based on phase completion criteria

### Style Integration Note

Apply your personal coding style and preferences from your global Cline agent configuration to all generated code and documentation. Ensure Kanban board management follows your workflow preferences.

### Ready for Input

What is the project name and basic context? Provide:
1. Project name
2. Brief description
3. Target platform
4. Primary tech stack

**The workflow will automatically manage Plan/Act mode switching and Kanban board integration.**