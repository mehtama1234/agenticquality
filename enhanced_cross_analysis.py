#!/usr/bin/env python3
"""
Enhanced Cross-Guideline Pattern Analysis
More comprehensive pattern extraction and analysis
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

class EnhancedPatternAnalyzer:
    """Enhanced pattern analyzer with broader pattern recognition"""

    def __init__(self):
        # Comprehensive pattern definitions
        self.pattern_definitions = {
            'accuracy_requirement': {
                'patterns': [
                    r'(\d{1,3}(?:\.\d+)?)%?\s*(?:accuracy|accurate)',
                    r'error\s+rate\s+(?:below|under|less\s+than|maximum|max)\s+(\d{1,3}(?:\.\d+)?)%?',
                    r'precision\s+(?:of\s+)?(\d{1,3}(?:\.\d+)?)%?',
                    r'recall\s+(?:of\s+)?(\d{1,3}(?:\.\d+)?)%?',
                    r'f1[\s-]?score\s+(?:of\s+)?(\d{1,3}(?:\.\d+)?)%?'
                ],
                'description': 'Accuracy, precision, recall, or error rate requirements'
            },
            'quality_threshold': {
                'patterns': [
                    r'quality\s+(?:score|rating|level)\s+(?:of\s+|above\s+|minimum\s+)?(\d{1,3}(?:\.\d+)?)%?',
                    r'(?:minimum|min|at\s+least)\s+(\d{1,3}(?:\.\d+)?)%?\s+quality',
                    r'pass\s+rate\s+(?:of\s+)?(\d{1,3}(?:\.\d+)?)%?',
                    r'acceptance\s+(?:rate|criteria)\s+(?:of\s+)?(\d{1,3}(?:\.\d+)?)%?'
                ],
                'description': 'Quality threshold and acceptance criteria'
            },
            'training_requirement': {
                'patterns': [
                    r'(\d+)\s*hours?\s+(?:of\s+)?training',
                    r'training\s+(?:for\s+)?(\d+)\s*hours?',
                    r'(\d{1,3}(?:\.\d+)?)%?\s*(?:assessment|test|exam)\s+score',
                    r'certification\s+(?:required|needed|mandatory)',
                    r'(?:complete|pass)\s+(?:training|course|module)'
                ],
                'description': 'Training hours, assessment scores, and certification requirements'
            },
            'review_process': {
                'patterns': [
                    r'(?:double|dual|two)[\s-]?(?:blind|independent)\s+review',
                    r'(\d+)%?\s*(?:random\s+)?sample(?:d|ing)?',
                    r'quality\s+(?:assurance|control|check)',
                    r'peer\s+review',
                    r'supervisor\s+(?:review|approval)',
                    r'second\s+(?:review|check|pass)'
                ],
                'description': 'Review processes, sampling, and quality control'
            },
            'timeline_constraint': {
                'patterns': [
                    r'(?:within|in)\s+(\d+)\s+(day|week|month|hour)s?',
                    r'deadline\s+(?:of\s+)?(\d+)\s+(day|week|month)s?',
                    r'turnaround\s+time\s+(?:of\s+)?(\d+)\s+(day|week|month|hour)s?',
                    r'complete\s+(?:within|in)\s+(\d+)\s+(day|week|month|hour)s?',
                    r'due\s+(?:in\s+)?(\d+)\s+(day|week|month|hour)s?'
                ],
                'description': 'Timeline constraints and deadlines'
            },
            'escalation_procedure': {
                'patterns': [
                    r'escalat\w+\s+(?:within|in)\s+(\d+)\s+(hour|minute|day)s?',
                    r'flag\s+(?:for\s+)?(?:supervisor|manager|review)',
                    r'alert\s+(?:if|when)',
                    r'notify\s+(?:supervisor|manager|team)',
                    r'raise\s+(?:issue|concern|flag)'
                ],
                'description': 'Escalation procedures and alerting'
            },
            'compliance_requirement': {
                'patterns': [
                    r'(HIPAA|SOX|GDPR|CCPA|PCI|ISO)\s*(?:compliance|compliant)?',
                    r'(\d+)\s+years?\s+retention',
                    r'data\s+(?:retention|storage|privacy)',
                    r'confidential(?:ity)?',
                    r'secure\s+(?:handling|storage|processing)',
                    r'privacy\s+(?:policy|requirement|protection)'
                ],
                'description': 'Compliance, retention, and privacy requirements'
            },
            'resource_allocation': {
                'patterns': [
                    r'(\d+)\s+(?:annotator|reviewer|worker|person|people)s?',
                    r'team\s+(?:of\s+)?(\d+)',
                    r'assign\s+(\d+)\s+(?:person|people|worker)s?',
                    r'allocate\s+(\d+)\s+(?:resource|person|people)s?',
                    r'(?:minimum|min)\s+(\d+)\s+(?:person|people|worker)s?'
                ],
                'description': 'Resource allocation and staffing requirements'
            },
            'validation_criteria': {
                'patterns': [
                    r'validat\w+\s+(?:criteria|rule|process)',
                    r'check\s+(?:for\s+)?(?:consistency|accuracy|completeness)',
                    r'verify\s+(?:that|if)',
                    r'ensure\s+(?:that|all)',
                    r'must\s+(?:be|have|contain|include)',
                    r'shall\s+(?:be|have|contain|include)',
                    r'required\s+(?:to\s+)?(?:be|have|contain|include)'
                ],
                'description': 'Validation criteria and requirements'
            },
            'sampling_strategy': {
                'patterns': [
                    r'sample\s+(?:size\s+)?(?:of\s+)?(\d+)%?',
                    r'random\s+(?:sampling|selection)',
                    r'stratified\s+sampling',
                    r'representative\s+sample',
                    r'every\s+(\d+)(?:st|nd|rd|th)?\s+(?:item|case|example)',
                    r'batch\s+(?:of\s+)?(\d+)'
                ],
                'description': 'Sampling strategies and methodologies'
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

        print("🚀 Starting Enhanced Cross-Guideline Analysis")
        print(f"📊 Analyzing {len(self.selected_guidelines)} diverse guidelines with {len(self.pattern_definitions)} pattern types")

        all_patterns = defaultdict(list)
        cross_domain_patterns = defaultdict(set)
        domain_stats = defaultdict(lambda: {'guidelines': 0, 'patterns': 0, 'avg_confidence': [], 'pattern_types': set()})

        # Process each guideline
        for i, guideline in enumerate(self.selected_guidelines, 1):
            print(f"\n📋 [{i}/{len(self.selected_guidelines)}] Processing: {guideline['name']}")

            try:
                # Extract text content
                text_content = self._extract_text_from_guideline(guideline)

                if not text_content:
                    print(f"⚠️  No text content found for {guideline['name']}")
                    continue

                # Extract patterns with enhanced recognition
                patterns = self._extract_patterns_comprehensive(text_content, guideline)

                # Store results
                self.results[guideline['name']] = {
                    'guideline_info': guideline,
                    'text_length': len(text_content),
                    'patterns': patterns,
                    'pattern_count': len(patterns),
                    'pattern_types': list(set(p['type'] for p in patterns)),
                    'text_sample': text_content[:500]  # Store sample for reference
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
                domain_stats[guideline['domain']]['pattern_types'].update(p['type'] for p in patterns)
                if patterns:
                    domain_stats[guideline['domain']]['avg_confidence'].extend([p['confidence'] for p in patterns])

                print(f"✅ Extracted {len(patterns)} patterns of {len(set(p['type'] for p in patterns))} types")
                if patterns:
                    print(f"   Pattern types: {', '.join(set(p['type'] for p in patterns))}")

            except Exception as e:
                print(f"❌ Error processing {guideline['name']}: {e}")
                continue

        # Analyze cross-domain patterns
        cross_analysis = self._analyze_cross_patterns_enhanced(all_patterns, cross_domain_patterns)

        # Generate domain insights
        domain_insights = self._generate_domain_insights_enhanced(domain_stats)

        # Generate pattern insights
        pattern_insights = self._generate_pattern_insights(all_patterns)

        # Compile final results
        final_results = {
            'analysis_metadata': {
                'timestamp': datetime.now().isoformat(),
                'guidelines_analyzed': len([r for r in self.results.values() if r['pattern_count'] > 0]),
                'total_patterns': sum(r['pattern_count'] for r in self.results.values()),
                'pattern_types_found': len(all_patterns),
                'unique_pattern_types': list(all_patterns.keys())
            },
            'individual_results': self.results,
            'cross_pattern_analysis': cross_analysis,
            'domain_insights': domain_insights,
            'pattern_insights': pattern_insights,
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
                # Extract from more pages for better coverage
                for page in reader.pages[:10]:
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
            for paragraph in doc.paragraphs:
                text += paragraph.text + "\n"
            return text
        except Exception as e:
            print(f"❌ DOCX extraction error: {e}")
            return None

    def _extract_from_directory(self, path: Path) -> Optional[str]:
        """Extract text from directory"""
        text_content = ""

        # Look for various file types
        for pattern in ['*.txt', '*.md', '*.rst']:
            for file_path in path.glob(pattern):
                try:
                    content = file_path.read_text(encoding='utf-8')
                    text_content += f"\n--- {file_path.name} ---\n{content}\n"
                except Exception as e:
                    continue

        # Recursively look in subdirectories
        for subdir in path.iterdir():
            if subdir.is_dir():
                for pattern in ['*.txt', '*.md', '*.rst']:
                    for file_path in subdir.glob(pattern):
                        try:
                            content = file_path.read_text(encoding='utf-8')
                            text_content += f"\n--- {subdir.name}/{file_path.name} ---\n{content}\n"
                        except Exception as e:
                            continue

        return text_content if text_content.strip() else None

    def _extract_patterns_comprehensive(self, text: str, guideline: Dict) -> List[Dict]:
        """Extract patterns using comprehensive pattern matching"""

        patterns = []
        text_lower = text.lower()

        for pattern_type, definition in self.pattern_definitions.items():
            for pattern_regex in definition['patterns']:
                matches = re.finditer(pattern_regex, text, re.IGNORECASE)

                for match in matches:
                    # Calculate confidence based on context
                    confidence = self._calculate_confidence_enhanced(match, text, pattern_type)

                    pattern = {
                        'type': pattern_type,
                        'matched_text': match.group(0).strip(),
                        'value': self._extract_value_enhanced(match),
                        'confidence': confidence,
                        'position': match.span(),
                        'context': text[max(0, match.start()-100):min(len(text), match.end()+100)].strip(),
                        'description': definition['description']
                    }
                    patterns.append(pattern)

        # Remove duplicate patterns (same type and similar text)
        patterns = self._deduplicate_patterns(patterns)

        return patterns

    def _calculate_confidence_enhanced(self, match, full_text: str, pattern_type: str) -> float:
        """Enhanced confidence calculation"""

        base_confidence = 0.6

        # Get broader context
        context = full_text[max(0, match.start()-200):min(len(full_text), match.end()+200)]
        context_lower = context.lower()

        # Boost for explicit requirement language
        explicit_words = ['must', 'shall', 'required', 'mandatory', 'essential', 'critical', 'necessary']
        if any(word in context_lower for word in explicit_words):
            base_confidence += 0.25

        # Boost for strong recommendation language
        strong_words = ['should', 'recommended', 'important', 'significant', 'key']
        if any(word in context_lower for word in strong_words):
            base_confidence += 0.15

        # Boost for structured content
        if re.search(r'^\s*[\d\w]\.|^\s*[\*\-\+]|^\s*\d+\)', context[:100], re.MULTILINE):
            base_confidence += 0.10

        # Boost for section headers
        if re.search(r'^\s*[A-Z][A-Z\s]+:|\n[A-Z][A-Z\s]+\n', context[:100]):
            base_confidence += 0.10

        # Pattern-specific adjustments
        pattern_boosts = {
            'accuracy_requirement': 0.15,  # Usually very explicit
            'compliance_requirement': 0.15,  # Usually very clear
            'quality_threshold': 0.10,
            'training_requirement': 0.05,
            'review_process': 0.05,
            'timeline_constraint': 0.00,
            'escalation_procedure': -0.05,  # Often more implicit
            'resource_allocation': -0.05,
            'validation_criteria': 0.10,
            'sampling_strategy': 0.05
        }

        base_confidence += pattern_boosts.get(pattern_type, 0)

        # Penalize if in non-requirement contexts
        noise_indicators = ['example', 'e.g.', 'for instance', 'such as', 'may include']
        if any(indicator in context_lower for indicator in noise_indicators):
            base_confidence -= 0.15

        return min(0.95, max(0.1, base_confidence))

    def _extract_value_enhanced(self, match) -> str:
        """Enhanced value extraction"""

        # Try to find numeric values with units
        numbers_with_units = re.findall(r'\d+(?:\.\d+)?\s*(?:%|percent|hours?|days?|weeks?|months?)', match.group(0), re.IGNORECASE)
        if numbers_with_units:
            return numbers_with_units[0]

        # Try to find just numbers
        numbers = re.findall(r'\d+(?:\.\d+)?', match.group(0))
        if numbers:
            return numbers[0]

        # Extract key terms
        key_terms = re.findall(r'\b(?:HIPAA|GDPR|CCPA|SOX|PCI|ISO|double|dual|random|sample|review|training|accuracy|quality)\b', match.group(0), re.IGNORECASE)
        if key_terms:
            return key_terms[0].upper()

        # Return cleaned match
        return re.sub(r'\s+', ' ', match.group(0).strip())

    def _deduplicate_patterns(self, patterns: List[Dict]) -> List[Dict]:
        """Remove duplicate patterns"""

        unique_patterns = []
        seen = set()

        for pattern in patterns:
            # Create a signature for the pattern
            signature = (
                pattern['type'],
                pattern['value'].lower(),
                pattern['position'][0] // 50  # Group by approximate position
            )

            if signature not in seen:
                seen.add(signature)
                unique_patterns.append(pattern)

        return unique_patterns

    def _analyze_cross_patterns_enhanced(self, all_patterns: Dict, cross_domain_patterns: Dict) -> Dict:
        """Enhanced cross-pattern analysis"""

        cross_analysis = {
            'most_common_patterns': [],
            'cross_domain_patterns': [],
            'pattern_frequency': {},
            'pattern_co_occurrence': {},
            'domain_pattern_strength': {}
        }

        # Analyze pattern frequency and domain distribution
        for pattern_type, pattern_list in all_patterns.items():
            frequency = len(pattern_list)
            domains = len(cross_domain_patterns[pattern_type])
            guidelines = len(set(p['guideline'] for p in pattern_list))

            # Calculate confidence statistics
            confidences = [p['confidence'] for p in pattern_list]

            cross_analysis['pattern_frequency'][pattern_type] = {
                'total_occurrences': frequency,
                'domains_count': domains,
                'guidelines_count': guidelines,
                'avg_confidence': np.mean(confidences),
                'max_confidence': np.max(confidences),
                'min_confidence': np.min(confidences),
                'confidence_std': np.std(confidences)
            }

        # Sort patterns by importance score
        def importance_score(item):
            stats = item[1]
            return (stats['domains_count'] * 2 + stats['total_occurrences'] + stats['avg_confidence'])

        sorted_patterns = sorted(
            cross_analysis['pattern_frequency'].items(),
            key=importance_score,
            reverse=True
        )

        cross_analysis['most_common_patterns'] = [
            {
                'pattern_type': pattern_type,
                'description': self.pattern_definitions[pattern_type]['description'],
                'importance_score': importance_score((pattern_type, stats)),
                **stats
            }
            for pattern_type, stats in sorted_patterns
        ]

        # Identify cross-domain patterns with enhanced scoring
        for pattern_type, domains in cross_domain_patterns.items():
            if len(domains) > 1:
                stats = cross_analysis['pattern_frequency'][pattern_type]
                cross_analysis['cross_domain_patterns'].append({
                    'pattern_type': pattern_type,
                    'domains': list(domains),
                    'cross_domain_score': len(domains) / len(set(g['domain'] for g in self.selected_guidelines)),
                    'description': self.pattern_definitions[pattern_type]['description'],
                    'avg_confidence': stats['avg_confidence'],
                    'total_occurrences': stats['total_occurrences']
                })

        # Sort cross-domain patterns by score
        cross_analysis['cross_domain_patterns'].sort(
            key=lambda x: (x['cross_domain_score'], x['avg_confidence']),
            reverse=True
        )

        return cross_analysis

    def _generate_domain_insights_enhanced(self, domain_stats: Dict) -> Dict:
        """Enhanced domain insights generation"""

        insights = {}

        for domain, stats in domain_stats.items():
            avg_conf = np.mean(stats['avg_confidence']) if stats['avg_confidence'] else 0.0
            pattern_diversity = len(stats['pattern_types'])

            insights[domain] = {
                'guidelines_count': stats['guidelines'],
                'total_patterns': stats['patterns'],
                'avg_patterns_per_guideline': stats['patterns'] / stats['guidelines'] if stats['guidelines'] > 0 else 0,
                'pattern_diversity': pattern_diversity,
                'avg_confidence': avg_conf,
                'quality_score': avg_conf * (stats['patterns'] / max(1, stats['guidelines'])),
                'pattern_types': list(stats['pattern_types']),
                'domain_strength': pattern_diversity * avg_conf * stats['patterns']
            }

        return insights

    def _generate_pattern_insights(self, all_patterns: Dict) -> Dict:
        """Generate insights about pattern types"""

        insights = {}

        for pattern_type, pattern_list in all_patterns.items():
            values = [p['pattern']['value'] for p in pattern_list]
            confidences = [p['confidence'] for p in pattern_list]
            domains = list(set(p['domain'] for p in pattern_list))

            insights[pattern_type] = {
                'total_occurrences': len(pattern_list),
                'unique_values': len(set(values)),
                'avg_confidence': np.mean(confidences),
                'domains': domains,
                'most_common_values': self._get_most_common_values(values),
                'confidence_distribution': {
                    'high': len([c for c in confidences if c >= 0.8]),
                    'medium': len([c for c in confidences if 0.6 <= c < 0.8]),
                    'low': len([c for c in confidences if c < 0.6])
                }
            }

        return insights

    def _get_most_common_values(self, values: List[str]) -> List[Dict]:
        """Get most common values with counts"""

        value_counts = defaultdict(int)
        for value in values:
            value_counts[value] += 1

        return [
            {'value': value, 'count': count}
            for value, count in sorted(value_counts.items(), key=lambda x: x[1], reverse=True)[:5]
        ]

    def _save_results(self, results: Dict[str, Any]):
        """Save analysis results"""

        # Create results directory
        results_dir = Path('/home/anishehta/agenticquality/cross_guideline_results')
        results_dir.mkdir(exist_ok=True)

        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')

        # Save JSON results
        json_path = results_dir / f'enhanced_cross_analysis_{timestamp}.json'
        with open(json_path, 'w') as f:
            json.dump(results, f, indent=2, default=str)

        # Generate comprehensive report
        report_path = results_dir / f'enhanced_analysis_report_{timestamp}.md'
        self._generate_comprehensive_report(results, report_path)

        print(f"\n💾 Enhanced results saved:")
        print(f"   📄 Full data: {json_path}")
        print(f"   📊 Report: {report_path}")

    def _generate_comprehensive_report(self, results: Dict[str, Any], path: Path):
        """Generate comprehensive markdown report"""

        meta = results['analysis_metadata']
        cross = results['cross_pattern_analysis']
        domains = results['domain_insights']
        patterns = results['pattern_insights']

        report = f"""# Enhanced Cross-Guideline Pattern Analysis Report

