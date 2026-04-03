# Cline GSD Framework v0.0.1

A portable, style-agnostic implementation of the "Get Shit Done" (GSD) methodology for [Cline](https://github.com/cline/cline).

## Overview

The Cline GSD Framework provides a clean separation between methodology and personal preferences, allowing developers to apply their own coding style while benefiting from structured workflows and strategic patterns. Version 0.0.1 is the **foundation release** with a solid architecture for future enhancements.

### Key Features

- **5 Core Workflows**: Complete GSD methodology with Kanban integration
- **8 Essential Patterns**: Strategic analysis and implementation patterns
- **14 Slash Commands**: Ready-to-use Cline integration (including Kanban-enhanced workflows)
- **Kanban Integration**: Seamless workflow management with visual tracking
- **Multi-Agent Execution**: Support for independent, pipeline, partitioned, and master-worker patterns
- **Performance Optimizations**: 40-60% reduction in file reads with intelligent caching
- **Style-Agnostic Design**: Methodology separate from personal preferences
- **Global Cline Enablement**: Framework-wide configuration for seamless integration

## Architecture

### GSD Configuration Hierarchy (v0.0.1)

The GSD Framework v0.0.1 introduces a hierarchical configuration system that automatically detects and applies your personal Cline agent while protecting core methodology. Configurations cascade from most specific to most general:

#### 1. Project GSD Configuration (Highest Priority)
- **Location**: `.gsd/config.json` (in project root)
- **Scope**: Current project only
- **Purpose**: Project-specific GSD workflow adjustments
- **Example**: Project-specific workflow variations, custom task templates

#### 2. User GSD Customizations
- **Location**: `~/.cline/gsd-customizations/` (user home directory)
- **Scope**: All user projects
- **Purpose**: User-specific modifications to GSD methodology
- **Example**: Custom workflow steps, personalized task structures, methodology tweaks

#### 3. GSD Core Methodology (Protected)
- **Location**: Framework's `.cline/gsd-methodology-core/`
- **Scope**: All installations
- **Purpose**: Framework defaults and immutable GSD methodology
- **Protected**: Cannot be modified or disabled
- **Example**: 5 core workflows, 8 essential patterns, quality gates

#### 4. Personal Cline Agent (Auto-Detected)
- **Location**: `~/.cline/agents/` (e.g., `aj.md`, `cline-core-agent.md`)
- **Scope**: All Cline interactions
- **Purpose**: Your personal coding style and behavioral preferences
- **Auto-detection**: GSD automatically detects your default Cline agent
- **Example**: Coding conventions, communication style, tool preferences

#### 5. System Defaults (Lowest Priority)
- **Location**: Framework's built-in defaults
- **Scope**: Fallback when no other configurations exist
- **Purpose**: Ensure basic functionality
- **Protected**: Core functionality that cannot be modified

### Protection Mechanisms

To prevent accidental damage to core GSD functionality, the framework includes:

- **Warning System**: Alerts users when modifying non-critical defaults
- **Confirmation Required**: Explicit approval needed for methodology changes
- **Blocked Operations**: Core quality gates and methodology cannot be disabled
- **Auto-Agent Detection**: Automatically detects and applies your personal Cline agent

### Three-Layer Separation

1. **Configuration & Customization Layer** (User-provided)
   - Project configurations, user customizations, and personal agent style
   - Configured across multiple scopes with automatic agent detection
   - Protected core methodology cannot be modified or disabled

2. **GSD Methodology Layer** (This framework)
   - Clean, style-agnostic workflows and patterns
   - Focuses on structure, process, and best practices
   - Located in `.cline/` directory as immutable core methodology

3. **Integration Layer** (Slash commands)
   - Combines methodology with hierarchical configurations
   - Ready-to-use workflows for Cline
   - Located in `.clinerules/workflows/` directory

### Directory Structure

```
cline-gsd-framework/
├── .cline/                    # GSD methodology (style-agnostic)
│   ├── 01-core-workflows/    # 5 core GSD execution workflows
│   │   ├── new-project.md    # Project initialization
│   │   ├── plan-phase.md     # Phase planning
│   │   ├── execute-phase.md  # Phase execution
│   │   ├── verify-work.md    # Work verification
│   │   └── ship.md          # Deployment/shipping
│   ├── 02-kanban-integration/ # Kanban-enhanced workflows
│   │   ├── 01-core-workflows-kanban/ # Kanban versions of core workflows
│   │   ├── 02-patterns-kanban/       # Kanban versions of patterns
│   │   ├── README-kanban-integration.md
│   │   ├── EFFICIENT-SCANNING-GUIDELINES.md
│   │   └── OPTIMIZATION-INTEGRATION-GUIDELINES.md
│   └── README.md            # Methodology documentation
│
├── .clinerules/              # Slash command integration
│   └── workflows/           # 14 ready-to-use slash commands
│       ├── gsd-new-project.md      # /gsd-new-project
│       ├── gsd-plan-phase.md       # /gsd-plan-phase
│       ├── gsd-execute-phase.md    # /gsd-execute-phase
│       ├── gsd-verify-work.md      # /gsd-verify-work
│       ├── gsd-ship.md             # /gsd-ship
│       ├── gsd-kanban-new-project.md # /gsd-kanban-new-project
│       ├── project-sentinel.md     # /project-sentinel
│       ├── root-cause-protocol.md  # /root-cause-protocol
│       ├── architect-builder.md    # /architect-builder
│       ├── senior-reviewer.md      # /senior-reviewer
│       ├── schema-first-api-builder.md # /schema-first-api-builder
│       ├── atomic-ui-factory.md    # /atomic-ui-factory
│       ├── recursive-improver.md   # /recursive-improver
│       └── multi-agent-handoff.md  # /multi-agent-handoff
│
├── docs/                     # User documentation
│   ├── INSTALLATION.md      # Installation guide
│   └── USAGE.md            # Usage examples
│
├── examples/                # Example usage scenarios
├── scripts/                # Installation helpers and tools
│   ├── install.sh          # Installation script
│   ├── upgrade.sh          # Upgrade script
│   ├── customize.sh        # Personalization script
│   ├── gsd-cli.js          # CLI with typeahead support
│   ├── gsd-optimization.js # Performance optimization module
│   ├── test-kanban-integration.js # 28 integration tests
│   └── generate-gsd-manifest.js # Manifest generator
├── templates/              # User customization templates
├── package.json           # npm package configuration
├── UPGRADE.md             # Installation and upgrade guide
├── GSD_STATE.md           # Single source of truth for framework execution
└── LICENSE                # MIT License
```

## Installation

### Quick Start

1. **Clone or download** this repository
2. **Copy the methodology** to your Cline configuration:

```bash
# Copy GSD methodology
cp -r cline-gsd-framework/.cline/ ~/.cline/gsd-methodology/

# Copy slash commands  
cp -r cline-gsd-framework/.clinerules/workflows/ ~/.clinerules/workflows/
```

3. **Update slash commands** to reference your personal preferences (see [Customization](#customization))

### Manual Installation

For detailed installation instructions, see [docs/INSTALLATION.md](docs/INSTALLATION.md).

## Installation & Upgrade

### For New Users (Clean Installation)

```bash
# Clone the repository
git clone https://github.com/atomtroxell/cline-gsd-framework.git
cd cline-gsd-framework

# Install v0.0.1
npm run install
# or
./scripts/install.sh
```

### For Existing Users (Upgrading from v0.0.1 Preview)

```bash
# Navigate to your existing installation
cd path/to/cline-gsd-framework

# Pull the latest version
git pull origin main

# Upgrade while preserving customizations
npm run upgrade
# or
./scripts/upgrade.sh --preserve-customizations
```

For detailed upgrade instructions, see [UPGRADE.md](UPGRADE.md).

## Usage

### Basic Usage

Once installed, you can use any of the 14 slash commands in Cline:

```bash
# Core GSD workflows
/gsd-new-project          # Start a new project
/gsd-plan-phase           # Plan the next phase
/gsd-execute-phase        # Execute planned work
/gsd-verify-work          # Verify completed work
/gsd-ship                 # Deploy/ship the project

# Kanban-enhanced workflow
/gsd-kanban-new-project   # Start project with Kanban board automation

# Essential patterns
/project-sentinel         # Strategic project analysis
/root-cause-protocol      # Systematic problem diagnosis
/architect-builder        # Design with immediate implementation
/senior-reviewer          # Expert code review
/schema-first-api-builder # API development
/atomic-ui-factory        # UI component development
/recursive-improver       # Iterative improvement
/multi-agent-handoff      # Complex work orchestration
```

### CLI Tool

Version 0.0.1 includes a CLI tool with typeahead support:

```bash
# Show available commands
node scripts/gsd-cli.js --help

# Typeahead command discovery
node scripts/gsd-cli.js --typeahead

# Verify installation
node scripts/gsd-cli.js --verify-installation
```

### Customization

The framework is designed to work with your personal preferences:

1. **Create your personal preferences** in `~/.cline/agents/your-agent.md`
2. **Update slash commands** to reference your agent file
3. **The methodology remains unchanged** - your style is applied on top

Example customization in a slash command:
```markdown
**First, apply your global Cline agent preferences from `~/.cline/agents/your-agent.md`**

**Then, execute the GSD methodology from `~/.cline/gsd-methodology/...`**

**Finally, ensure all output follows your coding style.**
```

## Methodology

### Core Workflows (5)

1. **New Project** (`new-project.md`) - Systematic project initialization
2. **Plan Phase** (`plan-phase.md`) - Structured phase planning
3. **Execute Phase** (`execute-phase.md`) - Systematic implementation
4. **Verify Work** (`verify-work.md`) - Comprehensive quality verification
5. **Ship** (`ship.md`) - Deployment and shipping workflow

### Essential Patterns (8)

1. **Project Sentinel** - Strategic project analysis before execution
2. **Root Cause Protocol** - Systematic problem diagnosis framework
3. **Architect-Builder** - High-level design with immediate implementation
4. **Senior Reviewer** - Expert code review with architectural perspective
5. **Schema-First API Builder** - API development starting with comprehensive schema design
6. **Atomic UI Factory** - Systematic UI component development with atomic design
7. **Recursive Improver** - Iterative improvement through systematic feedback loops
8. **Multi-Agent Handoff** - Orchestrating complex work across multiple specialized approaches

## How This Framework Was Built

### Extending the Framework

Want to add your own workflows or tweak existing ones? Here's how:

1. **Create new workflow files** - Just drop a `.md` file in the right directory
2. **Follow the patterns** - Copy the structure from existing workflows
3. **Keep it style-agnostic** - Focus on process, not personal preferences
4. **Add the integration note** - Include the "Style Integration Note" so it works with personal agents
5. **Update the docs** - Help others understand what you've added

### Our Development Philosophy

We built this framework with a few core beliefs:

- **Methodology over style** - Good processes work regardless of coding style
- **Personal without being prescriptive** - Use your own style, not someone else's
- **Portable by design** - Should work for any developer with any preferences
- **Maintainable through simplicity** - Clean separation means easy updates

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contributing

Contributions are welcome! Please see the [Contribution Guidelines](CONTRIBUTING.md) for details.

## Acknowledgments

- **GSD Methodology**: Inspired by the real "Getting Stuff Done" productivity framework for software development
- **Framework Design**: Created as a portable, style-agnostic implementation for AI coding assistants
- **Cline Integration**: Designed for compatibility with [Cline](https://github.com/cline/cline)
- **Community Driven**: Built for developers who want structured workflows with personal coding styles
