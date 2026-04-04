# GSD .cline Command File Format Specification

## Overview
`.cline` files are executable command modules that integrate natively with Cline's tool system. They replace the old `.md` workflow files with executable JavaScript modules that can leverage Cline's full capabilities.

## File Structure

### Basic Structure
```javascript
module.exports = {
  // Required properties
  name: "command-name",
  description: "Brief description of what this command does",
  
  // Optional properties
  category: "core-workflows", // or "kanban-integration", "other"
  aliases: ["alias1", "alias2"],
  tags: ["project", "phase", "deployment"],
  
  // Execution function
  execute: async (context, tools) => {
    // Command implementation using Cline tools
  }
};
```

### Required Properties
- `name`: The command name (without slash prefix)
- `description`: Brief description of command functionality
- `execute`: Async function that runs the command

### Optional Properties
- `category`: Organizes commands (core-workflows, kanban-integration, other)
- `aliases`: Alternative names for the command
- `tags`: Searchable keywords
- `version`: Command version (default: "1.0.0")
- `parameters`: Array of expected parameters (for documentation)

## Execution Context

### Tools Object
The `tools` parameter provides access to all Cline tools:
```javascript
{
  read_file,          // Read file contents
  write_to_file,      // Write to file
  replace_in_file,    // Replace content in file
  search_files,       // Search files with regex
  list_files,         // List directory contents
  execute_command,    // Run CLI commands
  ask_followup_question, // Ask user questions
  use_subagents,      // Run parallel subagents
  // ... other Cline tools
}
```

### Context Object
The `context` parameter provides execution context:
```javascript
{
  project: {
    // Current project information
    name: "project-name",
    path: "/path/to/project",
    type: "node", // or "python", "web", etc.
  },
  phase: {
    // Current phase information
    name: "phase-name",
    state: "planning", // or "executing", "verifying"
  },
  user: {
    // User preferences and settings
    preferences: {}, // GSD preferences
  },
  state: {}, // Command-specific state persistence
}
```

## Command Implementation Patterns

### 1. Basic Command Template
```javascript
module.exports = {
  name: "example-command",
  description: "Example command that does something useful",
  category: "core-workflows",
  
  execute: async (context, tools) => {
    try {
      // Step 1: Analyze current state
      const analysis = await analyzeProject(context, tools);
      
      // Step 2: Gather required information
      const userInput = await gatherInput(context, tools);
      
      // Step 3: Execute the main workflow
      const result = await executeWorkflow(analysis, userInput, tools);
      
      // Step 4: Return success
      return {
        success: true,
        message: "Command executed successfully",
        data: result
      };
    } catch (error) {
      return {
        success: false,
        message: `Command failed: ${error.message}`,
        error: error
      };
    }
  }
};
```

### 2. Interactive Command Pattern
```javascript
module.exports = {
  name: "interactive-command",
  description: "Command that interacts with the user",
  
  execute: async (context, tools) => {
    const { ask_followup_question, read_file } = tools;
    
    // Ask for required information
    const phaseName = await ask_followup_question({
      question: "What phase needs planning?",
      options: ["Setup", "Development", "Testing", "Deployment"]
    });
    
    // Analyze project
    const projectStructure = await analyzeProjectStructure(tools);
    
    // Propose plan
    return proposePlan(phaseName, projectStructure, tools);
  }
};
```

### 3. Phase-Based Workflow Pattern
```javascript
module.exports = {
  name: "phase-workflow",
  description: "Multi-phase workflow command",
  
  execute: async (context, tools) => {
    // Phase 1: Analysis
    await executePhase("analysis", context, tools);
    
    // Phase 2: Planning
    await executePhase("planning", context, tools);
    
    // Phase 3: Execution
    await executePhase("execution", context, tools);
    
    // Phase 4: Verification
    await executePhase("verification", context, tools);
    
    return { success: true };
  }
};
```

## Error Handling

### Standard Error Handling Pattern
```javascript
async function safeExecute(operation, errorMessage) {
  try {
    return await operation();
  } catch (error) {
    throw new Error(`${errorMessage}: ${error.message}`);
  }
}

module.exports = {
  name: "robust-command",
  description: "Command with robust error handling",
  
  execute: async (context, tools) => {
    try {
      const result = await safeExecute(
        () => doRiskyOperation(tools),
        "Failed to perform operation"
      );
      
      return { success: true, data: result };
    } catch (error) {
      // Log error and provide helpful message
      console.error(`Command execution failed: ${error.message}`);
      
      return {
        success: false,
        message: "Command failed. Please check the logs for details.",
        error: error.message
      };
    }
  }
};
```

## State Management

### Persistent State Pattern
```javascript
module.exports = {
  name: "stateful-command",
  description: "Command that maintains state across executions",
  
  execute: async (context, tools) => {
    // Initialize or load state
    context.state = context.state || {
      step: 0,
      completedSteps: [],
      data: {}
    };
    
    // Execute based on current state
    switch (context.state.step) {
      case 0:
        await step1(context, tools);
        context.state.step = 1;
        break;
      case 1:
        await step2(context, tools);
        context.state.step = 2;
        break;
      // ... more steps
    }
    
    // Save state for next execution
    return {
      success: true,
      state: context.state,
      message: `Completed step ${context.state.step}`
    };
  }
};
```

## Best Practices

### 1. Tool Usage Guidelines
- Always use the provided `tools` object (not global imports)
- Handle errors from tool calls gracefully
- Use appropriate tools for each task (e.g., `read_file` for analysis, `execute_command` for CLI operations)

### 2. User Interaction
- Use `ask_followup_question` for required user input
- Provide clear options when possible
- Validate user input before proceeding

### 3. Progress Feedback
- Provide regular progress updates
- Use `task_progress` parameter for complex operations
- Return clear status messages

### 4. Resource Management
- Clean up temporary files
- Handle large files efficiently
- Avoid memory leaks in long-running commands

### 5. Testing
- Write testable command logic
- Use dependency injection for tool mocks
- Test error conditions

## Migration from .md to .cline

### Conversion Process
1. **Extract workflow logic** from `.md` file
2. **Map descriptive steps** to tool calls
3. **Add error handling** around critical operations
4. **Implement user interaction** for required inputs
5. **Add progress tracking** and status updates
6. **Test thoroughly** before deployment

### Example Conversion
**Old .md workflow:**
```markdown
1. Analyze project structure
2. Gather phase requirements
3. Create task breakdown
4. Present plan for approval
```

**New .cline command:**
```javascript
execute: async (context, tools) => {
  // 1. Analyze project structure
  const analysis = await analyzeProjectStructure(tools);
  
  // 2. Gather phase requirements
  const requirements = await gatherRequirements(tools);
  
  // 3. Create task breakdown
  const plan = await createTaskBreakdown(analysis, requirements, tools);
  
  // 4. Present plan for approval
  return presentPlanForApproval(plan, tools);
}
```

## Command Registration

### Automatic Registration
Commands in `.clinerules/gsd-commands/` are automatically registered when:
1. They follow the `.cline` file format
2. They export a valid command object
3. The command registry scans the directory

### Manual Registration (if needed)
```javascript
// In command registry
const command = require('./gsd-commands/command-name.cline');
cline.registerCommand(command);
```

## Versioning
- Use semantic versioning for commands
- Update version when making breaking changes
- Maintain backward compatibility when possible

## Security Considerations
- Validate all user input
- Sanitize file paths
- Limit command execution scope
- Log security-relevant events

This format enables native integration with Cline while maintaining the GSD methodology's power and flexibility.