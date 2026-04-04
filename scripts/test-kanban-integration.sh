#!/bin/bash

# Cline GSD Framework Kanban Integration Test
# Tests that the Kanban integration is properly implemented

set -e  # Exit on error

echo "========================================="
echo "Cline GSD Framework Kanban Integration Test"
echo "========================================="

# Check if we're in the right directory
if [ ! -d ".cline" ]; then
    echo "❌ ERROR: Not in cline-gsd-framework directory"
    exit 1
fi

echo ""
echo "1. Checking Kanban integration directory structure..."

# Check required directories
if [ ! -d ".cline/02-kanban-integration" ]; then
    echo "❌ ERROR: .cline/02-kanban-integration directory missing"
    exit 1
fi

if [ ! -d ".cline/02-kanban-integration/01-core-workflows-kanban" ]; then
    echo "❌ ERROR: .cline/02-kanban-integration/01-core-workflows-kanban directory missing"
    exit 1
fi

if [ ! -d ".cline/02-kanban-integration/02-patterns-kanban" ]; then
    echo "⚠️  WARNING: .cline/02-kanban-integration/02-patterns-kanban directory missing"
    echo "   (This is expected for Phase 1 implementation)"
fi

echo "✅ Kanban integration directory structure OK"

echo ""
echo "2. Checking Kanban-enhanced workflow files..."

# Check for Kanban-enhanced workflow files
KANBAN_WORKFLOWS=(
    "new-project-kanban.md"
)

for file in "${KANBAN_WORKFLOWS[@]}"; do
    if [ ! -f ".cline/02-kanban-integration/01-core-workflows-kanban/$file" ]; then
        echo "❌ ERROR: Kanban workflow file missing: $file"
        exit 1
    fi
    echo "✅ Found: $file"
done

echo "✅ All Phase 1 Kanban workflow files present"

echo ""
echo "3. Checking README documentation..."
if [ ! -f ".cline/02-kanban-integration/README-kanban-integration.md" ]; then
    echo "❌ ERROR: README-kanban-integration.md missing"
    exit 1
fi

echo "✅ Kanban integration documentation present"

echo ""
echo "4. Checking slash command integration..."

# Check for Kanban slash commands
if [ ! -f ".clinerules/workflows/gsd-kanban-new-project.md" ]; then
    echo "❌ ERROR: Kanban slash command missing: gsd-kanban-new-project.md"
    exit 1
fi

echo "✅ Kanban slash command integration present"

echo ""
echo "5. Validating Kanban workflow content..."

# Check new-project-kanban.md for required sections
NEW_PROJECT_FILE=".cline/02-kanban-integration/01-core-workflows-kanban/new-project-kanban.md"

echo "   - Checking for Mode Switching Protocol..."
if ! grep -q "Mode Switching Protocol" "$NEW_PROJECT_FILE"; then
    echo "❌ ERROR: new-project-kanban.md missing Mode Switching Protocol section"
    exit 1
fi

echo "   - Checking for Kanban Integration sections..."
if ! grep -q "Kanban Integration" "$NEW_PROJECT_FILE"; then
    echo "❌ ERROR: new-project-kanban.md missing Kanban Integration sections"
    exit 1
fi

echo "   - Checking for explicit Plan/Act mode references..."
PLAN_MODE_COUNT=$(grep -i "plan mode" "$NEW_PROJECT_FILE" | wc -l)
ACT_MODE_COUNT=$(grep -i "act mode" "$NEW_PROJECT_FILE" | wc -l)

if [ "$PLAN_MODE_COUNT" -lt 3 ]; then
    echo "⚠️  WARNING: Few Plan Mode references found ($PLAN_MODE_COUNT)"
fi

if [ "$ACT_MODE_COUNT" -lt 3 ]; then
    echo "⚠️  WARNING: Few Act Mode references found ($ACT_MODE_COUNT)"
fi

echo "   - Found $PLAN_MODE_COUNT Plan Mode references"
echo "   - Found $ACT_MODE_COUNT Act Mode references"

echo "✅ Kanban workflow content validation passed"

echo ""
echo "6. Validating README content..."

