# GSD Methodology: Execute Phase Workflow (Kanban-Enhanced)

**Clean, style-agnostic project phase execution framework with Cline Kanban integration and multi-agent execution support**

## Purpose
Systematic approach to executing planned project phases with integrated Kanban workflow management and multi-agent parallel execution. This methodology focuses on implementation, verification, and progress tracking without embedded personal style preferences, while providing advanced parallel execution capabilities.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your coding and execution style to the output
4. **Kanban Integration**: This workflow manages task execution through Kanban board
5. **Multi-Agent Execution**: Supports spawning multiple agents for parallel work

## Mode Switching Protocol

### Phase 1: Execution Setup (PLAN MODE)
- **Purpose**: Review phase plan and prepare for execution
- **Activities**: Task analysis, agent allocation planning, resource preparation
- **Mode**: PLAN MODE (analysis and preparation)

### Phase 2: Multi-Agent Spawning & Execution (ACT MODE)
- **Purpose**: Spawn and coordinate multiple agents for parallel execution
- **Activities**: Agent spawning, task assignment, parallel execution, progress tracking
- **Mode**: ACT MODE (implementation and execution)

### Phase 3: Synchronization & Verification (ACT MODE)
- **Purpose**: Coordinate agent handoffs and verify combined results
- **Activities**: Result aggregation, conflict resolution, quality verification
- **Mode**: ACT MODE (implementation and coordination)

## Methodology

### Phase Execution Process with Multi-Agent Support

I'm ready to execute a planned phase with Kanban integration and multi-agent parallel execution. Follow this structured execution approach:

  ### **Phase 1: Efficient Execution Setup & Agent Planning (PLAN MODE)**

  **Switch to PLAN MODE** for execution preparation.

  **IMPORTANT: Use pattern-based analysis for efficiency**
  - **Task metadata first**: Review Kanban task metadata before deep file analysis
  - **Pattern recognition**: Use known GSD/Kanban patterns for execution planning
  - **High-level assessment**: Focus on task counts, dependencies, and parallelization potential
  - **Deferred deep dive**: Only analyze specific files when patterns indicate complexity

  1. **Efficient Phase Plan Review with Multi-Agent Analysis**
     - **High-level task review**: Count tasks, identify parallelization opportunities from metadata
     - **Pattern-based agent allocation**: Use GSD patterns to determine agent requirements (not file analysis)
     - **Kanban-based assessment**: Review task metadata in Kanban (tags, dependencies, estimates)
     - **Efficient spawning planning**: Plan agent spawning based on task patterns, not file contents

  2. **Multi-Agent Execution Protocol Setup with Pattern Efficiency**
     - **Pattern-based role assignment**: Use known agent role patterns (master-worker, pipeline, etc.)
     - **Template coordination**: Apply standard coordination patterns from GSD methodology
     - **Resource pattern matching**: Identify shared resource patterns, not detailed file dependencies
     - **Result aggregation patterns**: Use standard GSD result combination patterns

  3. **Efficient Kanban Board Preparation for Multi-Agent Work**
     - Verify task metadata patterns for parallel execution support
     - Set up agent assignment tracking using template-based Kanban configurations
     - Configure progress visualization using standard concurrent work patterns
     - Prepare synchronization columns using known handoff patterns

### **Phase 2: Multi-Agent Spawning & Parallel Execution (ACT MODE)**

**Switch to ACT MODE** for implementation.

4. **Agent Spawning Implementation**
   - **Master agent setup**: Configure primary agent with coordination responsibilities
   - **Worker agent spawning**: Spawn additional agents/terminals for parallel execution
   - **Environment configuration**: Ensure consistent environments across all agents
   - **Context sharing**: Distribute necessary context and constraints to all agents

5. **Task Assignment & Parallel Execution**
   - **Assign tasks to agents**: Distribute work based on agent capabilities and task requirements
   - **Monitor parallel execution**: Track progress across multiple agents simultaneously
   - **Handle agent coordination**: Manage synchronization points and handoffs
   - **Resolve conflicts**: Handle resource conflicts and dependency issues in real-time

