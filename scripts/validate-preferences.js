#!/usr/bin/env node

/**
 * GSD Preferences Validation Script
 * Validates preference files against schema and checks for conflicts with protected functionality
 */

const fs = require('fs');
const path = require('path');

// Schema definitions
const PREFERENCE_SCHEMA = {
  version: 'string',
  scope: 'string',
  preferences: 'object',
  protected: 'object|optional'
};

const CORE_PREFERENCES_PATH = path.join(__dirname, '..', '.cline', 'gsd-default-preferences', 'core-preferences.json');

class PreferenceValidator {
  constructor() {
    this.corePreferences = this.loadCorePreferences();
    this.errors = [];
    this.warnings = [];
  }

  loadCorePreferences() {
    try {
      const content = fs.readFileSync(CORE_PREFERENCES_PATH, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      console.error(`❌ Failed to load core preferences: ${error.message}`);
      process.exit(1);
    }
  }

  validateFile(filePath, scope) {
    console.log(`🔍 Validating ${scope} preferences: ${filePath}`);
    
    let preferences;
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      preferences = JSON.parse(content);
    } catch (error) {
      this.addError(`Invalid JSON: ${error.message}`);
      return false;
    }

    // Basic schema validation
    this.validateSchema(preferences, scope);

    // Check for conflicts with protected functionality
    if (scope === 'user' || scope === 'project') {
      this.checkProtectedConflicts(preferences, scope);
    }

    return this.errors.length === 0;
  }

  validateSchema(preferences, scope) {
    // Check required fields
    if (!preferences.version) {
      this.addError('Missing required field: version');
    }
    
    if (!preferences.scope) {
      this.addError('Missing required field: scope');
    } else if (preferences.scope !== scope) {
      this.addError(`Scope mismatch: expected "${scope}", got "${preferences.scope}"`);
    }

    if (!preferences.preferences) {
      this.addError('Missing required field: preferences');
    }
  }

  checkProtectedConflicts(preferences, scope) {
    const userPrefs = preferences.preferences || {};
    
    // Check for attempts to disable core workflows
    if (userPrefs.workflows) {
      Object.keys(userPrefs.workflows).forEach(workflowName => {
        const workflow = userPrefs.workflows[workflowName];
        
        // Check if trying to disable a core workflow
        if (workflow.disabled === true && this.corePreferences.coreMethodology.workflows[workflowName]) {
          this.addError(`Cannot disable core workflow: ${workflowName}`, 'blocked');
        }
        
        // Check if trying to remove required steps
        if (workflow.skipSteps && Array.isArray(workflow.skipSteps)) {
          const coreWorkflow = this.corePreferences.coreMethodology.workflows[workflowName];
          if (coreWorkflow && coreWorkflow.requiredSteps) {
            workflow.skipSteps.forEach(step => {
              if (coreWorkflow.requiredSteps.includes(step)) {
                this.addError(`Cannot skip required step "${step}" in workflow "${workflowName}"`, 'blocked');
              }
            });
          }
        }
      });
    }

    // Check for attempts to disable patterns
    if (userPrefs.patterns) {
      Object.keys(userPrefs.patterns).forEach(patternName => {
        const pattern = userPrefs.patterns[patternName];
        if (pattern.disabled === true && this.corePreferences.coreMethodology.patterns[patternName]) {
          this.addError(`Cannot disable essential pattern: ${patternName}`, 'blocked');
        }
      });
    }

    // Check for attempts to disable quality gates
    if (userPrefs.qualityGates) {
      Object.keys(userPrefs.qualityGates).forEach(gateName => {
        const gate = userPrefs.qualityGates[gateName];
        if (gate.disabled === true && this.corePreferences.coreMethodology.qualityGates[gateName]) {
          this.addError(`Cannot disable quality gate: ${gateName}`, 'blocked');
        }
      });
    }

    // Check for attempts to modify architecture principles
    if (userPrefs.architecturePrinciples) {
      Object.keys(userPrefs.architecturePrinciples).forEach(principleName => {
        const principle = userPrefs.architecturePrinciples[principleName];
        if (principle.disabled === true && this.corePreferences.architecturePrinciples[principleName]) {
          this.addWarning(`Modifying architecture principle "${principleName}" may break framework functionality`, 'warning');
        }
      });
    }
  }

  addError(message, protectionLevel = 'error') {
    this.errors.push({ message, protectionLevel });
  }

  addWarning(message, protectionLevel = 'warning') {
    this.warnings.push({ message, protectionLevel });
  }

  showResults() {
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
      
      return false;
    }

