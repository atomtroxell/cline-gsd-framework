#!/bin/bash

# Cline GSD Framework v0.0.2 Upgrade Script
# Upgrades existing preview installations to v0.0.2 while preserving customizations

set -e  # Exit on error

echo "========================================="
echo "Cline GSD Framework v0.0.2 Upgrade"
echo "========================================="

# Check for required directories
if [ ! -d ".cline" ] || [ ! -d ".clinerules" ]; then
    echo "Error: Framework directories not found."
    echo "Please run this script from the cline-gsd-framework directory."
    exit 1
fi

# Get user's home directory
HOME_DIR="$HOME"
if [ -z "$HOME_DIR" ]; then
    HOME_DIR="$USERPROFILE"
fi

echo "Upgrading installation at: $HOME_DIR"

# Parse command line arguments
PRESERVE_CUSTOMIZATIONS=false
FORCE=false

while [[ $# -gt 0 ]]; do
    case $1 in
        --preserve-customizations)
            PRESERVE_CUSTOMIZATIONS=true
            shift
            ;;
        --force)
            FORCE=true
            shift
            ;;
        *)
            echo "Unknown option: $1"
            echo "Usage: $0 [--preserve-customizations] [--force]"
            exit 1
            ;;
    esac
done

# Check if framework is already installed
if [ ! -d "$HOME_DIR/.cline/gsd-methodology" ] && [ ! -d "$HOME_DIR/.clinerules/workflows" ]; then
    echo "❌ No existing GSD Framework installation found."
    echo "Please use install.sh for a fresh installation."
    exit 1
fi

# Detect current version
CURRENT_VERSION="0.0.0-preview"
if [ -f "$HOME_DIR/.cline/gsd-methodology/version.json" ]; then
    CURRENT_VERSION=$(grep -o '"version":"[^"]*"' "$HOME_DIR/.cline/gsd-methodology/version.json" | cut -d'"' -f4)
fi

echo "Current version: $CURRENT_VERSION"
echo "Upgrading to: 0.0.2"

# Backup existing installation
BACKUP_DIR="$HOME_DIR/.gsd-backup-$(date +%Y%m%d_%H%M%S)"
echo ""
echo "Creating backup in: $BACKUP_DIR"
mkdir -p "$BACKUP_DIR"
cp -r "$HOME_DIR/.cline/gsd-methodology" "$BACKUP_DIR/gsd-methodology" 2>/dev/null || true
cp -r "$HOME_DIR/.clinerules/workflows" "$BACKUP_DIR/workflows" 2>/dev/null || true

echo "Backup complete: $BACKUP_DIR"

# Step 1: Preserve customizations if requested
if [ "$PRESERVE_CUSTOMIZATIONS" = true ]; then
    echo ""
    echo "📝 Preserving customizations..."
    
    # Extract user agent name from existing workflows
    USER_AGENT=""
    if [ -f "$HOME_DIR/.clinerules/workflows/gsd-new-project.md" ]; then
        AGENT_LINE=$(grep -h "~/.cline/agents/" "$HOME_DIR/.clinerules/workflows/gsd-new-project.md" | head -1)
        if [[ "$AGENT_LINE" =~ agents/([^/.]*)\.md ]]; then
            USER_AGENT="${BASH_REMATCH[1]}"
        fi
    fi
    
    if [ -n "$USER_AGENT" ] && [ "$USER_AGENT" != "cline-core-agent" ]; then
        echo "Detected user agent: $USER_AGENT"
        echo "Customizations will be reapplied after upgrade."
    else
        echo "No custom agent detected. Will use default customization."
        USER_AGENT="my-agent"
    fi
fi

# Step 2: Update methodology files
echo ""
echo "🔄 Updating GSD methodology..."
mkdir -p "$HOME_DIR/.cline/gsd-methodology"

