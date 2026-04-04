#!/usr/bin/env node

/**
 * Convert .md workflow files to .cline command files
 */

const fs = require('fs');
const path = require('path');

class MDToClineConverter {
  constructor() {
    this.workflowsDir = path.join(__dirname, '..', '.clinerules', 'workflows');
    this.commandsDir = path.join(__dirname, '..', '.clinerules', 'gsd-commands');
    this.template = this.getCommandTemplate();
  }

  getCommandTemplate() {
    return `module.exports = {
  name: "{name}",
  description: "{description}",
  category: "{category}",
  tags: {tags},
  version: "1.0.0",
  
  execute: async (context, tools) => {
    const { read_file, write_to_file, replace_in_file, search_files, list_files, execute_command, ask_followup_question } = tools;
    
    console.log("🚀 {name} Workflow");
    console.log("===================");
    console.log("");
    console.log("**{description}**");
    console.log("");
    
    try {
      // Convert workflow logic here
      console.log("📋 This is a converted command from the original .md workflow");
      console.log("");
      
      // Read the original workflow content for reference
      const workflowContent = \`{original_content}\`;
      
      console.log("🔍 Original workflow had the following structure:");
      const lines = workflowContent.split('\\n').slice(0, 20);
      lines.forEach(line => {
        if (line.trim()) console.log(\`   • \${line.trim()}\`);
      });
      console.log("");
      
      console.log("📝 Interactive workflow execution would start here");
      console.log("   • Ask for required inputs");
      console.log("   • Execute workflow steps");
      console.log("   • Provide results");
      console.log("");
      
      // Ask for confirmation to proceed
      const proceed = await ask_followup_question({
        question: "This command has been converted from .md to .cline format. Proceed with execution?",
        options: ["✅ Yes, continue with default workflow", "❌ No, return to command selection"]
      });
      
      if (proceed.includes("✅ Yes")) {
        console.log("");
        console.log("🎯 Starting workflow execution...");
        console.log("");
        
        // TODO: Implement actual workflow logic based on original .md content
        console.log("Workflow execution would proceed here based on the original:");
        console.log("   {workflow_summary}");
        console.log("");
        
        return {
          success: true,
          message: "Command executed successfully (converted from .md format)",
          data: {
            originalFile: "{original_file}",
            convertedAt: new Date().toISOString(),
            workflowSteps: "To be implemented based on original workflow"
          }
        };
      } else {
        return {
          success: false,
          message: "Workflow execution cancelled",
          cancelled: true
        };
      }
      
    } catch (error) {
      console.error(\`❌ Command execution failed:\`);
      console.error(\`   Error: \${error.message}\`);
      console.error("");
      console.error("This is a converted command. Original workflow may need manual adaptation.");
      
      return {
        success: false,
        message: \`Command failed: \${error.message}\`,
        error: error,
        convertedCommand: true
      };
    }
  }
};`;
  }

