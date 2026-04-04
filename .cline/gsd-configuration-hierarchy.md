# GSD Configuration Hierarchy

## Overview

The GSD Configuration Hierarchy provides a clear separation between GSD methodology, personal coding style, and user customizations. This framework ensures that GSD workflows automatically detect and apply your personal Cline agent (like "aj") while protecting core methodology from accidental modification. The system implements a "trickle-down" model where configurations cascade from most specific to most general.

## Configuration Hierarchy (Most Specific → Most General)

### 1. Project GSD Configuration (Highest Priority)
- **Location**: `.gsd/config.json` (in project root)
- **Scope**: Current project only
- **Purpose**: Project-specific GSD workflow adjustments
- **Example**: Project-specific workflow variations, custom task templates
- **Relation**: Overrides all other levels for this project only

### 2. User GSD Customizations
- **Location**: `~/.cline/gsd-customizations/` (user home directory)
- **Scope**: All user projects
- **Purpose**: User-specific modifications to GSD methodology
- **Example**: Custom workflow steps, personalized task structures, methodology tweaks
- **Relation**: Applied after project configuration, before core methodology

### 3. GSD Core Methodology (Protected)
- **Location**: Framework's `.cline/gsd-methodology-core/`
- **Scope**: All installations
- **Purpose**: Framework defaults and immutable GSD methodology
- **Protected**: Cannot be modified or disabled
- **Example**: 5 core workflows, 8 essential patterns, quality gates
- **Relation**: The foundation that all customizations build upon

### 4. Personal Cline Agent (Global Style)
- **Location**: `~/.cline/agents/` (e.g., `aj.md`, `cline-core-agent.md`)
- **Scope**: All Cline interactions
- **Purpose**: Your personal coding style and behavioral preferences
- **Example**: Coding conventions, communication style, tool preferences
- **Auto-detection**: GSD automatically detects your default Cline agent
- **Relation**: Applied to all output and communication, separate from methodology

### 5. System Defaults (Lowest Priority)
- **Location**: Framework's built-in defaults
- **Scope**: Fallback when no other configurations exist
- **Purpose**: Ensure basic functionality
- **Protected**: Core functionality that cannot be modified

## Implementation Architecture

### Configuration Loading Order
```
1. Check project/.gsd/config.json (project configuration)
2. Check ~/.cline/gsd-customizations/ (user customizations)
3. Check framework/.cline/gsd-methodology-core/ (core methodology)
4. Check ~/.cline/agents/*.md (personal Cline agent)
5. Use built-in system defaults
```

### Merge Strategy
- **Additive merging**: New configurations are added, existing ones are overridden
- **Protected fields**: Core methodology cannot be modified or disabled
- **Validation**: Each level validates against protected core functionality
- **Conflict resolution**: More specific scopes win over general scopes
- **Auto-agent detection**: Automatically detects default Cline agent from ~/.cline/agents/

## Configuration Files

### Project GSD Configuration (.gsd/config.json)
```json
{
  "version": "1.0.0",
  "scope": "project",
  "configurations": {
    "workflows": {
      "new-project": {
        "additionalSteps": ["setup-ci-cd", "configure-monitoring"],
        "skipSteps": ["create-example-files"]
      }
    },
    "kanban": {
      "autoCreateBoard": true,
      "defaultColumns": ["Backlog", "In Progress", "Review", "Done"]
    }
  },
  "protected": {
    "coreMethodology": true,
    "qualityGates": true
  }
}
```

### User GSD Customizations (~/.cline/gsd-customizations/config.json)
```json
{
  "version": "1.0.0",
  "scope": "user",
  "customizations": {
    "defaults": {
      "language": "typescript",
      "framework": "react",
      "testing": "jest"
    },
    "workflowAdjustments": {
      "alwaysInclude": ["code-review", "automated-testing"],
      "neverInclude": ["legacy-support"]
    }
  },
  "allowedOverrides": {
    "allowed": ["workflow-steps", "task-templates"],
    "disallowed": ["core-methodology", "quality-gates"]
  }
}
```

### GSD Core Methodology (Framework)
```json
{
  "version": "0.0.2",
  "scope": "framework",
  "coreMethodology": {
    "workflows": ["new-project", "plan-phase", "execute-phase", "verify-work", "ship"],
    "patterns": ["project-sentinel", "root-cause-protocol", "architect-builder", "senior-reviewer", "schema-first-api-builder", "atomic-ui-factory", "recursive-improver", "multi-agent-handoff"],
    "qualityGates": ["pre-implementation-review", "post-implementation-verification", "pre-deployment-validation"]
  },
  "protected": {
    "coreWorkflows": true,
    "essentialPatterns": true,
    "qualityGates": true,
    "architecturePrinciples": true
  }
}
```

## Protection Mechanisms

### Warning System
When users attempt to modify protected core functionality, the system provides:

1. **Explicit warnings** before allowing modifications
2. **Educational messages** explaining why certain functionality is protected
3. **Alternative suggestions** for achieving desired outcomes without breaking core methodology
4. **Confirmation requirements** for dangerous operations

### Roadblock Implementation

#### Level 1: Warning (Non-Blocking)
- **Trigger**: Attempt to override non-critical defaults
- **Response**: Warning message with "Continue anyway?" option
- **Example**: Customizing task templates