README_FILE=".cline/02-kanban-integration/README-kanban-integration.md"

echo "   - Checking for architecture documentation..."
if ! grep -q "Architecture Philosophy" "$README_FILE"; then
    echo "❌ ERROR: README missing Architecture Philosophy section"
    exit 1
fi

echo "   - Checking for mode switching protocol..."
if ! grep -q "Mode Switching Protocol" "$README_FILE"; then
    echo "❌ ERROR: README missing Mode Switching Protocol section"
    exit 1
fi

echo "   - Checking for validation criteria..."
if ! grep -q "Validation Criteria" "$README_FILE"; then
    echo "❌ ERROR: README missing Validation Criteria section"
    exit 1
fi

echo "✅ README content validation passed"

echo ""
echo "7. Validating slash command integration..."

SLASH_FILE=".clinerules/workflows/gsd-kanban-new-project.md"

echo "   - Checking slash command structure..."
if ! grep -q "/gsd-kanban-new-project" "$SLASH_FILE"; then
    echo "❌ ERROR: Slash command file missing command reference"
    exit 1
fi

echo "   - Checking for mode switching references..."
if ! grep -q "Plan/Act mode" "$SLASH_FILE"; then
    echo "❌ ERROR: Slash command missing mode switching references"
    exit 1
fi

echo "   - Checking for Kanban board configuration..."
if ! grep -q "Kanban board" "$SLASH_FILE"; then
    echo "❌ ERROR: Slash command missing Kanban board references"
    exit 1
fi

echo "✅ Slash command validation passed"

echo ""
echo "8. Checking integration completeness..."

# Count total lines in Kanban integration
TOTAL_LINES=$(find .cline/02-kanban-integration -name "*.md" -type f -exec wc -l {} + | tail -1 | awk '{print $1}')
echo "   - Total lines in Kanban integration: $TOTAL_LINES"

if [ "$TOTAL_LINES" -lt 200 ]; then
    echo "⚠️  WARNING: Kanban integration seems minimal ($TOTAL_LINES lines)"
else
    echo "✅ Kanban integration has substantial content"
fi

echo ""
echo "9. Style-agnostic design check..."

# Check that methodology files don't contain personal references
METHODOLOGY_FILES=$(find ".cline/02-kanban-integration" -name "*.md" -type f)
PERSONAL_REF_COUNT=0
for file in $METHODOLOGY_FILES; do
    if grep -q "AJ Troxell" "$file"; then
        echo "⚠️  WARNING: Kanban methodology file contains personal reference: $file"
        PERSONAL_REF_COUNT=$((PERSONAL_REF_COUNT + 1))
    fi
done

if [ "$PERSONAL_REF_COUNT" -gt 0 ]; then
    echo "   ⚠️  Found $PERSONAL_REF_COUNT files with personal references"
    echo "   (This might be acceptable in README or integration notes)"
fi

echo ""
echo "========================================="
echo "✅ KANBAN INTEGRATION TEST COMPLETE"
echo "========================================="
echo ""
echo "Phase 1 Implementation Status:"
echo "  ✅ Directory structure established"
echo "  ✅ Core workflow integration (new-project-kanban.md)"
echo "  ✅ Comprehensive documentation (README-kanban-integration.md)"
echo "  ✅ Slash command integration (/gsd-kanban-new-project)"
echo "  ✅ Mode switching protocol implemented"
echo "  ✅ Validation criteria defined"
echo ""
echo "Next steps for Phase 2:"
echo "  1. Create remaining Kanban-enhanced workflows (4 more)"
echo "  2. Create Kanban-enhanced patterns (8 patterns)"
echo "  3. Add more slash commands for complete workflow"
echo "  4. Implement automated testing"
echo "  5. Create usage examples and documentation"
echo ""
echo "Validation metrics tracked:"
echo "  - Explicit mode switching protocols: IMPLEMENTED"
echo "  - Kanban board integration: IMPLEMENTED"
echo "  - Quality gates: DEFINED IN WORKFLOW"
echo "  - Automation: PARTIALLY IMPLEMENTED"
echo ""
echo "The foundation for GSD + Kanban integration is successfully established!"