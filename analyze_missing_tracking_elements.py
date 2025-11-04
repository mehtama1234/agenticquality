import pandas as pd
import json
from datetime import datetime

def analyze_quality_analysis_comprehensive():
    """Analyze qualityanalysis.xlsx to identify all elements we should track"""
    
    try:
        # Read all sheets from QualityAnalysis.xlsx
        excel_file = "./backend-app-clean/QualityAnalysis.xlsx"
        
        print("=== COMPREHENSIVE ANALYSIS: Elements to Track ===\n")
        
        # Sheet 1: "What do Guideline Tell Us" - Business Impact Categories
        print("1. BUSINESS IMPACT CATEGORIES (from 'What do Guideline Tell Us'):")
        guidelines_tell_us = pd.read_excel(excel_file, sheet_name="What do Guideline Tell Us")
        
        if not guidelines_tell_us.empty:
            categories = guidelines_tell_us['Category'].dropna().unique()
            for i, category in enumerate(categories, 1):
                print(f"   {i}. {category}")
            print()
        
        # Sheet 2: "What Knowledge Will We Store" - Knowledge Entities  
        print("2. KNOWLEDGE ENTITIES TO STORE (from 'What Knowledge Will We Store'):")
        knowledge_entities = pd.read_excel(excel_file, sheet_name="What Knowledge Will We Store")
        
        if not knowledge_entities.empty:
            entities = knowledge_entities['Entity Type'].dropna().unique()
            for i, entity in enumerate(entities, 1):
                print(f"   {i}. {entity}")
            print()
        
        # Sheet 3: "What are Quality Criteria" - Quality Themes
        print("3. QUALITY THEMES (from 'What are Quality Criteria'):")
        quality_criteria = pd.read_excel(excel_file, sheet_name="What are Quality Criteria ")
        
        if not quality_criteria.empty:
            themes = quality_criteria['Quality Theme'].dropna().unique()
            for i, theme in enumerate(themes, 1):
                print(f"   {i}. {theme}")
            print()
        
        # Sheet 4: "What Type of AI Agents" - Agent Categories
        print("4. AI AGENT CATEGORIES (from 'What Type of AI Agents'):")
        ai_agents = pd.read_excel(excel_file, sheet_name="What Type of AI Agents")
        
        if not ai_agents.empty:
            agent_themes = ai_agents['Theme'].dropna().unique()
            for i, theme in enumerate(agent_themes, 1):
                print(f"   {i}. {theme}")
            print()
        
        # Sheet 5: "What are Quality Challenges" - Challenge Categories
        print("5. QUALITY CHALLENGE CATEGORIES (from 'What are Quality Challenges'):")
        quality_challenges = pd.read_excel(excel_file, sheet_name="What are Quality Challenges")
        
        if not quality_challenges.empty:
            # This sheet has a different structure, let's examine it
            challenge_cols = quality_challenges.columns.tolist()
            print(f"   Challenge sheet structure: {challenge_cols}")
            
            # Look for actual challenge data
            if len(quality_challenges) > 0:
                sample_challenges = quality_challenges.iloc[:5, 0].dropna().tolist()
                for i, challenge in enumerate(sample_challenges, 1):
                    print(f"   {i}. {challenge}")
            print()
        
        # Sheet 6: "Use cases and relevant checks" - Use Case Patterns
        print("6. USE CASE PATTERNS (from 'Use cases and relevant checks'):")
        use_cases = pd.read_excel(excel_file, sheet_name="Use cases and relevant checks")
        
        if not use_cases.empty:
            project_types = use_cases['Project Type'].dropna().unique()
            for i, project in enumerate(project_types, 1):
                print(f"   {i}. {project}")
            print()
        
        # Create comprehensive tracking elements list
        tracking_elements = create_comprehensive_tracking_list()
        
        print("=== 20+ ELEMENTS WE SHOULD SYSTEMATICALLY TRACK ===\n")
        
        for category, elements in tracking_elements.items():
            print(f"{category.upper()}:")
            for i, element in enumerate(elements, 1):
                print(f"   {i}. {element['name']}: {element['description']}")
            print()
        
        return tracking_elements
        
    except Exception as e:
        print(f"Error analyzing QualityAnalysis.xlsx: {e}")
        return create_comprehensive_tracking_list()

