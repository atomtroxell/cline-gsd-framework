# GSD Kanban New Project Workflow

**Custom slash command: `/gsd-kanban-new-project`**

## Description
Initiates a new project using the Kanban-enhanced GSD methodology with integrated Cline Kanban workflow management. This combines GSD configuration preferences, GSD methodology, and Kanban board automation with automatic Plan/Act mode switching.

## Architecture
This workflow combines three layers:
1. **GSD Configuration:** GSD configuration hierarchy and preferences
2. **GSD Methodology:** Clean, style-agnostic project initialization framework
3. **Kanban Integration:** Automated Kanban board setup and workflow management
4. **Mode Switching:** Automatic Plan/Act mode transitions based on phase requirements

## Usage
Type `/gsd-kanban-new-project` in Cline chat, then provide project details when prompted. The system will automatically manage Plan/Act mode switching and Kanban board integration.

## Workflow Content

**First, apply GSD configuration preferences from the user's configuration hierarchy**

**Then, execute the GSD Kanban new project methodology from `%USERPROFILE%\.cline\gsd-methodology\02-kanban-integration\01-core-workflows-kanban\new-project-kanban.md`**

**Finally, ensure all generated code follows GSD coding style preferences and Kanban board is properly configured.**

### Integration Notes

- Apply GSD "Get Shit Done with Minimal Yapping" behavioral style
- Use GSD coding patterns for all generated code
- Follow the structured GSD methodology for project initialization
- Automatically create and configure Kanban board with GSD workflow
- Manage automatic Plan/Act mode switching throughout the workflow
- Combine methodology with personal style preferences and Kanban automation

### Mode Switching Protocol

The workflow automatically manages Plan/Act mode transitions:

1. **Initial Phase (PLAN MODE):** Project analysis and requirements gathering
2. **Setup Phase (ACT MODE):** Kanban board creation and project initialization
3. **Scaffolding Phase (ACT MODE):** Development environment setup
4. **Planning Phase (PLAN MODE):** Initial task creation and dependency mapping

### Kanban Board Configuration

The workflow will automatically:
- Create Kanban board with GSD column structure
- Set up auto-commit and auto-PR configuration
- Create initial task cards for project setup
- Configure script shortcuts for development workflow
- Establish dependency chains for automated task triggering

### Ready for Input

What is the project name and basic context? Provide:
1. Project name
2. Brief description
3. Target platform (web, mobile, CLI, etc.)
4. Primary tech stack

**The system will automatically handle Plan/Act mode switching and Kanban board integration.**