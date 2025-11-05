"""
Guideline Analyzer
Processes annotation guidelines to extract quality metrics, requirements, and KPIs
"""

import re
import json
import PyPDF2
import pdfplumber
from typing import Dict, List, Optional, Any, Tuple
from dataclasses import dataclass
from pathlib import Path
import logging

@dataclass
class QualityRequirement:
    """Extracted quality requirement from guideline"""
    requirement_id: str
    category: str  # accuracy, consistency, completeness, etc.
    description: str
    threshold: Optional[str] = None
    measurement_method: Optional[str] = None
    source_page: Optional[int] = None
    source_quote: Optional[str] = None

@dataclass
class AnnotationRule:
    """Specific annotation rule or instruction"""
    rule_id: str
    category: str
    rule_text: str
    examples: List[str] = None
    exceptions: List[str] = None
    source_page: Optional[int] = None

@dataclass
class QualityMetric:
    """Quality metric extracted from guideline"""
    metric_name: str
    metric_type: str  # percentage, count, score, etc.
    target_value: Optional[str] = None
    calculation_method: Optional[str] = None
    frequency: Optional[str] = None  # daily, weekly, per batch
    source_page: Optional[int] = None

@dataclass
class GuidelineAnalysis:
    """Complete analysis of a guideline document"""
    guideline_name: str
    file_path: str
    domain: str  # e-commerce, vision, audio, safety, etc.
    total_pages: int
    quality_requirements: List[QualityRequirement]
    annotation_rules: List[AnnotationRule]
    quality_metrics: List[QualityMetric]
    key_terms: Dict[str, int]  # term frequency
    complexity_score: float  # 0-10
    estimated_time_per_task: Optional[str] = None
    required_expertise: List[str] = None
    tools_required: List[str] = None

