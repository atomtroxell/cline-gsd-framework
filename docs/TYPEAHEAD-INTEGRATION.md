# Making GSD Commands Smarter: Typeahead & CLI

This document covers how GSD slash commands can be enhanced with autocomplete and a CLI tool — what's possible and what's already built.

## Quick Reality Check: How Cline Works Today

Here's how Cline actually finds slash commands:

1. **It scans directories:** looks in `.clinerules/workflows/` for `.md` files
2. **Parses the first line:** grabs the title to determine command names
3. **Shows them in chat:** that's what appears when you type `/`

Each command file looks something like this:

```markdown
# GSD New Project Workflow

**Custom slash command: `/gsd-new-project`**
```

## The Dream: Typeahead That Actually Helps

Here's how to make typing `/gsd` surface suggestions for all GSD commands — or search by what they do rather than exact names:

### 1. Command Catalog

A simple manifest listing all available commands:

```json
{
  "gsd-commands": [
    {
      "name": "gsd-new-project",
      "description": "Start a new project with GSD methodology",
      "category": "core-workflows",
      "aliases": ["gsd-init", "new-project"]
    },
    {
      "name": "gsd-kanban-new-project",
      "description": "Start project with Kanban board automation",
      "category": "kanban-integration",
      "aliases": ["kanban-init"]
    }
    // ... and all the rest
  ]
}
```

### 2. Smart Metadata

Command files can carry richer metadata:

```markdown
# GSD New Project Workflow

**Custom slash command: `/gsd-new-project`**
**Category: core-workflows**
**Aliases: /gsd-init, /new-project**
**Tags: [project, initialization, setup]**

## What This Does
Start a new project with all the GSD structure...
```

### 3. Config Files for Power Users

For finer-grained control:

```json
{
  "command-groups": {
    "gsd-core": {
      "name": "GSD Core Workflows",
      "description": "The essential GSD methodology commands",
      "commands": ["gsd-new-project", "gsd-plan-phase", "gsd-execute-phase"]
    },
    "gsd-kanban": {
      "name": "GSD Kanban Integration",
      "description": "Kanban-powered workflows",
      "commands": ["gsd-kanban-new-project"]
    }
  }
}
```

## Building a CLI Tool

Managing GSD commands from the command line:

### Basic Commands
```bash
# List all available commands
gsd commands list

# Get details on a specific command
gsd commands describe gsd-new-project

# Search by keyword
gsd commands search "kanban"

# Validate the setup
gsd commands validate

# Generate fresh documentation
gsd commands docs --format markdown
```

### Creating and Managing Commands
```bash
# Create a new command from a template
gsd commands create new-command --category kanban --template basic

# Update an existing command
gsd commands update gsd-new-project --add-alias gsd-init

# Test how a command would run
gsd commands test gsd-kanban-new-project --dry-run

# Export for sharing
gsd commands export --format json
```

### Easy Installation Script
```bash
#!/bin/bash
# gsd-cli-install.sh

# Get the GSD framework
curl -s https://raw.githubusercontent.com/atomtroxell/cline-gsd-framework/main/scripts/install.sh | bash

# If a CLI package existed (future idea)
npm install -g @cline/gsd-cli

# Initialize with the current installation
gsd init --path ~/.cline/gsd-methodology

# Verify everything works
gsd doctor
```

## Implementation Options

### Option A: If Cline Supports Plugins (Best Case)
If Cline exposes plugin APIs:
1. Build a Cline extension for GSD commands
2. Hook into Cline's typeahead system
3. Provide smart autocomplete natively

### Option B: External Tool (Already Built)
A separate CLI tool that:
1. Scans command files
2. Generates metadata
3. Provides autocomplete in the terminal
4. Works with bash, zsh, fish, etc.

### Option C: Built Into the Framework
Adding directly to the GSD framework:
1. Command manifest generation
2. Shell completion scripts
3. CLI tool included out of the box

## Technical Details

