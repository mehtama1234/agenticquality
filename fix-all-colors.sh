#!/bin/bash

# Fix all color violations in the components directory

COMPONENTS_DIR="/home/anishehta/agenticquality/backend-moe/modular_dspy_system/apps/web/components"

echo "🎨 Fixing all color violations to use only purple/gray/white..."

# Function to replace colors in a file
fix_colors() {
    local file=$1

    # Background colors
    sed -i 's/bg-green-50/bg-purple-50/g' "$file"
    sed -i 's/bg-green-100/bg-purple-100/g' "$file"
    sed -i 's/bg-green-200/bg-purple-200/g' "$file"
    sed -i 's/bg-green-500/bg-purple-500/g' "$file"
    sed -i 's/bg-green-600/bg-purple-600/g' "$file"

    sed -i 's/bg-red-50/bg-gray-50/g' "$file"
    sed -i 's/bg-red-100/bg-gray-100/g' "$file"
    sed -i 's/bg-red-200/bg-gray-200/g' "$file"
    sed -i 's/bg-red-500/bg-gray-500/g' "$file"
    sed -i 's/bg-red-600/bg-gray-600/g' "$file"

    sed -i 's/bg-blue-50/bg-purple-50/g' "$file"
    sed -i 's/bg-blue-100/bg-purple-100/g' "$file"
    sed -i 's/bg-blue-200/bg-purple-200/g' "$file"
    sed -i 's/bg-blue-500/bg-purple-500/g' "$file"
    sed -i 's/bg-blue-600/bg-purple-600/g' "$file"

    sed -i 's/bg-yellow-50/bg-gray-50/g' "$file"
    sed -i 's/bg-yellow-100/bg-gray-100/g' "$file"
    sed -i 's/bg-yellow-200/bg-gray-200/g' "$file"

    sed -i 's/bg-orange-50/bg-gray-50/g' "$file"
    sed -i 's/bg-orange-100/bg-gray-100/g' "$file"
    sed -i 's/bg-orange-200/bg-gray-200/g' "$file"

    sed -i 's/bg-teal-[0-9]\+/bg-purple-100/g' "$file"
    sed -i 's/bg-cyan-[0-9]\+/bg-purple-100/g' "$file"
    sed -i 's/bg-indigo-[0-9]\+/bg-purple-100/g' "$file"

    # Text colors
    sed -i 's/text-green-400/text-purple-400/g' "$file"
    sed -i 's/text-green-500/text-purple-500/g' "$file"
    sed -i 's/text-green-600/text-purple-600/g' "$file"
    sed -i 's/text-green-700/text-purple-700/g' "$file"
    sed -i 's/text-green-800/text-purple-800/g' "$file"
    sed -i 's/text-green-900/text-purple-900/g' "$file"

    sed -i 's/text-red-400/text-gray-600/g' "$file"
    sed -i 's/text-red-500/text-gray-700/g' "$file"
    sed -i 's/text-red-600/text-gray-700/g' "$file"
    sed -i 's/text-red-700/text-gray-800/g' "$file"
    sed -i 's/text-red-800/text-gray-800/g' "$file"
    sed -i 's/text-red-900/text-gray-900/g' "$file"

    sed -i 's/text-blue-400/text-purple-400/g' "$file"
    sed -i 's/text-blue-500/text-purple-500/g' "$file"
    sed -i 's/text-blue-600/text-purple-600/g' "$file"
    sed -i 's/text-blue-700/text-purple-700/g' "$file"
    sed -i 's/text-blue-800/text-purple-800/g' "$file"
    sed -i 's/text-blue-900/text-purple-900/g' "$file"

    sed -i 's/text-yellow-500/text-gray-600/g' "$file"
    sed -i 's/text-yellow-600/text-gray-600/g' "$file"
    sed -i 's/text-yellow-700/text-gray-700/g' "$file"
    sed -i 's/text-yellow-800/text-gray-700/g' "$file"

    sed -i 's/text-orange-500/text-gray-600/g' "$file"
    sed -i 's/text-orange-600/text-gray-700/g' "$file"
    sed -i 's/text-orange-700/text-gray-700/g' "$file"
    sed -i 's/text-orange-800/text-gray-800/g' "$file"

    sed -i 's/text-teal-[0-9]\+/text-purple-600/g' "$file"
    sed -i 's/text-cyan-[0-9]\+/text-purple-600/g' "$file"
    sed -i 's/text-indigo-[0-9]\+/text-purple-600/g' "$file"

    # Border colors
    sed -i 's/border-green-200/border-purple-200/g' "$file"
    sed -i 's/border-green-300/border-purple-300/g' "$file"
    sed -i 's/border-green-400/border-purple-400/g' "$file"
    sed -i 's/border-green-500/border-purple-500/g' "$file"

    sed -i 's/border-red-200/border-gray-200/g' "$file"
    sed -i 's/border-red-300/border-gray-300/g' "$file"
    sed -i 's/border-red-400/border-gray-400/g' "$file"
    sed -i 's/border-red-500/border-gray-500/g' "$file"

    sed -i 's/border-blue-200/border-purple-200/g' "$file"
    sed -i 's/border-blue-300/border-purple-300/g' "$file"
    sed -i 's/border-blue-400/border-purple-400/g' "$file"
    sed -i 's/border-blue-500/border-purple-500/g' "$file"

    sed -i 's/border-yellow-200/border-gray-200/g' "$file"
    sed -i 's/border-yellow-300/border-gray-300/g' "$file"
    sed -i 's/border-yellow-400/border-gray-400/g' "$file"

    sed -i 's/border-orange-200/border-gray-200/g' "$file"
    sed -i 's/border-orange-300/border-gray-300/g' "$file"
    sed -i 's/border-orange-400/border-gray-400/g' "$file"

    sed -i 's/border-teal-[0-9]\+/border-purple-200/g' "$file"
    sed -i 's/border-cyan-[0-9]\+/border-purple-200/g' "$file"
    sed -i 's/border-indigo-[0-9]\+/border-purple-200/g' "$file"
}

# Find all TSX files and fix them
find "$COMPONENTS_DIR" -name "*.tsx" -type f | while read -r file; do
    echo "Fixing: $(basename "$file")"
    fix_colors "$file"
done

echo "✅ Color fixes complete!"

# Count remaining violations
echo "Checking for remaining violations..."
REMAINING=$(grep -r "bg-\(green\|red\|orange\|yellow\|blue\|teal\|cyan\|indigo\)\|text-\(green\|red\|orange\|yellow\|blue\|teal\|cyan\|indigo\)\|border-\(green\|red\|orange\|yellow\|blue\|teal\|cyan\|indigo\)" "$COMPONENTS_DIR" --include="*.tsx" | wc -l)
echo "Remaining color violations: $REMAINING"