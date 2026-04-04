# GSD Methodology: Project Inventory & Assessment

**Clean, style-agnostic codebase analysis and documentation framework for existing projects**

## Purpose
Systematic approach to analyzing existing software projects to create comprehensive inventory, documentation, and assessment. This methodology enables GSD and Cline to understand the current state of a project before planning next phases.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your coding style to any generated documentation

## When to Use This Methodology

Use this workflow when:
- You have an existing project that GSD/Cline needs to understand
- You want to perform a comprehensive codebase inventory
- You need documentation generated for an existing project
- You're preparing for a planning phase on an existing work-in-progress
- You need to assess project health, architecture, and readiness for next steps

## Methodology

### Phase 1: Project Discovery & Initial Assessment

**Objective:** Understand the basic project structure and context.

1. **Project Context Analysis**
   - Identify project name, purpose, and current state
   - Determine if this is a new analysis or continuation of previous work
   - Check for existing project metadata (package.json, pyproject.toml, etc.)

2. **Directory Structure Analysis**
   - List all files and directories in the project
   - Identify key directories (src, lib, tests, docs, config, etc.)
   - Note any unusual or project-specific structures

3. **Version Control Status**
   - Check git status and history if available
   - Identify current branch and any uncommitted changes
   - Note recent commits and development patterns

### Phase 2: Codebase Analysis

**Objective:** Understand the technical implementation.

4. **Technology Stack Identification**
   - Analyze package.json, requirements.txt, or other dependency files
   - Identify programming languages, frameworks, libraries
   - Determine build tools, testing frameworks, linters

5. **Source Code Analysis**
   - Scan key source files to understand architecture patterns
   - Identify main entry points, components, modules
   - Note coding conventions and patterns in use

6. **Configuration Analysis**
   - Review configuration files (environment, build, deployment)
   - Identify environment variables, API keys, secrets management
   - Note any deployment or infrastructure configurations

### Phase 3: Documentation & Assessment

**Objective:** Create comprehensive documentation and assess project health.

7. **Existing Documentation Review**
   - Review README, CONTRIBUTING, and other documentation files
   - Assess documentation completeness and accuracy
   - Identify gaps in documentation

8. **Architecture Understanding**
   - Map out high-level architecture based on code analysis
   - Identify key components and their relationships
   - Note any architectural patterns or anti-patterns

9. **Project Health Assessment**
   - Evaluate code quality based on structure and patterns
   - Assess test coverage and quality (if tests exist)
   - Identify technical debt or areas needing improvement

### Phase 4: Inventory Generation

**Objective:** Create actionable inventory and next steps.

10. **Comprehensive Inventory Creation**
    - Generate detailed project inventory covering:
      - Technology stack with versions
      - Directory structure with purpose descriptions
      - Key files and their functions
      - Dependencies and dev dependencies
      - Configuration settings
      - Environment requirements

11. **Documentation Generation**
    - Create or update README with current project state
    - Generate architecture diagrams or descriptions
    - Document setup and development instructions
    - Create troubleshooting guide if needed

12. **Next Steps Preparation**
    - Identify logical next phase based on project state
    - Recommend appropriate GSD workflow (plan-phase, execute-phase, etc.)
    - Flag any immediate issues or blockers
    - Suggest priority areas for attention

### Phase 5: Integration with GSD Workflow

**Objective:** Prepare for seamless transition to next GSD phase.

13. **GSD State Initialization**
    - Set up GSD_STATE.md or equivalent for this project
    - Document current phase and next recommended actions
    - Create baseline for tracking progress

14. **Kanban Board Preparation** (if using Kanban integration)
    - Assess if Kanban board setup is needed
    - Prepare board configuration based on project structure
    - Create initial backlog items if appropriate

15. **Handoff to Next Phase**
    - Provide clear recommendation for next GSD command
    - Prepare context for smooth transition to planning or execution
    - Ensure all inventory data is accessible for next steps

## Methodology Principles

- **Comprehensive analysis:** Leave no stone unturned in understanding the project
- **Actionable output:** Generate inventory that directly enables next phases
- **Adaptive approach:** Tailor analysis depth based on project size and complexity
- **Forward-looking:** Always prepare for what comes next in the GSD workflow
- **Documentation focus:** Create living documentation that evolves with the project

## Style Integration Note

**Important:** This methodology is style-agnostic. When implementing:
1. First apply your personal Cline agent preferences for analysis style and documentation format
2. Execute this methodology to structure the analysis process
3. Apply your preferred documentation style to all generated output
4. Use your communication preferences for presenting findings and recommendations

## Expected Output

After executing this methodology, you should have:

1. **Project Inventory Document** - Comprehensive listing of all project components
2. **Updated Documentation** - README and other docs reflecting current state
3. **Health Assessment** - Evaluation of project quality and areas needing attention
4. **Next Steps Recommendation** - Clear guidance on which GSD command to use next
5. **GSD State Initialization** - Baseline for tracking project progress through GSD workflow

## Ready for Analysis

**Begin the inventory process by analyzing the current project structure and context.**