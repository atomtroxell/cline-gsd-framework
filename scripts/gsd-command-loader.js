#!/usr/bin/env node

/**
 * GSD Command Loader
 * 
 * Loads .cline command files from .clinerules/gsd-commands/
 * and provides execution context for GSD workflows.
 */

const fs = require('fs');
const path = require('path');

class GSDCommandLoader {
  constructor() {
    this.commandsDir = path.join(__dirname, '..', '.clinerules', 'gsd-commands');
    this.commands = new Map();
    this.loadCommands();
  }

  loadCommands() {
    console.log(`📂 Loading GSD commands from: ${this.commandsDir}`);
    
    if (!fs.existsSync(this.commandsDir)) {
      console.error(`❌ Commands directory not found: ${this.commandsDir}`);
      console.log(`   Creating directory...`);
      fs.mkdirSync(this.commandsDir, { recursive: true });
      return;
    }

    const files = fs.readdirSync(this.commandsDir);
    let loadedCount = 0;
    
    files.forEach(file => {
      if (file.endsWith('.cline')) {
        try {
          const command = this.loadCommandFile(file);
          if (command) {
            this.commands.set(command.name, command);
            loadedCount++;
            console.log(`  ✅ /${command.name} - ${command.description}`);
          }
        } catch (error) {
          console.error(`  ❌ Failed to load ${file}: ${error.message}`);
        }
      }
    });

    console.log(`✅ Loaded ${loadedCount} GSD command(s)`);
  }

  loadCommandFile(filename) {
    const filepath = path.join(this.commandsDir, filename);
    
    // Clear require cache to allow hot reloading
    delete require.cache[require.resolve(filepath)];
    
    const commandModule = require(filepath);
    
    // Validate command structure
    if (!commandModule.name || typeof commandModule.name !== 'string') {
      throw new Error(`Command missing 'name' property in ${filename}`);
    }
    
    if (!commandModule.description || typeof commandModule.description !== 'string') {
      throw new Error(`Command missing 'description' property in ${filename}`);
    }
    
    if (!commandModule.execute || typeof commandModule.execute !== 'function') {
      throw new Error(`Command missing 'execute' function in ${filename}`);
    }
    
    return {
      name: commandModule.name,
      description: commandModule.description,
      category: commandModule.category || 'other',
      aliases: commandModule.aliases || [],
      tags: commandModule.tags || [],
      version: commandModule.version || '1.0.0',
      execute: commandModule.execute,
      file: filename
    };
  }

  getCommand(commandName) {
    // Try exact match first
    if (this.commands.has(commandName)) {
      return this.commands.get(commandName);
    }
    
    // Try aliases
    for (const [name, command] of this.commands.entries()) {
      if (command.aliases.includes(commandName)) {
        return command;
      }
    }
    
    return null;
  }

  listCommands(options = {}) {
    let commands = Array.from(this.commands.values());
    
    // Filter by category
    if (options.category) {
      commands = commands.filter(cmd => cmd.category === options.category);
    }
    
    // Filter by search term
    if (options.search) {
      const searchLower = options.search.toLowerCase();
      commands = commands.filter(cmd => 
        cmd.name.toLowerCase().includes(searchLower) ||
        cmd.description.toLowerCase().includes(searchLower) ||
        cmd.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    // Sort by category, then name
    commands.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.name.localeCompare(b.name);
    });
    
    return commands;
  }

  async executeCommand(commandName, context = {}, tools = null) {
    const command = this.getCommand(commandName);
    
    if (!command) {
      throw new Error(`Command not found: ${commandName}`);
    }
    
    console.log(`🚀 Executing: /${command.name}`);
    console.log(`   ${command.description}`);
    
    try {
      const result = await command.execute(context, tools);
      console.log(`✅ Command completed: /${command.name}`);
      return result;
    } catch (error) {
      console.error(`❌ Command failed: /${command.name}`);
      console.error(`   Error: ${error.message}`);
      throw error;
    }
  }

  validateAllCommands() {
    console.log('🔍 Validating all GSD commands');
    console.log('='.repeat(40));
    
    const errors = [];
    const warnings = [];
    
    this.commands.forEach((command, name) => {
      // Check required properties
      if (!command.name) errors.push(`Command missing name: ${command.file}`);
      if (!command.description) warnings.push(`Command missing description: /${name}`);
      if (!command.execute) errors.push(`Command missing execute function: /${name}`);
      
      // Check file exists
      const filePath = path.join(this.commandsDir, command.file);
      if (!fs.existsSync(filePath)) {
        errors.push(`Command file not found: ${command.file} (referenced by /${name})`);
      }
    });
    
    // Output results
    if (errors.length === 0 && warnings.length === 0) {
      console.log('✅ All commands are valid!');
      console.log(`   ${this.commands.size} command(s) validated`);
    } else {
      if (warnings.length > 0) {
        console.log('\n⚠️  Warnings:');
        warnings.forEach(warning => console.log(`   • ${warning}`));
      }
      
      if (errors.length > 0) {
        console.log('\n❌ Errors:');
        errors.forEach(error => console.log(`   • ${error}`));
        console.log('\n❌ Command validation failed!');
        return false;
      } else {
        console.log('\n✅ Command validation passed with warnings');
      }
    }
    
    return errors.length === 0;
  }

  generateManifest() {
    const commands = Array.from(this.commands.values()).map(cmd => ({
      name: cmd.name,
      description: cmd.description,
      category: cmd.category,
      file: cmd.file,
      tags: cmd.tags,
      aliases: cmd.aliases,
      version: cmd.version
    }));
    
    const manifest = {
      version: '2.0.0',
      generated: new Date().toISOString(),
      totalCommands: commands.length,
      commands: commands,
      categories: {
        'core-workflows': commands.filter(cmd => cmd.category === 'core-workflows').length,
        'kanban-integration': commands.filter(cmd => cmd.category === 'kanban-integration').length,
        'other': commands.filter(cmd => cmd.category === 'other').length
      }
    };
    
    return manifest;
  }
}

// Command-line interface
if (require.main === module) {
  const loader = new GSDCommandLoader();
  
  const args = process.argv.slice(2);
  const command = args[0];
  
  if (!command || command === 'help') {
    console.log('🚀 GSD Command Loader');
    console.log('=====================\n');
    console.log('Usage:');
    console.log('  node scripts/gsd-command-loader.js <command> [options]\n');
    console.log('Commands:');
    console.log('  list        List all loaded GSD commands');
    console.log('  validate    Validate all command files');
    console.log('  manifest    Generate manifest JSON');
    console.log('  help        Show this help message');
    console.log('\nExamples:');
    console.log('  node scripts/gsd-command-loader.js list');
    console.log('  node scripts/gsd-command-loader.js validate');
    console.log('  node scripts/gsd-command-loader.js manifest');
    process.exit(0);
  }
  
  switch (command) {
    case 'list':
      const commands = loader.listCommands();
      console.log(`📋 GSD Commands (${commands.length})`);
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
        console.log(`    File: ${cmd.file}`);
        if (cmd.aliases.length > 0) {
          console.log(`    Aliases: ${cmd.aliases.map(a => `/${a}`).join(', ')}`);
        }
        console.log();
      });
      break;
      
    case 'validate':
      const isValid = loader.validateAllCommands();
      process.exit(isValid ? 0 : 1);
      break;
      
    case 'manifest':
      const manifest = loader.generateManifest();
      console.log(JSON.stringify(manifest, null, 2));
      break;
      
    default:
      console.error(`❌ Unknown command: ${command}`);
      process.exit(1);
  }
}

module.exports = GSDCommandLoader;