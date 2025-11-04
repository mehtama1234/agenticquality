import pandas as pd
import datetime
from openpyxl import load_workbook
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
from openpyxl.utils.dataframe import dataframe_to_rows

# Create Excel writer
output_file = '/home/anishehta/agenticquality/quality_management_findings_complete.xlsx'
writer = pd.ExcelWriter(output_file, engine='openpyxl')

# Sheet 1: Guidelines Overview (14 guidelines)
guidelines_data = {
    'Guideline_ID': ['GL001', 'GL002', 'GL003', 'GL004', 'GL005', 'GL006', 'GL007', 
                     'GL008', 'GL009', 'GL010', 'GL011', 'GL012', 'GL013', 'GL014'],
    'Domain': ['Medical Imaging', 'Financial Documents', 'Speech Recognition', 
               'Customer Service', 'E-commerce Listings', 'Legal Contracts', 
               'Manufacturing QC', 'Content Moderation', 'Translation Services',
               'Media Production', 'Education/E-learning', 'Journalism/Fact-checking',
               'Social Media Safety', 'Academic Research'],
    'Validation_Type': ['Binary (Pass/Fail)', 'Threshold-based', 'Threshold-based',
                        'Multi-criteria', 'Threshold-based', 'Binary + Expert',
                        'Threshold-based', 'Multi-criteria', 'Multi-criteria',
                        'Threshold-based', 'Rubric-based', 'Binary + Research',
                        'Multi-gate (<2sec)', 'Expert Review'],
    'Automation_Potential': [70, 75, 80, 65, 90, 40, 70, 60, 55, 85, 60, 45, 60, 50],
    'Real_Time_Required': ['No', 'No', 'Yes', 'Yes', 'No', 'No', 'Yes', 'Yes', 'No',
                           'No', 'No', 'No', 'Yes', 'No'],
    'Cultural_Context_Needed': ['No', 'Yes', 'Yes', 'Yes', 'No', 'No', 'No', 'Yes', 'Yes',
                                'No', 'Yes', 'No', 'Yes', 'No'],
    'Expert_Escalation': ['Yes', 'Yes', 'Yes', 'Yes', 'No', 'Yes', 'Yes', 'Yes', 'Yes',
                          'No', 'Yes', 'Yes', 'Yes', 'Yes'],
    'Date_Analyzed': ['2024-01-15'] * 14
}
df_guidelines = pd.DataFrame(guidelines_data)
df_guidelines.to_excel(writer, sheet_name='Guidelines_Overview', index=False)

# Sheet 2: Universal Components (70% Architecture)
universal_components_data = {
    'Component_Name': [
        'Multi-Tier Validation Orchestrator',
        'Evidence Collection Framework', 
        'Expert Routing System',
        'Progress Tracking Dashboard',
        'Audit Trail Generator',
        'Confidence Scoring Engine',
        'Quality Metrics Aggregator'
    ],
    'Found_In_Guidelines': ['14/14 (100%)', '14/14 (100%)', '12/14 (86%)', 
                           '14/14 (100%)', '14/14 (100%)', '13/14 (93%)', '14/14 (100%)'],
    'Purpose': [
        'Routes work through tiers based on confidence scores',
        'Captures all evidence and decisions for audit',
        'Matches complex cases with qualified experts',
        'Real-time visibility into validation pipeline',
        'Compliance and regulatory record keeping',
        'Calculates reliability scores for decisions',
        'Aggregates KPIs across all domains'
    ],
    'Code_Reusability': ['100%', '100%', '95%', '100%', '100%', '90%', '100%'],
    'Implementation_Week': ['Week 1', 'Week 1', 'Week 1', 'Week 2', 'Week 2', 'Week 1', 'Week 2']
}
df_universal = pd.DataFrame(universal_components_data)
df_universal.to_excel(writer, sheet_name='Universal_Components', index=False)

