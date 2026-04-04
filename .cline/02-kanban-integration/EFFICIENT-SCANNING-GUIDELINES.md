# Efficient Scanning Guidelines for GSD + Kanban Integration

**Optimized research patterns to prevent unnecessary file analysis and maintain session context**

## Problem Statement

Users report that GSD/Kanban workflows sometimes perform excessive file analysis during initialization, digging into each file instead of using high-level scanning. Additionally, session context can be lost when certain prompt formats are used.

## Core Principles

### 1. Pattern-First Analysis
- **Check for known patterns first**: Look for GSD/Kanban metadata files before deep analysis
- **Use metadata scanning**: Start with `gsd-manifest.json`, `package.json`, `README.md`
- **High-level structure**: Use `list_files . --recursive=false` for top-level view only
- **Deferred deep analysis**: Only read specific files when patterns indicate necessity

### 2. Session Context Preservation
- **Avoid session-dropping prompts**: Never use formats that trigger Cline's session reset
- **Use conversational numbering**: Format options as "1. Option One" not "1: accept"
- **Maintain workflow state**: Always update documentation before phase transitions
- **Preserve context**: Ensure handoff information is documented for next phase

## Efficient Scanning Patterns

### Phase 1: Initial Analysis (Always)
```bash
# High-level structure only
list_files . --recursive=false

# Check for known metadata files
if exists(gsd-manifest.json): scan_metadata_only
if exists(package.json): scan_dependencies_only  
if exists(.clinerules/): check_workflow_patterns

# Pattern detection
detect_project_type_from_structure()
identify_gsd_kanban_integration_level()
```

### Phase 2: Targeted Analysis (When Needed)
```bash
# Only when patterns indicate complexity
if project_type == "complex_system":
    analyze_critical_files_only()
    
if kanban_integration_detected:
    check_kanban_configuration_only()
    
# Never: read_file on all files
# Always: pattern-based selective analysis
```

### Phase 3: Deep Analysis (Rarely)
```bash
# Only for specific, identified needs
if verification_requires_code_analysis:
    analyze_relevant_subsystem_only()
    
if integration_testing_needed:
    check_integration_points_only()
```

## Session Context Preservation

### Problem: Session Reset on Option Selection
When Cline presents options like "1: accept and 2: exit", choosing option 1 can reset the terminal and lose all context.

### Solution: Safe Prompt Formatting

**❌ DO NOT USE (Triggers session reset):**
```
1: accept
2: exit
```

**✅ USE INSTEAD (Maintains session):**
```
**What would you like to do next?**

1. **Proceed to next phase** (Recommended)
2. Review and adjust current phase  
3. Add additional tasks to backlog
```

### Key Differences:
1. **Numbering format**: Use "1." not "1:"
2. **Descriptive labels**: Use meaningful action descriptions
3. **Markdown formatting**: Use bold for emphasis
4. **Clear context**: Always include phase summary before options

## Workflow Integration Guidelines

### All Workflows Must Include:

#### 1. Efficient Initialization Section
```markdown
### **Phase 1: Efficient Context Analysis (PLAN MODE)**

**IMPORTANT: Use high-level scanning first, detailed analysis later**
- **First pass**: Scan known patterns and metadata files only
- **Second pass**: Only dive into specific files if patterns indicate need
- **Prioritize speed**: Use list_files with recursive=false for structure
- **Pattern matching**: Look for known GSD/Kanban patterns first
```

#### 2. Context-Preserving Phase Transitions
```markdown
### **Proactive Guidance Protocol**

**After phase completion, provide:**
1. **Clear summary** of what was accomplished
2. **Context-preserving options** (formatted as "1. Option" not "1: accept")
3. **Documentation update** to preserve state for next phase
4. **Kanban board synchronization** to maintain visual workflow state
```

#### 3. Documentation Handoff Protocol
```markdown
### **Documentation & Handoff**

**Before transitioning to next phase:**
1. Update Kanban task status and metadata
2. Document phase completion in project notes
3. Save any critical context to shared location
4. Generate handoff summary for next agent/phase
```

