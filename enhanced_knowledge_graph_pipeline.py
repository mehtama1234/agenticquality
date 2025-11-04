#!/usr/bin/env python3
"""
Enhanced Knowledge Graph Pipeline
Builds comprehensive knowledge graph from all guideline analysis including:
- Guidelines & Requirements 
- AI Agents & Quality Agents
- Quality Rubrics & Workflows
- Human Roles & Skillsets
- Execution Handoffs & Resource Planning
All with complete traceability and relationships
"""

import sqlite3
import json
import pandas as pd
from datetime import datetime
import uuid
import networkx as nx

class EnhancedKnowledgeGraphBuilder:
    """
    Build comprehensive knowledge graph from all analysis pipelines
    """
    
    def __init__(self):
        self.graph = nx.DiGraph()
        self.entities = {}
        self.relationships = []
        self.entity_types = {}
        
    def build_knowledge_graph_from_pipelines(self):
        """
        Build complete knowledge graph from all analysis pipelines
        """
        
        print("=== BUILDING ENHANCED KNOWLEDGE GRAPH ===\n")
        
        # Step 1: Extract entities from all pipelines
        self._extract_entities_from_comprehensive_extraction()
        self._extract_entities_from_guideline_analysis()
        self._extract_entities_from_workflow_execution()
        
        # Step 2: Create relationships between entities
        self._create_traceability_relationships()
        self._create_functional_relationships()
        self._create_execution_relationships()
        
        # Step 3: Enrich with metadata and properties
        self._enrich_entities_with_metadata()
        
        # Step 4: Generate graph representations
        self._build_networkx_graph()
        
        # Step 5: Generate comprehensive reports
        self._generate_knowledge_graph_reports()
        
        return {
            "entities": len(self.entities),
            "relationships": len(self.relationships),
            "entity_types": len(self.entity_types),
            "graph": self.graph
        }
    
    def _extract_entities_from_comprehensive_extraction(self):
        """Extract entities from comprehensive extraction database"""
        
        try:
            conn = sqlite3.connect("comprehensive_extraction.db")
            
            # Extract Guidelines
            guidelines_df = pd.read_sql_query('SELECT * FROM guidelines', conn)
            for _, row in guidelines_df.iterrows():
                self._add_entity("Guideline", row['guideline_id'], {
                    "title": row.get('guideline_title', 'Unknown'),
                    "domain": row.get('domain', 'General'),
                    "version": row.get('version', '1.0'),
                    "analysis_status": row.get('analysis_status', 'pending'),
                    "entity_type": "source_document"
                })
            
            # Extract Requirements
            requirements_df = pd.read_sql_query('SELECT * FROM extracted_elements', conn)
            for _, row in requirements_df.iterrows():
                self._add_entity("Requirement", row['element_id'], {
                    "category": row['category'],
                    "text": row['element_text'],
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "evidence": row.get('source_evidence', ''),
                    "guideline_id": row['guideline_id'],
                    "entity_type": "requirement"
                })
            
            # Extract Assumptions  
            assumptions_df = pd.read_sql_query('SELECT * FROM assumptions_registry', conn)
            for _, row in assumptions_df.iterrows():
                self._add_entity("Assumption", row['assumption_id'], {
                    "category": row['category'],
                    "text": row['assumption_text'],
                    "basis": row['basis'],
                    "confidence": row['confidence_level'],
                    "risk": row.get('risk_assessment', ''),
                    "validation_plan": row.get('validation_method', ''),
                    "guideline_id": row['guideline_id'],
                    "entity_type": "assumption"
                })
            
            # Extract Open Questions
            questions_df = pd.read_sql_query('SELECT * FROM open_questions', conn)
            for _, row in questions_df.iterrows():
                self._add_entity("OpenQuestion", row['question_id'], {
                    "category": row['category'],
                    "text": row['question_text'],
                    "context": row.get('context', ''),
                    "priority": row['priority'],
                    "research_needed": row.get('research_needed', ''),
                    "stakeholders": row.get('stakeholders', ''),
                    "guideline_id": row['guideline_id'],
                    "entity_type": "uncertainty"
                })
            
            conn.close()
            print(f"✓ Extracted comprehensive extraction entities")
            
        except Exception as e:
            print(f"Warning: Could not extract from comprehensive extraction DB: {e}")
    
    def _extract_entities_from_guideline_analysis(self):
        """Extract entities from guideline analysis pipeline"""
        
        try:
            conn = sqlite3.connect("guideline_analysis_pipeline.db")
            
            # Extract AI Agents
            ai_agents_df = pd.read_sql_query('SELECT * FROM ai_agents', conn)
            for _, row in ai_agents_df.iterrows():
                self._add_entity("AIAgent", row['agent_id'], {
                    "name": row['agent_name'],
                    "description": row['agent_description'],
                    "type": row['agent_type'],
                    "capability": row['processing_capability'],
                    "input_req": row.get('input_requirements', ''),
                    "output_spec": row.get('output_specifications', ''),
                    "performance": row.get('performance_requirements', ''),
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "guideline_id": row['guideline_id'],
                    "entity_type": "processing_agent"
                })
            
            # Extract Quality Agents
            quality_agents_df = pd.read_sql_query('SELECT * FROM quality_agents', conn)
            for _, row in quality_agents_df.iterrows():
                self._add_entity("QualityAgent", row['quality_agent_id'], {
                    "name": row['agent_name'],
                    "function": row['validation_function'],
                    "dimension": row['quality_dimension'],
                    "check_type": row['check_type'],
                    "criteria": row['validation_criteria'],
                    "automation": row.get('automation_potential', 0),
                    "human_needed": row.get('human_intervention_needed', False),
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "guideline_id": row['guideline_id'],
                    "entity_type": "quality_validator"
                })
            
            # Extract Quality Rubrics
            rubrics_df = pd.read_sql_query('SELECT * FROM quality_rubrics', conn)
            for _, row in rubrics_df.iterrows():
                self._add_entity("QualityRubric", row['rubric_id'], {
                    "name": row['rubric_name'],
                    "type": row['rubric_type'],
                    "dimensions": row['evaluation_dimensions'],
                    "scoring": row['scoring_method'],
                    "success_criteria": row['success_criteria'],
                    "failure_criteria": row['failure_criteria'],
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "domain_specific": row.get('domain_specificity', ''),
                    "guideline_id": row['guideline_id'],
                    "entity_type": "evaluation_framework"
                })
            
            # Extract Agent-Rubric Linkages as relationships
            linkages_df = pd.read_sql_query('SELECT * FROM agent_rubric_linkages', conn)
            for _, row in linkages_df.iterrows():
                if row.get('agent_id'):
                    self.relationships.append({
                        "from_entity": f"AIAgent:{row['agent_id']}",
                        "to_entity": f"QualityRubric:{row['rubric_id']}",
                        "relationship_type": "USES_RUBRIC",
                        "properties": {
                            "usage_type": row['usage_type'],
                            "integration": row.get('integration_method', ''),
                            "dependency": row.get('dependency_type', '')
                        }
                    })
                
                if row.get('quality_agent_id'):
                    self.relationships.append({
                        "from_entity": f"QualityAgent:{row['quality_agent_id']}",
                        "to_entity": f"QualityRubric:{row['rubric_id']}",
                        "relationship_type": "IMPLEMENTS_RUBRIC",
                        "properties": {
                            "usage_type": row['usage_type'],
                            "integration": row.get('integration_method', ''),
                            "dependency": row.get('dependency_type', '')
                        }
                    })
            
            conn.close()
            print(f"✓ Extracted guideline analysis entities")
            
        except Exception as e:
            print(f"Warning: Could not extract from guideline analysis DB: {e}")
    
    def _extract_entities_from_workflow_execution(self):
        """Extract entities from workflow execution pipeline"""
        
        try:
            conn = sqlite3.connect("workflow_execution_pipeline.db")
            
            # Extract Workflows
            workflows_df = pd.read_sql_query('SELECT * FROM workflow_definitions', conn)
            for _, row in workflows_df.iterrows():
                self._add_entity("Workflow", row['workflow_id'], {
                    "name": row['workflow_name'],
                    "description": row['workflow_description'],
                    "domain": row['domain'],
                    "complexity": row.get('complexity_level', ''),
                    "duration": row.get('estimated_duration', ''),
                    "throughput": row.get('throughput_target', ''),
                    "quality_target": row.get('quality_target', ''),
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "guideline_id": row['guideline_id'],
                    "entity_type": "process_definition"
                })
            
            # Extract Workflow Steps
            steps_df = pd.read_sql_query('SELECT * FROM workflow_steps', conn)
            for _, row in steps_df.iterrows():
                self._add_entity("WorkflowStep", row['step_id'], {
                    "name": row['step_name'],
                    "type": row['step_type'],
                    "description": row['step_description'],
                    "execution_mode": row['execution_mode'],
                    "duration": row.get('estimated_duration', ''),
                    "ai_agent": row.get('ai_agent_assigned', ''),
                    "human_role": row.get('human_role_assigned', ''),
                    "quality_agent": row.get('quality_agent_assigned', ''),
                    "automation": row.get('automation_level', 0),
                    "workflow_id": row['workflow_id'],
                    "step_number": row['step_number'],
                    "entity_type": "process_step"
                })
            
            # Extract Human Roles
            roles_df = pd.read_sql_query('SELECT * FROM human_roles', conn)
            for _, row in roles_df.iterrows():
                self._add_entity("HumanRole", row['role_id'], {
                    "name": row['role_name'],
                    "description": row['role_description'],
                    "expertise": row['required_expertise'],
                    "skill_level": row['skill_level'],
                    "certification": row.get('certification_required', ''),
                    "experience": row.get('experience_required', ''),
                    "capacity": row.get('capacity_planning', ''),
                    "cost": row.get('cost_estimate', ''),
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "guideline_id": row['guideline_id'],
                    "entity_type": "human_resource"
                })
            
            # Extract Skillsets
            skills_df = pd.read_sql_query('SELECT * FROM skillset_requirements', conn)
            for _, row in skills_df.iterrows():
                self._add_entity("Skillset", row['skillset_id'], {
                    "name": row['skill_name'],
                    "category": row['skill_category'],
                    "description": row['skill_description'],
                    "proficiency": row['proficiency_level'],
                    "assessment": row.get('assessment_method', ''),
                    "training": row.get('training_available', ''),
                    "criticality": row['business_criticality'],
                    "availability": row.get('market_availability', ''),
                    "development_time": row.get('development_time', ''),
                    "source_type": row['source_type'],
                    "confidence": row['confidence_level'],
                    "role_id": row['role_id'],
                    "entity_type": "capability_requirement"
                })
            
            # Extract Execution Handoffs
            handoffs_df = pd.read_sql_query('SELECT * FROM execution_handoffs', conn)
            for _, row in handoffs_df.iterrows():
                self._add_entity("ExecutionHandoff", row['handoff_id'], {
                    "type": row['handoff_type'],
                    "trigger": row['handoff_trigger'],
                    "context": row.get('context_preservation', ''),
                    "info_transfer": row.get('information_transfer', ''),
                    "timing": row.get('timing_requirements', ''),
                    "automation": row.get('automation_potential', 0),
                    "workflow_id": row['workflow_id'],
                    "from_step": row['from_step_id'],
                    "to_step": row['to_step_id'],
                    "entity_type": "process_transition"
                })
            
            conn.close()
            print(f"✓ Extracted workflow execution entities")
            
        except Exception as e:
            print(f"Warning: Could not extract from workflow execution DB: {e}")
    
    def _add_entity(self, entity_type, entity_id, properties):
        """Add entity to knowledge graph"""
        
        full_id = f"{entity_type}:{entity_id}"
        self.entities[full_id] = {
            "id": entity_id,
            "type": entity_type,
            "properties": properties
        }
        
        # Track entity types
        if entity_type not in self.entity_types:
            self.entity_types[entity_type] = 0
        self.entity_types[entity_type] += 1
    
    def _create_traceability_relationships(self):
        """Create traceability relationships between entities"""
        
        # Guideline → Requirements
        for entity_id, entity in self.entities.items():
            if entity['type'] == 'Requirement' and 'guideline_id' in entity['properties']:
                guideline_id = entity['properties']['guideline_id']
                self.relationships.append({
                    "from_entity": f"Guideline:{guideline_id}",
                    "to_entity": entity_id,
                    "relationship_type": "CONTAINS",
                    "properties": {
                        "extraction_type": entity['properties'].get('source_type', 'unknown'),
                        "confidence": entity['properties'].get('confidence', 'medium')
                    }
                })
        
        # Requirements → AI Agents
        for entity_id, entity in self.entities.items():
            if entity['type'] == 'AIAgent' and 'guideline_id' in entity['properties']:
                guideline_id = entity['properties']['guideline_id']
                # Find related requirements
                for req_id, req_entity in self.entities.items():
                    if (req_entity['type'] == 'Requirement' and 
                        req_entity['properties'].get('guideline_id') == guideline_id):
                        self.relationships.append({
                            "from_entity": req_id,
                            "to_entity": entity_id,
                            "relationship_type": "DEFINES_NEED_FOR",
                            "properties": {
                                "derivation_type": entity['properties'].get('source_type', 'inferred'),
                                "confidence": entity['properties'].get('confidence', 'medium')
                            }
                        })
        
        # Human Roles → Skillsets
        for entity_id, entity in self.entities.items():
            if entity['type'] == 'Skillset' and 'role_id' in entity['properties']:
                role_id = entity['properties']['role_id']
                self.relationships.append({
                    "from_entity": f"HumanRole:{role_id}",
                    "to_entity": entity_id,
                    "relationship_type": "REQUIRES_SKILL",
                    "properties": {
                        "proficiency_level": entity['properties'].get('proficiency', 'unknown'),
                        "criticality": entity['properties'].get('criticality', 'medium'),
                        "source_type": entity['properties'].get('source_type', 'assumed')
                    }
                })
        
        # Workflows → Workflow Steps
        for entity_id, entity in self.entities.items():
            if entity['type'] == 'WorkflowStep' and 'workflow_id' in entity['properties']:
                workflow_id = entity['properties']['workflow_id']
                self.relationships.append({
                    "from_entity": f"Workflow:{workflow_id}",
                    "to_entity": entity_id,
                    "relationship_type": "CONTAINS_STEP",
                    "properties": {
                        "step_number": entity['properties'].get('step_number', 0),
                        "execution_mode": entity['properties'].get('execution_mode', 'sequential'),
                        "automation_level": entity['properties'].get('automation', 0)
                    }
                })
    
    def _create_functional_relationships(self):
        """Create functional relationships between entities"""
        
        # Workflow Steps → AI Agents
        for step_id, step_entity in self.entities.items():
            if step_entity['type'] == 'WorkflowStep':
                ai_agent = step_entity['properties'].get('ai_agent')
                if ai_agent:
                    # Find matching AI agent entity
                    for agent_id, agent_entity in self.entities.items():
                        if (agent_entity['type'] == 'AIAgent' and 
                            agent_entity['properties'].get('name') == ai_agent):
                            self.relationships.append({
                                "from_entity": step_id,
                                "to_entity": agent_id,
                                "relationship_type": "EXECUTED_BY",
                                "properties": {
                                    "execution_type": "ai_processing",
                                    "automation_level": step_entity['properties'].get('automation', 0)
                                }
                            })
                
                # Workflow Steps → Quality Agents  
                quality_agent = step_entity['properties'].get('quality_agent')
                if quality_agent:
                    for qa_id, qa_entity in self.entities.items():
                        if (qa_entity['type'] == 'QualityAgent' and 
                            qa_entity['properties'].get('name') == quality_agent):
                            self.relationships.append({
                                "from_entity": step_id,
                                "to_entity": qa_id,
                                "relationship_type": "VALIDATED_BY",
                                "properties": {
                                    "validation_type": qa_entity['properties'].get('check_type', 'unknown'),
                                    "automation_level": qa_entity['properties'].get('automation', 0)
                                }
                            })
                
                # Workflow Steps → Human Roles
                human_role = step_entity['properties'].get('human_role')
                if human_role:
                    for role_id, role_entity in self.entities.items():
                        if (role_entity['type'] == 'HumanRole' and 
                            role_entity['properties'].get('name') == human_role):
                            self.relationships.append({
                                "from_entity": step_id,
                                "to_entity": role_id,
                                "relationship_type": "REQUIRES_HUMAN",
                                "properties": {
                                    "intervention_type": "expert_review",
                                    "skill_level": role_entity['properties'].get('skill_level', 'unknown')
                                }
                            })
        
        # Execution Handoffs create step dependencies
        for handoff_id, handoff_entity in self.entities.items():
            if handoff_entity['type'] == 'ExecutionHandoff':
                from_step = handoff_entity['properties']['from_step']
                to_step = handoff_entity['properties']['to_step']
                
                self.relationships.append({
                    "from_entity": f"WorkflowStep:{from_step}",
                    "to_entity": f"WorkflowStep:{to_step}",
                    "relationship_type": "FLOWS_TO",
                    "properties": {
                        "handoff_type": handoff_entity['properties'].get('type', 'sequential'),
                        "trigger": handoff_entity['properties'].get('trigger', 'completion'),
                        "automation": handoff_entity['properties'].get('automation', 0)
                    }
                })
    
    def _create_execution_relationships(self):
        """Create execution and operational relationships"""
        
        # Requirements → Assumptions (uncertainty relationships)
        for assumption_id, assumption in self.entities.items():
            if assumption['type'] == 'Assumption':
                guideline_id = assumption['properties']['guideline_id']
                # Link to related requirements in same guideline
                for req_id, requirement in self.entities.items():
                    if (requirement['type'] == 'Requirement' and 
                        requirement['properties'].get('guideline_id') == guideline_id and
                        requirement['properties'].get('category') == assumption['properties'].get('category')):
                        self.relationships.append({
                            "from_entity": req_id,
                            "to_entity": assumption_id,
                            "relationship_type": "IMPLIES_ASSUMPTION",
                            "properties": {
                                "confidence": assumption['properties'].get('confidence', 'medium'),
                                "risk_level": assumption['properties'].get('risk', 'unknown')
                            }
                        })
        
        # Open Questions → Requirements (uncertainty gaps)
        for question_id, question in self.entities.items():
            if question['type'] == 'OpenQuestion':
                guideline_id = question['properties']['guideline_id']
                for req_id, requirement in self.entities.items():
                    if (requirement['type'] == 'Requirement' and 
                        requirement['properties'].get('guideline_id') == guideline_id and
                        requirement['properties'].get('category') == question['properties'].get('category')):
                        self.relationships.append({
                            "from_entity": req_id,
                            "to_entity": question_id,
                            "relationship_type": "HAS_UNCERTAINTY",
                            "properties": {
                                "priority": question['properties'].get('priority', 'medium'),
                                "research_needed": question['properties'].get('research_needed', '')
                            }
                        })
    
    def _enrich_entities_with_metadata(self):
        """Enrich entities with additional metadata"""
        
        for entity_id, entity in self.entities.items():
            # Add creation timestamp
            entity['properties']['created_at'] = datetime.now().isoformat()
            
            # Add entity statistics
            entity['properties']['relationship_count'] = len([
                r for r in self.relationships 
                if r['from_entity'] == entity_id or r['to_entity'] == entity_id
            ])
            
            # Add confidence scoring
            if 'confidence' in entity['properties']:
                confidence_map = {
                    'high': 0.9,
                    'medium_high': 0.75,
                    'medium': 0.6,
                    'medium_low': 0.45,
                    'low': 0.3,
                    'speculation': 0.1
                }
                entity['properties']['confidence_score'] = confidence_map.get(
                    entity['properties']['confidence'], 0.5
                )
    
    def _build_networkx_graph(self):
        """Build NetworkX graph for analysis"""
        
        # Add nodes
        for entity_id, entity in self.entities.items():
            self.graph.add_node(entity_id, **entity['properties'])
        
        # Add edges
        for relationship in self.relationships:
            if (relationship['from_entity'] in self.entities and 
                relationship['to_entity'] in self.entities):
                self.graph.add_edge(
                    relationship['from_entity'],
                    relationship['to_entity'],
                    relationship_type=relationship['relationship_type'],
                    **relationship['properties']
                )
        
        print(f"✓ Built NetworkX graph with {len(self.graph.nodes)} nodes and {len(self.graph.edges)} edges")
    
    def _generate_knowledge_graph_reports(self):
        """Generate comprehensive knowledge graph reports"""
        
        # Create Excel report
        writer = pd.ExcelWriter('enhanced_knowledge_graph_analysis.xlsx', engine='openpyxl')
        
        # Sheet 1: Entity Summary
        entity_summary = []
        for entity_type, count in self.entity_types.items():
            entity_summary.append({
                "Entity Type": entity_type,
                "Count": count,
                "Examples": ", ".join([
                    entity['properties'].get('name', entity['id'])[:30] 
                    for entity_id, entity in list(self.entities.items())[:3]
                    if entity['type'] == entity_type
                ])
            })
        
        entity_df = pd.DataFrame(entity_summary)
        entity_df.to_excel(writer, sheet_name='Entity Summary', index=False)
        
        # Sheet 2: Relationship Summary
        relationship_summary = {}
        for rel in self.relationships:
            rel_type = rel['relationship_type']
            if rel_type not in relationship_summary:
                relationship_summary[rel_type] = 0
            relationship_summary[rel_type] += 1
        
        rel_df = pd.DataFrame([
            {"Relationship Type": rel_type, "Count": count}
            for rel_type, count in relationship_summary.items()
        ])
        rel_df.to_excel(writer, sheet_name='Relationship Summary', index=False)
        
        # Sheet 3: Traceability Matrix
        traceability_data = []
        for rel in self.relationships:
            if rel['relationship_type'] in ['CONTAINS', 'DEFINES_NEED_FOR', 'REQUIRES_SKILL']:
                from_entity = self.entities.get(rel['from_entity'], {})
                to_entity = self.entities.get(rel['to_entity'], {})
                
                traceability_data.append({
                    "From Type": from_entity.get('type', 'Unknown'),
                    "From Name": from_entity.get('properties', {}).get('name', 'Unknown'),
                    "Relationship": rel['relationship_type'],
                    "To Type": to_entity.get('type', 'Unknown'),
                    "To Name": to_entity.get('properties', {}).get('name', 'Unknown'),
                    "Source Type": rel['properties'].get('extraction_type', 
                                   rel['properties'].get('derivation_type',
                                   rel['properties'].get('source_type', 'unknown'))),
                    "Confidence": rel['properties'].get('confidence', 'medium')
                })
        
        trace_df = pd.DataFrame(traceability_data)
        trace_df.to_excel(writer, sheet_name='Traceability Matrix', index=False)
        
        # Sheet 4: Entity Details (sample)
        entity_details = []
        for entity_id, entity in list(self.entities.items())[:100]:  # First 100 entities
            entity_details.append({
                "Entity ID": entity_id,
                "Type": entity['type'],
                "Name": entity['properties'].get('name', entity['id']),
                "Description": str(entity['properties'].get('description', ''))[:100],
                "Source Type": entity['properties'].get('source_type', 'unknown'),
                "Confidence": entity['properties'].get('confidence', 'medium'),
                "Relationships": entity['properties'].get('relationship_count', 0)
            })
        
        details_df = pd.DataFrame(entity_details)
        details_df.to_excel(writer, sheet_name='Entity Details', index=False)
        
        # Sheet 5: Graph Statistics
        if len(self.graph.nodes) > 0:
            stats_data = [
                {"Metric": "Total Nodes", "Value": len(self.graph.nodes)},
                {"Metric": "Total Edges", "Value": len(self.graph.edges)},
                {"Metric": "Average Degree", "Value": f"{2 * len(self.graph.edges) / len(self.graph.nodes):.2f}"},
                {"Metric": "Entity Types", "Value": len(self.entity_types)},
                {"Metric": "Relationship Types", "Value": len(relationship_summary)},
                {"Metric": "Density", "Value": f"{nx.density(self.graph):.4f}"},
                {"Metric": "Connected Components", "Value": nx.number_weakly_connected_components(self.graph)},
            ]
            
            # Add most connected entities
            if len(self.graph.nodes) > 0:
                degrees = dict(self.graph.degree())
                top_nodes = sorted(degrees.items(), key=lambda x: x[1], reverse=True)[:5]
                for i, (node, degree) in enumerate(top_nodes):
                    entity_name = self.entities[node]['properties'].get('name', node)
                    stats_data.append({
                        "Metric": f"Top Connected #{i+1}",
                        "Value": f"{entity_name} ({degree} connections)"
                    })
        else:
            stats_data = [{"Metric": "No graph data", "Value": "Graph not built"}]
        
        stats_df = pd.DataFrame(stats_data)
        stats_df.to_excel(writer, sheet_name='Graph Statistics', index=False)
        
        writer.close()
        
        # Generate JSON export
        knowledge_graph_json = {
            "metadata": {
                "generated_at": datetime.now().isoformat(),
                "entity_count": len(self.entities),
                "relationship_count": len(self.relationships),
                "entity_types": self.entity_types
            },
            "entities": self.entities,
            "relationships": self.relationships
        }
        
        with open('enhanced_knowledge_graph.json', 'w') as f:
            json.dump(knowledge_graph_json, f, indent=2)
        
        print(f"✓ Generated enhanced_knowledge_graph_analysis.xlsx")
        print(f"✓ Generated enhanced_knowledge_graph.json")