# Sheet 3: Domain Specific Plugins (30% Architecture)
plugins_data = {
    'Domain': ['Medical', 'Financial', 'Social Media', 'Legal', 'Manufacturing', 
               'Customer Service', 'Translation', 'Education'],
    'Plugin_Name': [
        'MedicalImagingPlugin', 'FinancialOCRPlugin', 'SocialSafetyPlugin',
        'LegalReviewPlugin', 'DefectDetectionPlugin', 'SentimentRoutingPlugin',
        'TranslationQualityPlugin', 'GradingRubricPlugin'
    ],
    'Specific_Components': [
        'DICOM parser, Pneumonia detector, Medical terminology',
        'Invoice OCR, Tax code validator, Accuracy calculator',
        'Safety classifier, Cultural checker, Real-time processor',
        'Contract parser, Risk scorer, Clause extractor',
        'Computer vision, Defect classifier, Tolerance checker',
        'Sentiment analyzer, Priority scorer, Language detector',
        'MT quality scorer, Context validator, Terminology checker',
        'Rubric applicator, Partial credit calculator, Feedback generator'
    ],
    'Integration_Points': [
        'Uses orchestrator for routing, Evidence collector for audit',
        'Uses orchestrator for tiers, Progress tracker for status',
        'Uses expert router for escalation, Real-time monitoring',
        'Heavy expert routing usage, Complex evidence requirements',
        'Confidence scoring integration, Batch processing optimization',
        'Real-time routing requirements, Multi-channel evidence',
        'Cultural context from framework, Expert linguist routing',
        'Rubric storage in framework, Analytics dashboard integration'
    ],
    'Development_Days': [10, 8, 12, 15, 10, 7, 10, 8]
}
df_plugins = pd.DataFrame(plugins_data)
df_plugins.to_excel(writer, sheet_name='Domain_Plugins', index=False)

# Sheet 4: Validation Types Analysis
validation_types_data = {
    'Validation_Type': [
        'Binary (Pass/Fail)',
        'Threshold-based', 
        'Multi-criteria Gates',
        'Hybrid (Binary + Expert)',
        'Rubric-based'
    ],
    'Domains_Using': [
        'Medical, Legal (partial)',
        'Financial, Manufacturing, E-commerce, Speech, Media',
        'Social Media, Customer Service, Content Moderation, Translation',
        'Legal, Journalism',
        'Education, Academic Research'
    ],
    'Example_From_Guidelines': [
        'Medical: "All 5 lung regions correct = PASS, any error = FAIL"',
        'Financial: "OCR accuracy ≥95% = auto-approve, 90-94% = quick review"',
        'Social: "Must pass ALL: safety AND cultural AND policy checks in <2sec"',
        'Legal: "First pass binary flags, then expert reviews flagged sections"',
        'Education: "Apply grading rubric with partial credit allocation"'
    ],
    'Automation_Potential': ['Medium (60-70%)', 'High (70-90%)', 'Medium (50-70%)', 
                            'Low (40-50%)', 'Medium (50-60%)'],
    'Key_Challenge': [
        'No partial credit - high stakes decisions',
        'Setting optimal thresholds per use case',
        'All gates must be fast AND accurate',
        'Expert availability and consistency',
        'Subjective interpretation of rubrics'
    ]
}
df_validation = pd.DataFrame(validation_types_data)
df_validation.to_excel(writer, sheet_name='Validation_Types', index=False)

# Sheet 5: Quality Agents Inventory (107 total agents)
agents_sample_data = {
    'Agent_ID': ['QA001', 'QA002', 'QA003', 'QA004', 'QA005', 'QA006', 'QA007', 'QA008',
                 'QA009', 'QA010', 'QA015', 'QA020', 'QA025', 'QA030', 'QA035'],
    'Agent_Name': [
        'Pneumonia Detection Agent', 'OCR Accuracy Agent', 'Speech Clarity Agent',
        'Sentiment Analysis Agent', 'Product Compliance Agent', 'Contract Risk Agent',
        'Defect Detection Agent', 'Content Safety Agent', 'Translation Accuracy Agent',
        'Video Quality Agent', 'Rubric Application Agent', 'Fact Verification Agent',
        'Cultural Sensitivity Agent', 'Citation Validation Agent', 'Real-time Safety Gate'
    ],
    'Domain': ['Medical', 'Financial', 'Speech', 'Customer Service', 'E-commerce', 
               'Legal', 'Manufacturing', 'Content Mod', 'Translation', 'Media',
               'Education', 'Journalism', 'Social Media', 'Academic', 'Social Media'],
    'Type': ['Binary', 'Threshold', 'Threshold', 'Multi-criteria', 'Threshold',
             'Binary+Expert', 'Threshold', 'Multi-criteria', 'Multi-criteria', 'Threshold',
             'Rubric', 'Binary+Research', 'Multi-gate', 'Expert', 'Multi-gate'],
    'Accuracy_Target': ['95%', '95%', '90%', '85%', '98%', '90%', '93%', '92%', '88%',
                        '95%', '85%', '88%', '90%', '85%', '95%'],
    'Processing_Time': ['<30s', '<10s', '<5s', '<3s', '<5s', '<2min', '<1s', '<2s', '<20s',
                        '<15s', '<1min', '<5min', '<1s', '<10min', '<2s'],
    'Integration_Status': ['Ready', 'Ready', 'In Dev', 'Ready', 'Ready', 'Planning',
                           'Ready', 'In Dev', 'Planning', 'Ready', 'In Dev', 'Planning',
                           'In Dev', 'Planning', 'Ready']
}
df_agents = pd.DataFrame(agents_sample_data)
df_agents.to_excel(writer, sheet_name='Quality_Agents_Sample', index=False)

