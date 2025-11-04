import sqlite3
import pandas as pd
import json
from datetime import datetime
from pathlib import Path
import uuid
import openpyxl
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
from openpyxl.utils.dataframe import dataframe_to_rows

class AnalysisStorageSystem:
    def __init__(self, db_path="guideline_analysis.db"):
        self.db_path = db_path
        self.setup_database()
        
    def setup_database(self):
        """Create all necessary tables for systematic storage"""
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # Create all tables
        tables = {
            'guidelines': '''
                CREATE TABLE IF NOT EXISTS guidelines (
                    guideline_id TEXT PRIMARY KEY,
                    guideline_name TEXT NOT NULL,
                    domain TEXT NOT NULL,
                    source_document_path TEXT,
                    document_hash TEXT,
                    analysis_status TEXT CHECK(analysis_status IN ('pending', 'in_progress', 'completed', 'validated')),
                    risk_level TEXT CHECK(risk_level IN ('high', 'medium', 'low')),
                    quality_strategy TEXT CHECK(quality_strategy IN ('binary', 'threshold', 'multi_gate', 'rubric')),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    analyzed_by TEXT,
                    validated_by TEXT,
                    analysis_version TEXT
                )
            ''',
            
            'guideline_requirements': '''
                CREATE TABLE IF NOT EXISTS guideline_requirements (
                    requirement_id TEXT PRIMARY KEY,
                    guideline_id TEXT NOT NULL,
                    requirement_text TEXT NOT NULL,
                    requirement_type TEXT CHECK(requirement_type IN ('quality', 'process', 'compliance', 'technical', 'business')),
                    priority TEXT CHECK(priority IN ('critical', 'high', 'medium', 'low')),
                    source_section TEXT,
                    source_page_number INTEGER,
                    source_quote TEXT,
                    extracted_by TEXT,
                    extraction_confidence REAL,
                    validation_status TEXT CHECK(validation_status IN ('pending', 'validated', 'rejected', 'modified')),
                    validated_by TEXT,
                    validation_notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
                )
            ''',
            
            'agent_specifications': '''
                CREATE TABLE IF NOT EXISTS agent_specifications (
                    agent_spec_id TEXT PRIMARY KEY,
                    guideline_id TEXT NOT NULL,
                    agent_name TEXT NOT NULL,
                    agent_type TEXT CHECK(agent_type IN ('detection', 'extraction', 'scoring', 'validation', 'comparison', 'routing', 'risk_assessment', 'context')),
                    foundation_agent_id TEXT,
                    is_new_agent BOOLEAN DEFAULT FALSE,
                    configuration_needed BOOLEAN DEFAULT FALSE,
                    specialization TEXT,
                    accuracy_requirement REAL,
                    performance_requirement TEXT,
                    input_specification TEXT,
                    output_specification TEXT,
                    derived_from_requirements TEXT,
                    justification TEXT,
                    created_by TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
                )
            ''',
            
            'quality_rubrics': '''
                CREATE TABLE IF NOT EXISTS quality_rubrics (
                    rubric_id TEXT PRIMARY KEY,
                    guideline_id TEXT NOT NULL,
                    dimension_name TEXT NOT NULL,
                    dimension_type TEXT CHECK(dimension_type IN ('completeness', 'accuracy', 'consistency', 'compliance', 'efficiency', 'domain_specific')),
                    foundation_theme_id TEXT,
                    weight_percentage REAL,
                    measurement_method TEXT,
                    success_criteria TEXT,
                    thresholds TEXT, -- JSON
                    examples TEXT,
                    derived_from_requirements TEXT,
                    created_by TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
                )
            ''',
            
            'workflow_specifications': '''
                CREATE TABLE IF NOT EXISTS workflow_specifications (
                    workflow_id TEXT PRIMARY KEY,
                    guideline_id TEXT NOT NULL,
                    step_number INTEGER NOT NULL,
                    step_name TEXT NOT NULL,
                    step_type TEXT CHECK(step_type IN ('ai_processing', 'human_review', 'quality_gate', 'routing', 'escalation')),
                    agents_involved TEXT, -- JSON
                    human_role TEXT,
                    time_allocation_minutes INTEGER,
                    quality_gates TEXT, -- JSON
                    escalation_rules TEXT,
                    sla_requirements TEXT,
                    derived_from_requirements TEXT,
                    created_by TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
                )
            ''',
            
            'foundation_extensions': '''
                CREATE TABLE IF NOT EXISTS foundation_extensions (
                    extension_id TEXT PRIMARY KEY,
                    extension_type TEXT CHECK(extension_type IN ('new_agent', 'new_theme', 'new_pattern', 'agent_config', 'theme_refinement')),
                    source_guideline_id TEXT NOT NULL,
                    extension_specification TEXT,
                    justification TEXT,
                    validation_status TEXT CHECK(validation_status IN ('proposed', 'under_review', 'approved', 'rejected', 'implemented')),
                    proposed_by TEXT,
                    reviewed_by TEXT,
                    approved_by TEXT,
                    implementation_notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (source_guideline_id) REFERENCES guidelines(guideline_id)
                )
            ''',
            
            'analysis_sessions': '''
                CREATE TABLE IF NOT EXISTS analysis_sessions (
                    session_id TEXT PRIMARY KEY,
                    guideline_id TEXT NOT NULL,
                    session_type TEXT CHECK(session_type IN ('initial_analysis', 'validation', 'revision', 'extension')),
                    analyst_name TEXT,
                    session_start TIMESTAMP,
                    session_end TIMESTAMP,
                    tools_used TEXT,
                    decisions_made TEXT,
                    changes_made TEXT,
                    quality_metrics TEXT, -- JSON
                    notes TEXT,
                    FOREIGN KEY (guideline_id) REFERENCES guidelines(guideline_id)
                )
            ''',
            
            'change_log': '''
                CREATE TABLE IF NOT EXISTS change_log (
                    change_id TEXT PRIMARY KEY,
                    table_name TEXT NOT NULL,
                    record_id TEXT NOT NULL,
                    field_name TEXT,
                    old_value TEXT,
                    new_value TEXT,
                    change_reason TEXT,
                    changed_by TEXT,
                    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    session_id TEXT,
                    FOREIGN KEY (session_id) REFERENCES analysis_sessions(session_id)
                )
            '''
        }
        
        # Create all tables
        for table_name, create_sql in tables.items():
            cursor.execute(create_sql)
            print(f"Created table: {table_name}")
        
        conn.commit()
        conn.close()
        print(f"Database setup complete: {self.db_path}")

