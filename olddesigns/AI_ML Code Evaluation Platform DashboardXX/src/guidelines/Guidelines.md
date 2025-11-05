# Foundation Design Standards

## Typography System - 5 Standard Sizes Only
* **text-xs (12px)** - Captions, helpers, metadata
* **text-sm (14px)** - Secondary text, descriptions 
* **text-base (16px)** - Body text, default
* **text-lg (18px)** - Large text, subheadings
* **text-xl (20px)** - Headings, titles

**IMPORTANT**: Do not use any other font sizes. All text must use one of these 5 standardized sizes.

## Color System - 8 Core Colors Only
* **#0066CC** - Primary (main brand blue)
* **#00D9FF** - Accent (accent blue) 
* **#FFFFFF** - Background (light mode)
* **#030213** - Foreground (dark text, becomes background in dark mode)
* **#71717A** - Muted (gray text and borders)
* **#22C55E** - Success (green)
* **#F59E0B** - Warning (yellow)
* **#DC2626** - Destructive (red)

**IMPORTANT**: All colors must derive from these 8 core values. Use lighter/darker variants only when needed.

## Navigation Labels - 1-2 Words Maximum
* Keep navigation menu labels to 1-2 words only
* Examples: "Overview", "Tasks", "Models", "Costs", "Settings"
* Avoid: "Task Selector", "Model Selection Hub", "Advanced Visualizations"

## Button Labels - Verb + Noun Format
* All buttons must use clear verb + noun format
* Examples: "Fix Issue", "View Details", "Start Project", "Save Changes"
* Avoid: "Fix now", "See details", "Building", "Save"

## Implementation Guidelines
* Use CSS custom properties defined in globals.css
* Follow the standardized color and typography tokens
* Validate all labels against the standards
* Reference `/components/common/FoundationStandards.tsx` for validation helpers

---

## General Design Rules

* Use flexbox and grid for responsive layouts, avoid absolute positioning unless necessary
* Keep components modular and reusable
* Maintain consistent spacing using Tailwind's spacing scale
* Ensure all interactive elements have proper focus states
* Follow accessibility best practices (WCAG 2.1 AA)

## Component Standards

### Buttons
All buttons must follow the Foundation Standards:
* Use verb + noun labels (e.g., "Fix Issue", "View Report")  
* Apply standardized colors from the 8-color system
* Use standardized typography sizes (typically text-sm for buttons)
* Include proper hover and focus states using color variants

### Cards
* Use consistent padding and border radius
* Apply subtle shadows for elevation
* Follow the standardized color system for backgrounds and borders
* Include hover states for interactive cards

### Typography
* Headings: Use text-xl or text-lg with medium font weight
* Body text: Use text-base with normal font weight  
* Secondary text: Use text-sm with muted color
* Captions: Use text-xs for metadata and helpers
* Never use arbitrary font sizes outside the 5-size system