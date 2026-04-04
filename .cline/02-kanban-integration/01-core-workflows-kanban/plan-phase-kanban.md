# GSD Methodology: Plan Phase Workflow (Kanban-Enhanced)

**Clean, style-agnostic project phase planning framework with Cline Kanban integration**

## Purpose
Systematic approach to planning project phases with integrated Kanban workflow management. This methodology focuses on analysis, task breakdown, and implementation strategy without embedded personal style preferences, while providing seamless Kanban board integration.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your planning and communication style to the output
4. **Kanban Integration**: This workflow automatically creates and manages phase tasks in Kanban boards

## Mode Switching Protocol

### Phase 1: Context Analysis (PLAN MODE)
- **Purpose**: Analyze current project state and phase requirements
- **Activities**: Project analysis, requirements gathering, constraint identification
- **Mode**: PLAN MODE (analysis and planning)

### Phase 2: Task Planning with Kanban (ACT MODE)
- **Purpose**: Create detailed task breakdown in Kanban board
- **Activities**: Task card creation, dependency mapping, estimation
- **Mode**: ACT MODE (implementation and execution)

### Phase 3: Multi-Agent Strategy Planning (PLAN MODE)
- **Purpose**: Plan parallel execution strategy for multiple agents
- **Activities**: Agent allocation, work partitioning, coordination planning
- **Mode**: PLAN MODE (strategy and coordination)

## Methodology

### Phase Planning Process with Kanban Integration

I need to plan the next phase of work for an existing project with integrated Kanban workflow. Follow this structured planning approach:

  ### **Phase 1: Efficient Context Analysis (PLAN MODE)**

  **Switch to PLAN MODE** for project analysis.

  **IMPORTANT: Use efficient scanning patterns for speed and accuracy**
  - **Pattern-based analysis**: Use known GSD/Kanban patterns first, before deep file reading (pattern-based)
  - **High-level scanning**: Scan directory structure and metadata files only initially (high-level scanning)
  - **Metadata-first approach**: Review gsd-manifest.json, package.json, README.md, .gitignore before code files (metadata-first)
  - **Deferred analysis**: Only dive into specific files if patterns indicate need (deferred analysis)
  - **Template-based planning**: Use standard GSD planning templates for common project types (template-based)

  1. **Efficient Project State Analysis**
     - **High-level scan**: Use `list_files . --recursive=false` to see top-level structure
     - **Pattern detection**: Check for known files (.clinerules/, .cline/, scripts/, docs/)
     - **Metadata review**: Quickly scan gsd-manifest.json and package.json if they exist
     - **Kanban board state**: Check Kanban board columns and task counts (not individual task details)
     - **Dependency inference**: Identify constraints from file structure patterns, not deep file reading
     - **Kanban Integration**: Review board column counts and completion percentages only

  2. **Phase Requirements Definition**
     - Define clear, achievable objectives for this phase
     - Identify technical requirements and constraints based on high-level patterns
     - Determine success criteria and verification methods
     - **Kanban Integration**: Determine appropriate board columns for new tasks based on workflow patterns

### **Phase 2: Task Planning with Kanban Integration (ACT MODE)**

**Switch to ACT MODE** for task creation and Kanban board management.

3. **Multi-Agent Execution Analysis**
   - **Analyze parallel execution opportunities**: Identify tasks that can be executed concurrently by multiple agents
   - **Agent allocation strategy**: Determine optimal number of agents based on task dependencies and complexity
   - **Work partitioning**: Divide tasks into logical chunks for parallel execution
   - **Coordination planning**: Plan handoffs, synchronization points, and communication protocols

4. **Kanban Task Creation with Parallel Execution Support**
   - Create task cards in appropriate Kanban columns
   - **Mark tasks for parallel execution**: Tag tasks that can be executed concurrently
   - **Set up dependency chains**: Define task dependencies that prevent conflicts
   - **Create agent assignment metadata**: Add metadata for multi-agent execution
   - Configure task estimation and prioritization

5. **Advanced Kanban Configuration for Multi-Agent Work**
   - Set up parallel workflow columns if needed (e.g., Agent 1, Agent 2 lanes)
   - Configure task locking mechanisms to prevent agent conflicts
   - Create synchronization tasks for handoff points
   - Set up progress tracking for concurrent work

### **Phase 3: Implementation Strategy Planning (PLAN MODE)**

**Switch to PLAN MODE** for technical planning.

6. **Technical Implementation Strategy**
   - Determine technical approach for each task group
   - Identify required resources and dependencies
   - Plan testing and validation approach
   - **Multi-Agent Considerations**: Plan coordination mechanisms and shared resources

7. **Multi-Agent Execution Protocol Definition**
   - **Agent spawning strategy**: When and how to spawn additional agents/terminals
   - **Work distribution protocol**: How tasks are assigned to different agents
   - **Progress synchronization**: How agents report progress and coordinate
   - **Conflict resolution**: Handling resource conflicts and task dependencies
   - **Result aggregation**: Combining outputs from multiple agents

