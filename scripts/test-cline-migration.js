#!/usr/bin/env node

/**
 * Test script for GSD .cline command migration
 * Validates that all 16 commands have been successfully migrated to .cline format
 */

const fs = require('fs');
const path = require('path');

class ClineMigrationTest {
  constructor() {
    this.baseDir = path.join(__dirname, '..');
    this.commandsDir = path.join(this.baseDir, '.clinerules', 'gsd-commands');
    this.results = {
      passed: 0,
      failed: 0,
      total: 0,
      errors: []
    };
  }

  test(message, testFn) {
    this.results.total++;
    try {
      const result = testFn();
      if (result === true || (result && result.passed)) {
        this.results.passed++;
        console.log(`✅ ${message}`);
      } else {
        this.results.failed++;
        const errorMsg = result && result.error ? result.error : 'Test failed';
        this.results.errors.push(`${message}: ${errorMsg}`);
        console.log(`❌ ${message}: ${errorMsg}`);
      }
    } catch (error) {
      this.results.failed++;
      this.results.errors.push(`${message}: ${error.message}`);
      console.log(`❌ ${message}: ${error.message}`);
    }
  }

  run() {
    console.log('🚀 GSD .cline Command Migration Test');
    console.log('='.repeat(50));
    
    // Test 1: Commands directory exists
    this.test('Commands directory exists', () => {
      return fs.existsSync(this.commandsDir);
    });

    // Test 2: Check for exactly 16 .cline files
    this.test('Has exactly 16 .cline files', () => {
      const files = fs.readdirSync(this.commandsDir);
      const clineFiles = files.filter(f => f.endsWith('.cline') && !f.endsWith('.cline.backup'));
      
      if (clineFiles.length !== 16) {
        return { passed: false, error: `Expected 16 .cline files, found ${clineFiles.length}` };
      }
      
      return true;
    });

    // Test 3: All 16 expected command files exist
    const expectedCommands = [
      'architect-builder.cline',
      'atomic-ui-factory.cline',
      'gsd-execute-phase.cline',
      'gsd-inventory.cline',
      'gsd-kanban-inventory.cline',
      'gsd-kanban-new-project.cline',
      'gsd-new-project.cline',
      'gsd-plan-phase.cline',
      'gsd-ship.cline',
      'gsd-verify-work.cline',
      'multi-agent-handoff.cline',
      'project-sentinel.cline',
      'recursive-improver.cline',
      'root-cause-protocol.cline',
      'schema-first-api-builder.cline',
      'senior-reviewer.cline'
    ];

    expectedCommands.forEach(cmdFile => {
      this.test(`Command file ${cmdFile} exists`, () => {
        const filePath = path.join(this.commandsDir, cmdFile);
        return fs.existsSync(filePath);
      });
    });

    // Test 4: Validate .cline file structure
    expectedCommands.forEach(cmdFile => {
      this.test(`Command ${cmdFile} has valid structure`, () => {
        const filePath = path.join(this.commandsDir, cmdFile);
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Check for required exports
        if (!content.includes('module.exports = {')) {
          return { passed: false, error: 'Missing module.exports' };
        }
        
        // Check for name property
        if (!content.includes('name: "')) {
          return { passed: false, error: 'Missing name property' };
        }
        
        // Check for description property
        if (!content.includes('description: "')) {
          return { passed: false, error: 'Missing description property' };
        }
        
        // Check for execute function
        if (!content.includes('execute:')) {
          return { passed: false, error: 'Missing execute function' };
        }
        
        return true;
      });
    });

    // Test 5: Manifest exists and is valid
    this.test('GSD manifest exists and is valid', () => {
      const manifestPath = path.join(this.baseDir, '.clinerules', 'gsd-manifest.json');
      if (!fs.existsSync(manifestPath)) {
        return { passed: false, error: 'Manifest not found' };
      }
      
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        
        if (manifest.version !== '2.1.0') {
          return { passed: false, error: `Expected version 2.1.0, got ${manifest.version}` };
        }
        
        if (manifest.totalCommands !== 16) {
          return { passed: false, error: `Expected 16 commands, got ${manifest.totalCommands}` };
        }
        
        if (!manifest.cliIntegration) {
          return { passed: false, error: 'Missing cliIntegration flag' };
        }
        
        if (!manifest.nativeClineSupport) {
          return { passed: false, error: 'Missing nativeClineSupport flag' };
        }
        
        // Check that all commands have executable: true
        const nonExecutable = manifest.commands.filter(cmd => !cmd.executable);
        if (nonExecutable.length > 0) {
          return { passed: false, error: `${nonExecutable.length} commands missing executable flag` };
        }
        
        return true;
      } catch (error) {
        return { passed: false, error: `Manifest parse error: ${error.message}` };
      }
    });

    // Test 6: Command loader works
    this.test('Command loader script exists', () => {
      const loaderPath = path.join(this.baseDir, 'scripts', 'gsd-command-loader.js');
      return fs.existsSync(loaderPath);
    });

    // Test 7: CLI tool works
    this.test('CLI tool exists', () => {
      const cliPath = path.join(this.baseDir, 'scripts', 'gsd-cli.js');
      return fs.existsSync(cliPath);
    });

    // Test 8: Old .md files are disabled
    this.test('Old .md files are properly disabled', () => {
      const workflowsDir = path.join(this.baseDir, '.clinerules', 'workflows');
      if (!fs.existsSync(workflowsDir)) {
        return true; // Directory removed, that's okay
      }
      
      const files = fs.readdirSync(workflowsDir);
      const mdFiles = files.filter(f => f.endsWith('.md') && !f.endsWith('.md.disabled'));
      
      if (mdFiles.length > 0) {
        return { passed: false, error: `${mdFiles.length} active .md files found (should be .md.disabled)` };
      }
      
      const disabledFiles = files.filter(f => f.endsWith('.md.disabled'));
      if (disabledFiles.length === 0) {
        return { passed: false, error: 'No disabled .md files found' };
      }
      
      return true;
    });

    console.log('\n' + '='.repeat(50));
    console.log('📊 Test Results:');
    console.log(`   Total tests: ${this.results.total}`);
    console.log(`   Passed: ${this.results.passed}`);
    console.log(`   Failed: ${this.results.failed}`);
    console.log(`   Success rate: ${((this.results.passed / this.results.total) * 100).toFixed(1)}%`);
    
    if (this.results.failed > 0) {
      console.log('\n❌ Failed tests:');
      this.results.errors.forEach((error, i) => {
        console.log(`   ${i + 1}. ${error}`);
      });
      console.log('\n❌ Migration test failed!');
      process.exit(1);
    } else {
      console.log('\n✅ Migration test passed! All 16 commands successfully migrated to .cline format.');
      console.log('\nNext steps:');
      console.log('  1. Use the GSD CLI: node scripts/gsd-cli.js list');
      console.log('  2. Validate commands: node scripts/gsd-command-loader.js validate');
      console.log('  3. Test a command: node scripts/gsd-command-loader.js execute gsd-plan-phase');
      console.log('  4. Generate docs: node scripts/gsd-cli.js docs --format markdown');
      process.exit(0);
    }
  }
}

// Run if called directly
if (require.main === module) {
  const test = new ClineMigrationTest();
  test.run();
}

module.exports = ClineMigrationTest;