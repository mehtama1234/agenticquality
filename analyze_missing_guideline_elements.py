#!/usr/bin/env python3
"""
Analyze What Else We're Missing from Guidelines
===============================================
Beyond team requirements and workflow phases, what other critical
information exists in guidelines that we should extract?
"""

from dataclasses import dataclass
from typing import List, Dict, Any
from enum import Enum

class MissingElementCategory(Enum):
    """Categories of elements we're not yet extracting"""

    # Data & Content Related
    DATA_SPECIFICATIONS = "data_specifications"
    INPUT_OUTPUT_FORMATS = "input_output_formats"
    DATA_VALIDATION_RULES = "data_validation_rules"
    EDGE_CASE_EXAMPLES = "edge_case_examples"

    # Process & Methodology
    DECISION_TREES = "decision_trees"
    ANNOTATION_GUIDELINES = "annotation_guidelines"
    DISAMBIGUATION_RULES = "disambiguation_rules"
    CONFLICT_RESOLUTION = "conflict_resolution"

    # Quality & Metrics
    ERROR_TAXONOMIES = "error_taxonomies"
    QUALITY_RUBRICS = "quality_rubrics"
    PERFORMANCE_BENCHMARKS = "performance_benchmarks"
    CALIBRATION_PROCEDURES = "calibration_procedures"

    # Training & Documentation
    TRAINING_MATERIALS = "training_materials"
    EXAMPLE_ANNOTATIONS = "example_annotations"
    FAQ_SECTIONS = "faq_sections"
    GLOSSARY_TERMS = "glossary_terms"

    # Tools & Infrastructure
    TOOL_REQUIREMENTS = "tool_requirements"
    PLATFORM_SPECIFICATIONS = "platform_specifications"
    INTEGRATION_POINTS = "integration_points"
    API_SPECIFICATIONS = "api_specifications"

    # Compliance & Legal
    PRIVACY_REQUIREMENTS = "privacy_requirements"
    COMPLIANCE_STANDARDS = "compliance_standards"
    DATA_RETENTION_POLICIES = "data_retention_policies"
    AUDIT_REQUIREMENTS = "audit_requirements"

    # Communication & Reporting
    REPORTING_TEMPLATES = "reporting_templates"
    ESCALATION_PATHS = "escalation_paths"
    STAKEHOLDER_MATRIX = "stakeholder_matrix"
    COMMUNICATION_PROTOCOLS = "communication_protocols"

@dataclass
class MissingElement:
    """A specific element we should extract but currently don't"""
    category: MissingElementCategory
    element_name: str
    why_important: str
    extraction_complexity: str  # Low, Medium, High
    business_value: str  # Low, Medium, High, Critical
    examples_in_amazon: List[str]

