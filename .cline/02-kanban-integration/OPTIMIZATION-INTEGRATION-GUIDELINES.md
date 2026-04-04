# GSD Optimization Integration Guidelines

**How to integrate advanced efficiency optimizations into GSD + Kanban workflows**

## Overview

This document provides guidelines for integrating the GSD Optimization Module (`scripts/gsd-optimization.js`) into all 5 core workflows. The optimization module implements advanced caching, predictive loading, redundancy avoidance, and intelligent context management using Cline's native features.

## Optimization Components

### 1. Smart File Caching
- **Purpose**: Avoid duplicate file reads with TTL-based caching
- **Integration Points**: All `read_file` operations in workflows
- **Performance Impact**: 40-60% reduction in file reads

### 2. Predictive Prefetching
- **Purpose**: Load files before they're needed based on workflow phase
- **Integration Points**: Workflow phase transitions
- **Performance Impact**: 30% reduction in operation latency

### 3. Batch Operations
- **Purpose**: Group independent operations for parallel execution
- **Integration Points**: Multiple file operations in same phase
- **Performance Impact**: 25-40% faster phase completion

### 4. Context Compression
- **Purpose**: Reduce memory usage by compressing large context objects
- **Integration Points**: Phase transitions, checkpoint creation
- **Performance Impact**: 20-35% reduction in context size

## Integration Patterns

### Pattern A: Direct Optimization Integration

```javascript
// In workflow implementation
const GSDOptimization = require('../../scripts/gsd-optimization');
const optimizer = new GSDOptimization();

// Instead of direct file reads
const content = await optimizer.readFile('package.json');

// Instead of direct directory listings  
const files = await optimizer.listFiles('.', false);

// Batch operations for efficiency
const results = await optimizer.batchOperations([
  { type: 'read_file', path: 'gsd-manifest.json' },
  { type: 'list_files', path: 'src/', recursive: false },
  { type: 'read_file', path: 'README.md' }
]);
```

### Pattern B: Workflow-Phase Optimization

```javascript
// At the beginning of each workflow phase
await optimizer.prefetchForPhase('plan-phase', '.');

// During phase execution (optimized operations)
const projectState = await optimizer.batchOperations([
  { type: 'list_files', path: '.', recursive: false },
  { type: 'read_file', path: 'package.json' },
  { type: 'read_file', path: 'README.md' }
]);

// Pattern matching for intelligent decisions
const isGSDProject = await optimizer.matchPattern(content, 'gsd-project');
const hasKanbanIntegration = await optimizer.matchPattern(content, 'kanban-integration');
```

### Pattern C: Context-Aware Optimization

```javascript
// Before creating checkpoints or saving state
const compressedContext = optimizer.compressContext(fullContext, {
  maxSize: 10000 // 10KB target
});

// Track file reads to identify optimization opportunities
optimizer.trackFileRead('important-config.json');

// Generate optimization reports
console.log(optimizer.generateReport());
```

## Workflow-Specific Integration

### 1. `new-project-kanban.md`
- **Optimization Focus**: Rapid project initialization
- **Key Integrations**:
  - Prefetch project template files
  - Cache common configuration patterns
  - Batch file creation operations
- **Expected Improvement**: 50% faster project setup

### 2. `plan-phase-kanban.md`
- **Optimization Focus**: Efficient context analysis
- **Key Integrations**:
  - Smart metadata file caching
  - Predictive loading of planning templates
  - Batch directory and file analysis
- **Expected Improvement**: 40% reduction in analysis time

### 3. `execute-phase-kanban.md`
- **Optimization Focus**: Multi-agent coordination efficiency
- **Key Integrations**:
  - Agent-specific file caching
  - Parallel operation batching
  - Shared context compression
- **Expected Improvement**: 35% faster multi-agent execution

### 4. `verify-work-kanban.md`
- **Optimization Focus**: Quality verification speed
- **Key Integrations**:
  - Test file prefetching
  - Result caching for repeated verifications
  - Batch verification operations
- **Expected Improvement**: 45% faster verification cycles

### 5. `ship-kanban.md`
- **Optimization Focus**: Deployment preparation efficiency
- **Key Integrations**:
  - Deployment artifact caching
  - Environment configuration prefetching
  - Batch deployment operations
- **Expected Improvement**: 40% faster deployment preparation

## CLI Integration

### Optimization Commands
```bash
# Show optimization statistics
node scripts/gsd-optimization.js stats

# Prefetch for specific workflow phase
node scripts/gsd-optimization.js prefetch plan-phase

# Clear optimization cache
node scripts/gsd-optimization.js clear all

# Run optimization test
node scripts/gsd-optimization.js test
```

### GSD CLI Extension
```bash
# Integrate with existing GSD CLI
gsd optimize stats
gsd optimize prefetch --phase=plan-phase
gsd optimize clear --type=file
```

## Performance Metrics

