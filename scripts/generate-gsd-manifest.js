#!/usr/bin/env node

/**
 * GSD Command Manifest Generator
 * 
 * Scans .clinerules/gsd-commands/ directory for GSD .cline command files
 * and generates a JSON manifest for typeahead/CLI integration.
 */

const fs = require('fs');
const path = require('path');

class GSDManifestGenerator {
  constructor() {
    this.commandsDir = path.join(__dirname, '..', '.clinerules', 'gsd-commands');
    this.outputFile = path.join(__dirname, '..', '.clinerules', 'gsd-manifest.json');
    this.commands = [];
  }

  scanCommands() {
    console.log(`📂 Scanning .cline commands directory: ${this.commandsDir}`);
    
    if (!fs.existsSync(this.commandsDir)) {
      console.error(`❌ Commands directory not found: ${this.commandsDir}`);
      process.exit(1);
    }

    const files = fs.readdirSync(this.commandsDir);
    
    files.forEach(file => {
      if (file.endsWith('.cline') && !file.endsWith('.cline.backup')) {
        this.processCommandFile(file);
      }
    });

    console.log(`✅ Found ${this.commands.length} GSD commands`);
  }

  processCommandFile(filename) {
    const filepath = path.join(this.commandsDir, filename);
    let content;
    
    try {
      content = fs.readFileSync(filepath, 'utf8');
    } catch (error) {
      console.error(`❌ Error reading command file ${filename}: ${error.message}`);
      return;
    }

    // Extract command information using regex patterns
    let commandName = '';
    let description = 'No description';
    let category = 'other';
    let tags = [];
    let aliases = [];
    let version = '1.0.0';

    // Extract name
    const nameMatch = content.match(/name:\s*["']([^"']+)["']/);
    if (nameMatch) {
      commandName = nameMatch[1];
    } else {
      // Fallback: use filename without extension
      commandName = filename.replace('.cline', '');
    }

    // Extract description
    const descMatch = content.match(/description:\s*["']([^"']+)["']/);
    if (descMatch) {
      description = descMatch[1];
    }

    // Extract category
    const catMatch = content.match(/category:\s*["']([^"']+)["']/);
    if (catMatch) {
      category = catMatch[1];
    } else {
      // Determine category based on filename patterns
      if (commandName.includes('kanban')) {
        category = 'kanban-integration';
      } else if (commandName.startsWith('gsd-')) {
        category = 'core-workflows';
      }
    }

    // Extract tags
    const tagsMatch = content.match(/tags:\s*\[([^\]]+)\]/);
    if (tagsMatch) {
      const tagsContent = tagsMatch[1];
      tags = tagsContent.split(',').map(tag => tag.trim().replace(/["']/g, '')).filter(tag => tag);
    }

    // Extract version
    const versionMatch = content.match(/version:\s*["']([^"']+)["']/);
    if (versionMatch) {
      version = versionMatch[1];
    }

    // Extract aliases (if present)
    const aliasesMatch = content.match(/aliases:\s*\[([^\]]+)\]/);
    if (aliasesMatch) {
      const aliasesContent = aliasesMatch[1];
      aliases = aliasesContent.split(',').map(alias => alias.trim().replace(/["']/g, '')).filter(alias => alias);
    } else {
      // Add common aliases based on command name
      if (commandName === 'gsd-new-project') {
        aliases.push('gsd-init', 'new-project');
      }
      if (commandName === 'gsd-kanban-new-project') {
        aliases.push('kanban-init', 'gsd-kanban-init');
      }
    }

    // Check if executable flag exists
    const executableMatch = content.match(/executable:\s*(true|false)/);
    const executable = executableMatch ? executableMatch[1] === 'true' : true;

    // Create command object
    const command = {
      name: commandName,
      description: description,
      category: category,
      file: filename,
      tags: [...new Set(tags)], // Remove duplicates
      aliases: aliases,
      version: version,
      executable: executable
    };

    this.commands.push(command);
    console.log(`  • /${commandName} - ${description} (${category})`);
  }

  generateManifest() {
    const manifest = {
      version: '2.1.0',
      generated: new Date().toISOString(),
      totalCommands: this.commands.length,
      commands: this.commands,
      categories: {
        'core-workflows': this.commands.filter(cmd => cmd.category === 'core-workflows').length,
        'kanban-integration': this.commands.filter(cmd => cmd.category === 'kanban-integration').length,
        'other': this.commands.filter(cmd => cmd.category === 'other').length
      },
      format: 'cline',
      cliIntegration: true,
      nativeClineSupport: true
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
        summary += `**Version:** ${cmd.version || '1.0.0'}\n`;
        summary += `**Executable:** ${cmd.executable !== false ? '✅ Yes' : '❌ No'}\n`;
        summary += `\n`;
      });
    }

    fs.writeFileSync(summaryFile, summary);
    console.log(`📄 Summary generated: ${summaryFile}`);
  }

  run() {
    console.log('🚀 GSD Command Manifest Generator');
    console.log('=================================\n');
    
    this.scanCommands();
    console.log();
    this.generateManifest();
    
    console.log('\n✅ Manifest generation complete!');
    console.log('\nUsage:');
    console.log('  node scripts/generate-gsd-manifest.js');
    console.log('  npm run generate-manifest');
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