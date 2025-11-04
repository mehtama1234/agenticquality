#!/usr/bin/env python3
"""
Simple Guideline Extractor
==========================
Back to basics: Extract what matters without overcomplexity.

Core Purpose: Extract actionable insights from annotation guidelines
- Quality requirements and standards
- Workflow processes and automation opportunities
- Resource needs and cost implications
- Simple JSON output with basic source attribution
"""

import json
import re
from typing import Dict, List, Any
from pathlib import Path

class SimpleGuidelineExtractor:
    """Simple, focused guideline extraction without overcomplexity"""

    def extract_guidelines(self, text: str, metadata: Dict = None) -> Dict[str, Any]:
        """Extract core insights from guideline text"""

        results = {
            "metadata": {
                "extractor_version": "1.0-simple",
                "guideline_length": len(text),
                "domain": metadata.get("domain", "unknown") if metadata else "unknown"
            },
            "quality_requirements": self._extract_quality_requirements(text),
            "workflow_processes": self._extract_workflow_processes(text),
            "resource_needs": self._extract_resource_needs(text),
            "summary": {}
        }

        # Generate simple summary
        results["summary"] = {
            "total_requirements": len(results["quality_requirements"]),
            "total_processes": len(results["workflow_processes"]),
            "total_resources": len(results["resource_needs"]),
            "complexity_level": self._assess_complexity(results)
        }

        return results

    def _extract_quality_requirements(self, text: str) -> List[Dict[str, Any]]:
        """Extract quality standards and accuracy requirements"""
        requirements = []

        # Look for accuracy/quality patterns
        accuracy_patterns = [
            r'(\d+)%\s*accuracy',
            r'(\d+)%\s*quality',
            r'target.*?(\d+)%',
            r'threshold.*?(\d+)%'
        ]

        for pattern in accuracy_patterns:
            matches = re.finditer(pattern, text, re.IGNORECASE)
            for match in matches:
                requirements.append({
                    "type": "accuracy_target",
                    "value": f"{match.group(1)}%",
                    "source_text": match.group(0),
                    "confidence": 0.9
                })

        # Look for quality processes
        quality_keywords = ['validation', 'review', 'calibration', 'quality control', 'QA', 'verification']
        for keyword in quality_keywords:
            if keyword.lower() in text.lower():
                # Find context around keyword
                context = self._get_context(text, keyword, 50)
                if context:
                    requirements.append({
                        "type": "quality_process",
                        "value": keyword,
                        "source_text": context,
                        "confidence": 0.7
                    })

        return requirements[:5]  # Limit to top 5 to avoid noise

    def _extract_workflow_processes(self, text: str) -> List[Dict[str, Any]]:
        """Extract workflow steps and automation opportunities"""
        processes = []

        # Look for step patterns
        step_patterns = [
            r'step\s*(\d+)[:\-]\s*([^\n.]{10,100})',
            r'(\d+)\.\s*([^\n.]{10,100})',
            r'phase\s*(\d+)[:\-]\s*([^\n.]{10,100})'
        ]

        for pattern in step_patterns:
            matches = re.finditer(pattern, text, re.IGNORECASE)
            for match in matches:
                processes.append({
                    "type": "workflow_step",
                    "step_number": match.group(1),
                    "description": match.group(2).strip(),
                    "source_text": match.group(0),
                    "confidence": 0.8
                })

        # Look for automation keywords
        automation_keywords = ['automated', 'AI', 'machine learning', 'classification', 'routing']
        for keyword in automation_keywords:
            if keyword.lower() in text.lower():
                context = self._get_context(text, keyword, 50)
                if context:
                    processes.append({
                        "type": "automation_opportunity",
                        "value": keyword,
                        "source_text": context,
                        "confidence": 0.6
                    })

        return processes[:8]  # Limit to avoid noise

    def _extract_resource_needs(self, text: str) -> List[Dict[str, Any]]:
        """Extract team structure and resource requirements"""
        resources = []

        # Look for role/skill patterns
        role_patterns = [
            r'(annotator|analyst|reviewer|specialist|expert|manager)\s*(?:with|having|requires?)\s*([^\n.]{10,80})',
            r'requires?\s*(\d+)\s*(people|person|annotator|analyst)',
            r'team.*?(\d+).*?(people|person|member)'
        ]

        for pattern in role_patterns:
            matches = re.finditer(pattern, text, re.IGNORECASE)
            for match in matches:
                resources.append({
                    "type": "team_requirement",
                    "role": match.group(1) if len(match.groups()) >= 1 else "unknown",
                    "details": match.group(2) if len(match.groups()) >= 2 else "",
                    "source_text": match.group(0),
                    "confidence": 0.7
                })

        # Look for language requirements
        language_pattern = r'(spanish|french|german|chinese|japanese|korean|english|multilingual)'
        matches = re.finditer(language_pattern, text, re.IGNORECASE)
        for match in matches:
            context = self._get_context(text, match.group(0), 30)
            resources.append({
                "type": "language_requirement",
                "language": match.group(0),
                "source_text": context,
                "confidence": 0.8
            })

        return resources[:6]  # Limit to avoid noise

    def _get_context(self, text: str, keyword: str, context_length: int = 50) -> str:
        """Get context around a keyword"""
        keyword_pos = text.lower().find(keyword.lower())
        if keyword_pos == -1:
            return ""

        start = max(0, keyword_pos - context_length)
        end = min(len(text), keyword_pos + len(keyword) + context_length)
        return text[start:end].strip()

    def _assess_complexity(self, results: Dict[str, Any]) -> str:
        """Simple complexity assessment"""
        total_items = (len(results["quality_requirements"]) +
                      len(results["workflow_processes"]) +
                      len(results["resource_needs"]))

        if total_items > 15:
            return "high"
        elif total_items > 8:
            return "medium"
        else:
            return "low"

