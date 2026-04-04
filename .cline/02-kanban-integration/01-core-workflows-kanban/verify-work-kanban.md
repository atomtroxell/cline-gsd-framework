# GSD Methodology: Verify Work Workflow (Kanban-Enhanced)

**Clean, style-agnostic work verification framework with Cline Kanban integration and multi-agent verification support**

## Purpose
Systematic approach to verifying completed work against requirements and quality standards with integrated Kanban workflow management and multi-agent verification coordination. This methodology focuses on validation, testing, and quality assurance without embedded personal style preferences, while providing advanced verification capabilities for work produced by multiple agents.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your verification and quality standards to the output
4. **Kanban Integration**: This workflow manages verification tasks through Kanban board
5. **Multi-Agent Verification**: Supports verification of work produced by multiple agents

## Mode Switching Protocol

### Phase 1: Verification Planning (PLAN MODE)
- **Purpose**: Plan verification approach for multi-agent work
- **Activities**: Requirements review, verification strategy, agent coordination planning
- **Mode**: PLAN MODE (analysis and planning)

### Phase 2: Multi-Agent Verification Execution (ACT MODE)
- **Purpose**: Execute verification across work from multiple agents
- **Activities**: Test execution, quality assessment, result aggregation
- **Mode**: ACT MODE (implementation and execution)

### Phase 3: Verification Synthesis & Reporting (ACT MODE)
- **Purpose**: Combine verification results and generate comprehensive report
- **Activities**: Result analysis, quality scoring, recommendation generation
- **Mode**: ACT MODE (analysis and reporting)

## Methodology

### Work Verification Process with Multi-Agent Support

I need to verify completed work produced by multiple agents with Kanban integration. Follow this structured verification approach:

  ### **Phase 1: Efficient Verification Planning & Multi-Agent Coordination (PLAN MODE)**

  **Switch to PLAN MODE** for verification planning.

  **IMPORTANT: Use efficient verification planning with multiple pattern-based techniques**
  - **Metadata-first approach**: Review Kanban task metadata (tags, dependencies, completion status) before file analysis
  - **Pattern-based verification**: Use GSD verification patterns for multi-agent work
  - **High-level scanning**: Determine verification strategy based on task counts and dependencies, not deep file reading
  - **Deferred analysis**: Only examine specific files when verification patterns indicate need
  - **Template-based verification planning**: Use standard GSD verification templates for multi-agent work

  1. **Efficient Multi-Agent Work Analysis**
     - **Metadata review**: Analyze Kanban task metadata (agent assignments, completion status, dependencies)
     - **Pattern-based dependency identification**: Use known verification patterns for multi-agent work
     - **Strategy selection**: Choose verification strategy based on task patterns, not file contents
     - **Coordination planning**: Plan verification coordination using standard GSD patterns

  2. **Efficient Verification Requirements Definition**
     - **Pattern matching**: Match verification requirements to known GSD quality patterns
     - **Criteria templates**: Use standard verification criteria templates for multi-agent work
     - **Consistency pattern checks**: Apply consistency patterns based on agent roles and task types
     - **Integration standards**: Use standard integration verification patterns

  3. **Efficient Kanban Board Preparation for Verification**
     - Move completed tasks to verification columns based on metadata patterns
     - **Pattern-based tagging**: Tag verification dependencies using known dependency patterns
     - **Template tracking**: Set up verification tracking using standard GSD verification templates
     - **Quality gate patterns**: Configure quality gates using standard pass/fail criteria patterns

### **Phase 2: Multi-Agent Verification Execution (ACT MODE)**

**Switch to ACT MODE** for verification implementation.

4. **Agent-Specific Verification**
   - **Verify individual agent outputs**: Test work from each agent independently
   - **Check agent compliance**: Verify each agent followed requirements and constraints
   - **Assess agent quality**: Evaluate code quality, testing, documentation per agent
   - **Record agent-specific findings**: Document issues and successes per agent

5. **Cross-Agent Verification**
   - **Verify agent integration**: Test how outputs from different agents work together
   - **Check consistency across agents**: Ensure naming, patterns, and approaches are consistent
   - **Validate handoff points**: Verify synchronization and data exchange between agents
   - **Test combined functionality**: Verify integrated system works as intended

