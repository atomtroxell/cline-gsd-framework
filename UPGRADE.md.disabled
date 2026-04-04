# GSD Framework v0.0.1: The Foundation

Hey! This is version 0.0.1 of the GSD Framework - the very first release. This isn't an upgrade guide (there's nothing to upgrade from yet), but rather a "getting started" guide for this foundational release.

## Quick Summary: What's Actually In This First Release

Version 0.0.1 is the foundation - it's got everything you need to start using GSD methodology with Cline:

1. **5 Core Workflows** - Complete GSD methodology for planning, executing, and shipping work
2. **8 Essential Patterns** - Strategic thinking tools for complex problems
3. **Style-Agnostic Design** - Your coding style, our methodology (they stay separate)
4. **14 Slash Commands** - Ready-to-use integration with Cline
5. **Clean Architecture** - Three-layer separation that actually makes sense
6. **Cross-Platform Support** - Works on Windows, macOS, and Linux

## How to Install (Pick Your Adventure)

### Option 1: The Easy Way (Just Run the Script)

If you're like me and just want things to work:

```bash
# Grab the framework
git clone https://github.com/atomtroxell/cline-gsd-framework.git
cd cline-gsd-framework

# Let the script handle everything
npm run install
# or
./scripts/install.sh
```

The script sets everything up automatically. It creates directories, copies files, and configures Cline to recognize the framework.

### Option 2: Manual Control (For Tinkerers)

If you want to see what's happening under the hood:

```bash
# Create the necessary directories
mkdir -p ~/.cline/gsd-methodology
mkdir -p ~/.clinerules/workflows
mkdir -p ~/.cline/frameworks

# Copy the GSD methodology
cp -r cline-gsd-framework/.cline/* ~/.cline/gsd-methodology/

# Copy the slash commands
cp -r cline-gsd-framework/.clinerules/workflows/* ~/.clinerules/workflows/

# Create the version file
echo '{"version": "0.0.1", "installed": "'$(date -Iseconds)'"}' > "$HOME/.cline/gsd-methodology/version.json"

# Create framework registration
cat > ~/.cline/frameworks/cline-gsd-framework.json << EOF
{
  "name": "cline-gsd-framework",
  "version": "0.0.1",
  "path": "~/.cline/gsd-methodology",
  "enabled": true,
  "commands": 14
}
EOF

# Personalize it with your agent name
./scripts/customize.sh your-agent-name
```

## What's Actually In v0.0.1?

### The Folder Structure (What You're Getting)
- **`.cline/01-core-workflows/`** - The 5 core GSD workflows that form the methodology
- **`.cline/02-kanban-integration/`** - Kanban-enhanced versions for visual workflow management
- **`.clinerules/workflows/`** - 14 slash commands ready to use in Cline
- **`scripts/gsd-cli.js`** - CLI tool for discovering and managing commands
- **`scripts/gsd-optimization.js`** - Performance optimization module
- **`GSD_STATE.md`** - Framework execution tracking and state management

### The Core Methodology (The GSD Part)
- **5 Core Workflows** - Complete methodology for planning, executing, and shipping work
- **8 Essential Patterns** - Strategic thinking tools for complex problems
- **Style-Agnostic Design** - Your coding style stays separate from the methodology
- **Clean Architecture** - Three-layer separation that actually makes sense

### What Makes This Version 0.0.1 Special
- **Foundation First** - This release focuses on getting the architecture right
- **Future-Ready** - Designed for easy upgrades and extensions
- **Community Driven** - Built to evolve based on real usage
- **Actually Tested** - We've tested this to make sure it works

## Step-by-Step Installation (For the Cautious)

### Step 1: Get the Framework
```bash
# Clone the repository
git clone https://github.com/atomtroxell/cline-gsd-framework.git
cd cline-gsd-framework
```

### Step 2: Check What You're Getting
```bash
# Look at the directory structure
ls -la

# See the core workflows
ls -la .cline/01-core-workflows/

# Check the slash commands
ls -la .clinerules/workflows/
```