def main():
    """Run enhanced knowledge graph pipeline"""
    
    print("=== ENHANCED KNOWLEDGE GRAPH PIPELINE ===")
    print("Building comprehensive knowledge graph from all analysis pipelines\n")
    
    # Build knowledge graph
    builder = EnhancedKnowledgeGraphBuilder()
    results = builder.build_knowledge_graph_from_pipelines()
    
    print(f"\n=== KNOWLEDGE GRAPH RESULTS ===")
    print(f"Total Entities: {results['entities']}")
    print(f"Total Relationships: {results['relationships']}")
    print(f"Entity Types: {results['entity_types']}")
    
    print(f"\n=== ENTITY TYPE BREAKDOWN ===")
    for entity_type, count in builder.entity_types.items():
        print(f"{entity_type}: {count}")
    
    print(f"\n=== RELATIONSHIP TYPE BREAKDOWN ===")
    relationship_summary = {}
    for rel in builder.relationships:
        rel_type = rel['relationship_type']
        relationship_summary[rel_type] = relationship_summary.get(rel_type, 0) + 1
    
    for rel_type, count in sorted(relationship_summary.items()):
        print(f"{rel_type}: {count}")
    
    print(f"\n=== KNOWLEDGE GRAPH CAPABILITIES ===")
    print("✓ Complete traceability from guidelines to implementation")
    print("✓ AI agents, quality agents, and rubrics interconnected")
    print("✓ Workflow execution with human roles and skillsets")
    print("✓ Uncertainty tracking (assumptions and open questions)")
    print("✓ Source type and confidence level propagation")
    print("✓ Multi-hop relationship traversal for complex queries")
    
    print(f"\n=== FILES GENERATED ===")
    print("✓ enhanced_knowledge_graph_analysis.xlsx - Comprehensive analysis")
    print("✓ enhanced_knowledge_graph.json - Complete graph data")

if __name__ == "__main__":
    main()