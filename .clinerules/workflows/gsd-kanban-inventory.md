# GSD Kanban Project Inventory Workflow

**Custom slash command: `/gsd-kanban-inventory`**

## Description
Performs comprehensive codebase analysis and documentation for existing projects with integrated Cline Kanban workflow management. This workflow enables GSD and Cline to understand the current state of a project, create detailed inventory, and prepare for next planning phases with visual workflow tracking and automatic mode switching.

## Architecture
This workflow combines three layers:
1. **Personal Preferences:** Your global Cline agent configuration (auto-detected)
2. **GSD Methodology:** Clean, style-agnostic project inventory and assessment framework
3. **Kanban Integration:** Automated Kanban board setup and workflow management
4. **Mode Switching:** Automatic Plan/Act mode transitions based on inventory phase requirements

## Usage
Type `/gsd-kanban-inventory` in Cline chat to analyze the current project with Kanban integration. The system will automatically manage Plan/Act mode switching and Kanban board tracking.

## Workflow Content

**First, load and apply the GSD configuration hierarchy:**

1. **Check project GSD configuration** from `.gsd/config.json` (if exists)
2. **Load user GSD customizations** from `~/.cline/gsd-customizations/` (if exists)
3. **Load GSD core methodology** from framework (protected)
4. **Auto-detect personal Cline agent** from `~/.cline/agents/` (e.g., `aj.md`, `cline-core-agent.md`)
5. **Merge with precedence**: Project > User Customizations > Core Methodology > Personal Agent

**Then, execute the GSD Kanban project inventory methodology from `~/.cline/gsd-methodology/02-kanban-integration/01-core-workflows-kanban/inventory-project-kanban.md`**

**Finally, ensure all generated documentation follows your coding style and communication preferences, and Kanban board is properly configured for next phases.**

### Integration Notes

- **Auto-agent detection:** GSD automatically detects your default Cline agent
- **Comprehensive analysis:** Full codebase inventory, technology stack identification, and architecture assessment
- **Kanban automation:** Automatically creates and manages Kanban board for inventory workflow
- **Automatic mode switching:** Manages Plan/Act transitions throughout inventory process
- **Forward-looking:** Always prepares for what comes next in the GSD workflow

### Mode Switching Protocol

The workflow automatically manages Plan/Act mode transitions:

1. **Discovery Phase (PLAN MODE):** Project structure analysis and assessment planning
2. **Documentation Phase (ACT MODE):** Inventory generation and documentation creation
3. **Assessment Phase (PLAN MODE):** Health evaluation and next steps planning
4. **Handoff Phase (ACT MODE):** Kanban board preparation for next workflow

### Key Features

1. **Efficient Project Discovery with Pattern-Based Scanning**
   - Uses efficient scanning patterns to avoid unnecessary file reads
   - Analyzes directory structure and version control status
   - Identifies technology stack and dependencies with metadata-first approach
   - Assesses current project state and health

2. **Documentation Generation with Kanban Tracking**
   - Creates or updates README with current project state
   - Generates comprehensive project inventory
   - Documents architecture and setup instructions
   - Tracks all documentation tasks on Kanban board with quality gates

3. **Next Steps Preparation with Kanban Integration**
   - Recommends appropriate next GSD command (typically `/gsd-plan-phase`)
   - Sets up GSD state tracking for the project
   - Prepares Kanban board for next workflow phase
   - Creates initial backlog items for next phase tasks

4. **Quality Assessment with Visual Workflow**
   - Evaluates code quality and technical debt
   - Identifies areas needing improvement
   - Assesses test coverage and documentation completeness
   - Visual progress tracking through Kanban board

### Kanban Board Configuration

The workflow will automatically:
- Create Kanban board for inventory workflow with columns: Discovery → Analysis → Documentation → Quality Check → Next Steps
- Set up task cards for each inventory phase with clear acceptance criteria
- Configure quality gates between documentation phases
- Establish dependency chains for sequential inventory tasks
- Prepare board for smooth handoff to next GSD workflow

### When to Use

- **Starting work on an existing project** that GSD/Cline needs to understand with visual workflow
- **Preparing for a planning phase** on work-in-progress with Kanban tracking
- **Generating documentation** for undocumented projects with quality gates
- **Assessing project health** and identifying technical debt with visual progress
- **Onboarding to a new codebase** that needs comprehensive analysis with workflow management

### Expected Output

After executing `/gsd-kanban-inventory`, you will have:

1. **Comprehensive Project Inventory** - Detailed listing of all project components
2. **Updated Documentation** - README and architecture docs reflecting current state  
3. **Health Assessment Report** - Evaluation of project quality and areas needing attention
4. **Next Steps Recommendation** - Clear guidance on which GSD command to use next
5. **GSD State Initialization** - Baseline for tracking project progress
6. **Kanban Board Setup** - Visual workflow for inventory process and next phase preparation

### Ready for Inventory

**Begin the comprehensive project analysis with Kanban integration by examining the current directory structure and project context. The system will automatically manage Plan/Act mode switching throughout the inventory process.**