### Step 3: Actually Install
```bash
# Use the installation script
./scripts/install.sh

# Or if you want to customize as you go
./scripts/install.sh --customize your-agent-name
```

### Step 4: Make It Yours
```bash
# Update slash commands with your agent name
./scripts/customize.sh your-agent-name

# Verify everything is set up
node scripts/gsd-cli.js --verify-installation
```

## That "Global Cline Enablement" Thing

Version 0.0.1 automatically tells Cline about itself. During installation, it:
1. Creates a config file saying "hey, I'm the GSD framework"
2. Registers all 14 slash commands with Cline
3. Makes everything just work

If this somehow fails (shouldn't happen, but computers):

1. **Check if Cline knows about frameworks:**
   ```bash
   # On macOS/Linux
   ls ~/.cline/frameworks/
   
   # On Windows
   dir %USERPROFILE%\.cline\frameworks\
   ```

2. **Create the config manually:**
   ```json
   {
     "name": "cline-gsd-framework",
     "version": "0.0.1",
     "path": "~/.cline/gsd-methodology",
     "enabled": true,
     "commands": 14
   }
   ```

3. **Restart Cline** (the classic fix)

## After Installation: Test Drive It

### Try the Core Workflows
```bash
# Test each one (they should all work)
/gsd-new-project --test
/gsd-plan-phase --test
/gsd-execute-phase --test
/gsd-verify-work --test
/gsd-ship --test
```

### Check Out the Kanban Integration
```bash
# The Kanban-enhanced workflow
/gsd-kanban-new-project --test
```

### See Performance Stats
```bash
# Look at optimization stats
node scripts/gsd-optimization.js --stats
```

### Explore the Features
- **Multi-agent patterns** - See how work can run in different ways
- **CLI typeahead** - `node scripts/gsd-cli.js --typeahead` (it's satisfying)
- **Cache performance** - Check `.gsd-cache/` to see what's being optimized

## When Things Go Wrong (Because Sometimes They Do)

### Slash Commands Not Working?
```bash
# 1. Restart Cline (fixes 90% of problems)
# 2. Check the files are actually there
ls -la ~/.clinerules/workflows/
# 3. Make sure they're readable
chmod +x ~/.clinerules/workflows/*.md
# 4. Re-run customization
./scripts/customize.sh your-agent-name
```

### Can't Find Kanban Integration?
```bash
# Make sure the Kanban directory exists
ls -la ~/.cline/gsd-methodology/02-kanban-integration/

# If it's missing, copy it over
cp -r cline-gsd-framework/.cline/02-kanban-integration/ ~/.cline/gsd-methodology/
```

### Things Feel Slower?
```bash
# Clear the cache and warm it up again
rm -rf .gsd-cache/
node scripts/gsd-optimization.js --warmup

# Check optimization is actually enabled
grep -r "OPTIMIZATION" ~/.cline/gsd-methodology/
```

## Starting Fresh (If Something Goes Really Wrong)

If you need to start over completely:

```bash
# Remove everything
rm -rf ~/.cline/gsd-methodology/
rm -rf ~/.clinerules/workflows/
rm -f ~/.cline/frameworks/cline-gsd-framework.json

# Start from scratch
git clone https://github.com/atomtroxell/cline-gsd-framework.git
cd cline-gsd-framework
./scripts/install.sh
```

## Need Help?

- Check [GitHub Issues](https://github.com/atomtroxell/cline-gsd-framework/issues) - someone might have had the same problem
- Look at [docs/INSTALLATION.md](docs/INSTALLATION.md) - detailed installation guide
- See [examples/basic-usage.md](examples/basic-usage.md) - practical examples
- Join the community discussion - other people are using this too

---

**That's it!** You should now have v0.0.1 with the complete GSD methodology foundation, Kanban integration, and performance optimizations. Give it a try and let us know what you think! 🚀