6. **Advanced Multi-Agent Execution Patterns**

   **Pattern A: Concurrent Independent Execution**
   ```bash
   # Spawn 3 agents working on independent tasks
   # Agent 1: Task A
   # Agent 2: Task B  
   # Agent 3: Task C
   # Master agent: Coordination and progress tracking
   ```

   **Pattern B: Pipeline Execution**
   ```bash
   # Agent 1: Processes data → writes to shared location
   # Agent 2: Reads processed data → performs transformation
   # Agent 3: Reads transformed data → generates output
   # Synchronization at each pipeline stage
   ```

   **Pattern C: Partitioned Execution**
   ```bash
   # Master agent: Partitions work into chunks
   # Worker agents (3): Each processes assigned chunk
   # Master agent: Aggregates results from all workers
   ```

7. **Real-time Progress Tracking in Kanban**
   - Update Kanban cards with agent assignments and progress
   - Visualize concurrent work across multiple agents
   - Track synchronization points and handoffs
   - Monitor resource usage and agent health

### **Phase 3: Synchronization & Result Aggregation (ACT MODE)**

8. **Agent Coordination & Handoff Management**
   - **Manage synchronization points**: Coordinate agent handoffs at defined stages
   - **Handle partial failures**: Manage agent failures or performance issues
   - **Balance workloads**: Reassign tasks if agents are overloaded or idle
   - **Collect intermediate results**: Gather outputs from agent work

9. **Result Aggregation & Integration**
   - **Combine agent outputs**: Merge results from parallel execution
   - **Resolve conflicts**: Handle any inconsistencies between agent outputs
   - **Validate integrated results**: Ensure combined output meets quality standards
   - **Update Kanban board**: Move tasks to verification columns

10. **Agent Termination & Cleanup**
    - **Graceful agent termination**: Shut down worker agents after completion
    - **Resource cleanup**: Release shared resources and temporary files
    - **Consolidate logs**: Combine execution logs from all agents
    - **Performance analysis**: Analyze multi-agent execution efficiency

### **Proactive Guidance Protocol**

**After each phase completion, Cline must proactively guide the user to the next obvious step:**

#### Multi-Agent Execution Guidance Rules:
1. **Provide execution summary** including agent count, parallelization efficiency, and completion status
2. **Offer next-step options** with multi-agent considerations:
   - "Continue with verification phase"
   - "Spawn additional agents for remaining tasks"
   - "Reconfigure agent allocation for next phase"
3. **Include performance insights** from multi-agent execution
4. **Suggest optimization opportunities** based on observed patterns

#### Phase-Specific Guidance Prompts:

**After Phase 1 (Execution Setup & Planning):**
```
✅ **Phase 1 Complete: Execution Setup & Multi-Agent Planning**
- Phase plan reviewed using pattern-based analysis
- Multi-agent execution strategy planned
- Kanban board prepared for concurrent work

**What would you like to do next?**
1. **Proceed to Phase 2: Spawn agents and begin parallel execution** (Recommended)
2. Review and adjust multi-agent strategy before spawning
3. Add additional preparation tasks before execution
```

**After Phase 2 (Multi-Agent Spawning & Parallel Execution):**
```
✅ **Phase 2 Complete: Multi-Agent Spawning & Parallel Execution**
- [N] agents spawned and configured
- Tasks assigned and parallel execution in progress
- Real-time Kanban tracking established

**What would you like to do next?**
1. **Proceed to Phase 3: Synchronization and result aggregation** (Recommended)
2. Monitor agent progress and adjust task assignments
3. Spawn additional agents for remaining work
```

**After Phase 3 (Synchronization & Result Aggregation):**
```
✅ **Phase 3 Complete: Synchronization & Result Aggregation**
- Agent coordination and handoffs managed
- Results aggregated from [N] agents
- Integrated output validated against quality standards

**What would you like to do next?**
1. **Proceed to verification phase with completed work** (Recommended)
2. Review execution performance and optimization opportunities
3. Begin planning next phase with improved multi-agent strategy
```

## Technical Implementation Details

