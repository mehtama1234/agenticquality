#!/usr/bin/env python3
"""
Comprehensive Component Data Usage Audit
Analyzes all React components to understand their data dependencies and switching behavior
"""

import os
import re
from pathlib import Path
from typing import Dict, List, Set, Tuple

class ComponentDataAuditor:
    def __init__(self, frontend_path: str):
        self.frontend_path = Path(frontend_path)
        self.components_path = self.frontend_path / "src" / "components"
        self.pages_path = self.frontend_path / "src" / "pages"
        self.test_path = self.frontend_path / "src" / "test"

        # Data provider hooks and context usage patterns
        self.data_hooks = [
            'useData', 'useAgents', 'useRubrics', 'useRequirements',
            'useBusinessMetrics', 'useWorkflow'
        ]

        # Data fields that should change when switching
        self.critical_data_fields = [
            'agents', 'rubrics', 'requirements', 'workflow', 'businessMetrics',
            'guidelines', 'personas', 'knowledgeGraph', 'humanFeedback',
            'extractionCategories', 'universalComponents', 'metadata'
        ]

        self.audit_results = {
            'components_using_data': [],
            'components_not_using_data': [],
            'data_dependencies': {},
            'potential_issues': [],
            'switching_test_components': []
        }

    def find_all_components(self) -> List[Path]:
        """Find all React component files"""
        component_files = []

        # Search in components directory
        if self.components_path.exists():
            component_files.extend(self.components_path.rglob("*.tsx"))
            component_files.extend(self.components_path.rglob("*.ts"))

        # Search in pages directory
        if self.pages_path.exists():
            component_files.extend(self.pages_path.rglob("*.tsx"))
            component_files.extend(self.pages_path.rglob("*.ts"))

        # Search in test directory
        if self.test_path.exists():
            component_files.extend(self.test_path.rglob("*.tsx"))
            component_files.extend(self.test_path.rglob("*.ts"))

        return [f for f in component_files if not f.name.startswith('.')]

    def analyze_component_data_usage(self, file_path: Path) -> Dict:
        """Analyze a single component for data usage patterns"""
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
        except Exception as e:
            return {'error': str(e)}

        analysis = {
            'file': str(file_path.relative_to(self.frontend_path)),
            'uses_data_provider': False,
            'data_hooks_used': [],
            'data_fields_accessed': set(),
            'has_use_case_switching': False,
            'destructured_data': [],
            'potential_switching_issues': []
        }

        # Check for data provider imports
        if 'useData' in content or 'DataProvider' in content:
            analysis['uses_data_provider'] = True

        # Check for data hook usage
        for hook in self.data_hooks:
            if re.search(rf'\b{hook}\b', content):
                analysis['data_hooks_used'].append(hook)

        # Find data destructuring patterns
        destructuring_patterns = [
            r'const\s*{\s*([^}]+)\s*}\s*=\s*useData\(\)',
            r'const\s*{\s*([^}]+)\s*}\s*=\s*data',
            r'data\.(\w+)',
            r'metadata\.(\w+)'
        ]

        for pattern in destructuring_patterns:
            matches = re.findall(pattern, content)
            for match in matches:
                if isinstance(match, str):
                    # Split destructured variables
                    vars_list = [v.strip().split(':')[0].strip() for v in match.split(',')]
                    analysis['destructured_data'].extend(vars_list)

                    # Check if accessing critical data fields
                    for var in vars_list:
                        if var in self.critical_data_fields:
                            analysis['data_fields_accessed'].add(var)

        # Check for use case switching functionality
        switching_patterns = [
            r'selectUseCase',
            r'currentUseCase',
            r'availableUseCases',
            r'onNavigate.*useCase',
            r'useCase.*onChange'
        ]

        for pattern in switching_patterns:
            if re.search(pattern, content):
                analysis['has_use_case_switching'] = True
                break

        # Check for potential issues
        if analysis['uses_data_provider']:
            # Check if component properly handles loading states
            if 'isLoading' not in content:
                analysis['potential_switching_issues'].append('No loading state handling')

            # Check if component handles empty data
            if not re.search(r'data\s*&&|data\?|data\s*\|\|', content):
                analysis['potential_switching_issues'].append('No null data protection')

            # Check if component handles errors
            if 'error' not in content:
                analysis['potential_switching_issues'].append('No error handling')

        return analysis

    def audit_all_components(self):
        """Audit all components for data usage"""
        print("🔍 Component Data Usage Audit")
        print("=" * 60)

        components = self.find_all_components()
        print(f"📁 Found {len(components)} component files to audit")

        for component_file in components:
            print(f"\n📋 Analyzing: {component_file.name}")

            analysis = self.analyze_component_data_usage(component_file)

            if 'error' in analysis:
                print(f"  ❌ Error: {analysis['error']}")
                continue

            # Categorize component
            if analysis['uses_data_provider'] or analysis['data_hooks_used']:
                self.audit_results['components_using_data'].append(analysis)
                print(f"  ✅ Uses data provider")

                if analysis['data_hooks_used']:
                    print(f"  🎣 Hooks: {', '.join(analysis['data_hooks_used'])}")

                if analysis['data_fields_accessed']:
                    print(f"  📊 Data fields: {', '.join(analysis['data_fields_accessed'])}")

                if analysis['has_use_case_switching']:
                    print(f"  🔄 Has switching capability")
                    self.audit_results['switching_test_components'].append(analysis)

                if analysis['potential_switching_issues']:
                    print(f"  ⚠️  Issues: {', '.join(analysis['potential_switching_issues'])}")
                    self.audit_results['potential_issues'].extend([
                        f"{analysis['file']}: {issue}"
                        for issue in analysis['potential_switching_issues']
                    ])

            else:
                self.audit_results['components_not_using_data'].append(analysis)
                print(f"  📄 Static component (no data dependency)")

    def generate_switching_test_report(self):
        """Generate a report of components that should change when switching"""
        print(f"\n🧪 Data Switching Test Report")
        print("=" * 60)

        data_using_components = self.audit_results['components_using_data']

        print(f"📊 **Data-Dependent Components**: {len(data_using_components)}")

        critical_components = []

        for comp in data_using_components:
            if comp['data_fields_accessed']:
                critical_components.append(comp)

        print(f"🎯 **Critical Test Components**: {len(critical_components)}")
        print("\nThese components MUST show different data when switching:")

        for comp in critical_components:
            print(f"\n📄 {comp['file']}")
            print(f"   🔗 Data fields: {', '.join(comp['data_fields_accessed'])}")
            print(f"   🎣 Hooks: {', '.join(comp['data_hooks_used'])}")

            if comp['has_use_case_switching']:
                print(f"   🔄 Has switching UI")

            if comp['potential_switching_issues']:
                print(f"   ⚠️  Potential issues: {', '.join(comp['potential_switching_issues'])}")

        # Components with switching capability
        switching_components = self.audit_results['switching_test_components']
        print(f"\n🔄 **Components with Use Case Switching**: {len(switching_components)}")

        for comp in switching_components:
            print(f"  • {comp['file']}")

        return critical_components

    def generate_test_checklist(self, critical_components):
        """Generate a checklist for manual testing"""
        print(f"\n✅ Manual Testing Checklist")
        print("=" * 60)

        print("For EACH use case switch, verify these components update:")

        for i, comp in enumerate(critical_components, 1):
            print(f"\n{i}. **{comp['file']}**")

            for field in comp['data_fields_accessed']:
                if field == 'agents':
                    print(f"   □ Agent count/list changes")
                elif field == 'rubrics':
                    print(f"   □ Rubric count/content changes")
                elif field == 'requirements':
                    print(f"   □ Requirements count/list changes")
                elif field == 'workflow':
                    print(f"   □ Workflow stages/steps change")
                elif field == 'businessMetrics':
                    print(f"   □ Business metrics update")
                elif field == 'metadata':
                    print(f"   □ Metadata (title, description, icon) changes")
                else:
                    print(f"   □ {field} data updates")

        print(f"\n🔧 **Testing Process**:")
        print(f"1. Start with demo-medical use case")
        print(f"2. Note the data in each component above")
        print(f"3. Switch to demo-financial")
        print(f"4. Verify ALL checked items have changed")
        print(f"5. Switch to a guideline dataset")
        print(f"6. Verify data updates again")
        print(f"7. Test switching between different guideline datasets")

    def run_full_audit(self):
        """Run the complete component data audit"""
        self.audit_all_components()
        critical_components = self.generate_switching_test_report()
        self.generate_test_checklist(critical_components)

        # Summary
        print(f"\n📈 **Audit Summary**")
        print("=" * 30)
        print(f"Total components: {len(self.audit_results['components_using_data']) + len(self.audit_results['components_not_using_data'])}")
        print(f"Data-dependent: {len(self.audit_results['components_using_data'])}")
        print(f"Critical for switching: {len([c for c in self.audit_results['components_using_data'] if c['data_fields_accessed']])}")
        print(f"With switching UI: {len(self.audit_results['switching_test_components'])}")
        print(f"Potential issues: {len(self.audit_results['potential_issues'])}")

        if self.audit_results['potential_issues']:
            print(f"\n⚠️  **Issues to Address**:")
            for issue in self.audit_results['potential_issues']:
                print(f"  • {issue}")

def main():
    frontend_path = "/home/anishehta/agenticquality/frontend-main-new"
    auditor = ComponentDataAuditor(frontend_path)
    auditor.run_full_audit()

if __name__ == "__main__":
    main()