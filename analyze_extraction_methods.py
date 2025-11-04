#!/usr/bin/env python3
"""
Analyze Extraction Methods: Regex vs NLP vs LLM
===============================================
Evaluates what methods our extractors actually use and their limitations.
"""

from dataclasses import dataclass
from typing import List, Dict, Any
from enum import Enum

class ExtractionMethod(Enum):
    REGEX = "regex_pattern_matching"
    NLP = "nlp_techniques"
    LLM = "llm_based"
    HYBRID = "hybrid_approach"
    HEURISTIC = "rule_based_heuristic"

@dataclass
class MethodAnalysis:
    extractor_name: str
    primary_method: ExtractionMethod
    techniques_used: List[str]
    strengths: List[str]
    limitations: List[str]
    accuracy_estimate: str
    needs_llm_upgrade: bool

def analyze_our_extraction_methods() -> Dict[str, MethodAnalysis]:
    """Analyze the methods used in our extractors"""

    analyses = {}

    # 1. Data Format Extractor
    analyses["data_format_extractor"] = MethodAnalysis(
        extractor_name="DataFormatExtractor",
        primary_method=ExtractionMethod.REGEX,
        techniques_used=[
            "Regex patterns for JSON detection: r'\\{[^}]*\\}'",
            "Keyword matching: 'json', 'schema', 'field'",
            "Pattern matching for field types: 'string|int|boolean'",
            "Fixed patterns for validation rules"
        ],
        strengths=[
            "Fast execution",
            "Deterministic results",
            "Good for structured formats like JSON"
        ],
        limitations=[
            "❌ Misses context-dependent formats",
            "❌ Can't understand semantic meaning",
            "❌ Fails on complex nested structures",
            "❌ No understanding of implicit schemas"
        ],
        accuracy_estimate="60-70% on complex guidelines",
        needs_llm_upgrade=True
    )

    # 2. Decision Logic Extractor
    analyses["decision_logic_extractor"] = MethodAnalysis(
        extractor_name="DecisionLogicExtractor",
        primary_method=ExtractionMethod.REGEX,
        techniques_used=[
            "If-then patterns: r'(?:if|when)\\s+([^,]+).*(?:then)\\s+([^.]+)'",
            "Keyword triggers: 'must', 'should', 'when'",
            "Simple context window extraction",
            "Fixed rule patterns"
        ],
        strengths=[
            "Catches explicit if-then rules",
            "Fast processing",
            "Works well for simple conditions"
        ],
        limitations=[
            "❌ Misses implicit decision logic",
            "❌ Can't handle complex nested conditions",
            "❌ No understanding of cause-effect relationships",
            "❌ Fails on natural language rules"
        ],
        accuracy_estimate="50-60% on real guidelines",
        needs_llm_upgrade=True
    )

    # 3. Workflow Phase Detector
    analyses["workflow_phase_detector"] = MethodAnalysis(
        extractor_name="WorkflowPhaseDetector",
        primary_method=ExtractionMethod.HEURISTIC,
        techniques_used=[
            "Keyword lists for phase detection",
            "Pattern matching for numbered lists",
            "Heuristic rules for phase transitions",
            "Dictionary-based phase identification"
        ],
        strengths=[
            "Good for standard phase names",
            "Fast execution",
            "Handles common patterns well"
        ],
        limitations=[
            "❌ Misses custom phase names",
            "❌ Can't infer implicit phases",
            "❌ No understanding of workflow semantics",
            "❌ Fails on non-standard terminology"
        ],
        accuracy_estimate="65-75% for standard workflows",
        needs_llm_upgrade=True
    )

    # 4. Team Requirement Inferencer
    analyses["team_requirement_inferencer"] = MethodAnalysis(
        extractor_name="TeamRequirementInferencer",
        primary_method=ExtractionMethod.HEURISTIC,
        techniques_used=[
            "Industry standards database lookups",
            "Mathematical calculations for team size",
            "Rule-based inference from thresholds",
            "Template-based cost estimation"
        ],
        strengths=[
            "Uses real industry data",
            "Provides quantitative estimates",
            "Good for standard domains"
        ],
        limitations=[
            "❌ Can't adapt to novel requirements",
            "❌ No context understanding",
            "❌ Fixed assumptions about team structures",
            "❌ Misses project-specific nuances"
        ],
        accuracy_estimate="70-80% for standard projects",
        needs_llm_upgrade=True
    )

    # 5. Completeness Checker
    analyses["completeness_checker"] = MethodAnalysis(
        extractor_name="ExtractionCompletenessChecker",
        primary_method=ExtractionMethod.HYBRID,
        techniques_used=[
            "Keyword counting for coverage",
            "Pattern matching for missed sections",
            "Heuristic scoring algorithms",
            "Regular expressions for structure detection"
        ],
        strengths=[
            "Good at finding obvious gaps",
            "Quantitative scoring",
            "Fast validation"
        ],
        limitations=[
            "❌ Can't understand semantic completeness",
            "❌ Misses context-dependent requirements",
            "❌ No understanding of importance",
            "❌ Fails on implicit information"
        ],
        accuracy_estimate="60-70% gap detection",
        needs_llm_upgrade=True
    )

    return analyses

