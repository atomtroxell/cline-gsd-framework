#!/usr/bin/env node

/**
 * GSD CLI Tool - Dependency-free version
 * 
 * Command-line interface for managing GSD slash commands.
 * Provides typeahead suggestions, command discovery, and management.
 */

const fs = require('fs');
const path = require('path');

class GSDCLI {
  constructor() {
    this.manifestPath = path.join(__dirname, '..', '.clinerules', 'gsd-manifest.json');
    this.manifest = this.loadManifest();
  }

  loadManifest() {
    try {
      const data = fs.readFileSync(this.manifestPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`❌ Error loading manifest: ${error.message}`);
      console.error(`   Manifest path: ${this.manifestPath}`);
      process.exit(1);
    }
  }

  listCommands(options = {}) {
    const { category, search, plain } = options;
    let commands = this.manifest.commands;

    // Filter by category if specified
    if (category) {
      commands = commands.filter(cmd => cmd.category === category);
    }

    // Filter by search term if specified
    if (search) {
      const searchLower = search.toLowerCase();
      commands = commands.filter(cmd => 
        cmd.name.toLowerCase().includes(searchLower) ||
        cmd.description.toLowerCase().includes(searchLower) ||
        cmd.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Sort by category, then by name
    commands.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.name.localeCompare(b.name);
    });

    // Output based on format
    if (plain) {
      commands.forEach(cmd => {
        console.log(cmd.name);
      });
    } else {
      console.log(`📋 GSD Commands (${commands.length}/${this.manifest.totalCommands})`);
      console.log('========================================\n');

      let currentCategory = null;
      
      commands.forEach(cmd => {
        if (cmd.category !== currentCategory) {
          currentCategory = cmd.category;
          const categoryDisplay = currentCategory.replace('-', ' ').toUpperCase();
          console.log(`\n${categoryDisplay}`);
          console.log('-'.repeat(categoryDisplay.length));
        }

        console.log(`  /${cmd.name}`);
        console.log(`    ${cmd.description}`);
        
        if (cmd.aliases.length > 0) {
          const aliasList = cmd.aliases.map(a => `/${a}`).join(', ');
          console.log(`    Aliases: ${aliasList}`);
        }
        
        if (cmd.tags.length > 0) {
          console.log(`    Tags: ${cmd.tags.join(', ')}`);
        }
        
        console.log(`    File: ${cmd.file}`);
        console.log();
      });
    }

    return commands;
  }