# Sheet 6: Implementation Timeline
timeline_data = {
    'Week': ['Week 1', 'Week 1', 'Week 2', 'Week 2', 'Week 3', 'Week 3', 'Week 4', 
             'Week 4', 'Week 5', 'Week 5', 'Week 6', 'Week 6'],
    'Phase': ['Foundation', 'Foundation', 'Core Platform', 'Core Platform', 
              'Domain Plugins', 'Domain Plugins', 'Integration', 'Integration',
              'Scale', 'Scale', 'Deploy', 'Deploy'],
    'Tasks': [
        'Build Validation Orchestrator', 'Create Evidence Framework',
        'Expert Routing System', 'Progress Dashboard + Plugin Interface',
        'Medical Plugin (Binary)', 'Financial Plugin (Threshold)',
        'Social Media Plugin (Multi-gate)', 'Integration Testing',
        'Add 5 more domains', 'Performance optimization',
        'Production deployment', 'Monitor and iterate'
    ],
    'Deliverables': [
        'Core routing logic working', 'Evidence collection operational',
        'Expert matching algorithm', 'Plugin template + dashboard',
        'Pneumonia detection integrated', 'OCR processing integrated',
        'Real-time safety checks working', 'All 3 plugins connected',
        '8 total domains operational', 'Meet all performance targets',
        'Live with pilot customers', 'Fix critical issues'
    ],
    'Success_Criteria': [
        'Routes 1000 items/minute', 'Captures all required evidence',
        'Matches expert in <30 seconds', 'Plugins integrate in <2 hours',
        '70% automation achieved', '75% automation achieved',
        '<2 second response time', 'No integration failures',
        'All domains meeting targets', '<100ms latency added',
        '99.9% uptime', '<5% error rate'
    ]
}
df_timeline = pd.DataFrame(timeline_data)
df_timeline.to_excel(writer, sheet_name='Implementation_Timeline', index=False)

# Sheet 7: ROI Analysis
roi_data = {
    'Domain': ['Medical', 'Financial', 'Social Media', 'Customer Service', 'E-commerce',
               'Legal', 'Manufacturing', 'Education'],
    'Current_Cost_Per_Item': ['$15', '$8', '$0.50', '$3', '$0.30', '$200', '$5', '$20'],
    'Items_Per_Day': [1000, 5000, 100000, 10000, 50000, 100, 2000, 500],
    'Current_Daily_Cost': ['$15,000', '$40,000', '$50,000', '$30,000', '$15,000',
                           '$20,000', '$10,000', '$10,000'],
    'Automation_Rate': ['70%', '75%', '60%', '65%', '90%', '40%', '70%', '60%'],
    'New_Cost_Per_Item': ['$4.50', '$2', '$0.20', '$1.05', '$0.03', '$120', '$1.50', '$8'],
    'New_Daily_Cost': ['$4,500', '$10,000', '$20,000', '$10,500', '$1,500',
                       '$12,000', '$3,000', '$4,000'],
    'Daily_Savings': ['$10,500', '$30,000', '$30,000', '$19,500', '$13,500',
                      '$8,000', '$7,000', '$6,000'],
    'Annual_Savings': ['$3.8M', '$11M', '$11M', '$7.1M', '$4.9M', '$2.9M', '$2.6M', '$2.2M'],
    'Payback_Period': ['2 months', '1 month', '1 month', '1.5 months', '1 month',
                       '3 months', '2 months', '2.5 months']
}
df_roi = pd.DataFrame(roi_data)
df_roi.to_excel(writer, sheet_name='ROI_Analysis', index=False)

