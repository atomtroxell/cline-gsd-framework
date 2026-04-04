#!/usr/bin/env node

/**
 * GSD Preferences Loader
 * Loads and merges preferences from all scopes in correct hierarchy
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

class PreferenceLoader {
  constructor(projectRoot = process.cwd()) {
    this.projectRoot = projectRoot;
    this.homeDir = os.homedir();
    this.loadedPreferences = {
      project: null,
      user: null,
      framework: null,
      agent: null,
      merged: null
    };
    this.errors = [];
    this.warnings = [];
  }

  /**
   * Load all preferences in hierarchy order
   */
  loadAll() {
    console.log('📋 Loading GSD preferences...');
    
    // Load in hierarchy order (most specific to most general)
    this.loadedPreferences.framework = this.loadFrameworkPreferences();
    this.loadedPreferences.user = this.loadUserPreferences();
    this.loadedPreferences.project = this.loadProjectPreferences();
    this.loadedPreferences.agent = this.loadAgentPreferences();
    
    // Merge all preferences
    this.loadedPreferences.merged = this.mergePreferences();
    
    // Validate merged preferences
    this.validateMergedPreferences();
    
    return this.loadedPreferences;
  }

  loadFrameworkPreferences() {
    const frameworkPath = path.join(__dirname, '..', '.cline', 'gsd-default-preferences', 'core-preferences.json');
    
    try {
      if (fs.existsSync(frameworkPath)) {
        const content = fs.readFileSync(frameworkPath, 'utf8');
        const prefs = JSON.parse(content);
        console.log(`✅ Loaded framework preferences (v${prefs.version})`);
        return prefs;
      }
    } catch (error) {
      this.addError(`Failed to load framework preferences: ${error.message}`);
    }
    
    return null;
  }

  loadUserPreferences() {
    const userPrefsDir = path.join(this.homeDir, '.cline', 'gsd-preferences');
    const configPath = path.join(userPrefsDir, 'config.json');
    
    // Check if user preferences directory exists
    if (!fs.existsSync(userPrefsDir)) {
      console.log('ℹ️  No user GSD preferences directory found');
      return null;
    }
    
    try {
      if (fs.existsSync(configPath)) {
        const content = fs.readFileSync(configPath, 'utf8');
        const prefs = JSON.parse(content);
        console.log(`✅ Loaded user preferences from ${configPath} (v${prefs.version})`);
        return prefs;
      } else {
        // Check for any JSON files in the directory
        const files = fs.readdirSync(userPrefsDir).filter(f => f.endsWith('.json'));
        if (files.length > 0) {
          console.log(`ℹ️  Found ${files.length} preference files in user directory`);
        }
      }
    } catch (error) {
      this.addError(`Failed to load user preferences: ${error.message}`);
    }
    
    return null;
  }

  loadProjectPreferences() {
    const projectPrefsPath = path.join(this.projectRoot, '.gsd', 'preferences.json');
    
    try {
      if (fs.existsSync(projectPrefsPath)) {
        const content = fs.readFileSync(projectPrefsPath, 'utf8');
        const prefs = JSON.parse(content);
        console.log(`✅ Loaded project preferences from ${projectPrefsPath} (v${prefs.version})`);
        return prefs;
      }
    } catch (error) {
      this.addError(`Failed to load project preferences: ${error.message}`);
    }
    
    return null;
  }

  loadAgentPreferences() {
    // Try to find agent files
    const agentsDir = path.join(this.homeDir, '.cline', 'agents');
    
    if (!fs.existsSync(agentsDir)) {
      console.log('ℹ️  No Cline agents directory found');
      return null;
    }
    
    try {
      const files = fs.readdirSync(agentsDir).filter(f => f.endsWith('.md'));
      if (files.length > 0) {
        // Use the first agent file found (users should have only one active)
        const agentPath = path.join(agentsDir, files[0]);
        const content = fs.readFileSync(agentPath, 'utf8');
        
        // Extract basic info from agent file
        const agentInfo = {
          path: agentPath,
          name: files[0].replace('.md', ''),
          hasContent: content.length > 0,
          lines: content.split('\n').length
        };
        
        console.log(`✅ Found agent preferences: ${agentInfo.name}`);
        return agentInfo;
      }
    } catch (error) {
      this.addWarning(`Failed to load agent preferences: ${error.message}`);
    }
    
    return null;
  }

  mergePreferences() {
    console.log('\n🔄 Merging preferences in hierarchy order...');
    
    // Start with empty preferences
    const merged = {
      version: '0.0.1',
      scope: 'merged',
      mergedAt: new Date().toISOString(),
      preferences: {},
      sources: {}
    };
    
    // Merge in hierarchy order: Project > User > Framework
    // Note: Agent preferences are handled separately as they're in Markdown format
    
    // 1. Start with framework defaults (lowest priority for overrides)
    if (this.loadedPreferences.framework) {
      this.deepMerge(merged.preferences, this.loadedPreferences.framework.preferences || {});
      merged.sources.framework = {
        version: this.loadedPreferences.framework.version,
        scope: this.loadedPreferences.framework.scope
      };
      console.log('  • Applied framework defaults');
    }
    
    // 2. Apply user preferences (override framework)
    if (this.loadedPreferences.user) {
      this.deepMerge(merged.preferences, this.loadedPreferences.user.preferences || {});
      merged.sources.user = {
        version: this.loadedPreferences.user.version,
        scope: this.loadedPreferences.user.scope
      };
      console.log('  • Applied user preferences');
    }
    
    // 3. Apply project preferences (highest priority, override everything)
    if (this.loadedPreferences.project) {
      this.deepMerge(merged.preferences, this.loadedPreferences.project.preferences || {});
      merged.sources.project = {
        version: this.loadedPreferences.project.version,
        scope: this.loadedPreferences.project.scope
      };
      console.log('  • Applied project preferences');
    }
    
    // 4. Note agent preferences (handled separately in workflows)
    if (this.loadedPreferences.agent) {
      merged.sources.agent = {
        name: this.loadedPreferences.agent.name,
        path: this.loadedPreferences.agent.path
      };
      console.log('  • Note: Agent preferences loaded separately');
    }
    
    console.log('✅ Preferences merged successfully');
    return merged;
  }

  deepMerge(target, source) {
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          // Recursively merge objects
          if (!target[key] || typeof target[key] !== 'object') {
            target[key] = {};
          }
          this.deepMerge(target[key], source[key]);
        } else {
          // Overwrite primitives and arrays
          target[key] = source[key];
        }
      }
    }
  }

  validateMergedPreferences() {
    console.log('\n🔍 Validating merged preferences...');
    
    // Check for attempts to override protected functionality
    if (this.loadedPreferences.framework) {
      const framework = this.loadedPreferences.framework;
      const merged = this.loadedPreferences.merged.preferences;
      
      // Check core workflows
      if (framework.coreMethodology && framework.coreMethodology.workflows) {
        Object.keys(framework.coreMethodology.workflows).forEach(workflowName => {
          const coreWorkflow = framework.coreMethodology.workflows[workflowName];
          if (coreWorkflow.protected) {
            // Check if this workflow is being disabled
            if (merged.workflows && merged.workflows[workflowName]) {
              const userWorkflow = merged.workflows[workflowName];
              if (userWorkflow.disabled === true) {
                this.addError(`Cannot disable protected workflow: ${workflowName}`, 'blocked');
              }
              
              // Check if required steps are being skipped
              if (userWorkflow.skipSteps && Array.isArray(userWorkflow.skipSteps)) {
                userWorkflow.skipSteps.forEach(step => {
                  if (coreWorkflow.requiredSteps && coreWorkflow.requiredSteps.includes(step)) {
                    this.addError(`Cannot skip required step "${step}" in protected workflow "${workflowName}"`, 'blocked');
                  }
                });
              }
            }
          }
        });
      }
      
      // Check for architecture principle modifications
      if (framework.architecturePrinciples) {
        Object.keys(framework.architecturePrinciples).forEach(principleName => {
          const principle = framework.architecturePrinciples[principleName];
          if (principle.protected && merged.architecturePrinciples && merged.architecturePrinciples[principleName]) {
            const userPrinciple = merged.architecturePrinciples[principleName];
            if (userPrinciple.disabled === true) {
              this.addWarning(`Modifying protected architecture principle: ${principleName}`, 'warning');
            }
          }
        });
      }
    }
    
    if (this.errors.length === 0 && this.warnings.length === 0) {
      console.log('✅ All preferences validated successfully');
    } else {
      this.showValidationResults();
    }
  }

  addError(message, protectionLevel = 'error') {
    this.errors.push({ message, protectionLevel });
  }

  addWarning(message, protectionLevel = 'warning') {
    this.warnings.push({ message, protectionLevel });
  }

  showValidationResults() {
    console.log('\n' + '='.repeat(50));
    
    if (this.warnings.length > 0) {
      console.log('⚠️  WARNINGS:');
      this.warnings.forEach(warning => {
        console.log(`  • ${warning.message}`);
        if (warning.protectionLevel === 'warning') {
          console.log('    ⚠️  Warning: This may affect framework functionality');
        }
      });
      console.log('');
    }

    if (this.errors.length > 0) {
      console.log('❌ ERRORS:');
      const blocked = this.errors.filter(e => e.protectionLevel === 'blocked');
      const regular = this.errors.filter(e => e.protectionLevel !== 'blocked');
      
      if (blocked.length > 0) {
        console.log('  BLOCKED OPERATIONS:');
        blocked.forEach(error => {
          console.log(`  • ⛔ ${error.message}`);
          console.log('    This operation is blocked to protect core GSD functionality.');
        });
        console.log('');
      }

      if (regular.length > 0) {
        console.log('  VALIDATION ERRORS:');
        regular.forEach(error => {
          console.log(`  • ${error.message}`);
        });
      }
    }
  }

  getMergedPreferences() {
    return this.loadedPreferences.merged;
  }

  showHierarchy() {
    console.log('\n📋 Loaded Preference Hierarchy:');
    console.log('='.repeat(50));
    
    const sources = [];
    
    if (this.loadedPreferences.project) {
      sources.push(`1. 🏗️  Project: ${this.loadedPreferences.project.scope} (v${this.loadedPreferences.project.version})`);
    } else {
      sources.push('1. 🏗️  Project: Not found');
    }
    
    if (this.loadedPreferences.user) {
      sources.push(`2. 👤 User: ${this.loadedPreferences.user.scope} (v${this.loadedPreferences.user.version})`);
    } else {
      sources.push('2. 👤 User: Not found');
    }
    
    if (this.loadedPreferences.framework) {
      sources.push(`3. 🏛️  Framework: ${this.loadedPreferences.framework.scope} (v${this.loadedPreferences.framework.version})`);
    } else {
      sources.push('3. 🏛️  Framework: Not found');
    }
    
    if (this.loadedPreferences.agent) {
      sources.push(`4. 🌐 Agent: ${this.loadedPreferences.agent.name}`);
    } else {
      sources.push('4. 🌐 Agent: Not found');
    }
    
    sources.push('5. ⚙️  System: Built-in defaults');
    
    sources.forEach(source => console.log(source));
    
    if (this.loadedPreferences.merged) {
      console.log('\n✅ Final merged preferences ready for use');
    }
  }
}