class GuidelineAnalyzer:
    def __init__(self):
        self.quality_patterns = {
            'accuracy': [
                r'accuracy\s*(?:must\s*be|should\s*be|of)?\s*(\d+\.?\d*)\s*%',
                r'(\d+\.?\d*)\s*%\s*accurate',
                r'error\s*rate\s*(?:less\s*than|below|<)\s*(\d+\.?\d*)\s*%',
                r'precision\s*(?:of|at\s*least)?\s*(\d+\.?\d*)',
                r'correct\s*(?:at\s*least)?\s*(\d+\.?\d*)\s*%'
            ],
            'consistency': [
                r'consistency\s*(?:score|rate)?\s*(?:of|above)?\s*(\d+\.?\d*)',
                r'inter.?rater\s*agreement\s*(?:of|above)?\s*(\d+\.?\d*)',
                r'cohen.?s?\s*kappa\s*(?:of|above)?\s*(\d+\.?\d*)',
                r'agreement\s*(?:rate|score)?\s*(?:of|above)?\s*(\d+\.?\d*)',
                r'consistent\s+(?:with|across)',
                r'maintain\s+consistency'
            ],
            'completeness': [
                r'complete\s*(?:at\s*least)?\s*(\d+\.?\d*)\s*%',
                r'coverage\s*(?:of|above)?\s*(\d+\.?\d*)\s*%',
                r'must\s*annotate\s*(\d+\.?\d*)\s*%',
                r'required\s*fields?\s*(?:completion)?\s*(\d+\.?\d*)\s*%',
                r'all\s+(?:fields|sections|items)\s+must',
                r'complete\s+all'
            ],
            'time': [
                r'complete\s*within\s*(\d+)\s*(minutes?|hours?|seconds?)',
                r'time\s*limit\s*(?:of)?\s*(\d+)\s*(minutes?|hours?|seconds?)',
                r'should\s*take\s*(?:no\s*more\s*than)?\s*(\d+)\s*(minutes?|hours?|seconds?)',
                r'average\s*time\s*(?:of)?\s*(\d+)\s*(minutes?|hours?|seconds?)'
            ],
            'quality': [
                r'quality\s+(?:score|threshold|requirement)',
                r'maintain\s+(?:high\s+)?quality',
                r'quality\s+standards?',
                r'meets?\s+quality',
                r'quality\s+control',
                r'quality\s+assurance'
            ]
        }
        
        self.rule_patterns = [
            r'(?:must|should|shall)\s+([^.!?]+[.!?])',
            r'(?:do\s*not|don\'t|never)\s+([^.!?]+[.!?])',
            r'(?:always|ensure|verify)\s+([^.!?]+[.!?])',
            r'(?:required\s*to|need\s*to)\s+([^.!?]+[.!?])',
            r'(?:annotate|label|mark|tag)\s+([^.!?]+[.!?])'
        ]
        
        self.metric_patterns = {
            'percentage': r'(\w+)\s*(?:rate|percentage|%)\s*(?:of|is)?\s*(\d+\.?\d*)\s*%?',
            'score': r'(\w+)\s*score\s*(?:of|is|above)?\s*(\d+\.?\d*)',
            'count': r'(?:number\s*of|count\s*of)\s*(\w+)\s*(?:is|should\s*be)?\s*(\d+)',
            'ratio': r'(\w+)\s*(?:to|per)\s*(\w+)\s*(?:ratio)?\s*(?:is)?\s*(\d+\.?\d*)'
        }
        
        self.expertise_keywords = {
            'domain': ['medical', 'legal', 'financial', 'technical', 'scientific'],
            'language': ['native', 'fluent', 'bilingual', 'multilingual'],
            'experience': ['expert', 'experienced', 'trained', 'certified', 'qualified']
        }
        
        self.tool_keywords = ['tool', 'software', 'platform', 'interface', 'system', 'application']
        
        logging.basicConfig(level=logging.INFO)
        self.logger = logging.getLogger(__name__)
    
    def analyze_guideline(self, file_path: str) -> GuidelineAnalysis:
        """Analyze a single guideline document"""
        self.logger.info(f"Analyzing guideline: {file_path}")
        
        # Extract text from PDF
        text, total_pages = self.extract_text_from_pdf(file_path)
        
        if not text:
            self.logger.error(f"Failed to extract text from {file_path}")
            return None
        
        # Determine domain
        domain = self.determine_domain(file_path, text)
        
        # Extract quality requirements
        quality_requirements = self.extract_quality_requirements(text)
        
        # Extract annotation rules
        annotation_rules = self.extract_annotation_rules(text)
        
        # Extract quality metrics
        quality_metrics = self.extract_quality_metrics(text)
        
        # Extract key terms
        key_terms = self.extract_key_terms(text)
        
        # Calculate complexity score
        complexity_score = self.calculate_complexity_score(text, annotation_rules)
        
        # Extract time estimates
        estimated_time = self.extract_time_estimates(text)
        
        # Extract required expertise
        required_expertise = self.extract_expertise_requirements(text)
        
        # Extract required tools
        tools_required = self.extract_tool_requirements(text)
        
        return GuidelineAnalysis(
            guideline_name=Path(file_path).stem,
            file_path=file_path,
            domain=domain,
            total_pages=total_pages,
            quality_requirements=quality_requirements,
            annotation_rules=annotation_rules,
            quality_metrics=quality_metrics,
            key_terms=key_terms,
            complexity_score=complexity_score,
            estimated_time_per_task=estimated_time,
            required_expertise=required_expertise,
            tools_required=tools_required
        )
    
    def extract_text_from_pdf(self, file_path: str) -> Tuple[str, int]:
        """Extract text content from PDF file"""
        try:
            text = ""
            total_pages = 0
            
            # Try pdfplumber first (better for complex layouts)
            try:
                with pdfplumber.open(file_path) as pdf:
                    total_pages = len(pdf.pages)
                    for page in pdf.pages:
                        page_text = page.extract_text()
                        if page_text:
                            text += page_text + "\n\n"
            except:
                # Fallback to PyPDF2
                with open(file_path, 'rb') as file:
                    pdf_reader = PyPDF2.PdfReader(file)
                    total_pages = len(pdf_reader.pages)
                    
                    for page_num in range(total_pages):
                        page = pdf_reader.pages[page_num]
                        text += page.extract_text() + "\n\n"
            
            return text, total_pages
            
        except Exception as e:
            self.logger.error(f"Error extracting text from {file_path}: {e}")
            return "", 0
    
    def determine_domain(self, file_path: str, text: str) -> str:
        """Determine the domain of the guideline"""
        file_path_lower = file_path.lower()
        text_lower = text.lower()[:5000]  # Check first 5000 chars
        
        domain_indicators = {
            'e-commerce': ['product', '3p', 'amazon', 'listing', 'relevance', 'consistency', 'marketplace'],
            'vision': ['image', 'gesture', 'hand', 'visual', 'photo', 'video', 'sketch', 'emoji'],
            'audio': ['transcription', 'speech', 'audio', 'voice', 'sound', 'speaker'],
            'safety': ['safety', 'harm', 'toxic', 'inappropriate', 'sensitive', 'guardrail'],
            'text': ['text', 'writing', 'composition', 'language', 'translation', 'localization'],
            'maps': ['maps', 'location', 'poi', 'navigation', 'address']
        }
        
        domain_scores = {}
        for domain, keywords in domain_indicators.items():
            score = sum(1 for keyword in keywords if keyword in file_path_lower or keyword in text_lower)
            if score > 0:
                domain_scores[domain] = score
        
        if domain_scores:
            return max(domain_scores.items(), key=lambda x: x[1])[0]
        return 'general'
    
    def extract_quality_requirements(self, text: str) -> List[QualityRequirement]:
        """Extract quality requirements with thresholds"""
        requirements = []
        requirement_id = 1
        
        # Split text into sentences for better context
        sentences = re.split(r'[.!?]+', text)
        
        for category, patterns in self.quality_patterns.items():
            for pattern in patterns:
                for i, sentence in enumerate(sentences):
                    matches = re.finditer(pattern, sentence, re.IGNORECASE)
                    for match in matches:
                        # Get context (previous and next sentence)
                        context_start = max(0, i-1)
                        context_end = min(len(sentences), i+2)
                        context = ' '.join(sentences[context_start:context_end])
                        
                        threshold = match.group(1) if match.groups() else None
                        
                        # Extract measurement method if mentioned
                        measurement_method = None
                        measurement_keywords = ['measured by', 'calculated as', 'determined by', 'assessed using']
                        for keyword in measurement_keywords:
                            if keyword in context.lower():
                                method_match = re.search(f'{keyword}([^.!?]+)', context, re.IGNORECASE)
                                if method_match:
                                    measurement_method = method_match.group(1).strip()
                        
                        req = QualityRequirement(
                            requirement_id=f"QR-{requirement_id:03d}",
                            category=category,
                            description=sentence.strip(),
                            threshold=threshold,
                            measurement_method=measurement_method,
                            source_quote=context.strip()
                        )
                        requirements.append(req)
                        requirement_id += 1
        
        return requirements
    
    def extract_annotation_rules(self, text: str) -> List[AnnotationRule]:
        """Extract specific annotation rules and instructions"""
        rules = []
        rule_id = 1
        
        # Split into paragraphs for better context
        paragraphs = text.split('\n\n')
        
        for para_idx, paragraph in enumerate(paragraphs):
            for pattern in self.rule_patterns:
                matches = re.finditer(pattern, paragraph, re.IGNORECASE | re.MULTILINE)
                for match in matches:
                    rule_text = match.group(1).strip() if match.groups() else match.group(0).strip()
                    
                    # Categorize the rule
                    category = self.categorize_rule(rule_text)
                    
                    # Extract examples if present
                    examples = []
                    example_patterns = [r'[Ee]xample[s]?:\s*([^.!?]+)', r'[Ee]\.g\.,?\s*([^.!?]+)', r'[Ff]or instance[,:]?\s*([^.!?]+)']
                    for ex_pattern in example_patterns:
                        ex_matches = re.findall(ex_pattern, paragraph[match.end():match.end()+500])
                        examples.extend([ex.strip() for ex in ex_matches])
                    
                    rule = AnnotationRule(
                        rule_id=f"AR-{rule_id:03d}",
                        category=category,
                        rule_text=rule_text,
                        examples=examples[:3] if examples else None,
                        source_page=None  # Could be enhanced with page tracking
                    )
                    rules.append(rule)
                    rule_id += 1
        
        return rules
    
    def extract_quality_metrics(self, text: str) -> List[QualityMetric]:
        """Extract quality metrics and KPIs"""
        metrics = []
        
        for metric_type, pattern in self.metric_patterns.items():
            matches = re.finditer(pattern, text, re.IGNORECASE)
            for match in matches:
                metric_name = match.group(1)
                target_value = match.group(2) if len(match.groups()) >= 2 else None
                
                # Look for calculation method nearby
                context_start = max(0, match.start() - 200)
                context_end = min(len(text), match.end() + 200)
                context = text[context_start:context_end]
                
                calculation_method = None
                calc_patterns = ['calculated by', 'computed as', 'formula:', 'equation:']
                for calc_pattern in calc_patterns:
                    if calc_pattern in context.lower():
                        calc_match = re.search(f'{calc_pattern}([^.!?]+)', context, re.IGNORECASE)
                        if calc_match:
                            calculation_method = calc_match.group(1).strip()
                
                metric = QualityMetric(
                    metric_name=metric_name,
                    metric_type=metric_type,
                    target_value=target_value,
                    calculation_method=calculation_method,
                    frequency=self.extract_frequency(context)
                )
                metrics.append(metric)
        
        return metrics
    
    def extract_key_terms(self, text: str) -> Dict[str, int]:
        """Extract and count key domain-specific terms"""
        # Common words to exclude
        stop_words = {'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'as', 'by', 'that', 'this', 'it', 'from', 'be', 'are', 'is', 'was', 'were', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'shall'}
        
        # Domain-specific important terms
        important_terms = {
            'annotation', 'label', 'tag', 'classify', 'categorize', 'evaluate', 'assess',
            'quality', 'accuracy', 'precision', 'recall', 'consistency', 'completeness',
            'guideline', 'rule', 'requirement', 'criteria', 'standard', 'specification',
            'review', 'validate', 'verify', 'check', 'inspect', 'audit',
            'error', 'mistake', 'issue', 'defect', 'problem', 'correction',
            'sample', 'batch', 'dataset', 'collection', 'corpus'
        }
        
        # Extract words
        words = re.findall(r'\b[a-zA-Z]+\b', text.lower())
        
        # Count important terms
        term_counts = {}
        for word in words:
            if word in important_terms and word not in stop_words:
                term_counts[word] = term_counts.get(word, 0) + 1
        
        # Sort by frequency
        return dict(sorted(term_counts.items(), key=lambda x: x[1], reverse=True)[:20])
    
    def calculate_complexity_score(self, text: str, rules: List[AnnotationRule]) -> float:
        """Calculate complexity score based on various factors"""
        score = 0.0
        
        # Factor 1: Number of rules (0-3 points)
        rule_count = len(rules)
        if rule_count < 10:
            score += 1
        elif rule_count < 30:
            score += 2
        else:
            score += 3
        
        # Factor 2: Conditional complexity (0-2 points)
        conditionals = len(re.findall(r'\b(if|when|unless|except|but not|however)\b', text, re.IGNORECASE))
        if conditionals < 20:
            score += 0.5
        elif conditionals < 50:
            score += 1
        else:
            score += 2
        
        # Factor 3: Technical terminology (0-2 points)
        technical_terms = len(re.findall(r'\b\w{10,}\b', text))  # Long words as proxy for technical terms
        if technical_terms < 100:
            score += 0.5
        elif technical_terms < 300:
            score += 1
        else:
            score += 2
        
        # Factor 4: Document length (0-2 points)
        word_count = len(text.split())
        if word_count < 5000:
            score += 0.5
        elif word_count < 15000:
            score += 1
        else:
            score += 2
        
        # Factor 5: Number of edge cases mentioned (0-1 point)
        edge_cases = len(re.findall(r'\b(edge case|special case|exception|corner case)\b', text, re.IGNORECASE))
        if edge_cases > 5:
            score += 1
        elif edge_cases > 0:
            score += 0.5
        
        return min(10.0, score)  # Cap at 10
    
    def extract_time_estimates(self, text: str) -> Optional[str]:
        """Extract time estimates for tasks"""
        time_patterns = [
            r'takes?\s+(?:approximately|about|around)?\s*(\d+)\s*(minutes?|hours?|seconds?)',
            r'complete\s+(?:within|in)\s+(\d+)\s*(minutes?|hours?|seconds?)',
            r'average\s+time\s+(?:is|of)?\s*(\d+)\s*(minutes?|hours?|seconds?)',
            r'(\d+)\s*(minutes?|hours?|seconds?)\s+per\s+(?:task|item|sample)'
        ]
        
        for pattern in time_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return f"{match.group(1)} {match.group(2)}"
        
        return None
    
    def extract_expertise_requirements(self, text: str) -> List[str]:
        """Extract required expertise for annotators"""
        requirements = set()
        
        for category, keywords in self.expertise_keywords.items():
            for keyword in keywords:
                if re.search(rf'\b{keyword}\b', text, re.IGNORECASE):
                    # Look for context around the keyword
                    pattern = rf'({keyword}[^.!?]*)'
                    matches = re.findall(pattern, text, re.IGNORECASE)
                    for match in matches[:3]:  # Take first 3 mentions
                        requirements.add(match.strip())
        
        return list(requirements)
    
    def extract_tool_requirements(self, text: str) -> List[str]:
        """Extract required tools or software"""
        tools = set()
        
        for keyword in self.tool_keywords:
            pattern = rf'{keyword}\s*:?\s*([A-Z][A-Za-z0-9\s]+)'
            matches = re.findall(pattern, text)
            tools.update(matches)
        
        # Also look for specific tool names (capitalized words near tool keywords)
        tool_context_pattern = r'\b(?:use|using|with|via|through)\s+([A-Z][A-Za-z0-9]+)\b'
        tool_matches = re.findall(tool_context_pattern, text)
        tools.update(tool_matches)
        
        return list(tools)
    
    def categorize_rule(self, rule_text: str) -> str:
        """Categorize an annotation rule"""
        rule_lower = rule_text.lower()
        
        categories = {
            'selection': ['select', 'choose', 'pick', 'identify'],
            'labeling': ['label', 'tag', 'mark', 'annotate', 'classify'],
            'validation': ['verify', 'check', 'validate', 'ensure', 'confirm'],
            'exclusion': ['not', 'avoid', 'exclude', 'ignore', 'skip'],
            'formatting': ['format', 'structure', 'organize', 'arrange'],
            'quality': ['accurate', 'precise', 'consistent', 'complete'],
            'process': ['first', 'then', 'after', 'before', 'step']
        }
        
        for category, keywords in categories.items():
            if any(keyword in rule_lower for keyword in keywords):
                return category
        
        return 'general'
    
    def extract_frequency(self, text: str) -> Optional[str]:
        """Extract frequency of measurement"""
        frequency_patterns = [
            r'(daily|weekly|monthly|quarterly|annually)',
            r'(per\s+batch|per\s+sample|per\s+task)',
            r'(every\s+\d+\s+(?:tasks?|samples?|items?))'
        ]
        
        for pattern in frequency_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group(1)
        
        return None
    
    def compare_guidelines(self, analyses: List[GuidelineAnalysis]) -> Dict[str, Any]:
        """Compare multiple guideline analyses"""
        comparison = {
            'total_guidelines': len(analyses),
            'domains': {},
            'complexity_distribution': {},
            'common_requirements': {},
            'common_metrics': {},
            'time_estimates': {},
            'tool_overlap': set()
        }
        
        for analysis in analyses:
            # Count domains
            comparison['domains'][analysis.domain] = comparison['domains'].get(analysis.domain, 0) + 1
            
            # Complexity distribution
            complexity_bucket = f"{int(analysis.complexity_score)}-{int(analysis.complexity_score)+1}"
            comparison['complexity_distribution'][complexity_bucket] = comparison['complexity_distribution'].get(complexity_bucket, 0) + 1
            
            # Common requirements
            for req in analysis.quality_requirements:
                req_key = f"{req.category}_{req.threshold}"
                if req_key in comparison['common_requirements']:
                    comparison['common_requirements'][req_key]['count'] += 1
                    comparison['common_requirements'][req_key]['guidelines'].append(analysis.guideline_name)
                else:
                    comparison['common_requirements'][req_key] = {
                        'category': req.category,
                        'threshold': req.threshold,
                        'count': 1,
                        'guidelines': [analysis.guideline_name]
                    }
            
            # Time estimates
            if analysis.estimated_time_per_task:
                comparison['time_estimates'][analysis.guideline_name] = analysis.estimated_time_per_task
            
            # Tool overlap
            if analysis.tools_required:
                comparison['tool_overlap'].update(analysis.tools_required)
        
        comparison['tool_overlap'] = list(comparison['tool_overlap'])
        
        return comparison
    
    def generate_quality_metrics_config(self, analyses: List[GuidelineAnalysis]) -> Dict[str, Any]:
        """Generate quality metrics configuration based on analyzed guidelines"""
        metrics_config = {}
        
        for analysis in analyses:
            domain_key = f"{analysis.domain}_metrics"
            if domain_key not in metrics_config:
                metrics_config[domain_key] = []
            
            # Convert requirements to metrics
            for req in analysis.quality_requirements:
                metric = {
                    'metric_id': f"{analysis.domain}_{req.category}_{len(metrics_config[domain_key])+1}",
                    'name': f"{analysis.domain.title()} {req.category.title()}",
                    'description': req.description,
                    'category': req.category,
                    'threshold': req.threshold,
                    'measurement_method': req.measurement_method,
                    'source_guideline': analysis.guideline_name
                }
                metrics_config[domain_key].append(metric)
        
        return metrics_config

# Example usage
if __name__ == "__main__":
    analyzer = GuidelineAnalyzer()
    
    # Test with a guideline
    test_guidelines = [
        "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/3P Consistency Evaluation SOP V8.pdf",
        "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data collection/HandGesture/Hand Gestures - Holding Objects II - Guide.pdf",
        "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data annotation/Polly - Transcription Tasks Guidelines/Transcription Conventions V2.pdf"
    ]
    
    analyses = []
    for guideline_path in test_guidelines:
        if Path(guideline_path).exists():
            analysis = analyzer.analyze_guideline(guideline_path)
            if analysis:
                analyses.append(analysis)
                print(f"\n=== Analysis for {analysis.guideline_name} ===")
                print(f"Domain: {analysis.domain}")
                print(f"Complexity Score: {analysis.complexity_score}/10")
                print(f"Quality Requirements Found: {len(analysis.quality_requirements)}")
                print(f"Annotation Rules Found: {len(analysis.annotation_rules)}")
                print(f"Quality Metrics Found: {len(analysis.quality_metrics)}")
                print(f"Estimated Time per Task: {analysis.estimated_time_per_task}")
    
    if analyses:
        # Generate comparison
        comparison = analyzer.compare_guidelines(analyses)
        print("\n=== Comparison Across Guidelines ===")
        print(json.dumps(comparison, indent=2))
        
        # Generate metrics config
        metrics_config = analyzer.generate_quality_metrics_config(analyses)
        print("\n=== Generated Metrics Configuration ===")
        print(json.dumps(metrics_config, indent=2))