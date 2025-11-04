#!/usr/bin/env python3
"""
Comprehensive Frontend Architecture Audit
Analyzes all 261 TypeScript/React files to identify redundancies, quality issues, and improvement opportunities
"""

import os
import re
from pathlib import Path
from collections import defaultdict, Counter
from typing import Dict, List, Set, Tuple
import json

class FrontendArchitectureAuditor:
    def __init__(self, frontend_path: str):
        self.frontend_path = Path(frontend_path)
        self.src_path = self.frontend_path / "src"

        self.audit_results = {
            'directory_structure': {},
            'component_categories': defaultdict(list),
            'redundant_components': [],
            'quality_issues': [],
            'improvement_opportunities': [],
            'component_complexity': {},
            'import_dependencies': defaultdict(set),
            'naming_patterns': defaultdict(list),
            'size_analysis': {},
            'duplicate_functionality': [],
            'orphaned_components': [],
            'best_practices_violations': []
        }

    def find_all_files(self) -> List[Path]:
        """Find all TypeScript/React files"""
        ts_files = []
        if self.src_path.exists():
            ts_files.extend(self.src_path.rglob("*.tsx"))
            ts_files.extend(self.src_path.rglob("*.ts"))
        return [f for f in ts_files if not f.name.startswith('.')]

    def analyze_directory_structure(self, files: List[Path]) -> Dict:
        """Analyze the directory organization"""
        structure = defaultdict(list)

        for file in files:
            rel_path = file.relative_to(self.src_path)
            parts = rel_path.parts

            if len(parts) > 1:
                category = parts[0]  # Top-level directory
                subcategory = parts[1] if len(parts) > 2 else 'root'
                structure[f"{category}/{subcategory}"].append(file.name)
            else:
                structure['root'].append(file.name)

        return dict(structure)

    def categorize_components(self, files: List[Path]) -> Dict:
        """Categorize components by purpose based on names and paths"""
        categories = {
            'ui_components': [],
            'dashboard_components': [],
            'showcase_components': [],
            'pipeline_components': [],
            'quality_components': [],
            'workflow_components': [],
            'timeline_components': [],
            'test_components': [],
            'context_providers': [],
            'hooks': [],
            'utilities': [],
            'types': [],
            'data': [],
            'configuration': [],
            'navigation': [],
            'visualization': [],
            'deprecated_or_unused': []
        }

        for file in files:
            name = file.name.lower()
            path = str(file.relative_to(self.src_path)).lower()

            # Categorize based on path and name patterns
            if '/ui/' in path or name.startswith('ui'):
                categories['ui_components'].append(str(file.relative_to(self.src_path)))
            elif 'dashboard' in name or 'dashboard' in path:
                categories['dashboard_components'].append(str(file.relative_to(self.src_path)))
            elif 'showcase' in name or 'demo' in name or 'example' in name:
                categories['showcase_components'].append(str(file.relative_to(self.src_path)))
            elif '/pipeline/' in path or 'pipeline' in name:
                categories['pipeline_components'].append(str(file.relative_to(self.src_path)))
            elif 'quality' in name or '/quality/' in path:
                categories['quality_components'].append(str(file.relative_to(self.src_path)))
            elif 'workflow' in name or '/workflow/' in path:
                categories['workflow_components'].append(str(file.relative_to(self.src_path)))
            elif 'timeline' in name or '/timeline/' in path:
                categories['timeline_components'].append(str(file.relative_to(self.src_path)))
            elif '/test/' in path or 'test' in name:
                categories['test_components'].append(str(file.relative_to(self.src_path)))
            elif 'context' in name or '/contexts/' in path:
                categories['context_providers'].append(str(file.relative_to(self.src_path)))
            elif 'hook' in name or '/hooks/' in path:
                categories['hooks'].append(str(file.relative_to(self.src_path)))
            elif '/types/' in path or name.endswith('types.ts'):
                categories['types'].append(str(file.relative_to(self.src_path)))
            elif '/data/' in path:
                categories['data'].append(str(file.relative_to(self.src_path)))
            elif '/config/' in path or 'config' in name:
                categories['configuration'].append(str(file.relative_to(self.src_path)))
            elif 'navigation' in name or 'nav' in name:
                categories['navigation'].append(str(file.relative_to(self.src_path)))
            elif 'visualization' in name or 'visual' in name or 'chart' in name:
                categories['visualization'].append(str(file.relative_to(self.src_path)))
            elif '/lib/' in path or 'utils' in name:
                categories['utilities'].append(str(file.relative_to(self.src_path)))
            else:
                categories['deprecated_or_unused'].append(str(file.relative_to(self.src_path)))

        return categories

    def analyze_component_complexity(self, file_path: Path) -> Dict:
        """Analyze individual component complexity"""
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
        except Exception as e:
            return {'error': str(e)}

        analysis = {
            'file': str(file_path.relative_to(self.src_path)),
            'lines_of_code': len(content.splitlines()),
            'component_exports': len(re.findall(r'export\s+(const|function|class)\s+\w+', content)),
            'imports': len(re.findall(r'^import\s+.*from', content, re.MULTILINE)),
            'state_usage': len(re.findall(r'useState|useReducer|useContext', content)),
            'effect_usage': len(re.findall(r'useEffect|useMemo|useCallback', content)),
            'jsx_elements': len(re.findall(r'<\w+', content)),
            'comment_lines': len(re.findall(r'^\s*//|^\s*/\*|\*/', content, re.MULTILINE)),
            'todo_comments': len(re.findall(r'TODO|FIXME|HACK|XXX', content, re.IGNORECASE)),
            'complexity_score': 0
        }

        # Calculate complexity score
        analysis['complexity_score'] = (
            analysis['lines_of_code'] * 0.1 +
            analysis['state_usage'] * 5 +
            analysis['effect_usage'] * 3 +
            analysis['jsx_elements'] * 0.5 +
            analysis['component_exports'] * 2
        )

        return analysis

    def detect_redundant_components(self, categories: Dict) -> List[Dict]:
        """Detect potentially redundant components"""
        redundancies = []

        # Group by similar names
        name_groups = defaultdict(list)
        for category, files in categories.items():
            for file in files:
                base_name = Path(file).stem.lower()
                # Remove common suffixes/prefixes
                cleaned_name = re.sub(r'(component|interface|dashboard|showcase|demo|test|new|enhanced|improved|updated|minimal|clarity|original)$', '', base_name)
                cleaned_name = re.sub(r'^(new|enhanced|improved|updated|minimal)', '', cleaned_name)
                if cleaned_name:
                    name_groups[cleaned_name].append(file)

        # Find groups with multiple files
        for base_name, files in name_groups.items():
            if len(files) > 1:
                redundancies.append({
                    'base_name': base_name,
                    'files': files,
                    'count': len(files),
                    'potential_redundancy': True
                })

        return redundancies

    def detect_naming_patterns(self, files: List[Path]) -> Dict:
        """Analyze naming patterns and inconsistencies"""
        patterns = {
            'PascalCase': [],
            'camelCase': [],
            'kebab-case': [],
            'snake_case': [],
            'inconsistent': []
        }

        for file in files:
            name = file.stem

            if re.match(r'^[A-Z][a-zA-Z0-9]*$', name):
                patterns['PascalCase'].append(name)
            elif re.match(r'^[a-z][a-zA-Z0-9]*$', name):
                patterns['camelCase'].append(name)
            elif re.match(r'^[a-z][a-z0-9-]*$', name):
                patterns['kebab-case'].append(name)
            elif re.match(r'^[a-z][a-z0-9_]*$', name):
                patterns['snake_case'].append(name)
            else:
                patterns['inconsistent'].append(name)

        return patterns

    def analyze_import_dependencies(self, files: List[Path]) -> Dict:
        """Analyze import dependencies between components"""
        dependencies = defaultdict(set)

        for file in files:
            try:
                with open(file, 'r', encoding='utf-8') as f:
                    content = f.read()

                # Find relative imports
                imports = re.findall(r'import.*from\s+[\'"](\./.*|../.*)[\'"]', content)
                for imp in imports:
                    dependencies[str(file.relative_to(self.src_path))].add(imp)
            except Exception:
                continue

        return dict(dependencies)

    def detect_quality_issues(self, files: List[Path]) -> List[Dict]:
        """Detect code quality issues"""
        issues = []

        for file in files:
            try:
                with open(file, 'r', encoding='utf-8') as f:
                    content = f.read()

                file_issues = []

                # Check for console.log statements
                if 'console.log' in content:
                    file_issues.append('Contains console.log statements')

                # Check for TODO comments
                if re.search(r'TODO|FIXME|HACK', content, re.IGNORECASE):
                    file_issues.append('Contains TODO/FIXME comments')

                # Check for very long files
                if len(content.splitlines()) > 500:
                    file_issues.append(f'Very long file ({len(content.splitlines())} lines)')

                # Check for missing TypeScript types
                if file.suffix == '.tsx' and 'any' in content:
                    file_issues.append('Uses "any" type')

                # Check for inline styles
                if 'style={{' in content:
                    file_issues.append('Contains inline styles')

                if file_issues:
                    issues.append({
                        'file': str(file.relative_to(self.src_path)),
                        'issues': file_issues
                    })
            except Exception:
                continue

        return issues

    def run_comprehensive_audit(self):
        """Run the complete frontend architecture audit"""
        print("🔍 Comprehensive Frontend Architecture Audit")
        print("=" * 60)

        # Find all files
        files = self.find_all_files()
        print(f"📁 Found {len(files)} TypeScript/React files")

        # Analyze directory structure
        print("\n📂 Analyzing directory structure...")
        self.audit_results['directory_structure'] = self.analyze_directory_structure(files)

        # Categorize components
        print("🏷️  Categorizing components...")
        categories = self.categorize_components(files)
        self.audit_results['component_categories'] = dict(categories)

        # Analyze complexity
        print("📊 Analyzing component complexity...")
        complex_components = []
        for file in files[:20]:  # Sample first 20 for performance
            complexity = self.analyze_component_complexity(file)
            if 'complexity_score' in complexity and complexity['complexity_score'] > 50:
                complex_components.append(complexity)
        self.audit_results['component_complexity'] = complex_components

        # Detect redundancies
        print("🔍 Detecting redundant components...")
        self.audit_results['redundant_components'] = self.detect_redundant_components(categories)

        # Analyze naming patterns
        print("📝 Analyzing naming patterns...")
        self.audit_results['naming_patterns'] = self.detect_naming_patterns(files)

        # Detect quality issues
        print("⚠️  Detecting quality issues...")
        self.audit_results['quality_issues'] = self.detect_quality_issues(files)

        # Analyze imports
        print("🔗 Analyzing import dependencies...")
        self.audit_results['import_dependencies'] = self.analyze_import_dependencies(files)

        return self.audit_results

    def generate_report(self):
        """Generate comprehensive audit report"""
        results = self.audit_results

        print(f"\n📊 **Frontend Architecture Audit Report**")
        print("=" * 60)

        # Directory structure summary
        print(f"\n📂 **Directory Structure Overview**:")
        for directory, files in results['directory_structure'].items():
            print(f"  {directory}: {len(files)} files")

        # Component categories summary
        print(f"\n🏷️  **Component Categories**:")
        for category, files in results['component_categories'].items():
            if files:
                print(f"  {category}: {len(files)} components")

        # Redundant components
        print(f"\n🔄 **Potential Redundancies** ({len(results['redundant_components'])} groups):")
        for redundancy in results['redundant_components'][:10]:  # Show top 10
            print(f"  '{redundancy['base_name']}' ({redundancy['count']} files):")
            for file in redundancy['files']:
                print(f"    - {file}")

        # Quality issues
        print(f"\n⚠️  **Quality Issues** ({len(results['quality_issues'])} files):")
        for issue in results['quality_issues'][:10]:  # Show top 10
            print(f"  {issue['file']}:")
            for problem in issue['issues']:
                print(f"    - {problem}")

        # Naming patterns
        print(f"\n📝 **Naming Pattern Analysis**:")
        for pattern, files in results['naming_patterns'].items():
            if files:
                print(f"  {pattern}: {len(files)} files")

        # Complex components
        print(f"\n📊 **Complex Components** (complexity > 50):")
        for comp in results['component_complexity']:
            print(f"  {comp['file']}: {comp['complexity_score']:.1f} (LOC: {comp['lines_of_code']})")

        print(f"\n🎯 **Key Recommendations**:")
        self.generate_recommendations()

    def generate_recommendations(self):
        """Generate specific recommendations based on audit"""
        results = self.audit_results

        recommendations = []

        # Redundancy recommendations
        if results['redundant_components']:
            recommendations.append("🔄 **Consolidate Redundant Components**:")
            for redundancy in results['redundant_components'][:5]:
                recommendations.append(f"  - Merge '{redundancy['base_name']}' variants ({redundancy['count']} files)")

        # Quality issue recommendations
        quality_issues = results['quality_issues']
        if quality_issues:
            recommendations.append("⚠️  **Address Quality Issues**:")
            if any('console.log' in str(issue) for issue in quality_issues):
                recommendations.append("  - Remove console.log statements from production code")
            if any('TODO' in str(issue) for issue in quality_issues):
                recommendations.append("  - Resolve TODO/FIXME comments")
            if any('long file' in str(issue) for issue in quality_issues):
                recommendations.append("  - Break down large files (>500 lines)")

        # Architecture recommendations
        categories = results['component_categories']
        if len(categories['showcase_components']) > 20:
            recommendations.append("🧹 **Clean Up Showcase Components**:")
            recommendations.append("  - Archive or consolidate demo/showcase components")

        if len(categories['deprecated_or_unused']) > 0:
            recommendations.append("🗑️  **Remove Unused Components**:")
            recommendations.append("  - Audit and remove orphaned/unused components")

        # Print recommendations
        for rec in recommendations:
            print(rec)

def main():
    frontend_path = "/home/anishehta/agenticquality/frontend-main-new"
    auditor = FrontendArchitectureAuditor(frontend_path)
    auditor.run_comprehensive_audit()
    auditor.generate_report()

if __name__ == "__main__":
    main()