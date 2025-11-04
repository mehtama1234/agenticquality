#!/usr/bin/env python3
"""
View Comprehensive Extraction Results
Show what was extracted from the medical guideline example
"""

import sqlite3
import pandas as pd

def view_extraction_results():
    """Display comprehensive extraction results"""
    
    db_path = "comprehensive_extraction.db"
    
    print("=== COMPREHENSIVE EXTRACTION RESULTS ===\n")
    
    conn = sqlite3.connect(db_path)
    
    # 1. Elements Summary by Category
    print("1. EXTRACTED ELEMENTS BY CATEGORY AND SOURCE TYPE:")
    print("-" * 60)
    
    df_summary = pd.read_sql_query('''
        SELECT category, source_type, confidence_level, COUNT(*) as count
        FROM extracted_elements 
        GROUP BY category, source_type, confidence_level
        ORDER BY category, source_type
    ''', conn)
    
    print(df_summary.to_string(index=False))
    
    # 2. Sample Explicit Elements
    print("\n\n2. SAMPLE EXPLICIT ELEMENTS (High Confidence):")
    print("-" * 60)
    
    df_explicit = pd.read_sql_query('''
        SELECT category, element_text, source_evidence
        FROM extracted_elements 
        WHERE source_type = 'explicit'
        ORDER BY category
    ''', conn)
    
    print(df_explicit.to_string(index=False))
    
    # 3. Sample Inferred Elements
    print("\n\n3. SAMPLE INFERRED ELEMENTS (Logic-Based):")
    print("-" * 60)
    
    df_inferred = pd.read_sql_query('''
        SELECT category, element_text, reasoning
        FROM extracted_elements 
        WHERE source_type = 'inferred'
        ORDER BY category
    ''', conn)
    
    print(df_inferred.to_string(index=False))
    
    # 4. Assumptions Registry
    print("\n\n4. ASSUMPTIONS REGISTRY:")
    print("-" * 60)
    
    df_assumptions = pd.read_sql_query('''
        SELECT category, assumption_text, confidence_level, risk_assessment
        FROM assumptions_registry 
        ORDER BY category
    ''', conn)
    
    print(df_assumptions.to_string(index=False))
    
    # 5. Open Questions
    print("\n\n5. OPEN QUESTIONS REQUIRING RESEARCH:")
    print("-" * 60)
    
    df_questions = pd.read_sql_query('''
        SELECT category, question_text, priority, stakeholders
        FROM open_questions 
        ORDER BY priority, category
    ''', conn)
    
    print(df_questions.to_string(index=False))
    
    # 6. Validation Requirements
    print("\n\n6. VALIDATION REQUIREMENTS:")
    print("-" * 60)
    
    df_validation = pd.read_sql_query('''
        SELECT category, element_text, validation_plan
        FROM extracted_elements 
        WHERE validation_plan IS NOT NULL AND validation_plan != ''
        UNION ALL
        SELECT category, assumption_text, validation_method
        FROM assumptions_registry 
        WHERE validation_method IS NOT NULL
        ORDER BY category
    ''', conn)
    
    print(df_validation.to_string(index=False))
    
    # 7. Risk Assessment
    print("\n\n7. RISK ASSESSMENT BY CONFIDENCE LEVEL:")
    print("-" * 60)
    
    df_risk = pd.read_sql_query('''
        SELECT 
            confidence_level,
            COUNT(*) as element_count,
            CASE 
                WHEN confidence_level IN ('high', 'medium_high') THEN 'Low Risk'
                WHEN confidence_level = 'medium' THEN 'Medium Risk'
                ELSE 'High Risk'
            END as risk_category
        FROM extracted_elements 
        GROUP BY confidence_level, risk_category
        ORDER BY element_count DESC
    ''', conn)
    
    print(df_risk.to_string(index=False))
    
    conn.close()
    
    print("\n\n=== ANALYSIS COMPLETE ===")
    print("✓ 23 categories systematically analyzed")
    print("✓ Explicit, inferred, and assumed elements tracked")
    print("✓ Confidence levels and validation plans documented")
    print("✓ Assumptions and open questions captured")
    print("✓ Ready for stakeholder review and validation")

if __name__ == "__main__":
    view_extraction_results()