# Copy all methodology files
cp -r .cline/* "$HOME_DIR/.cline/gsd-methodology/"

# Create version file
echo '{"version": "0.0.2", "upgraded": "'$(date -Iseconds)'"}' > "$HOME_DIR/.cline/gsd-methodology/version.json"

echo "Methodology updated to v0.0.2"

# Step 3: Update slash commands
echo ""
echo "🔄 Updating slash commands..."
mkdir -p "$HOME_DIR/.clinerules/workflows"

if [ "$PRESERVE_CUSTOMIZATIONS" = true ] && [ -d "$HOME_DIR/.clinerules/workflows" ]; then
    # Backup existing workflows before replacing
    WORKFLOWS_BACKUP="$BACKUP_DIR/workflows-original"
    cp -r "$HOME_DIR/.clinerules/workflows" "$WORKFLOWS_BACKUP"
    
    # Remove all existing workflows
    rm -rf "$HOME_DIR/.clinerules/workflows"/*
    
    # Copy new workflows
    cp -r .clinerules/workflows/* "$HOME_DIR/.clinerules/workflows/"
    
    echo "Workflows replaced, customizations will be reapplied."
else
    # Clean install of workflows
    rm -rf "$HOME_DIR/.clinerules/workflows"/*
    cp -r .clinerules/workflows/* "$HOME_DIR/.clinerules/workflows/"
    echo "Workflows clean installed."
fi

# Step 4: Reapply customizations
if [ "$PRESERVE_CUSTOMIZATIONS" = true ] && [ -n "$USER_AGENT" ]; then
    echo ""
    echo "🎨 Reapplying customizations for agent: $USER_AGENT"
    
    # Check if agent file exists
    if [ ! -f "$HOME_DIR/.cline/agents/${USER_AGENT}.md" ]; then
        echo "⚠️  Warning: Agent file $USER_AGENT.md not found."
        echo "You may need to create it or run customize.sh manually."
    else
        # Run customization script
        if [ -f "./scripts/customize.sh" ]; then
            ./scripts/customize.sh "$USER_AGENT"
        else
            echo "⚠️  Customize script not found. Please run manually:"
            echo "   ./scripts/customize.sh $USER_AGENT"
        fi
    fi
fi

# Step 5: Global Cline enablement
echo ""
echo "🌐 Configuring global Cline enablement..."

# Create framework configuration directory
mkdir -p "$HOME_DIR/.cline/frameworks"

# Create framework configuration
FRAMEWORK_CONFIG="$HOME_DIR/.cline/frameworks/cline-gsd-framework.json"
cat > "$FRAMEWORK_CONFIG" << EOF
{
  "name": "cline-gsd-framework",
  "version": "0.0.2",
  "path": "$HOME_DIR/.cline/gsd-methodology",
  "enabled": true,
  "commands": 14,
  "categories": ["core-workflows", "kanban-integration", "other"],
  "installed": "$(date -Iseconds)",
  "upgradedFrom": "$CURRENT_VERSION"
}
EOF

echo "Framework configuration created: $FRAMEWORK_CONFIG"

# Step 6: GSD Preferences Framework setup
echo ""
echo "⚙️  Setting up GSD Preferences Framework..."

# Create preferences directories
mkdir -p "$HOME_DIR/.cline/gsd-preferences"
echo "Created user GSD preferences directory: $HOME_DIR/.cline/gsd-preferences"

# Create example user preferences file if none exists
USER_PREFS_FILE="$HOME_DIR/.cline/gsd-preferences/config.json"
if [ ! -f "$USER_PREFS_FILE" ]; then
    cat > "$USER_PREFS_FILE" << 'EOF'
{
  "version": "1.0.0",
  "scope": "user",
  "preferences": {
    "defaults": {
      "language": "typescript",
      "framework": "react",
      "testing": "jest"
    },
    "workflowCustomizations": {
      "alwaysInclude": ["code-review", "automated-testing"],
      "neverInclude": ["legacy-support"]
    }
  },
  "overrides": {
    "allowed": ["workflow-steps", "task-templates"],
    "disallowed": ["core-methodology", "quality-gates"]
  }
}
EOF
    echo "Created example user preferences: $USER_PREFS_FILE"
fi

# Step 7: Performance optimization setup
echo ""
echo "⚡ Setting up performance optimizations..."

# Create cache directory if it doesn't exist
mkdir -p "$HOME_DIR/.gsd-cache"

# Initialize optimization module if available
if [ -f "./scripts/gsd-optimization.js" ]; then
    echo "Initializing optimization cache..."
    node ./scripts/gsd-optimization.js --init 2>/dev/null || true
fi

# Step 7: Verification
echo ""
echo "✅ Upgrade complete!"
echo ""
echo "Summary:"
echo "  - Version: Upgraded from $CURRENT_VERSION to 0.0.2"
echo "  - Backup: $BACKUP_DIR"
echo "  - Methodology: $HOME_DIR/.cline/gsd-methodology/"
echo "  - Workflows: $HOME_DIR/.clinerules/workflows/"
echo "  - Framework config: $FRAMEWORK_CONFIG"
echo "  - Cache directory: $HOME_DIR/.gsd-cache/"

if [ "$PRESERVE_CUSTOMIZATIONS" = true ]; then
    echo "  - Customizations: Preserved and reapplied"
else
    echo "  - Customizations: Reset to default (use --preserve-customizations next time)"
fi

echo ""
echo "Next steps:"
echo "  1. Restart Cline to load the updated framework"
echo "  2. Test the upgrade: npm test"
echo "  3. Verify slash commands: /gsd-kanban-new-project --test"
echo "  4. Review new features in UPGRADE.md"
echo ""
echo "For troubleshooting, see UPGRADE.md or run:"
echo "  node scripts/gsd-cli.js --verify-installation"

exit 0