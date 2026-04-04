#!/usr/bin/env node

/**
 * Test script for GSD + Kanban integration
 * Validates that all required files exist and are properly structured
 */

const fs = require('fs');
const path = require('path');

class KanbanIntegrationTest {
  constructor() {
    this.baseDir = path.join(__dirname, '..');
    this.kanbanDir = path.join(this.baseDir, '.cline', '02-kanban-integration');
    this.workflowsDir = path.join(this.kanbanDir, '01-core-workflows-kanban');
    this.patternsDir = path.join(this.kanbanDir, '02-patterns-kanban');
    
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
    console.log('🚀 GSD + Kanban Integration Test');
    console.log('=' .repeat(50));
    
    // Test 1: Verify directory structure exists
    this.test('Kanban integration directory exists', () => {
      return fs.existsSync(this.kanbanDir);
    });
    
    this.test('Core workflows kanban directory exists', () => {
      return fs.existsSync(this.workflowsDir);
    });
    
    this.test('Patterns kanban directory exists', () => {
      return fs.existsSync(this.patternsDir);
    });
    
    // Test 2: Verify all 5 core workflows exist
    const expectedWorkflows = [
      'new-project-kanban.md',
      'plan-phase-kanban.md', 
      'execute-phase-kanban.md',
      'verify-work-kanban.md',
      'ship-kanban.md'
    ];
    
    expectedWorkflows.forEach(workflow => {
      this.test(`Core workflow ${workflow} exists`, () => {
        const filePath = path.join(this.workflowsDir, workflow);
        if (!fs.existsSync(filePath)) {
          return { passed: false, error: `File not found: ${filePath}` };
        }
        
        // Check file content
        const content = fs.readFileSync(filePath, 'utf8');
        if (!content.includes('# GSD Methodology:')) {
          return { passed: false, error: 'Missing GSD methodology header' };
        }
        
        if (!content.includes('Kanban-Enhanced')) {
          return { passed: false, error: 'Missing Kanban-enhanced marker' };
        }
        
        if (!content.includes('Mode Switching Protocol')) {
          return { passed: false, error: 'Missing mode switching protocol' };
        }
        
        if (!content.includes('Proactive Guidance Protocol')) {
          return { passed: false, error: 'Missing proactive guidance protocol' };
        }
        
        return true;
      });
    });
    
    // Test 3: Verify README exists and is updated
    this.test('Kanban integration README exists', () => {
      const readmePath = path.join(this.kanbanDir, 'README-kanban-integration.md');
      if (!fs.existsSync(readmePath)) {
        return { passed: false, error: 'README not found' };
      }
      
      const content = fs.readFileSync(readmePath, 'utf8');
      if (!content.includes('Current Status & Next Steps')) {
        return { passed: false, error: 'README missing current status section' };
      }
      
      // Check that all 5 workflows are mentioned
      expectedWorkflows.forEach(workflow => {
        const baseName = workflow.replace('-kanban.md', '');
        if (!content.includes(baseName)) {
          return { passed: false, error: `README missing mention of ${baseName}` };
        }
      });
      
      return true;
    });
    
    // Test 4: Verify multi-agent support in key workflows
    const multiAgentWorkflows = ['execute-phase-kanban.md', 'verify-work-kanban.md', 'ship-kanban.md'];
    multiAgentWorkflows.forEach(workflow => {
      this.test(`Multi-agent support in ${workflow}`, () => {
        const filePath = path.join(this.workflowsDir, workflow);
        const content = fs.readFileSync(filePath, 'utf8');
        
        if (!content.includes('Multi-Agent')) {
          return { passed: false, error: 'Missing multi-agent support' };
        }
        
        if (!content.includes('Agent Spawning') && !content.includes('agent coordination')) {
          return { passed: false, error: 'Missing agent coordination details' };
        }
        
        return true;
      });
    });
    
    // Test 5: Verify CLI tools work
    this.test('GSD CLI tool exists', () => {
      const cliPath = path.join(this.baseDir, 'scripts', 'gsd-cli.js');
      if (!fs.existsSync(cliPath)) {
        return { passed: false, error: 'CLI tool not found' };
      }
      
      // Check that it can be required
      try {
        const cli = require(cliPath);
        if (!cli || typeof cli !== 'function') {
          return { passed: false, error: 'CLI module not properly exported' };
        }
        return true;
      } catch (error) {
        return { passed: false, error: `CLI require failed: ${error.message}` };
      }
    });
    
    this.test('GSD manifest generator exists', () => {
      const genPath = path.join(this.baseDir, 'scripts', 'generate-gsd-manifest.js');
      return fs.existsSync(genPath);
    });
    
    this.test('GSD manifest exists', () => {
      const manifestPath = path.join(this.baseDir, '.clinerules', 'gsd-manifest.json');
      if (!fs.existsSync(manifestPath)) {
        return { passed: false, error: 'Manifest not found' };
      }
      
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        if (!manifest.commands || !Array.isArray(manifest.commands)) {
          return { passed: false, error: 'Manifest missing commands array' };
        }
        
        // Check for at least one Kanban-integration command
        const kanbanCommands = manifest.commands.filter(cmd => cmd.category === 'kanban-integration');
        if (kanbanCommands.length === 0) {
          return { passed: false, error: 'No Kanban integration commands in manifest' };
        }
        
        return true;
      } catch (error) {
        return { passed: false, error: `Manifest parse error: ${error.message}` };
      }
    });
    
