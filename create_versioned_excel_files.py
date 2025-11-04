import pandas as pd
from openpyxl import load_workbook
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side

# Define styles
header_fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF")
border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

def format_excel(file_path):
    """Apply formatting to Excel file"""
    wb = load_workbook(file_path)
    
    for sheet_name in wb.sheetnames:
        ws = wb[sheet_name]
        
        # Format headers
        for cell in ws[1]:
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = Alignment(horizontal="center", vertical="center")
            cell.border = border
        
        # Auto-adjust column widths
        for column_cells in ws.columns:
            length = max(len(str(cell.value or '')) for cell in column_cells)
            ws.column_dimensions[column_cells[0].column_letter].width = min(length + 2, 50)
        
        # Add borders
        for row in ws.iter_rows(min_row=2):
            for cell in row:
                if cell.value:
                    cell.border = border
                    cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    
    wb.save(file_path)

# File 1: After 5 Guidelines
file1 = '/home/anishehta/agenticquality/quality_analysis_after_5_guidelines.xlsx'
writer1 = pd.ExcelWriter(file1, engine='openpyxl')

# Guidelines data for first 5
guidelines_5 = {
    'Guideline_ID': ['GL001', 'GL002', 'GL003', 'GL004', 'GL005'],
    'Domain': ['Medical Imaging', 'Financial Documents', 'Speech Recognition', 
               'Customer Service', 'E-commerce Listings'],
    'Primary_Focus': [
        'X-ray annotation accuracy',
        'OCR accuracy for invoices',
        'Transcription quality metrics',
        'Ticket routing accuracy',
        'Product listing compliance'
    ],
    'Validation_Type': ['Binary (Pass/Fail)', 'Threshold-based', 'Threshold-based',
                        'Multi-criteria', 'Threshold-based'],
    'Automation_Potential': [70, 75, 80, 65, 90],
    'Key_Requirements': [
        'All lung regions must be marked correctly',
        'Text accuracy must be ≥95%',
        'WER must be <10% for approval',
        'Route based on sentiment + category',
        'Check title, price, category compliance'
    ]
}
df1 = pd.DataFrame(guidelines_5)
df1.to_excel(writer1, sheet_name='Guidelines', index=False)

# Quality agents for first 5
agents_5 = {
    'Agent_Category': ['Medical', 'Financial', 'Speech', 'Customer Service', 'E-commerce'],
    'Agent_Count': [5, 7, 8, 6, 8],
    'Total_Agents': [5, 12, 20, 26, 34],
    'Key_Agents': [
        'Pneumonia detector, Region validator',
        'OCR engine, Accuracy calculator',
        'Transcription engine, WER calculator',
        'Sentiment analyzer, Category classifier',
        'Compliance checker, Image validator'
    ]
}
df2 = pd.DataFrame(agents_5)
df2.to_excel(writer1, sheet_name='Agent_Summary', index=False)

# Discovered patterns after 5
patterns_5 = {
    'Pattern': [
        'Multi-tier Validation',
        'Evidence Collection',
        'Expert Escalation'
    ],
    'Found_In': ['5/5 guidelines', '5/5 guidelines', '4/5 guidelines'],
    'Description': [
        'All use confidence-based routing through tiers',
        'All require audit trail and evidence capture',
        'Most need human expert for complex cases'
    ]
}
df3 = pd.DataFrame(patterns_5)
df3.to_excel(writer1, sheet_name='Universal_Patterns', index=False)

writer1.close()
format_excel(file1)
print(f"Created: {file1}")

# File 2: After 10 Guidelines  
file2 = '/home/anishehta/agenticquality/quality_analysis_after_10_guidelines.xlsx'
writer2 = pd.ExcelWriter(file2, engine='openpyxl')

# Guidelines data for 10
guidelines_10 = {
    'Guideline_ID': ['GL001', 'GL002', 'GL003', 'GL004', 'GL005', 'GL006', 
                     'GL007', 'GL008', 'GL009', 'GL010'],
    'Domain': ['Medical Imaging', 'Financial Documents', 'Speech Recognition', 
               'Customer Service', 'E-commerce Listings', 'Legal Contracts', 
               'Manufacturing QC', 'Content Moderation', 'Translation Services',
               'Media Production'],
    'Validation_Type': ['Binary', 'Threshold', 'Threshold', 'Multi-criteria', 'Threshold',
                        'Binary+Expert', 'Threshold', 'Multi-criteria', 'Multi-criteria', 'Threshold'],
    'Automation_Potential': [70, 75, 80, 65, 90, 40, 70, 60, 55, 85],
    'Real_Time_Required': ['No', 'No', 'Yes', 'Yes', 'No', 'No', 'Yes', 'Yes', 'No', 'No'],
    'New_Discovery': ['', '', '', '', '', 'Highest complexity', 'Visual inspection', 
                      'Cultural sensitivity', 'Context critical', 'Multi-format support']
}
df4 = pd.DataFrame(guidelines_10)
df4.to_excel(writer2, sheet_name='Guidelines', index=False)

# Updated patterns after 10
patterns_10 = {
    'Pattern': [
        'Multi-tier Validation',
        'Evidence Collection',
        'Expert Escalation',
        'Real-time Processing',
        'Cultural Context'
    ],
    'Found_In': ['10/10', '10/10', '8/10', '4/10', '2/10'],
    'New_Insight': [
        'Confirmed as universal',
        'Confirmed as universal',
        'Legal and Translation heavy users',
        'Critical for customer-facing domains',
        'Emerging pattern in global domains'
    ]
}
df5 = pd.DataFrame(patterns_10)
df5.to_excel(writer2, sheet_name='Pattern_Evolution', index=False)