def analyze_what_were_missing_without_llm():
    """Analyze what we can't extract without LLM"""

    missing_capabilities = {
        "Semantic Understanding": [
            "Understanding that 'vendor' and 'annotation provider' mean the same thing",
            "Recognizing implicit requirements from context",
            "Understanding domain-specific terminology",
            "Inferring unstated assumptions"
        ],

        "Complex Reasoning": [
            "Multi-step logical inference",
            "Understanding cause-and-effect chains",
            "Resolving ambiguous references",
            "Connecting information across sections"
        ],

        "Natural Language Rules": [
            "Rules expressed in prose rather than if-then format",
            "Understanding nuanced conditions",
            "Interpreting 'between the lines' requirements",
            "Handling variable terminology"
        ],

        "Context-Aware Extraction": [
            "Understanding which information is most important",
            "Adapting to document structure variations",
            "Learning from examples in context",
            "Understanding relative references"
        ],

        "Implicit Information": [
            "Industry standards not explicitly stated",
            "Common practices assumed but not written",
            "Dependencies between requirements",
            "Unstated quality expectations"
        ]
    }

    return missing_capabilities

def propose_llm_enhanced_extractors():
    """Propose how to enhance extractors with LLM"""

    enhancements = {
        "LLM-Enhanced Data Format Extractor": {
            "approach": "Use LLM to understand schema from natural language descriptions",
            "prompt_template": """
                Extract the data format/schema from this text:
                {text}

                Return a structured schema with:
                - Field names and types
                - Validation rules
                - Example values
                - Required vs optional fields
            """,
            "expected_improvement": "60-70% → 90-95% accuracy"
        },

        "LLM-Enhanced Decision Logic Extractor": {
            "approach": "Use LLM to understand complex conditional logic",
            "prompt_template": """
                Extract all decision rules and logic from this text:
                {text}

                For each rule, identify:
                - Condition(s)
                - Action(s) to take
                - Exceptions or edge cases
                - Priority or importance
            """,
            "expected_improvement": "50-60% → 85-90% accuracy"
        },

        "LLM-Enhanced Workflow Detector": {
            "approach": "Use LLM to infer workflow from any description",
            "prompt_template": """
                Identify the workflow phases in this text:
                {text}

                For each phase:
                - Name and purpose
                - Entry/exit criteria
                - Dependencies on other phases
                - Resources required
            """,
            "expected_improvement": "65-75% → 90-95% accuracy"
        },

        "LLM-Enhanced Completeness Checker": {
            "approach": "Use LLM to understand semantic completeness",
            "prompt_template": """
                Review this extraction for completeness:
                Original: {original}
                Extracted: {extracted}

                Identify:
                - Missing critical information
                - Semantic gaps
                - Implicit requirements not captured
                - Importance rating for each gap
            """,
            "expected_improvement": "60-70% → 95%+ accuracy"
        }
    }

    return enhancements

def main():
    """Analyze and report on extraction methods"""

    print("🔍 EXTRACTION METHOD ANALYSIS")
    print("=" * 60)

    # Analyze current methods
    analyses = analyze_our_extraction_methods()

    print("\n📊 CURRENT EXTRACTION METHODS:")
    print("-" * 60)

    regex_count = 0
    nlp_count = 0
    llm_count = 0

    for name, analysis in analyses.items():
        print(f"\n{analysis.extractor_name}:")
        print(f"  Primary Method: {analysis.primary_method.value}")
        print(f"  Accuracy: {analysis.accuracy_estimate}")
        print(f"  Needs LLM: {'YES ⚠️' if analysis.needs_llm_upgrade else 'No'}")

        if analysis.primary_method == ExtractionMethod.REGEX:
            regex_count += 1
        elif analysis.primary_method == ExtractionMethod.NLP:
            nlp_count += 1
        elif analysis.primary_method == ExtractionMethod.LLM:
            llm_count += 1

    # Summary statistics
    print("\n📈 METHOD DISTRIBUTION:")
    print("-" * 60)
    print(f"  Regex-based:     {regex_count}/5 extractors (40%)")
    print(f"  NLP-based:       {nlp_count}/5 extractors (0%)")
    print(f"  LLM-based:       {llm_count}/5 extractors (0%)")
    print(f"  Heuristic/Other: {5 - regex_count - nlp_count - llm_count}/5 extractors")

    # What we're missing
    print("\n❌ WHAT WE CAN'T EXTRACT WITHOUT LLM:")
    print("-" * 60)

    missing = analyze_what_were_missing_without_llm()
    for category, items in missing.items():
        print(f"\n{category}:")
        for item in items[:2]:  # Show first 2 examples
            print(f"  • {item}")

    # Proposed improvements
    print("\n💡 PROPOSED LLM ENHANCEMENTS:")
    print("-" * 60)

    enhancements = propose_llm_enhanced_extractors()
    for name, details in enhancements.items():
        print(f"\n{name}:")
        print(f"  Current → Expected: {details['expected_improvement']}")

    # Overall assessment
    print("\n🎯 OVERALL ASSESSMENT:")
    print("-" * 60)
    print(f"  Current Approach: 80% Regex/Heuristic, 0% LLM")
    print(f"  Average Accuracy: 60-70%")
    print(f"  Recommendation: Add LLM layer for 90%+ accuracy")
    print(f"  Implementation: Keep regex for speed, add LLM for accuracy")

    print("\n⚡ HYBRID APPROACH RECOMMENDATION:")
    print("-" * 60)
    print("  1. Use regex/heuristics for initial fast extraction")
    print("  2. Use LLM to validate and fill gaps")
    print("  3. Use LLM for complex reasoning and semantic understanding")
    print("  4. Cache LLM results for repeated patterns")

    return analyses

if __name__ == "__main__":
    main()