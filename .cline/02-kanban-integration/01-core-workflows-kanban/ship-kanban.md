# GSD Methodology: Ship Workflow (Kanban-Enhanced)

**Clean, style-agnostic deployment and shipping framework with Cline Kanban integration and multi-agent deployment coordination**

## Purpose
Systematic approach to preparing, executing, and validating deployments with integrated Kanban workflow management and multi-agent deployment coordination. This methodology focuses on deployment processes, validation, and post-deployment activities without embedded personal style preferences, while providing advanced deployment coordination for work produced and verified by multiple agents.

## Usage
1. Apply your global Cline agent preferences first
2. Then execute this methodology
3. Apply your deployment and validation style to the output
4. **Kanban Integration**: This workflow manages deployment tasks through Kanban board
5. **Multi-Agent Deployment**: Coordinates deployment of work produced by multiple agents

## Mode Switching Protocol

### Phase 1: Deployment Planning (PLAN MODE)
- **Purpose**: Plan deployment strategy for multi-agent verified work
- **Activities**: Environment analysis, deployment sequencing, agent coordination planning
- **Mode**: PLAN MODE (analysis and planning)

### Phase 2: Multi-Agent Deployment Preparation (ACT MODE)
- **Purpose**: Prepare deployment artifacts and environments across multiple agents
- **Activities**: Artifact building, environment configuration, deployment scripting
- **Mode**: ACT MODE (implementation and preparation)

### Phase 3: Coordinated Deployment Execution (ACT MODE)
- **Purpose**: Execute deployment with multi-agent coordination
- **Activities**: Deployment execution, monitoring, agent synchronization
- **Mode**: ACT MODE (implementation and execution)

### Phase 4: Post-Deployment Validation (ACT MODE)
- **Purpose**: Validate deployment success across all agent contributions
- **Activities**: Environment validation, functionality testing, integration verification
- **Mode**: ACT MODE (verification and validation)

## Methodology

### Deployment Process with Multi-Agent Coordination

I need to ship/deploy completed work that has been produced and verified by multiple agents with Kanban integration. Follow this structured deployment approach:

  ### **Phase 1: Efficient Deployment Planning & Multi-Agent Coordination (PLAN MODE)**

  **Switch to PLAN MODE** for deployment planning.

  **IMPORTANT: Use pattern-based deployment planning**
  - **Metadata-first analysis**: Review Kanban task metadata before analyzing deployment artifacts (metadata-first)
  - **Pattern recognition**: Use known deployment patterns for multi-agent architectures (pattern-based)
  - **High-level assessment**: Determine deployment strategy based on component counts and dependencies (high-level scanning)
  - **Deferred artifact analysis**: Only examine specific deployment artifacts when patterns indicate complexity (deferred analysis)
  - **Template-based coordination**: Use standard GSD deployment coordination templates for multi-agent work (template-based)

  1. **Efficient Multi-Agent Deployment Analysis**
     - **Metadata review**: Analyze Kanban task metadata (agent assignments, verification status, dependencies)
     - **Pattern-based dependency identification**: Use known deployment patterns for multi-agent architectures
     - **Strategy selection**: Choose deployment strategy based on component patterns, not deep artifact analysis
     - **Coordination planning**: Plan agent coordination using standard GSD deployment patterns

  2. **Efficient Deployment Environment Analysis**
     - **Pattern-based environment assessment**: Use known environment patterns for deployment target
     - **Constraint pattern matching**: Identify deployment constraints based on environment patterns
     - **Template-based preparation**: Use standard environment preparation templates
     - **Sequencing patterns**: Define deployment sequence using known sequencing patterns

  3. **Efficient Kanban Board Preparation for Deployment**
     - Move verified tasks to shipping columns based on metadata patterns
     - **Pattern-based dependency tagging**: Tag deployment dependencies using known dependency patterns
     - **Template tracking**: Set up deployment tracking using standard GSD deployment templates
     - **Gate configuration**: Configure deployment gates using standard quality gate patterns

### **Phase 2: Multi-Agent Deployment Preparation (ACT MODE)**

**Switch to ACT MODE** for deployment preparation.

4. **Artifact Building & Packaging**
   - **Build agent-specific artifacts**: Create deployable packages for each agent's work
   - **Package integrated artifacts**: Create combined deployment packages for integrated components
   - **Version and tag artifacts**: Apply consistent versioning across all agent contributions
   - **Generate deployment manifests**: Create deployment configuration for each environment

5. **Environment Configuration**
   - **Configure deployment targets**: Set up target environments (staging, production, etc.)
   - **Prepare agent environments**: Ensure each agent's components have required dependencies
   - **Set up monitoring and logging**: Configure observability for multi-agent deployment
   - **Prepare rollback mechanisms**: Create rollback plans for each agent's components

6. **Deployment Scripting & Automation**
   - **Create agent deployment scripts**: Scripts for deploying each agent's components
   - **Create coordination scripts**: Scripts that coordinate deployment across multiple agents
   - **Set up deployment automation**: Automate deployment sequencing and validation
   - **Create emergency procedures**: Scripts for rollback and emergency handling

