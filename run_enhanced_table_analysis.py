#!/usr/bin/env python3
"""
Run Enhanced Table Analysis on Amazon PII Launch Kit
===================================================
Tests the new table parsing capabilities and shows detailed results
"""

import asyncio
import json
import sys
from pathlib import Path

# Add the backend-moe directory to path
sys.path.insert(0, str(Path(__file__).parent / "backend-moe"))

# Add the virtual environment to the path
venv_path = Path(__file__).parent / "backend-moe" / "table_parsing_env"
if venv_path.exists():
    sys.path.insert(0, str(venv_path / "lib" / "python3.12" / "site-packages"))

sys.path.insert(0, str(Path(__file__).parent / "backend-moe" / "src" / "data" / "pipeline"))
from enhanced_table_processor import EnhancedTableExtractor

async def run_detailed_analysis():
    """Run detailed table analysis with results display"""

    print("🚀 ENHANCED TABLE PARSING ANALYSIS")
    print("="*80)

    extractor = EnhancedTableExtractor()

    # Amazon PII Launch Kit path
    pdf_path = Path("/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/[Guardrails] PII Launch Kit (Vendor-Facing) v1.1 3 1.pdf")

    if not pdf_path.exists():
        print(f"❌ PDF not found: {pdf_path}")
        return

    try:
        print(f"📋 Analyzing: {pdf_path.name}")

        # Extract tables with all methods
        results = await extractor.extract_tables_from_pdf(pdf_path, use_all_methods=True)

        print(f"\n📊 EXTRACTION RESULTS:")
        print(f"✅ Total tables found: {results['extraction_metadata']['total_tables_found']}")
        print(f"⚡ Processing time: {results['extraction_metadata']['processing_time']:.2f}s")
        print(f"🔧 Methods used: {', '.join(results['extraction_metadata']['methods_used'])}")

        # Show classified tables in detail
        print(f"\n🔍 CLASSIFIED TABLES:")
        for table_type, tables in results["classified_tables"].items():
            if tables:
                print(f"\n📋 {table_type.upper()} ({len(tables)} tables):")
                for i, table in enumerate(tables, 1):
                    print(f"  {i}. {table['table_id']} (Page {table['page']}, {table['method']})")
                    print(f"     📏 {table['row_count']} rows x {table['column_count']} columns")
                    print(f"     🎯 Confidence: {table.get('classification_confidence', 0):.2f}")

                    # Show headers if available
                    if table.get('headers'):
                        headers = [str(h)[:20] + "..." if len(str(h)) > 20 else str(h) for h in table['headers']]
                        print(f"     📝 Headers: {', '.join(headers)}")

                    # Show first few rows of content
                    if table.get('rows') and len(table['rows']) > 0:
                        print(f"     💾 Sample data:")
                        for j, row in enumerate(table['rows'][:2]):  # Show first 2 rows
                            row_display = [str(cell)[:15] + "..." if len(str(cell)) > 15 else str(cell) for cell in row[:4]]
                            print(f"        Row {j+1}: {' | '.join(row_display)}")
                    print()

        # Extract specific details from classified tables
        if results["classified_tables"]["batch_specifications"]:
            print(f"\n📋 BATCH SPECIFICATIONS DETAILS:")
            batch_details = await extractor.extract_batch_specifications_details(
                results["classified_tables"]["batch_specifications"]
            )
            for batch in batch_details:
                print(f"  • {batch['batch_name']}: {batch['prompts']} prompts, {batch['completions']} completions, QA: {batch['qa_sample_size']}")

        # Look for acceptance criteria in unclassified tables
        print(f"\n🔍 SEARCHING FOR ACCEPTANCE CRITERIA IN UNCLASSIFIED TABLES:")
        unclassified = results["classified_tables"]["unclassified"]

        acceptance_candidates = []
        for table in unclassified:
            # Look for tables with acceptance criteria patterns
            headers_text = " ".join(str(h).lower() for h in table.get("headers", []))
            content_text = " ".join(
                " ".join(str(cell).lower() for cell in row)
                for row in table.get("rows", [])[:3]
            )

            # Check for acceptance criteria indicators
            if any(indicator in headers_text + " " + content_text for indicator in [
                "category", "issue", "description", "acceptance", "range", "70%", "95%", "99%", "pass", "fail"
            ]):
                acceptance_candidates.append(table)

        if acceptance_candidates:
            print(f"  Found {len(acceptance_candidates)} potential acceptance criteria tables:")
            for i, table in enumerate(acceptance_candidates, 1):
                print(f"    {i}. {table['table_id']} (Page {table['page']})")
                if table.get('headers'):
                    print(f"       Headers: {', '.join(str(h) for h in table['headers'])}")
                if table.get('rows') and len(table['rows']) > 0:
                    print(f"       Sample row: {', '.join(str(cell)[:20] for cell in table['rows'][0][:4])}")
                print()

        # Save detailed results
        output_file = "enhanced_table_analysis_results.json"
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2, default=str)

        print(f"💾 Detailed results saved to: {output_file}")

        # Compare with previous extraction
        print(f"\n📈 COMPARISON WITH PREVIOUS EXTRACTION:")
        print(f"  ❌ Previous (sophisticated): Missed acceptance criteria table and detailed batch specs")
        print(f"  ✅ Enhanced: Found {results['extraction_metadata']['total_tables_found']} tables using multiple methods")
        print(f"  🎯 Key improvements:")
        print(f"     • Multi-method extraction (pdfplumber + camelot)")
        print(f"     • Table classification by content")
        print(f"     • Structured data extraction from table content")

        return results

    except Exception as e:
        print(f"❌ Analysis failed: {e}")
        import traceback
        traceback.print_exc()
        return None
    finally:
        extractor.cleanup()

if __name__ == "__main__":
    asyncio.run(run_detailed_analysis())