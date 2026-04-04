# GSD Methodology: Project Inventory & Assessment (Kanban-Enhanced)

**Clean, style-agnostic codebase analysis and documentation framework with Cline Kanban integration**

## Purpose
Systematic approach to analyzing existing software projects with integrated Kanban workflow management. This methodology enables GSD and Cline to understand the current state of a project, create comprehensive inventory, and prepare for next planning phases with visual workflow tracking.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your coding style to any generated documentation
4. **Kanban Integration**: This workflow automatically manages Kanban board setup and task tracking

## Mode Switching Protocol

### Phase 1: Project Discovery & Assessment (PLAN MODE)
- **Purpose**: Analyze project structure, technology stack, and current state
- **Activities**: Directory analysis, dependency scanning, architecture assessment
- **Mode**: PLAN MODE (analysis and planning)
- **Kanban Integration**: Plan inventory tasks and documentation structure

### Phase 2: Documentation Generation (ACT MODE)
- **Purpose**: Create comprehensive documentation and inventory
- **Activities**: Generate README, architecture docs, inventory listing
- **Mode**: ACT MODE (implementation and execution)
- **Kanban Integration**: Track documentation tasks on Kanban board

### Phase 3: Next Steps Preparation (PLAN MODE)
- **Purpose**: Plan next GSD phase based on analysis findings
- **Activities**: Assessment reporting, next phase planning, Kanban board preparation
- **Mode**: PLAN MODE (analysis and planning)
- **Kanban Integration**: Prepare board for next workflow phase

## Methodology

### **Phase 1: Efficient Project Discovery & Assessment (PLAN MODE)**

**Switch to PLAN MODE** for comprehensive project analysis.

**IMPORTANT: Use efficient scanning patterns**
- **pattern-based analysis**: Check for existing GSD/Kanban patterns before deep analysis
- **metadata-first scanning**: Start with gsd-manifest.json, package.json, README.md if they exist
- **high-level scanning**: Use `list_files . --recursive=false` for top-level view only
- **deferred analysis**: Only read specific files when patterns indicate necessity
- **template-based approach**: Use common project templates to avoid over-analysis

#### 1. Efficient Project Context Analysis
- Determine if this is a new analysis or continuation of previous work
- Check for existing GSD state files (GSD_STATE.md, .gsd/config.json)
- **Pattern detection**: Check for existing project patterns in directory structure
- **Kanban Integration**: Determine appropriate Kanban board structure based on project type

#### 2. Kanban Board Planning for Inventory Process
- Plan inventory task cards: Discovery → Analysis → Documentation → Assessment → Next Steps
- Define task dependencies for sequential inventory phases
- Plan documentation generation tasks with parallel execution opportunities
- **Avoid over-analysis**: Use template-based approach for common project types

#### 3. Efficient Technology Stack Identification
- **Metadata-first**: Analyze package.json, requirements.txt, or other dependency files
- Identify programming languages, frameworks, libraries with minimal file reading
- Determine build tools, testing frameworks, linters from configuration patterns
- **Pattern efficiency**: Use known technology stack patterns to infer configuration

#### 4. Source Code Analysis Planning
- Plan which source files to analyze based on project structure patterns
- Identify main entry points, components, modules using directory analysis
- Plan architecture understanding with minimal deep file reading
- **Deferred reading**: Only read files when patterns indicate architectural significance

### **Phase 2: Documentation Generation & Inventory (ACT MODE)**

**Switch to ACT MODE** for documentation implementation.

#### 5. Kanban Board Setup for Inventory Workflow
- Create or configure Kanban board for inventory process
- Set up columns: Discovery → Analysis → Documentation → Quality Check → Next Steps
- Create task cards for each inventory phase with clear acceptance criteria
- Configure auto-documentation and quality check workflows

#### 6. Comprehensive Inventory Generation
- Generate detailed project inventory covering:
  - Technology stack with versions (from metadata analysis)
  - Directory structure with purpose descriptions
  - Key files and their functions (based on pattern analysis)
  - Dependencies and dev dependencies
  - Configuration settings and environment requirements

#### 7. Documentation Creation with Quality Gates
- Create or update README with current project state
- Generate architecture diagrams or descriptions based on analysis
- Document setup and development instructions
- Create troubleshooting guide if needed
- **Quality gate**: Review documentation completeness before proceeding

#### 8. Project Health Assessment Implementation
- Evaluate code quality based on structure and patterns
- Assess test coverage and quality (if tests exist)
- Identify technical debt or areas needing improvement
- Generate assessment report with prioritized recommendations

### **Phase 3: Next Steps Preparation & Handoff (PLAN MODE)**

**Switch to PLAN MODE** for planning next GSD phase.

#### 9. GSD State Initialization with Kanban Integration
- Set up GSD_STATE.md or equivalent for this project
- Document current phase and next recommended actions
- Create baseline for tracking progress
- **Kanban Integration**: Link GSD state to Kanban board tasks

#### 10. Next Phase Planning with Multi-Agent Considerations
- Identify logical next phase based on project state
- Recommend appropriate GSD workflow (plan-phase, execute-phase, etc.)
- Plan multi-agent execution strategy if complex next phase
- Flag any immediate issues or blockers requiring attention

#### 11. Kanban Board Preparation for Next Workflow
- Assess if Kanban board needs reconfiguration for next phase
- Prepare board with appropriate columns for planned workflow
- Create initial backlog items for next phase tasks
- Set up dependency chains and parallel execution planning

#### 12. Handoff Protocol for Smooth Transition
- Provide clear recommendation for next GSD command
- Prepare context for smooth transition to planning or execution
- Ensure all inventory data is accessible for next steps
- **Proactive guidance**: Include "what to do next" prompt with recommended command

## Methodology Principles

- **Comprehensive yet efficient analysis:** Use pattern-based scanning to avoid unnecessary file reads
- **Actionable output with Kanban tracking:** Generate inventory that directly enables next phases with visual workflow
- **Adaptive approach:** Tailor analysis depth based on project size and complexity
- **Forward-looking with smooth handoff:** Always prepare for what comes next in the GSD workflow
- **Documentation focus with quality gates:** Create living documentation that evolves with the project

## Style Integration Note

**Important:** This methodology is style-agnostic. When implementing:
1. First apply your personal Cline agent preferences for analysis style and documentation format
2. Execute this methodology to structure the inventory process
3. Apply your preferred documentation style to all generated output
4. Use your communication preferences for presenting findings and recommendations
5. Follow your Kanban workflow preferences for board setup and task management

## Expected Output

After executing this methodology, you should have:

1. **Comprehensive Project Inventory** - Detailed listing of all project components
2. **Updated Documentation** - README and architecture docs reflecting current state
3. **Health Assessment Report** - Evaluation of project quality and areas needing attention
4. **Next Steps Recommendation** - Clear guidance on which GSD command to use next
5. **GSD State Initialization** - Baseline for tracking project progress through GSD workflow
6. **Kanban Board Setup** - Visual workflow for inventory process and next phase preparation

## Kanban-Specific Features

- **Automatic board creation** for inventory workflow
- **Task tracking** for each inventory phase
- **Quality gates** between documentation phases
- **Smooth handoff** to next GSD workflow with prepared board
- **Multi-agent planning** for complex analysis phases

## Ready for Inventory Analysis

**Begin the comprehensive project analysis by switching to PLAN MODE and examining the current directory structure and project context.**