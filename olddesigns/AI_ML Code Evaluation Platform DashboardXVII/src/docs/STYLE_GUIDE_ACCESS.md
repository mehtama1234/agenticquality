# Design System Style Guide Access

## Overview
The comprehensive style guide has been created at `/src/pages/StyleGuide.tsx` to document your design system standards and ensure consistency across all components.

## How to Access

### Via URL Navigation
- Navigate to `/style-guide` in the application
- Or programmatically set the current view to `'style-guide'`

### Via Keyboard Shortcut  
- Press `Cmd+Shift+S` (macOS) or `Ctrl+Shift+S` (Windows/Linux) to navigate directly to the style guide

### Via Command Palette
- Open command palette with `Cmd+K`
- Search for "style guide", "design system", or "documentation"

## What's Included

The style guide is organized into 6 comprehensive tabs:

### 1. Colors Tab
- Complete 8-color foundation system
- Hex values and usage descriptions
- Implementation examples and code patterns
- ✅ Correct vs ❌ Incorrect usage examples

### 2. Typography Tab  
- All 5 standardized font sizes (xs, sm, base, lg, xl)
- Font weight guidelines (normal, medium, semibold)
- Usage context for each size
- Implementation patterns with theme helpers

### 3. Components Tab
- Button variations with proper verb+noun labeling
- Status badges with semantic color mapping
- Form component examples
- Alert states with proper styling

### 4. Patterns Tab
- Layout spacing patterns
- Card structure guidelines
- Navigation naming conventions (1-2 words max)
- ✅ Good vs ❌ Bad naming examples

### 5. Principles Tab
- Clean design principles overview
- Typography, color, animation, and component rules
- Visual checklist format for easy reference

### 6. Usage Tab
- Step-by-step implementation guidelines
- Code examples for theme imports
- Validation checklist for developers
- Common mistakes to avoid

## Key Features

- **Interactive Examples**: Live demonstrations of all components
- **Code Snippets**: Copy-paste ready implementation examples
- **Validation Helpers**: Built-in checking for theme compliance
- **Searchable Content**: All sections are easily searchable
- **Responsive Design**: Works on all device sizes
- **Accessibility**: Full screen reader support and keyboard navigation

## For Developers

The style guide serves as:
- **Reference Documentation**: Quick lookup for design tokens
- **Implementation Guide**: How to properly use theme helpers
- **Quality Assurance**: Standards for code reviews
- **Onboarding Tool**: Help new team members understand the design system

## Integration with Development Workflow

- Use during component development for reference
- Reference during code reviews to ensure standards compliance
- Update when design system evolves
- Share with designers for design-development alignment

## Maintenance

The style guide should be updated whenever:
- New design tokens are added to `/src/lib/theme.ts`
- Component patterns change
- New foundation standards are established
- Design principles are refined

This living documentation ensures your clean, professional design standards are maintained across all platform components.