import sqlite3
import json
from datetime import datetime
from enum import Enum

class SourceType(Enum):
    EXPLICIT = "explicit"  # Directly stated in guideline
    INFERRED = "inferred"  # Logically derived from context
    ASSUMED = "assumed"    # Educated guess based on domain knowledge
    UNKNOWN = "unknown"    # Open question needing clarification

class ConfidenceLevel(Enum):
    HIGH = "high"         # 90%+ confident
    MEDIUM = "medium"     # 70-90% confident  
    LOW = "low"          # 50-70% confident
    SPECULATION = "speculation"  # <50% confident

def create_enhanced_tracking_schema():
    """Create comprehensive tracking system including assumptions, inferences, and open questions"""
    
    schema = {
        # Core tracking table for everything we extract/infer/assume
        "extracted_elements": """
        CREATE TABLE extracted_elements (
            element_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            element_category TEXT NOT NULL, -- 'requirement', 'workflow', 'quality', 'edge_case', etc.
            element_subcategory TEXT, -- More specific classification
            element_description TEXT NOT NULL,
            source_type TEXT NOT NULL, -- 'explicit', 'inferred', 'assumed', 'unknown'
            confidence_level TEXT NOT NULL, -- 'high', 'medium', 'low', 'speculation'
            source_evidence TEXT, -- Quote from guideline or reasoning
            source_location TEXT, -- Section, page, paragraph
            extraction_method TEXT, -- 'human_analysis', 'ai_extraction', 'domain_expertise'
            domain_reasoning TEXT, -- Why we think this based on domain knowledge
            alternatives_considered TEXT, -- Other possibilities we considered
            validation_needed BOOLEAN DEFAULT TRUE,
            validation_method TEXT, -- How to validate this assumption
            impact_if_wrong TEXT, -- What happens if this assumption is incorrect
            related_elements TEXT, -- JSON array of related element IDs
            extracted_by TEXT,
            extraction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Open questions and uncertainties
        "open_questions": """
        CREATE TABLE open_questions (
            question_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            question_category TEXT NOT NULL, -- 'workflow', 'quality', 'technical', 'business'
            question_text TEXT NOT NULL,
            question_context TEXT, -- Why this question arose
            potential_answers TEXT, -- JSON array of possible answers with rationale
            research_needed TEXT, -- What research/investigation is needed
            stakeholders_to_consult TEXT, -- Who should be asked
            priority TEXT, -- 'critical', 'high', 'medium', 'low'
            impact_on_implementation TEXT, -- How not knowing affects implementation
            current_assumption TEXT, -- What we're assuming for now
            assumption_confidence TEXT, -- How confident in current assumption
            related_elements TEXT, -- JSON array of related element IDs
            created_by TEXT,
            created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            resolved_date TIMESTAMP,
            resolution TEXT, -- Final answer when resolved
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Domain-based educated guesses
        "domain_inferences": """
        CREATE TABLE domain_inferences (
            inference_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            domain TEXT NOT NULL, -- 'medical', 'financial', 'legal', etc.
            inference_category TEXT NOT NULL, -- 'quality_standard', 'workflow_pattern', 'edge_case'
            inference_description TEXT NOT NULL,
            domain_rationale TEXT NOT NULL, -- Why this makes sense for this domain
            similar_domain_examples TEXT, -- Examples from similar domains
            industry_standards TEXT, -- Relevant industry standards/practices
            confidence_reasoning TEXT, -- Why we have this confidence level
            confidence_level TEXT NOT NULL,
            validation_sources TEXT, -- Where to validate this inference
            alternative_interpretations TEXT, -- Other ways to interpret this
            related_guidelines TEXT, -- Other guidelines that support this
            created_by TEXT,
            created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Uncategorized/miscellaneous insights
        "uncategorized_insights": """
        CREATE TABLE uncategorized_insights (
            insight_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            insight_text TEXT NOT NULL,
            insight_context TEXT, -- Where/how this insight came up
            potential_categories TEXT, -- Possible ways to categorize this
            relevance_assessment TEXT, -- How relevant/important this might be
            exploration_needed TEXT, -- What needs to be explored further
            similar_insights TEXT, -- Related insights from other guidelines
            expert_consultation_needed TEXT, -- What type of expert to consult
            follow_up_actions TEXT, -- What to do with this insight
            captured_by TEXT,
            capture_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            categorization_attempts TEXT, -- Attempts to categorize
            final_category TEXT, -- Eventually assigned category
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Assumptions with rationale
        "assumptions_registry": """
        CREATE TABLE assumptions_registry (
            assumption_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            assumption_category TEXT NOT NULL, -- 'quality', 'workflow', 'technical', 'business'
            assumption_text TEXT NOT NULL,
            assumption_basis TEXT NOT NULL, -- Why we're making this assumption
            evidence_supporting TEXT, -- Any evidence that supports this
            evidence_contradicting TEXT, -- Any evidence against this
            domain_precedent TEXT, -- Similar assumptions in this domain
            risk_if_wrong TEXT, -- Risk assessment if assumption is incorrect
            validation_plan TEXT, -- How to validate this assumption
            confidence_level TEXT NOT NULL,
            backup_assumptions TEXT, -- Alternative assumptions if this fails
            decision_dependencies TEXT, -- What decisions depend on this assumption
            review_trigger TEXT, -- When to review this assumption
            made_by TEXT,
            assumption_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            last_reviewed TIMESTAMP,
            status TEXT DEFAULT 'active', -- 'active', 'validated', 'invalidated', 'replaced'
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Quality rubric elements (explicit vs inferred)
        "quality_rubric_elements": """
        CREATE TABLE quality_rubric_elements (
            rubric_element_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            dimension_name TEXT NOT NULL,
            dimension_description TEXT,
            source_type TEXT NOT NULL, -- 'explicit', 'inferred', 'assumed'
            explicit_mention TEXT, -- Direct quote if explicitly mentioned
            inference_reasoning TEXT, -- Why we inferred this dimension
            measurement_method TEXT,
            measurement_confidence TEXT, -- How confident in measurement approach
            success_criteria TEXT,
            failure_criteria TEXT,
            weight_assignment TEXT, -- How we assigned weights
            weight_rationale TEXT, -- Why these weights make sense
            domain_standards TEXT, -- Relevant domain standards
            stakeholder_input TEXT, -- Input from stakeholders
            validation_approach TEXT, -- How to validate this rubric element
            alternatives_considered TEXT, -- Other approaches considered
            created_by TEXT,
            created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Workflow inference tracking
        "workflow_inferences": """
        CREATE TABLE workflow_inferences (
            workflow_inference_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            workflow_element TEXT NOT NULL, -- 'step', 'handoff', 'decision_point', 'escalation'
            element_description TEXT NOT NULL,
            explicit_vs_inferred TEXT NOT NULL, -- 'explicit', 'inferred', 'standard_practice'
            inference_basis TEXT, -- Why we think this step is needed
            domain_precedent TEXT, -- Similar workflows in domain
            efficiency_reasoning TEXT, -- Why this approach is efficient
            quality_impact TEXT, -- How this affects quality
            alternative_approaches TEXT, -- Other ways to do this
            resource_implications TEXT, -- Human/AI resource needs
            timeline_assumptions TEXT, -- Timing assumptions made
            dependency_assumptions TEXT, -- What this depends on
            risk_assessment TEXT, -- Risks in this workflow element
            validation_method TEXT, -- How to validate this works
            created_by TEXT,
            created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        # Cross-guideline pattern recognition
        "pattern_recognition": """
        CREATE TABLE pattern_recognition (
            pattern_id TEXT PRIMARY KEY,
            pattern_name TEXT NOT NULL,
            pattern_description TEXT NOT NULL,
            pattern_category TEXT, -- 'workflow', 'quality', 'edge_case', 'technical'
            source_guidelines TEXT, -- JSON array of guidelines showing this pattern
            pattern_confidence TEXT, -- How confident this is a real pattern
            pattern_variations TEXT, -- Variations of this pattern
            domain_specificity TEXT, -- How domain-specific this pattern is
            generalization_potential TEXT, -- Can this be generalized?
            supporting_evidence TEXT, -- Evidence for this pattern
            counter_examples TEXT, -- Cases that don't fit this pattern
            business_value TEXT, -- Value of recognizing this pattern
            implementation_implications TEXT, -- What this means for implementation
            further_research_needed TEXT, -- What to research about this pattern
            discovered_by TEXT,
            discovery_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            validation_status TEXT DEFAULT 'hypothesis', -- 'hypothesis', 'validated', 'invalidated'
            FOREIGN KEY (pattern_id) REFERENCES patterns(pattern_id)
        );
        """
    }
    
    return schema

def create_extraction_framework():
    """Framework for systematically extracting explicit, inferred, and assumed elements"""
    
    extraction_framework = {
        "extraction_process": {
            "step_1_explicit_extraction": {
                "description": "Extract explicitly stated elements",
                "method": "Direct text analysis and quote extraction",
                "confidence": "high",
                "validation": "Quote verification"
            },
            
            "step_2_contextual_inference": {
                "description": "Infer elements from context and implications",
                "method": "Logical reasoning from explicit statements",
                "confidence": "medium_to_high",
                "validation": "Domain expert review"
            },
            
            "step_3_domain_assumptions": {
                "description": "Apply domain knowledge to fill gaps",
                "method": "Industry standards and best practices",
                "confidence": "medium",
                "validation": "Stakeholder consultation"
            },
            
            "step_4_educated_guesses": {
                "description": "Make informed assumptions where necessary",
                "method": "Experience and similar domain analysis",
                "confidence": "low_to_medium",
                "validation": "Pilot testing and feedback"
            },
            
            "step_5_uncertainty_documentation": {
                "description": "Document what we don't know",
                "method": "Systematic gap analysis",
                "confidence": "high_on_uncertainty",
                "validation": "Research and consultation planning"
            }
        },
        
        "element_categories": {
            "quality_requirements": {
                "explicit": "Stated accuracy thresholds, validation requirements",
                "inferred": "Quality levels implied by domain/use case",
                "assumed": "Standard quality practices for domain",
                "questions": "Acceptable error rates, edge case handling"
            },
            
            "workflow_steps": {
                "explicit": "Stated process steps and procedures",
                "inferred": "Logical flow and dependencies",
                "assumed": "Standard workflow patterns for domain",
                "questions": "Parallel vs sequential, timing, resources"
            },
            
            "human_ai_collaboration": {
                "explicit": "Stated human review requirements",
                "inferred": "Where human judgment is needed",
                "assumed": "Optimal collaboration patterns",
                "questions": "Handoff points, expertise levels needed"
            },
            
            "edge_cases": {
                "explicit": "Mentioned exceptions and special cases",
                "inferred": "Likely problem scenarios from domain",
                "assumed": "Common edge cases for this type of work",
                "questions": "Frequency, handling procedures, escalation"
            },
            
            "training_needs": {
                "explicit": "Stated skill and knowledge requirements",
                "inferred": "Skills implied by task complexity",
                "assumed": "Standard training for domain",
                "questions": "Depth needed, certification, ongoing training"
            }
        }
    }
    
    return extraction_framework

def create_assumption_tracking_example():
    """Example of how to track assumptions systematically"""
    
    example_assumptions = {
        "medical_domain_assumptions": [
            {
                "assumption": "95% accuracy threshold is based on patient safety requirements",
                "basis": "Medical domain typically requires high accuracy for safety",
                "confidence": "high",
                "validation": "Consult with medical professionals",
                "risk_if_wrong": "Could allow unsafe annotation quality",
                "alternatives": "Could be 98%, 99%, or different metric entirely"
            },
            {
                "assumption": "Radiologist review required for all abnormal findings",
                "basis": "Standard medical practice and liability concerns",
                "confidence": "medium",
                "validation": "Check medical workflow standards",
                "risk_if_wrong": "Might over/under-utilize expert resources",
                "alternatives": "Could be tiered review, or sampling approach"
            }
        ],
        
        "workflow_assumptions": [
            {
                "assumption": "Steps can be processed in parallel where no dependencies exist",
                "basis": "Standard workflow optimization practice",
                "confidence": "high",
                "validation": "Test with actual implementation",
                "risk_if_wrong": "Could create errors or inefficiencies",
                "alternatives": "Could require sequential processing for audit trail"
            },
            {
                "assumption": "5-minute time allocation per X-ray is realistic",
                "basis": "Mentioned in performance requirements",
                "confidence": "medium",
                "validation": "Time studies with actual annotators",
                "risk_if_wrong": "Could under/over-estimate resource needs",
                "alternatives": "Could be 3-7 minutes depending on complexity"
            }
        ],
        
        "quality_assumptions": [
            {
                "assumption": "Inter-annotator agreement should be >90%",
                "basis": "Not stated, but typical for medical domains",
                "confidence": "low",
                "validation": "Research medical annotation standards",
                "risk_if_wrong": "Could set wrong quality expectations",
                "alternatives": "Could be 80%, 85%, or varies by finding type"
            }
        ]
    }
    
    return example_assumptions

class EnhancedExtractionProcessor:
    def __init__(self, db_path):
        self.db_path = db_path
        self.setup_enhanced_database()
    
    def setup_enhanced_database(self):
        """Create enhanced database with assumption tracking"""
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # Create all enhanced tables
        schema = create_enhanced_tracking_schema()
        
        for table_name, table_sql in schema.items():
            cursor.execute(table_sql)
            print(f"Created enhanced table: {table_name}")
        
        conn.commit()
        conn.close()
    
    def extract_with_uncertainty_tracking(self, guideline_text, guideline_id, analyst_name):
        """Extract elements while tracking what's explicit vs inferred vs assumed"""
        
        extraction_results = {
            "explicit_elements": [],
            "inferred_elements": [],
            "assumptions": [],
            "open_questions": [],
            "uncategorized_insights": []
        }
        
        # This would integrate with AI/NLP processing
        # For now, showing the framework structure
        
        return extraction_results
    
    def record_assumption(self, guideline_id, assumption_data, analyst_name):
        """Record an assumption with full rationale and validation plan"""
        
        assumption_id = f"ASM_{guideline_id}_{datetime.now().strftime('%Y%m%d%H%M%S')}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO assumptions_registry (
                assumption_id, guideline_id, assumption_category, assumption_text,
                assumption_basis, evidence_supporting, evidence_contradicting,
                domain_precedent, risk_if_wrong, validation_plan, confidence_level,
                backup_assumptions, made_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            assumption_id, guideline_id,
            assumption_data['category'],
            assumption_data['text'],
            assumption_data['basis'],
            assumption_data.get('supporting_evidence', ''),
            assumption_data.get('contradicting_evidence', ''),
            assumption_data.get('domain_precedent', ''),
            assumption_data['risk_if_wrong'],
            assumption_data['validation_plan'],
            assumption_data['confidence'],
            assumption_data.get('backup_assumptions', ''),
            analyst_name
        ))
        
        conn.commit()
        conn.close()
        
        return assumption_id
    
    def record_open_question(self, guideline_id, question_data, analyst_name):
        """Record an open question with potential answers and research plan"""
        
        question_id = f"QST_{guideline_id}_{datetime.now().strftime('%Y%m%d%H%M%S')}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO open_questions (
                question_id, guideline_id, question_category, question_text,
                question_context, potential_answers, research_needed,
                stakeholders_to_consult, priority, impact_on_implementation,
                current_assumption, assumption_confidence, created_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            question_id, guideline_id,
            question_data['category'],
            question_data['text'],
            question_data['context'],
            json.dumps(question_data.get('potential_answers', [])),
            question_data['research_needed'],
            question_data.get('stakeholders', ''),
            question_data['priority'],
            question_data['impact'],
            question_data.get('current_assumption', ''),
            question_data.get('assumption_confidence', ''),
            analyst_name
        ))
        
        conn.commit()
        conn.close()
        
        return question_id

