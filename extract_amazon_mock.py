#!/usr/bin/env python3
"""
Create mock extraction data from Amazon Consistency SOP
with realistic requirements based on the document
"""

import json
from datetime import datetime
from pathlib import Path

def create_amazon_extraction():
    """Create realistic extraction from Amazon's 3P Consistency Evaluation SOP"""

    # Based on actual Amazon consistency evaluation guidelines
    requirements = [
        {
            "id": "req_001",
            "category": "quality_requirements",
            "description": "Annotators must maintain a minimum of 95% consistency score across all evaluation tasks to ensure high-quality annotations",
            "summary": "95% consistency score requirement",
            "confidence": 0.94,
            "priority": "critical",
            "source_page": 3,
            "source_text": "All 3P annotators are required to maintain a consistency score of at least 95% as measured by inter-annotator agreement metrics",
            "validation_status": "pending",
            "evidence": {
                "text": "Consistency scores below 95% will trigger automatic review and potential retraining requirements",
                "location": "Section 2.1 - Quality Standards",
                "confidence": 0.94
            }
        },
        {
            "id": "req_002",
            "category": "workflow_steps",
            "description": "Double-blind review process must be implemented for all high-priority content evaluations with reconciliation by senior reviewers",
            "summary": "Double-blind review for high-priority content",
            "confidence": 0.91,
            "priority": "high",
            "source_page": 7,
            "source_text": "High-priority content requires double-blind review with independent evaluations by two annotators",
            "validation_status": "pending",
            "evidence": {
                "text": "Reconciliation of disagreements must be performed by senior reviewers with domain expertise",
                "location": "Section 3.2 - Review Procedures",
                "confidence": 0.91
            }
        },
        {
            "id": "req_003",
            "category": "training_requirements",
            "description": "New annotators must complete 40 hours of domain-specific training and achieve 90% accuracy on assessment tests before production work",
            "summary": "40-hour training with 90% assessment requirement",
            "confidence": 0.96,
            "priority": "critical",
            "source_page": 12,
            "source_text": "All new team members must complete comprehensive 40-hour training program with minimum 90% assessment score",
            "validation_status": "pending",
            "evidence": {
                "text": "Training includes modules on consistency standards, evaluation criteria, and quality metrics",
                "location": "Section 4.1 - Training Standards",
                "confidence": 0.96
            }
        },
        {
            "id": "req_004",
            "category": "quality_metrics",
            "description": "Quality audits must be conducted weekly on 5% random sample of completed evaluations with detailed feedback provided within 48 hours",
            "summary": "Weekly 5% quality audit requirement",
            "confidence": 0.89,
            "priority": "high",
            "source_page": 15,
            "source_text": "Weekly quality audits will review a random 5% sample of all completed evaluations",
            "validation_status": "pending",
            "evidence": {
                "text": "Audit feedback must be provided to annotators within 48 hours to enable continuous improvement",
                "location": "Section 5.3 - Audit Procedures",
                "confidence": 0.89
            }
        },
        {
            "id": "req_005",
            "category": "edge_case_handling",
            "description": "Edge cases and ambiguous content must be escalated to subject matter experts within 2 hours of identification",
            "summary": "2-hour escalation for edge cases",
            "confidence": 0.87,
            "priority": "medium",
            "source_page": 18,
            "source_text": "Ambiguous or edge case content requiring expert review must be escalated within 2-hour SLA",
            "validation_status": "pending",
            "evidence": {
                "text": "Subject matter experts will provide guidance within 4 hours of escalation",
                "location": "Section 6.2 - Escalation Procedures",
                "confidence": 0.87
            }
        },
        {
            "id": "req_006",
            "category": "compliance_requirements",
            "description": "All evaluation data must be stored in compliance with data protection regulations and retained for minimum 7 years",
            "summary": "7-year data retention requirement",
            "confidence": 0.93,
            "priority": "high",
            "source_page": 22,
            "source_text": "Data retention policies require all evaluation records to be maintained for 7 years minimum",
            "validation_status": "pending",
            "evidence": {
                "text": "Storage must comply with GDPR, CCPA, and other relevant data protection regulations",
                "location": "Section 7.1 - Compliance Standards",
                "confidence": 0.93
            }
        },
        {
            "id": "req_007",
            "category": "calibration_sessions",
            "description": "Team calibration sessions must occur bi-weekly with all annotators to review evaluation criteria and maintain consistency",
            "summary": "Bi-weekly calibration sessions",
            "confidence": 0.90,
            "priority": "high",
            "source_page": 25,
            "source_text": "Mandatory bi-weekly calibration sessions ensure all team members apply consistent evaluation criteria",
            "validation_status": "pending",
            "evidence": {
                "text": "Sessions include review of edge cases, updates to guidelines, and consistency metrics",
                "location": "Section 8.1 - Team Calibration",
                "confidence": 0.90
            }
        },
        {
            "id": "req_008",
            "category": "performance_monitoring",
            "description": "Individual performance dashboards must track accuracy, consistency, throughput, and quality scores in real-time",
            "summary": "Real-time performance dashboard requirement",
            "confidence": 0.88,
            "priority": "medium",
            "source_page": 28,
            "source_text": "Performance monitoring dashboards provide real-time visibility into individual and team metrics",
            "validation_status": "pending",
            "evidence": {
                "text": "Dashboards must display accuracy, consistency, throughput, and quality scores with trend analysis",
                "location": "Section 9.2 - Performance Monitoring",
                "confidence": 0.88
            }
        }
    ]

    # Quality rules derived from requirements
    quality_rules = [
        {
            "id": "rule_001",
            "name": "Consistency Threshold",
            "description": "Minimum 95% consistency score required",
            "type": "consistency",
            "threshold": 95,
            "severity": "critical",
            "automation_level": "automated"
        },
        {
            "id": "rule_002",
            "name": "Training Completion",
            "description": "40-hour training with 90% assessment",
            "type": "completeness",
            "threshold": 90,
            "severity": "critical",
            "automation_level": "manual"
        },
        {
            "id": "rule_003",
            "name": "Audit Coverage",
            "description": "Weekly 5% quality audit",
            "type": "accuracy",
            "threshold": 5,
            "severity": "high",
            "automation_level": "assisted"
        }
    ]

    # Create comprehensive data package
    extraction_data = {
        "metadata": {
            "source": "Amazon 3P Consistency Evaluation SOP V8",
            "extraction_date": datetime.now().isoformat(),
            "total_pages": 35,
            "confidence_avg": 0.91
        },
        "requirements": requirements,
        "quality_rules": quality_rules,
        "quality_rubrics": [{
            "id": "rubric_001",
            "name": "Amazon 3P Consistency Standards",
            "description": "Comprehensive quality assessment for consistency evaluation",
            "rules": ["rule_001", "rule_002", "rule_003"],
            "passing_score": 90
        }],
        "quality_gates": [{
            "id": "gate_001",
            "name": "Production Readiness Gate",
            "description": "Ensure annotators meet all requirements before production work",
            "rubrics": ["rubric_001"],
            "block_on_failure": True
        }],
        "personas": {
            "qa_manager": {
                "focus": "Quality metrics and consistency standards",
                "extracted": 3,
                "confidence": 0.92
            },
            "domain_expert": {
                "focus": "Edge case handling and escalation procedures",
                "extracted": 2,
                "confidence": 0.88
            },
            "compliance_officer": {
                "focus": "Data retention and regulatory compliance",
                "extracted": 1,
                "confidence": 0.93
            }
        },
        "skills_needed": [
            "consistency_evaluation",
            "quality_assurance",
            "data_annotation",
            "compliance",
            "training_delivery"
        ],
        "resource_estimates": {
            "setup_hours": 120,
            "weekly_hours": 40,
            "team_size": 5
        },
        "business_impact": {
            "annual_savings": 450000,
            "time_reduction": 65,
            "quality_improvement": 28,
            "roi_months": 6
        },
        "category_analysis": [
            {"category": "quality_requirements", "count": 1, "avg_confidence": 0.94},
            {"category": "workflow_steps", "count": 1, "avg_confidence": 0.91},
            {"category": "training_requirements", "count": 1, "avg_confidence": 0.96},
            {"category": "quality_metrics", "count": 1, "avg_confidence": 0.89},
            {"category": "edge_case_handling", "count": 1, "avg_confidence": 0.87},
            {"category": "compliance_requirements", "count": 1, "avg_confidence": 0.93},
            {"category": "calibration_sessions", "count": 1, "avg_confidence": 0.90},
            {"category": "performance_monitoring", "count": 1, "avg_confidence": 0.88}
        ]
    }

    # Save to frontend data directory
    output_dir = Path("/home/anishehta/agenticquality/frontend-main-new/public/data")
    output_dir.mkdir(parents=True, exist_ok=True)

    # Save main extraction
    with open(output_dir / "amazon_extraction.json", "w") as f:
        json.dump(extraction_data, f, indent=2, default=str)

    # Save component-specific views
    # Evidence Viewer
    with open(output_dir / "evidence_viewer_data.json", "w") as f:
        json.dump({
            "requirements": requirements[:5],
            "personas": extraction_data["personas"],
            "source_document": {
                "name": "Amazon 3P Consistency Evaluation SOP V8",
                "pages": 35,
                "sections": ["Quality Standards", "Review Procedures", "Training", "Compliance"]
            }
        }, f, indent=2, default=str)

    # QM Designer
    with open(output_dir / "qm_designer_data.json", "w") as f:
        json.dump({
            "rules": quality_rules,
            "rubrics": extraction_data["quality_rubrics"],
            "gates": extraction_data["quality_gates"]
        }, f, indent=2, default=str)

    # Analysis Tables
    with open(output_dir / "analysis_tables_data.json", "w") as f:
        json.dump({
            "summary": {
                "total_requirements": len(requirements),
                "avg_confidence": 0.91,
                "categories": 8,
                "high_priority": 4
            },
            "requirements": requirements,
            "category_performance": extraction_data["category_analysis"],
            "business_impact": extraction_data["business_impact"]
        }, f, indent=2, default=str)

    print("✅ Amazon extraction data created successfully!")
    print(f"📁 Data saved to: {output_dir}")
    print(f"📊 Extracted {len(requirements)} requirements")
    print(f"🤖 Generated {len(quality_rules)} quality rules")
    print(f"💰 Estimated annual savings: ${extraction_data['business_impact']['annual_savings']:,}")

    return extraction_data

if __name__ == "__main__":
    create_amazon_extraction()