### Metadata Standard
```yaml
# .clinerules/workflows/gsd-new-project.meta.yaml
command: /gsd-new-project
name: GSD New Project
description: Start a new project with GSD methodology
category: core-workflows
version: 1.0.0
parameters:
  - name: project-name
    type: string
    required: true
    description: The name of the project
aliases: [/gsd-init, /new-project]
tags: [project, initialization, setup]
```

### Bash Completion
```bash
#!/bin/bash
# generate-typeahead.sh

cat > ~/.bash_completion.d/gsd-completion.bash << 'EOF'
_gsd_commands() {
    local cur prev opts
    COMPREPLY=()
    cur="${COMP_WORDS[COMP_CWORD]}"
    prev="${COMP_WORDS[COMP_CWORD-1]}"

    # Get commands from the manifest
    local commands=$(gsd commands list --plain)

    if [[ ${cur} == -* ]] ; then
        COMPREPLY=( $(compgen -W "--help --version --category" -- ${cur}) )
        return 0
    fi

    COMPREPLY=( $(compgen -W "${commands}" -- ${cur}) )
}
complete -F _gsd_commands gsd
EOF
```

### CLI Architecture
```javascript
// gsd-cli/index.js
const fs = require('fs');
const path = require('path');

class GSDCLI {
  constructor() {
    this.commandsDir = path.join(process.env.HOME, '.clinerules/workflows');
  }

  listCommands() {
    const commands = [];
    const files = fs.readdirSync(this.commandsDir);

    files.forEach(file => {
      if (file.endsWith('.md')) {
        const content = fs.readFileSync(path.join(this.commandsDir, file), 'utf8');
        const match = content.match(/\*\*Custom slash command: `\/([^`]+)`\*\*/);
        if (match) {
          commands.push({
            name: match[1],
            file: file,
            description: this.getDescription(content)
          });
        }
      }
    });

    return commands;
  }

  getDescription(content) {
    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('## Description')) {
        return lines[i + 1]?.trim() || 'No description provided';
      }
    }
    return 'No description provided';
  }
}

module.exports = GSDCLI;
```

## Ideal Cline Configuration

```json
// ~/.cline/config.json
{
  "extensions": {
    "gsd-typeahead": {
      "enabled": true,
      "manifestPath": "~/.clinerules/gsd-manifest.json",
      "autoComplete": true,
      "suggestCategories": true
    }
  },
  "keybindings": {
    "gsd-command-complete": "Ctrl+Space"
  }
}
```

### Watching for New Commands Automatically
```python
# gsd-command-watcher.py
import watchdog.events
import watchdog.observers
import json
import os

class GSDCommandWatcher(watchdog.events.FileSystemEventHandler):
    def __init__(self, manifest_path):
        self.manifest_path = manifest_path

    def on_created(self, event):
        if event.src_path.endswith('.md'):
            self.update_manifest()

    def on_modified(self, event):
        if event.src_path.endswith('.md'):
            self.update_manifest()
```

## Rollout Plan

### Phase 1: Command Manifest
1. Script that generates `gsd-manifest.json`
2. Add basic metadata to command files
3. Verify all commands are discovered correctly

### Phase 2: Basic CLI
1. Create a simple CLI tool (already done)
2. Add `list`, `describe`, `search` commands
3. Build shell completion scripts

### Phase 3: Cline Integration
1. Check if Cline has extension APIs
2. Build a typeahead plugin if possible
3. Test the integration

### Phase 4: Additional Features
1. Command validation and testing
2. Usage tracking (optional, privacy-friendly)
3. Command templates for custom commands

## Considerations

1. **Cline's limitations:** only possible to work with what Cline exposes
2. **Cross-platform:** must work on Windows, macOS, and Linux
3. **Performance:** must not slow down normal operation
4. **User experience:** should feel natural, not like a workaround
5. **Backward compatibility:** must not break existing GSD setups

## Summary

Even without direct access to Cline's typeahead system, the GSD command experience can be significantly improved through:

1. **Smart metadata** on command files
2. **External CLI tools** for command management
3. **Shell completion** for terminal use
4. **A solid foundation** for when Cline becomes more extensible

The tools already built (see the other docs) provide real typeahead in the terminal and a full CLI — not theoretical, functional today — while laying the groundwork for tighter Cline integration down the road.