  extractCommandInfo(content) {
    // Extract slash command
    const slashCommandMatch = content.match(/\*\*Custom slash command: `\/([^`]+)`\*\*/);
    if (!slashCommandMatch) {
      return null;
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
    if (content.includes('Kanban') || commandName.includes('kanban')) tags.push('kanban');
    if (content.includes('project') || commandName.includes('project')) tags.push('project');
    if (content.includes('phase')) tags.push('phase');
    if (content.includes('verify')) tags.push('verification');
    if (content.includes('ship') || content.includes('deploy')) tags.push('deployment');
    if (content.includes('inventory')) tags.push('inventory');
    if (content.includes('new')) tags.push('initialization');
    if (content.includes('execute')) tags.push('execution');

    // Extract workflow summary
    let workflowSummary = '';
    for (let i = 0; i < Math.min(lines.length, 10); i++) {
      if (lines[i].includes('###') || lines[i].includes('## ')) {
        workflowSummary += lines[i].trim() + '; ';
      }
    }

    return {
      name: commandName,
      description: description,
      category: category,
      tags: tags,
      content: content,
      summary: workflowSummary
    };
  }

  convertFile(filename) {
    const filepath = path.join(this.workflowsDir, filename);
    const content = fs.readFileSync(filepath, 'utf8');
    
    const commandInfo = this.extractCommandInfo(content);
    if (!commandInfo) {
      console.log(`  ⚠️  Not a GSD command file: ${filename}`);
      return null;
    }

    console.log(`  • Converting: ${filename} -> ${commandInfo.name}.cline`);

    // Create the .cline file content
    const clineContent = this.template
      .replace(/{name}/g, commandInfo.name)
      .replace(/{description}/g, commandInfo.description.replace(/"/g, '\\"'))
      .replace(/{category}/g, commandInfo.category)
      .replace(/{tags}/g, JSON.stringify([...new Set(commandInfo.tags)]))
      .replace(/{original_content}/g, content.replace(/`/g, '\\`').replace(/\${/g, '\\${'))
      .replace(/{original_file}/g, filename)
      .replace(/{workflow_summary}/g, commandInfo.summary.substring(0, 200));

    const outputFile = path.join(this.commandsDir, `${commandInfo.name}.cline`);
    fs.writeFileSync(outputFile, clineContent);

    return {
      original: filename,
      converted: `${commandInfo.name}.cline`,
      command: commandInfo.name,
      category: commandInfo.category
    };
  }

  convertAll() {
    console.log('🚀 Converting .md workflow files to .cline command files');
    console.log('========================================================\n');
    
    if (!fs.existsSync(this.workflowsDir)) {
      console.error(`❌ Workflows directory not found: ${this.workflowsDir}`);
      process.exit(1);
    }

    if (!fs.existsSync(this.commandsDir)) {
      fs.mkdirSync(this.commandsDir, { recursive: true });
      console.log(`📁 Created commands directory: ${this.commandsDir}`);
    }

    const files = fs.readdirSync(this.workflowsDir);
    const results = {
      converted: [],
      skipped: [],
      errors: []
    };

    files.forEach(file => {
      if (file.endsWith('.md')) {
        try {
          const result = this.convertFile(file);
          if (result) {
            results.converted.push(result);
          } else {
            results.skipped.push(file);
          }
        } catch (error) {
          console.error(`  ❌ Error converting ${file}: ${error.message}`);
          results.errors.push({ file, error: error.message });
        }
      }
    });

    console.log('\n📊 Conversion Summary:');
    console.log('='.repeat(40));
    console.log(`✅ Converted: ${results.converted.length} files`);
    console.log(`⚠️  Skipped: ${results.skipped.length} files`);
    console.log(`❌ Errors: ${results.errors.length} files`);
    
    if (results.converted.length > 0) {
      console.log('\n📋 Converted Commands:');
      console.log('-'.repeat(40));
      
      const byCategory = {};
      results.converted.forEach(result => {
        if (!byCategory[result.category]) {
          byCategory[result.category] = [];
        }
        byCategory[result.category].push(result);
      });

      for (const [category, commands] of Object.entries(byCategory)) {
        const categoryName = category.replace('-', ' ').toUpperCase();
        console.log(`\n${categoryName}:`);
        commands.forEach(cmd => {
          console.log(`  • /${cmd.command} (from ${cmd.original})`);
        });
      }
    }

    // Generate updated manifest
    this.generateManifest(results.converted);

    return results;
  }

  generateManifest(convertedCommands) {
    const manifest = {
      version: '2.0.0',
      generated: new Date().toISOString(),
      totalCommands: convertedCommands.length,
      commands: convertedCommands.map(cmd => ({
        name: cmd.command,
        description: `Converted from ${cmd.original}`,
        category: cmd.category,
        file: `${cmd.command}.cline`,
        tags: [],
        aliases: []
      })),
      categories: {
        'core-workflows': convertedCommands.filter(cmd => cmd.category === 'core-workflows').length,
        'kanban-integration': convertedCommands.filter(cmd => cmd.category === 'kanban-integration').length,
        'other': convertedCommands.filter(cmd => cmd.category === 'other').length
      }
    };

    const manifestFile = path.join(__dirname, '..', '.clinerules', 'gsd-manifest-v2.json');
    fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));
    console.log(`\n📄 Generated manifest: ${manifestFile}`);
  }

  run() {
    console.log('Converting .md workflows to .cline commands...\n');
    console.log(`Source: ${this.workflowsDir}`);
    console.log(`Destination: ${this.commandsDir}\n`);
    
    const results = this.convertAll();
    
    console.log('\n🎯 Next Steps:');
    console.log('='.repeat(40));
    console.log('1. Review converted .cline files in .clinerules/gsd-commands/');
    console.log('2. Test commands with: node scripts/gsd-command-loader.js list');
    console.log('3. Implement actual workflow logic in each .cline file');
    console.log('4. Update the gsd-plan-phase.cline with actual implementation as example');
    console.log('5. Run validation: node scripts/gsd-command-loader.js validate');
    
    return results;
  }
}

// Run if called directly
if (require.main === module) {
  const converter = new MDToClineConverter();
  converter.run();
}

module.exports = MDToClineConverter;