  describeCommand(commandName) {
    const command = this.manifest.commands.find(
      cmd => cmd.name === commandName || cmd.aliases.includes(commandName)
    );

    if (!command) {
      console.error(`❌ Command not found: ${commandName}`);
      console.log('\nAvailable commands:');
      this.listCommands({ plain: true });
      process.exit(1);
    }

    console.log(`📖 Command: /${command.name}`);
    console.log('='.repeat(40));
    
    console.log(`\nDescription:`);
    console.log(`  ${command.description}`);
    
    console.log(`\nCategory:`);
    console.log(`  ${command.category}`);
    
    if (command.aliases.length > 0) {
      console.log(`\nAliases:`);
      command.aliases.forEach(alias => {
        console.log(`  /${alias}`);
      });
    }
    
    if (command.tags.length > 0) {
      console.log(`\nTags:`);
      console.log(`  ${command.tags.join(', ')}`);
    }
    
    console.log(`\nFile:`);
    console.log(`  ${command.file}`);
    
    // Try to read the command file for more details
    const commandPath = path.join(__dirname, '..', '.clinerules', 'gsd-commands', command.file);
    try {
      if (fs.existsSync(commandPath)) {
        const content = fs.readFileSync(commandPath, 'utf8');
        
        console.log(`\nCommand Structure:`);
        
        // Extract module.exports information
        const moduleExportMatch = content.match(/module\.exports\s*=\s*{([^}]+)}/s);
        if (moduleExportMatch) {
          const exportContent = moduleExportMatch[1];
          
          // Extract name
          const nameMatch = exportContent.match(/name:\s*["']([^"']+)["']/);
          if (nameMatch) {
            console.log(`  Name: ${nameMatch[1]}`);
          }
          
          // Extract description
          const descMatch = exportContent.match(/description:\s*["']([^"']+)["']/);
          if (descMatch) {
            console.log(`  Description: ${descMatch[1]}`);
          }
          
          // Extract category
          const catMatch = exportContent.match(/category:\s*["']([^"']+)["']/);
          if (catMatch) {
            console.log(`  Category: ${catMatch[1]}`);
          }
          
          // Extract tags
          const tagsMatch = exportContent.match(/tags:\s*\[([^\]]+)\]/);
          if (tagsMatch) {
            const tags = tagsMatch[1].split(',').map(tag => tag.trim().replace(/["']/g, ''));
            console.log(`  Tags: ${tags.join(', ')}`);
          }
          
          // Extract version
          const versionMatch = exportContent.match(/version:\s*["']([^"']+)["']/);
          if (versionMatch) {
            console.log(`  Version: ${versionMatch[1]}`);
          }
        }
        
        // Check for execute function
        if (content.includes('execute:')) {
          console.log(`\nExecute Function: Present`);
          const linesWithExecute = content.split('\n').filter(line => line.includes('execute:')).length;
          console.log(`  Lines with execute logic: ${linesWithExecute}`);
        }
      } else {
        console.log(`\n⚠️  Command file not found: ${command.file}`);
        console.log(`   Expected at: ${commandPath}`);
      }
    } catch (error) {
      console.log(`\n⚠️  Error reading command file: ${error.message}`);
    }

    console.log(`\nUsage Example:`);
    console.log(`  Type "/${command.name}" in Cline chat to execute this workflow`);
    
    return command;
  }

  searchCommands(searchTerm) {
    console.log(`🔍 Searching for: "${searchTerm}"`);
    console.log('='.repeat(40));
    
    const commands = this.listCommands({ 
      search: searchTerm,
      plain: false 
    });
    
    if (commands.length === 0) {
      console.log(`\nNo commands found matching "${searchTerm}"`);
    }
    
    return commands;
  }

  validateManifest() {
    console.log('🔍 Validating GSD Manifest');
    console.log('='.repeat(40));
    
    const errors = [];
    const warnings = [];
    
    // Check manifest structure
    if (!this.manifest.version) errors.push('Manifest missing version');
    if (!this.manifest.generated) warnings.push('Manifest missing generation timestamp');
    if (!this.manifest.commands || !Array.isArray(this.manifest.commands)) {
      errors.push('Manifest missing commands array');
    }
    
    // Check each command
    this.manifest.commands.forEach((cmd, index) => {
      if (!cmd.name) errors.push(`Command ${index} missing name`);
      if (!cmd.description) warnings.push(`Command "${cmd.name}" missing description`);
      if (!cmd.category) warnings.push(`Command "${cmd.name}" missing category`);
      if (!cmd.file) errors.push(`Command "${cmd.name}" missing file reference`);
      
      // Check if file exists
      const filePath = path.join(__dirname, '..', '.clinerules', 'gsd-commands', cmd.file);
      if (!fs.existsSync(filePath)) {
        errors.push(`Command "${cmd.name}" references missing file: ${cmd.file}`);
      }
    });
    
    // Output results
    if (errors.length === 0 && warnings.length === 0) {
      console.log('✅ Manifest is valid!');
      console.log(`   ${this.manifest.totalCommands} commands loaded`);
      console.log(`   Generated: ${this.manifest.generated}`);
    } else {
      if (warnings.length > 0) {
        console.log('\n⚠️  Warnings:');
        warnings.forEach(warning => console.log(`   • ${warning}`));
      }
      
      if (errors.length > 0) {
        console.log('\n❌ Errors:');
        errors.forEach(error => console.log(`   • ${error}`));
        console.log('\n❌ Manifest validation failed!');
        process.exit(1);
      } else {
        console.log('\n✅ Manifest validation passed with warnings');
      }
    }
    
    return { errors, warnings };
  }

  generateDocs(options = {}) {
    const { format = 'markdown', output } = options;
    
    console.log('📄 Generating GSD Command Documentation');
    console.log('='.repeat(40));
    
    if (format === 'markdown') {
      let docs = `# GSD Command Documentation\n\n`;
      docs += `Generated: ${new Date().toISOString()}\n`;
      docs += `Total Commands: ${this.manifest.totalCommands}\n\n`;
      
      // Group by category
      const byCategory = {};
      this.manifest.commands.forEach(cmd => {
        if (!byCategory[cmd.category]) {
          byCategory[cmd.category] = [];
        }
        byCategory[cmd.category].push(cmd);
      });
      
      for (const [category, commands] of Object.entries(byCategory)) {
        const categoryName = category.replace('-', ' ').toUpperCase();
        docs += `## ${categoryName}\n\n`;
        
        commands.forEach(cmd => {
          docs += `### /${cmd.name}\n\n`;
          docs += `**Description:** ${cmd.description}\n\n`;
          docs += `**Category:** ${category}\n`;
          docs += `**File:** ${cmd.file}\n`;
          
          if (cmd.aliases.length > 0) {
            docs += `**Aliases:** ${cmd.aliases.map(a => `/${a}`).join(', ')}\n`;
          }
          
          if (cmd.tags.length > 0) {
            docs += `**Tags:** ${cmd.tags.join(', ')}\n`;
          }
          
          docs += `\n---\n\n`;
        });
      }
      
      if (output) {
        fs.writeFileSync(output, docs);
        console.log(`✅ Documentation written to: ${output}`);
      } else {
        console.log(docs);
      }
    } else {
      console.error(`❌ Unsupported format: ${format}`);
      console.log('Supported formats: markdown');
      process.exit(1);
    }
  }

  showCategories() {
    console.log('📊 GSD Command Categories');
    console.log('='.repeat(40));
    
    Object.entries(this.manifest.categories).forEach(([category, count]) => {
      const categoryName = category.replace('-', ' ').toUpperCase();
      console.log(`${categoryName}: ${count} commands`);
    });
    
    console.log(`\nTotal: ${this.manifest.totalCommands} commands`);
  }

  showStats() {
    console.log('📊 GSD Command Statistics');
    console.log('='.repeat(40));
    
    console.log(`\nTotal Commands: ${this.manifest.totalCommands}`);
    console.log(`Generated: ${this.manifest.generated}`);
    
    console.log('\nBy Category:');
    Object.entries(this.manifest.categories).forEach(([category, count]) => {
      const percentage = ((count / this.manifest.totalCommands) * 100).toFixed(1);
      const categoryName = category.replace('-', ' ').toUpperCase();
      console.log(`  ${categoryName}: ${count} (${percentage}%)`);
    });
    
    // Count tags
    const tagCounts = {};
    this.manifest.commands.forEach(cmd => {
      cmd.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
    
    if (Object.keys(tagCounts).length > 0) {
      console.log('\nMost Common Tags:');
      Object.entries(tagCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .forEach(([tag, count]) => {
          const percentage = ((count / this.manifest.totalCommands) * 100).toFixed(1);
          console.log(`  ${tag}: ${count} commands (${percentage}%)`);
        });
    }
    
    console.log('\nCommands with Aliases:');
    const commandsWithAliases = this.manifest.commands.filter(cmd => cmd.aliases.length > 0);
    console.log(`  ${commandsWithAliases.length} commands have aliases`);
    
    if (commandsWithAliases.length > 0) {
      commandsWithAliases.forEach(cmd => {
        console.log(`    /${cmd.name} → ${cmd.aliases.map(a => `/${a}`).join(', ')}`);
      });
    }
  }

  showHelp() {
    console.log('🚀 GSD CLI Tool - Dependency-free version');
    console.log('=========================================');
    console.log('\nUsage:');
    console.log('  node scripts/gsd-cli.js <command> [options]');
    console.log('\nCommands:');
    console.log('  list [options]           List all available GSD slash commands');
    console.log('  describe <command>       Show detailed information about a specific command');
    console.log('  search <term>            Search for commands by name, description, or tags');
    console.log('  validate                 Validate the GSD manifest and command files');
    console.log('  docs [options]           Generate command documentation');
    console.log('  categories               List all command categories with counts');
    console.log('  stats                    Show statistics about GSD commands');
    console.log('  help                     Show this help message');
    console.log('\nOptions for list command:');
    console.log('  --category <category>    Filter by category (core-workflows, kanban-integration, other)');
    console.log('  --search <term>          Search for commands by name, description, or tags');
    console.log('  --plain                  Output plain list for scripting');
    console.log('\nOptions for docs command:');
    console.log('  --format <format>        Output format (markdown) [default: markdown]');
    console.log('  --output <file>          Output file (default: stdout)');
    console.log('\nExamples:');
    console.log('  node scripts/gsd-cli.js list');
    console.log('  node scripts/gsd-cli.js describe gsd-new-project');
    console.log('  node scripts/gsd-cli.js search kanban');
    console.log('  node scripts/gsd-cli.js list --category core-workflows --plain');
    console.log('  node scripts/gsd-cli.js validate');
    console.log('\nTypeahead Integration:');
    console.log('  Use the plain output for shell completion scripts:');
    console.log('    node scripts/gsd-cli.js list --plain');
  }
}

// Simple argument parser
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

// Main execution
function main() {
  const args = parseArgs();
  const cli = new GSDCLI();
  
  if (!args.command || args.command === 'help') {
    cli.showHelp();
    return;
  }
  
  switch (args.command) {
    case 'list':
      cli.listCommands({
        category: args.options.category,
        search: args.options.search,
        plain: args.options.plain
      });
      break;
      
    case 'describe':
      if (args.positional.length === 0) {
        console.error('❌ Error: describe command requires a command name');
        console.log('Usage: node scripts/gsd-cli.js describe <command>');
        process.exit(1);
      }
      cli.describeCommand(args.positional[0]);
      break;
      
    case 'search':
      if (args.positional.length === 0) {
        console.error('❌ Error: search command requires a search term');
        console.log('Usage: node scripts/gsd-cli.js search <term>');
        process.exit(1);
      }
      cli.searchCommands(args.positional[0]);
      break;
      
    case 'validate':
      cli.validateManifest();
      break;
      
    case 'docs':
      cli.generateDocs({
        format: args.options.format,
        output: args.options.output
      });
      break;
      
    case 'categories':
      cli.showCategories();
      break;
      
    case 'stats':
      cli.showStats();
      break;
      
    default:
      console.error(`❌ Unknown command: ${args.command}`);
      cli.showHelp();
      process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = GSDCLI;