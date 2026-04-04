# GSD Methodology Framework

**Clean, style-agnostic Get Shit Done methodology for Cline**

## Overview

This directory contains the clean, style-agnostic GSD methodology that is separate from personal preferences. The methodology focuses on structured workflows and patterns that can be combined with any developer's personal style preferences.

## Architecture

### Separation of Concerns

1. **Personal Preferences Layer** (User-provided)
   - User's coding style, behavioral patterns, communication style
   - Applied as a layer on top of methodology

2. **GSD Methodology Layer** (this directory)
   - Clean, style-agnostic workflows and patterns
   - Focuses on structure, process, and best practices
   - References personal preferences layer when needed

3. **Integration Layer** (`../../.clinerules/workflows/`)
   - Slash commands that combine both layers
   - References methodology and applies personal style

### Directory Structure

```
gsd-methodology/
├── 01-core-workflows/          # Core GSD execution workflows
│   ├── new-project.md         # Project initialization
│   ├── plan-phase.md          # Phase planning
│   ├── execute-phase.md       # Phase execution
│   ├── verify-work.md         # Work verification
│   └── ship.md               # Deployment/shipping
│
└── README.md                  # This file
```

## Usage Principles

### For Methodology Users

1. **Apply personal preferences first**: Reference your global Cline agent configuration
2. **Execute methodology**: Use the clean workflows in this directory
3. **Apply personal style**: Ensure output matches your coding and communication style

### For Slash Command Integration

Each slash command in `.clinerules/workflows/` should:
1. Reference the user's personal preferences
2. Execute the appropriate methodology from this directory
3. Apply personal style to all generated output

### For Methodology Development

- Keep methodology style-agnostic
- Reference "user's global preferences" rather than specific styles
- Focus on structure, process, and best practices
- Allow for personal style application

## Core Workflows

### 01. New Project (`new-project.md`)
Systematic project initialization framework focusing on structure, setup, and documentation.

### 02. Plan Phase (`plan-phase.md`)
Structured approach to planning project phases with analysis, task breakdown, and strategy.

### 03. Execute Phase (`execute-phase.md`)
Systematic phase execution with sequential implementation, testing, and progress tracking.

### 04. Verify Work (`verify-work.md`)
Comprehensive work verification against requirements with quality assessment.

### 05. Ship (`ship.md`)
Deployment and shipping workflow focusing on preparation, execution, and validation.

## Essential Patterns

### Strategic Analysis
- **Project Sentinel**: Strategic project analysis before execution
- **Root Cause Protocol**: Systematic problem diagnosis framework

### Design & Implementation
- **Architect-Builder**: High-level design with immediate implementation
- **Schema-First API Builder**: API development starting with comprehensive schema design
- **Atomic UI Factory**: Systematic UI component development with atomic design

### Quality & Improvement
- **Senior Reviewer**: Expert code review with architectural perspective
- **Recursive Improver**: Iterative improvement through systematic feedback loops

### Orchestration
- **Multi-Agent Handoff**: Orchestrating complex work across multiple specialized approaches

## Integration with Personal Preferences

All methodology files include a "Style Integration Note" that instructs:
1. Apply your global Cline agent preferences first
2. Execute the methodology
3. Apply your personal style to the output

This ensures clean separation while maintaining personal workflow efficiency.

## File Naming Convention

- **Directories**: Numbered for logical order (`01-core-workflows`, `02-essential-patterns`)
- **Files**: Descriptive kebab-case (`new-project.md`, `project-sentinel.md`)
- **Consistency**: Maintain clear, descriptive names for easy navigation

## Adding New Workflows

1. Create new `.md` file in appropriate directory
2. Follow existing template structure
3. Keep methodology style-agnostic
4. Include "Style Integration Note"
5. Update this README if adding new category

## Benefits

- **Clean separation**: Methodology portable and shareable
- **Personal style preserved**: Your preferences always applied on top
- **Efficient workflow**: Logical structure for easy access
- **Scalable**: Easy to add new workflows or patterns
- **Maintainable**: Clear separation reduces complexity