def create_comprehensive_tracking_list():
    """Create comprehensive list of elements to track systematically"""
    
    return {
        "workflow_elements": [
            {
                "name": "Workflow Steps Sequence",
                "description": "Detailed step-by-step process flow with dependencies"
            },
            {
                "name": "Human-AI Handoff Points", 
                "description": "Specific points where work transfers between AI and humans"
            },
            {
                "name": "Parallel vs Sequential Processing",
                "description": "Which steps can run in parallel vs must be sequential"
            },
            {
                "name": "Workflow Branching Logic",
                "description": "Conditional flows based on quality scores or content type"
            },
            {
                "name": "Escalation Procedures",
                "description": "When and how to escalate to higher expertise levels"
            }
        ],
        
        "quality_assumptions": [
            {
                "name": "Quality Baseline Assumptions",
                "description": "Assumed starting quality of input data and processes"
            },
            {
                "name": "Accuracy Threshold Rationale",
                "description": "Business justification for specific accuracy requirements"
            },
            {
                "name": "Inter-annotator Agreement Expectations",
                "description": "Expected consistency levels between different annotators"
            },
            {
                "name": "Quality Degradation Scenarios",
                "description": "Conditions under which quality might degrade and responses"
            },
            {
                "name": "Domain-Specific Quality Constraints",
                "description": "Quality requirements unique to specific domains"
            }
        ],
        
        "edge_cases": [
            {
                "name": "Data Quality Edge Cases",
                "description": "Poor quality inputs, corrupted data, missing information"
            },
            {
                "name": "Domain-Specific Edge Cases",
                "description": "Unusual scenarios specific to the annotation domain"
            },
            {
                "name": "Volume and Scale Edge Cases",
                "description": "High volume, very large files, time pressure scenarios"
            },
            {
                "name": "Cross-Cultural Edge Cases",
                "description": "Content that may be interpreted differently across cultures"
            },
            {
                "name": "Technology Failure Edge Cases",
                "description": "AI model failures, system outages, integration issues"
            }
        ],
        
        "training_needs": [
            {
                "name": "Human Annotator Training Requirements",
                "description": "Skills, knowledge, and certification needs for humans"
            },
            {
                "name": "AI Model Training Data Requirements",
                "description": "Training datasets, labeling needs, model fine-tuning"
            },
            {
                "name": "Quality Reviewer Training Needs",
                "description": "Training for quality assurance and validation roles"
            },
            {
                "name": "Domain Expert Consultation Needs",
                "description": "When and what type of expert knowledge is required"
            },
            {
                "name": "Continuous Learning Requirements",
                "description": "Ongoing training and model improvement needs"
            }
        ],
        
        "business_context": [
            {
                "name": "Business Impact Assessment",
                "description": "How annotation quality affects business outcomes"
            },
            {
                "name": "Cost-Quality Trade-offs",
                "description": "Business decisions on acceptable quality vs cost"
            },
            {
                "name": "Regulatory and Compliance Needs",
                "description": "Legal, regulatory, and industry compliance requirements"
            },
            {
                "name": "Stakeholder Requirements",
                "description": "Different stakeholder needs and success criteria"
            },
            {
                "name": "Performance and SLA Requirements",
                "description": "Speed, throughput, and availability requirements"
            }
        ],
        
        "technical_specifications": [
            {
                "name": "Data Format and Schema Requirements",
                "description": "Input/output formats, data structures, metadata needs"
            },
            {
                "name": "Integration and API Requirements",
                "description": "System integration points, API specifications"
            },
            {
                "name": "Security and Privacy Requirements",
                "description": "Data protection, access controls, audit requirements"
            },
            {
                "name": "Scalability and Performance Requirements",
                "description": "Load handling, response times, resource requirements"
            },
            {
                "name": "Monitoring and Alerting Requirements",
                "description": "What to monitor, alert thresholds, reporting needs"
            }
        ]
    }