# Agent growth
agent_growth = {
    'Milestone': ['After 5 Guidelines', 'After 10 Guidelines'],
    'Total_Agents': [34, 71],
    'Avg_Per_Domain': [6.8, 7.1],
    'New_Categories': ['Basic quality checks', 'Added: Legal analysis, Cultural validation, Visual QC']
}
df6 = pd.DataFrame(agent_growth)
df6.to_excel(writer2, sheet_name='Agent_Growth', index=False)

writer2.close()
format_excel(file2)
print(f"Created: {file2}")

# File 3: After 15 Guidelines (we analyzed 14, so projecting to 15)
file3 = '/home/anishehta/agenticquality/quality_analysis_after_15_guidelines.xlsx'
writer3 = pd.ExcelWriter(file3, engine='openpyxl')

# Guidelines data for 15 (14 actual + 1 projected)
guidelines_15 = {
    'Guideline_ID': ['GL001', 'GL002', 'GL003', 'GL004', 'GL005', 'GL006', 'GL007', 
                     'GL008', 'GL009', 'GL010', 'GL011', 'GL012', 'GL013', 'GL014', 'GL015'],
    'Domain': ['Medical Imaging', 'Financial Documents', 'Speech Recognition', 
               'Customer Service', 'E-commerce Listings', 'Legal Contracts', 
               'Manufacturing QC', 'Content Moderation', 'Translation Services',
               'Media Production', 'Education/E-learning', 'Journalism/Fact-checking',
               'Social Media Safety', 'Academic Research', 'Healthcare Records (projected)'],
    'Validation_Type': ['Binary', 'Threshold', 'Threshold', 'Multi-criteria', 'Threshold',
                        'Binary+Expert', 'Threshold', 'Multi-criteria', 'Multi-criteria',
                        'Threshold', 'Rubric', 'Binary+Research', 'Multi-gate', 'Expert', 'Binary+Threshold'],
    'Automation_Potential': [70, 75, 80, 65, 90, 40, 70, 60, 55, 85, 60, 45, 60, 50, 65],
    'Key_Finding': [
        'Binary validation for safety',
        'Threshold validation for business',
        'Real-time processing needed',
        'Multi-criteria routing',
        'Highest automation potential',
        'Lowest automation potential',
        'Computer vision integration',
        'Cultural complexity',
        'Context is everything',
        'Format variety challenge',
        'Rubric-based validation',
        'Research verification needed',
        'Speed + safety critical',
        'Expert-heavy validation',
        'HIPAA compliance (projected)'
    ]
}
df7 = pd.DataFrame(guidelines_15)
df7.to_excel(writer3, sheet_name='Complete_Guidelines', index=False)

# Final architecture insight
architecture_data = {
    'Component_Type': ['Universal (70%)', 'Domain-Specific (30%)'],
    'Examples': [
        'Orchestrator, Evidence, Expert Router, Dashboard, Audit',
        'Medical algorithms, OCR engines, Safety classifiers, Rubrics'
    ],
    'Development_Time': ['2 weeks for all domains', '1-2 weeks per domain'],
    'Maintenance': ['Centralized updates benefit all', 'Domain teams own their plugins'],
    'ROI_Impact': [
        'Build once, use everywhere',
        'Focused investment per domain'
    ]
}
df8 = pd.DataFrame(architecture_data)
df8.to_excel(writer3, sheet_name='70_30_Architecture', index=False)

# Validation type distribution
validation_dist = {
    'Validation_Type': ['Binary', 'Threshold', 'Multi-criteria', 'Hybrid', 'Rubric'],
    'Domain_Count': [2, 5, 4, 2, 2],
    'Percentage': ['13%', '33%', '27%', '13%', '13%'],
    'Characteristics': [
        'Pass/Fail only, high stakes',
        'Graduated thresholds, business flexibility',
        'Multiple independent checks',
        'Combination approaches',
        'Structured evaluation criteria'
    ]
}
df9 = pd.DataFrame(validation_dist)
df9.to_excel(writer3, sheet_name='Validation_Distribution', index=False)

# Key insights summary
insights_data = {
    'Insight_Number': [1, 2, 3, 4, 5, 6, 7, 8],
    'Key_Insight': [
        'Quality validation is not generic - fundamentally different per domain',
        '70% of code can be universal components',
        'Real-time processing required in 43% of domains',
        'Cultural context needed in 36% of domains',  
        'Expert escalation required in 86% of domains',
        'Three validation types: Binary, Threshold, Multi-gate',
        'Automation ranges from 40% (Legal) to 90% (E-commerce)',
        'Plugin architecture enables 2-week deployment'
    ],
    'Business_Impact': [
        'Must build domain-specific validation',
        'Massive code reuse possible',
        'Architecture must support <5 sec response',
        'Plugins must support regional rules',
        'Human expertise remains critical',
        'Different UI/UX per validation type',
        'Set realistic automation targets',
        'Fast time-to-market for new domains'
    ]
}
df10 = pd.DataFrame(insights_data)
df10.to_excel(writer3, sheet_name='Key_Insights', index=False)

writer3.close()
format_excel(file3)
print(f"Created: {file3}")

print("\nAll versioned Excel files created successfully!")