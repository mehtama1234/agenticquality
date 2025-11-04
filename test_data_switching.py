#!/usr/bin/env python3
"""
Manual Testing Script for Data Switching Functionality
Tests the 4 critical components identified in the audit
"""

import time
import webbrowser
from pathlib import Path

def main():
    """
    Manual testing checklist for data switching functionality
    """
    print("🧪 Data Switching Test Protocol")
    print("=" * 60)

    print("\n📋 **Test Setup**:")
    print("1. Frontend running at: http://localhost:5176")
    print("2. Navigate to the application")
    print("3. Have both browser dev tools open for console monitoring")

    print("\n🎯 **Critical Components to Test**:")
    components = [
        {
            "name": "UseCaseSelector",
            "location": "Top of page / navigation area",
            "data_fields": ["agents", "workflow", "requirements", "rubrics"],
            "switching_ui": True
        },
        {
            "name": "ComprehensiveExtractionTables",
            "location": "Main content area (if visible)",
            "data_fields": ["agents", "workflow", "knowledgeGraph", "personas", "requirements", "businessMetrics", "extractionCategories", "universalComponents", "rubrics"],
            "switching_ui": True
        },
        {
            "name": "DataProviderTest",
            "location": "Test page (navigate via sidebar)",
            "data_fields": ["agents", "metadata", "requirements", "rubrics"],
            "switching_ui": True
        },
        {
            "name": "DataSwitchingAudit",
            "location": "Test page (navigate via sidebar)",
            "data_fields": ["agents", "requirements", "rubrics"],
            "switching_ui": True
        }
    ]

    print("\n🔄 **Testing Process**:")
    print("For EACH component, verify data changes when switching use cases:")

    for i, comp in enumerate(components, 1):
        print(f"\n{i}. **{comp['name']}** ({comp['location']})")
        for field in comp['data_fields']:
            if field == 'agents':
                print(f"   □ Agent count/list changes")
            elif field == 'rubrics':
                print(f"   □ Rubric count/content changes")
            elif field == 'requirements':
                print(f"   □ Requirements count/list changes")
            elif field == 'workflow':
                print(f"   □ Workflow stages/steps change")
            elif field == 'metadata':
                print(f"   □ Metadata (title, description, icon) changes")
            elif field == 'businessMetrics':
                print(f"   □ Business metrics update")
            else:
                print(f"   □ {field} data updates")

    print("\n📊 **Available Use Cases to Test**:")
    use_cases = [
        "demo-medical (Medical Imaging Demo)",
        "demo-financial (Financial Documents Demo)",
        "guideline-annotation_guideline_v3_updated (Annotation Guide)",
        "guideline-clinical_trial_protocol (Clinical Trial)",
        "guideline-content_moderation_guide (Content Moderation)",
        "guideline-data_annotation_checklist (Data Annotation)",
        "guideline-fda_guidance_document (FDA Guidance)",
        "guideline-healthcare_data_analysis (Healthcare Analysis)",
        "guideline-image_annotation_guide (Image Annotation)",
        "guideline-medical_imaging_protocol (Medical Imaging)",
        "guideline-quality_assurance_manual (Quality Assurance)",
        "guideline-research_protocol (Research Protocol)"
    ]

    for i, use_case in enumerate(use_cases, 1):
        print(f"{i:2d}. {use_case}")

    print("\n🧪 **Step-by-Step Test Instructions**:")
    print("1. 🌐 Open browser to http://localhost:5176")
    print("2. 📝 Note initial use case (likely demo-medical)")
    print("3. 🔍 For each critical component, record current data:")
    print("   - Agent counts, names, capabilities")
    print("   - Rubric counts, names, types")
    print("   - Requirements counts, categories")
    print("   - Metadata (title, domain, description)")

    print("\n4. 🔄 Switch to demo-financial and verify ALL data changes:")
    print("   - Use case selector dropdown")
    print("   - All numbers should be different")
    print("   - All names/content should change")
    print("   - Domain should change from 'medical' to 'financial'")

    print("\n5. 🔄 Switch to guideline-annotation_guideline_v3_updated:")
    print("   - Verify data changes again")
    print("   - Numbers should be different from both demo cases")
    print("   - Content should reflect annotation guidelines")

    print("\n6. 🔄 Test switching between different guideline datasets:")
    print("   - Switch between guideline-clinical_trial_protocol")
    print("   - Switch to guideline-medical_imaging_protocol")
    print("   - Verify data updates for each switch")

    print("\n❌ **Common Issues to Watch For**:")
    print("- Data not changing when switching use cases")
    print("- Console errors during switching")
    print("- Loading states that never resolve")
    print("- Partial data updates (some components update, others don't)")
    print("- Icons not displaying properly")
    print("- Color scheme violations (non-monochrome colors)")

    print("\n✅ **Success Criteria**:")
    print("- All 4 critical components show different data for each use case")
    print("- No console errors during switching")
    print("- Smooth transitions with proper loading states")
    print("- Consistent icons and monochrome color scheme")
    print("- All data fields update appropriately")

    print("\n🐛 **If Issues Found**:")
    print("- Check browser console for errors")
    print("- Verify network requests in DevTools")
    print("- Check if localStorage is being updated")
    print("- Test with browser refresh after switching")

    # Auto-open browser if possible
    try:
        frontend_url = "http://localhost:5176"
        print(f"\n🚀 Opening {frontend_url} in default browser...")
        webbrowser.open(frontend_url)
    except Exception as e:
        print(f"Could not auto-open browser: {e}")
        print(f"Please manually open: http://localhost:5176")

    print("\n📋 **Test Results Template**:")
    print("Component | Use Case | Agents | Rubrics | Requirements | Other Data | Status")
    print("----------|----------|--------|---------|--------------|------------|-------")
    print("UseCaseSelector | demo-medical | ? | ? | ? | metadata | ❓")
    print("UseCaseSelector | demo-financial | ? | ? | ? | metadata | ❓")
    print("UseCaseSelector | guideline-annotation | ? | ? | ? | metadata | ❓")
    print("ComprehensiveExtractionTables | demo-medical | ? | ? | ? | workflow | ❓")
    print("DataProviderTest | demo-medical | ? | ? | ? | metadata | ❓")
    print("DataSwitchingAudit | demo-medical | ? | ? | ? | N/A | ❓")

    print("\n🎯 **Replace ❓ with ✅ (working) or ❌ (broken) as you test**")
    print("\nBegin testing now! Check each component systematically.")

if __name__ == "__main__":
    main()