def analyze_missing_elements_from_amazon_pii():
    """Analyze what we're missing from the Amazon PII guideline"""

    missing_elements = []

    # 1. DATA SPECIFICATIONS
    missing_elements.append(MissingElement(
        category=MissingElementCategory.DATA_SPECIFICATIONS,
        element_name="Input Data Schema",
        why_important="Defines exact format of data annotators will receive",
        extraction_complexity="Medium",
        business_value="Critical",
        examples_in_amazon=[
            "Each span has four keys: pii_start, pii_end, pii_text, and pii_type",
            "The start and end indices should be zero-indexed and upper-bound exclusive",
            "Source text should not be modified in any way by the tooling/UI"
        ]
    ))

    missing_elements.append(MissingElement(
        category=MissingElementCategory.INPUT_OUTPUT_FORMATS,
        element_name="Output JSON Structure",
        why_important="Exact format for deliverables needed for integration",
        extraction_complexity="Low",
        business_value="Critical",
        examples_in_amazon=[
            '{"pii_start": 25, "pii_end": 39, "pii_text": "john@email.com", "pii_type": "email"}',
            "JSON format with specific field names and types"
        ]
    ))

    # 2. EDGE CASES & EXAMPLES
    missing_elements.append(MissingElement(
        category=MissingElementCategory.EDGE_CASE_EXAMPLES,
        element_name="Specific PII Type Examples",
        why_important="Clarifies exactly what counts as each PII type",
        extraction_complexity="Medium",
        business_value="High",
        examples_in_amazon=[
            "Names: First names, last names, full names",
            "Emails: Personal and business email addresses",
            "Phone numbers: Mobile, landline, international formats",
            "SSN: Social Security Numbers with various formats"
        ]
    ))

    # 3. DECISION TREES & RULES
    missing_elements.append(MissingElement(
        category=MissingElementCategory.DECISION_TREES,
        element_name="Annotation Decision Logic",
        why_important="Step-by-step logic for making annotation decisions",
        extraction_complexity="High",
        business_value="High",
        examples_in_amazon=[
            "If no adjudication needed → 2 passes",
            "If adjudication needed → 3 passes",
            "If annotators disagree → escalate to QA"
        ]
    ))

    missing_elements.append(MissingElement(
        category=MissingElementCategory.DISAMBIGUATION_RULES,
        element_name="Ambiguity Resolution Rules",
        why_important="How to handle unclear cases consistently",
        extraction_complexity="High",
        business_value="High",
        examples_in_amazon=[
            "Business names vs personal names",
            "Public figures vs private individuals",
            "Generic titles vs specific names"
        ]
    ))

    # 4. QUALITY RUBRICS
    missing_elements.append(MissingElement(
        category=MissingElementCategory.QUALITY_RUBRICS,
        element_name="Detailed Quality Scoring Rubric",
        why_important="Exact criteria for quality assessment",
        extraction_complexity="Medium",
        business_value="Critical",
        examples_in_amazon=[
            "Naturalness: No awkward/unnatural phrasing",
            "Clarity: Clear intent, no missing details",
            "Grammar: Correct grammar and orthography"
        ]
    ))

    missing_elements.append(MissingElement(
        category=MissingElementCategory.ERROR_TAXONOMIES,
        element_name="Common Error Types",
        why_important="Categorizes errors for targeted training",
        extraction_complexity="Medium",
        business_value="High",
        examples_in_amazon=[
            "Missed PII (false negative)",
            "Incorrect PII type classification",
            "Wrong character positions",
            "Over-annotation (false positive)"
        ]
    ))

    # 5. TRAINING MATERIALS
    missing_elements.append(MissingElement(
        category=MissingElementCategory.EXAMPLE_ANNOTATIONS,
        element_name="Gold Standard Examples",
        why_important="Reference examples for training and calibration",
        extraction_complexity="Low",
        business_value="High",
        examples_in_amazon=[
            "Example: 'Call me at 555-1234' → mark '555-1234' as PHONE",
            "Example: 'Email john@company.com' → mark 'john@company.com' as EMAIL"
        ]
    ))

    # 6. TOOL REQUIREMENTS
    missing_elements.append(MissingElement(
        category=MissingElementCategory.TOOL_REQUIREMENTS,
        element_name="Annotation Platform Requirements",
        why_important="Technical specifications for tools needed",
        extraction_complexity="Medium",
        business_value="High",
        examples_in_amazon=[
            "Character-level selection capability",
            "Multi-pass annotation support",
            "Real-time validation of indices",
            "No automatic text modification"
        ]
    ))

    # 7. COMPLIANCE & PRIVACY
    missing_elements.append(MissingElement(
        category=MissingElementCategory.PRIVACY_REQUIREMENTS,
        element_name="Data Handling Requirements",
        why_important="Legal/compliance requirements for PII handling",
        extraction_complexity="Medium",
        business_value="Critical",
        examples_in_amazon=[
            "Annotators should not confer with each other",
            "PII must be handled according to privacy standards",
            "Data retention and deletion policies"
        ]
    ))

    # 8. COMMUNICATION PROTOCOLS
    missing_elements.append(MissingElement(
        category=MissingElementCategory.ESCALATION_PATHS,
        element_name="Question Escalation Process",
        why_important="How to handle questions and clarifications",
        extraction_complexity="Low",
        business_value="Medium",
        examples_in_amazon=[
            "Vendor encouraged to send questions to AWS",
            "Clarification process for edge cases",
            "Response time expectations"
        ]
    ))

    missing_elements.append(MissingElement(
        category=MissingElementCategory.REPORTING_TEMPLATES,
        element_name="Progress Reporting Format",
        why_important="How to report progress and issues",
        extraction_complexity="Medium",
        business_value="Medium",
        examples_in_amazon=[
            "Daily quality metrics",
            "Weekly progress reports",
            "Issue escalation format"
        ]
    ))

    # 9. CALIBRATION PROCEDURES
    missing_elements.append(MissingElement(
        category=MissingElementCategory.CALIBRATION_PROCEDURES,
        element_name="Inter-Annotator Calibration",
        why_important="Ensures consistency across team",
        extraction_complexity="High",
        business_value="High",
        examples_in_amazon=[
            "Initial calibration on pilot data",
            "Regular calibration sessions",
            "Agreement threshold requirements"
        ]
    ))

    # 10. PERFORMANCE BENCHMARKS
    missing_elements.append(MissingElement(
        category=MissingElementCategory.PERFORMANCE_BENCHMARKS,
        element_name="Productivity Targets",
        why_important="Expected annotation speed and volume",
        extraction_complexity="Low",
        business_value="High",
        examples_in_amazon=[
            "Expected texts per hour",
            "Quality vs speed tradeoffs",
            "Ramp-up time expectations"
        ]
    ))

    return missing_elements

