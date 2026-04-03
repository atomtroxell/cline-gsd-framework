# GSD Project Inventory Workflow

**Custom slash command: `/gsd-inventory`**

## Description
Performs comprehensive codebase analysis and documentation for existing projects. This workflow enables GSD and Cline to understand the current state of a project, create detailed inventory, and prepare for next planning phases.

## Architecture
This workflow combines two layers:
1. **Personal Preferences:** Your global Cline agent configuration (auto-detected)
2. **GSD Methodology:** Clean, style-agnostic project inventory and assessment framework

## Usage
Type `/gsd-inventory` in Cline chat to analyze the current project and generate comprehensive documentation.

## Workflow Content

**First, load and apply the GSD configuration hierarchy:**

1. **Check project GSD configuration** from `.gsd/config.json` (if exists)
2. **Load user GSD customizations** from `~/.cline/gsd-customizations/` (if exists)
3. **Load GSD core methodology** from framework (protected)
4. **Auto-detect personal Cline agent** from `~/.cline/agents/` (e.g., `aj.md`, `cline-core-agent.md`)
5. **Merge with precedence**: Project > User Customizations > Core Methodology > Personal Agent

**Then, execute the GSD project inventory methodology from `~/.cline/gsd-methodology/01-core-workflows/inventory-project.md`**

**Finally, ensure all generated documentation follows your coding style and communication preferences.**

### Integration Notes

- **Auto-agent detection:** GSD automatically detects your default Cline agent
- **Comprehensive analysis:** Full codebase inventory, technology stack identification, and architecture assessment
- **Actionable output:** Generates documentation and prepares for next GSD phase
- **Forward-looking:** Always prepares for what comes next in the GSD workflow

### Key Features

1. **Project Discovery**
   - Analyzes directory structure and version control status
   - Identifies technology stack and dependencies
   - Assesses current project state and health

2. **Documentation Generation**
   - Creates or updates README with current project state
   - Generates comprehensive project inventory
   - Documents architecture and setup instructions

3. **Next Steps Preparation**
   - Recommends appropriate next GSD command (typically `/gsd-plan-phase`)
   - Sets up GSD state tracking for the project
   - Prepares Kanban board if using Kanban integration

4. **Quality Assessment**
   - Evaluates code quality and technical debt
   - Identifies areas needing improvement
   - Assesses test coverage and documentation completeness

### When to Use

- **Starting work on an existing project** that GSD/Cline needs to understand
- **Preparing for a planning phase** on work-in-progress
- **Generating documentation** for undocumented projects
- **Assessing project health** and identifying technical debt
- **Onboarding to a new codebase** that needs analysis

### Expected Output

After executing `/gsd-inventory`, you will have:

1. **Comprehensive Project Inventory** - Detailed listing of all project components
2. **Updated Documentation** - README and architecture docs reflecting current state  
3. **Health Assessment** - Evaluation of project quality and areas needing attention
4. **Next Steps Recommendation** - Clear guidance on which GSD command to use next
5. **GSD State Initialization** - Baseline for tracking project progress

### Ready for Inventory

**Begin the comprehensive project analysis by examining the current directory structure and project context.**