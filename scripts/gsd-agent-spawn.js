#!/usr/bin/env node

/**
 * GSD Agent Spawn Utility
 * 
 * Utility for spawning multiple GSD agents for parallel execution.
 * Can be used from command line or integrated into workflows.
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

class GSDAgentSpawner {
  constructor() {
    this.agents = [];
    this.sharedContext = {};
    this.agentLogs = [];
  }

  /**
   * Spawn multiple agents for parallel task execution
   * @param {Array} tasks - Array of task objects with id, command, and context
   * @param {Object} options - Configuration options
   */
  spawnAgents(tasks, options = {}) {
    const {
      maxConcurrent = 3,
      sharedWorkspace = process.cwd(),
      logDir = './agent-logs',
      onProgress = null,
      onComplete = null
    } = options;

    console.log(`🚀 Spawning ${tasks.length} agents (max ${maxConcurrent} concurrent)`);
    console.log(`📁 Shared workspace: ${sharedWorkspace}`);
    
    // Create log directory
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }

    // Initialize shared context file
    const contextFile = path.join(logDir, 'shared-context.json');
    fs.writeFileSync(contextFile, JSON.stringify(this.sharedContext, null, 2));

    const results = [];
    let completed = 0;
    let running = 0;
    let taskIndex = 0;

    // Function to spawn next agent
    const spawnNextAgent = () => {
      if (taskIndex >= tasks.length || running >= maxConcurrent) {
        return;
      }

      const task = tasks[taskIndex];
      taskIndex++;
      running++;

      console.log(`🤖 Starting Agent ${task.id}: ${task.description || task.command}`);
      
      // Create task-specific context
      const taskContext = {
        ...this.sharedContext,
        taskId: task.id,
        agentId: `agent-${task.id}`,
        startTime: new Date().toISOString(),
        workspace: sharedWorkspace,
        dependencies: task.dependencies || []
      };

      // Write task context
      const taskContextFile = path.join(logDir, `context-${task.id}.json`);
      fs.writeFileSync(taskContextFile, JSON.stringify(taskContext, null, 2));

      // Build command
      let command;
      let args = [];
      
      if (task.command.includes(' ')) {
        const parts = task.command.split(' ');
        command = parts[0];
        args = parts.slice(1);
      } else {
        command = task.command;
        args = task.args || [];
      }

      // Add context file argument if command supports it
      if (task.supportsContext) {
        args.push('--context', taskContextFile);
      }

      // Spawn agent process
      const agent = spawn(command, args, {
        cwd: sharedWorkspace,
        stdio: ['pipe', 'pipe', 'pipe'],
        env: {
          ...process.env,
          GSD_AGENT_ID: `agent-${task.id}`,
          GSD_TASK_ID: task.id,
          GSD_SHARED_CONTEXT: contextFile,
          GSD_WORKSPACE: sharedWorkspace
        }
      });

      // Create log file
      const logFile = path.join(logDir, `agent-${task.id}.log`);
      const logStream = fs.createWriteStream(logFile);

      agent.stdout.on('data', (data) => {
        const output = data.toString();
        logStream.write(`[STDOUT] ${output}`);
        
        // Check for task completion markers
        if (output.includes('GSD_TASK_COMPLETE') || output.includes('Task completed')) {
          console.log(`✅ Agent ${task.id}: Task completed`);
        }
      });

      agent.stderr.on('data', (data) => {
        const error = data.toString();
        logStream.write(`[STDERR] ${error}`);
        
        if (error.includes('ERROR') || error.includes('Error')) {
          console.log(`⚠️  Agent ${task.id}: ${error.trim()}`);
        }
      });

      agent.on('close', (code) => {
        running--;
        completed++;
        
        const result = {
          taskId: task.id,
          exitCode: code,
          duration: new Date() - new Date(taskContext.startTime),
          logFile: logFile,
          contextFile: taskContextFile,
          success: code === 0
        };

        results.push(result);
        logStream.end();

        console.log(`📊 Agent ${task.id} completed: ${code === 0 ? '✅ Success' : '❌ Failed'} (${result.duration}ms)`);

        // Update progress
        if (onProgress) {
          onProgress({
            completed,
            total: tasks.length,
            running,
            results
          });
        }

        // Spawn next agent or check completion
        spawnNextAgent();

        if (completed === tasks.length) {
          console.log(`🎉 All ${tasks.length} agents completed`);
          
          // Generate summary report
          this.generateSummary(results, logDir);
          
          if (onComplete) {
            onComplete(results);
          }
        }
      });

      agent.on('error', (err) => {
        console.error(`❌ Failed to start Agent ${task.id}: ${err.message}`);
        running--;
        completed++;
        
        results.push({
          taskId: task.id,
          exitCode: -1,
          error: err.message,
          success: false
        });

        spawnNextAgent();
      });

      this.agents.push({
        id: task.id,
        process: agent,
        startTime: new Date()
      });

      // Spawn next agent if we have capacity
      spawnNextAgent();
    };

    // Start initial batch of agents
    for (let i = 0; i < Math.min(maxConcurrent, tasks.length); i++) {
      spawnNextAgent();
    }

    return {
      stop: () => {
        console.log('🛑 Stopping all agents...');
        this.agents.forEach(agent => {
          agent.process.kill('SIGTERM');
        });
      },
      getStatus: () => ({
        completed,
        total: tasks.length,
        running,
        results
      })
    };
  }

  /**
   * Generate summary report of agent execution
   */
  generateSummary(results, logDir) {
    const summary = {
      timestamp: new Date().toISOString(),
      totalTasks: results.length,
      successful: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length,
      totalDuration: results.reduce((sum, r) => sum + (r.duration || 0), 0),
      averageDuration: results.length > 0 ? results.reduce((sum, r) => sum + (r.duration || 0), 0) / results.length : 0,
      tasks: results.map(r => ({
        taskId: r.taskId,
        success: r.success,
        duration: r.duration,
        exitCode: r.exitCode
      }))
    };

    const summaryFile = path.join(logDir, 'execution-summary.json');
    fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2));

    console.log('\n📈 Execution Summary:');
    console.log('====================');
    console.log(`Total tasks: ${summary.totalTasks}`);
    console.log(`Successful: ${summary.successful}`);
    console.log(`Failed: ${summary.failed}`);
    console.log(`Total duration: ${summary.totalDuration}ms`);
    console.log(`Average per task: ${Math.round(summary.averageDuration)}ms`);
    console.log(`Summary saved to: ${summaryFile}`);

    return summary;
  }

  /**
   * Create task configuration from GSD workflow
   */
  createTasksFromWorkflow(workflowPath, options = {}) {
    try {
      const workflow = JSON.parse(fs.readFileSync(workflowPath, 'utf8'));
      const tasks = [];
      
      workflow.tasks.forEach((task, index) => {
        tasks.push({
          id: task.id || `task-${index + 1}`,
          command: task.command || 'node',
          args: task.args || [],
          description: task.description || `Task ${index + 1}`,
          dependencies: task.dependencies || [],
          supportsContext: task.supportsContext !== false,
          priority: task.priority || 0
        });
      });

      // Sort by priority
      tasks.sort((a, b) => b.priority - a.priority);

      return tasks;
    } catch (error) {
      console.error(`❌ Error loading workflow: ${error.message}`);
      return [];
    }
  }
}

