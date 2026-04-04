# Cline GSD Framework Installation Test (PowerShell)
# Tests that the framework can be installed correctly on Windows

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Cline GSD Framework Installation Test" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# Create test directory
$TestDir = Join-Path $env:TEMP "cline-gsd-test-$(Get-Date -Format 'yyyyMMddHHmmss')"
Write-Host "Creating test directory: $TestDir" -ForegroundColor Yellow
New-Item -ItemType Directory -Path $TestDir -Force | Out-Null
Set-Location $TestDir

# Copy framework files for testing
Write-Host "Copying framework files..." -ForegroundColor Yellow
Copy-Item -Path "c:\Sites\cline-gsd-framework" -Destination . -Recurse -Force

Set-Location "cline-gsd-framework"

Write-Host ""
Write-Host "Checking framework structure..." -ForegroundColor Cyan

# Check required directories
Write-Host "1. Checking directory structure..." -ForegroundColor Yellow
$errors = @()

if (-not (Test-Path ".cline")) {
    $errors += "❌ ERROR: .cline directory missing"
}

if (-not (Test-Path ".clinerules")) {
    $errors += "❌ ERROR: .clinerules directory missing"
}

if (-not (Test-Path ".cline\01-core-workflows")) {
    $errors += "❌ ERROR: .cline\01-core-workflows directory missing"
}

if (-not (Test-Path ".clinerules\workflows")) {
    $errors += "❌ ERROR: .clinerules\workflows directory missing"
}

if ($errors.Count -eq 0) {
    Write-Host "✅ Directory structure OK" -ForegroundColor Green
} else {
    $errors | ForEach-Object { Write-Host $_ -ForegroundColor Red }
    exit 1
}

# Check core workflow files
Write-Host ""
Write-Host "2. Checking core workflow files..." -ForegroundColor Yellow
$coreFiles = @(
    "new-project.md",
    "plan-phase.md", 
    "execute-phase.md",
    "verify-work.md",
    "ship.md"
)

$missingCoreFiles = @()
foreach ($file in $coreFiles) {
    $path = Join-Path ".cline\01-core-workflows" $file
    if (-not (Test-Path $path)) {
        $missingCoreFiles += $file
    }
}

if ($missingCoreFiles.Count -eq 0) {
    Write-Host "✅ All 5 core workflow files present" -ForegroundColor Green
} else {
    Write-Host "❌ ERROR: Missing core workflow files: $($missingCoreFiles -join ', ')" -ForegroundColor Red
    exit 1
}

# Check slash command files
Write-Host ""
Write-Host "3. Checking slash command files..." -ForegroundColor Yellow
$slashFiles = Get-ChildItem ".clinerules\workflows" -Filter "*.md" -File
$slashCount = $slashFiles.Count

if ($slashCount -lt 13) {
    Write-Host "❌ ERROR: Expected at least 13 slash command files, found: $slashCount" -ForegroundColor Red
    exit 1
} else {
    Write-Host "✅ Found $slashCount slash command files" -ForegroundColor Green
}

# Check specific slash commands
Write-Host ""
Write-Host "4. Checking essential slash commands..." -ForegroundColor Yellow
$essentialSlash = @(
    "gsd-new-project.md",
    "gsd-plan-phase.md", 
    "gsd-execute-phase.md",
    "gsd-verify-work.md",
    "gsd-ship.md",
    "project-sentinel.md",
    "architect-builder.md"
)

$missingSlash = @()
foreach ($file in $essentialSlash) {
    $path = Join-Path ".clinerules\workflows" $file
    if (-not (Test-Path $path)) {
        $missingSlash += $file
    }
}

if ($missingSlash.Count -eq 0) {
    Write-Host "✅ All essential slash commands present" -ForegroundColor Green
} else {
    Write-Host "❌ ERROR: Missing essential slash commands: $($missingSlash -join ', ')" -ForegroundColor Red
    exit 1
}

# Check documentation files
Write-Host ""
Write-Host "5. Checking documentation..." -ForegroundColor Yellow
$docErrors = @()

if (-not (Test-Path "README.md")) {
    $docErrors += "README.md missing"
}

if (-not (Test-Path "LICENSE")) {
    $docErrors += "LICENSE file missing"
}

if (-not (Test-Path "docs\INSTALLATION.md")) {
    $docErrors += "docs\INSTALLATION.md missing"
}

if (-not (Test-Path "examples\basic-usage.md")) {
    $docErrors += "examples\basic-usage.md missing"
}

if (-not (Test-Path "scripts\install.sh")) {
    $docErrors += "scripts\install.sh missing"
}

if ($docErrors.Count -eq 0) {
    Write-Host "✅ All documentation files present" -ForegroundColor Green
} else {
    $docErrors | ForEach-Object { Write-Host "❌ ERROR: $_" -ForegroundColor Red }
    exit 1
}

# Check file contents
Write-Host ""
Write-Host "6. Checking file contents..." -ForegroundColor Yellow

# Check README
$readmeContent = Get-Content "README.md" -Raw
if ($readmeContent -notmatch "Cline GSD Framework") {
    Write-Host "❌ ERROR: README doesn't contain framework name" -ForegroundColor Red
    exit 1
}

if ($readmeContent -notmatch "Installation") {
    Write-Host "❌ ERROR: README doesn't have installation section" -ForegroundColor Red
    exit 1
}

Write-Host "✅ README content OK" -ForegroundColor Green

# Check methodology files for style-agnostic design
Write-Host ""
Write-Host "7. Testing methodology files for style-agnostic design..." -ForegroundColor Yellow
$methodologyFiles = Get-ChildItem ".cline" -Filter "*.md" -Recurse -File
foreach ($file in $methodologyFiles) {
    $content = Get-Content $file.FullName -Raw
    if ($content -match "AJ Troxell") {
        Write-Host "⚠️  WARNING: Methodology file contains personal reference: $($file.Name)" -ForegroundColor Yellow
        Write-Host "   (This might be OK if it's just in the README)" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "✅ TEST COMPLETE: Framework structure is valid" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Framework contains:" -ForegroundColor Yellow
Write-Host "  - 5 core workflow methodology files" -ForegroundColor White
Write-Host "  - $slashCount slash command files" -ForegroundColor White
Write-Host "  - Complete documentation" -ForegroundColor White
Write-Host "  - Installation script" -ForegroundColor White
Write-Host ""
Write-Host "Framework is ready for distribution!" -ForegroundColor Green
Write-Host ""
Write-Host "Test directory: $TestDir" -ForegroundColor Gray
Write-Host "Cleanup command: Remove-Item -Path '$TestDir' -Recurse -Force" -ForegroundColor Gray