class GuidelineAnalysisRecorder:
    def __init__(self, storage_system):
        self.storage = storage_system
        self.db_path = storage_system.db_path
        
    def start_analysis_session(self, guideline_name, analyst_name):
        """Start a new analysis session with full tracking"""
        
        session_id = f"SES_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{uuid.uuid4().hex[:8]}"
        guideline_id = f"GL_{datetime.now().strftime('%Y%m%d')}_{guideline_name.replace(' ', '_')[:20]}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        # Insert session record
        cursor.execute('''
            INSERT INTO analysis_sessions 
            (session_id, guideline_id, session_type, analyst_name, session_start, notes)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (session_id, guideline_id, 'initial_analysis', analyst_name, datetime.now(), 'Analysis session started'))
        
        conn.commit()
        conn.close()
        
        return session_id, guideline_id
    
    def record_guideline_metadata(self, session_id, guideline_id, guideline_data):
        """Record guideline metadata with traceability"""
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO guidelines 
            (guideline_id, guideline_name, domain, source_document_path, analysis_status, 
             risk_level, quality_strategy, analyzed_by, analysis_version)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            guideline_id, 
            guideline_data['name'],
            guideline_data['domain'],
            guideline_data.get('source_path', ''),
            'in_progress',
            guideline_data.get('risk_level', 'medium'),
            guideline_data.get('quality_strategy', 'threshold'),
            guideline_data.get('analyzed_by', 'system'),
            'v1.0'
        ))
        
        # Log the change
        self.log_change('guidelines', guideline_id, 'INSERT', 'Initial guideline record', session_id)
        
        conn.commit()
        conn.close()
        
        print(f"Recorded guideline metadata: {guideline_id}")
    
    def record_requirement(self, session_id, guideline_id, requirement_data):
        """Record individual requirement with full traceability"""
        
        requirement_id = f"REQ_{guideline_id}_{requirement_data.get('sequence', '001'):03d}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO guideline_requirements 
            (requirement_id, guideline_id, requirement_text, requirement_type, priority,
             source_section, source_page_number, source_quote, extracted_by, extraction_confidence)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            requirement_id,
            guideline_id,
            requirement_data['text'],
            requirement_data.get('type', 'quality'),
            requirement_data.get('priority', 'medium'),
            requirement_data.get('source_section', ''),
            requirement_data.get('source_page', 0),
            requirement_data.get('source_quote', ''),
            requirement_data.get('extracted_by', 'AI'),
            requirement_data.get('confidence', 0.8)
        ))
        
        # Log the change
        self.log_change('guideline_requirements', requirement_id, 'INSERT', 'Requirement extraction', session_id)
        
        conn.commit()
        conn.close()
        
        return requirement_id
    
    def record_agent_specification(self, session_id, guideline_id, agent_data):
        """Record agent specification with foundation mapping"""
        
        agent_spec_id = f"AGT_{guideline_id}_{agent_data['name'].replace(' ', '_')[:20]}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO agent_specifications 
            (agent_spec_id, guideline_id, agent_name, agent_type, foundation_agent_id,
             is_new_agent, configuration_needed, specialization, accuracy_requirement,
             performance_requirement, derived_from_requirements, justification, created_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            agent_spec_id,
            guideline_id,
            agent_data['name'],
            agent_data['type'],
            agent_data.get('foundation_id', ''),
            agent_data.get('is_new', False),
            agent_data.get('needs_config', True),
            agent_data.get('specialization', ''),
            agent_data.get('accuracy', 0.9),
            agent_data.get('performance', '<5 seconds'),
            ','.join(agent_data.get('requirements', [])),
            agent_data.get('justification', ''),
            agent_data.get('created_by', 'system')
        ))
        
        # Log the change
        self.log_change('agent_specifications', agent_spec_id, 'INSERT', 'Agent specification', session_id)
        
        conn.commit()
        conn.close()
        
        return agent_spec_id
    
    def log_change(self, table_name, record_id, operation, reason, session_id):
        """Log all changes for audit trail"""
        
        change_id = f"CHG_{datetime.now().strftime('%Y%m%d%H%M%S')}_{uuid.uuid4().hex[:8]}"
        
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO change_log 
            (change_id, table_name, record_id, change_reason, changed_by, session_id)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (change_id, table_name, record_id, reason, 'system', session_id))
        
        conn.commit()
        conn.close()

class ExcelOutputGenerator:
    def __init__(self, storage_system):
        self.storage = storage_system
        self.db_path = storage_system.db_path
        
    def generate_complete_analysis_excel(self, guideline_id):
        """Generate comprehensive Excel with all analysis data"""
        
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = f"Guideline_Analysis_{guideline_id}_{timestamp}.xlsx"
        
        # Create workbook
        workbook = openpyxl.Workbook()
        
        # Remove default sheet
        workbook.remove(workbook.active)
        
        # Generate all sheets
        self.create_summary_sheet(workbook, guideline_id)
        self.create_requirements_sheet(workbook, guideline_id)
        self.create_agents_sheet(workbook, guideline_id)
        self.create_quality_rubric_sheet(workbook, guideline_id)
        self.create_workflow_sheet(workbook, guideline_id)
        self.create_traceability_sheet(workbook, guideline_id)
        self.create_implementation_sheet(workbook, guideline_id)
        
        # Save workbook
        workbook.save(filename)
        print(f"Generated comprehensive Excel: {filename}")
        
        return filename
    
    def create_summary_sheet(self, workbook, guideline_id):
        """Create executive summary sheet"""
        
        ws = workbook.create_sheet("1_Executive_Summary")
        
        # Get summary data
        conn = sqlite3.connect(self.db_path)
        
        # Guideline info
        guideline_info = pd.read_sql_query('''
            SELECT * FROM guidelines WHERE guideline_id = ?
        ''', conn, params=[guideline_id])
        
        # Requirements summary
        req_summary = pd.read_sql_query('''
            SELECT 
                requirement_type,
                priority,
                COUNT(*) as count,
                AVG(extraction_confidence) as avg_confidence
            FROM guideline_requirements 
            WHERE guideline_id = ?
            GROUP BY requirement_type, priority
        ''', conn, params=[guideline_id])
        
        # Agents summary
        agent_summary = pd.read_sql_query('''
            SELECT 
                agent_type,
                COUNT(*) as count,
                SUM(CASE WHEN is_new_agent THEN 1 ELSE 0 END) as new_agents,
                AVG(accuracy_requirement) as avg_accuracy
            FROM agent_specifications 
            WHERE guideline_id = ?
            GROUP BY agent_type
        ''', conn, params=[guideline_id])
        
        conn.close()
        
        # Write summary data
        row = 1
        
        # Title
        ws.cell(row=row, column=1, value="Guideline Analysis Summary").font = Font(bold=True, size=16)
        row += 3
        
        # Guideline Overview
        if not guideline_info.empty:
            ws.cell(row=row, column=1, value="Guideline Overview").font = Font(bold=True, size=14)
            row += 1
            
            overview_data = [
                ["Guideline ID", guideline_info.iloc[0]['guideline_id']],
                ["Name", guideline_info.iloc[0]['guideline_name']],
                ["Domain", guideline_info.iloc[0]['domain']],
                ["Risk Level", guideline_info.iloc[0]['risk_level']],
                ["Quality Strategy", guideline_info.iloc[0]['quality_strategy']],
                ["Status", guideline_info.iloc[0]['analysis_status']],
                ["Analyzed By", guideline_info.iloc[0]['analyzed_by']],
                ["Created", guideline_info.iloc[0]['created_at']]
            ]
            
            for item in overview_data:
                ws.cell(row=row, column=1, value=item[0]).font = Font(bold=True)
                ws.cell(row=row, column=2, value=item[1])
                row += 1
        
        row += 2
        
        # Requirements Summary
        ws.cell(row=row, column=1, value="Requirements Summary").font = Font(bold=True, size=14)
        row += 1
        
        if not req_summary.empty:
            # Headers
            headers = ["Type", "Priority", "Count", "Avg Confidence"]
            for col, header in enumerate(headers, 1):
                cell = ws.cell(row=row, column=col, value=header)
                cell.font = Font(bold=True)
                cell.fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
                cell.font = Font(bold=True, color="FFFFFF")
            row += 1
            
            # Data
            for _, req_row in req_summary.iterrows():
                ws.cell(row=row, column=1, value=req_row['requirement_type'])
                ws.cell(row=row, column=2, value=req_row['priority'])
                ws.cell(row=row, column=3, value=req_row['count'])
                ws.cell(row=row, column=4, value=f"{req_row['avg_confidence']:.2f}")
                row += 1
        
        # Format sheet
        self.format_sheet(ws)
    
    def create_requirements_sheet(self, workbook, guideline_id):
        """Create detailed requirements sheet"""
        
        ws = workbook.create_sheet("2_Requirements_Detail")
        
        conn = sqlite3.connect(self.db_path)
        requirements_df = pd.read_sql_query('''
            SELECT 
                requirement_id,
                requirement_text,
                requirement_type,
                priority,
                source_section,
                source_page_number,
                source_quote,
                extracted_by,
                extraction_confidence,
                validation_status,
                validated_by,
                validation_notes,
                created_at
            FROM guideline_requirements 
            WHERE guideline_id = ?
            ORDER BY priority, requirement_id
        ''', conn, params=[guideline_id])
        conn.close()
        
        if not requirements_df.empty:
            # Write headers
            for col, header in enumerate(requirements_df.columns, 1):
                cell = ws.cell(row=1, column=col, value=header.replace('_', ' ').title())
                cell.font = Font(bold=True, color="FFFFFF")
                cell.fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
                cell.alignment = Alignment(horizontal="center", vertical="center")
            
            # Write data
            for row_idx, (_, row) in enumerate(requirements_df.iterrows(), 2):
                for col_idx, value in enumerate(row, 1):
                    ws.cell(row=row_idx, column=col_idx, value=value)
                    
                    # Color code validation status
                    if col_idx == requirements_df.columns.get_loc('validation_status') + 1:
                        if value == 'validated':
                            ws.cell(row=row_idx, column=col_idx).fill = PatternFill(start_color="C6EFCE", end_color="C6EFCE", fill_type="solid")
                        elif value == 'pending':
                            ws.cell(row=row_idx, column=col_idx).fill = PatternFill(start_color="FFEB9C", end_color="FFEB9C", fill_type="solid")
                        elif value == 'rejected':
                            ws.cell(row=row_idx, column=col_idx).fill = PatternFill(start_color="FFC7CE", end_color="FFC7CE", fill_type="solid")
        
        # Format sheet
        self.format_sheet(ws)
        
        # Auto-fit columns
        for column in ws.columns:
            max_length = 0
            column_letter = column[0].column_letter
            for cell in column:
                try:
                    if len(str(cell.value)) > max_length:
                        max_length = len(str(cell.value))
                except:
                    pass
            adjusted_width = min(max_length + 2, 50)
            ws.column_dimensions[column_letter].width = adjusted_width
    
    def create_traceability_sheet(self, workbook, guideline_id):
        """Create requirements traceability matrix"""
        
        ws = workbook.create_sheet("6_Traceability_Matrix")
        
        conn = sqlite3.connect(self.db_path)
        
        traceability_query = '''
        SELECT 
            r.requirement_id,
            r.requirement_text,
            r.requirement_type,
            r.priority,
            GROUP_CONCAT(DISTINCT a.agent_name) as mapped_agents,
            GROUP_CONCAT(DISTINCT q.dimension_name) as quality_dimensions,
            GROUP_CONCAT(DISTINCT w.step_name) as workflow_steps,
            r.validation_status
        FROM guideline_requirements r
        LEFT JOIN agent_specifications a ON r.guideline_id = a.guideline_id 
            AND (',' || a.derived_from_requirements || ',') LIKE ('%,' || r.requirement_id || ',%')
        LEFT JOIN quality_rubrics q ON r.guideline_id = q.guideline_id 
            AND (',' || q.derived_from_requirements || ',') LIKE ('%,' || r.requirement_id || ',%')
        LEFT JOIN workflow_specifications w ON r.guideline_id = w.guideline_id 
            AND (',' || w.derived_from_requirements || ',') LIKE ('%,' || r.requirement_id || ',%')
        WHERE r.guideline_id = ?
        GROUP BY r.requirement_id
        ORDER BY r.priority, r.requirement_id
        '''
        
        traceability_df = pd.read_sql_query(traceability_query, conn, params=[guideline_id])
        conn.close()
        
        if not traceability_df.empty:
            # Write headers
            headers = ["Requirement ID", "Requirement Text", "Type", "Priority", 
                      "Mapped Agents", "Quality Dimensions", "Workflow Steps", "Status"]
            
            for col, header in enumerate(headers, 1):
                cell = ws.cell(row=1, column=col, value=header)
                cell.font = Font(bold=True, color="FFFFFF")
                cell.fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
                cell.alignment = Alignment(horizontal="center", vertical="center")
            
            # Write data
            for row_idx, (_, row) in enumerate(traceability_df.iterrows(), 2):
                for col_idx, value in enumerate(row, 1):
                    cell_value = value if value is not None else ""
                    # Truncate long text for readability
                    if col_idx == 2 and len(str(cell_value)) > 100:  # requirement_text
                        cell_value = str(cell_value)[:100] + "..."
                    
                    cell = ws.cell(row=row_idx, column=col_idx, value=cell_value)
                    cell.alignment = Alignment(wrap_text=True, vertical="top")
        
        # Format sheet
        self.format_sheet(ws)
        
        # Set column widths for readability
        column_widths = [15, 50, 15, 10, 30, 30, 30, 15]
        for i, width in enumerate(column_widths, 1):
            ws.column_dimensions[ws.cell(row=1, column=i).column_letter].width = width
        
        # Freeze panes
        ws.freeze_panes = "C2"
    
    def format_sheet(self, ws):
        """Apply standard formatting to worksheet"""
        
        # Add borders to all cells with data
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
                    if cell.row > 1:  # Not header
                        cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)

# Example usage and testing
def demo_storage_system():
    """Demonstrate the storage system with sample data"""
    
    print("Setting up Analysis Storage System...")
    
    # Initialize storage system
    storage = AnalysisStorageSystem("demo_analysis.db")
    recorder = GuidelineAnalysisRecorder(storage)
    excel_gen = ExcelOutputGenerator(storage)
    
    # Start analysis session
    session_id, guideline_id = recorder.start_analysis_session(
        "Medical X-ray Annotation Guidelines", 
        "Demo Analyst"
    )
    
    print(f"Started session: {session_id}")
    print(f"Guideline ID: {guideline_id}")
    
    # Record guideline metadata
    guideline_data = {
        'name': 'Medical X-ray Annotation Guidelines v2.1',
        'domain': 'Medical',
        'source_path': '/guidelines/medical_xray_v2.1.pdf',
        'risk_level': 'high',
        'quality_strategy': 'binary',
        'analyzed_by': 'Demo Analyst'
    }
    
    recorder.record_guideline_metadata(session_id, guideline_id, guideline_data)
    
    # Record sample requirements
    requirements = [
        {
            'sequence': 1,
            'text': 'All lung regions must be clearly marked and annotated',
            'type': 'quality',
            'priority': 'critical',
            'source_section': 'Section 3.1',
            'source_page': 15,
            'source_quote': 'Annotators must mark all visible lung regions...',
            'extracted_by': 'AI',
            'confidence': 0.95
        },
        {
            'sequence': 2,
            'text': 'Pneumonia indicators must be identified with 95% accuracy',
            'type': 'quality',
            'priority': 'critical',
            'source_section': 'Section 3.2',
            'source_page': 16,
            'source_quote': 'Pneumonia detection accuracy must exceed 95%...',
            'extracted_by': 'AI',
            'confidence': 0.92
        },
        {
            'sequence': 3,
            'text': 'All annotations must be reviewed by certified radiologist',
            'type': 'process',
            'priority': 'high',
            'source_section': 'Section 4.1',
            'source_page': 20,
            'source_quote': 'Final validation requires radiologist review...',
            'extracted_by': 'AI',
            'confidence': 0.98
        }
    ]
    
    requirement_ids = []
    for req in requirements:
        req_id = recorder.record_requirement(session_id, guideline_id, req)
        requirement_ids.append(req_id)
        print(f"Recorded requirement: {req_id}")
    
    # Record sample agent specifications
    agents = [
        {
            'name': 'Lung Region Detector',
            'type': 'detection',
            'foundation_id': 'FA_DETECTOR_001',
            'is_new': False,
            'needs_config': True,
            'specialization': 'Medical lung region detection in chest X-rays',
            'accuracy': 0.95,
            'performance': '<2 seconds',
            'requirements': [requirement_ids[0]],
            'justification': 'Required for lung region marking requirement',
            'created_by': 'Demo Analyst'
        },
        {
            'name': 'Pneumonia Classification Agent',
            'type': 'scoring',
            'foundation_id': 'FA_SCORER_002',
            'is_new': False,
            'needs_config': True,
            'specialization': 'Pneumonia detection and confidence scoring',
            'accuracy': 0.95,
            'performance': '<3 seconds',
            'requirements': [requirement_ids[1]],
            'justification': 'Required for pneumonia detection requirement',
            'created_by': 'Demo Analyst'
        }
    ]
    
    for agent in agents:
        agent_id = recorder.record_agent_specification(session_id, guideline_id, agent)
        print(f"Recorded agent: {agent_id}")
    
    # Generate Excel output
    excel_file = excel_gen.generate_complete_analysis_excel(guideline_id)
    print(f"Generated Excel output: {excel_file}")
    
    print("Demo completed successfully!")
    
    return guideline_id, session_id

if __name__ == "__main__":
    demo_storage_system()