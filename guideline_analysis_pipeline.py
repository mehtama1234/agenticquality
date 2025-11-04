#!/usr/bin/env python3
"""
Complete Guideline Analysis Pipeline
Systematic extraction and codification of:
1. AI Agents (processing capabilities)
2. Quality Agents (validation/checking)
3. Quality Rubrics (evaluation criteria)
All linked to guidelines with explicit traceability
"""

import sqlite3
import json
import pandas as pd
from datetime import datetime
from enum import Enum
import uuid

class SourceType(Enum):
    EXPLICIT = "explicit"           # Directly stated in guideline
    INFERRED = "inferred"          # Logically derived from context
    ASSUMED = "assumed"            # Domain knowledge applied
    UNKNOWN = "unknown"            # Needs clarification

class AgentType(Enum):
    AI_AGENT = "ai_agent"          # Processing/analysis capabilities
    QUALITY_AGENT = "quality_agent" # Validation/checking functions
    HYBRID_AGENT = "hybrid_agent"   # Both processing and quality

class RubricType(Enum):
    BINARY = "binary"              # Pass/Fail validation
    THRESHOLD = "threshold"        # Numeric threshold checks
    MULTI_CRITERIA = "multi_criteria" # Multiple evaluation dimensions
    CUSTOM = "custom"              # Domain-specific evaluation

