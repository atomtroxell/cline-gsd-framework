# Cline GSD Framework v0.0.1 Windows Upgrade Script
# Upgrades existing installations to v0.0.1 while preserving customizations

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Cline GSD Framework v0.0.1 Upgrade (Windows)" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# Get user's home directory
$HomeDir = $env:USERPROFILE
Write-Host "Upgrading installation at: $HomeDir" -ForegroundColor Yellow

# Check if framework is already installed
$HasGSDMethodology = Test-Path "$HomeDir\.cline\gsd-methodology"
$HasWorkflows = Test-Path "$HomeDir\.clinerules\workflows"

if (-not $HasGSDMethodology -and -not $HasWorkflows) {
    Write-Host "❌ No existing GSD Framework installation found." -ForegroundColor Red
    Write-Host "Please use install.sh for a fresh installation." -ForegroundColor Yellow
    exit 1
}

Write-Host "Current version: (legacy/preview)" -ForegroundColor Yellow
Write-Host "Upgrading to: 0.0.1" -ForegroundColor Green

# Backup existing installation
$BackupDir = "$HomeDir\.gsd-backup-$(Get-Date -Format 'yyyyMMdd_HHmmss')"
Write-Host ""
Write-Host "Creating backup in: $BackupDir" -ForegroundColor Yellow
New-Item -ItemType Directory -Path $BackupDir -Force | Out-Null

if ($HasGSDMethodology) {
    Copy-Item -Path "$HomeDir\.cline\gsd-methodology" -Destination "$BackupDir\gsd-methodology" -Recurse -Force -ErrorAction SilentlyContinue
}

if ($HasWorkflows) {
    Copy-Item -Path "$HomeDir\.clinerules\workflows" -Destination "$BackupDir\workflows" -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "Backup complete: $BackupDir" -ForegroundColor Green

# Parse command line arguments
$PreserveCustomizations = $args -contains "--preserve-customizations"
$Force = $args -contains "--force"

# Step 1: Detect user agent if preserving customizations
$UserAgent = ""
if ($PreserveCustomizations -and (Test-Path "$HomeDir\.clinerules\workflows\gsd-new-project.md")) {
    $Content = Get-Content "$HomeDir\.clinerules\workflows\gsd-new-project.md" -Raw
    if ($Content -match '~/.cline/agents/([^/.]*)\.md') {
        $UserAgent = $Matches[1]
    } elseif ($Content -match '%USERPROFILE%\\.cline\\agents\\([^\\.]*)\.md') {
        $UserAgent = $Matches[1]
    }
}

if ($PreserveCustomizations) {
    if ($UserAgent -and $UserAgent -ne "cline-core-agent") {
        Write-Host "Detected user agent: $UserAgent" -ForegroundColor Yellow
        Write-Host "Customizations will be reapplied after upgrade." -ForegroundColor Yellow
    } else {
        Write-Host "No custom agent detected. Will use default customization." -ForegroundColor Yellow
        $UserAgent = "my-agent"
    }
}

# Step 2: Update methodology files
Write-Host ""
Write-Host "🔄 Updating GSD methodology..." -ForegroundColor Cyan

# Ensure target directory exists
New-Item -ItemType Directory -Path "$HomeDir\.cline\gsd-methodology" -Force | Out-Null

# Copy all methodology files (excluding backup, etc.)
Get-ChildItem -Path ".cline" -Exclude "backup", "temp", ".git" | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination "$HomeDir\.cline\gsd-methodology\" -Recurse -Force
}

# Create version file
@{
    version = "0.0.1"
    upgraded = (Get-Date -Format "yyyy-MM-ddTHH:mm:ss")
} | ConvertTo-Json | Out-File "$HomeDir\.cline\gsd-methodology\version.json" -Encoding UTF8

Write-Host "Methodology updated to v0.0.1" -ForegroundColor Green

# Step 3: Update slash commands
Write-Host ""
Write-Host "🔄 Updating slash commands..." -ForegroundColor Cyan

# Ensure workflows directory exists
New-Item -ItemType Directory -Path "$HomeDir\.clinerules\workflows" -Force | Out-Null

if ($PreserveCustomizations -and (Test-Path "$HomeDir\.clinerules\workflows")) {
    # Backup existing workflows before replacing
    $WorkflowsBackup = "$BackupDir\workflows-original"
    Copy-Item -Path "$HomeDir\.clinerules\workflows" -Destination $WorkflowsBackup -Recurse -Force
    
    # Remove all existing workflows
    Remove-Item -Path "$HomeDir\.clinerules\workflows\*" -Recurse -Force
    
    # Copy new workflows
    Copy-Item -Path ".clinerules\workflows\*" -Destination "$HomeDir\.clinerules\workflows\" -Recurse -Force
    
    Write-Host "Workflows replaced, customizations will be reapplied." -ForegroundColor Yellow
} else {
    # Clean install of workflows
    Remove-Item -Path "$HomeDir\.clinerules\workflows\*" -Recurse -Force -ErrorAction SilentlyContinue
    Copy-Item -Path ".clinerules\workflows\*" -Destination "$HomeDir\.clinerules\workflows\" -Recurse -Force
    Write-Host "Workflows clean installed." -ForegroundColor Green
}

# Step 4: Reapply customizations
if ($PreserveCustomizations -and $UserAgent) {
    Write-Host ""
    Write-Host "🎨 Reapplying customizations for agent: $UserAgent" -ForegroundColor Cyan
    
    # Check if agent file exists
    $AgentPath = "$HomeDir\.cline\agents\$UserAgent.md"
    if (-not (Test-Path $AgentPath)) {
        Write-Host "⚠️  Warning: Agent file $UserAgent.md not found." -ForegroundColor Yellow
        Write-Host "You may need to create it or run customize.sh manually." -ForegroundColor Yellow
    } else {
        # Run customization script
        $CustomizeScript = ".\scripts\customize.sh"
        if (Test-Path $CustomizeScript) {
            Write-Host "Running customization script..." -ForegroundColor Yellow
            bash $CustomizeScript $UserAgent
        } else {
            Write-Host "⚠️  Customize script not found. Please run manually:" -ForegroundColor Yellow
            Write-Host "   .\scripts\customize.sh $UserAgent" -ForegroundColor Gray
        }
    }
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "✅ UPGRADE COMPLETE" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Summary:" -ForegroundColor Yellow
Write-Host "  - GSD methodology updated to v0.0.1" -ForegroundColor White
Write-Host "  - Slash commands updated" -ForegroundColor White
Write-Host "  - Backup created: $BackupDir" -ForegroundColor White
Write-Host ""
Write-Host "New features in v0.0.1:" -ForegroundColor Cyan
Write-Host "  - Kanban integration framework" -ForegroundColor White
Write-Host "  - Multi-agent execution patterns" -ForegroundColor White
Write-Host "  - Performance optimizations" -ForegroundColor White
Write-Host "  - Proactive user guidance" -ForegroundColor White
Write-Host ""
Write-Host "Verify installation:" -ForegroundColor Yellow
Write-Host "  powershell -ExecutionPolicy Bypass -File scripts\test-installation.ps1" -ForegroundColor Gray