// Simple argument parser (dependency-free)
function parseArgs() {
  const args = process.argv.slice(2);
  const result = { command: null, options: {}, positional: [] };
  
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const nextArg = args[i + 1];
      
      if (nextArg && !nextArg.startsWith('-')) {
        result.options[key] = nextArg;
        i++; // Skip the next argument since we used it as value
      } else {
        result.options[key] = true;
      }
    } else if (!result.command) {
      result.command = arg;
    } else {
      result.positional.push(arg);
    }
  }
  
  return result;
}

// Command line interface (dependency-free)
if (require.main === module) {
  const args = parseArgs();
  
  if (!args.command || args.command === 'help') {
    console.log('🚀 GSD Agent Spawn Utility');
    console.log('==========================');
    console.log('\nUsage:');
    console.log('  node scripts/gsd-agent-spawn.js <command> [options]');
    console.log('\nCommands:');
    console.log('  spawn           Spawn agents from task configuration');
    console.log('  template        Generate task configuration template');
    console.log('  help            Show this help message');
    console.log('\nOptions for spawn command:');
    console.log('  --config <file>    Task configuration JSON file (required)');
    console.log('  --max <number>     Maximum concurrent agents [default: 3]');
    console.log('  --workspace <dir>  Shared workspace directory [default: current]');
    console.log('  --log-dir <dir>    Log directory [default: ./agent-logs]');
    console.log('\nOptions for template command:');
    console.log('  --output <file>    Output file [default: gsd-tasks-template.json]');
    console.log('\nExamples:');
    console.log('  node scripts/gsd-agent-spawn.js spawn --config tasks.json');
    console.log('  node scripts/gsd-agent-spawn.js spawn --config tasks.json --max 5');
    console.log('  node scripts/gsd-agent-spawn.js template --output my-tasks.json');
    return;
  }
  
  if (args.command === 'spawn') {
    if (!args.options.config) {
      console.error('❌ Error: --config option is required for spawn command');
      process.exit(1);
    }
    
    const spawner = new GSDAgentSpawner();
    
    try {
      const config = JSON.parse(fs.readFileSync(args.options.config, 'utf8'));
      const tasks = config.tasks || [];
      
      if (tasks.length === 0) {
        console.error('❌ No tasks found in configuration');
        process.exit(1);
      }

      console.log(`📋 Found ${tasks.length} tasks in configuration`);
      
      const controller = spawner.spawnAgents(tasks, {
        maxConcurrent: parseInt(args.options.max || '3'),
        sharedWorkspace: args.options.workspace || process.cwd(),
        logDir: args.options['log-dir'] || './agent-logs',
        onProgress: (status) => {
          console.log(`📊 Progress: ${status.completed}/${status.total} completed, ${status.running} running`);
        },
        onComplete: (results) => {
          const successful = results.filter(r => r.success).length;
          console.log(`\n✅ Execution complete: ${successful}/${results.length} successful`);
          process.exit(successful === results.length ? 0 : 1);
        }
      });

      // Handle graceful shutdown
      process.on('SIGINT', () => {
        console.log('\n🛑 Received SIGINT, stopping agents...');
        controller.stop();
        setTimeout(() => process.exit(0), 1000);
      });

    } catch (error) {
      console.error(`❌ Error: ${error.message}`);
      process.exit(1);
    }
  } else if (args.command === 'template') {
    const template = {
      "description": "GSD Parallel Task Configuration",
      "maxConcurrent": 3,
      "sharedWorkspace": ".",
      "tasks": [
        {
          "id": "task-1",
          "command": "node",
          "args": ["scripts/gsd-worker.js", "--task", "task-a"],
          "description": "Process data set A",
          "dependencies": [],
          "priority": 1
        },
        {
          "id": "task-2", 
          "command": "node",
          "args": ["scripts/gsd-worker.js", "--task", "task-b"],
          "description": "Process data set B",
          "dependencies": [],
          "priority": 1
        },
        {
          "id": "task-3",
          "command": "node", 
          "args": ["scripts/gsd-worker.js", "--task", "task-c"],
          "description": "Aggregate results",
          "dependencies": ["task-1", "task-2"],
          "priority": 2
        }
      ]
    };

    const outputFile = args.options.output || 'gsd-tasks-template.json';
    fs.writeFileSync(outputFile, JSON.stringify(template, null, 2));
    console.log(`📄 Template saved to: ${outputFile}`);
  } else {
    console.error(`❌ Unknown command: ${args.command}`);
    console.log('Run "node scripts/gsd-agent-spawn.js help" for usage information.');
    process.exit(1);
  }
}

module.exports = GSDAgentSpawner;