# Sheet 8: Risk Matrix
risk_data = {
    'Risk': [
        'Plugin complexity exceeds 30%',
        'Real-time performance not met',
        'Domain experts unavailable',
        'Cultural rules too complex',
        'Integration failures',
        'Quality degradation',
        'Regulatory compliance issues',
        'Scalability bottlenecks'
    ],
    'Probability': ['Medium', 'Low', 'Medium', 'High', 'Low', 'Low', 'Medium', 'Low'],
    'Impact': ['High', 'High', 'Medium', 'Medium', 'High', 'Critical', 'Critical', 'High'],
    'Mitigation': [
        'Start with simpler domains, allow 60/40 split if needed',
        'Pre-processing, edge computing, performance testing',
        'Build expert network early, document extensively',
        'Start single market, expand incrementally',
        'Extensive testing, gradual rollout',
        'A/B testing, quality metrics monitoring',
        'Legal review, compliance framework',
        'Load testing, horizontal scaling ready'
    ],
    'Owner': ['Tech Lead', 'DevOps', 'Product', 'Product', 'Tech Lead', 
              'Quality', 'Legal', 'DevOps'],
    'Status': ['Monitoring', 'Addressed', 'In Progress', 'Accepted', 'Addressed',
               'Monitoring', 'In Progress', 'Addressed']
}
df_risk = pd.DataFrame(risk_data)
df_risk.to_excel(writer, sheet_name='Risk_Matrix', index=False)

# Save and format
writer.close()

# Now format the Excel file
wb = load_workbook(output_file)

# Define styles
header_fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF")
border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

# Format each sheet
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
    
    # Add borders to all cells with data
    for row in ws.iter_rows(min_row=2):
        for cell in row:
            if cell.value:
                cell.border = border
                cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)

# Add conditional formatting to ROI sheet
roi_sheet = wb['ROI_Analysis']
for row in range(2, roi_sheet.max_row + 1):
    savings_cell = roi_sheet[f'H{row}']
    if savings_cell.value:
        # Color cells based on savings amount
        savings_value = float(savings_cell.value.replace('$', '').replace(',', ''))
        if savings_value >= 20000:
            savings_cell.fill = PatternFill(start_color="C6EFCE", end_color="C6EFCE", fill_type="solid")
        elif savings_value >= 10000:
            savings_cell.fill = PatternFill(start_color="FFEB9C", end_color="FFEB9C", fill_type="solid")

# Save formatted file
wb.save(output_file)

print(f"Created comprehensive Excel file: {output_file}")

# Create a second Excel file specifically for the findings after 14 guidelines
findings_file = '/home/anishehta/agenticquality/quality_analysis_after_14_guidelines.xlsx'
writer2 = pd.ExcelWriter(findings_file, engine='openpyxl')

# Summary of 14 guidelines analysis
summary_data = {
    'Metric': [
        'Total Guidelines Analyzed',
        'Total Quality Agents Identified', 
        'Universal Components Found',
        'Average Automation Potential',
        'Domains Requiring Real-time',
        'Domains Needing Cultural Context',
        'Domains with Expert Escalation',
        'Most Common Validation Type',
        'Least Automatable Domain',
        'Most Automatable Domain'
    ],
    'Value': [
        '14',
        '107',
        '7 (used in 86-100% of guidelines)',
        '65.7%',
        '6/14 (43%)',
        '5/14 (36%)', 
        '12/14 (86%)',
        'Threshold-based (5/14 domains)',
        'Legal (40% automation)',
        'E-commerce (90% automation)'
    ],
    'Key_Insight': [
        'Diverse domains with unique requirements',
        'Average 7-8 agents per domain',
        '70% of code can be shared',
        'Significant efficiency gains possible',
        'Architecture must support <5 sec response',
        'Plugins must support regional rules',
        'Human expertise remains critical',
        'Not one-size-fits-all validation',
        'High liability, complex reasoning required',
        'Rule-based validation works well'
    ]
}
df_summary = pd.DataFrame(summary_data)
df_summary.to_excel(writer2, sheet_name='Analysis_Summary', index=False)

# Pattern evolution from 5 to 10 to 14 guidelines
evolution_data = {
    'Analysis_Stage': ['After 5 Guidelines', 'After 10 Guidelines', 'After 14 Guidelines'],
    'Guidelines_Count': [5, 10, 14],
    'Agents_Count': [34, 71, 107],
    'Universal_Patterns': [3, 5, 7],
    'Key_Discovery': [
        'Multiple validation types exist (Binary, Threshold)',
        'Real-time processing critical for some domains',
        'Cultural context and 70/30 architecture insight'
    ],
    'Architecture_Impact': [
        'Generic framework won\'t work',
        'Need real-time and batch processing',
        'Plugin architecture with 70% shared code'
    ]
}
df_evolution = pd.DataFrame(evolution_data)
df_evolution.to_excel(writer2, sheet_name='Discovery_Evolution', index=False)

writer2.close()

# Format the second file
wb2 = load_workbook(findings_file)
for sheet_name in wb2.sheetnames:
    ws = wb2[sheet_name]
    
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

wb2.save(findings_file)
print(f"Created findings evolution file: {findings_file}")