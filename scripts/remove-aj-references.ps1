#!/usr/bin/env pwsh
# PowerShell script to remove AJ Troxell references from workflow files

param(
    [string]$Directory = ".\clinerules\workflows",
    [switch]$DryRun = $false
)

Write-Host "Removing AJ Troxell references from workflow files..." -ForegroundColor Cyan
Write-Host "Directory: $Directory" -ForegroundColor Cyan
Write-Host "Dry Run: $DryRun" -ForegroundColor Cyan
Write-Host ""

# Define replacement patterns - use array of hashtables to avoid regex escaping issues
$replacements = @(
    @{Pattern="AJ Troxell's Essential Prompts Collection"; Replacement="the Essential Prompts Collection"},
    @{Pattern="AJ Troxell's GSD \(Get Shit Done\) methodology"; Replacement="GSD methodology"},
    @{Pattern="AJ Troxell's personal preferences"; Replacement="GSD configuration preferences"},
    @{Pattern="AJ Troxell's style preferences"; Replacement="GSD style preferences"},
    @{Pattern="AJ Troxell's coding style"; Replacement="GSD coding style"},
    @{Pattern="AJ Troxell's global Cline agent configuration"; Replacement="GSD configuration hierarchy"},
    @{Pattern="AJ Troxell's \"Get Shit Done with Minimal Yapping\""; Replacement="GSD \"Get Shit Done with Minimal Yapping\""},
    @{Pattern="AJ Troxell's exact coding patterns"; Replacement="GSD coding patterns"},
    @{Pattern="AJ Troxell's coding style preferences"; Replacement="GSD coding style preferences"},
    @{Pattern="AJ Troxell style checks"; Replacement="GSD style checks"},
    @{Pattern="AJ Troxell's coding style automatically"; Replacement="GSD coding style automatically"},
    @{Pattern="AJ Troxell Architect-Builder Requirements"; Replacement="GSD Architect-Builder Requirements"},
    @{Pattern="AJ Troxell Atomic UI Requirements"; Replacement="GSD Atomic UI Requirements"},
    @{Pattern="AJ Troxell Style Requirements"; Replacement="GSD Style Requirements"},
    @{Pattern="AJ Troxell Multi-Agent Requirements"; Replacement="GSD Multi-Agent Requirements"},
    @{Pattern="AJ Troxell Strategic Requirements"; Replacement="GSD Strategic Requirements"},
    @{Pattern="AJ Troxell Recursive Improver Requirements"; Replacement="GSD Recursive Improver Requirements"},
    @{Pattern="AJ Troxell Diagnostic Requirements"; Replacement="GSD Diagnostic Requirements"},
    @{Pattern="AJ Troxell Schema-First Requirements"; Replacement="GSD Schema-First Requirements"},
    @{Pattern="AJ Troxell Senior Reviewer Requirements"; Replacement="GSD Senior Reviewer Requirements"},
    @{Pattern="AJ Troxell's Essential Prompts Collection patterns"; Replacement="the Essential Prompts Collection patterns"}
)

# Get all markdown files
$files = Get-ChildItem -Path $Directory -Filter "*.md" -Recurse
$totalFiles = $files.Count
$processedFiles = 0

foreach ($file in $files) {
    Write-Host "Processing: $($file.Name)" -ForegroundColor Yellow
    
    # Read file content
    $content = Get-Content -Path $file.FullName -Raw
    
    # Store original for comparison
    $originalContent = $content
    
    # Apply replacements
    foreach ($replacement in $replacements) {
        $content = $content -replace $replacement.Pattern, $replacement.Replacement
    }
    
    # Special handling for mode lines
    $content = $content -replace "You are operating in (.*?) mode, applying AJ Troxell's", 'You are operating in $1 mode, applying'
    
    # Check if content changed
    if ($content -ne $originalContent) {
        $processedFiles++
        
        if ($DryRun) {
            Write-Host "  [DRY RUN] Would update $($file.Name)" -ForegroundColor Green
            
            # Show changes
            $lines = $content -split "`n"
            $origLines = $originalContent -split "`n"
            
            for ($i = 0; $i -lt [Math]::Min($lines.Count, $origLines.Count); $i++) {
                if ($lines[$i] -ne $origLines[$i]) {
                    Write-Host "    Line $($i+1):" -ForegroundColor Gray
                    Write-Host "      Was: $($origLines[$i])" -ForegroundColor Red
                    Write-Host "      Now: $($lines[$i])" -ForegroundColor Green
                }
            }
        } else {
            # Write updated content
            Set-Content -Path $file.FullName -Value $content -NoNewline
            Write-Host "  ✓ Updated $($file.Name)" -ForegroundColor Green
        }
    } else {
        Write-Host "  No changes needed for $($file.Name)" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "Summary:" -ForegroundColor Cyan
Write-Host "  Total files: $totalFiles" -ForegroundColor White
Write-Host "  Files updated: $processedFiles" -ForegroundColor Green

if ($DryRun) {
    Write-Host ""
    Write-Host "This was a dry run. To actually make changes, run:" -ForegroundColor Yellow
    Write-Host "  .\scripts\remove-aj-references.ps1" -ForegroundColor White
}