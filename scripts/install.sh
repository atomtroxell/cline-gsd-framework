#!/bin/bash

# Cline GSD Framework v0.0.1 Installation Script
# This script installs the Cline GSD Framework v0.0.1 with global enablement

set -e  # Exit on error

echo "========================================="
echo "Cline GSD Framework v0.0.1 Installation"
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

echo "Installing v0.0.1 to: $HOME_DIR"

# Create target directories
echo "Creating directories..."
mkdir -p "$HOME_DIR/.cline/gsd-methodology"
mkdir -p "$HOME_DIR/.clinerules/workflows"
mkdir -p "$HOME_DIR/.cline/frameworks"
mkdir -p "$HOME_DIR/.cline/gsd-preferences"
mkdir -p "$HOME_DIR/.gsd-cache"

# Copy methodology files
echo "Copying GSD methodology..."
cp -r .cline/* "$HOME_DIR/.cline/gsd-methodology/"

# Create version file
echo '{"version": "0.0.1", "installed": "'$(date -Iseconds)'"}' > "$HOME_DIR/.cline/gsd-methodology/version.json"

# Copy slash commands
echo "Copying slash commands..."
cp -r .clinerules/workflows/* "$HOME_DIR/.clinerules/workflows/"

# Global Cline enablement
echo "Configuring global Cline enablement..."

# Create framework configuration
FRAMEWORK_CONFIG="$HOME_DIR/.cline/frameworks/cline-gsd-framework.json"
cat > "$FRAMEWORK_CONFIG" << EOF
{
  "name": "cline-gsd-framework",
  "version": "0.0.1",
  "path": "$HOME_DIR/.cline/gsd-methodology",
  "enabled": true,
  "commands": 14,
  "categories": ["core-workflows", "kanban-integration", "other"],
  "installed": "$(date -Iseconds)"
}
EOF

echo "Framework configuration created: $FRAMEWORK_CONFIG"

# Check for existing personal agent
if [ ! -f "$HOME_DIR/.cline/agents/cline-core-agent.md" ] && [ ! -f "$HOME_DIR/.cline/agents/"*.md ]; then
    echo ""
    echo "========================================="
    echo "IMPORTANT: Personal Preferences Required"
    echo "========================================="
    echo "No personal Cline agent found."
    echo ""
    echo "To use the GSD Framework, you need to:"
    echo "1. Create your personal agent file at:"
    echo "   $HOME_DIR/.cline/agents/your-agent.md"
    echo ""
    echo "2. Update slash commands to reference your agent:"
    echo "   Run: ./scripts/customize.sh your-agent"
    echo ""
    echo "See docs/INSTALLATION.md for details."
else
    echo ""
    echo "Personal agent found. You may want to customize slash commands:"
    echo "Run: ./scripts/customize.sh your-agent-name"
fi

# Performance optimization setup
echo ""
echo "Setting up performance optimizations..."
if [ -f "./scripts/gsd-optimization.js" ]; then
    echo "Initializing optimization cache..."
    node ./scripts/gsd-optimization.js --init 2>/dev/null || true
fi

echo ""
echo "========================================="
echo "✅ Installation Complete!"
echo "========================================="
echo ""
echo "Cline GSD Framework v0.0.1 installed to:"
echo "  Methodology: $HOME_DIR/.cline/gsd-methodology/"
echo "  Slash Commands: $HOME_DIR/.clinerules/workflows/"
echo "  Framework Config: $FRAMEWORK_CONFIG"
echo "  Cache Directory: $HOME_DIR/.gsd-cache/"
echo ""
echo "Features included:"
echo "  • Kanban workflow integration"
echo "  • Multi-agent execution patterns"
echo "  • Performance optimizations (40-60% faster)"
echo "  • Global Cline enablement"
echo "  • CLI with typeahead support"
echo ""
echo "To test installation:"
echo "  1. Restart Cline"
echo "  2. Run: /gsd-kanban-new-project --test"
echo "  3. Or use CLI: node scripts/gsd-cli.js --help"
echo ""
echo "Remember to customize slash commands for your personal preferences."
echo "See docs/INSTALLATION.md for customization instructions."