### Agent Spawning Mechanisms

#### Option 1: Terminal Spawning (Recommended)
```bash
# Spawn new terminal with agent context
# Windows: start cmd /k "node gsd-agent.js --task=task-a"
# Linux/macOS: xterm -e "node gsd-agent.js --task=task-a &"
```

#### Option 2: Process Spawning
```javascript
const { spawn } = require('child_process');
const agent1 = spawn('node', ['gsd-agent.js', '--task=task-a']);
const agent2 = spawn('node', ['gsd-agent.js', '--task=task-b']);
```

#### Option 3: Cline API Integration (If Available)
```javascript
// Hypothetical Cline API for agent spawning
cline.spawnAgent({
  task: 'task-a',
  context: sharedContext,
  onComplete: handleAgentCompletion
});
```

### Shared Context Management

#### Context Sharing Strategies
1. **Shared Filesystem**: Common workspace with read/write access
2. **Message Queue**: Inter-agent communication via message passing
3. **Database**: Shared state management through database
4. **API Server**: Central coordination server

#### Conflict Prevention
- **File locking**: Prevent concurrent writes to same files
- **Dependency tracking**: Enforce task dependencies
- **Resource quotas**: Limit concurrent resource usage
- **Checkpointing**: Regular save points for recovery

### Kanban Integration for Multi-Agent Work

#### Enhanced Board Configuration
```
[Backlog]           → Tasks awaiting execution
[Agent Queue]       → Tasks assigned to specific agents
[Execution:Agent1]  → Active work for Agent 1 (green)
[Execution:Agent2]  → Active work for Agent 2 (blue)  
[Execution:Agent3]  → Active work for Agent 3 (yellow)
[Synchronization]   → Handoff and coordination points
[Verification]      → Quality review of combined results
[Shipping]          → Deployment preparation
[Done]              → Completed work
```

#### Task Metadata Extensions
- **assigned_agent**: Agent responsible for task
- **parallel_group**: Tasks that can execute concurrently
- **sync_points**: Required synchronization points
- **resource_locks**: Resources that need exclusive access
- **estimated_agent_time**: Time estimate per agent

## Implementation Guidelines

### When to Use Multi-Agent Execution

#### Recommended Scenarios
1. **Large task volume**: 5+ independent tasks
2. **Time-sensitive phases**: Tight deadlines requiring parallel work
3. **Specialized expertise**: Tasks requiring different skill sets
4. **Resource availability**: System can support multiple agents
5. **Independent work units**: Tasks with minimal dependencies

#### Not Recommended For
1. **Highly sequential work**: Tasks with strict dependencies
2. **Resource-constrained environments**: Limited memory/CPU
3. **Simple phases**: Few tasks or quick completion expected
4. **Experimental work**: High uncertainty requiring sequential exploration

### Agent Configuration Templates

#### Master Agent Configuration
```yaml
role: master
responsibilities:
  - Task assignment
  - Progress monitoring  
  - Conflict resolution
  - Result aggregation
resources:
  - Shared workspace access
  - Agent communication channel
  - Kanban board access
```

#### Worker Agent Configuration
```yaml
role: worker
capabilities:
  - Task execution
  - Progress reporting
  - Error handling
constraints:
  - Assigned task subset
  - Resource limits
  - Time constraints
```

## Safety & Recovery

### Error Handling
- **Agent failure detection**: Monitor agent health
- **Task reassignment**: Reassign failed tasks to other agents
- **State recovery**: Restore from checkpoints after failures
- **Clean shutdown**: Graceful termination on errors

### Performance Monitoring
- **Agent utilization**: Track agent workload and efficiency
- **Parallelization efficiency**: Measure speedup from multiple agents
- **Resource usage**: Monitor memory, CPU, and I/O
- **Bottleneck identification**: Find constraints limiting parallelism

## Ready for Input

What phase needs execution? Provide the phase plan and current project context.

**Multi-Agent Considerations**:
- Should I spawn multiple agents for parallel execution?
- How many agents should be used?
- What coordination strategy is appropriate?
- Are there specific resource constraints?