6. **Advanced Multi-Agent Verification Patterns**

   **Pattern A: Independent Agent Verification**
   ```bash
   # Agent 1 work → Verify independently
   # Agent 2 work → Verify independently  
   # Agent 3 work → Verify independently
   # Compare results for consistency
   ```

   **Pattern B: Pipeline Verification**
   ```bash
   # Verify Agent 1 output → Pass to Agent 2 verification
   # Verify Agent 2 output → Pass to Agent 3 verification  
   # Verify final integrated output
   # Check pipeline integrity end-to-end
   ```

   **Pattern C: Partitioned Verification**
   ```bash
   # Master verifier: Coordinate verification across partitions
   # Worker verifiers (2): Each verifies assigned agent subset
   # Master verifier: Aggregates verification results
   # Check partition boundaries and handoffs
   ```

7. **Real-time Verification Tracking in Kanban**
   - Update Kanban cards with verification status and findings
   - Visualize verification progress across multiple agents
   - Track verification dependencies and blockers
   - Monitor quality metrics and pass/fail rates

### **Phase 3: Verification Synthesis & Quality Reporting (ACT MODE)**

8. **Multi-Agent Result Aggregation**
   - **Combine verification findings**: Merge results from all agent verifications
   - **Analyze patterns across agents**: Identify systemic issues or successes
   - **Assess overall quality**: Determine if multi-agent work meets quality standards
   - **Generate integrated quality score**: Combined score reflecting all agent contributions

9. **Consistency & Integration Assessment**
   - **Evaluate agent coordination**: How well agents worked together
   - **Assess handoff quality**: Quality of synchronization between agents
   - **Check for integration issues**: Problems at agent boundaries
   - **Validate overall system integrity**: Does the whole work better than individual parts?

10. **Comprehensive Verification Report Generation**
    - **Individual agent reports**: Detailed findings per agent
    - **Cross-agent analysis**: Integration and consistency assessment
    - **Quality metrics**: Quantitative and qualitative measures
    - **Recommendations**: For current work and future multi-agent projects
    - **Kanban board updates**: Move verified tasks to appropriate columns

### **Proactive Guidance Protocol**

**After verification completion, Cline must proactively guide the user to the next obvious step:**

#### Multi-Agent Verification Guidance Rules:
1. **Provide verification summary** including agent count, verification coverage, and quality scores
2. **Offer next-step options** with multi-agent considerations:
   - "Proceed to shipping phase with verified work"
   - "Address verification findings with specific agents"
   - "Re-run verification with adjusted parameters"
   - "Plan next phase with improved multi-agent coordination"
3. **Include improvement recommendations** based on verification findings
4. **Suggest process optimizations** for future multi-agent work

#### Phase-Specific Guidance Prompts:

**After Phase 1 (Verification Planning):**
```
✅ **Phase 1 Complete: Verification Planning & Coordination**
- Multi-agent verification strategy planned using pattern-based analysis
- Verification requirements defined with metadata-first approach
- Kanban board configured for verification tracking

**What would you like to do next?**
1. **Proceed to Phase 2: Execute multi-agent verification** (Recommended)
2. Review and adjust verification strategy before execution
3. Add additional verification criteria based on high-level scanning
```

**After Phase 2 (Verification Execution):**
```
✅ **Phase 2 Complete: Multi-Agent Verification Execution**
- Agent-specific verification completed for [N] agents
- Cross-agent integration and consistency checks performed
- Real-time Kanban tracking established

**What would you like to do next?**
1. **Proceed to Phase 3: Verification synthesis and reporting** (Recommended)
2. Review verification findings and adjust test coverage
3. Execute additional verification patterns for edge cases
```

**After Phase 3 (Verification Synthesis & Reporting):**
```
✅ **Phase 3 Complete: Verification Synthesis & Reporting**
- Multi-agent result aggregation completed
- Consistency and integration assessment performed
- Comprehensive verification report generated

**What would you like to do next?**
1. **Proceed to shipping phase with verified work** (Recommended)
2. Address verification findings with specific agents using deferred analysis
3. Plan next phase with improved multi-agent coordination based on template-based patterns
```

## Technical Implementation Details

### Multi-Agent Verification Strategies

#### Strategy 1: Parallel Verification
```javascript
// Verify multiple agent outputs simultaneously
const agentVerifications = [
  verifyAgentOutput(agent1Work, agent1Context),
  verifyAgentOutput(agent2Work, agent2Context),
  verifyAgentOutput(agent3Work, agent3Context)
];

// Wait for all verifications to complete
const results = await Promise.all(agentVerifications);
```

#### Strategy 2: Sequential Verification with Dependencies
```javascript
// Verify in sequence based on dependencies
const agent1Result = await verifyAgentOutput(agent1Work);
const agent2Result = await verifyAgentOutput(agent2Work, {
  dependencies: [agent1Result]
});
const agent3Result = await verifyAgentOutput(agent3Work, {
  dependencies: [agent1Result, agent2Result]
});
```

