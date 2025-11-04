import sqlite3
import pandas as pd
import json
from datetime import datetime
from pathlib import Path
import uuid
import openpyxl
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side

class SystematicAnalysisDemo:
    def __init__(self):
        self.db_path = "guideline_analysis_system.db"
        self.setup_database()
        
    def setup_database(self):
        """Create comprehensive database for systematic guideline analysis"""
        
        # Remove existing database if it exists
        if Path(self.db_path).exists():
            Path(self.db_path).unlink()
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # Guidelines master table
        cursor.execute('''
            CREATE TABLE guidelines (
                guideline_id TEXT PRIMARY KEY,
                guideline_name TEXT NOT NULL,
                domain TEXT NOT NULL,
                source_document_path TEXT,
                analysis_status TEXT,
                risk_level TEXT,
                quality_strategy TEXT,
                created_at TEXT,
                analyzed_by TEXT,
                foundation_coverage_percent REAL
            )
        ''')
        
        # Requirements with full traceability
        cursor.execute('''
            CREATE TABLE requirements (
                requirement_id TEXT PRIMARY KEY,
                guideline_id TEXT,
                requirement_text TEXT,
                requirement_type TEXT,
                priority TEXT,
                source_section TEXT,
                source_page INTEGER,
                source_quote TEXT,
                extracted_by TEXT,
                extraction_confidence REAL,
                validation_status TEXT,
                created_at TEXT,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Agent specifications
        cursor.execute('''
            CREATE TABLE agent_specifications (
                agent_id TEXT PRIMARY KEY,
                guideline_id TEXT,
                agent_name TEXT,
                agent_type TEXT,
                foundation_agent_id TEXT,
                is_new_agent INTEGER,
                specialization TEXT,
                accuracy_requirement REAL,
                performance_requirement TEXT,
                derived_from_requirements TEXT,
                created_at TEXT,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Quality rubrics
        cursor.execute('''
            CREATE TABLE quality_rubrics (
                rubric_id TEXT PRIMARY KEY,
                guideline_id TEXT,
                dimension_name TEXT,
                dimension_type TEXT,
                weight_percentage REAL,
                measurement_method TEXT,
                success_criteria TEXT,
                derived_from_requirements TEXT,
                created_at TEXT,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Workflow specifications
        cursor.execute('''
            CREATE TABLE workflow_steps (
                step_id TEXT PRIMARY KEY,
                guideline_id TEXT,
                step_number INTEGER,
                step_name TEXT,
                step_type TEXT,
                agents_involved TEXT,
                human_role TEXT,
                time_allocation_minutes INTEGER,
                quality_gates TEXT,
                created_at TEXT,
                FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        # Foundation extensions tracking
        cursor.execute('''
            CREATE TABLE foundation_extensions (
                extension_id TEXT PRIMARY KEY,
                extension_type TEXT,
                source_guideline_id TEXT,
                extension_name TEXT,
                justification TEXT,
                validation_status TEXT,
                created_at TEXT,
                FOREIGN KEY (source_guideline_id) REFERENCES guidelines(guideline_id)
            )
        ''')
        
        conn.commit()
        conn.close()
        print(f"Database created: {self.db_path}")
    
    def create_demo_data(self):
        """Create comprehensive demo data showing the systematic approach"""
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # Demo guidelines covering different domains and strategies
        demo_guidelines = [
            {
                'id': 'GL_MED_001',
                'name': 'Medical X-ray Pneumonia Detection Guidelines v2.1',
                'domain': 'Medical',
                'path': '/guidelines/medical/xray_pneumonia_v2.1.pdf',
                'status': 'completed',
                'risk': 'high',
                'strategy': 'binary',
                'analyst': 'Dr. Sarah Chen',
                'coverage': 85.5
            },
            {
                'id': 'GL_FIN_001', 
                'name': 'Invoice Processing Quality Standards',
                'domain': 'Financial',
                'path': '/guidelines/financial/invoice_processing_v1.3.pdf',
                'status': 'completed',
                'risk': 'medium',
                'strategy': 'threshold',
                'analyst': 'Mike Rodriguez',
                'coverage': 92.3
            },
            {
                'id': 'GL_SOC_001',
                'name': 'Social Media Content Moderation Guidelines',
                'domain': 'Social Media',
                'path': '/guidelines/social/content_moderation_v3.0.pdf',
                'status': 'in_progress',
                'risk': 'medium',
                'strategy': 'multi_gate',
                'analyst': 'Emma Thompson',
                'coverage': 78.1
            }
        ]
        
        # Insert guidelines
        for guideline in demo_guidelines:
            cursor.execute('''
                INSERT INTO guidelines VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                guideline['id'], guideline['name'], guideline['domain'],
                guideline['path'], guideline['status'], guideline['risk'],
                guideline['strategy'], datetime.now().isoformat(),
                guideline['analyst'], guideline['coverage']
            ))
        
        # Demo requirements for Medical guideline
        medical_requirements = [
            {
                'id': 'REQ_MED_001_001',
                'guideline_id': 'GL_MED_001',
                'text': 'All lung regions must be clearly identified and annotated in chest X-rays',
                'type': 'quality',
                'priority': 'critical',
                'section': 'Section 3.1 - Lung Region Detection',
                'page': 15,
                'quote': 'Annotators must identify and mark all visible lung regions including upper, middle, and lower zones bilaterally',
                'extracted_by': 'AI_Extractor_v2.1',
                'confidence': 0.95,
                'status': 'validated'
            },
            {
                'id': 'REQ_MED_001_002',
                'guideline_id': 'GL_MED_001',
                'text': 'Pneumonia indicators must be detected with minimum 95% accuracy',
                'type': 'quality',
                'priority': 'critical',
                'section': 'Section 3.2 - Disease Detection',
                'page': 16,
                'quote': 'Pneumonia detection accuracy must meet or exceed 95% against radiologist ground truth',
                'extracted_by': 'AI_Extractor_v2.1', 
                'confidence': 0.92,
                'status': 'validated'
            },
            {
                'id': 'REQ_MED_001_003',
                'guideline_id': 'GL_MED_001',
                'text': 'All annotations require validation by board-certified radiologist',
                'type': 'process',
                'priority': 'critical',
                'section': 'Section 4.1 - Validation Process',
                'page': 20,
                'quote': 'Final validation of all annotations must be performed by board-certified radiologist',
                'extracted_by': 'Human_Analyst',
                'confidence': 1.0,
                'status': 'validated'
            },
            {
                'id': 'REQ_MED_001_004',
                'guideline_id': 'GL_MED_001',
                'text': 'Processing time per X-ray must not exceed 5 minutes total',
                'type': 'performance',
                'priority': 'high',
                'section': 'Section 5.1 - Performance Requirements',
                'page': 25,
                'quote': 'Total annotation time including AI processing and human validation shall not exceed 5 minutes per image',
                'extracted_by': 'AI_Extractor_v2.1',
                'confidence': 0.88,
                'status': 'pending'
            }
        ]
        
        # Insert requirements
        for req in medical_requirements:
            cursor.execute('''
                INSERT INTO requirements VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                req['id'], req['guideline_id'], req['text'], req['type'],
                req['priority'], req['section'], req['page'], req['quote'],
                req['extracted_by'], req['confidence'], req['status'],
                datetime.now().isoformat()
            ))
        
        # Agent specifications for Medical guideline
        medical_agents = [
            {
                'id': 'AGT_MED_001_001',
                'guideline_id': 'GL_MED_001',
                'name': 'Chest X-ray Lung Region Detector',
                'type': 'detection',
                'foundation_id': 'FA_DETECTOR_001', # Maps to foundation
                'is_new': 0,
                'specialization': 'Detects and segments lung regions in chest X-ray images using deep learning',
                'accuracy': 0.96,
                'performance': '<2 seconds per image',
                'requirements': 'REQ_MED_001_001'
            },
            {
                'id': 'AGT_MED_001_002',
                'guideline_id': 'GL_MED_001',
                'name': 'Pneumonia Classification Agent',
                'type': 'scoring',
                'foundation_id': 'FA_SCORER_002',
                'is_new': 0,
                'specialization': 'Classifies pneumonia presence and calculates confidence scores',
                'accuracy': 0.95,
                'performance': '<3 seconds per image',
                'requirements': 'REQ_MED_001_002'
            },
            {
                'id': 'AGT_MED_001_003',
                'guideline_id': 'GL_MED_001',
                'name': 'Radiologist Review Router',
                'type': 'routing',
                'foundation_id': 'FA_ROUTER_001',
                'is_new': 0,
                'specialization': 'Routes cases to appropriate radiologist based on complexity and availability',
                'accuracy': 0.98,
                'performance': '<1 second per routing decision',
                'requirements': 'REQ_MED_001_003'
            },
            {
                'id': 'AGT_MED_001_004',
                'guideline_id': 'GL_MED_001',
                'name': 'Performance Monitor Agent',
                'type': 'validation',
                'foundation_id': '', # New agent needed
                'is_new': 1,
                'specialization': 'Monitors processing times and ensures performance requirements are met',
                'accuracy': 0.99,
                'performance': 'Real-time monitoring',
                'requirements': 'REQ_MED_001_004'
            }
        ]
        
        # Insert agents
        for agent in medical_agents:
            cursor.execute('''
                INSERT INTO agent_specifications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                agent['id'], agent['guideline_id'], agent['name'], agent['type'],
                agent['foundation_id'], agent['is_new'], agent['specialization'],
                agent['accuracy'], agent['performance'], agent['requirements'],
                datetime.now().isoformat()
            ))
        
        # Quality rubric for Medical guideline
        medical_rubric = [
            {
                'id': 'RUB_MED_001_001',
                'guideline_id': 'GL_MED_001',
                'dimension': 'Accuracy',
                'type': 'accuracy',
                'weight': 40.0,
                'method': 'Comparison against radiologist ground truth',
                'criteria': 'Must achieve 95% accuracy on pneumonia detection',
                'requirements': 'REQ_MED_001_002'
            },
            {
                'id': 'RUB_MED_001_002',
                'guideline_id': 'GL_MED_001',
                'dimension': 'Completeness',
                'type': 'completeness',
                'weight': 30.0,
                'method': 'Verification all lung regions are annotated',
                'criteria': 'All visible lung regions must be marked',
                'requirements': 'REQ_MED_001_001'
            },
            {
                'id': 'RUB_MED_001_003',
                'guideline_id': 'GL_MED_001',
                'dimension': 'Compliance',
                'type': 'compliance',
                'weight': 20.0,
                'method': 'Verification of radiologist validation',
                'criteria': 'All annotations validated by certified radiologist',
                'requirements': 'REQ_MED_001_003'
            },
            {
                'id': 'RUB_MED_001_004',
                'guideline_id': 'GL_MED_001',
                'dimension': 'Efficiency',
                'type': 'efficiency',
                'weight': 10.0,
                'method': 'Processing time measurement',
                'criteria': 'Total time per X-ray under 5 minutes',
                'requirements': 'REQ_MED_001_004'
            }
        ]
        
        # Insert quality rubric
        for rubric in medical_rubric:
            cursor.execute('''
                INSERT INTO quality_rubrics VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                rubric['id'], rubric['guideline_id'], rubric['dimension'],
                rubric['type'], rubric['weight'], rubric['method'],
                rubric['criteria'], rubric['requirements'], datetime.now().isoformat()
            ))
        
        # Workflow steps for Medical guideline
        medical_workflow = [
            {
                'id': 'WF_MED_001_001',
                'guideline_id': 'GL_MED_001',
                'step_number': 1,
                'name': 'X-ray Image Ingestion',
                'type': 'ai_processing',
                'agents': 'Data Ingestion Agent',
                'human_role': 'None',
                'time_minutes': 1,
                'quality_gates': 'Image quality validation, DICOM format check'
            },
            {
                'id': 'WF_MED_001_002',
                'guideline_id': 'GL_MED_001',
                'step_number': 2,
                'name': 'Lung Region Detection',
                'type': 'ai_processing',
                'agents': 'Chest X-ray Lung Region Detector',
                'human_role': 'None',
                'time_minutes': 2,
                'quality_gates': 'Region detection confidence > 90%'
            },
            {
                'id': 'WF_MED_001_003',
                'guideline_id': 'GL_MED_001',
                'step_number': 3,
                'name': 'Pneumonia Classification',
                'type': 'ai_processing',
                'agents': 'Pneumonia Classification Agent',
                'human_role': 'None',
                'time_minutes': 3,
                'quality_gates': 'Classification confidence recorded'
            },
            {
                'id': 'WF_MED_001_004',
                'guideline_id': 'GL_MED_001',
                'step_number': 4,
                'name': 'Radiologist Validation',
                'type': 'human_review',
                'agents': 'Radiologist Review Router',
                'human_role': 'Board-certified Radiologist',
                'time_minutes': 5,
                'quality_gates': 'Expert validation completed, accuracy confirmed'
            }
        ]
        
        # Insert workflow steps
        for step in medical_workflow:
            cursor.execute('''
                INSERT INTO workflow_steps VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                step['id'], step['guideline_id'], step['step_number'],
                step['name'], step['type'], step['agents'], step['human_role'],
                step['time_minutes'], step['quality_gates'], datetime.now().isoformat()
            ))
        
        # Foundation extensions identified
        medical_extensions = [
            {
                'id': 'EXT_MED_001_001',
                'type': 'new_agent',
                'source_guideline': 'GL_MED_001',
                'name': 'Performance Monitor Agent',
                'justification': 'No existing agent for real-time performance monitoring of medical workflows',
                'status': 'approved'
            }
        ]
        
        # Insert extensions
        for ext in medical_extensions:
            cursor.execute('''
                INSERT INTO foundation_extensions VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                ext['id'], ext['type'], ext['source_guideline'], ext['name'],
                ext['justification'], ext['status'], datetime.now().isoformat()
            ))
        
        conn.commit()
        conn.close()
        print("Demo data created successfully")
    
    def generate_comprehensive_excel(self, guideline_id):
        """Generate comprehensive Excel with all analysis data and traceability"""
        
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = f"Systematic_Analysis_{guideline_id}_{timestamp}.xlsx"
        
        workbook = openpyxl.Workbook()
        workbook.remove(workbook.active)  # Remove default sheet
        
        conn = sqlite3.connect(self.db_path)
        
        # Sheet 1: Executive Summary
        self.create_summary_sheet(workbook, conn, guideline_id)
        
        # Sheet 2: Requirements with Traceability
        self.create_requirements_sheet(workbook, conn, guideline_id)
        
        # Sheet 3: Agent Specifications
        self.create_agents_sheet(workbook, conn, guideline_id)
        
        # Sheet 4: Quality Rubric
        self.create_rubric_sheet(workbook, conn, guideline_id)
        
        # Sheet 5: Workflow Specification
        self.create_workflow_sheet(workbook, conn, guideline_id)
        
        # Sheet 6: Foundation Mapping
        self.create_foundation_mapping_sheet(workbook, conn, guideline_id)
        
        # Sheet 7: Traceability Matrix
        self.create_traceability_matrix_sheet(workbook, conn, guideline_id)
        
        conn.close()
        
        workbook.save(filename)
        print(f"Generated comprehensive Excel: {filename}")
        return filename
    
    def create_summary_sheet(self, workbook, conn, guideline_id):
        """Create executive summary with key metrics"""
        
        ws = workbook.create_sheet("1_Executive_Summary")
        
        # Get guideline info
        guideline_info = pd.read_sql_query('''
            SELECT * FROM guidelines WHERE guideline_id = ?
        ''', conn, params=[guideline_id])
        
        # Get summary metrics
        metrics = pd.read_sql_query('''
            SELECT 
                COUNT(DISTINCT r.requirement_id) as total_requirements,
                COUNT(DISTINCT a.agent_id) as total_agents,
                SUM(CASE WHEN a.is_new_agent = 1 THEN 1 ELSE 0 END) as new_agents_needed,
                COUNT(DISTINCT q.rubric_id) as quality_dimensions,
                COUNT(DISTINCT w.step_id) as workflow_steps,
                AVG(r.extraction_confidence) as avg_confidence
            FROM requirements r
            LEFT JOIN agent_specifications a ON r.guideline_id = a.guideline_id
            LEFT JOIN quality_rubrics q ON r.guideline_id = q.guideline_id  
            LEFT JOIN workflow_steps w ON r.guideline_id = w.guideline_id
            WHERE r.guideline_id = ?
        ''', conn, params=[guideline_id])
        
        row = 1
        
        # Title
        ws.cell(row=row, column=1, value="Systematic Guideline Analysis Summary").font = Font(bold=True, size=16)
        row += 3
        
        # Guideline Overview
        if not guideline_info.empty:
            info = guideline_info.iloc[0]
            ws.cell(row=row, column=1, value="Guideline Overview").font = Font(bold=True, size=14)
            row += 1
            
            overview_data = [
                ["Guideline ID", info['guideline_id']],
                ["Name", info['guideline_name']],
                ["Domain", info['domain']],
                ["Risk Level", info['risk_level']],
                ["Quality Strategy", info['quality_strategy']],
                ["Analysis Status", info['analysis_status']],
                ["Analyzed By", info['analyzed_by']],
                ["Foundation Coverage", f"{info['foundation_coverage_percent']:.1f}%"]
            ]
            
            for item in overview_data:
                ws.cell(row=row, column=1, value=item[0]).font = Font(bold=True)
                ws.cell(row=row, column=2, value=item[1])
                row += 1
        
        row += 2
        
        # Analysis Metrics
        if not metrics.empty:
            met = metrics.iloc[0]
            ws.cell(row=row, column=1, value="Analysis Metrics").font = Font(bold=True, size=14)
            row += 1
            
            metrics_data = [
                ["Total Requirements Extracted", met['total_requirements']],
                ["Total Agents Specified", met['total_agents']],
                ["New Agents Needed", met['new_agents_needed']],
                ["Quality Dimensions", met['quality_dimensions']],
                ["Workflow Steps", met['workflow_steps']],
                ["Average Extraction Confidence", f"{met['avg_confidence']:.2f}"]
            ]
            
            for item in metrics_data:
                ws.cell(row=row, column=1, value=item[0]).font = Font(bold=True)
                ws.cell(row=row, column=2, value=item[1])
                row += 1
        
        # Format the sheet
        self.apply_standard_formatting(ws)
    
    def create_traceability_matrix_sheet(self, workbook, conn, guideline_id):
        """Create complete traceability matrix"""
        
        ws = workbook.create_sheet("7_Traceability_Matrix")
        
        # Complex query to get full traceability
        traceability_query = '''
        SELECT 
            r.requirement_id,
            r.requirement_text,
            r.requirement_type,
            r.priority,
            r.validation_status,
            GROUP_CONCAT(DISTINCT a.agent_name) as mapped_agents,
            GROUP_CONCAT(DISTINCT q.dimension_name) as quality_dimensions,
            GROUP_CONCAT(DISTINCT w.step_name) as workflow_steps,
            CASE 
                WHEN a.foundation_agent_id != '' THEN 'Foundation Agent'
                WHEN a.is_new_agent = 1 THEN 'New Agent Required'
                ELSE 'Configuration Needed'
            END as implementation_status
        FROM requirements r
        LEFT JOIN agent_specifications a ON r.guideline_id = a.guideline_id 
            AND (a.derived_from_requirements LIKE '%' || r.requirement_id || '%')
        LEFT JOIN quality_rubrics q ON r.guideline_id = q.guideline_id 
            AND (q.derived_from_requirements LIKE '%' || r.requirement_id || '%')
        LEFT JOIN workflow_steps w ON r.guideline_id = w.guideline_id
        WHERE r.guideline_id = ?
        GROUP BY r.requirement_id
        ORDER BY r.priority DESC, r.requirement_id
        '''
        
        traceability_df = pd.read_sql_query(traceability_query, conn, params=[guideline_id])
        
        if not traceability_df.empty:
            # Headers
            headers = ["Requirement ID", "Requirement Text", "Type", "Priority", "Status",
                      "Mapped Agents", "Quality Dimensions", "Workflow Steps", "Implementation"]
            
            for col, header in enumerate(headers, 1):
                cell = ws.cell(row=1, column=col, value=header)
                cell.font = Font(bold=True, color="FFFFFF")
                cell.fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
                cell.alignment = Alignment(horizontal="center", vertical="center")
            
            # Data rows
            for row_idx, (_, row) in enumerate(traceability_df.iterrows(), 2):
                for col_idx, value in enumerate(row, 1):
                    cell_value = str(value) if value is not None else ""
                    
                    # Truncate long requirement text
                    if col_idx == 2 and len(cell_value) > 80:
                        cell_value = cell_value[:80] + "..."
                    
                    cell = ws.cell(row=row_idx, column=col_idx, value=cell_value)
                    cell.alignment = Alignment(wrap_text=True, vertical="top")
                    
                    # Color code by priority
                    if col_idx == 4:  # Priority column
                        if value == 'critical':
                            cell.fill = PatternFill(start_color="FFC7CE", end_color="FFC7CE", fill_type="solid")
                        elif value == 'high':
                            cell.fill = PatternFill(start_color="FFEB9C", end_color="FFEB9C", fill_type="solid")
                    
                    # Color code validation status
                    if col_idx == 5:  # Status column
                        if value == 'validated':
                            cell.fill = PatternFill(start_color="C6EFCE", end_color="C6EFCE", fill_type="solid")
                        elif value == 'pending':
                            cell.fill = PatternFill(start_color="FFEB9C", end_color="FFEB9C", fill_type="solid")
        
        # Set column widths
        column_widths = [15, 60, 12, 10, 12, 30, 25, 25, 15]
        for i, width in enumerate(column_widths, 1):
            ws.column_dimensions[ws.cell(row=1, column=i).column_letter].width = width
        
        # Freeze panes
        ws.freeze_panes = "C2"
        
        self.apply_standard_formatting(ws)
    
    def apply_standard_formatting(self, ws):
        """Apply consistent formatting across all sheets"""
        
        border = Border(
            left=Side(style='thin'),
            right=Side(style='thin'), 
            top=Side(style='thin'),
            bottom=Side(style='thin')
        )
        
        for row in ws.iter_rows():
            for cell in row:
                if cell.value:
                    cell.border = border
                    if cell.row > 1:
                        cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)

def main():
    """Demonstrate the systematic analysis storage system"""
    
    print("=== Systematic Guideline Analysis Storage Demo ===")
    
    # Create the system
    demo = SystematicAnalysisDemo()
    
    # Create comprehensive demo data
    demo.create_demo_data()
    
    # Generate Excel for Medical guideline
    excel_file = demo.generate_comprehensive_excel('GL_MED_001')
    
    print(f"\n=== Demo Complete ===")
    print(f"Database: {demo.db_path}")
    print(f"Excel Output: {excel_file}")
    print("\nThe system demonstrates:")
    print("✓ Complete traceability from requirements to implementation")
    print("✓ Foundation mapping and gap identification")
    print("✓ Multi-format output (DB + Excel)")
    print("✓ Systematic storage with full audit trail")
    print("✓ Ready-to-use specifications for implementation")

if __name__ == "__main__":
    main()