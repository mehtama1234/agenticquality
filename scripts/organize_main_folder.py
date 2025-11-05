#!/usr/bin/env python3
"""
Organize Main Agenticquality Folder
===================================
Clean up all scattered files in the main agenticquality directory
"""

import os
import shutil
from pathlib import Path

def organize_main_agenticquality_folder():
    """Organize all scattered files in the main agenticquality directory"""
    
    print("🧹 Organizing Main Agenticquality Folder...")
    print("=" * 60)
    
    # Define file mappings for main directory cleanup
    main_folder_mappings = {
        # Documentation files
        'documentation/': [
            'AGENTIC_QUALITY_INTELLIGENCE_WHITEPAPER.md',
            'AGENT_CREATION_INTEGRATION.md', 
            'AI_AGENT_LIBRARY_IMPLEMENTATION.md',
            'AI_WORKFLOW_USER_JOURNEYS.md',
            'ANNOTATION_INTELLIGENCE_PIPELINE_ANALYSIS.md',
            'COMPLETE_DEMO.md',
            'COMPONENT_SPECIFICATIONS.md',
            'CORE_ENABLEMENT_ROADMAP.md',
            'DEMO_FLOW_PAGES.md',
            'DEMO_WALKTHROUGH.md',
            'DETAILED_PAGE_DESIGNS.md',
            'END_TO_END_SHOWCASE_DESIGN.md',
            'ENHANCED_GUIDELINE_SHOWCASE.md',
            'FIGMA_CUTTING_EDGE_UX_SPECIFICATIONS.md',
            'FIGMA_STORYBOARDS_ACTS_1_4.md',
            'FINAL_INTEGRATION_STATUS.md',
            'FINAL_STATUS.md',
            'HOLISTIC_PLATFORM_VISION.md',
            'INTERACTION_EVOLUTION_CONTEXT.md',
            'INTUITIVE_EVAL_EXPERIENCE.md',
            'INTUITIVE_EVAL_IMPLEMENTATION.md',
            'JOURNEY_FLOW_INTERACTIONS.md',
            'MAIN_APP_CHANGES.md',
            'META_AGENTIC_ORCHESTRATION_SYSTEM.md',
            'OPERATIONAL_PAGE_DESIGNS.md',
            'PIPELINE_DEMO.md',
            'PLATFORM_SPECIFICATION.md',
            'README.backend.md',
            'ROLE_SPECIFIC_JOURNEYS.md',
            'SHOWCASE_EVALUATION_STRATEGY.md',
            'SHOWCASE_REORGANIZATION_PLAN.md',
            'SHOWCASE_USER_JOURNEY.md',
            'STATE_OF_ART_FRONTEND_VISION.md',
            'SYSTEM_ARCHITECTURE.md',
            'SYSTEM_REQUIREMENTS_SPECIFICATION.md',
            'TECHNICAL_USER_JOURNEYS.md',
            'UI_DATA_REQUIREMENTS.md',
            'UNIFIED_APP_FLOW.md',
            'UNIFIED_DESIGN_SYSTEM.md',
            'UNIFIED_EVALUATION_FRAMEWORK.md',
            'USE_CASES.md',
            'UX_ENHANCEMENT_MASTERPLAN.md',
            'UX_EXPERT_FINDINGS.md',
            'backend-architecture.md'
        ],
        
        # Archive screenshots and images
        'archive/screenshots/': [
            'after-agent-factory-click.png',
            'agent-creation-page.png',
            'before-overlay-click.png',
            'current-state.png',
            'debug-screenshot.png',
            'live-development-overlay.png',
            'mainApp_initial_1756926079969.png',
            'overlay-scrolled.png'
        ],
        
        # Archive test results and reports
        'archive/test_results/': [
            'playwright-report/',
            'test-results/',
            'screenshots/'
        ],
        
        # Scripts and utilities
        'scripts/': [
            'llm-judge-evaluator.cjs',
            'orchestratePipeline.cjs',
            'playwright-showcase-test.cjs',
            'screenshot.js',
            'server.js',
            'setup.sh',
            'test-frontend-api.js',
            'test.html',
            'testPipeline.cjs',
            'unified-showcase-evaluation.cjs',
            'ux-expert-evaluation.cjs'
        ],
        
        # Configuration files (keep in root or move to config/)
        'config/': [
            'eslint.config.js',
            'playwright.config.ts',
            'postcss.config.js',
            'tailwind.config.js',
            'tsconfig.app.json',
            'tsconfig.json',
            'tsconfig.node.json',
            'tsconfig.server.json'
        ]
    }
    
    # Move files according to mappings
    moved_count = 0
    for destination_dir, file_list in main_folder_mappings.items():
        dest_path = Path(destination_dir)
        dest_path.mkdir(parents=True, exist_ok=True)
        
        print(f"\n📁 Moving files to: {destination_dir}")
        
        for file_name in file_list:
            source_path = Path(file_name)
            if source_path.exists():
                dest_file_path = dest_path / file_name
                try:
                    # Handle directories
                    if source_path.is_dir():
                        if dest_file_path.exists():
                            shutil.rmtree(dest_file_path)
                        shutil.move(str(source_path), str(dest_file_path))
                    else:
                        # Handle duplicates for files
                        counter = 1
                        original_dest = dest_file_path
                        while dest_file_path.exists():
                            stem = original_dest.stem
                            suffix = original_dest.suffix
                            dest_file_path = dest_path / f"{stem}_{counter}{suffix}"
                            counter += 1
                        shutil.move(str(source_path), str(dest_file_path))
                    
                    print(f"   ✅ Moved: {file_name}")
                    moved_count += 1
                except Exception as e:
                    print(f"   ❌ Error moving {file_name}: {e}")
            else:
                print(f"   ⚠️  Not found: {file_name}")
    
    print(f"\n🎯 Main Folder Organization Complete!")
    print(f"   📊 Files/directories moved: {moved_count}")
    
    # Show final clean structure
    show_clean_main_structure()

def show_clean_main_structure():
    """Show the clean main directory structure"""
    
    print("\n📁 Clean Main Directory Structure:")
    print("=" * 50)
    
    # List main directories that should remain
    main_structure = [
        'annotation_intelligence/',
        'backend/',
        'data/',
        'design/',
        'dist/',
        'guideline-knowledge-extraction/',
        'minimal-app/',
        'node_modules/',
        'public/',
        'specs/',
        'src/',
        'src-backup/',
        'tests/',
        'uploads/',
        'documentation/',
        'archive/',
        'scripts/',
        'config/',
        'CLAUDE.md',
        'README.md',
        'package.json',
        'package-lock.json',
        'index.html',
        'vite.config.ts'
    ]
    
    print("Should have these main items:")
    for item in main_structure:
        path = Path(item)
        if path.exists():
            if path.is_dir():
                file_count = len(list(path.glob('*')))
                print(f"  ✅ {item} ({file_count} items)")
            else:
                print(f"  ✅ {item}")
        else:
            print(f"  ⚠️  {item} (missing)")

if __name__ == "__main__":
    # Change to agenticquality directory
    os.chdir('/home/anishehta/agenticquality')
    organize_main_agenticquality_folder()