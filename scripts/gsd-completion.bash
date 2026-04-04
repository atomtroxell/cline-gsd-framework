#!/bin/bash

# GSD CLI Bash Completion Script
# Source this file to enable tab completion for the GSD CLI tool

_gsd_cli_completion() {
    local cur prev words cword
    _init_completion || return

    # Available commands
    local commands="list describe search validate docs categories stats help"

    # Command-specific completions
    case "${prev}" in
        describe)
            # Get list of GSD commands for describe completion
            COMPREPLY=($(compgen -W "$(node scripts/gsd-cli.js list --plain 2>/dev/null)" -- "${cur}"))
            return 0
            ;;
        search)
            # Search suggestions - show common search terms
            local search_terms="kanban project phase deployment workflow"
            COMPREPLY=($(compgen -W "${search_terms}" -- "${cur}"))
            return 0
            ;;
        --category)
            # Category options
            local categories="core-workflows kanban-integration other"
            COMPREPLY=($(compgen -W "${categories}" -- "${cur}"))
            return 0
            ;;
        --format)
            # Format options for docs
            local formats="markdown"
            COMPREPLY=($(compgen -W "${formats}" -- "${cur}"))
            return 0
            ;;
        gsd-cli.js|node)
            # First argument after command
            COMPREPLY=($(compgen -W "${commands}" -- "${cur}"))
            return 0
            ;;
    esac

    # Handle command options
    if [[ ${cur} == -* ]]; then
        local options=""
        case "${words[1]}" in
            list)
                options="--category --search --plain --help"
                ;;
            docs)
                options="--format --output --help"
                ;;
            *)
                options="--help"
                ;;
        esac
        COMPREPLY=($(compgen -W "${options}" -- "${cur}"))
        return 0
    fi

    # Default: complete with commands
    COMPREPLY=($(compgen -W "${commands}" -- "${cur}"))
}

# Register the completion function
complete -F _gsd_cli_completion -o default node scripts/gsd-cli.js

# Alias for convenience if gsd command is available
if command -v gsd &>/dev/null; then
    complete -F _gsd_cli_completion -o default gsd
fi

echo "GSD CLI completion installed. Usage:"
echo "  source scripts/gsd-completion.bash"
echo "  node scripts/gsd-cli.js [TAB]"
echo ""
echo "For permanent installation, add to your ~/.bashrc:"
echo "  source $(pwd)/scripts/gsd-completion.bash"