### **Phase 3: Coordinated Deployment Execution (ACT MODE)**

7. **Pre-Deployment Verification**
   - **Run pre-deployment checks**: Validate all artifacts and configurations
   - **Verify deployment readiness**: Confirm all agents are ready for deployment
   - **Check deployment sequencing**: Validate deployment order and dependencies
   - **Confirm resource availability**: Ensure target environments have required resources

8. **Multi-Agent Deployment Execution**
   - **Execute deployment sequence**: Deploy components in planned order
   - **Coordinate agent deployments**: Synchronize deployment across multiple agents
   - **Monitor deployment progress**: Track deployment status in real-time
   - **Handle deployment issues**: Resolve issues during deployment execution

9. **Advanced Multi-Agent Deployment Patterns**

   **Pattern A: Sequential Agent Deployment**
   ```bash
   # Deploy Agent 1 components → Verify → Deploy Agent 2 components → Verify
   # Agent 3 components depend on Agent 1 and 2 → Deploy after verification
   # Sequential verification between deployments
   ```

   **Pattern B: Parallel Agent Deployment**
   ```bash
   # Deploy Agent 1 components (independent)
   # Deploy Agent 2 components (independent)
   # Deploy Agent 3 components (independent)
   # Verify all deployments concurrently
   ```

   **Pattern C: Rolling Agent Deployment**
   ```bash
   # Deploy Agent 1 components to subset → Verify → Deploy to remaining
   # Deploy Agent 2 components to subset → Verify → Deploy to remaining
   # Gradual rollout with verification between phases
   ```

10. **Real-time Deployment Tracking in Kanban**
    - Update Kanban cards with deployment status
    - Visualize deployment progress across multiple agents
    - Track deployment dependencies and sequencing
    - Monitor deployment health and performance metrics

### **Phase 4: Post-Deployment Validation (ACT MODE)**

11. **Multi-Agent Deployment Validation**
    - **Validate individual agent deployments**: Test each agent's components in target environment
    - **Validate cross-agent integration**: Test integrated functionality across all agents
    - **Verify deployment consistency**: Ensure all agents' components work together as expected
    - **Confirm environment compatibility**: Verify components work in target environment

12. **Performance & Quality Validation**
    - **Test performance metrics**: Validate performance against requirements
    - **Verify security compliance**: Check security requirements are met
    - **Validate user experience**: Test end-to-end user workflows
    - **Confirm monitoring functionality**: Verify observability tools are working

13. **Deployment Documentation & Reporting**
    - **Document deployment details**: Record deployment process, issues, and resolutions
    - **Update deployment runbooks**: Add new procedures for multi-agent deployments
    - **Generate deployment reports**: Create comprehensive deployment summary
    - **Update Kanban board**: Move tasks to Done column with deployment metadata

### **Proactive Guidance Protocol**

**After each phase completion, Cline must proactively guide the user to the next obvious step:**

#### Multi-Agent Deployment Guidance Rules:
1. **Provide deployment summary** including agent count, deployment strategy, and validation status
2. **Offer next-step options** with deployment considerations:
   - "Proceed to next deployment phase"
   - "Review and adjust deployment strategy"
   - "Run additional validation tests"
   - "Document deployment and update runbooks"
3. **Include deployment insights** from multi-agent execution
4. **Suggest optimization opportunities** for future deployments

#### Phase-Specific Guidance Prompts:

**After Phase 1 (Deployment Planning):**
```
✅ **Phase 1 Complete: Deployment Planning & Coordination**
- Multi-agent deployment strategy planned: [STRATEGY]
- Deployment sequencing defined for [N] agents
- Kanban board configured for deployment tracking

**What would you like to do next?**
1. **Proceed to Phase 2: Prepare deployment artifacts and environments** (Recommended)
2. Review and modify deployment strategy
3. Adjust deployment sequencing before preparation
```

**After Phase 2 (Deployment Preparation):**
```
✅ **Phase 2 Complete: Deployment Preparation**
- Artifacts built and packaged for [N] agents
- Target environments configured
- Deployment scripts and automation created

**What would you like to do next?**
1. **Proceed to Phase 3: Execute coordinated deployment** (Recommended)
2. Test deployment artifacts in staging environment
3. Review deployment scripts and procedures
```

**After Phase 3 (Deployment Execution):**
```
✅ **Phase 3 Complete: Coordinated Deployment Execution**
- Deployment executed using [STRATEGY] pattern
- [N] agents coordinated successfully
- Real-time tracking updated in Kanban

**What would you like to do next?**
1. **Proceed to Phase 4: Post-deployment validation** (Recommended)
2. Review deployment logs and metrics
3. Address any deployment issues before validation
```