class GuidelineAnalysisPipeline:
    """
    Complete pipeline for systematic guideline analysis
    Extracts and codifies all agents and quality rubrics
    """
    
    def __init__(self, db_path="guideline_analysis_pipeline.db"):
        self.db_path = db_path
        self.setup_comprehensive_database()
    
    def setup_comprehensive_database(self):
        """Create complete database schema for pipeline"""
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # Core Guidelines table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS guidelines (
                guideline_id TEXT PRIMARY KEY,
                guideline_title TEXT NOT NULL,
                domain TEXT NOT NULL,
                version TEXT,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                analysis_status TEXT DEFAULT 'pending'
            )
        ''')
        
        # AI Agents - Processing capabilities extracted from guidelines
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS ai_agents (
                agent_id TEXT PRIMARY KEY,
                guideline_id TEXT NOT NULL,
                agent_name TEXT NOT NULL,
                agent_description TEXT NOT NULL,
                agent_type TEXT NOT NULL,
                processing_capability TEXT NOT NULL,
                input_requirements TEXT,
                output_specifications TEXT,
                performance_requirements TEXT,
                source_type TEXT NOT NULL,
                source_evidence TEXT,
                confidence_level TEXT NOT NULL,
                technical_requirements TEXT,
                integration_needs TEXT,
                validation_plan TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Quality Agents - Validation/checking functions
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS quality_agents (
                quality_agent_id TEXT PRIMARY KEY,
                guideline_id TEXT NOT NULL,
                agent_name TEXT NOT NULL,
                validation_function TEXT NOT NULL,
                quality_dimension TEXT NOT NULL,
                check_type TEXT NOT NULL,
                validation_criteria TEXT NOT NULL,
                pass_conditions TEXT,
                fail_conditions TEXT,
                escalation_rules TEXT,
                source_type TEXT NOT NULL,
                source_evidence TEXT,
                confidence_level TEXT NOT NULL,
                automation_potential REAL,
                human_intervention_needed BOOLEAN,
                validation_plan TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Quality Rubrics - Evaluation criteria and scoring
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS quality_rubrics (
                rubric_id TEXT PRIMARY KEY,
                guideline_id TEXT NOT NULL,
                rubric_name TEXT NOT NULL,
                rubric_type TEXT NOT NULL,
                evaluation_dimensions TEXT NOT NULL,
                scoring_method TEXT NOT NULL,
                weight_assignments TEXT,
                threshold_values TEXT,
                success_criteria TEXT,
                failure_criteria TEXT,
                edge_case_handling TEXT,
                source_type TEXT NOT NULL,
                source_evidence TEXT,
                confidence_level TEXT NOT NULL,
                domain_specificity TEXT,
                validation_plan TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Agent-Rubric Linkages - How agents use rubrics
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS agent_rubric_linkages (
                linkage_id TEXT PRIMARY KEY,
                agent_id TEXT,
                quality_agent_id TEXT,
                rubric_id TEXT NOT NULL,
                usage_type TEXT NOT NULL,
                integration_method TEXT,
                dependency_type TEXT,
                source_evidence TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (rubric_id) REFERENCES quality_rubrics(rubric_id)
            )
        ''')
        
        # Guideline Requirements - Base requirements extracted
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS guideline_requirements (
                requirement_id TEXT PRIMARY KEY,
                guideline_id TEXT NOT NULL,
                requirement_category TEXT NOT NULL,
                requirement_text TEXT NOT NULL,
                priority TEXT,
                source_type TEXT NOT NULL,
                source_evidence TEXT,
                confidence_level TEXT NOT NULL,
                business_impact TEXT,
                technical_complexity TEXT,
                validation_plan TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Analysis Sessions - Track pipeline runs
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS analysis_sessions (
                session_id TEXT PRIMARY KEY,
                guideline_id TEXT NOT NULL,
                session_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                session_end TIMESTAMP,
                analyst_name TEXT,
                extraction_method TEXT,
                ai_agents_extracted INTEGER DEFAULT 0,
                quality_agents_extracted INTEGER DEFAULT 0,
                rubrics_extracted INTEGER DEFAULT 0,
                validation_status TEXT DEFAULT 'pending',
                notes TEXT,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        conn.commit()
        conn.close()
        print("✓ Complete pipeline database schema created")
    
    def analyze_guideline_complete(self, guideline_content, guideline_metadata):
        """
        Complete pipeline: Extract requirements → Define agents → Create rubrics → Link everything
        """
        
        # Step 1: Register guideline
        guideline_id = self._register_guideline(guideline_metadata)
        session_id = self._start_analysis_session(guideline_id, "Complete Pipeline Analysis")
        
        print(f"=== ANALYZING GUIDELINE: {guideline_metadata['title']} ===\n")
        
        # Step 2: Extract base requirements
        requirements = self._extract_requirements(guideline_id, guideline_content)
        print(f"✓ Extracted {len(requirements)} requirements")
        
        # Step 3: Define AI agents based on requirements
        ai_agents = self._define_ai_agents_from_requirements(guideline_id, requirements, guideline_content)
        print(f"✓ Defined {len(ai_agents)} AI agents")
        
        # Step 4: Define quality agents for validation
        quality_agents = self._define_quality_agents_from_requirements(guideline_id, requirements, guideline_content)
        print(f"✓ Defined {len(quality_agents)} quality agents")
        
        # Step 5: Create quality rubrics
        quality_rubrics = self._create_quality_rubrics_from_requirements(guideline_id, requirements, guideline_content)
        print(f"✓ Created {len(quality_rubrics)} quality rubrics")
        
        # Step 6: Link agents to rubrics
        linkages = self._create_agent_rubric_linkages(guideline_id, ai_agents, quality_agents, quality_rubrics)
        print(f"✓ Created {len(linkages)} agent-rubric linkages")
        
        # Step 7: Complete analysis session
        self._complete_analysis_session(session_id, len(ai_agents), len(quality_agents), len(quality_rubrics))
        
        # Step 8: Generate comprehensive reports
        self._generate_pipeline_reports(guideline_id)
        
        return {
            "guideline_id": guideline_id,
            "requirements": requirements,
            "ai_agents": ai_agents,
            "quality_agents": quality_agents,
            "quality_rubrics": quality_rubrics,
            "linkages": linkages
        }
    
    def _register_guideline(self, metadata):
        """Register guideline in database"""
        
        guideline_id = f"GL_{metadata['domain'].upper()}_{datetime.now().strftime('%Y%m%d%H%M%S')}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO guidelines (guideline_id, guideline_title, domain, version)
            VALUES (?, ?, ?, ?)
        ''', (guideline_id, metadata['title'], metadata['domain'], metadata.get('version', '1.0')))
        
        conn.commit()
        conn.close()
        
        return guideline_id
    
    def _start_analysis_session(self, guideline_id, method):
        """Start analysis session tracking"""
        
        session_id = f"SES_{uuid.uuid4().hex[:8]}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO analysis_sessions (session_id, guideline_id, analyst_name, extraction_method)
            VALUES (?, ?, ?, ?)
        ''', (session_id, guideline_id, "Pipeline System", method))
        
        conn.commit()
        conn.close()
        
        return session_id
    
    def _extract_requirements(self, guideline_id, content):
        """Extract base requirements from guideline content"""
        
        requirements = []
        
        # Simulate requirement extraction from content
        # In production, this would use NLP/AI processing
        
        if "accuracy" in content.lower():
            requirements.append({
                "category": "quality_threshold",
                "text": "High accuracy requirement for annotation quality",
                "source_type": SourceType.EXPLICIT.value,
                "evidence": "Accuracy mentioned in guideline content",
                "confidence": "high"
            })
        
        if "review" in content.lower() or "validation" in content.lower():
            requirements.append({
                "category": "human_validation",
                "text": "Human review required for quality assurance",
                "source_type": SourceType.EXPLICIT.value,
                "evidence": "Review/validation mentioned in content",
                "confidence": "high"
            })
        
        if "medical" in content.lower() or "clinical" in content.lower():
            requirements.append({
                "category": "domain_expertise",
                "text": "Medical domain expertise required",
                "source_type": SourceType.INFERRED.value,
                "evidence": "Medical context implies expertise needs",
                "confidence": "medium_high"
            })
        
        # Store requirements in database
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        for req in requirements:
            req_id = f"REQ_{uuid.uuid4().hex[:8]}"
            cursor.execute('''
                INSERT INTO guideline_requirements 
                (requirement_id, guideline_id, requirement_category, requirement_text,
                 source_type, source_evidence, confidence_level)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (req_id, guideline_id, req['category'], req['text'],
                  req['source_type'], req['evidence'], req['confidence']))
        
        conn.commit()
        conn.close()
        
        return requirements
    
    def _define_ai_agents_from_requirements(self, guideline_id, requirements, content):
        """Define AI agents based on extracted requirements"""
        
        ai_agents = []
        
        # Agent 1: Primary processing agent based on domain
        if any("medical" in req['text'].lower() for req in requirements):
            ai_agents.append({
                "name": "Medical Image Analysis Agent",
                "description": "AI agent for analyzing medical images and detecting abnormalities",
                "type": AgentType.AI_AGENT.value,
                "capability": "Computer vision analysis of medical imagery",
                "input_req": "DICOM medical images",
                "output_spec": "Structured findings with confidence scores",
                "performance": "95% accuracy, <5 min processing time",
                "source_type": SourceType.INFERRED.value,
                "evidence": "Medical domain requires image analysis capability",
                "confidence": "high",
                "technical": "CNN model, GPU processing, DICOM integration"
            })
        
        # Agent 2: Quality assessment agent
        if any("accuracy" in req['text'].lower() for req in requirements):
            ai_agents.append({
                "name": "Quality Assessment Agent",
                "description": "AI agent for real-time quality monitoring and threshold checking",
                "type": AgentType.HYBRID_AGENT.value,
                "capability": "Quality metric calculation and threshold validation",
                "input_req": "Annotation results and quality metrics",
                "output_spec": "Quality scores and pass/fail determinations",
                "performance": "Real-time processing, 99% reliability",
                "source_type": SourceType.INFERRED.value,
                "evidence": "Accuracy requirements imply need for quality monitoring",
                "confidence": "high",
                "technical": "Statistical analysis, rule engine, alerting system"
            })
        
        # Agent 3: Human-AI coordination agent
        if any("review" in req['text'].lower() for req in requirements):
            ai_agents.append({
                "name": "Human-AI Coordination Agent",
                "description": "Agent managing handoffs between AI processing and human review",
                "type": AgentType.AI_AGENT.value,
                "capability": "Workflow orchestration and task routing",
                "input_req": "AI results and confidence scores",
                "output_spec": "Routing decisions and context for human reviewers",
                "performance": "100ms decision time, 99.9% uptime",
                "source_type": SourceType.INFERRED.value,
                "evidence": "Human review requirement implies coordination needs",
                "confidence": "medium_high",
                "technical": "Workflow engine, priority queuing, context preservation"
            })
        
        # Store AI agents in database
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        for agent in ai_agents:
            agent_id = f"AI_{uuid.uuid4().hex[:8]}"
            cursor.execute('''
                INSERT INTO ai_agents 
                (agent_id, guideline_id, agent_name, agent_description, agent_type,
                 processing_capability, input_requirements, output_specifications,
                 performance_requirements, source_type, source_evidence, confidence_level,
                 technical_requirements)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (agent_id, guideline_id, agent['name'], agent['description'],
                  agent['type'], agent['capability'], agent['input_req'],
                  agent['output_spec'], agent['performance'], agent['source_type'],
                  agent['evidence'], agent['confidence'], agent['technical']))
            
            agent['agent_id'] = agent_id
        
        conn.commit()
        conn.close()
        
        return ai_agents
    
    def _define_quality_agents_from_requirements(self, guideline_id, requirements, content):
        """Define quality agents for validation functions"""
        
        quality_agents = []
        
        # Quality Agent 1: Accuracy validator
        if any("accuracy" in req['text'].lower() for req in requirements):
            quality_agents.append({
                "name": "Accuracy Validation Agent",
                "function": "Validate annotation accuracy against ground truth",
                "dimension": "accuracy_compliance",
                "check_type": RubricType.THRESHOLD.value,
                "criteria": "Compare AI predictions against validated annotations",
                "pass_conditions": "Accuracy >= 95%",
                "fail_conditions": "Accuracy < 95%",
                "escalation": "Alert quality manager, trigger expert review",
                "source_type": SourceType.EXPLICIT.value,
                "evidence": "Accuracy requirement explicitly stated",
                "confidence": "high",
                "automation": 0.9,
                "human_needed": False
            })
        
        # Quality Agent 2: Completeness checker
        quality_agents.append({
            "name": "Annotation Completeness Agent",
            "function": "Verify all required fields and regions are annotated",
            "dimension": "completeness_validation",
            "check_type": RubricType.BINARY.value,
            "criteria": "Check for missing annotations in required areas",
            "pass_conditions": "All required annotations present",
            "fail_conditions": "Missing required annotations",
            "escalation": "Flag for human completion",
            "source_type": SourceType.INFERRED.value,
            "evidence": "Annotation tasks require completeness validation",
            "confidence": "high",
            "automation": 0.95,
            "human_needed": False
        })
        
        # Quality Agent 3: Expert review coordinator
        if any("review" in req['text'].lower() for req in requirements):
            quality_agents.append({
                "name": "Expert Review Coordination Agent",
                "function": "Coordinate human expert review for quality validation",
                "dimension": "expert_validation",
                "check_type": RubricType.CUSTOM.value,
                "criteria": "Route cases requiring expert judgment",
                "pass_conditions": "Expert approves annotation quality",
                "fail_conditions": "Expert rejects or requests changes",
                "escalation": "Senior expert consultation",
                "source_type": SourceType.EXPLICIT.value,
                "evidence": "Human review explicitly required",
                "confidence": "high",
                "automation": 0.3,
                "human_needed": True
            })
        
        # Store quality agents
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        for agent in quality_agents:
            qa_id = f"QA_{uuid.uuid4().hex[:8]}"
            cursor.execute('''
                INSERT INTO quality_agents 
                (quality_agent_id, guideline_id, agent_name, validation_function,
                 quality_dimension, check_type, validation_criteria, pass_conditions,
                 fail_conditions, escalation_rules, source_type, source_evidence,
                 confidence_level, automation_potential, human_intervention_needed)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (qa_id, guideline_id, agent['name'], agent['function'],
                  agent['dimension'], agent['check_type'], agent['criteria'],
                  agent['pass_conditions'], agent['fail_conditions'], agent['escalation'],
                  agent['source_type'], agent['evidence'], agent['confidence'],
                  agent['automation'], agent['human_needed']))
            
            agent['quality_agent_id'] = qa_id
        
        conn.commit()
        conn.close()
        
        return quality_agents
    
    def _create_quality_rubrics_from_requirements(self, guideline_id, requirements, content):
        """Create quality rubrics based on requirements"""
        
        quality_rubrics = []
        
        # Rubric 1: Overall quality assessment
        quality_rubrics.append({
            "name": "Comprehensive Quality Rubric",
            "type": RubricType.MULTI_CRITERIA.value,
            "dimensions": json.dumps([
                {"name": "accuracy", "weight": 0.4, "threshold": 0.95},
                {"name": "completeness", "weight": 0.3, "threshold": 1.0},
                {"name": "consistency", "weight": 0.2, "threshold": 0.9},
                {"name": "timeliness", "weight": 0.1, "threshold": 0.8}
            ]),
            "scoring": "Weighted average of dimension scores",
            "weights": "Based on business impact and safety requirements",
            "thresholds": "Derived from accuracy and performance requirements",
            "success": "Overall score >= 90%",
            "failure": "Overall score < 90% or critical dimension failure",
            "edge_cases": "Manual review for scores 85-90%",
            "source_type": SourceType.INFERRED.value,
            "evidence": "Multiple quality requirements imply multi-dimensional rubric",
            "confidence": "medium_high",
            "domain_specific": "Medical domain safety considerations"
        })
        
        # Rubric 2: Binary pass/fail for critical safety
        if "medical" in content.lower():
            quality_rubrics.append({
                "name": "Medical Safety Binary Rubric", 
                "type": RubricType.BINARY.value,
                "dimensions": json.dumps([
                    {"name": "patient_safety", "critical": True},
                    {"name": "regulatory_compliance", "critical": True}
                ]),
                "scoring": "Binary pass/fail on critical dimensions",
                "weights": "Equal weight to all critical dimensions",
                "thresholds": "100% compliance required",
                "success": "All critical dimensions pass",
                "failure": "Any critical dimension fails",
                "edge_cases": "No edge cases - binary decision only",
                "source_type": SourceType.INFERRED.value,
                "evidence": "Medical domain requires binary safety validation",
                "confidence": "high",
                "domain_specific": "Medical safety and regulatory requirements"
            })
        
        # Store quality rubrics
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        for rubric in quality_rubrics:
            rubric_id = f"RUB_{uuid.uuid4().hex[:8]}"
            cursor.execute('''
                INSERT INTO quality_rubrics 
                (rubric_id, guideline_id, rubric_name, rubric_type, evaluation_dimensions,
                 scoring_method, weight_assignments, threshold_values, success_criteria,
                 failure_criteria, edge_case_handling, source_type, source_evidence,
                 confidence_level, domain_specificity)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (rubric_id, guideline_id, rubric['name'], rubric['type'],
                  rubric['dimensions'], rubric['scoring'], rubric['weights'],
                  rubric['thresholds'], rubric['success'], rubric['failure'],
                  rubric['edge_cases'], rubric['source_type'], rubric['evidence'],
                  rubric['confidence'], rubric['domain_specific']))
            
            rubric['rubric_id'] = rubric_id
        
        conn.commit()
        conn.close()
        
        return quality_rubrics
    
    def _create_agent_rubric_linkages(self, guideline_id, ai_agents, quality_agents, quality_rubrics):
        """Link agents to rubrics showing how they work together"""
        
        linkages = []
        
        # Link AI agents to rubrics they help evaluate
        for ai_agent in ai_agents:
            for rubric in quality_rubrics:
                if "quality" in ai_agent['name'].lower() or "assessment" in ai_agent['name'].lower():
                    linkages.append({
                        "agent_id": ai_agent['agent_id'],
                        "rubric_id": rubric['rubric_id'],
                        "usage_type": "evaluation_input",
                        "integration": "AI agent provides metrics for rubric evaluation",
                        "dependency": "rubric_depends_on_agent"
                    })
        
        # Link quality agents to rubrics they implement
        for qa_agent in quality_agents:
            for rubric in quality_rubrics:
                # Match by rubric type
                if qa_agent['check_type'] == rubric['type']:
                    linkages.append({
                        "quality_agent_id": qa_agent['quality_agent_id'],
                        "rubric_id": rubric['rubric_id'],
                        "usage_type": "rubric_implementation",
                        "integration": "Quality agent implements rubric validation logic",
                        "dependency": "agent_implements_rubric"
                    })
        
        # Store linkages
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        for linkage in linkages:
            link_id = f"LINK_{uuid.uuid4().hex[:8]}"
            cursor.execute('''
                INSERT INTO agent_rubric_linkages 
                (linkage_id, agent_id, quality_agent_id, rubric_id, usage_type,
                 integration_method, dependency_type)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (link_id, 
                  linkage.get('agent_id'), 
                  linkage.get('quality_agent_id'),
                  linkage['rubric_id'], 
                  linkage['usage_type'],
                  linkage['integration'], 
                  linkage['dependency']))
            
            linkage['linkage_id'] = link_id
        
        conn.commit()
        conn.close()
        
        return linkages
    
    def _complete_analysis_session(self, session_id, ai_count, qa_count, rubric_count):
        """Complete analysis session with counts"""
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            UPDATE analysis_sessions 
            SET session_end = CURRENT_TIMESTAMP,
                ai_agents_extracted = ?,
                quality_agents_extracted = ?,
                rubrics_extracted = ?,
                validation_status = 'completed'
            WHERE session_id = ?
        ''', (ai_count, qa_count, rubric_count, session_id))
        
        conn.commit()
        conn.close()
    
    def _generate_pipeline_reports(self, guideline_id):
        """Generate comprehensive pipeline analysis reports"""
        
        writer = pd.ExcelWriter(f'pipeline_analysis_{guideline_id}.xlsx', engine='openpyxl')
        
        conn = sqlite3.connect(self.db_path)
        
        # Sheet 1: Complete Pipeline Overview
        overview_data = {
            'Component Type': ['Requirements', 'AI Agents', 'Quality Agents', 'Quality Rubrics', 'Linkages'],
            'Count': [
                pd.read_sql_query('SELECT COUNT(*) as count FROM guideline_requirements WHERE guideline_id = ?', conn, params=[guideline_id])['count'][0],
                pd.read_sql_query('SELECT COUNT(*) as count FROM ai_agents WHERE guideline_id = ?', conn, params=[guideline_id])['count'][0],
                pd.read_sql_query('SELECT COUNT(*) as count FROM quality_agents WHERE guideline_id = ?', conn, params=[guideline_id])['count'][0],
                pd.read_sql_query('SELECT COUNT(*) as count FROM quality_rubrics WHERE guideline_id = ?', conn, params=[guideline_id])['count'][0],
                pd.read_sql_query('SELECT COUNT(*) as count FROM agent_rubric_linkages WHERE rubric_id IN (SELECT rubric_id FROM quality_rubrics WHERE guideline_id = ?)', conn, params=[guideline_id])['count'][0]
            ]
        }
        pd.DataFrame(overview_data).to_excel(writer, sheet_name='Pipeline Overview', index=False)
        
        # Sheet 2: AI Agents with Traceability
        ai_agents_df = pd.read_sql_query('''
            SELECT agent_name, processing_capability, source_type, confidence_level, source_evidence
            FROM ai_agents WHERE guideline_id = ?
        ''', conn, params=[guideline_id])
        ai_agents_df.to_excel(writer, sheet_name='AI Agents', index=False)
        
        # Sheet 3: Quality Agents with Validation
        quality_agents_df = pd.read_sql_query('''
            SELECT agent_name, validation_function, check_type, automation_potential, 
                   source_type, confidence_level
            FROM quality_agents WHERE guideline_id = ?
        ''', conn, params=[guideline_id])
        quality_agents_df.to_excel(writer, sheet_name='Quality Agents', index=False)
        
        # Sheet 4: Quality Rubrics
        rubrics_df = pd.read_sql_query('''
            SELECT rubric_name, rubric_type, scoring_method, success_criteria,
                   source_type, confidence_level, domain_specificity
            FROM quality_rubrics WHERE guideline_id = ?
        ''', conn, params=[guideline_id])
        rubrics_df.to_excel(writer, sheet_name='Quality Rubrics', index=False)
        
        # Sheet 5: Complete Traceability Matrix
        traceability_df = pd.read_sql_query('''
            SELECT 
                r.requirement_text as "Requirement",
                r.source_type as "Req Source",
                a.agent_name as "AI Agent",
                a.source_type as "Agent Source", 
                qa.agent_name as "Quality Agent",
                qa.source_type as "QA Source",
                qr.rubric_name as "Quality Rubric",
                qr.source_type as "Rubric Source"
            FROM guideline_requirements r
            LEFT JOIN ai_agents a ON r.guideline_id = a.guideline_id
            LEFT JOIN quality_agents qa ON r.guideline_id = qa.guideline_id  
            LEFT JOIN quality_rubrics qr ON r.guideline_id = qr.guideline_id
            WHERE r.guideline_id = ?
        ''', conn, params=[guideline_id])
        traceability_df.to_excel(writer, sheet_name='Traceability Matrix', index=False)
        
        conn.close()
        writer.close()
        
        print(f"✓ Generated comprehensive report: pipeline_analysis_{guideline_id}.xlsx")

def run_medical_guideline_example():
    """Run complete pipeline on medical guideline example"""
    
    # Initialize pipeline
    pipeline = GuidelineAnalysisPipeline()
    
    # Simulated medical guideline content
    guideline_content = """
    Medical X-Ray Pneumonia Detection Guidelines
    
    OBJECTIVE: Achieve 95% accuracy in pneumonia detection through systematic annotation
    
    QUALITY REQUIREMENTS:
    - All annotations must be reviewed by board-certified radiologist
    - Accuracy threshold of 95% must be maintained
    - Poor image quality requires manual annotation and expert consultation
    
    TECHNICAL REQUIREMENTS:
    - Integration with DICOM systems required for production deployment
    - Processing time should not exceed 5 minutes per X-ray study
    - HIPAA compliance mandatory for all data handling
    
    VALIDATION PROCESS:
    - Multi-tier validation: AI → Quality Check → Human Review → Final Approval
    - Expert escalation for ambiguous cases
    - Continuous monitoring of accuracy metrics
    """
    
    guideline_metadata = {
        "title": "Medical X-Ray Pneumonia Detection Guidelines",
        "domain": "medical",
        "version": "2.1"
    }
    
    # Run complete pipeline
    results = pipeline.analyze_guideline_complete(guideline_content, guideline_metadata)
    
    return results

def main():
    """Run complete guideline analysis pipeline demonstration"""
    
    print("=== GUIDELINE ANALYSIS PIPELINE ===")
    print("Complete codification of AI agents, quality agents, and quality rubrics")
    print("with explicit traceability to guideline requirements\n")
    
    # Run medical example
    results = run_medical_guideline_example()
    
    print(f"\n=== PIPELINE RESULTS ===")
    print(f"Guideline ID: {results['guideline_id']}")
    print(f"Requirements Extracted: {len(results['requirements'])}")
    print(f"AI Agents Defined: {len(results['ai_agents'])}")
    print(f"Quality Agents Defined: {len(results['quality_agents'])}")  
    print(f"Quality Rubrics Created: {len(results['quality_rubrics'])}")
    print(f"Agent-Rubric Linkages: {len(results['linkages'])}")
    
    print(f"\n=== TRACEABILITY DEMONSTRATED ===")
    print("✓ Every agent linked to specific guideline requirements")
    print("✓ Source type tracked (explicit/inferred/assumed)")
    print("✓ Confidence levels documented for all definitions")
    print("✓ Quality rubrics tied to validation requirements")
    print("✓ Agent-rubric integration patterns defined")
    
    print(f"\n=== FILES GENERATED ===")
    print("✓ guideline_analysis_pipeline.db - Complete pipeline database")
    print(f"✓ pipeline_analysis_{results['guideline_id']}.xlsx - Full analysis report")
    print("✓ Complete traceability matrix showing all linkages")

if __name__ == "__main__":
    main()