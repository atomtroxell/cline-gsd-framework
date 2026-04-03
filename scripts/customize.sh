#!/bin/bash

# Cline GSD Framework Customization Script
# Updates slash commands to reference your personal agent

set -e  # Exit on error

echo "========================================="
echo "Cline GSD Framework Customization"
echo "========================================="

# Check for agent name argument
if [ -z "$1" ]; then
    echo "Usage: $0 <your-agent-name>"
    echo ""
    echo "Example: $0 my-agent"
    echo ""
    echo "Your agent file should be at: ~/.cline/agents/<your-agent-name>.md"
    exit 1
fi

AGENT_NAME="$1"
AGENT_FILE="$HOME/.cline/agents/${AGENT_NAME}.md"

# Check if agent file exists
if [ ! -f "$AGENT_FILE" ]; then
    echo "❌ ERROR: Agent file not found: $AGENT_FILE"
    echo ""
    echo "Please create your personal agent file first."
    echo "See docs/INSTALLATION.md for instructions."
    exit 1
fi

echo "Customizing slash commands for agent: $AGENT_NAME"
echo "Agent file: $AGENT_FILE"
echo ""

# Backup original files
BACKUP_DIR="$HOME/.clinerules/workflows-backup-$(date +%Y%m%d%H%M%S)"
echo "Creating backup in: $BACKUP_DIR"
cp -r "$HOME/.clinerules/workflows" "$BACKUP_DIR"

# Update all slash command files
echo "Updating slash command files..."
for file in "$HOME/.clinerules/workflows"/*.md; do
    if [ -f "$file" ]; then
        echo "  Updating: $(basename "$file")"
        
        # Create temporary file
        tmpfile="${file}.tmp"
        
        # Replace AJ Troxell references with user's name
        # Replace agent file path
        # Update path format for different OS
        sed -e "s/AJ Troxell/Your Name/g" \
            -e "s|%USERPROFILE%\\\.cline\\agents\\cline-core-agent.md|$HOME/.cline/agents/${AGENT_NAME}.md|g" \
            -e "s|~/\\.cline/agents/cline-core-agent.md|$HOME/.cline/agents/${AGENT_NAME}.md|g" \
            -e "s|C:\\\\Users\\\\aj\\\\.cline\\\\agents\\\\cline-core-agent.md|$HOME/.cline/agents/${AGENT_NAME}.md|g" \
            "$file" > "$tmpfile"
        
        # Replace temporary file
        mv "$tmpfile" "$file"
    fi
done

echo ""
echo "========================================="
echo "✅ Customization Complete!"
echo "========================================="
echo ""
echo "Changes made:"
echo "  - Updated all references from 'AJ Troxell' to 'Your Name'"
echo "  - Updated agent file path to: $HOME/.cline/agents/${AGENT_NAME}.md"
echo "  - Original files backed up to: $BACKUP_DIR"
echo ""
echo "Next steps:"
echo "  1. Review the updated slash command files"
echo "  2. Replace 'Your Name' with your actual name in each file"
echo "  3. Restart Cline to load the updated slash commands"
echo "  4. Test with: /gsd-new-project"
echo ""
echo "Note: You may need to adjust path formats for your operating system."