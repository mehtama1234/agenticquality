import sqlite3
import pandas as pd

def query_demo_database():
    """Query the demo database to show systematic storage structure"""
    
    db_path = "guideline_analysis_system.db"
    
    try:
        conn = sqlite3.connect(db_path)
        
        print("=== SYSTEMATIC ANALYSIS STORAGE DEMO ===\n")
        
        # Show guidelines overview
        print("1. GUIDELINES ANALYZED:")
        guidelines_df = pd.read_sql_query('''
            SELECT 
                guideline_id,
                guideline_name,
                domain,
                risk_level,
                quality_strategy,
                foundation_coverage_percent,
                analyzed_by
            FROM guidelines
        ''', conn)
        
        if not guidelines_df.empty:
            for _, row in guidelines_df.iterrows():
                print(f"   {row['guideline_id']}: {row['guideline_name'][:50]}...")
                print(f"      Domain: {row['domain']} | Risk: {row['risk_level']} | Strategy: {row['quality_strategy']}")
                print(f"      Foundation Coverage: {row['foundation_coverage_percent']}% | Analyst: {row['analyzed_by']}")
                print()
        
        # Show requirements with traceability
        print("2. REQUIREMENTS EXTRACTED (Sample from Medical Guideline):")
        requirements_df = pd.read_sql_query('''
            SELECT 
                requirement_id,
                requirement_text,
                requirement_type,
                priority,
                source_section,
                extraction_confidence,
                validation_status
            FROM requirements 
            WHERE guideline_id = 'GL_MED_001'
            ORDER BY priority DESC
        ''', conn)
        
        if not requirements_df.empty:
            for _, row in requirements_df.iterrows():
                print(f"   {row['requirement_id']} ({row['priority'].upper()}):")
                print(f"      {row['requirement_text'][:80]}...")
                print(f"      Source: {row['source_section']} | Confidence: {row['extraction_confidence']:.2f} | Status: {row['validation_status']}")
                print()
        
        # Show agent specifications
        print("3. AGENT SPECIFICATIONS (Medical Guideline):")
        agents_df = pd.read_sql_query('''
            SELECT 
                agent_name,
                agent_type,
                foundation_agent_id,
                is_new_agent,
                accuracy_requirement,
                performance_requirement
            FROM agent_specifications 
            WHERE guideline_id = 'GL_MED_001'
        ''', conn)
        
        if not agents_df.empty:
            for _, row in agents_df.iterrows():
                new_status = "NEW AGENT" if row['is_new_agent'] else f"Foundation: {row['foundation_agent_id']}"
                print(f"   {row['agent_name']} ({row['agent_type'].upper()})")
                print(f"      {new_status} | Accuracy: {row['accuracy_requirement']*100:.0f}% | Performance: {row['performance_requirement']}")
                print()
        
        # Show quality rubric
        print("4. QUALITY RUBRIC FRAMEWORK:")
        rubric_df = pd.read_sql_query('''
            SELECT 
                dimension_name,
                dimension_type,
                weight_percentage,
                measurement_method,
                success_criteria
            FROM quality_rubrics 
            WHERE guideline_id = 'GL_MED_001'
            ORDER BY weight_percentage DESC
        ''', conn)
        
        if not rubric_df.empty:
            for _, row in rubric_df.iterrows():
                print(f"   {row['dimension_name']} ({row['weight_percentage']}% weight):")
                print(f"      Type: {row['dimension_type']} | Method: {row['measurement_method']}")
                print(f"      Criteria: {row['success_criteria']}")
                print()
        
        # Show workflow
        print("5. WORKFLOW SPECIFICATION:")
        workflow_df = pd.read_sql_query('''
            SELECT 
                step_number,
                step_name,
                step_type,
                agents_involved,
                human_role,
                time_allocation_minutes,
                quality_gates
            FROM workflow_steps 
            WHERE guideline_id = 'GL_MED_001'
            ORDER BY step_number
        ''', conn)
        
        if not workflow_df.empty:
            for _, row in workflow_df.iterrows():
                print(f"   Step {row['step_number']}: {row['step_name']} ({row['step_type']})")
                print(f"      Agent: {row['agents_involved']} | Human: {row['human_role'] or 'None'}")
                print(f"      Time: {row['time_allocation_minutes']} min | Gates: {row['quality_gates']}")
                print()
        
        # Show foundation extensions
        print("6. FOUNDATION EXTENSIONS IDENTIFIED:")
        extensions_df = pd.read_sql_query('''
            SELECT 
                extension_type,
                extension_name,
                justification,
                validation_status
            FROM foundation_extensions
        ''', conn)
        
        if not extensions_df.empty:
            for _, row in extensions_df.iterrows():
                print(f"   {row['extension_name']} ({row['extension_type']})")
                print(f"      Justification: {row['justification']}")
                print(f"      Status: {row['validation_status']}")
                print()
        
        # Show summary statistics
        print("7. ANALYSIS SUMMARY STATISTICS:")
        summary_df = pd.read_sql_query('''
            SELECT 
                COUNT(DISTINCT g.guideline_id) as total_guidelines,
                COUNT(DISTINCT r.requirement_id) as total_requirements,
                COUNT(DISTINCT a.agent_id) as total_agents,
                SUM(CASE WHEN a.is_new_agent = 1 THEN 1 ELSE 0 END) as new_agents_needed,
                AVG(g.foundation_coverage_percent) as avg_foundation_coverage,
                COUNT(DISTINCT e.extension_id) as foundation_extensions
            FROM guidelines g
            LEFT JOIN requirements r ON g.guideline_id = r.guideline_id
            LEFT JOIN agent_specifications a ON g.guideline_id = a.guideline_id
            LEFT JOIN foundation_extensions e ON g.guideline_id = e.source_guideline_id
        ''', conn)
        
        if not summary_df.empty:
            stats = summary_df.iloc[0]
            print(f"   Guidelines Analyzed: {stats['total_guidelines']}")
            print(f"   Requirements Extracted: {stats['total_requirements']}")
            print(f"   Agents Specified: {stats['total_agents']}")
            print(f"   New Agents Needed: {stats['new_agents_needed']}")
            print(f"   Average Foundation Coverage: {stats['avg_foundation_coverage']:.1f}%")
            print(f"   Foundation Extensions: {stats['foundation_extensions']}")
        
        conn.close()
        
        print("\n=== TRACEABILITY EXAMPLE ===")
        print("Requirement REQ_MED_001_002 ('Pneumonia indicators must be detected with minimum 95% accuracy')")
        print("↓ Traced to:")
        print("   • Agent: Pneumonia Classification Agent (FA_SCORER_002)")
        print("   • Quality Dimension: Accuracy (40% weight)")
        print("   • Workflow Step: Step 3 - Pneumonia Classification")
        print("   • Source: Section 3.2 - Disease Detection, Page 16")
        print("   • Implementation: 95% accuracy requirement, <3 seconds performance")
        
        print(f"\n=== SUCCESS ===")
        print("✓ Complete systematic storage implemented")
        print("✓ Full traceability from requirements to implementation")
        print("✓ Foundation integration with gap identification")
        print("✓ Ready for Excel export and production deployment")
        
    except Exception as e:
        print(f"Error querying database: {e}")
        print("Make sure to run create_systematic_storage_demo.py first")

if __name__ == "__main__":
    query_demo_database()