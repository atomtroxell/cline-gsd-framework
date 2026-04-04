#!/bin/bash

# Cline GSD Framework — Installation Script
# Installs GSD commands into a project or globally

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_DIR="$(dirname "$SCRIPT_DIR")"

echo "========================================"
echo "Cline GSD Framework — Installation"
echo "========================================"
echo ""

# Parse arguments
TARGET_DIR=""
GLOBAL=false

while [[ $# -gt 0 ]]; do
  case $1 in
    --global)
      GLOBAL=true
      shift
      ;;
    --target)
      TARGET_DIR="$2"
      shift 2
      ;;
    --help|-h)
      echo "Usage: $0 [options]"
      echo ""
      echo "Options:"
      echo "  --global           Install into ~/.clinerules/ (available in all projects)"
      echo "  --target <path>    Install into a specific project directory"
      echo "  --help             Show this help"
      echo ""
      echo "With no options, installs into the current working directory."
      exit 0
      ;;
    *)
      echo "Unknown option: $1"
      echo "Run '$0 --help' for usage."
      exit 1
      ;;
  esac
done

# Verify framework directory structure
if [ ! -d "$FRAMEWORK_DIR/.clinerules/gsd-commands" ]; then
  echo "❌ ERROR: Cannot find .clinerules/gsd-commands/ in framework directory."
  echo "   Expected: $FRAMEWORK_DIR/.clinerules/gsd-commands/"
  echo "   Run this script from the cline-gsd-framework directory."
  exit 1
fi

COMMAND_COUNT=$(find "$FRAMEWORK_DIR/.clinerules/gsd-commands" -name "*.cline" | wc -l | tr -d ' ')
echo "Found $COMMAND_COUNT .cline command files."

# Determine install destination
if [ "$GLOBAL" = true ]; then
  DEST_DIR="$HOME/.clinerules"
  echo "Installing globally to: $DEST_DIR"
elif [ -n "$TARGET_DIR" ]; then
  DEST_DIR="$TARGET_DIR/.clinerules"
  echo "Installing to project: $TARGET_DIR"
else
  DEST_DIR="$(pwd)/.clinerules"
  echo "Installing to current directory: $(pwd)"
fi

# Create target directories
echo ""
echo "Creating directories..."
mkdir -p "$DEST_DIR/gsd-commands"

# Copy command files
echo "Copying $COMMAND_COUNT GSD commands..."
cp "$FRAMEWORK_DIR/.clinerules/gsd-commands"/*.cline "$DEST_DIR/gsd-commands/"

# Copy AGENTIC-KERNEL.md
echo "Copying AGENTIC-KERNEL.md..."
cp "$FRAMEWORK_DIR/.clinerules/AGENTIC-KERNEL.md" "$DEST_DIR/"

# Copy manifest files (optional, used by generate-gsd-manifest.js)
echo "Copying manifest..."
cp "$FRAMEWORK_DIR/.clinerules/gsd-manifest.json" "$DEST_DIR/" 2>/dev/null || true

echo ""
echo "========================================"
echo "✅ Installation complete!"
echo "========================================"
echo ""
echo "Installed:"
echo "  Commands:       $DEST_DIR/gsd-commands/ ($COMMAND_COUNT files)"
echo "  Boot rules:     $DEST_DIR/AGENTIC-KERNEL.md"
echo ""
echo "Next steps:"
echo ""

if [ "$GLOBAL" = false ]; then
  echo "  1. Consider committing .clinerules/ to git so the whole project has GSD:"
  echo "     git add .clinerules/ && git commit -m 'Add GSD framework'"
  echo ""
fi

echo "  2. Open the project in VS Code with Cline."
echo "     If Cline is already open, restart VS Code to pick up the new commands."
echo ""
echo "  3. For a new project, run:       /gsd-new-project"
echo "     For an existing project, run: /gsd-inventory"
echo ""
echo "  See docs/INSTALLATION.md and examples/basic-usage.md for detailed walkthroughs."
