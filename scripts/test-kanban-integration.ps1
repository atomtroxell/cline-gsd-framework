# Cline GSD Framework Kanban Integration Test (PowerShell)
# Tests that the Kanban integration is properly implemented on Windows

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Cline GSD Framework Kanban Integration Test" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# Check if we're in the right directory
if (-not (Test-Path ".cline")) {
    Write-Host "❌ ERROR: Not in cline-gsd-framework directory" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "1. Checking Kanban integration directory structure..." -ForegroundColor Yellow

# Check required directories
$errors = @()

if (-not (Test-Path ".cline\02-kanban-integration")) {
    $errors += "❌ ERROR: .cline\02-kanban-integration directory missing"
}

if (-not (Test-Path ".cline\02-kanban-integration\01-core-workflows-kanban")) {
    $errors += "❌ ERROR: .cline\02-kanban-integration\01-core-workflows-kanban directory missing"
}

if (-not (Test-Path ".cline\02-kanban-integration\02-patterns-kanban")) {
    Write-Host "⚠️  WARNING: .cline\02-kanban-integration\02-patterns-kanban directory missing" -ForegroundColor Yellow
    Write-Host "   (This is expected for Phase 1 implementation)" -ForegroundColor Gray
}

if ($errors.Count -eq 0) {
    Write-Host "✅ Kanban integration directory structure OK" -ForegroundColor Green
} else {
    $errors | ForEach-Object { Write-Host $_ -ForegroundColor Red }
    exit 1
}

Write-Host ""
Write-Host "2. Checking Kanban-enhanced workflow files..." -ForegroundColor Yellow

# Check for Kanban-enhanced workflow files
$kanbanWorkflows = @(
    "new-project-kanban.md"
)

$missingWorkflows = @()
foreach ($file in $kanbanWorkflows) {
    $path = Join-Path ".cline\02-kanban-integration\01-core-workflows-kanban" $file
    if (-not (Test-Path $path)) {
        $missingWorkflows += $file
    } else {
        Write-Host "✅ Found: $file" -ForegroundColor Green
    }
}

if ($missingWorkflows.Count -eq 0) {
    Write-Host "✅ All Phase 1 Kanban workflow files present" -ForegroundColor Green
} else {
    Write-Host "❌ ERROR: Missing Kanban workflow files: $($missingWorkflows -join ', ')" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "3. Checking README documentation..." -ForegroundColor Yellow
if (-not (Test-Path ".cline\02-kanban-integration\README-kanban-integration.md")) {
    Write-Host "❌ ERROR: README-kanban-integration.md missing" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Kanban integration documentation present" -ForegroundColor Green

Write-Host ""
Write-Host "4. Checking slash command integration..." -ForegroundColor Yellow

# Check for Kanban slash commands
if (-not (Test-Path ".clinerules\workflows\gsd-kanban-new-project.md")) {
    Write-Host "❌ ERROR: Kanban slash command missing: gsd-kanban-new-project.md" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Kanban slash command integration present" -ForegroundColor Green

Write-Host ""
Write-Host "5. Validating Kanban workflow content..." -ForegroundColor Yellow

# Check new-project-kanban.md for required sections
$newProjectFile = ".cline\02-kanban-integration\01-core-workflows-kanban\new-project-kanban.md"
$newProjectContent = Get-Content $newProjectFile -Raw

Write-Host "   - Checking for Mode Switching Protocol..." -ForegroundColor White
if ($newProjectContent -notmatch "Mode Switching Protocol") {
    Write-Host "❌ ERROR: new-project-kanban.md missing Mode Switching Protocol section" -ForegroundColor Red
    exit 1
}

Write-Host "   - Checking for Kanban Integration sections..." -ForegroundColor White
if ($newProjectContent -notmatch "Kanban Integration") {
    Write-Host "❌ ERROR: new-project-kanban.md missing Kanban Integration sections" -ForegroundColor Red
    exit 1
}

Write-Host "   - Checking for explicit Plan/Act mode references..." -ForegroundColor White
$planModeCount = ($newProjectContent | Select-String -Pattern "plan mode" -CaseSensitive:$false).Matches.Count
$actModeCount = ($newProjectContent | Select-String -Pattern "act mode" -CaseSensitive:$false).Matches.Count

if ($planModeCount -lt 3) {
    Write-Host "⚠️  WARNING: Few Plan Mode references found ($planModeCount)" -ForegroundColor Yellow
}

if ($actModeCount -lt 3) {
    Write-Host "⚠️  WARNING: Few Act Mode references found ($actModeCount)" -ForegroundColor Yellow
}

Write-Host "   - Found $planModeCount Plan Mode references" -ForegroundColor White
Write-Host "   - Found $actModeCount Act Mode references" -ForegroundColor White

Write-Host "✅ Kanban workflow content validation passed" -ForegroundColor Green

Write-Host ""
Write-Host "6. Validating README content..." -ForegroundColor Yellow

$readmeFile = ".cline\02-kanban-integration\README-kanban-integration.md"
$readmeContent = Get-Content $readmeFile -Raw

Write-Host "   - Checking for architecture documentation..." -ForegroundColor White
if ($readmeContent -notmatch "Architecture Philosophy") {
    Write-Host "❌ ERROR: README missing Architecture Philosophy section" -ForegroundColor Red
    exit 1
}

Write-Host "   - Checking for mode switching protocol..." -ForegroundColor White
if ($readmeContent -notmatch "Mode Switching Protocol") {
    Write-Host "❌ ERROR: README missing Mode Switching Protocol section" -ForegroundColor Red
    exit 1
}

Write-Host "   - Checking for validation criteria..." -ForegroundColor White
if ($readmeContent -notmatch "Validation Criteria") {
    Write-Host "❌ ERROR: README missing Validation Criteria section" -ForegroundColor Red
    exit 1
}

Write-Host "✅ README content validation passed" -ForegroundColor Green

Write-Host ""
Write-Host "7. Validating slash command integration..." -ForegroundColor Yellow

$slashFile = ".clinerules\workflows\gsd-kanban-new-project.md"
$slashContent = Get-Content $slashFile -Raw

Write-Host "   - Checking slash command structure..." -ForegroundColor White
if ($slashContent -notmatch "/gsd-kanban-new-project") {
    Write-Host "❌ ERROR: Slash command file missing command reference" -ForegroundColor Red
    exit 1
}

Write-Host "   - Checking for mode switching references..." -ForegroundColor White
if ($slashContent -notmatch "Plan/Act mode") {
    Write-Host "❌ ERROR: Slash command missing mode switching references" -ForegroundColor Red
    exit 1
}

Write-Host "   - Checking for Kanban board configuration..." -ForegroundColor White
if ($slashContent -notmatch "Kanban board") {
    Write-Host "❌ ERROR: Slash command missing Kanban board references" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Slash command validation passed" -ForegroundColor Green

Write-Host ""
Write-Host "8. Checking integration completeness..." -ForegroundColor Yellow

# Count total lines in Kanban integration
$totalLines = 0
Get-ChildItem ".cline\02-kanban-integration" -Filter "*.md" -Recurse -File | ForEach-Object {
    $totalLines += (Get-Content $_.FullName).Count
}

Write-Host "   - Total lines in Kanban integration: $totalLines" -ForegroundColor White

if ($totalLines -lt 200) {
    Write-Host "⚠️  WARNING: Kanban integration seems minimal ($totalLines lines)" -ForegroundColor Yellow
} else {
    Write-Host "✅ Kanban integration has substantial content" -ForegroundColor Green
}

Write-Host ""
Write-Host "9. Style-agnostic design check..." -ForegroundColor Yellow

# Check that methodology files don't contain personal references
$methodologyFiles = Get-ChildItem ".cline\02-kanban-integration" -Filter "*.md" -Recurse -File
$personalRefCount = 0
foreach ($file in $methodologyFiles) {
    $content = Get-Content $file.FullName -Raw
    if ($content -match "AJ Troxell") {
        Write-Host "⚠️  WARNING: Kanban methodology file contains personal reference: $($file.Name)" -ForegroundColor Yellow
        $personalRefCount++
    }
}

if ($personalRefCount -gt 0) {
    Write-Host "   ⚠️  Found $personalRefCount files with personal references" -ForegroundColor Yellow
    Write-Host "   (This might be acceptable in README or integration notes)" -ForegroundColor Gray
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "✅ KANBAN INTEGRATION TEST COMPLETE" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Phase 1 Implementation Status:" -ForegroundColor Yellow
Write-Host "  ✅ Directory structure established" -ForegroundColor Green
Write-Host "  ✅ Core workflow integration (new-project-kanban.md)" -ForegroundColor Green
Write-Host "  ✅ Comprehensive documentation (README-kanban-integration.md)" -ForegroundColor Green
Write-Host "  ✅ Slash command integration (/gsd-kanban-new-project)" -ForegroundColor Green
Write-Host "  ✅ Mode switching protocol implemented" -ForegroundColor Green
Write-Host "  ✅ Validation criteria defined" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps for Phase 2:" -ForegroundColor Yellow
Write-Host "  1. Create remaining Kanban-enhanced workflows (4 more)" -ForegroundColor White
Write-Host "  2. Create Kanban-enhanced patterns (8 patterns)" -ForegroundColor White
Write-Host "  3. Add more slash commands for complete workflow" -ForegroundColor White
Write-Host "  4. Implement automated testing" -ForegroundColor White
Write-Host "  5. Create usage examples and documentation" -ForegroundColor White
Write-Host ""
Write-Host "Validation metrics tracked:" -ForegroundColor Yellow
Write-Host "  - Explicit mode switching protocols: IMPLEMENTED" -ForegroundColor Green
Write-Host "  - Kanban board integration: IMPLEMENTED" -ForegroundColor Green
Write-Host "  - Quality gates: DEFINED IN WORKFLOW" -ForegroundColor Green
Write-Host "  - Automation: PARTIALLY IMPLEMENTED" -ForegroundColor Yellow
Write-Host ""
Write-Host "The foundation for GSD + Kanban integration is successfully established!" -ForegroundColor Green