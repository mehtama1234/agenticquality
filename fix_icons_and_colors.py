#!/usr/bin/env python3
"""
Fix Icons and Colors for Frontend Data
Updates all datasets to use proper line icons and white/black/purple color scheme
"""

import json
import os
from pathlib import Path

def get_proper_icon_and_colors(domain: str, source: str):
    """Get proper line icon name and monochrome colors"""

    # Map domains to Lucide React icon names (line icons)
    domain_icons = {
        "medical": "Stethoscope",
        "financial": "Calculator",
        "ecommerce": "ShoppingCart",
        "localization": "Globe",
        "privacy": "Shield",
        "computer_vision": "Eye",
        "text_quality": "FileText",
        "data_collection": "Database",
        "education": "GraduationCap",
        "multilingual": "Languages",
        "text_collection": "BookOpen",
        "legal": "Scale",
        "social-media": "MessageSquare",
        "manufacturing": "Settings",
        "customer-service": "Headphones"
    }

    # Use monochrome colors based on source, with subtle purple accent
    if source == 'demo':
        primary_color = "#6B7280"  # Gray-500
        accent_color = "#F3F4F6"   # Gray-100
    elif source == 'backend':
        primary_color = "#374151"  # Gray-700
        accent_color = "#F9FAFB"   # Gray-50
    else:  # guideline
        primary_color = "#8B5CF6"  # Purple-500 (subtle purple for guidelines)
        accent_color = "#F3F4F6"   # Gray-100

    icon = domain_icons.get(domain, "FileText")

    return icon, primary_color, accent_color

def fix_dataset_file(file_path: Path):
    """Fix a single dataset file"""
    print(f"Fixing: {file_path.name}")

    with open(file_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # Get metadata
    metadata = data.get('metadata', {})
    domain = metadata.get('domain', 'unknown')
    source = metadata.get('source', 'demo')

    # Get proper icon and colors
    icon, primary_color, accent_color = get_proper_icon_and_colors(domain, source)

    # Update metadata
    metadata['icon'] = icon
    metadata['primaryColor'] = primary_color
    metadata['accentColor'] = accent_color

    # Save back
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)

    print(f"  Updated: {icon} | {primary_color} | {accent_color}")

def main():
    """Fix all dataset files"""
    print("🎨 Fixing Icons and Colors to Match Design System")
    print("=" * 60)

    # Fix guideline datasets
    guideline_dir = Path("/home/anishehta/agenticquality/frontend_guideline_datasets")
    if guideline_dir.exists():
        print("\n📁 Fixing Guideline Datasets:")
        for file_path in guideline_dir.glob("guideline-*.json"):
            fix_dataset_file(file_path)

    # Fix use cases metadata
    metadata_file = guideline_dir / "use_cases_metadata.json"
    if metadata_file.exists():
        print(f"\n📋 Fixing Use Cases Metadata:")
        with open(metadata_file, 'r', encoding='utf-8') as f:
            use_cases = json.load(f)

        for use_case in use_cases:
            domain = use_case.get('domain', 'unknown')
            source = use_case.get('source', 'guideline')
            icon, primary_color, accent_color = get_proper_icon_and_colors(domain, source)

            use_case['icon'] = icon
            use_case['primaryColor'] = primary_color
            use_case['accentColor'] = accent_color

            print(f"  {use_case['label']}: {icon}")

        with open(metadata_file, 'w', encoding='utf-8') as f:
            json.dump(use_cases, f, indent=2)

    # Copy to frontend
    frontend_dir = Path("/home/anishehta/agenticquality/frontend-main-new/src/data/frontend_guideline_datasets")
    if frontend_dir.exists():
        print(f"\n📂 Updating Frontend Copy:")
        import shutil
        shutil.rmtree(frontend_dir)
        shutil.copytree(guideline_dir, frontend_dir)
        print("  Frontend datasets updated!")

    print(f"\n✅ All datasets updated with proper line icons and monochrome colors!")
    print("🎨 Color scheme: Gray tones with subtle purple accent for guidelines")

if __name__ == "__main__":
    main()