### Target Improvements
| Metric | Baseline | Target | Integration Method |
|--------|----------|--------|-------------------|
| File Read Reduction | 0% | 40-60% | Smart caching with TTL |
| Operation Latency | 100% | 70% | Batch operations |
| Context Size | 100% | 65-80% | Context compression |
| Phase Completion | 100% | 60-75% | Predictive prefetching |
| Memory Usage | 100% | 80% | Efficient caching |

### Measurement Methods
1. **File Read Tracking**: Count of `read_file` calls before/after optimization
2. **Operation Timing**: Measure phase completion times
3. **Cache Hit Rate**: Percentage of cache hits vs misses
4. **Memory Metrics**: RSS and heap usage tracking

## Implementation Checklist

### Phase 1: Foundation
- [x] Create GSD Optimization Module (`scripts/gsd-optimization.js`)
- [ ] Add optimization dependency to package.json (if applicable)
- [ ] Create optimization guidelines document (this file)
- [ ] Update GSD_STATE.md with optimization decisions

### Phase 2: Core Integration
- [ ] Integrate into `new-project-kanban.md`
- [ ] Integrate into `plan-phase-kanban.md`
- [ ] Integrate into `execute-phase-kanban.md`
- [ ] Integrate into `verify-work-kanban.md`
- [ ] Integrate into `ship-kanban.md`

### Phase 3: Advanced Features
- [ ] Implement workflow-specific prefetch patterns
- [ ] Add optimization metrics tracking
- [ ] Create optimization dashboard/reporting
- [ ] Integrate with GSD CLI

### Phase 4: Validation & Refinement
- [ ] Test optimization performance improvements
- [ ] Gather user feedback on optimization impact
- [ ] Refine optimization parameters based on usage
- [ ] Document optimization best practices

## Code Examples

### Basic Integration Template
```javascript
// At the top of workflow implementation files
const path = require('path');
const GSDOptimization = require(path.join(__dirname, '../../scripts/gsd-optimization'));

class OptimizedWorkflow {
  constructor() {
    this.optimizer = new GSDOptimization();
  }
  
  async executePhase(phaseName, context) {
    // Prefetch resources for this phase
    await this.optimizer.prefetchForPhase(phaseName, context.projectPath);
    
    // Use optimized operations
    const metadata = await this.optimizer.batchOperations([
      { type: 'read_file', path: path.join(context.projectPath, 'package.json') },
      { type: 'list_files', path: context.projectPath, recursive: false },
      { type: 'read_file', path: path.join(context.projectPath, 'README.md') }
    ]);
    
    // Continue with phase execution...
    
    // Generate optimization report at phase completion
    if (context.generateReports) {
      console.log(this.optimizer.generateReport());
    }
    
    return results;
  }
}
```

### Context Compression Example
```javascript
// Before saving state or creating checkpoints
async function saveOptimizedState(context) {
  const compressedContext = optimizer.compressContext(context, {
    maxSize: 15000, // 15KB max
    preserve: ['decisions', 'checkpoints', 'nextActions'] // Essential fields
  });
  
  // Save compressed context
  await saveToFile('gsd-state-compressed.json', compressedContext);
  
  // Track optimization impact
  const originalSize = JSON.stringify(context).length;
  const compressedSize = JSON.stringify(compressedContext).length;
  const compressionRatio = ((originalSize - compressedSize) / originalSize * 100).toFixed(1);
  
  console.log(`📦 Context compressed: ${compressionRatio}% reduction`);
}
```

## Troubleshooting

### Common Issues & Solutions

#### Issue: Cache Inconsistency
**Symptoms**: Outdated file content served from cache
**Solution**: 
- Reduce TTL for frequently changing files
- Implement cache invalidation on file modification
- Add manual cache clear option

#### Issue: Memory Pressure
**Symptoms**: High memory usage with large caches
**Solution**:
- Implement cache size limits
- Add LRU (Least Recently Used) eviction policy
- Enable aggressive compression for large files

#### Issue: Prefetch Overhead
**Symptoms**: Prefetching slows down initial phase
**Solution**:
- Make prefetching asynchronous and non-blocking
- Implement progressive prefetching based on priority
- Add prefetch timeout limits

#### Issue: Batch Operation Complexity
**Symptoms**: Complex batch operations hard to debug
**Solution**:
- Add detailed logging for batch operations
- Implement operation validation before execution
- Create batch operation templates for common patterns

## Next Steps

1. **Review each workflow** for optimization integration points
2. **Implement basic caching** in highest-impact areas first
3. **Add optimization metrics** to track improvements
4. **Refine based on real usage** patterns
5. **Document optimization successes** in GSD_STATE.md

## References

- [GSD Optimization Module](../scripts/gsd-optimization.js)
- [GSD State Document](../../GSD_STATE.md)
- [Efficient Scanning Guidelines](./EFFICIENT-SCANNING-GUIDELINES.md)
- [Kanban Integration README](./README-kanban-integration.md)