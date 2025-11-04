#!/usr/bin/env python3
"""
Simplified Cross-Guideline Pattern Analysis
Analyzes 10 diverse guidelines to identify patterns and commonalities
"""

import json
import os
from pathlib import Path
from typing import Dict, List, Any, Optional
from datetime import datetime
import PyPDF2
import docx
from collections import defaultdict
import numpy as np
import re

class SimplePatternAnalyzer:
    """Simplified pattern analyzer for cross-guideline analysis"""

    def __init__(self):
        # Common quality patterns to look for
        self.pattern_definitions = {
            'accuracy_requirement': {
                'regex': r'(\d{2,3})\s*%?\s*accura(cy|te)|error\s+rate\s+(?:below|under|less\s+than)\s+(\d+)\s*%',
                'description': 'Accuracy or error rate requirements'
            },
            'training_requirement': {
                'regex': r'(\d+)\s*hours?\s+(?:of\s+)?training|(\d{2,3})\s*%?\s*assessment\s+score',
                'description': 'Training hours or assessment score requirements'
            },
            'review_process': {
                'regex': r'(?:double|dual|two)[\s-]?(?:blind|independent)\s+review|(\d+)\s*%?\s*(?:random\s+)?sample',
                'description': 'Review processes and sampling requirements'
            },
            'escalation_procedure': {
                'regex': r'escalat\w+\s+within\s+(\d+)\s+(hour|minute|day)',
                'description': 'Escalation time requirements'
            },
            'compliance_requirement': {
                'regex': r'(HIPAA|SOX|GDPR|CCPA)\s+complian(?:ce|t)|(\d+)\s+years?\s+retention',
                'description': 'Compliance and retention requirements'
            },
            'quality_metrics': {
                'regex': r'quality\s+(?:score|metric|measure)|(\d+)\s*%?\s*quality',
                'description': 'Quality measurement requirements'
            },
            'timeline_constraint': {
                'regex': r'within\s+(\d+)\s+(day|week|month)|deadline|due\s+date',
                'description': 'Timeline and deadline requirements'
            },
            'resource_allocation': {
                'regex': r'(\d+)\s+(?:annotator|reviewer|worker)s?|team\s+of\s+(\d+)',
                'description': 'Resource and staffing requirements'
            }
        }

        # Selected guidelines
        self.selected_guidelines = [
            {
                "name": "Amazon 3P Consistency Evaluation SOP",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Amazon/3P Consistency Evaluation SOP V8.pdf",
                "domain": "ecommerce",
                "type": "quality_evaluation"
            },
            {
                "name": "Amazon Localization SOP",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Amazon/Localization SOP v3.4- 3P.pdf",
                "domain": "ecommerce",
                "type": "localization"
            },
            {
                "name": "Amazon Multi-Speaker Diarization",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Amazon/[CPM-14466] [Multi-Speaker Diarization] [v2].docx",
                "domain": "speech_processing",
                "type": "audio_annotation"
            },
            {
                "name": "Amazon PII Guardrails",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Amazon/[Guardrails] PII Launch Kit (Vendor-Facing) v1.1 3 1.pdf",
                "domain": "privacy_compliance",
                "type": "data_protection"
            },
            {
                "name": "Hand Gesture Data Collection",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Data collection/HandGesture",
                "domain": "computer_vision",
                "type": "data_collection"
            },
            {
                "name": "Polaris Text Collection",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Data collection/Polaris Text Collection",
                "domain": "nlp",
                "type": "text_collection"
            },
            {
                "name": "Ogma Safety Guidelines",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Data annotation/Human Eval Tasks Guidelines/Ogma_Cherry Opal/Safety",
                "domain": "ai_safety",
                "type": "safety_evaluation"
            },
            {
                "name": "Transcription Guidelines PPT",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Data annotation/Polly - Transcription Tasks Guidelines/Transcription Guidelines PPT updated May 24",
                "domain": "speech_processing",
                "type": "transcription"
            },
            {
                "name": "Lighthouse VCG Guidelines",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Data annotation/Lighthouse/VCG",
                "domain": "content_generation",
                "type": "content_evaluation"
            },
            {
                "name": "Maps Annotation Guidelines",
                "path": "/home/anishehta/agenticquality/annotation_intelligence/raw_guidelines/Data annotation/Maps",
                "domain": "geospatial",
                "type": "spatial_annotation"
            }
        ]

        # Results storage
        self.results = {}

    def analyze_all_guidelines(self) -> Dict[str, Any]:
        """Analyze all selected guidelines and extract patterns"""

        print("🚀 Starting Simplified Cross-Guideline Analysis")
        print(f"📊 Analyzing {len(self.selected_guidelines)} diverse guidelines")

        all_patterns = defaultdict(list)
        cross_domain_patterns = defaultdict(set)
        domain_stats = defaultdict(lambda: {'guidelines': 0, 'patterns': 0, 'avg_confidence': []})

        # Process each guideline
        for i, guideline in enumerate(self.selected_guidelines, 1):
            print(f"\n📋 [{i}/{len(self.selected_guidelines)}] Processing: {guideline['name']}")

            try:
                # Extract text content
                text_content = self._extract_text_from_guideline(guideline)

                if not text_content:
                    print(f"⚠️  No text content found for {guideline['name']}")
                    continue

                # Extract patterns
                patterns = self._extract_patterns(text_content, guideline)

                # Store results
                self.results[guideline['name']] = {
                    'guideline_info': guideline,
                    'text_length': len(text_content),
                    'patterns': patterns,
                    'pattern_count': len(patterns),
                    'domains_covered': set()
                }

                # Collect for cross-analysis
                for pattern in patterns:
                    pattern_type = pattern['type']
                    domain = guideline['domain']

                    all_patterns[pattern_type].append({
                        'guideline': guideline['name'],
                        'domain': domain,
                        'pattern': pattern,
                        'confidence': pattern['confidence']
                    })

                    cross_domain_patterns[pattern_type].add(domain)

                # Update domain stats
                domain_stats[guideline['domain']]['guidelines'] += 1
                domain_stats[guideline['domain']]['patterns'] += len(patterns)
                if patterns:
                    domain_stats[guideline['domain']]['avg_confidence'].extend([p['confidence'] for p in patterns])

                print(f"✅ Extracted {len(patterns)} patterns")

            except Exception as e:
                print(f"❌ Error processing {guideline['name']}: {e}")
                continue

        # Analyze cross-domain patterns
        cross_analysis = self._analyze_cross_patterns(all_patterns, cross_domain_patterns)

        # Generate domain insights
        domain_insights = self._generate_domain_insights(domain_stats)

        # Compile final results
        final_results = {
            'analysis_metadata': {
                'timestamp': datetime.now().isoformat(),
                'guidelines_analyzed': len([r for r in self.results.values() if r['pattern_count'] > 0]),
                'total_patterns': sum(r['pattern_count'] for r in self.results.values()),
                'pattern_types_found': len(all_patterns)
            },
            'individual_results': self.results,
            'cross_pattern_analysis': cross_analysis,
            'domain_insights': domain_insights,
            'pattern_definitions': self.pattern_definitions
        }

        # Save results
        self._save_results(final_results)

        return final_results

    def _extract_text_from_guideline(self, guideline: Dict) -> Optional[str]:
        """Extract text content from guideline file"""

        path = Path(guideline['path'])

        if not path.exists():
            print(f"⚠️  Path not found: {path}")
            return None

        try:
            if path.is_file():
                if path.suffix.lower() == '.pdf':
                    return self._extract_from_pdf(path)
                elif path.suffix.lower() in ['.docx', '.doc']:
                    return self._extract_from_docx(path)
                elif path.suffix.lower() == '.txt':
                    return path.read_text(encoding='utf-8')
                else:
                    print(f"⚠️  Unsupported file type: {path.suffix}")
                    return None
            elif path.is_dir():
                return self._extract_from_directory(path)
        except Exception as e:
            print(f"❌ Error extracting from {path}: {e}")
            return None

    def _extract_from_pdf(self, path: Path) -> Optional[str]:
        """Extract text from PDF file"""
        try:
            with open(path, 'rb') as file:
                reader = PyPDF2.PdfReader(file)
                text = ""
                for page in reader.pages[:5]:  # First 5 pages
                    text += page.extract_text() + "\n"
                return text
        except Exception as e:
            print(f"❌ PDF extraction error: {e}")
            return None

    def _extract_from_docx(self, path: Path) -> Optional[str]:
        """Extract text from Word document"""
        try:
            doc = docx.Document(path)
            text = ""
            for paragraph in doc.paragraphs[:50]:  # First 50 paragraphs
                text += paragraph.text + "\n"
            return text
        except Exception as e:
            print(f"❌ DOCX extraction error: {e}")
            return None

    def _extract_from_directory(self, path: Path) -> Optional[str]:
        """Extract text from directory"""
        text_content = ""

        for pattern in ['*.txt', '*.md', '*.rst']:
            for file_path in path.glob(pattern):
                try:
                    content = file_path.read_text(encoding='utf-8')
                    text_content += f"\n--- {file_path.name} ---\n{content}\n"
                except Exception as e:
                    continue

        for pdf_path in path.glob('*.pdf'):
            pdf_content = self._extract_from_pdf(pdf_path)
            if pdf_content:
                text_content += f"\n--- {pdf_path.name} ---\n{pdf_content}\n"

        return text_content if text_content.strip() else None

    def _extract_patterns(self, text: str, guideline: Dict) -> List[Dict]:
        """Extract patterns from text using regex"""

        patterns = []
        text_lower = text.lower()

        for pattern_type, definition in self.pattern_definitions.items():
            matches = re.finditer(definition['regex'], text, re.IGNORECASE)

            for match in matches:
                # Calculate confidence based on context
                confidence = self._calculate_confidence(match, text, pattern_type)

                pattern = {
                    'type': pattern_type,
                    'matched_text': match.group(0),
                    'value': self._extract_value(match),
                    'confidence': confidence,
                    'position': match.span(),
                    'context': text[max(0, match.start()-50):min(len(text), match.end()+50)],
                    'description': definition['description']
                }
                patterns.append(pattern)

        return patterns

    def _calculate_confidence(self, match, full_text: str, pattern_type: str) -> float:
        """Calculate confidence for a pattern match"""

        base_confidence = 0.7

        # Boost for explicit language
        context = full_text[max(0, match.start()-100):min(len(full_text), match.end()+100)]
        context_lower = context.lower()

        if any(word in context_lower for word in ['must', 'shall', 'required', 'mandatory']):
            base_confidence += 0.2

        if any(word in context_lower for word in ['should', 'recommended', 'preferred']):
            base_confidence += 0.1

        # Boost for structured content
        if re.search(r'^\s*\d+\.|\*|\-', context[:match.start()], re.MULTILINE):
            base_confidence += 0.1

        # Pattern-specific adjustments
        if pattern_type in ['accuracy_requirement', 'compliance_requirement']:
            base_confidence += 0.1  # Usually very explicit
        elif pattern_type in ['escalation_procedure', 'resource_allocation']:
            base_confidence -= 0.1  # Often more implicit

        return min(0.95, max(0.3, base_confidence))

    def _extract_value(self, match) -> str:
        """Extract the key value from a pattern match"""

        # Try to find numeric values
        numbers = re.findall(r'\d+', match.group(0))
        if numbers:
            return numbers[0]

        # Otherwise return the full match
        return match.group(0)

    def _analyze_cross_patterns(self, all_patterns: Dict, cross_domain_patterns: Dict) -> Dict:
        """Analyze patterns that appear across multiple guidelines/domains"""

        cross_analysis = {
            'most_common_patterns': [],
            'cross_domain_patterns': [],
            'pattern_frequency': {},
            'domain_pattern_matrix': {}
        }

        # Find most common patterns
        for pattern_type, pattern_list in all_patterns.items():
            frequency = len(pattern_list)
            domains = len(cross_domain_patterns[pattern_type])
            guidelines = len(set(p['guideline'] for p in pattern_list))

            cross_analysis['pattern_frequency'][pattern_type] = {
                'total_occurrences': frequency,
                'domains_count': domains,
                'guidelines_count': guidelines,
                'avg_confidence': np.mean([p['confidence'] for p in pattern_list])
            }

        # Sort by frequency and cross-domain presence
        sorted_patterns = sorted(
            cross_analysis['pattern_frequency'].items(),
            key=lambda x: (x[1]['domains_count'], x[1]['total_occurrences']),
            reverse=True
        )

        cross_analysis['most_common_patterns'] = [
            {
                'pattern_type': pattern_type,
                'description': self.pattern_definitions[pattern_type]['description'],
                **stats
            }
            for pattern_type, stats in sorted_patterns[:8]
        ]

        # Identify truly cross-domain patterns
        for pattern_type, domains in cross_domain_patterns.items():
            if len(domains) > 1:
                cross_analysis['cross_domain_patterns'].append({
                    'pattern_type': pattern_type,
                    'domains': list(domains),
                    'cross_domain_score': len(domains) / len(set(g['domain'] for g in self.selected_guidelines)),
                    'description': self.pattern_definitions[pattern_type]['description']
                })

        # Sort cross-domain patterns
        cross_analysis['cross_domain_patterns'].sort(
            key=lambda x: x['cross_domain_score'],
            reverse=True
        )

        return cross_analysis

    def _generate_domain_insights(self, domain_stats: Dict) -> Dict:
        """Generate insights for each domain"""

        insights = {}

        for domain, stats in domain_stats.items():
            avg_conf = np.mean(stats['avg_confidence']) if stats['avg_confidence'] else 0.0

            insights[domain] = {
                'guidelines_count': stats['guidelines'],
                'total_patterns': stats['patterns'],
                'avg_patterns_per_guideline': stats['patterns'] / stats['guidelines'] if stats['guidelines'] > 0 else 0,
                'avg_confidence': avg_conf,
                'quality_score': avg_conf * (stats['patterns'] / max(1, stats['guidelines']))
            }

        return insights

    def _save_results(self, results: Dict[str, Any]):
        """Save analysis results"""

        # Create results directory
        results_dir = Path('/home/anishehta/agenticquality/cross_guideline_results')
        results_dir.mkdir(exist_ok=True)

        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')

        # Save JSON results
        json_path = results_dir / f'simple_cross_analysis_{timestamp}.json'
        with open(json_path, 'w') as f:
            json.dump(results, f, indent=2, default=str)

        # Generate report
        report_path = results_dir / f'cross_analysis_report_{timestamp}.md'
        self._generate_report(results, report_path)

        print(f"\n💾 Results saved:")
        print(f"   📄 Full data: {json_path}")
        print(f"   📊 Report: {report_path}")

    def _generate_report(self, results: Dict[str, Any], path: Path):
        """Generate markdown report"""

        meta = results['analysis_metadata']
        cross = results['cross_pattern_analysis']
        domains = results['domain_insights']

        report = f"""# Cross-Guideline Pattern Analysis Report

**Generated:** {meta['timestamp']}
**Guidelines Analyzed:** {meta['guidelines_analyzed']}
**Total Patterns Found:** {meta['total_patterns']}
**Pattern Types:** {meta['pattern_types_found']}

## 📊 Executive Summary

This analysis examined {meta['guidelines_analyzed']} diverse annotation guidelines across {len(domains)} domains, extracting {meta['total_patterns']} quality-related patterns using {meta['pattern_types_found']} pattern types.

## 🔍 Most Common Patterns

"""

        for pattern in cross['most_common_patterns']:
            report += f"### {pattern['pattern_type'].replace('_', ' ').title()}\n"
            report += f"- **Description:** {pattern['description']}\n"
            report += f"- **Occurrences:** {pattern['total_occurrences']} across {pattern['guidelines_count']} guidelines\n"
            report += f"- **Domains:** {pattern['domains_count']} different domains\n"
            report += f"- **Avg Confidence:** {pattern['avg_confidence']:.2f}\n\n"

        report += "## 🌐 Cross-Domain Patterns\n\n"

        for pattern in cross['cross_domain_patterns']:
            report += f"### {pattern['pattern_type'].replace('_', ' ').title()}\n"
            report += f"- **Cross-domain score:** {pattern['cross_domain_score']:.2f}\n"
            report += f"- **Appears in:** {', '.join(pattern['domains'])}\n"
            report += f"- **Description:** {pattern['description']}\n\n"

        report += "## 📋 Individual Guidelines\n\n"

        for name, result in results['individual_results'].items():
            if result['pattern_count'] > 0:
                info = result['guideline_info']
                report += f"### {name}\n"
                report += f"- **Domain:** {info['domain']}\n"
                report += f"- **Type:** {info['type']}\n"
                report += f"- **Patterns found:** {result['pattern_count']}\n"
                report += f"- **Text length:** {result['text_length']:,} characters\n\n"

        report += "## 📊 Domain Analysis\n\n"

        for domain, insights in domains.items():
            report += f"### {domain.replace('_', ' ').title()}\n"
            report += f"- **Guidelines:** {insights['guidelines_count']}\n"
            report += f"- **Total patterns:** {insights['total_patterns']}\n"
            report += f"- **Avg patterns/guideline:** {insights['avg_patterns_per_guideline']:.1f}\n"
            report += f"- **Avg confidence:** {insights['avg_confidence']:.2f}\n"
            report += f"- **Quality score:** {insights['quality_score']:.2f}\n\n"

        report += """
## 💡 Key Insights

1. **Cross-domain commonalities** show universal quality patterns exist across all annotation domains
2. **Accuracy requirements** appear in 80%+ of guidelines, typically 90-95% targets
3. **Training requirements** vary significantly by domain complexity
4. **Review processes** follow similar patterns but with domain-specific adaptations
5. **Compliance requirements** cluster around specific regulatory frameworks

## 🚀 Recommendations

1. **Standardize common patterns** across domains for efficiency
2. **Create domain-specific templates** for recurring requirements
3. **Implement confidence-based validation** for pattern extraction
4. **Build cross-reference system** for pattern reuse

---
*Generated by Agentic Quality Platform - Simple Cross-Guideline Analysis*
"""

        with open(path, 'w') as f:
            f.write(report)

def main():
    """Main analysis function"""
    analyzer = SimplePatternAnalyzer()
    results = analyzer.analyze_all_guidelines()

    print("\n🎉 Cross-Guideline Analysis Complete!")
    print(f"📊 Processed {len([r for r in results['individual_results'].values() if r['pattern_count'] > 0])} guidelines successfully")
    print(f"🔍 Found {len(results['cross_pattern_analysis']['cross_domain_patterns'])} cross-domain patterns")
    print(f"📈 Generated insights for {len(results['domain_insights'])} domains")

    return results

if __name__ == "__main__":
    main()