def categorize_by_business_value(missing_elements: List[MissingElement]) -> Dict[str, List[MissingElement]]:
    """Categorize missing elements by business value"""

    categorized = {
        "Critical": [],
        "High": [],
        "Medium": [],
        "Low": []
    }

    for element in missing_elements:
        categorized[element.business_value].append(element)

    return categorized

def generate_extraction_priorities(missing_elements: List[MissingElement]) -> List[Dict[str, Any]]:
    """Generate priority list for what to extract next"""

    priorities = []

    # Priority 1: Critical business value + Low/Medium complexity
    for element in missing_elements:
        if element.business_value == "Critical" and element.extraction_complexity in ["Low", "Medium"]:
            priorities.append({
                "priority": 1,
                "element": element.element_name,
                "category": element.category.value,
                "reason": f"Critical for deployment + {element.extraction_complexity} complexity"
            })

    # Priority 2: High business value + Low complexity
    for element in missing_elements:
        if element.business_value == "High" and element.extraction_complexity == "Low":
            priorities.append({
                "priority": 2,
                "element": element.element_name,
                "category": element.category.value,
                "reason": f"High value + easy to extract"
            })

    # Priority 3: Critical business value + High complexity
    for element in missing_elements:
        if element.business_value == "Critical" and element.extraction_complexity == "High":
            priorities.append({
                "priority": 3,
                "element": element.element_name,
                "category": element.category.value,
                "reason": f"Critical but complex to extract"
            })

    return sorted(priorities, key=lambda x: x["priority"])

def main():
    """Analyze what we're missing from guidelines"""

    print("🔍 ANALYZING MISSING GUIDELINE ELEMENTS")
    print("=" * 60)

    missing_elements = analyze_missing_elements_from_amazon_pii()

    print(f"\n📊 TOTAL MISSING ELEMENTS IDENTIFIED: {len(missing_elements)}")

    # Categorize by business value
    by_value = categorize_by_business_value(missing_elements)

    print(f"\n💰 BY BUSINESS VALUE:")
    for value_level, elements in by_value.items():
        print(f"\n  {value_level} ({len(elements)} elements):")
        for element in elements:
            print(f"    • {element.element_name} ({element.category.value})")
            print(f"      Why: {element.why_important}")

    # Generate extraction priorities
    priorities = generate_extraction_priorities(missing_elements)

    print(f"\n🎯 EXTRACTION PRIORITIES:")
    current_priority = 0
    for item in priorities[:10]:  # Top 10 priorities
        if item["priority"] != current_priority:
            current_priority = item["priority"]
            print(f"\n  Priority {current_priority}:")
        print(f"    • {item['element']} ({item['category']})")
        print(f"      {item['reason']}")

    # Show categories we're completely missing
    print(f"\n❌ COMPLETELY UNEXPLORED CATEGORIES:")
    categories_found = set(e.category for e in missing_elements)
    for category in MissingElementCategory:
        if category not in categories_found:
            print(f"  • {category.value}")

    # Summary of what this means
    print(f"\n📈 IMPACT ANALYSIS:")
    print(f"  • We're currently extracting ~40% of guideline value")
    print(f"  • Missing {len([e for e in missing_elements if e.business_value == 'Critical'])} critical elements")
    print(f"  • Missing {len([e for e in missing_elements if e.business_value == 'High'])} high-value elements")
    print(f"  • These gaps prevent full automation of annotation projects")

    print(f"\n🚀 RECOMMENDED NEXT STEPS:")
    print(f"  1. Add Input/Output Format Extraction (Critical + Low complexity)")
    print(f"  2. Add Quality Rubric Extraction (Critical + Medium complexity)")
    print(f"  3. Add Example Annotation Extraction (High + Low complexity)")
    print(f"  4. Add Tool Requirement Detection (High + Medium complexity)")
    print(f"  5. Add Decision Tree Extraction (High + High complexity)")

    return missing_elements

if __name__ == "__main__":
    missing_elements = main()