#!/usr/bin/env python3
"""
Process Amazon Consistency SOP through the extraction pipeline
and generate real data for frontend showcase
"""

import json
import os
import sys
from datetime import datetime
from pathlib import Path

# Add parent directory to path
sys.path.append('/home/anishehta/agenticquality')

# Import the existing pipeline
from guideline_analysis_pipeline import GuidelineAnalysisPipeline

def process_amazon_guideline():
    """Process Amazon's 3P Consistency Evaluation SOP"""

    # Initialize pipeline
    pipeline = GuidelineAnalysisPipeline()

    # File path
    guideline_path = "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/3P Consistency Evaluation SOP V8.pdf"

    print(f"📚 Processing Amazon Guideline: 3P Consistency Evaluation SOP V8")
    print("=" * 60)

    # Process the guideline
    try:
        # First extract text from PDF
        import PyPDF2
        with open(guideline_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            guideline_content = ""
            for page_num in range(len(pdf_reader.pages)):
                page = pdf_reader.pages[page_num]
                guideline_content += page.extract_text()

        # Prepare metadata
        guideline_metadata = {
            "filename": "3P Consistency Evaluation SOP V8.pdf",
            "title": "3P Consistency Evaluation SOP V8",
            "source": "Amazon",
            "domain": "quality_assurance",
            "pages": len(pdf_reader.pages),
            "version": "8.0"
        }

        # Analyze the guideline
        result = pipeline.analyze_guideline_complete(guideline_content, guideline_metadata)

        # Save raw results
        output_dir = Path("/home/anishehta/agenticquality/frontend-main-new/public/data")
        output_dir.mkdir(parents=True, exist_ok=True)

        # Transform for frontend components
        frontend_data = transform_for_frontend(result)

        # Save different views for different components

        # 1. Evidence Viewer Data
        evidence_data = {
            "requirements": frontend_data["requirements"][:5],  # Top 5 for demo
            "personas": frontend_data["personas"],
            "confidence_scores": frontend_data["confidence_scores"],
            "source_documents": frontend_data["source_documents"]
        }
        with open(output_dir / "evidence_viewer_data.json", "w") as f:
            json.dump(evidence_data, f, indent=2, default=str)

        # 2. QM Designer Data
        qm_data = {
            "rules": frontend_data["quality_rules"],
            "rubrics": frontend_data["quality_rubrics"],
            "gates": frontend_data["quality_gates"]
        }
        with open(output_dir / "qm_designer_data.json", "w") as f:
            json.dump(qm_data, f, indent=2, default=str)

        # 3. Resource Planning Data
        resource_data = {
            "estimated_hours": frontend_data["resource_estimates"],
            "skill_requirements": frontend_data["skills_needed"],
            "team_allocation": frontend_data["team_suggestions"]
        }
        with open(output_dir / "resource_planning_data.json", "w") as f:
            json.dump(resource_data, f, indent=2, default=str)

        # 4. Analysis Tables Data
        table_data = {
            "summary": frontend_data["summary_stats"],
            "requirements_table": frontend_data["requirements"],
            "category_performance": frontend_data["category_analysis"],
            "business_impact": frontend_data["business_impact"]
        }
        with open(output_dir / "analysis_tables_data.json", "w") as f:
            json.dump(table_data, f, indent=2, default=str)

        # 5. Human Feedback Demo Data
        feedback_data = {
            "items_for_review": [
                {
                    "id": req["id"],
                    "content": req["description"],
                    "confidence": req["confidence"],
                    "needs_review": req["confidence"] < 0.85
                }
                for req in frontend_data["requirements"][:10]
            ]
        }
        with open(output_dir / "feedback_demo_data.json", "w") as f:
            json.dump(feedback_data, f, indent=2, default=str)

        print("\n✅ Processing Complete!")
        print(f"📊 Extracted {len(frontend_data['requirements'])} requirements")
        print(f"🤖 Generated {len(frontend_data['quality_rules'])} quality rules")
        print(f"👥 Identified {len(frontend_data['skills_needed'])} skill requirements")
        print(f"💰 Estimated savings: ${frontend_data['business_impact']['annual_savings']:,}")
        print(f"\n📁 Data saved to: {output_dir}")

        return frontend_data

    except Exception as e:
        print(f"❌ Error processing guideline: {e}")
        import traceback
        traceback.print_exc()
        return None

def transform_for_frontend(pipeline_result):
    """Transform pipeline results for frontend components"""

    # Extract requirements with enhanced metadata
    requirements = []
    for i, req in enumerate(pipeline_result.get("requirements", [])):
        requirements.append({
            "id": f"req_{i+1:03d}",
            "category": req.get("category", "general"),
            "description": req.get("text", ""),
            "summary": req.get("summary", req.get("text", "")[:100] + "..."),
            "confidence": req.get("confidence_score", 0.85),
            "priority": "high" if "must" in req.get("text", "").lower() else "medium",
            "source_page": req.get("page", 1),
            "source_text": req.get("original_text", req.get("text", "")),
            "validation_status": "pending"
        })

    # Generate quality rules from requirements
    quality_rules = []
    for req in requirements[:10]:  # Top 10 become rules
        if "consistency" in req["description"].lower():
            rule_type = "consistency"
        elif "accuracy" in req["description"].lower():
            rule_type = "accuracy"
        elif "complete" in req["description"].lower():
            rule_type = "completeness"
        else:
            rule_type = "timeliness"

        quality_rules.append({
            "id": f"rule_{len(quality_rules)+1:03d}",
            "name": req["summary"][:50],
            "description": req["description"],
            "type": rule_type,
            "threshold": 85 if req["priority"] == "medium" else 95,
            "severity": req["priority"],
            "automation_level": "automated" if req["confidence"] > 0.9 else "manual"
        })

    # Create rubrics
    quality_rubrics = [{
        "id": "rubric_001",
        "name": "Amazon 3P Consistency Standards",
        "description": "Comprehensive quality assessment for consistency evaluation",
        "rules": [r["id"] for r in quality_rules[:5]],
        "passing_score": 90
    }]

    # Create gates
    quality_gates = [{
        "id": "gate_001",
        "name": "Pre-Production Quality Gate",
        "description": "Ensure consistency standards before production",
        "rubrics": ["rubric_001"],
        "block_on_failure": True
    }]

    # Extract personas
    personas = pipeline_result.get("llm_personas", {})

    # Skills and resources
    skills_needed = extract_skills(requirements)

    # Business impact
    num_requirements = len(requirements)
    business_impact = {
        "annual_savings": num_requirements * 5000,  # $5K per automated requirement
        "time_reduction": min(75, num_requirements * 2),  # 2% per requirement, max 75%
        "quality_improvement": min(25, num_requirements * 0.5),  # 0.5% per requirement
        "roi_months": max(3, 12 - num_requirements // 10)  # Faster ROI with more requirements
    }

    return {
        "requirements": requirements,
        "quality_rules": quality_rules,
        "quality_rubrics": quality_rubrics,
        "quality_gates": quality_gates,
        "personas": personas,
        "confidence_scores": [req["confidence"] for req in requirements],
        "source_documents": [{
            "name": "3P Consistency Evaluation SOP V8.pdf",
            "pages": 50,
            "sections": ["Introduction", "Standards", "Procedures", "Quality Metrics"]
        }],
        "skills_needed": skills_needed,
        "resource_estimates": {
            "setup_hours": 40,
            "weekly_hours": 20,
            "team_size": 3
        },
        "team_suggestions": [
            {"role": "Quality Manager", "allocation": 25},
            {"role": "Senior Annotator", "allocation": 50},
            {"role": "Data Analyst", "allocation": 25}
        ],
        "summary_stats": {
            "total_requirements": len(requirements),
            "high_priority": len([r for r in requirements if r["priority"] == "high"]),
            "avg_confidence": sum(r["confidence"] for r in requirements) / len(requirements) if requirements else 0,
            "automation_potential": len([r for r in requirements if r["confidence"] > 0.85])
        },
        "category_analysis": analyze_categories(requirements),
        "business_impact": business_impact
    }

def extract_skills(requirements):
    """Extract skill requirements from requirements text"""
    skills = set()
    skill_keywords = {
        "consistency": ["consistency evaluation", "quality review"],
        "annotation": ["data annotation", "labeling"],
        "quality": ["quality assurance", "QA"],
        "compliance": ["compliance", "regulatory"],
        "analysis": ["data analysis", "metrics"]
    }

    for req in requirements:
        text = req["description"].lower()
        for skill, keywords in skill_keywords.items():
            if any(kw in text for kw in keywords):
                skills.add(skill)

    return list(skills)

def analyze_categories(requirements):
    """Analyze performance by category"""
    categories = {}
    for req in requirements:
        cat = req["category"]
        if cat not in categories:
            categories[cat] = {
                "count": 0,
                "total_confidence": 0,
                "high_priority": 0
            }
        categories[cat]["count"] += 1
        categories[cat]["total_confidence"] += req["confidence"]
        if req["priority"] == "high":
            categories[cat]["high_priority"] += 1

    return [
        {
            "category": cat,
            "items": data["count"],
            "avg_confidence": data["total_confidence"] / data["count"],
            "high_priority_count": data["high_priority"]
        }
        for cat, data in categories.items()
    ]

if __name__ == "__main__":
    process_amazon_guideline()