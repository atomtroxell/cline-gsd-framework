#!/usr/bin/env node

/**
 * GSD Command Manifest Generator
 * 
 * Scans .clinerules/workflows/ directory for GSD slash commands
 * and generates a JSON manifest for typeahead/CLI integration.
 */

const fs = require('fs');
const path = require('path');

class GSDManifestGenerator {
  constructor() {
    this.workflowsDir = path.join(__dirname, '..', '.clinerules', 'workflows');
    this.outputFile = path.join(__dirname, '..', '.clinerules', 'gsd-manifest.json');
    this.commands = [];
  }

  scanWorkflows() {
    console.log(`📂 Scanning workflows directory: ${this.workflowsDir}`);
    
    if (!fs.existsSync(this.workflowsDir)) {
      console.error(`❌ Workflows directory not found: ${this.workflowsDir}`);
      process.exit(1);
    }

    const files = fs.readdirSync(this.workflowsDir);
    
    files.forEach(file => {
      if (file.endsWith('.md')) {
        this.processWorkflowFile(file);
      }
    });

    console.log(`✅ Found ${this.commands.length} GSD commands`);
  }

  processWorkflowFile(filename) {
    const filepath = path.join(this.workflowsDir, filename);
    const content = fs.readFileSync(filepath, 'utf8');
    
    // Extract slash command using regex
    const slashCommandMatch = content.match(/\*\*Custom slash command: `\/([^`]+)`\*\*/);
    if (!slashCommandMatch) {
      return; // Not a GSD slash command
    }

    const commandName = slashCommandMatch[1];
    
    // Extract description (first paragraph after ## Description)
    let description = 'No description';
    const lines = content.split('\n');
    let inDescription = false;
    
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim().startsWith('## Description')) {
        inDescription = true;
        continue;
      }
      
      if (inDescription && lines[i].trim() && !lines[i].trim().startsWith('#')) {
        description = lines[i].trim();
        break;
      }
      
      if (inDescription && lines[i].trim().startsWith('##')) {
        break;
      }
    }

    // Determine category based on filename patterns
    let category = 'other';
    if (commandName.includes('kanban')) {
      category = 'kanban-integration';
    } else if (commandName.startsWith('gsd-')) {
      category = 'core-workflows';
    }

    // Extract tags from content
    const tags = [];
    if (content.includes('Kanban')) tags.push('kanban');
    if (content.includes('project')) tags.push('project');
    if (content.includes('phase')) tags.push('phase');
    if (content.includes('verify')) tags.push('verification');
    if (content.includes('ship')) tags.push('deployment');

    // Create command object
    const command = {
      name: commandName,
      description: description,
      category: category,
      file: filename,
      tags: [...new Set(tags)], // Remove duplicates
      aliases: this.extractAliases(commandName)
    };

    this.commands.push(command);
    console.log(`  • /${commandName} - ${description} (${category})`);
  }

  extractAliases(commandName) {
    const aliases = [];
    
    // Add common aliases
    if (commandName === 'gsd-new-project') {
      aliases.push('gsd-init', 'new-project');
    }
    
    if (commandName === 'gsd-kanban-new-project') {
      aliases.push('kanban-init', 'gsd-kanban-init');
    }

    return aliases;
  }

  generateManifest() {
    const manifest = {
      version: '1.0.0',
      generated: new Date().toISOString(),
      totalCommands: this.commands.length,
      commands: this.commands,
      categories: {
        'core-workflows': this.commands.filter(cmd => cmd.category === 'core-workflows').length,
        'kanban-integration': this.commands.filter(cmd => cmd.category === 'kanban-integration').length,
        'other': this.commands.filter(cmd => cmd.category === 'other').length
      }
    };

    // Create output directory if it doesn't exist
    const outputDir = path.dirname(this.outputFile);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(this.outputFile, JSON.stringify(manifest, null, 2));
    console.log(`📄 Manifest generated: ${this.outputFile}`);
    
    // Also generate a summary file for easy reading
    this.generateSummary(manifest);
  }

  generateSummary(manifest) {
    const summaryFile = path.join(__dirname, '..', '.clinerules', 'gsd-commands-summary.md');
    
    let summary = `# GSD Command Summary\n\n`;
    summary += `Generated: ${manifest.generated}\n`;
    summary += `Total Commands: ${manifest.totalCommands}\n\n`;

    // Group by category
    const byCategory = {};
    manifest.commands.forEach(cmd => {
      if (!byCategory[cmd.category]) {
        byCategory[cmd.category] = [];
      }
      byCategory[cmd.category].push(cmd);
    });

    for (const [category, commands] of Object.entries(byCategory)) {
      summary += `## ${category.replace('-', ' ').toUpperCase()}\n\n`;
      
      commands.forEach(cmd => {
        summary += `### /${cmd.name}\n`;
        summary += `**Description:** ${cmd.description}\n`;
        summary += `**File:** ${cmd.file}\n`;
        if (cmd.tags.length > 0) {
          summary += `**Tags:** ${cmd.tags.join(', ')}\n`;
        }
        if (cmd.aliases.length > 0) {
          summary += `**Aliases:** ${cmd.aliases.map(a => `/${a}`).join(', ')}\n`;
        }
        summary += `\n`;
      });
    }

    fs.writeFileSync(summaryFile, summary);
    console.log(`📄 Summary generated: ${summaryFile}`);
  }

  run() {
    console.log('🚀 GSD Command Manifest Generator');
    console.log('=================================\n');
    
    this.scanWorkflows();
    console.log();
    this.generateManifest();
    
    console.log('\n✅ Manifest generation complete!');
    console.log('\nUsage:');
    console.log('  node scripts/generate-gsd-manifest.js');
    console.log('\nNext steps:');
    console.log('  1. Run this script regularly to keep manifest up to date');
    console.log('  2. Use manifest for CLI tools and typeahead integration');
    console.log('  3. Integrate with shell completion scripts');
  }
}

// Run if called directly
if (require.main === module) {
  const generator = new GSDManifestGenerator();
  generator.run();
}

module.exports = GSDManifestGenerator;