8. **Kanban Board Enhancement for Multi-Agent Workflows**
   - Define custom columns for multi-agent tracking
   - Create workflow rules for parallel execution
   - Set up auto-assignment rules based on agent availability
   - Configure progress visualization for concurrent work

### **Proactive Guidance Protocol**

**After each phase completion, Cline must proactively guide the user to the next obvious step:**

#### Phase Completion Guidance Rules for Multi-Agent Planning:
1. **Always provide a clear summary** of what was accomplished in the completed phase
2. **Explicitly ask "What would you like to do next?"** with the most logical next step as the first option
3. **Provide 2-3 contextually appropriate next steps** based on the current project state
4. **Include Kanban-specific guidance** for board management and task progression
5. **Include Multi-Agent guidance** for parallel execution setup
6. **Maintain workflow momentum** by reducing decision paralysis

#### Multi-Agent Specific Guidance:
- **Agent spawning options**: "Would you like to spawn additional agents for parallel execution?"
- **Work distribution suggestions**: "These tasks can be executed in parallel by 3 agents"
- **Coordination setup**: "Would you like to set up synchronization points for these agents?"

#### Phase-Specific Guidance Prompts:

**After Phase 1 (Context Analysis):**
```
✅ **Phase 1 Complete: Context Analysis & Strategy Planning**
- Project context analyzed with efficient scanning patterns
- Multi-agent execution strategy planned
- Kanban board prepared for phase work

**What would you like to do next?**
1. **Proceed to Phase 2: Create detailed task breakdown in Kanban** (Recommended)
2. Review and adjust multi-agent strategy
3. Add additional analysis tasks before planning
```

**After Phase 2 (Task Planning with Kanban):**
```
✅ **Phase 2 Complete: Task Planning with Kanban Integration**
- Task cards created in Kanban board
- Dependencies and priorities defined
- Multi-agent assignment configured

**What would you like to do next?**
1. **Proceed to Phase 3: Implementation strategy planning** (Recommended)
2. Review and adjust task breakdown
3. Add acceptance criteria to task cards
```

**After Phase 3 (Implementation Strategy Planning):**
```
✅ **Phase 3 Complete: Implementation Strategy Planning**
- Technical approach defined for each task group
- Multi-agent execution protocols established
- Kanban board enhanced for multi-agent workflows

**What would you like to do next?**
1. **Begin execution with /gsd-kanban-execute-phase** (Recommended)
2. Review implementation strategy details
3. Adjust Kanban board configuration before execution
```

## Multi-Agent Execution Patterns

### Pattern 1: Independent Task Parallelism
- **Description**: Multiple agents work on independent tasks with no dependencies
- **Kanban Implementation**: Tasks in same column with different agent assignments
- **Coordination**: Minimal; agents work independently

### Pattern 2: Pipeline Parallelism
- **Description**: Agents form a pipeline where output of one feeds input to another
- **Kanban Implementation**: Tasks in sequence with handoff points
- **Coordination**: Synchronized handoffs at pipeline stages

### Pattern 3: Partitioned Data Parallelism
- **Description**: Same task executed on different data partitions by multiple agents
- **Kanban Implementation**: Parent task with child tasks for each partition
- **Coordination**: Result aggregation at completion

### Pattern 4: Master-Worker Pattern
- **Description**: One master agent coordinates multiple worker agents
- **Kanban Implementation**: Master task in Planning column, worker tasks in Execution
- **Coordination**: Master assigns work and aggregates results

## Kanban Board Configuration for Multi-Agent Work

### Enhanced Column Structure
```
[Backlog]       → Task analysis and prioritization
[Planning]      → Multi-agent strategy planning
[Agent Queue]   → Tasks ready for agent assignment
[Execution:Agent1] → Active work for Agent 1
[Execution:Agent2] → Active work for Agent 2  
[Execution:Agent3] → Active work for Agent 3
[Synchronization] → Handoff and coordination points
[Verification]  → Quality review, result validation
[Shipping]      → Deployment preparation
[Done]          → Completed work
```

### Task Metadata for Multi-Agent Execution
- **agent_requirements**: Number of agents needed
- **parallelizable**: Boolean flag for parallel execution
- **dependencies**: Task dependencies that constrain parallelism
- **estimated_duration**: For load balancing
- **resource_requirements**: Shared resources that need coordination

## Implementation Guidelines

### When to Spawn Multiple Agents
1. **Task Volume**: When there are 5+ independent tasks
2. **Time Sensitivity**: When phase has tight deadlines
3. **Task Complexity**: When tasks require different expertise
4. **Resource Availability**: When system resources allow parallel execution

### Agent Coordination Best Practices
1. **Clear Task Boundaries**: Well-defined interfaces between agent work
2. **Regular Synchronization**: Periodic progress updates and handoffs
3. **Conflict Prevention**: Resource locking and dependency management
4. **Result Integration**: Clear protocols for combining agent outputs

### Ready for Input

What project phase needs planning? Provide current project context and phase objectives.

**Multi-Agent Considerations**:
- How many concurrent agents should be considered?
- What types of parallel execution patterns are appropriate?
- Are there specific coordination requirements?