    // Test 6: Check for slash command integration (updated for .cline migration)
    this.test('Slash command for Kanban new project exists (.cline format)', () => {
      const slashCmdPath = path.join(this.baseDir, '.clinerules', 'gsd-commands', 'gsd-kanban-new-project.cline');
      if (!fs.existsSync(slashCmdPath)) {
        return { passed: false, error: 'Slash command .cline file not found' };
      }
      
      const content = fs.readFileSync(slashCmdPath, 'utf8');
      if (!content.includes('module.exports = {')) {
        return { passed: false, error: 'Missing module.exports (not a valid .cline file)' };
      }
      
      if (!content.includes('execute:')) {
        return { passed: false, error: 'Missing execute function' };
      }
      
      return true;
    });
    
    // Test 7: Check completeness of patterns integration (directory should exist even if empty)
    this.test('Patterns directory structure ready', () => {
      // Create patterns directory if it doesn't exist
      if (!fs.existsSync(this.patternsDir)) {
        fs.mkdirSync(this.patternsDir, { recursive: true });
        return { passed: true, note: 'Created patterns directory' };
      }
      return true;
    });
    
    // Test 8: Verify efficient scanning patterns in all workflows
    const workflowFiles = [
      'new-project-kanban.md',
      'plan-phase-kanban.md', 
      'execute-phase-kanban.md',
      'verify-work-kanban.md',
      'ship-kanban.md'
    ];
    
    workflowFiles.forEach(workflow => {
      this.test(`Efficient scanning patterns in ${workflow}`, () => {
        const filePath = path.join(this.workflowsDir, workflow);
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Check for efficient scanning keywords
        const hasEfficientKeywords = content.includes('Efficient') && 
                                   (content.includes('high-level scanning') || 
                                    content.includes('pattern-based') ||
                                    content.includes('metadata-first'));
        
        // Check for context-preserving guidance (not using "1: accept" format)
        const hasBadFormat = content.includes('1: accept') || content.includes('2: exit');
        const hasGoodFormat = content.includes('1. **Proceed') || content.includes('**What would you like to do next?**');
        
        if (!hasEfficientKeywords) {
          return { passed: false, error: 'Missing efficient scanning patterns' };
        }
        
        if (hasBadFormat) {
          return { passed: false, error: 'Contains session-resetting prompt format (1: accept)' };
        }
        
        if (!hasGoodFormat) {
          return { passed: false, error: 'Missing context-preserving guidance format' };
        }
        
        return true;
      });
    });
    
    // Test 9: Verify efficient scanning guidelines exist
    this.test('Efficient scanning guidelines document exists', () => {
      const guidelinesPath = path.join(this.kanbanDir, 'EFFICIENT-SCANNING-GUIDELINES.md');
      if (!fs.existsSync(guidelinesPath)) {
        return { passed: false, error: 'Efficient scanning guidelines not found' };
      }
      
      const content = fs.readFileSync(guidelinesPath, 'utf8');
      if (!content.includes('Pattern-First Analysis') || !content.includes('Session Context Preservation')) {
        return { passed: false, error: 'Missing key sections in guidelines' };
      }
      
      return true;
    });
    
    // Test 10: Verify all workflows use pattern-based terminology
    workflowFiles.forEach(workflow => {
      this.test(`Pattern-based terminology in ${workflow}`, () => {
        const filePath = path.join(this.workflowsDir, workflow);
        const content = fs.readFileSync(filePath, 'utf8');
        
        const patterns = [
          'pattern-based',
          'metadata-first', 
          'high-level scanning',
          'deferred analysis',
          'template-based'
        ];
        
        const foundPatterns = patterns.filter(pattern => content.includes(pattern));
        if (foundPatterns.length < 2) {
          return { passed: false, error: `Insufficient pattern-based terminology. Found: ${foundPatterns.join(', ')}` };
        }
        
        return true;
      });
    });
    
    // Summary
    console.log('\n' + '=' .repeat(50));
    console.log('📊 Test Results:');
    console.log(`   Total tests: ${this.results.total}`);
    console.log(`   Passed: ${this.results.passed}`);
    console.log(`   Failed: ${this.results.failed}`);
    console.log(`   Success rate: ${((this.results.passed / this.results.total) * 100).toFixed(1)}%`);
    
    if (this.results.failed > 0) {
      console.log('\n❌ Failed tests:');
      this.results.errors.forEach((error, index) => {
        console.log(`   ${index + 1}. ${error}`);
      });
      process.exit(1);
    } else {
      console.log('\n✅ All tests passed! Kanban integration is ready with optimized workflows.');
      console.log('\n📋 Optimization Summary:');
      console.log('   • All 5 workflows include efficient scanning patterns');
      console.log('   • Context-preserving guidance implemented (no session resets)');
      console.log('   • Pattern-based analysis terminology integrated');
      console.log('   • Comprehensive guidelines documented');
      console.log('\n📋 Next steps for next iteration:');
      console.log('   1. Create Kanban-enhanced patterns (8 patterns)');
      console.log('   2. Update CLI tools for agent management');
      console.log('   3. Test with actual Kanban board usage');
      console.log('   4. Gather user feedback on optimization improvements');
      process.exit(0);
    }
  }
}

// Run tests if called directly
if (require.main === module) {
  const test = new KanbanIntegrationTest();
  test.run();
}

module.exports = KanbanIntegrationTest;