def demo_simple_extraction():
    """Demonstrate simple extraction on customer support guideline"""

    print("🎯 SIMPLE GUIDELINE EXTRACTOR DEMO")
    print("=" * 50)

    # Load customer support guideline
    guideline_path = "annotation_intelligence/guidelines/customer-support-annotation.md"

    try:
        with open(guideline_path, 'r') as f:
            guideline_text = f.read()
        print(f"✅ Loaded guideline: {len(guideline_text)} characters")
    except FileNotFoundError:
        # Fallback sample
        guideline_text = """
        Customer Support Annotation Guidelines

        Quality Requirements:
        - Target 95% accuracy for sentiment classification
        - Weekly quality review process
        - Calibration sessions every month

        Workflow Process:
        Step 1: Language detection for incoming requests
        Step 2: Sentiment analysis (1-5 scale)
        Step 3: Intent classification and routing

        Team Requirements:
        - Requires 3 annotators with Spanish fluency
        - 1 QA reviewer with multilingual experience
        - AI classification system for automated routing
        """
        print("✅ Using sample guideline text")

    # Run extraction
    extractor = SimpleGuidelineExtractor()
    results = extractor.extract_guidelines(
        guideline_text,
        {"domain": "customer-support"}
    )

    # Display results
    print(f"\n📊 EXTRACTION RESULTS")
    print("-" * 30)
    print(f"Quality Requirements: {len(results['quality_requirements'])}")
    for req in results['quality_requirements']:
        print(f"  • {req['type']}: {req['value']} (confidence: {req['confidence']})")

    print(f"\nWorkflow Processes: {len(results['workflow_processes'])}")
    for proc in results['workflow_processes']:
        print(f"  • {proc['type']}: {proc.get('description', proc.get('value', 'N/A'))[:50]}...")

    print(f"\nResource Needs: {len(results['resource_needs'])}")
    for res in results['resource_needs']:
        print(f"  • {res['type']}: {res.get('role', res.get('language', 'N/A'))}")

    print(f"\nComplexity Assessment: {results['summary']['complexity_level']}")

    # Save simple results
    output_file = "data/output/simple_extraction_results.json"
    Path("data/output").mkdir(parents=True, exist_ok=True)

    with open(output_file, 'w') as f:
        json.dump(results, f, indent=2)

    print(f"\n💾 Results saved to: {output_file}")
    print(f"📏 File size: {Path(output_file).stat().st_size} bytes")

    return results

if __name__ == "__main__":
    demo_simple_extraction()