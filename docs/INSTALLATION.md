# Getting Started with the Cline GSD Framework

Hey there! So you want to get this GSD framework up and running? Cool - let me walk you through it. This isn't some corporate manual; it's just me explaining how to install and set up the framework so you can start getting shit done with Cline.

## What You'll Need First

Before we dive in, make sure you've got:
- [Cline](https://github.com/cline/cline) installed and working (obviously, right?)
- Basic know-how about Cline config files (you've probably messed with them already)
- A terminal/command line (you're a developer, I know you have this)

## Installation: Pick Your Poison

### Option 1: The Easy Way (Just Run the Script)

If you're like me and just want things to work, run this:

```bash
# Grab the framework
git clone https://github.com/atomtroxell/cline-gsd-framework.git
# or just download the ZIP if you're not into git

# Jump into the directory
cd cline-gsd-framework

# Run the magic script
./scripts/install.sh
```

That's it. The script does everything for you. If you're on Windows, there's a PowerShell version too.

### Option 2: The Manual Way (For Control Freaks)

If you want to see what's happening under the hood, do this:

**Step 1: Copy the GSD methodology files**
```bash
# On macOS/Linux
cp -r cline-gsd-framework/.cline/ ~/.cline/gsd-methodology/

# On Windows (PowerShell)
Copy-Item -Path "cline-gsd-framework\.cline\*" -Destination "$HOME\.cline\gsd-methodology\" -Recurse -Force
```

**Step 2: Copy the slash commands**
```bash
# On macOS/Linux  
cp -r cline-gsd-framework/.clinerules/workflows/ ~/.clinerules/workflows/

# On Windows (PowerShell)
Copy-Item -Path "cline-gsd-framework\.clinerules\workflows\*" -Destination "$HOME\.clinerules\workflows\" -Recurse -Force
```

## Making It Yours (Customization)

### Step 1: Create Your Personal Cline Agent

If you haven't already, you need a personal agent file. This is where you tell Cline how you like things done.

```bash
# Create or edit your agent file
nano ~/.cline/agents/my-agent.md  # or use whatever editor you prefer
```

Here's what mine looks like (yours will be different, obviously):

```markdown
# My Coding Style & Preferences

## How I Like My Code
- Language: TypeScript/JavaScript (because sanity)
- Framework: React/Next.js (it's what I know)
- Naming: camelCase for variables, PascalCase for components
- Indentation: 2 spaces (fight me, 4-space people)
- Quotes: Single quotes (double quotes are for heathens)

## How I Think About Problems
- Communication: Direct and to the point
- Problem-solving: Think first, code second
- Documentation: Comments only when it's actually complex
- Testing: Jest for unit tests, because why not

## My Workflow Preferences
- File organization: Group by feature, not by type
- State management: Context for simple stuff, Zustand when it gets real
- API calls: React Query makes life easier
```

### Step 2: Update the Slash Commands

The slash commands need to know about YOUR agent, not some example. For each file in `~/.clinerules/workflows/`:

1. Open it up
2. Change any author references to your name
3. Update the path to point to YOUR agent file

**Before:**
```markdown
**First, apply example global Cline agent preferences from `%USERPROFILE%\.cline\agents\example-agent.md`**
```

**After (much better):**
```markdown
**First, apply your global Cline agent preferences from `~/.cline/agents/my-agent.md`**
```

### Step 3: Optional Automation (Because Laziness is a Virtue)

If you've got a bunch of slash commands to update, make a script:

```bash
#!/bin/bash
# customize-slash-commands.sh

AGENT_NAME="my-agent"  # Change this to your actual agent name

# Update all the things
find ~/.clinerules/workflows -name "*.md" -type f -exec sed -i '' \
  -e "s/example-author/Your Name/g" \
  -e "s/cline-core-agent.md/${AGENT_NAME}.md/g" \
  -e "s|%USERPROFILE%\\.cline\\agents|~/.cline/agents|g" \
  {} \;

echo "All slash commands now customized for ${AGENT_NAME}"
```

## GSD Configuration Hierarchy (v0.0.1 Stuff)

Version 0.0.1 introduced this slick hierarchical config system. It automatically finds your Cline agent and applies it while keeping the core GSD methodology safe. Think of it like layers:

### The Layers (Most Specific → Most General)

1. **Project-Level Config** (Top Priority)
   - **Where**: `.gsd/config.json` in your project root
   - **What**: Project-specific tweaks to GSD workflows
   - **Example**: "For this React project, always include these extra steps"

2. **Your Personal Customizations**
   - **Where**: `~/.cline/gsd-customizations/` (in your home directory)
   - **What**: Your personal modifications to how GSD works
   - **Example**: "I always want code reviews and automated testing"

3. **Core GSD Methodology** (Can't Touch This)
   - **Where**: Inside the framework itself
   - **What**: The actual GSD workflows and patterns
   - **Protected**: Seriously, you can't modify or disable this
   - **Example**: The 5 core workflows, 8 essential patterns

4. **Your Cline Agent** (Auto-Detected)
   - **Where**: `~/.cline/agents/` (your personal agent file)
   - **What**: Your coding style and preferences
   - **Magic**: GSD automatically finds and uses this
   - **Example**: Your coding conventions, communication style

5. **System Defaults** (Fallback)
   - **Where**: Built into the framework
   - **What**: Basic functionality that always works
   - **Protected**: Core stuff that can't be broken

### Safety Features

We put in some guardrails so you don't accidentally break things:

- **Warnings**: "Hey, you're about to change something important"
- **Confirmations**: "Are you sure? Really sure?"
- **Blocked Operations**: Some things just can't be disabled (quality gates, core methodology)
- **Auto-Detection**: It finds your Cline agent automatically (no manual path setting needed)

### Setting Up Your Configs

**Create your customizations directory:**
```bash
mkdir -p ~/.cline/gsd-customizations
```

**Make a simple customizations file:**
```json
{
  "version": "1.0.0",
  "scope": "user",
  "customizations": {
    "defaults": {
      "language": "typescript",
      "framework": "react", 
      "testing": "jest"
    },
    "workflowAdjustments": {
      "alwaysInclude": ["code-review", "automated-testing"],
      "neverInclude": ["legacy-support"]
    }
  }
}
```

Save this as `~/.cline/gsd-customizations/config.json`.

**For project-specific stuff** (optional), create `.gsd/config.json` in your project:

```json
{
  "version": "1.0.0",
  "scope": "project",
  "configurations": {
    "workflows": {
      "new-project": {
        "additionalSteps": ["setup-ci-cd", "configure-monitoring"],
        "skipSteps": ["create-example-files"]
      }
    }
  }
}
```

### Tools to Help You Out

We've got scripts to make this easier:

```bash
# See how all your configs stack up
node scripts/validate-preferences.js hierarchy

# Load and merge everything for your current project
node scripts/load-preferences.js load

# Check if a config file is valid
node scripts/validate-preferences.js check .gsd/config.json project

# Look for conflicts between your configs
node scripts/validate-preferences.js conflicts user-customizations.json project-config.json
```

### Important Notes

- **Backward Compatibility**: Your existing `~/.cline/agents/my-agent.md` still works perfectly
- **Core Protection**: The actual GSD methodology can't be modified (that's intentional)
- **Migration**: If you're upgrading, the script sets up `~/.cline/gsd-customizations/` for you
- **Auto-Detection**: GSD automatically finds your Cline agent from `~/.cline/agents/`

## Making Sure It Works

After installing, check that everything's good:

**Look at what got installed:**
```bash
ls -la ~/.cline/gsd-methodology/
ls -la ~/.clinerules/workflows/
```

**Try a slash command in Cline:**
```
/gsd-new-project
```

You should see a prompt asking for project details. If it complains about missing agent files, double-check that your personal agent file exists where you said it would.

## When Things Go Wrong (Troubleshooting)

### "Agent file not found"
**Fix:** Make sure your agent file actually exists at the path you specified.

### Slash commands not showing up in Cline
**Fix:** 
1. Restart Cline (the classic "turn it off and on again")
2. Check the files are in `~/.clinerules/workflows/`
3. Look at file permissions (should be readable)

### "Methodology files not found"
**Fix:** Verify the GSD methodology got copied to `~/.cline/gsd-methodology/`

### Windows-specific Issues
On Windows, paths can be tricky. Use forward slashes or escaped backslashes:

```markdown
# This works on Windows
**First, apply your personal Cline agent from `C:\Users\YourName\.cline\agents\my-agent.md`**
```

## Extending the Framework

Want to add your own workflows? Go for it:

1. **Create new methodology files** in `~/.cline/gsd-methodology/`
2. **Make matching slash commands** in `~/.clinerules/workflows/`
3. **Follow the pattern**: Reference your Cline agent, then the GSD methodology

### Updating Methodology

The methodology is designed to be style-agnostic. If you want to tweak workflows:

1. Edit files in `~/.cline/gsd-methodology/`
2. Keep the "Style Integration Note" intact
3. Focus on structure and process, not personal style
4. Remember: Core GSD methodology can't be changed

## Removing Everything (If You Must)

To uninstall:

```bash
# Remove the methodology
rm -rf ~/.cline/gsd-methodology/

# Remove the slash commands  
rm -rf ~/.clinerules/workflows/
```

## Need Help?

- Check [GitHub Issues](https://github.com/atomtroxell/cline-gsd-framework/issues)
- Look at the [Usage Guide](USAGE.md)
- Join the community discussion

That's it! You should be up and running. The whole point of this framework is to give you structured workflows without forcing someone else's coding style on you. Use it, tweak it, make it yours.

Happy coding! 🚀