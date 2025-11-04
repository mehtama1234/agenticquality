#!/usr/bin/env python3
"""
View Complete Pipeline Results
Show detailed extraction results with full traceability
"""

import sqlite3
import pandas as pd
import json

def view_complete_pipeline_results():
    """Display complete pipeline results with traceability"""
    
    db_path = "guideline_analysis_pipeline.db"
    
    print("=== COMPLETE GUIDELINE ANALYSIS PIPELINE RESULTS ===\n")
    
    conn = sqlite3.connect(db_path)
    
    # 1. Pipeline Overview
    print("1. PIPELINE OVERVIEW:")
    print("-" * 50)
    
    overview_query = '''
        SELECT 
            'Requirements' as component, COUNT(*) as count FROM guideline_requirements
        UNION ALL
        SELECT 'AI Agents' as component, COUNT(*) as count FROM ai_agents
        UNION ALL  
        SELECT 'Quality Agents' as component, COUNT(*) as count FROM quality_agents
        UNION ALL
        SELECT 'Quality Rubrics' as component, COUNT(*) as count FROM quality_rubrics
        UNION ALL
        SELECT 'Agent-Rubric Links' as component, COUNT(*) as count FROM agent_rubric_linkages
    '''
    
    overview_df = pd.read_sql_query(overview_query, conn)
    print(overview_df.to_string(index=False))
    
    # 2. Requirements with Source Traceability
    print("\n\n2. REQUIREMENTS EXTRACTED (Source Traceability):")
    print("-" * 60)
    
    requirements_df = pd.read_sql_query('''
        SELECT requirement_category as "Category",
               requirement_text as "Requirement", 
               source_type as "Source Type",
               confidence_level as "Confidence",
               source_evidence as "Evidence"
        FROM guideline_requirements
        ORDER BY requirement_category
    ''', conn)
    
    print(requirements_df.to_string(index=False))
    
    # 3. AI Agents Defined
    print("\n\n3. AI AGENTS DEFINED (Processing Capabilities):")
    print("-" * 60)
    
    ai_agents_df = pd.read_sql_query('''
        SELECT agent_name as "Agent Name",
               processing_capability as "Capability",
               agent_type as "Type",
               source_type as "Source",
               confidence_level as "Confidence"
        FROM ai_agents
        ORDER BY agent_name
    ''', conn)
    
    print(ai_agents_df.to_string(index=False))
    
    # 4. Quality Agents Defined  
    print("\n\n4. QUALITY AGENTS DEFINED (Validation Functions):")
    print("-" * 60)
    
    quality_agents_df = pd.read_sql_query('''
        SELECT agent_name as "Agent Name",
               validation_function as "Validation Function",
               check_type as "Check Type", 
               automation_potential as "Automation %",
               source_type as "Source"
        FROM quality_agents
        ORDER BY agent_name
    ''', conn)
    
    print(quality_agents_df.to_string(index=False))
    
    # 5. Quality Rubrics Created
    print("\n\n5. QUALITY RUBRICS CREATED (Evaluation Criteria):")
    print("-" * 60)
    
    rubrics_df = pd.read_sql_query('''
        SELECT rubric_name as "Rubric Name",
               rubric_type as "Type",
               scoring_method as "Scoring Method",
               source_type as "Source",
               domain_specificity as "Domain Specific"
        FROM quality_rubrics
        ORDER BY rubric_name
    ''', conn)
    
    print(rubrics_df.to_string(index=False))
    
    # 6. Detailed Agent Specifications
    print("\n\n6. DETAILED AI AGENT SPECIFICATIONS:")
    print("-" * 60)
    
    ai_details_df = pd.read_sql_query('''
        SELECT agent_name as "Agent",
               input_requirements as "Input",
               output_specifications as "Output", 
               performance_requirements as "Performance",
               technical_requirements as "Technical Needs"
        FROM ai_agents
        ORDER BY agent_name
    ''', conn)
    
    print(ai_details_df.to_string(index=False))
    
    # 7. Quality Agent Validation Details
    print("\n\n7. QUALITY AGENT VALIDATION DETAILS:")
    print("-" * 60)
    
    qa_details_df = pd.read_sql_query('''
        SELECT agent_name as "Agent",
               validation_criteria as "Criteria",
               pass_conditions as "Pass Conditions",
               fail_conditions as "Fail Conditions",
               escalation_rules as "Escalation"
        FROM quality_agents
        ORDER BY agent_name
    ''', conn)
    
    print(qa_details_df.to_string(index=False))
    
    # 8. Quality Rubric Dimensions
    print("\n\n8. QUALITY RUBRIC EVALUATION DIMENSIONS:")
    print("-" * 60)
    
    rubric_details_df = pd.read_sql_query('''
        SELECT rubric_name as "Rubric",
               evaluation_dimensions as "Dimensions",
               success_criteria as "Success Criteria", 
               failure_criteria as "Failure Criteria"
        FROM quality_rubrics
        ORDER BY rubric_name
    ''', conn)
    
    for index, row in rubric_details_df.iterrows():
        print(f"\n{row['Rubric']}:")
        print(f"  Dimensions: {row['Dimensions']}")
        print(f"  Success: {row['Success Criteria']}")
        print(f"  Failure: {row['Failure Criteria']}")
    
    # 9. Agent-Rubric Linkages
    print("\n\n9. AGENT-RUBRIC INTEGRATION LINKAGES:")
    print("-" * 60)
    
    linkages_df = pd.read_sql_query('''
        SELECT 
            COALESCE(a.agent_name, qa.agent_name) as "Agent",
            r.rubric_name as "Rubric",
            l.usage_type as "Usage Type",
            l.integration_method as "Integration Method"
        FROM agent_rubric_linkages l
        LEFT JOIN ai_agents a ON l.agent_id = a.agent_id
        LEFT JOIN quality_agents qa ON l.quality_agent_id = qa.quality_agent_id
        LEFT JOIN quality_rubrics r ON l.rubric_id = r.rubric_id
        ORDER BY "Agent"
    ''', conn)
    
    print(linkages_df.to_string(index=False))
    
    # 10. Complete Traceability Analysis
    print("\n\n10. COMPLETE TRACEABILITY ANALYSIS:")
    print("-" * 60)
    
    print("Explicit (Direct from Guidelines):")
    explicit_df = pd.read_sql_query('''
        SELECT 'Requirement' as type, requirement_text as item FROM guideline_requirements WHERE source_type = 'explicit'
        UNION ALL
        SELECT 'AI Agent' as type, agent_name as item FROM ai_agents WHERE source_type = 'explicit'
        UNION ALL
        SELECT 'Quality Agent' as type, agent_name as item FROM quality_agents WHERE source_type = 'explicit'
        UNION ALL
        SELECT 'Quality Rubric' as type, rubric_name as item FROM quality_rubrics WHERE source_type = 'explicit'
    ''', conn)
    print(explicit_df.to_string(index=False))
    
    print("\nInferred (Logical Reasoning):")
    inferred_df = pd.read_sql_query('''
        SELECT 'Requirement' as type, requirement_text as item FROM guideline_requirements WHERE source_type = 'inferred'
        UNION ALL
        SELECT 'AI Agent' as type, agent_name as item FROM ai_agents WHERE source_type = 'inferred'
        UNION ALL
        SELECT 'Quality Agent' as type, agent_name as item FROM quality_agents WHERE source_type = 'inferred'
        UNION ALL
        SELECT 'Quality Rubric' as type, rubric_name as item FROM quality_rubrics WHERE source_type = 'inferred'
    ''', conn)
    print(inferred_df.to_string(index=False))
    
    # 11. Confidence Analysis
    print("\n\n11. CONFIDENCE ANALYSIS ACROSS COMPONENTS:")
    print("-" * 60)
    
    confidence_df = pd.read_sql_query('''
        SELECT 
            confidence_level as "Confidence",
            COUNT(*) as "Total Elements",
            SUM(CASE WHEN source_type = 'explicit' THEN 1 ELSE 0 END) as "Explicit",
            SUM(CASE WHEN source_type = 'inferred' THEN 1 ELSE 0 END) as "Inferred"
        FROM (
            SELECT confidence_level, source_type FROM guideline_requirements
            UNION ALL
            SELECT confidence_level, source_type FROM ai_agents  
            UNION ALL
            SELECT confidence_level, source_type FROM quality_agents
            UNION ALL
            SELECT confidence_level, source_type FROM quality_rubrics
        )
        GROUP BY confidence_level
        ORDER BY 
            CASE confidence_level 
                WHEN 'high' THEN 1
                WHEN 'medium_high' THEN 2  
                WHEN 'medium' THEN 3
                WHEN 'medium_low' THEN 4
                WHEN 'low' THEN 5
                ELSE 6
            END
    ''', conn)
    
    print(confidence_df.to_string(index=False))
    
    conn.close()
    
    print("\n\n=== PIPELINE ANALYSIS COMPLETE ===")
    print("✓ Complete guideline → agents → rubrics pipeline implemented")
    print("✓ Full traceability from requirements to implementation")  
    print("✓ Source types and confidence levels tracked throughout")
    print("✓ Agent-rubric integration patterns defined")
    print("✓ Ready for production implementation with validation plans")

if __name__ == "__main__":
    view_complete_pipeline_results()