def generate_extended_database_schema():
    """Generate extended database schema to capture all tracking elements"""
    
    schema_extensions = {
        "workflow_specifications_extended": """
        CREATE TABLE workflow_specifications_extended (
            workflow_spec_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            step_number INTEGER,
            step_name TEXT,
            step_type TEXT,
            processing_mode TEXT, -- 'parallel', 'sequential', 'conditional'
            dependency_steps TEXT, -- JSON array of dependent step IDs
            handoff_type TEXT, -- 'ai_to_human', 'human_to_ai', 'ai_to_ai'
            escalation_triggers TEXT, -- JSON conditions for escalation
            quality_gates TEXT, -- JSON quality check definitions
            error_handling TEXT, -- How to handle failures at this step
            performance_targets TEXT, -- JSON performance requirements
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        "quality_assumptions": """
        CREATE TABLE quality_assumptions (
            assumption_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            assumption_category TEXT, -- 'baseline', 'threshold', 'agreement', 'degradation', 'constraint'
            assumption_text TEXT NOT NULL,
            rationale TEXT,
            impact_if_violated TEXT,
            mitigation_strategy TEXT,
            validation_method TEXT,
            confidence_level REAL, -- 0.0 to 1.0
            derived_from_requirements TEXT, -- Comma-separated requirement IDs
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        "edge_cases": """
        CREATE TABLE edge_cases (
            edge_case_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            edge_case_category TEXT, -- 'data_quality', 'domain_specific', 'volume_scale', 'cross_cultural', 'technology_failure'
            edge_case_description TEXT NOT NULL,
            probability TEXT, -- 'low', 'medium', 'high'
            impact_severity TEXT, -- 'low', 'medium', 'high', 'critical'
            detection_method TEXT,
            handling_procedure TEXT,
            fallback_strategy TEXT,
            prevention_measures TEXT,
            test_scenarios TEXT, -- JSON test cases
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        "training_requirements": """
        CREATE TABLE training_requirements (
            training_req_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            training_category TEXT, -- 'human_annotator', 'ai_model', 'quality_reviewer', 'domain_expert', 'continuous_learning'
            role_or_model TEXT, -- Who/what needs training
            training_description TEXT NOT NULL,
            prerequisites TEXT,
            training_duration TEXT,
            certification_required BOOLEAN DEFAULT FALSE,
            training_materials_needed TEXT,
            competency_assessment TEXT,
            refresh_frequency TEXT,
            cost_estimate TEXT,
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        "business_context": """
        CREATE TABLE business_context (
            context_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            context_category TEXT, -- 'impact', 'trade_offs', 'compliance', 'stakeholders', 'performance'
            context_description TEXT NOT NULL,
            business_value TEXT,
            success_metrics TEXT, -- JSON metrics definitions
            stakeholder_requirements TEXT, -- JSON stakeholder needs
            regulatory_requirements TEXT,
            cost_implications TEXT,
            risk_factors TEXT, -- JSON risk assessments
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """,
        
        "technical_specifications": """
        CREATE TABLE technical_specifications (
            tech_spec_id TEXT PRIMARY KEY,
            guideline_id TEXT NOT NULL,
            specification_category TEXT, -- 'data_format', 'integration', 'security', 'scalability', 'monitoring'
            specification_description TEXT NOT NULL,
            technical_requirements TEXT, -- JSON technical details
            implementation_constraints TEXT,
            security_requirements TEXT,
            performance_requirements TEXT,
            integration_points TEXT, -- JSON integration specifications
            monitoring_requirements TEXT, -- JSON monitoring specifications
            derived_from_requirements TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
        );
        """
    }
    
    return schema_extensions

if __name__ == "__main__":
    # Analyze existing rich data
    tracking_elements = analyze_quality_analysis_comprehensive()
    
    # Generate extended schema
    schema_extensions = generate_extended_database_schema()
    
    print("=== EXTENDED DATABASE SCHEMA GENERATED ===")
    for table_name in schema_extensions.keys():
        print(f"✓ {table_name}")
    
    # Save to files for implementation
    with open('extended_tracking_elements.json', 'w') as f:
        json.dump(tracking_elements, f, indent=2)
    
    with open('extended_database_schema.sql', 'w') as f:
        for table_name, schema in schema_extensions.items():
            f.write(f"-- {table_name.upper()}\n")
            f.write(schema)
            f.write("\n\n")
    
    print("\n=== FILES GENERATED ===")
    print("✓ extended_tracking_elements.json - Complete tracking framework")
    print("✓ extended_database_schema.sql - Extended database schema")
    print("\nNext: Implement extraction processes for these 25+ elements")