#### Level 2: Confirmation Required
- **Trigger**: Attempt to modify methodology structure
- **Response**: Requires explicit confirmation with understanding of consequences
- **Example**: Adding/removing workflow steps

#### Level 3: Blocked (Cannot Override)
- **Trigger**: Attempt to disable core quality gates or methodology
- **Response**: Operation blocked with explanation
- **Example**: Disabling verification workflows

### Protected Core Functionality

The following cannot be modified without framework administrator approval:

1. **Core Workflow Structure**
   - The 5-phase GSD methodology (New Project, Plan Phase, Execute Phase, Verify Work, Ship)
   - Quality gate requirements between phases
   - Multi-agent execution patterns

2. **Essential Patterns**
   - The 8 essential analysis and implementation patterns
   - Pattern integration points with workflows

3. **Architectural Principles**
   - Style-agnostic methodology design
   - Three-layer separation (Preferences, Methodology, Integration)
   - Kanban integration protocols

## Integration with Existing Framework

### Configuration Loading in Workflows

Each GSD workflow should begin with configuration loading:

```markdown
**First, load and apply the GSD configuration hierarchy:**

1. **Load project GSD configuration** from `.gsd/config.json` (if exists)
2. **Load user GSD customizations** from `~/.cline/gsd-customizations/` (if exists)
3. **Load GSD core methodology** from framework (protected)
4. **Auto-detect personal Cline agent** from `~/.cline/agents/` (e.g., `aj.md`)
5. **Merge with precedence**: Project > User Customizations > Core Methodology
6. **Apply personal agent style** to all output and communication

**Protected core methodology cannot be modified or disabled.**
```

### Configuration Validation Script

Create a validation script that:
1. Checks configuration files for syntax errors
2. Validates against schema
3. Identifies conflicts with protected core methodology
4. Suggests resolutions
5. Automatically detects available Cline agents

```bash
# Show configuration hierarchy
node scripts/validate-configurations.js hierarchy

# Validate a configuration file
node scripts/validate-configurations.js check .gsd/config.json project

# Check for conflicts between configurations
node scripts/validate-configurations.js conflicts user-customizations.json project-config.json

# Detect available Cline agents
node scripts/validate-configurations.js detect-agents
```

## Migration from Current System

### For Existing Users
1. Current personal agent files continue to work as "Personal Cline Agent" (auto-detected)
2. New `~/.cline/gsd-customizations/` directory for GSD methodology customizations
3. Project-level `.gsd/config.json` for project-specific GSD configurations

### Compatibility Layer
- Backward compatibility with existing `~/.cline/agents/*.md` files (e.g., `aj.md`)
- Automatic detection of default Cline agent based on file presence
- Warning system for deprecated file locations (`~/.cline/gsd-preferences/`)
- Migration script to convert old preferences to new structure

## Usage Examples

### Example 1: Project-Specific GSD Configuration
```json
// .gsd/config.json
{
  "version": "1.0.0",
  "scope": "project",
  "configurations": {
    "workflows": {
      "new-project": {
        "additionalSteps": ["setup-docker", "configure-ci-cd"],
        "environment": "production-ready"
      }
    }
  }
}
```

### Example 2: User GSD Customizations
```json
// ~/.cline/gsd-customizations/config.json
{
  "version": "1.0.0",
  "scope": "user",
  "customizations": {
    "defaults": {
      "language": "python",
      "testing": "pytest",
      "documentation": "sphinx"
    },
    "workflowAdjustments": {
      "alwaysInclude": ["security-review", "performance-testing"]
    }
  }
}
```

### Example 3: Blocked Modification Attempt
```
⚠️ WARNING: Attempting to modify protected core functionality

You are trying to disable the "verify-work" quality gate.
This is a core component of the GSD methodology and cannot be disabled.

Suggested alternatives:
1. Customize verification criteria in project preferences
2. Add additional verification steps
3. Modify verification timing rather than disabling

Operation blocked. Please revise your preferences.
```

## Implementation Roadmap

### Phase 1: Core Framework (v0.0.2)
- [x] Define configuration hierarchy and loading order
- [x] Create configuration file schemas  
- [x] Implement basic protection warnings
- [x] Update documentation

### Phase 2: Integration (v2.1.0)
- [ ] Update all workflows to use configuration loading
- [ ] Create validation scripts with agent detection
- [ ] Implement configuration migration tools
- [ ] Add configuration hierarchy visualization

### Phase 3: Advanced Features (v2.2.0)
- [ ] GUI configuration editor
- [ ] Configuration sharing and templates
- [ ] Advanced conflict resolution with agent detection
- [ ] Performance optimization for configuration loading

## Security Considerations

1. **Validation**: All configuration files must pass schema validation
2. **Sandboxing**: Custom configurations cannot execute arbitrary code
3. **Audit logging**: All configuration modifications are logged
4. **Rollback**: Ability to revert to previous configuration versions
5. **Backup**: Automatic backup of configuration files before modification
6. **Agent Security**: Only load agents from trusted `~/.cline/agents/` directory

## Conclusion

The GSD Configuration Hierarchy provides a robust, hierarchical system for customizing GSD methodology while protecting core functionality. By implementing clear precedence rules, automatic agent detection, and protection mechanisms, users can personalize their workflow without compromising the integrity of the methodology.

The framework ensures that your personal Cline agent (like "aj") is automatically detected and applied, while protecting the core GSD workflows, patterns, and quality gates that make the methodology effective.
