#!/usr/bin/env python3
"""Final script to remove AJ Troxell references from workflow files."""

import os
import re
import sys
from pathlib import Path

def main():
    # Define replacement patterns
    replacements = [
        # Pattern, replacement
        (r"AJ Troxell's Essential Prompts Collection", "the Essential Prompts Collection"),
        (r"AJ Troxell's GSD \(Get Shit Done\) methodology", "GSD methodology"),
        (r"AJ Troxell's personal preferences", "GSD configuration preferences"),
        (r"AJ Troxell's style preferences", "GSD style preferences"),
        (r"AJ Troxell's coding style", "GSD coding style"),
        (r"AJ Troxell's global Cline agent configuration", "GSD configuration hierarchy"),
        (r'AJ Troxell\'s "Get Shit Done with Minimal Yapping"', 'GSD "Get Shit Done with Minimal Yapping"'),
        (r"AJ Troxell's exact coding patterns", "GSD coding patterns"),
        (r"AJ Troxell's coding style preferences", "GSD coding style preferences"),
        (r"AJ Troxell style checks", "GSD style checks"),
        (r"AJ Troxell's coding style automatically", "GSD coding style automatically"),
        (r"AJ Troxell Architect-Builder Requirements", "GSD Architect-Builder Requirements"),
        (r"AJ Troxell Atomic UI Requirements", "GSD Atomic UI Requirements"),
        (r"AJ Troxell Style Requirements", "GSD Style Requirements"),
        (r"AJ Troxell Multi-Agent Requirements", "GSD Multi-Agent Requirements"),
        (r"AJ Troxell Strategic Requirements", "GSD Strategic Requirements"),
        (r"AJ Troxell Recursive Improver Requirements", "GSD Recursive Improver Requirements"),
        (r"AJ Troxell Diagnostic Requirements", "GSD Diagnostic Requirements"),
        (r"AJ Troxell Schema-First Requirements", "GSD Schema-First Requirements"),
        (r"AJ Troxell Senior Reviewer Requirements", "GSD Senior Reviewer Requirements"),
        (r"AJ Troxell's Essential Prompts Collection patterns", "the Essential Prompts Collection patterns"),
        (r"You are operating in (.*?) mode, applying AJ Troxell's", r"You are operating in \1 mode, applying"),
    ]
    
    # Directory containing workflow files
    workflow_dir = Path(".clinerules/workflows")
    
    if not workflow_dir.exists():
        print(f"Error: Directory {workflow_dir} does not exist")
        sys.exit(1)
    
    # Get all markdown files
    md_files = list(workflow_dir.glob("*.md"))
    print(f"Found {len(md_files)} markdown files")
    
    processed_count = 0
    changed_files = []
    
    for md_file in md_files:
        print(f"Processing: {md_file.name}")
        
        # Read file content
        with open(md_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Apply replacements
        for pattern, replacement in replacements:
            content = re.sub(pattern, replacement, content)
        
        # Check if content changed
        if content != original_content:
            processed_count += 1
            changed_files.append(md_file.name)
            
            # Write updated content
            with open(md_file, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"  [X] Updated {md_file.name}")
            
            # Show what changed
            orig_lines = original_content.split('\n')
            new_lines = content.split('\n')
            for i, (orig, new) in enumerate(zip(orig_lines, new_lines)):
                if orig != new:
                    print(f"    Line {i+1}:")
                    print(f"      Was: {orig}")
                    print(f"      Now: {new}")
        else:
            print(f"  [ ] No changes needed for {md_file.name}")
    
    print(f"\nSummary:")
    print(f"  Total files: {len(md_files)}")
    print(f"  Files updated: {processed_count}")
    
    if changed_files:
        print(f"\nChanged files:")
        for filename in changed_files:
            print(f"  - {filename}")
    
    # Final check for any remaining AJ Troxell references
    print(f"\nFinal check for remaining 'AJ Troxell' references:")
    any_remaining = False
    for md_file in md_files:
        with open(md_file, 'r', encoding='utf-8') as f:
            content = f.read()
        if "AJ Troxell" in content:
            print(f"  WARNING: {md_file.name} still contains 'AJ Troxell'")
            any_remaining = True
    
    if not any_remaining:
        print("  ✓ All AJ Troxell references removed successfully!")
    else:
        print("  ✗ Some references remain")

if __name__ == "__main__":
    main()