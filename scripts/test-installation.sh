#!/bin/bash

# Cline GSD Framework — Installation Test
# Verifies that GSD commands are correctly installed and valid

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_DIR="$(dirname "$SCRIPT_DIR")"

echo "========================================"
echo "Cline GSD Framework — Installation Test"
echo "========================================"
echo ""

# Parse arguments
CLINERULES_DIR=""
GLOBAL=false

while [[ $# -gt 0 ]]; do
  case $1 in
    --global)
      GLOBAL=true
      CLINERULES_DIR="$HOME/.clinerules"
      shift
      ;;
    --dir)
      CLINERULES_DIR="$2"
      shift 2
      ;;
    --help|-h)
      echo "Usage: $0 [options]"
      echo ""
      echo "Options:"
      echo "  --global         Test the global install (~/.clinerules/)"
      echo "  --dir <path>     Test a specific .clinerules/ directory"
      echo "  --help           Show this help"
      echo ""
      echo "With no options, tests .clinerules/ in the current directory."
      exit 0
      ;;
    *)
      echo "Unknown option: $1"
      exit 1
      ;;
  esac
done

if [ -z "$CLINERULES_DIR" ]; then
  CLINERULES_DIR="$(pwd)/.clinerules"
fi

PASS=0
FAIL=0

check() {
  local label="$1"
  local result="$2"  # "ok" or "fail"
  local detail="$3"

  if [ "$result" = "ok" ]; then
    echo "  ✅ $label"
    PASS=$((PASS + 1))
  else
    echo "  ❌ $label"
    [ -n "$detail" ] && echo "     $detail"
    FAIL=$((FAIL + 1))
  fi
}

warn() {
  echo "  ⚠️  $1"
}

# -------------------------------------------------------
echo "1. Directory structure"
echo "----------------------"

if [ -d "$CLINERULES_DIR" ]; then
  check ".clinerules/ exists" "ok"
else
  check ".clinerules/ exists" "fail" "Expected: $CLINERULES_DIR"
fi

if [ -d "$CLINERULES_DIR/gsd-commands" ]; then
  check ".clinerules/gsd-commands/ exists" "ok"
else
  check ".clinerules/gsd-commands/ exists" "fail" "Run: scripts/install.sh"
fi

if [ -f "$CLINERULES_DIR/AGENTIC-KERNEL.md" ]; then
  check "AGENTIC-KERNEL.md exists" "ok"
else
  check "AGENTIC-KERNEL.md exists" "fail" "Run: scripts/install.sh"
fi

echo ""

# -------------------------------------------------------
echo "2. Core command files"
echo "---------------------"

CORE_COMMANDS=(
  "gsd-new-project"
  "gsd-inventory"
  "gsd-plan-phase"
  "gsd-execute-phase"
  "gsd-verify-work"
  "gsd-ship"
)

for cmd in "${CORE_COMMANDS[@]}"; do
  if [ -f "$CLINERULES_DIR/gsd-commands/${cmd}.cline" ]; then
    check "${cmd}.cline" "ok"
  else
    check "${cmd}.cline" "fail" "Missing: $CLINERULES_DIR/gsd-commands/${cmd}.cline"
  fi
done

echo ""

# -------------------------------------------------------
echo "3. Specialist command files"
echo "---------------------------"

SPECIALIST_COMMANDS=(
  "project-sentinel"
  "architect-builder"
  "schema-first-api-builder"
  "atomic-ui-factory"
  "senior-reviewer"
  "root-cause-protocol"
  "recursive-improver"
  "multi-agent-handoff"
)

for cmd in "${SPECIALIST_COMMANDS[@]}"; do
  if [ -f "$CLINERULES_DIR/gsd-commands/${cmd}.cline" ]; then
    check "${cmd}.cline" "ok"
  else
    check "${cmd}.cline" "fail" "Missing: $CLINERULES_DIR/gsd-commands/${cmd}.cline"
  fi
done

echo ""

# -------------------------------------------------------
echo "4. Syntax validation (Node.js)"
echo "------------------------------"

if command -v node &>/dev/null; then
  NODE_VERSION=$(node --version)
  echo "   Node.js: $NODE_VERSION"
  echo ""

  SYNTAX_FAIL=0
  for cline_file in "$CLINERULES_DIR/gsd-commands"/*.cline; do
    fname="$(basename "$cline_file")"
    # Use absolute path and || true so set -e doesn't abort on node failure
    abs_path="$(cd "$(dirname "$cline_file")" && pwd)/$(basename "$cline_file")"
    result=$(node -e "require('$abs_path')" 2>&1) || true
    if [ -z "$result" ]; then
      check "$fname" "ok"
    else
      check "$fname" "fail" "$result"
      SYNTAX_FAIL=$((SYNTAX_FAIL + 1))
    fi
  done

  if [ $SYNTAX_FAIL -eq 0 ]; then
    echo ""
    echo "   All command files pass syntax check."
  fi
else
  warn "Node.js not found — skipping syntax validation."
  warn "Install Node.js 18+ to enable syntax checks."
fi

echo ""

# -------------------------------------------------------
echo "5. Command count"
echo "----------------"

COMMAND_COUNT=$(find "$CLINERULES_DIR/gsd-commands" -name "*.cline" 2>/dev/null | wc -l | tr -d ' ')
if [ "$COMMAND_COUNT" -ge 16 ]; then
  check "$COMMAND_COUNT command files found (expected 16+)" "ok"
else
  check "$COMMAND_COUNT command files found (expected 16+)" "fail" "Some commands may be missing."
fi

echo ""

# -------------------------------------------------------
echo "6. Framework documentation"
echo "--------------------------"

DOC_FILES=(
  "README.md"
  "docs/INSTALLATION.md"
  "examples/basic-usage.md"
)

for doc in "${DOC_FILES[@]}"; do
  if [ -f "$FRAMEWORK_DIR/$doc" ]; then
    check "$doc" "ok"
  else
    check "$doc" "fail" "Missing: $FRAMEWORK_DIR/$doc"
  fi
done

echo ""

# -------------------------------------------------------
echo "========================================"
echo "Results: $PASS passed, $FAIL failed"
echo "========================================"
echo ""

if [ $FAIL -eq 0 ]; then
  echo "✅ Installation looks correct."
  echo ""
  echo "Open a project in VS Code with Cline and run /gsd-new-project or /gsd-inventory."
  exit 0
else
  echo "❌ $FAIL check(s) failed. Fix the issues above, then re-run this script."
  echo ""
  echo "For install instructions: docs/INSTALLATION.md"
  exit 1
fi
