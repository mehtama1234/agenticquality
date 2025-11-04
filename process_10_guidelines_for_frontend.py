#!/usr/bin/env python3
"""
Process 10 Guidelines for Frontend Data Architecture
Extracts comprehensive data from 10 diverse guidelines and generates
frontend-compatible datasets for testing the data switching system.
"""

import os
import json
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Any, Optional
import hashlib

# Import the guideline analysis pipeline
import sys
sys.path.append('/home/anishehta/agenticquality')
from guideline_analysis_pipeline import GuidelineAnalysisPipeline

class FrontendDatasetGenerator:
    def __init__(self, output_dir: str = "frontend_guideline_datasets"):
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True)
        self.pipeline = GuidelineAnalysisPipeline()

        # Guidelines to process (diverse set)
        self.guidelines = [
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/3P Consistency Evaluation SOP V8.pdf",
                "id": "amazon_consistency",
                "domain": "ecommerce",
                "title": "Amazon 3P Consistency Evaluation",
                "description": "E-commerce product consistency evaluation guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/3P Relevance Evaluation SOP V12 Final.pdf",
                "id": "amazon_relevance",
                "domain": "ecommerce",
                "title": "Amazon 3P Relevance Evaluation",
                "description": "E-commerce product relevance evaluation guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/Localization SOP v3.4- 3P.pdf",
                "id": "amazon_localization",
                "domain": "localization",
                "title": "Amazon Localization Guidelines",
                "description": "Multi-language content localization guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/[Guardrails] PII Launch Kit (Vendor-Facing) v1.1 3 1.pdf",
                "id": "amazon_pii",
                "domain": "privacy",
                "title": "Amazon PII Protection Guidelines",
                "description": "Personal information protection and privacy guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data collection/HandGesture/Hand Gestures - Holding Objects II - Guide.pdf",
                "id": "hand_gestures",
                "domain": "computer_vision",
                "title": "Hand Gesture Data Collection",
                "description": "Computer vision hand gesture annotation guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data collection/Polaris Text Collection/Polaris Text Collection QA Guide_v4 .pdf",
                "id": "polaris_qa",
                "domain": "text_quality",
                "title": "Polaris Text Collection QA",
                "description": "Text collection quality assurance guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data collection/Shinmachi/Shinmachi - Further Guidelines - vendor (1).pdf",
                "id": "shinmachi",
                "domain": "data_collection",
                "title": "Shinmachi Data Collection",
                "description": "Specialized data collection methodology guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/[P&C] College-Level Question Sourcing HiL Data Request (1).pdf",
                "id": "college_qa",
                "domain": "education",
                "title": "College-Level Q&A Guidelines",
                "description": "Educational content quality assurance guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/[BDT] [Vendor-facing Guidelines] Multilingual Guardrails Fake PII Collection (Lang-Agnostic) v1.0 (1).pdf",
                "id": "multilingual_pii",
                "domain": "multilingual",
                "title": "Multilingual PII Detection",
                "description": "Cross-language privacy protection guidelines"
            },
            {
                "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data collection/Polaris Text Collection/Polaris Text Collection Participant Guide_v1.4.pdf",
                "id": "polaris_participant",
                "domain": "text_collection",
                "title": "Polaris Participant Guidelines",
                "description": "Text collection participant instruction guidelines"
            }
        ]

    def generate_use_case_id(self, guideline_id: str, source: str = "guideline") -> str:
        """Generate frontend-compatible use case ID"""
        return f"{source}-{guideline_id}"

    def get_domain_icon(self, domain: str) -> str:
        """Get appropriate icon for domain"""
        icons = {
            "ecommerce": "🛒",
            "localization": "🌍",
            "privacy": "🔒",
            "computer_vision": "👁️",
            "text_quality": "📝",
            "data_collection": "📊",
            "education": "🎓",
            "multilingual": "🗣️",
            "text_collection": "📚",
            "medical": "🏥",
            "financial": "🏦",
            "legal": "⚖️"
        }
        return icons.get(domain, "📄")

    def get_domain_colors(self, domain: str) -> tuple:
        """Get primary and accent colors for domain"""
        colors = {
            "ecommerce": ("#FF6B35", "#FFE5DC"),
            "localization": ("#4ECDC4", "#E0F7F5"),
            "privacy": ("#45B7D1", "#E5F3FF"),
            "computer_vision": ("#96CEB4", "#E8F5E8"),
            "text_quality": ("#FECA57", "#FFF9E5"),
            "data_collection": ("#FF9FF3", "#FFEEFE"),
            "education": ("#54A0FF", "#E5F0FF"),
            "multilingual": ("#5F27CD", "#F0E5FF"),
            "text_collection": ("#00D2D3", "#E0FFFE"),
            "medical": ("#FF6B6B", "#FFE0E0"),
            "financial": ("#4F46E5", "#E0E7FF"),
            "legal": ("#10B981", "#D1FAE5")
        }
        return colors.get(domain, ("#6B7280", "#F3F4F6"))

    def process_guideline(self, guideline: Dict) -> Optional[Dict]:
        """Process a single guideline and extract comprehensive data"""
        print(f"\n🔄 Processing: {guideline['title']}")

        if not Path(guideline["path"]).exists():
            print(f"❌ File not found: {guideline['path']}")
            return None

        try:
            # Read file content with multiple encoding attempts
            content = None
            for encoding in ['utf-8', 'latin-1', 'cp1252', 'iso-8859-1']:
                try:
                    with open(guideline["path"], 'r', encoding=encoding) as f:
                        content = f.read()
                    break
                except UnicodeDecodeError:
                    continue

            if content is None:
                print(f"❌ Unable to decode file: {guideline['path']}")
                return None

            # Create metadata for pipeline
            metadata = {
                "id": guideline["id"],
                "title": guideline["title"],
                "domain": guideline["domain"],
                "path": guideline["path"]
            }

            # Extract with pipeline
            result = self.pipeline.analyze_guideline_complete(content, metadata)

            if not result:
                print(f"❌ Pipeline failed for {guideline['title']}")
                return None

            # Transform to frontend schema
            use_case_id = self.generate_use_case_id(guideline["id"])
            primary_color, accent_color = self.get_domain_colors(guideline["domain"])

            frontend_data = {
                "metadata": {
                    "id": use_case_id,
                    "source": "guideline",
                    "domain": guideline["domain"],
                    "label": guideline["title"],
                    "description": guideline["description"],
                    "icon": self.get_domain_icon(guideline["domain"]),
                    "primaryColor": primary_color,
                    "accentColor": accent_color,
                    "lastUpdated": datetime.now().isoformat(),
                    "dataCompleteness": 100
                },
                "guidelines": {
                    "total": 1,
                    "processed": 1,
                    "items": [{
                        "id": guideline["id"],
                        "title": guideline["title"],
                        "domain": guideline["domain"],
                        "pages": result.get("total_pages", 0),
                        "dateProcessed": datetime.now().isoformat(),
                        "extractionTime": result.get("processing_time", 0)
                    }]
                },
                "agents": self.transform_agents(result.get("agents", [])),
                "rubrics": self.transform_rubrics(result.get("rubrics", [])),
                "requirements": self.transform_requirements(result.get("requirements", [])),
                "extractionCategories": self.transform_categories(result.get("categories", [])),
                "workflow": self.transform_workflow(result.get("workflow", {})),
                "personas": self.transform_personas(result.get("personas", [])),
                "knowledgeGraph": self.transform_knowledge_graph(result.get("knowledge_graph", {})),
                "businessMetrics": self.generate_business_metrics(result),
                "humanFeedback": self.generate_human_feedback(result),
                "universalComponents": self.generate_universal_components(result)
            }

            print(f"✅ Processed {guideline['title']}: {len(frontend_data['agents']['items'])} agents, {len(frontend_data['rubrics']['items'])} rubrics")
            return frontend_data

        except Exception as e:
            print(f"❌ Error processing {guideline['title']}: {str(e)}")
            return None

    def transform_agents(self, agents: List[Dict]) -> Dict:
        """Transform agents to frontend schema"""
        if not agents:
            return {"total": 0, "byType": {"aiAgents": 0, "qualityAgents": 0, "hybridAgents": 0}, "items": []}

        transformed = []
        for agent in agents:
            transformed.append({
                "id": agent.get("id", f"agent_{len(transformed)}"),
                "name": agent.get("name", "Unknown Agent"),
                "domain": agent.get("domain", "general"),
                "type": agent.get("type", "AI_AGENT"),
                "capability": agent.get("capability", "General processing capability"),
                "confidence": agent.get("confidence", 85),
                "sourceType": agent.get("source_type", "INFERRED"),
                "sourceEvidence": agent.get("evidence", "Extracted from guideline"),
                "automationPotential": agent.get("automation_potential", 75),
                "createdAt": datetime.now().isoformat()
            })

        # Count by type
        by_type = {"aiAgents": 0, "qualityAgents": 0, "hybridAgents": 0}
        for agent in transformed:
            if agent["type"] == "AI_AGENT":
                by_type["aiAgents"] += 1
            elif agent["type"] == "QUALITY_AGENT":
                by_type["qualityAgents"] += 1
            else:
                by_type["hybridAgents"] += 1

        return {"total": len(transformed), "byType": by_type, "items": transformed}

    def transform_rubrics(self, rubrics: List[Dict]) -> Dict:
        """Transform rubrics to frontend schema"""
        if not rubrics:
            return {"total": 0, "byType": {"BINARY": 0, "THRESHOLD": 0, "MULTI_CRITERIA": 0, "HYBRID": 0, "CUSTOM": 0}, "items": []}

        transformed = []
        for rubric in rubrics:
            transformed.append({
                "id": rubric.get("id", f"rubric_{len(transformed)}"),
                "name": rubric.get("name", "Quality Rubric"),
                "type": rubric.get("type", "THRESHOLD"),
                "evaluationCriteria": rubric.get("criteria", "Quality evaluation criteria"),
                "scoringMethod": rubric.get("scoring_method", "Automated scoring"),
                "passingThreshold": rubric.get("threshold", "85%"),
                "failureConditions": rubric.get("failure_conditions", "Below threshold"),
                "automationPotential": rubric.get("automation_potential", 70),
                "sourceType": rubric.get("source_type", "INFERRED"),
                "sourceEvidence": rubric.get("evidence", "Extracted from guideline"),
                "confidence": rubric.get("confidence", 80)
            })

        # Count by type
        by_type = {"BINARY": 0, "THRESHOLD": 0, "MULTI_CRITERIA": 0, "HYBRID": 0, "CUSTOM": 0}
        for rubric in transformed:
            rubric_type = rubric["type"]
            if rubric_type in by_type:
                by_type[rubric_type] += 1

        return {"total": len(transformed), "byType": by_type, "items": transformed}

    def transform_requirements(self, requirements: List[Dict]) -> Dict:
        """Transform requirements to frontend schema"""
        if not requirements:
            return {"total": 0, "byCategory": {}, "byPriority": {"critical": 0, "high": 0, "medium": 0, "low": 0}, "items": []}

        transformed = []
        by_category = {}
        by_priority = {"critical": 0, "high": 0, "medium": 0, "low": 0}

        for req in requirements:
            category = req.get("category", "General")
            priority = req.get("priority", "medium")

            transformed.append({
                "id": req.get("id", f"req_{len(transformed)}"),
                "category": category,
                "text": req.get("text", "Quality requirement"),
                "priority": priority,
                "confidence": req.get("confidence", 75),
                "sourceType": req.get("source_type", "INFERRED"),
                "sourceEvidence": req.get("evidence", "Extracted from guideline"),
                "validationStatus": "approved"
            })

            # Count by category
            by_category[category] = by_category.get(category, 0) + 1

            # Count by priority
            if priority in by_priority:
                by_priority[priority] += 1

        return {"total": len(transformed), "byCategory": by_category, "byPriority": by_priority, "items": transformed}

    def transform_categories(self, categories: List[Dict]) -> Dict:
        """Transform extraction categories to frontend schema"""
        if not categories:
            return {"total": 0, "items": []}

        transformed = []
        for cat in categories:
            transformed.append({
                "id": cat.get("id", f"cat_{len(transformed)}"),
                "name": cat.get("name", "Category"),
                "itemsExtracted": cat.get("count", 0),
                "examples": cat.get("examples", ["Example item"]),
                "businessValue": cat.get("business_value", "Provides business value"),
                "automationPotential": cat.get("automation_potential", 60)
            })

        return {"total": len(transformed), "items": transformed}

    def transform_workflow(self, workflow: Dict) -> Dict:
        """Transform workflow to frontend schema"""
        if not workflow:
            return {"stages": [], "totalDuration": "0 minutes", "automationLevel": 0, "qualityGates": []}

        stages = []
        for i, stage in enumerate(workflow.get("stages", [])):
            stages.append({
                "id": f"stage_{i}",
                "name": stage.get("name", f"Stage {i+1}"),
                "description": stage.get("description", "Processing stage"),
                "order": i + 1,
                "duration": stage.get("duration", "5 minutes"),
                "automationType": stage.get("automation_type", "semi-automated"),
                "requiredAgents": stage.get("agents", []),
                "qualityGates": []
            })

        return {
            "stages": stages,
            "totalDuration": workflow.get("total_duration", "30 minutes"),
            "automationLevel": workflow.get("automation_level", 65),
            "qualityGates": []
        }

    def transform_personas(self, personas: List[Dict]) -> Dict:
        """Transform personas to frontend schema"""
        if not personas:
            return {"total": 0, "items": []}

        transformed = []
        for persona in personas:
            transformed.append({
                "id": persona.get("id", f"persona_{len(transformed)}"),
                "name": persona.get("name", "Expert Persona"),
                "role": persona.get("role", "Subject Matter Expert"),
                "focus": persona.get("focus", "Quality assurance"),
                "itemsExtracted": persona.get("items_extracted", 0),
                "confidence": persona.get("confidence", 80),
                "insights": persona.get("insights", ["Key insight"]),
                "strengths": persona.get("strengths", ["Domain expertise"]),
                "limitations": persona.get("limitations", ["Scope limited to domain"])
            })

        return {"total": len(transformed), "items": transformed}

    def transform_knowledge_graph(self, kg: Dict) -> Dict:
        """Transform knowledge graph to frontend schema"""
        if not kg:
            return {"nodes": 0, "relationships": 0, "items": []}

        items = []
        for rel in kg.get("relationships", []):
            items.append({
                "id": rel.get("id", f"rel_{len(items)}"),
                "sourceType": rel.get("source_type", "Requirement"),
                "targetType": rel.get("target_type", "Agent"),
                "relationshipType": rel.get("relationship", "related_to"),
                "count": rel.get("count", 1),
                "strength": rel.get("strength", "medium"),
                "examples": rel.get("examples", ["Example relationship"])
            })

        return {
            "nodes": kg.get("nodes", 0),
            "relationships": len(items),
            "items": items
        }

    def generate_business_metrics(self, result: Dict) -> Dict:
        """Generate business metrics based on extraction results"""
        agent_count = len(result.get("agents", []))
        requirement_count = len(result.get("requirements", []))

        # Calculate metrics based on extracted data
        time_reduction = min(85, 40 + (agent_count * 2))
        annual_savings = requirement_count * 50000  # $50k per requirement automated
        automation_rate = min(90, 30 + (agent_count * 3))

        return {
            "timeReduction": {
                "current": "120 minutes",
                "optimized": f"{max(15, 120 - (agent_count * 10))} minutes",
                "percentage": time_reduction
            },
            "accuracyImprovement": {
                "baseline": 70,
                "current": min(95, 70 + (requirement_count * 2)),
                "target": 95
            },
            "costSavings": {
                "annual": annual_savings,
                "perTransaction": max(25, requirement_count * 5),
                "breakdown": {
                    "automation": annual_savings * 0.6,
                    "quality_improvement": annual_savings * 0.4
                }
            },
            "scaleCapability": {
                "current": 100,
                "optimized": 100 + (agent_count * 50),
                "multiplier": max(2, agent_count // 2)
            },
            "automationRate": {
                "current": 25,
                "target": automation_rate,
                "fullyAutomated": automation_rate - 20,
                "semiAutomated": 20
            },
            "roi": {
                "months": max(3, 12 - agent_count),
                "totalSavings": annual_savings,
                "investmentRequired": annual_savings // 3
            }
        }

    def generate_human_feedback(self, result: Dict) -> Dict:
        """Generate human feedback data"""
        return {
            "total": len(result.get("requirements", [])) * 5,
            "approvalRate": 85,
            "correctionRate": 15,
            "items": [],
            "learningInsights": [{
                "id": "insight_001",
                "pattern": "Domain-specific validation improves accuracy",
                "frequency": 8,
                "impact": "high",
                "recommendation": "Implement domain-specific quality gates",
                "priority": "high",
                "confidenceGain": 12
            }]
        }

    def generate_universal_components(self, result: Dict) -> List[Dict]:
        """Generate universal components based on extraction"""
        return [
            {
                "id": "comp_001",
                "name": "Domain-Specific Validator",
                "coverage": "100%",
                "reusability": 85,
                "purpose": "Validates content according to domain rules",
                "status": "ready"
            },
            {
                "id": "comp_002",
                "name": "Quality Gate Orchestrator",
                "coverage": "95%",
                "reusability": 90,
                "purpose": "Manages quality checkpoints in workflow",
                "status": "ready"
            }
        ]

    def process_all_guidelines(self):
        """Process all guidelines and generate frontend datasets"""
        print("🚀 Processing 10 Guidelines for Frontend Data Architecture")
        print("=" * 60)

        all_datasets = {}
        use_case_metadata = []

        for i, guideline in enumerate(self.guidelines, 1):
            print(f"\n📋 [{i}/10] Processing {guideline['title']}")

            dataset = self.process_guideline(guideline)
            if dataset:
                use_case_id = self.generate_use_case_id(guideline["id"])
                all_datasets[use_case_id] = dataset
                use_case_metadata.append(dataset["metadata"])

                # Save individual dataset
                output_file = self.output_dir / f"{use_case_id}.json"
                with open(output_file, 'w') as f:
                    json.dump(dataset, f, indent=2)
                print(f"💾 Saved: {output_file}")

        # Generate master datasets file
        master_file = self.output_dir / "all_guideline_datasets.json"
        with open(master_file, 'w') as f:
            json.dump(all_datasets, f, indent=2)

        # Generate use cases metadata for frontend
        metadata_file = self.output_dir / "use_cases_metadata.json"
        with open(metadata_file, 'w') as f:
            json.dump(use_case_metadata, f, indent=2)

        # Generate summary
        summary = {
            "total_processed": len(all_datasets),
            "domains": list(set(meta["domain"] for meta in use_case_metadata)),
            "total_agents": sum(ds["agents"]["total"] for ds in all_datasets.values()),
            "total_rubrics": sum(ds["rubrics"]["total"] for ds in all_datasets.values()),
            "total_requirements": sum(ds["requirements"]["total"] for ds in all_datasets.values()),
            "processed_at": datetime.now().isoformat()
        }

        summary_file = self.output_dir / "processing_summary.json"
        with open(summary_file, 'w') as f:
            json.dump(summary, f, indent=2)

        print(f"\n🎉 Processing Complete!")
        print(f"📊 Summary:")
        print(f"   • Processed: {summary['total_processed']} guidelines")
        print(f"   • Domains: {', '.join(summary['domains'])}")
        print(f"   • Total Agents: {summary['total_agents']}")
        print(f"   • Total Rubrics: {summary['total_rubrics']}")
        print(f"   • Total Requirements: {summary['total_requirements']}")
        print(f"📁 Output: {self.output_dir}")

        return all_datasets, use_case_metadata

def main():
    """Main execution function"""
    generator = FrontendDatasetGenerator()
    datasets, metadata = generator.process_all_guidelines()

    print(f"\n✅ Generated {len(datasets)} frontend-compatible datasets")
    print("🔄 Ready to update frontend data provider!")

if __name__ == "__main__":
    main()