## Implementation Examples

### Efficient Project Analysis
```javascript
// Instead of:
function analyzeProject() {
  // BAD: Reads all files immediately
  const allFiles = listFiles('.', { recursive: true });
  allFiles.forEach(file => readFile(file)); // Excessive!
}

// Use:
function analyzeProjectEfficiently() {
  // GOOD: High-level pattern detection first
  const topLevel = listFiles('.', { recursive: false });
  const patterns = detectPatterns(topLevel);
  
  // Only analyze specific files based on patterns
  if (patterns.includes('gsd-workflow')) {
    readFile('.clinerules/gsd-manifest.json');
  }
  
  if (patterns.includes('node-project')) {
    readFile('package.json');
  }
  
  // Defer deep analysis until needed
  return {
    readyForPhase2: patterns.meetsThreshold(),
    nextAnalysisTarget: patterns.indicateComplexity() 
      ? 'critical-files-only' : 'none'
  };
}
```

### Safe Phase Completion
```javascript
// Instead of:
function completePhase() {
  // BAD: Uses session-resetting format
  ask_followup_question("Phase complete", ["accept", "exit"]);
}

// Use:
function completePhaseSafely() {
  // GOOD: Uses context-preserving format
  const summary = generatePhaseSummary();
  const options = [
    "Proceed to next phase: Deployment preparation",
    "Review and adjust current phase outputs", 
    "Add additional verification tasks"
  ];
  
  // Format as numbered list in response
  console.log(`✅ **Phase Complete: ${summary.title}**`);
  console.log(`${summary.details}`);
  console.log(`\n**What would you like to do next?**`);
  options.forEach((opt, i) => {
    console.log(`${i + 1}. ${opt}${i === 0 ? " (Recommended)" : ""}`);
  });
  
  // Update documentation for handoff
  updateHandoffDocumentation(summary);
}
```

## Testing Guidelines

### Verify Efficiency
```bash
# Run efficiency test
node scripts/test-kanban-integration.js --check-efficiency

# Expected: < 10 file reads for initial analysis
# Expected: Pattern detection within 5 seconds
```

### Verify Context Preservation  
```bash
# Test phase transitions
node scripts/test-context-preservation.js

# Expected: No session resets
# Expected: All documentation updated
# Expected: Kanban state synchronized
```

## Common Pitfalls & Solutions

### Pitfall 1: Over-analysis during planning
**Symptoms**: Workflow reads all project files during phase planning
**Solution**: Implement pattern-first approach, defer detailed analysis

### Pitfall 2: Session loss on option selection  
**Symptoms**: Terminal resets when choosing option 1
**Solution**: Use "1. Option" formatting, avoid "1: accept" patterns

### Pitfall 3: Context loss between phases
**Symptoms**: Next phase starts without previous phase context
**Solution**: Implement documentation handoff protocol, update Kanban metadata

### Pitfall 4: Inefficient multi-agent coordination
**Symptoms**: Each agent performs duplicate analysis
**Solution**: Shared metadata scanning, pattern-based work allocation

## Integration with Existing Workflows

All Kanban-enhanced workflows have been updated with:

1. **Efficient scanning sections** in phase 1 of each workflow
2. **Pattern-based analysis** instructions  
3. **Context-preserving guidance** protocols
4. **Documentation handoff** requirements

## Validation

Run the integration test to verify efficiency improvements:
```bash
node scripts/test-kanban-integration.js
```

Expected output should show:
- All 5 core workflows with efficient scanning patterns
- No excessive file reading in initial phases  
- Proper context preservation in guidance prompts
- Complete documentation handoff protocols

## Continuous Improvement

### Monitoring Metrics
- **Analysis time**: Should decrease with pattern-first approach
- **File reads**: Should be minimized during initial phases
- **Context preservation**: 100% success rate in phase transitions
- **User satisfaction**: Reduced frustration with session resets

### Feedback Integration
Regularly review user feedback about:
- Analysis speed during workflow initialization
- Session stability during phase transitions
- Context preservation between GSD processes
- Multi-agent coordination efficiency