    console.log('✅ All preferences validated successfully!');
    return true;
  }

  showHierarchy() {
    console.log('\n📋 GSD Preference Hierarchy (Highest → Lowest Priority):');
    console.log('='.repeat(50));
    console.log('1. 🏗️  Project Preferences (.gsd/preferences.json)');
    console.log('   - Project-specific overrides and configurations');
    console.log('');
    console.log('2. 👤 User GSD Preferences (~/.cline/gsd-preferences/)');
    console.log('   - User-specific modifications to GSD methodology');
    console.log('');
    console.log('3. 🏛️  Default GSD Preferences (Framework)');
    console.log('   - Framework defaults and core methodology (PROTECTED)');
    console.log('');
    console.log('4. 🌐 Global Cline Agent Preferences (~/.cline/agents/*.md)');
    console.log('   - General coding style and behavioral preferences');
    console.log('');
    console.log('5. ⚙️  System Defaults (Built-in)');
    console.log('   - Fallback when no other preferences exist');
    console.log('');
    console.log('Protected areas cannot be modified without framework administrator approval.');
  }

  checkConflicts(filePath1, filePath2) {
    console.log(`🔍 Checking conflicts between ${filePath1} and ${filePath2}`);
    
    let prefs1, prefs2;
    try {
      prefs1 = JSON.parse(fs.readFileSync(filePath1, 'utf8'));
      prefs2 = JSON.parse(fs.readFileSync(filePath2, 'utf8'));
    } catch (error) {
      console.error(`❌ Failed to read files: ${error.message}`);
      return;
    }

    const conflicts = this.findConflicts(prefs1.preferences, prefs2.preferences);
    
    if (conflicts.length === 0) {
      console.log('✅ No conflicts found');
    } else {
      console.log('⚠️  CONFLICTS FOUND:');
      conflicts.forEach(conflict => {
        console.log(`  • ${conflict.path}: "${conflict.value1}" vs "${conflict.value2}"`);
        console.log(`    Resolution: ${conflict.resolution}`);
      });
    }
  }

  findConflicts(obj1, obj2, path = '') {
    const conflicts = [];
    
    const allKeys = new Set([...Object.keys(obj1 || {}), ...Object.keys(obj2 || {})]);
    
    allKeys.forEach(key => {
      const currentPath = path ? `${path}.${key}` : key;
      const val1 = obj1?.[key];
      const val2 = obj2?.[key];
      
      if (val1 && val2) {
        if (typeof val1 === 'object' && typeof val2 === 'object' && !Array.isArray(val1) && !Array.isArray(val2)) {
          conflicts.push(...this.findConflicts(val1, val2, currentPath));
        } else if (JSON.stringify(val1) !== JSON.stringify(val2)) {
          conflicts.push({
            path: currentPath,
            value1: JSON.stringify(val1),
            value2: JSON.stringify(val2),
            resolution: 'Higher priority scope wins (Project > User > Framework)'
          });
        }
      }
    });
    
    return conflicts;
  }
}

// CLI Interface
function showHelp() {
  console.log(`
🔧 GSD Preferences Validator

Usage:
  node scripts/validate-preferences.js <command> [options]

Commands:
  check <file> <scope>    Validate a preference file
  hierarchy               Show preference hierarchy
  conflicts <file1> <file2> Check for conflicts between two preference files
  help                    Show this help message

Scopes for check command:
  project                 Validate project preferences (.gsd/preferences.json)
  user                    Validate user GSD preferences
  framework               Validate framework preferences

Examples:
  node scripts/validate-preferences.js check .gsd/preferences.json project
  node scripts/validate-preferences.js hierarchy
  node scripts/validate-preferences.js conflicts user.json project.json
`);
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === 'help') {
    showHelp();
    process.exit(0);
  }

  const validator = new PreferenceValidator();
  const command = args[0];

  switch (command) {
    case 'check':
      if (args.length < 3) {
        console.error('❌ Error: check command requires file path and scope');
        showHelp();
        process.exit(1);
      }
      const filePath = args[1];
      const scope = args[2];
      
      if (!fs.existsSync(filePath)) {
        console.error(`❌ File not found: ${filePath}`);
        process.exit(1);
      }
      
      const isValid = validator.validateFile(filePath, scope);
      validator.showResults();
      process.exit(isValid ? 0 : 1);
      break;

    case 'hierarchy':
      validator.showHierarchy();
      break;

    case 'conflicts':
      if (args.length < 3) {
        console.error('❌ Error: conflicts command requires two file paths');
        showHelp();
        process.exit(1);
      }
      validator.checkConflicts(args[1], args[2]);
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

module.exports = { PreferenceValidator };