**After Phase 4 (Post-Deployment Validation):**
```
✅ **Phase 4 Complete: Post-Deployment Validation**
- Deployment validated across all [N] agents
- Performance and quality requirements verified
- Documentation and runbooks updated

**What would you like to do next?**
1. **Mark deployment as complete in Kanban** (Recommended)
2. Conduct additional performance testing
3. Schedule follow-up monitoring and maintenance
4. Begin planning next phase or project
```

## Technical Implementation Details

### Multi-Agent Deployment Coordination

#### Deployment Coordination Strategies
1. **Centralized Coordinator**: Single agent manages deployment sequencing
2. **Distributed Coordination**: Agents coordinate directly with each other
3. **Orchestrated Deployment**: External orchestrator manages all deployments
4. **Hybrid Approach**: Combination based on component dependencies

#### Agent Communication for Deployment
- **Status reporting**: Agents report deployment status to coordinator
- **Dependency signaling**: Agents signal when dependencies are ready
- **Error notification**: Immediate notification of deployment failures
- **Completion confirmation**: Agents confirm successful deployment

### Deployment Automation Tools

#### Script Templates for Multi-Agent Deployment
```bash
#!/bin/bash
# Multi-agent deployment coordination script
# Usage: ./deploy-agents.sh [strategy] [agent_list]

STRATEGY=$1
AGENTS=$2

case $STRATEGY in
  "sequential")
    deploy_sequential $AGENTS
    ;;
  "parallel")  
    deploy_parallel $AGENTS
    ;;
  "rolling")
    deploy_rolling $AGENTS
    ;;
esac

# Verify deployment success
verify_deployment $AGENTS
```

#### Environment Configuration Management
```yaml
# deployment-config.yaml
agents:
  - name: agent-1
    components: [ "frontend", "api-gateway" ]
    deployment_order: 1
    dependencies: []
    
  - name: agent-2  
    components: [ "backend-service", "database" ]
    deployment_order: 2
    dependencies: [ "agent-1/api-gateway" ]
    
  - name: agent-3
    components: [ "monitoring", "logging" ]
    deployment_order: 3
    dependencies: [ "agent-1", "agent-2" ]
```

### Kanban Integration for Deployment

#### Enhanced Board Configuration for Shipping
```
[Verification Complete] → Tasks ready for deployment
[Deployment: Planning]  → Deployment strategy and sequencing
[Deployment: Preparation] → Artifact building and environment setup
[Deployment: Execution]  → Active deployment in progress
[Deployment: Validation] → Post-deployment verification
[Done: Deployed]        → Successfully deployed work
[Done: Archived]        → Archived deployment records
```

#### Deployment Metadata in Kanban Cards
- **deployment_strategy**: Sequential, parallel, rolling, etc.
- **deployment_order**: Order in deployment sequence
- **agent_dependencies**: Other agents this depends on
- **deployment_target**: Environment(s) for deployment
- **rollback_procedure**: Steps to rollback if needed
- **validation_status**: Post-deployment verification status

## Implementation Guidelines

### When to Use Multi-Agent Deployment Coordination

#### Recommended Scenarios
1. **Complex systems**: Multiple independent components from different agents
2. **Microservices architecture**: Distributed services requiring coordinated deployment
3. **Large-scale deployments**: Systems with many components and dependencies
4. **High-availability requirements**: Systems requiring zero-downtime deployment
5. **Multi-environment deployments**: Deployment across dev, staging, production

#### Deployment Strategy Selection

| Scenario | Recommended Strategy | Agent Coordination |
|----------|---------------------|-------------------|
| Simple dependencies | Sequential | Central coordinator |
| Independent components | Parallel | Distributed signaling |
| Large user base | Rolling | Orchestrated with health checks |
| Critical systems | Blue-green | Centralized with validation gates |

### Safety & Recovery

#### Deployment Safety Mechanisms
- **Pre-deployment validation**: Comprehensive testing before deployment
- **Health checks**: Continuous monitoring during and after deployment
- **Automated rollback**: Automatic rollback on failure detection
- **Incremental rollout**: Gradual deployment to minimize risk
- **Canary testing**: Deploy to small subset first, then expand

#### Failure Recovery Procedures
1. **Partial deployment failure**: Rollback failed components, continue with others
2. **Dependency failure**: Rollback dependent components, fix dependency, redeploy
3. **Environment failure**: Switch to backup environment, redeploy
4. **Configuration failure**: Revert to previous configuration, redeploy

### Performance Monitoring

#### Deployment Performance Metrics
- **Deployment duration**: Time from start to successful completion
- **Agent coordination overhead**: Time spent on inter-agent coordination
- **Rollback frequency**: How often deployments require rollback
- **Validation success rate**: Percentage of deployments passing validation
- **Resource utilization**: CPU, memory, network usage during deployment

## Ready for Input

What needs to be shipped/deployed? Provide deployment details and requirements.

**Multi-Agent Deployment Considerations**:
- How many agents contributed to this work?
- What deployment strategy is appropriate?
- Are there specific dependencies between agent components?
- What validation requirements must be met post-deployment?