// CLI Interface
function showHelp() {
  console.log(`
📋 GSD Preferences Loader

Usage:
  node scripts/load-preferences.js <command> [options]

Commands:
  load [project-path]    Load all preferences for a project
  hierarchy              Show loaded preference hierarchy
  validate               Validate loaded preferences
  help                   Show this help message

Options:
  --project <path>       Specify project root path (default: current directory)

Examples:
  node scripts/load-preferences.js load
  node scripts/load-preferences.js load --project /path/to/project
  node scripts/load-preferences.js hierarchy
  node scripts/load-preferences.js validate
`);
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === 'help') {
    showHelp();
    process.exit(0);
  }

  const command = args[0];
  let projectRoot = process.cwd();
  
  // Parse options
  const optionIndex = args.findIndex(arg => arg === '--project');
  if (optionIndex !== -1 && args[optionIndex + 1]) {
    projectRoot = args[optionIndex + 1];
  }

  const loader = new PreferenceLoader(projectRoot);

  switch (command) {
    case 'load':
      console.log(`📁 Loading preferences for project: ${projectRoot}`);
      loader.loadAll();
      loader.showHierarchy();
      break;

    case 'hierarchy':
      loader.loadAll();
      loader.showHierarchy();
      break;

    case 'validate':
      loader.loadAll();
      // Validation happens automatically during load
      break;

    default:
      console.error(`❌ Unknown command: ${command}`);
      showHelp();
      process.exit(1);
  }
}

if (require.main === module) {
  main().catch(error => {
    console.error(`❌ Unexpected error: ${error.message}`);
    process.exit(1);
  });
}

module.exports = { PreferenceLoader };