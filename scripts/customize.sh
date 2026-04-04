#!/bin/bash

# Cline GSD Framework — Customization Helper
# Updates GSD command metadata or config for a specific project

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_DIR="$(dirname "$SCRIPT_DIR")"

echo "========================================"
echo "Cline GSD Framework — Customization"
echo "========================================"
echo ""

# Parse arguments
CLINERULES_DIR=""
ACTION=""

while [[ $# -gt 0 ]]; do
  case $1 in
    --dir)
      CLINERULES_DIR="$2"
      shift 2
      ;;
    --regenerate-manifest)
      ACTION="manifest"
      shift
      ;;
    --help|-h)
      echo "Usage: $0 [options]"
      echo ""
      echo "Options:"
      echo "  --dir <path>            Path to .clinerules/ directory to customize"
      echo "                          (defaults to .clinerules/ in current directory)"
      echo "  --regenerate-manifest   Regenerate gsd-commands-summary.md and gsd-manifest.json"
      echo "  --help                  Show this help"
      echo ""
      echo "Examples:"
      echo "  $0                                  # Customize .clinerules/ in current dir"
      echo "  $0 --dir /path/to/project/.clinerules"
      echo "  $0 --regenerate-manifest            # Rebuild the command manifest"
      exit 0
      ;;
    *)
      echo "Unknown option: $1"
      echo "Run '$0 --help' for usage."
      exit 1
      ;;
  esac
done

# Determine target directory
if [ -z "$CLINERULES_DIR" ]; then
  CLINERULES_DIR="$(pwd)/.clinerules"
fi

if [ ! -d "$CLINERULES_DIR/gsd-commands" ]; then
  echo "❌ ERROR: No GSD commands found at: $CLINERULES_DIR/gsd-commands/"
  echo ""
  echo "Run the install script first:"
  echo "  $FRAMEWORK_DIR/scripts/install.sh"
  exit 1
fi

COMMAND_COUNT=$(find "$CLINERULES_DIR/gsd-commands" -name "*.cline" | wc -l | tr -d ' ')
echo "Found $COMMAND_COUNT commands in: $CLINERULES_DIR/gsd-commands/"
echo ""

# Regenerate manifest
if [ "$ACTION" = "manifest" ] || [ -z "$ACTION" ]; then
  if [ -f "$FRAMEWORK_DIR/scripts/generate-gsd-manifest.js" ]; then
    echo "Regenerating command manifest..."
    node "$FRAMEWORK_DIR/scripts/generate-gsd-manifest.js" \
      --commands-dir "$CLINERULES_DIR/gsd-commands" \
      --output-dir "$CLINERULES_DIR" 2>/dev/null || {
      echo "⚠️  Could not regenerate manifest (generate-gsd-manifest.js failed)."
      echo "   The commands will still work — manifest is optional."
    }
    echo "✅ Manifest regenerated."
  else
    echo "ℹ️  No generate-gsd-manifest.js found — skipping manifest regeneration."
  fi
fi

echo ""
echo "========================================"
echo "✅ Done."
echo "========================================"
echo ""
echo "GSD commands at: $CLINERULES_DIR/gsd-commands/"
echo ""
echo "To verify everything is working:"
echo "  $FRAMEWORK_DIR/scripts/test-installation.sh --dir $CLINERULES_DIR"
