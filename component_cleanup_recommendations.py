#!/usr/bin/env python3
"""
Specific Component Cleanup Recommendations
Provides actionable recommendations for each component based on the audit
"""

import os
import re
from pathlib import Path
from collections import defaultdict
import json

class ComponentCleanupRecommendations:
    def __init__(self, frontend_path: str):
        self.frontend_path = Path(frontend_path)
        self.src_path = self.frontend_path / "src"

    def analyze_critical_vs_non_critical(self):
        """Classify components into critical vs non-critical categories"""

        # Get all component files
        files = list(self.src_path.rglob("*.tsx")) + list(self.src_path.rglob("*.ts"))

        critical_components = {
            "core_business_logic": [
                "DataProvider.tsx",
                "UseCaseSelector.tsx",
                "DataProviderTest.tsx",
                "DataSwitchingAudit.tsx",
                "ComprehensiveExtractionTables.tsx"
            ],
            "ui_foundation": [],
            "essential_contexts": [],
            "navigation_core": []
        }

        non_critical_components = {
            "showcase_variants": [],
            "development_experiments": [],
            "deprecated_unused": [],
            "redundant_duplicates": []
        }

        improvements_needed = {
            "overly_complex": [],
            "quality_issues": [],
            "consolidation_candidates": []
        }

        for file in files:
            rel_path = str(file.relative_to(self.src_path))
            name = file.name

            # Classify each component
            if self.is_core_business_component(file):
                critical_components["core_business_logic"].append(rel_path)
            elif self.is_ui_foundation(file):
                critical_components["ui_foundation"].append(rel_path)
            elif self.is_essential_context(file):
                critical_components["essential_contexts"].append(rel_path)
            elif self.is_navigation_core(file):
                critical_components["navigation_core"].append(rel_path)
            elif self.is_showcase_variant(file):
                non_critical_components["showcase_variants"].append(rel_path)
            elif self.is_development_experiment(file):
                non_critical_components["development_experiments"].append(rel_path)
            elif self.is_deprecated_unused(file):
                non_critical_components["deprecated_unused"].append(rel_path)
            elif self.is_redundant_duplicate(file):
                non_critical_components["redundant_duplicates"].append(rel_path)

            # Check for improvement needs
            if self.is_overly_complex(file):
                improvements_needed["overly_complex"].append(rel_path)
            if self.has_quality_issues(file):
                improvements_needed["quality_issues"].append(rel_path)
            if self.is_consolidation_candidate(file):
                improvements_needed["consolidation_candidates"].append(rel_path)

        return critical_components, non_critical_components, improvements_needed

    def is_core_business_component(self, file: Path) -> bool:
        """Check if component is core business logic"""
        name = file.name.lower()
        path = str(file).lower()

        core_patterns = [
            'dataprovider', 'usecaseselector', 'comprehensiveextraction',
            'dataswitching', 'guideline', 'extraction', 'agent', 'rubric',
            'requirement', 'workflow', 'quality'
        ]

        # Exclude showcase and demo variants
        if any(x in path for x in ['showcase', 'demo', 'test', 'example']):
            if 'dataswitching' not in name and 'dataprovider' not in name:
                return False

        return any(pattern in name or pattern in path for pattern in core_patterns)

    def is_ui_foundation(self, file: Path) -> bool:
        """Check if component is foundational UI"""
        return '/ui/' in str(file) and not self.is_showcase_variant(file)

    def is_essential_context(self, file: Path) -> bool:
        """Check if component is essential React context"""
        return '/contexts/' in str(file) and 'workspace' not in file.name.lower()

    def is_navigation_core(self, file: Path) -> bool:
        """Check if component is core navigation"""
        name = file.name.lower()
        return 'navigation' in name or 'sidebar' in name

    def is_showcase_variant(self, file: Path) -> bool:
        """Check if component is a showcase/demo variant"""
        name = file.name.lower()
        path = str(file).lower()

        showcase_indicators = [
            'showcase', 'demo', 'example', 'test', 'sample',
            '-new', '-clarity', '-minimal', '-enhanced', '-original',
            '-updated', '-improved', '-metro', '-visual', '-constellation',
            'pipeline-showcase', 'stages/', 'displays/', 'navigation/'
        ]

        return any(indicator in name or indicator in path for indicator in showcase_indicators)

    def is_development_experiment(self, file: Path) -> bool:
        """Check if component appears to be a development experiment"""
        name = file.name.lower()
        path = str(file).lower()

        experiment_indicators = [
            'experimental', 'prototype', 'wip', 'temp', 'draft',
            'backup', 'old', 'legacy', 'test'
        ]

        return any(indicator in name for indicator in experiment_indicators)

    def is_deprecated_unused(self, file: Path) -> bool:
        """Check if component appears deprecated or unused"""
        # This would require import analysis to be thorough
        # For now, use heuristics
        name = file.name.lower()

        deprecated_indicators = [
            'deprecated', 'unused', 'old', 'legacy', 'obsolete',
            'archive', 'backup'
        ]

        return any(indicator in name for indicator in deprecated_indicators)

    def is_redundant_duplicate(self, file: Path) -> bool:
        """Check if component is likely a duplicate"""
        name = file.name.lower()

        # Check for common duplicate patterns
        duplicate_patterns = [
            r'dashboard.*\d+', r'component.*\d+', r'.*copy\d*',
            r'.*backup\d*', r'.*old\d*', r'.*new\d*'
        ]

        return any(re.search(pattern, name) for pattern in duplicate_patterns)

    def is_overly_complex(self, file: Path) -> bool:
        """Check if component is overly complex (file size heuristic)"""
        try:
            with open(file, 'r', encoding='utf-8') as f:
                lines = len(f.readlines())
                return lines > 400  # Large files are often complex
        except:
            return False

    def has_quality_issues(self, file: Path) -> bool:
        """Check for code quality issues"""
        try:
            with open(file, 'r', encoding='utf-8') as f:
                content = f.read()

                quality_issues = [
                    'console.log' in content,
                    'any' in content and file.suffix == '.tsx',
                    'style={{' in content,
                    re.search(r'TODO|FIXME|HACK', content, re.IGNORECASE) is not None
                ]

                return any(quality_issues)
        except:
            return False

    def is_consolidation_candidate(self, file: Path) -> bool:
        """Check if component is a consolidation candidate"""
        name = file.name.lower()

        # Components with similar names are consolidation candidates
        consolidation_patterns = [
            'dashboard', 'showcase', 'display', 'viewer', 'interface',
            'component', 'manager', 'handler', 'service'
        ]

        return any(pattern in name for pattern in consolidation_patterns)

    def generate_specific_recommendations(self):
        """Generate specific, actionable recommendations"""
        critical, non_critical, improvements = self.analyze_critical_vs_non_critical()

        print("🎯 **SPECIFIC COMPONENT CLEANUP RECOMMENDATIONS**")
        print("=" * 60)

        print(f"\n✅ **KEEP - Critical Components** ({sum(len(v) for v in critical.values())} files)")
        for category, components in critical.items():
            if components:
                print(f"\n**{category.replace('_', ' ').title()}** ({len(components)} files):")
                for comp in sorted(components):
                    print(f"  ✅ {comp}")

        print(f"\n🗑️  **REMOVE - Non-Critical Components** ({sum(len(v) for v in non_critical.values())} files)")
        for category, components in non_critical.items():
            if components:
                print(f"\n**{category.replace('_', ' ').title()}** ({len(components)} files):")
                for comp in sorted(components):
                    action = "🗑️ DELETE" if "deprecated" in category else "📦 ARCHIVE"
                    print(f"  {action} {comp}")

        print(f"\n🔧 **IMPROVE - Need Attention** ({sum(len(v) for v in improvements.values())} files)")
        for category, components in improvements.items():
            if components:
                print(f"\n**{category.replace('_', ' ').title()}** ({len(components)} files):")
                for comp in sorted(components):
                    if category == "overly_complex":
                        print(f"  ✂️  SPLIT {comp}")
                    elif category == "quality_issues":
                        print(f"  🧹 CLEANUP {comp}")
                    else:
                        print(f"  🔗 MERGE {comp}")

        # Generate file reduction estimate
        total_files = sum(len(v) for v in critical.values()) + sum(len(v) for v in non_critical.values())
        keep_files = sum(len(v) for v in critical.values())
        remove_files = sum(len(v) for v in non_critical.values())

        print(f"\n📊 **CLEANUP IMPACT ESTIMATE**")
        print(f"Total files analyzed: {total_files}")
        print(f"Files to KEEP: {keep_files}")
        print(f"Files to REMOVE/ARCHIVE: {remove_files}")
        print(f"Reduction: {(remove_files/total_files)*100:.1f}%")

        return critical, non_critical, improvements

    def generate_cleanup_script(self, critical, non_critical, improvements):
        """Generate bash script for cleanup actions"""
        script_content = """#!/bin/bash
# Frontend Component Cleanup Script
# Generated automatically based on architecture audit

set -e

echo "🧹 Starting Frontend Component Cleanup..."

# Create backup
echo "📦 Creating backup..."
cp -r src src_backup_$(date +%Y%m%d_%H%M%S)

# Create archive directories
mkdir -p archive/showcase-components
mkdir -p archive/deprecated-components
mkdir -p archive/development-experiments

"""

        # Add specific file operations
        for category, files in non_critical.items():
            if files:
                if "showcase" in category:
                    script_content += f"\n# Archive {category}\n"
                    for file in files:
                        script_content += f'echo "📦 Archiving {file}"\n'
                        script_content += f'mv "src/{file}" "archive/showcase-components/"\n'
                elif "deprecated" in category:
                    script_content += f"\n# Remove {category}\n"
                    for file in files:
                        script_content += f'echo "🗑️ Removing {file}"\n'
                        script_content += f'rm "src/{file}"\n'
                else:
                    script_content += f"\n# Archive {category}\n"
                    for file in files:
                        script_content += f'echo "📦 Archiving {file}"\n'
                        script_content += f'mv "src/{file}" "archive/development-experiments/"\n'

        script_content += """
echo "✅ Cleanup completed!"
echo "📊 Summary:"
echo "  - Backup created in src_backup_*"
echo "  - Showcase components archived"
echo "  - Deprecated components removed"
echo "  - Development experiments archived"
echo ""
echo "⚠️  Next steps:"
echo "  1. Test the application"
echo "  2. Fix any broken imports"
echo "  3. Commit changes if everything works"
echo "  4. Remove backup if stable"
"""

        with open('/home/anishehta/agenticquality/cleanup_frontend.sh', 'w') as f:
            f.write(script_content)

        print(f"\n📝 **Cleanup script generated**: cleanup_frontend.sh")
        print(f"   Run with: chmod +x cleanup_frontend.sh && ./cleanup_frontend.sh")

def main():
    frontend_path = "/home/anishehta/agenticquality/frontend-main-new"
    recommender = ComponentCleanupRecommendations(frontend_path)
    critical, non_critical, improvements = recommender.generate_specific_recommendations()
    recommender.generate_cleanup_script(critical, non_critical, improvements)

if __name__ == "__main__":
    main()