#### Strategy 3: Comparative Verification
```javascript
// Compare outputs from multiple agents for consistency
const agentOutputs = [agent1Work, agent2Work, agent3Work];
const consistencyCheck = compareAgentOutputs(agentOutputs, {
  tolerance: 0.1, // Allow 10% variation
  checkFields: ['format', 'structure', 'quality']
});
```

### Verification Metrics for Multi-Agent Work

#### Individual Agent Metrics
- **Code quality score**: Based on linting, complexity, maintainability
- **Test coverage**: Unit, integration, and system test coverage
- **Requirement compliance**: Percentage of requirements met
- **Performance metrics**: Execution time, memory usage, etc.

#### Cross-Agent Metrics
- **Integration success rate**: Percentage of successful agent integrations
- **Consistency score**: How consistent are agent outputs
- **Handoff quality**: Quality of synchronization between agents
- **System integrity**: Does the combined system work correctly

### Kanban Integration for Multi-Agent Verification

#### Enhanced Board Configuration
```
[Execution:Complete] → Work ready for verification
[Verification:Agent1] → Verifying Agent 1 work (yellow)
[Verification:Agent2] → Verifying Agent 2 work (blue)
[Verification:Agent3] → Verifying Agent 3 work (green)
[Integration Verification] → Verifying combined outputs
[Quality Assessment] → Overall quality scoring
[Ready to Ship] → Verified and approved work
[Needs Rework] → Work requiring fixes
```

#### Verification Metadata Extensions
- **verified_by**: Agent or verifier responsible
- **verification_status**: Pass, fail, needs_review
- **quality_score**: Numerical quality assessment
- **integration_issues**: List of integration problems
- **agent_coordination_score**: How well agents coordinated

## Implementation Guidelines

### When Multi-Agent Verification is Critical

#### High Priority Scenarios
1. **Complex integrations**: Multiple agents producing interconnected outputs
2. **Critical systems**: Work where failures have significant impact
3. **Large agent teams**: 3+ agents working concurrently
4. **Distributed expertise**: Agents with different specializations
5. **Tight coordination requirements**: Work requiring precise agent synchronization

#### Verification Depth Recommendations
- **Light verification**: For simple, independent agent work
- **Standard verification**: For typical multi-agent projects
- **Comprehensive verification**: For critical, complex multi-agent systems
- **Continuous verification**: For ongoing multi-agent collaboration

### Verification Tools & Techniques

#### Automated Verification
- **Unit test aggregation**: Combine tests from all agents
- **Integration test suites**: Test agent interactions
- **Code quality scanners**: Assess code across all agents
- **Performance benchmarks**: Compare agent performance

#### Manual Verification
- **Code review coordination**: Review code from multiple agents
- **Integration testing**: Manual testing of combined outputs
- **User acceptance testing**: End-to-end validation
- **Security assessment**: Security review across all agents

## Safety & Quality Assurance

### Verification Safety Nets
- **Isolation testing**: Verify agent work doesn't break existing systems
- **Rollback verification**: Ensure system can revert if verification fails
- **Dependency verification**: Verify all dependencies are correctly handled
- **Configuration verification**: Check configuration across all agents

### Quality Gates for Multi-Agent Work

#### Mandatory Gates (Must Pass)
1. **Individual agent quality**: Each agent's work meets minimum standards
2. **Basic integration**: Agents can work together without crashes
3. **Core functionality**: Combined system performs essential functions

#### Recommended Gates (Should Pass)
1. **Performance standards**: Meets performance requirements
2. **Security compliance**: Passes security reviews
3. **User experience**: Provides acceptable user experience
4. **Documentation completeness**: Adequate documentation across all agents

### Verification Failure Handling

#### Partial Failure (Some Agents Fail)
- **Isolate failing agents**: Continue with successful agent work
- **Plan targeted rework**: Address specific agent issues
- **Adjust verification scope**: Verify what can be verified now

#### Complete Failure (All Agents Fail)
- **Root cause analysis**: Identify systemic issues
- **Process review**: Assess multi-agent coordination process
- **Revised approach**: Plan new verification strategy

## Ready for Input

What work needs verification? Provide the work and verification requirements.

**Multi-Agent Considerations**:
- How many agents contributed to this work?
- What verification strategy is appropriate?
- Are there specific integration points to verify?
- What quality standards must be met?