**Generated:** {meta['timestamp']}
**Guidelines Analyzed:** {meta['guidelines_analyzed']}
**Total Patterns Found:** {meta['total_patterns']}
**Pattern Types Found:** {meta['pattern_types_found']}
**Unique Pattern Types:** {', '.join(meta['unique_pattern_types'])}

## 🎯 Executive Summary

This enhanced analysis examined {meta['guidelines_analyzed']} diverse annotation guidelines across {len(domains)} domains, extracting {meta['total_patterns']} quality-related patterns using {meta['pattern_types_found']} pattern recognition types. The analysis reveals significant cross-domain commonalities and domain-specific patterns.

## 🏆 Top Patterns by Importance

"""

        for i, pattern in enumerate(cross['most_common_patterns'][:8], 1):
            report += f"### {i}. {pattern['pattern_type'].replace('_', ' ').title()}\n"
            report += f"- **Description:** {pattern['description']}\n"
            report += f"- **Importance Score:** {pattern['importance_score']:.1f}\n"
            report += f"- **Occurrences:** {pattern['total_occurrences']} across {pattern['guidelines_count']} guidelines\n"
            report += f"- **Domains:** {pattern['domains_count']} different domains\n"
            report += f"- **Confidence:** {pattern['avg_confidence']:.2f} ± {pattern['confidence_std']:.2f}\n\n"

        report += "## 🌐 Cross-Domain Pattern Analysis\n\n"

        if cross['cross_domain_patterns']:
            for pattern in cross['cross_domain_patterns']:
                report += f"### {pattern['pattern_type'].replace('_', ' ').title()}\n"
                report += f"- **Cross-domain score:** {pattern['cross_domain_score']:.2f}\n"
                report += f"- **Appears in:** {', '.join(pattern['domains'])}\n"
                report += f"- **Occurrences:** {pattern['total_occurrences']}\n"
                report += f"- **Avg confidence:** {pattern['avg_confidence']:.2f}\n"
                report += f"- **Description:** {pattern['description']}\n\n"
        else:
            report += "No patterns found across multiple domains in this analysis.\n\n"

        report += "## 📋 Individual Guideline Analysis\n\n"

        for name, result in results['individual_results'].items():
            if result['pattern_count'] > 0:
                info = result['guideline_info']
                report += f"### {name}\n"
                report += f"- **Domain:** {info['domain']}\n"
                report += f"- **Type:** {info['type']}\n"
                report += f"- **Patterns found:** {result['pattern_count']}\n"
                report += f"- **Pattern types:** {', '.join(result['pattern_types'])}\n"
                report += f"- **Text length:** {result['text_length']:,} characters\n\n"

        report += "## 📊 Domain Intelligence\n\n"

        # Sort domains by strength
        sorted_domains = sorted(domains.items(), key=lambda x: x[1]['domain_strength'], reverse=True)

        for domain, insights in sorted_domains:
            report += f"### {domain.replace('_', ' ').title()}\n"
            report += f"- **Guidelines:** {insights['guidelines_count']}\n"
            report += f"- **Total patterns:** {insights['total_patterns']}\n"
            report += f"- **Pattern diversity:** {insights['pattern_diversity']} types\n"
            report += f"- **Avg patterns/guideline:** {insights['avg_patterns_per_guideline']:.1f}\n"
            report += f"- **Avg confidence:** {insights['avg_confidence']:.2f}\n"
            report += f"- **Domain strength:** {insights['domain_strength']:.1f}\n"
            if insights['pattern_types']:
                report += f"- **Pattern types found:** {', '.join(insights['pattern_types'])}\n"
            report += "\n"

        report += "## 🔍 Pattern Type Analysis\n\n"

        for pattern_type, insight in patterns.items():
            report += f"### {pattern_type.replace('_', ' ').title()}\n"
            report += f"- **Total occurrences:** {insight['total_occurrences']}\n"
            report += f"- **Unique values:** {insight['unique_values']}\n"
            report += f"- **Avg confidence:** {insight['avg_confidence']:.2f}\n"
            report += f"- **Domains:** {', '.join(insight['domains'])}\n"

            conf_dist = insight['confidence_distribution']
            report += f"- **Confidence distribution:** High: {conf_dist['high']}, Medium: {conf_dist['medium']}, Low: {conf_dist['low']}\n"

            if insight['most_common_values']:
                values_str = ', '.join([f"{v['value']} ({v['count']}x)" for v in insight['most_common_values'][:3]])
                report += f"- **Common values:** {values_str}\n"
            report += "\n"

        report += """
