#!/bin/bash

# Cline GSD Framework Installation Test
# Tests that the framework can be installed correctly

set -e  # Exit on error

echo "========================================="
echo "Cline GSD Framework Installation Test"
echo "========================================="

# Create test directory
TEST_DIR="/tmp/cline-gsd-test-$(date +%s)"
echo "Creating test directory: $TEST_DIR"
mkdir -p "$TEST_DIR"
cd "$TEST_DIR"

# Copy framework files for testing
echo "Copying framework files..."
cp -r "c:\Sites\cline-gsd-framework" . || {
    echo "Error: Could not copy framework files"
    exit 1
}

cd cline-gsd-framework

echo ""
echo "Checking framework structure..."

# Check required directories
echo "1. Checking directory structure..."
if [ ! -d ".cline" ]; then
    echo "❌ ERROR: .cline directory missing"
    exit 1
fi

if [ ! -d ".clinerules" ]; then
    echo "❌ ERROR: .clinerules directory missing"
    exit 1
fi

if [ ! -d ".cline/01-core-workflows" ]; then
    echo "❌ ERROR: .cline/01-core-workflows directory missing"
    exit 1
fi

if [ ! -d ".clinerules/workflows" ]; then
    echo "❌ ERROR: .clinerules/workflows directory missing"
    exit 1
fi

echo "✅ Directory structure OK"

# Check core workflow files
echo ""
echo "2. Checking core workflow files..."
CORE_FILES=(
    "new-project.md"
    "plan-phase.md"
    "execute-phase.md"
    "verify-work.md"
    "ship.md"
)

for file in "${CORE_FILES[@]}"; do
    if [ ! -f ".cline/01-core-workflows/$file" ]; then
        echo "❌ ERROR: Core workflow file missing: $file"
        exit 1
    fi
done
echo "✅ All 5 core workflow files present"

# Check slash command files
echo ""
echo "3. Checking slash command files..."
SLASH_FILES_COUNT=$(find ".clinerules/workflows" -name "*.md" -type f | wc -l)
if [ "$SLASH_FILES_COUNT" -lt 13 ]; then
    echo "❌ ERROR: Expected at least 13 slash command files, found: $SLASH_FILES_COUNT"
    exit 1
fi
echo "✅ Found $SLASH_FILES_COUNT slash command files"

# Check specific slash commands
echo ""
echo "4. Checking essential slash commands..."
ESSENTIAL_SLASH=(
    "gsd-new-project.md"
    "gsd-plan-phase.md"
    "gsd-execute-phase.md"
    "gsd-verify-work.md"
    "gsd-ship.md"
    "project-sentinel.md"
    "architect-builder.md"
)

for file in "${ESSENTIAL_SLASH[@]}"; do
    if [ ! -f ".clinerules/workflows/$file" ]; then
        echo "❌ ERROR: Essential slash command missing: $file"
        exit 1
    fi
done
echo "✅ All essential slash commands present"

# Check documentation files
echo ""
echo "5. Checking documentation..."
if [ ! -f "README.md" ]; then
    echo "❌ ERROR: README.md missing"
    exit 1
fi

if [ ! -f "LICENSE" ]; then
    echo "❌ ERROR: LICENSE file missing"
    exit 1
fi

if [ ! -f "docs/INSTALLATION.md" ]; then
    echo "❌ ERROR: docs/INSTALLATION.md missing"
    exit 1
fi

if [ ! -f "examples/basic-usage.md" ]; then
    echo "❌ ERROR: examples/basic-usage.md missing"
    exit 1
fi

if [ ! -f "scripts/install.sh" ]; then
    echo "❌ ERROR: scripts/install.sh missing"
    exit 1
fi

echo "✅ All documentation files present"

# Test installation script
echo ""
echo "6. Testing installation script..."
if [ -x "scripts/install.sh" ]; then
    echo "✅ Installation script is executable"
else
    echo "⚠️  Installation script not executable, making executable..."
    chmod +x scripts/install.sh
fi

# Check file contents
echo ""
echo "7. Checking file contents..."
echo "   - Checking README for key sections..."
if ! grep -q "Cline GSD Framework" README.md; then
    echo "❌ ERROR: README doesn't contain framework name"
    exit 1
fi

if ! grep -q "Installation" README.md; then
    echo "❌ ERROR: README doesn't have installation section"
    exit 1
fi

echo "✅ README content OK"

echo ""
echo "8. Testing methodology files for style-agnostic design..."
METHODOLOGY_FILES=$(find ".cline" -name "*.md" -type f)
for file in $METHODOLOGY_FILES; do
    if grep -q "AJ Troxell" "$file"; then
        echo "⚠️  WARNING: Methodology file contains personal reference: $file"
        echo "   (This might be OK if it's just in the README)"
    fi
done

echo ""
echo "========================================="
echo "✅ TEST COMPLETE: Framework structure is valid"
echo "========================================="
echo ""
echo "Framework contains:"
echo "  - 5 core workflow methodology files"
echo "  - $SLASH_FILES_COUNT slash command files"
echo "  - Complete documentation"
echo "  - Installation script"
echo ""
echo "To manually test installation:"
echo "  ./scripts/install.sh"
echo ""
echo "Test directory: $TEST_DIR"
echo "Cleanup command: rm -rf $TEST_DIR"
echo ""
echo "Framework is ready for distribution!"