import pandas as pd
import os
from pathlib import Path

def analyze_excel_file(file_path, file_name):
    """Analyze an Excel file and extract key information"""
    try:
        # Read all sheets
        excel_file = pd.ExcelFile(file_path)
        sheet_names = excel_file.sheet_names
        
        analysis = {
            "file_name": file_name,
            "file_path": file_path,
            "sheet_count": len(sheet_names),
            "sheet_names": sheet_names,
            "sheets_analysis": {}
        }
        
        # Analyze each sheet
        for sheet in sheet_names:
            try:
                df = pd.read_excel(file_path, sheet_name=sheet)
                sheet_analysis = {
                    "rows": len(df),
                    "columns": len(df.columns),
                    "column_names": list(df.columns),
                    "data_types": df.dtypes.to_dict(),
                    "sample_data": df.head(3).to_dict() if len(df) > 0 else {}
                }
                analysis["sheets_analysis"][sheet] = sheet_analysis
                
            except Exception as e:
                analysis["sheets_analysis"][sheet] = {"error": str(e)}
        
        return analysis
        
    except Exception as e:
        return {"file_name": file_name, "error": str(e)}

# Analyze the three key files
key_files = [
    ("./backend-app-clean/QualityAnalysis.xlsx", "QualityAnalysis"),
    ("./backend-app-clean/RouterandQualityMoEAnalysisII.xlsx", "RouterandQualityMoEAnalysisII"),
    ("./backend-app-clean/KnowledgeGraph.xlsx", "KnowledgeGraph")
]

analyses = []

for file_path, file_name in key_files:
    if os.path.exists(file_path):
        print(f"\n{'='*50}")
        print(f"ANALYZING: {file_name}")
        print(f"{'='*50}")
        
        analysis = analyze_excel_file(file_path, file_name)
        analyses.append(analysis)
        
        # Print summary
        if "error" not in analysis:
            print(f"File: {file_name}")
            print(f"Sheets: {analysis['sheet_count']}")
            print(f"Sheet Names: {', '.join(analysis['sheet_names'])}")
            
            for sheet_name, sheet_data in analysis["sheets_analysis"].items():
                if "error" not in sheet_data:
                    print(f"\n  Sheet: {sheet_name}")
                    print(f"    Rows: {sheet_data['rows']}")
                    print(f"    Columns: {sheet_data['columns']}")
                    print(f"    Column Names: {', '.join(sheet_data['column_names'][:5])}{'...' if len(sheet_data['column_names']) > 5 else ''}")
                    
                    # Show sample data for key columns
                    if sheet_data['sample_data']:
                        print("    Sample Data:")
                        for col in list(sheet_data['column_names'][:3]):  # First 3 columns
                            if col in sheet_data['sample_data']:
                                values = sheet_data['sample_data'][col]
                                sample_values = [str(v)[:30] for v in values.values() if pd.notna(v)]
                                if sample_values:
                                    print(f"      {col}: {sample_values[0]}...")
                else:
                    print(f"  Sheet: {sheet_name} - ERROR: {sheet_data['error']}")
        else:
            print(f"ERROR analyzing {file_name}: {analysis['error']}")
    else:
        print(f"File not found: {file_path}")

# Create summary report
print(f"\n{'='*60}")
print("COMPREHENSIVE ANALYSIS SUMMARY")
print(f"{'='*60}")

total_sheets = sum(a.get('sheet_count', 0) for a in analyses if 'error' not in a)
print(f"Total files analyzed: {len([a for a in analyses if 'error' not in a])}")
print(f"Total sheets across all files: {total_sheets}")

# Save detailed analysis to JSON for further processing
import json
with open('excel_files_analysis.json', 'w') as f:
    json.dump(analyses, f, indent=2, default=str)

print(f"\nDetailed analysis saved to: excel_files_analysis.json")

# Extract key insights
print(f"\n{'='*60}")
print("KEY INSIGHTS FROM EXISTING DATA")
print(f"{'='*60}")

for analysis in analyses:
    if "error" not in analysis:
        file_name = analysis["file_name"]
        print(f"\n{file_name}:")
        
        for sheet_name, sheet_data in analysis["sheets_analysis"].items():
            if "error" not in sheet_data and sheet_data['rows'] > 0:
                # Look for columns that suggest specific data types
                columns = sheet_data['column_names']
                
                if any('guideline' in col.lower() for col in columns):
                    print(f"  ✓ Contains guideline data ({sheet_name})")
                if any('agent' in col.lower() for col in columns):
                    print(f"  ✓ Contains agent data ({sheet_name})")
                if any('quality' in col.lower() for col in columns):
                    print(f"  ✓ Contains quality metrics ({sheet_name})")
                if any('requirement' in col.lower() for col in columns):
                    print(f"  ✓ Contains requirements ({sheet_name})")
                if any('domain' in col.lower() for col in columns):
                    print(f"  ✓ Contains domain classification ({sheet_name})")
                if any('confidence' in col.lower() for col in columns):
                    print(f"  ✓ Contains confidence scores ({sheet_name})")
                if any('threshold' in col.lower() for col in columns):
                    print(f"  ✓ Contains threshold data ({sheet_name})")

print(f"\n{'='*60}")
print("NEXT STEPS ANALYSIS")
print(f"{'='*60}")
print("Based on this data, our pipeline should:")
print("1. Extract existing guideline-to-agent mappings")
print("2. Leverage existing quality metrics definitions")
print("3. Build on existing domain classifications")
print("4. Reuse threshold and confidence data")
print("5. Incorporate existing requirement structures")