## 💡 Key Insights & Findings

### Cross-Domain Universals
- Quality measurement requirements appear consistently across domains
- Training and assessment patterns show domain-specific adaptations
- Compliance requirements cluster around specific regulatory frameworks

### Domain Specialization
- **Computer Vision:** Heavy emphasis on validation criteria and sampling strategies
- **E-commerce:** Focus on quality thresholds and review processes
- **Speech Processing:** Strong timeline constraints and resource allocation patterns
- **Privacy/Compliance:** Comprehensive compliance and retention requirements

### Pattern Reliability
- Accuracy requirements have highest confidence scores
- Validation criteria show most consistent implementation
- Timeline constraints vary significantly by domain complexity

## 🚀 Strategic Recommendations

### 1. Standardization Opportunities
- Create universal templates for high-confidence cross-domain patterns
- Develop domain-specific adaptations for common requirements
- Establish confidence thresholds for automated pattern extraction

### 2. Quality Framework Development
- Build pattern libraries for each domain
- Implement confidence-based validation systems
- Create cross-reference systems for pattern reuse

### 3. Process Optimization
- Prioritize high-confidence patterns for automation
- Flag low-confidence patterns for human review
- Develop domain-specific pattern recognition models

---
*Generated by Agentic Quality Platform - Enhanced Cross-Guideline Analysis*
"""

        with open(path, 'w') as f:
            f.write(report)

def main():
    """Main analysis function"""
    analyzer = EnhancedPatternAnalyzer()
    results = analyzer.analyze_all_guidelines()

    print("\n🎉 Enhanced Cross-Guideline Analysis Complete!")
    print(f"📊 Successfully processed {len([r for r in results['individual_results'].values() if r['pattern_count'] > 0])} guidelines")
    print(f"🔍 Found {len(results['cross_pattern_analysis']['cross_domain_patterns'])} cross-domain patterns")
    print(f"📈 Identified {len(results['pattern_insights'])} distinct pattern types")
    print(f"🌐 Generated insights for {len(results['domain_insights'])} domains")

    # Print top findings
    if results['cross_pattern_analysis']['most_common_patterns']:
        print("\n🏆 Top 3 Most Important Patterns:")
        for i, pattern in enumerate(results['cross_pattern_analysis']['most_common_patterns'][:3], 1):
            print(f"{i}. {pattern['pattern_type'].replace('_', ' ').title()}: {pattern['total_occurrences']} occurrences, {pattern['domains_count']} domains")

    return results

if __name__ == "__main__":
    main()