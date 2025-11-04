#!/usr/bin/env python3
"""
Process 1-2 Guidelines with Enhanced Pipeline
============================================
Runs 1-2 real guidelines through the enhanced pipeline with LLM personas
and stores results in the learning repository for pattern analysis.
"""
import asyncio
import json
import logging
from pathlib import Path
import sys
import os

# Add backend-moe to path
sys.path.append(str(Path(__file__).parent / "backend-moe"))

from src.pipeline.enhanced_unified_pipeline import EnhancedUnifiedPipelineOrchestrator
from src.learning_repository.guideline_storage import GuidelineLearningStorage
from src.intelligence.llm_persona_engine import LLMPersonaEngine

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

async def process_guidelines():
    """Process 1-2 guidelines and store results"""

    # Initialize components
    logger.info("🚀 Initializing Enhanced Pipeline with LLM Personas")
    pipeline = EnhancedUnifiedPipelineOrchestrator()
    storage = GuidelineLearningStorage()

    # Select 2 guidelines to process
    guidelines = [
        {
            "name": "Amazon PII Launch Kit",
            "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/[Guardrails] PII Launch Kit (Vendor-Facing) v1.1 3 1.pdf",
            "domain": "data_protection"
        },
        {
            "name": "Amazon Localization SOP",
            "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/Localization SOP v3.4- 3P.pdf",
            "domain": "localization"
        }
    ]

    logger.info(f"📝 Processing {len(guidelines)} guidelines:")
    for g in guidelines:
        logger.info(f"  • {g['name']} ({g['domain']})")

    results = []

    for i, guideline in enumerate(guidelines, 1):
        logger.info(f"\n{'='*80}")
        logger.info(f"📋 Processing Guideline {i}/{len(guidelines)}: {guideline['name']}")
        logger.info(f"{'='*80}")

        try:
            # Process through enhanced pipeline
            result = await pipeline.process_guideline(
                file_path=guideline["path"],
                metadata={
                    "domain": guideline["domain"],
                    "client": "Amazon",
                    "guideline_name": guideline["name"]
                }
            )

            # Store in learning repository
            extraction_id = await storage.store_extraction(
                guideline_path=guideline["path"],
                extraction_result=result,
                metadata={
                    "domain": guideline["domain"],
                    "client_anonymized": "Client_A",  # Anonymize for learning
                    "guideline_name": guideline["name"]
                }
            )

            logger.info(f"✅ Stored extraction with ID: {extraction_id}")
            results.append({
                "guideline": guideline["name"],
                "extraction_id": extraction_id,
                "result": result
            })

            # Show key extractions
            logger.info(f"\n📊 Key Extractions for {guideline['name']}:")
            logger.info(f"  Requirements: {len(result.extracted_requirements)}")
            logger.info(f"  Workflow Stages: {len(result.workflow_design.stages) if result.workflow_design else 0}")
            logger.info(f"  Agents Recommended: {len(result.agent_recommendations)}")
            logger.info(f"  Quality Metrics: {len(result.quality_rubric.criteria) if result.quality_rubric else 0}")

        except Exception as e:
            logger.error(f"❌ Error processing {guideline['name']}: {str(e)}")
            continue

    # Analyze patterns after processing
    logger.info(f"\n{'='*80}")
    logger.info("🔍 PATTERN ANALYSIS AFTER PROCESSING")
    logger.info(f"{'='*80}")

    # Get statistics
    stats = await storage.get_statistics()
    logger.info(f"\n📈 Learning Repository Statistics:")
    logger.info(f"  Total Guidelines Processed: {stats['total_guidelines']}")
    logger.info(f"  Domains Covered: {stats['domains_covered']}")
    logger.info(f"  Total Requirements Extracted: {stats['total_requirements']}")
    logger.info(f"  Unique Agents Identified: {stats['unique_agents']}")

    # Find common patterns
    common_agents = await storage.find_common_agents(min_frequency=1)
    logger.info(f"\n🤖 Common Agents Across Guidelines:")
    for agent_type, frequency in common_agents.items():
        logger.info(f"  • {agent_type}: appears in {frequency} guidelines")

    # Domain patterns
    domain_patterns = await storage.get_domain_patterns()
    logger.info(f"\n🏗️ Domain-Specific Patterns:")
    for domain, patterns in domain_patterns.items():
        logger.info(f"  • {domain}:")
        logger.info(f"    - Avg requirements: {patterns.get('avg_requirements', 'N/A')}")
        logger.info(f"    - Common workflow stages: {patterns.get('common_stages', [])}")

    # Save summary report
    summary_report = {
        "processing_summary": {
            "guidelines_processed": len(results),
            "successful_extractions": len([r for r in results if "extraction_id" in r]),
            "domains_analyzed": list(set(g["domain"] for g in guidelines))
        },
        "repository_statistics": stats,
        "common_patterns": {
            "agents": dict(common_agents),
            "domains": domain_patterns
        },
        "extraction_details": [
            {
                "guideline": r["guideline"],
                "extraction_id": r.get("extraction_id"),
                "requirements_count": len(r["result"].extracted_requirements) if "result" in r else 0,
                "agents_count": len(r["result"].agent_recommendations) if "result" in r else 0
            }
            for r in results
        ]
    }

    # Save to JSON
    timestamp = pd.Timestamp.now().strftime("%Y%m%d_%H%M%S")
    report_path = f"guideline_processing_report_{timestamp}.json"

    with open(report_path, 'w') as f:
        json.dump(summary_report, f, indent=2, default=str)

    logger.info(f"\n💾 Full report saved to: {report_path}")
    logger.info(f"\n🎉 Processing Complete! Enhanced pipeline with LLM personas successfully analyzed {len(results)} guidelines")

    return results

if __name__ == "__main__":
    # Import pandas for timestamp
    import pandas as pd

    # Run the processing
    asyncio.run(process_guidelines())