def main():
    """Demonstrate enhanced tracking system"""
    
    print("=== ENHANCED COMPREHENSIVE TRACKING SYSTEM ===\n")
    
    # Create enhanced database
    processor = EnhancedExtractionProcessor("enhanced_tracking.db")
    
    # Example: Record assumptions for medical guideline
    medical_assumptions = [
        {
            "category": "quality",
            "text": "95% accuracy threshold is based on patient safety requirements",
            "basis": "Medical domain typically requires high accuracy due to safety implications",
            "risk_if_wrong": "Could allow unsafe annotation quality that affects patient care",
            "validation_plan": "Consult with radiologists and medical quality experts",
            "confidence": "medium"
        },
        {
            "category": "workflow", 
            "text": "Radiologist review required for all pneumonia-positive findings",
            "basis": "Standard medical practice and liability protection",
            "risk_if_wrong": "Could miss critical cases or waste expert time",
            "validation_plan": "Review hospital workflow standards and insurance requirements",
            "confidence": "high"
        }
    ]
    
    # Example: Record open questions
    open_questions = [
        {
            "category": "quality",
            "text": "What is acceptable inter-annotator agreement for pneumonia detection?",
            "context": "Guideline doesn't specify consistency requirements between annotators",
            "potential_answers": [
                {"answer": "90%+", "rationale": "High stakes medical decision"},
                {"answer": "85%+", "rationale": "Reasonable given complexity"},
                {"answer": "Varies by finding", "rationale": "Some findings clearer than others"}
            ],
            "research_needed": "Literature review of medical annotation standards",
            "stakeholders": "Radiologists, Medical quality managers",
            "priority": "high",
            "impact": "Affects quality rubric design and training requirements",
            "current_assumption": "90% agreement required",
            "assumption_confidence": "low"
        }
    ]
    
    # Record examples
    guideline_id = "GL_MED_001"
    analyst_name = "Enhanced Analysis Demo"
    
    for assumption in medical_assumptions:
        assumption_id = processor.record_assumption(guideline_id, assumption, analyst_name)
        print(f"Recorded assumption: {assumption_id}")
    
    for question in open_questions:
        question_id = processor.record_open_question(guideline_id, question, analyst_name)
        print(f"Recorded open question: {question_id}")
    
    print("\n=== ENHANCEMENT SUMMARY ===")
    print("✓ Tracks explicit vs inferred vs assumed elements")
    print("✓ Documents confidence levels and validation plans")
    print("✓ Records open questions with research plans")
    print("✓ Captures uncategorized insights for later analysis")
    print("✓ Maintains assumption registry with risk assessment")
    print("✓ Enables pattern recognition across guidelines")
    print("✓ Supports iterative refinement as knowledge grows")
    
    # Generate framework files
    framework = create_extraction_framework()
    with open('enhanced_extraction_framework.json', 'w') as f:
        json.dump(framework, f, indent=2)
    
    examples = create_assumption_tracking_example()
    with open('assumption_tracking_examples.json', 'w') as f:
        json.dump(examples, f, indent=2)
    
    print("\n=== FILES GENERATED ===")
    print("✓ enhanced_extraction_framework.json")
    print("✓ assumption_tracking_examples.json")
    print("✓ enhanced_tracking.db with comprehensive schema")

if __name__ == "__main__":
    main()