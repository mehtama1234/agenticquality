/**
 * Foundation Design Standards
 * 
 * This file documents the standardized design system implemented across
 * the AI/ML code evaluation platform to ensure consistency.
 */

// =============================================================================
// 1. TYPOGRAPHY SYSTEM - 5 Standard Sizes
// =============================================================================

export const TYPOGRAPHY_SIZES = {
  xs: '12px',    // Captions, helpers, metadata
  sm: '14px',    // Secondary text, descriptions
  base: '16px',  // Body text, default
  lg: '18px',    // Large text, subheadings
  xl: '20px',    // Headings, titles
} as const;

// Usage: Apply via CSS custom properties or Tailwind classes
// text-xs, text-sm, text-base, text-lg, text-xl

// =============================================================================
// 2. COLOR SYSTEM - 8 Core Colors
// =============================================================================

export const CORE_COLORS = {
  primary: '#0066CC',      // Main brand blue
  accent: '#00D9FF',       // Accent blue
  background: '#FFFFFF',   // Light background (switches to #030213 in dark mode)
  foreground: '#030213',   // Dark text (switches to #FFFFFF in dark mode)
  muted: '#71717A',        // Gray text and borders
  success: '#22C55E',      // Green for success states
  warning: '#F59E0B',      // Yellow for warnings
  destructive: '#EF4444',  // Red for errors/destructive actions
} as const;

// All other colors should derive from these 8 core values
// Example: hover states should be darker/lighter variants of core colors

// =============================================================================
// 3. NAVIGATION LABELS - 1-2 Words Maximum
// =============================================================================

export const NAVIGATION_STANDARDS = {
  maxWords: 2,
  examples: {
    good: ['Overview', 'Tasks', 'Models', 'Costs', 'Settings'],
    bad: ['Task Selector', 'Model Selection Hub', 'Cost Optimization', 'Advanced Visualizations']
  }
} as const;

// Desktop sidebar and mobile navigation should use concise, scannable labels

// =============================================================================
// 4. BUTTON LABELS - Verb + Noun Format
// =============================================================================

export const BUTTON_STANDARDS = {
  format: 'verb + noun',
  examples: {
    good: ['Fix Issue', 'View Details', 'Start Project', 'Take Tour', 'Save Changes', 'Export Data'],
    bad: ['Fix now', 'See details', 'Building', 'Quick Tour', 'Save', 'Export']
  }
} as const;

// All buttons should clearly indicate the action (verb) and target (noun)

// =============================================================================
// CSS CUSTOM PROPERTIES REFERENCE
// =============================================================================

export const CSS_VARIABLES = `
/* Typography Scale */
--text-xs: 12px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;

/* Core Colors */
--color-primary: #0066CC;
--color-accent: #00D9FF;
--color-background: #FFFFFF;
--color-foreground: #030213;
--color-muted: #71717A;
--color-success: #22C55E;
--color-warning: #F59E0B;
--color-destructive: #EF4444;
`;

// =============================================================================
// VALIDATION HELPERS
// =============================================================================

export const validateNavigationLabel = (label: string): boolean => {
  const wordCount = label.trim().split(/\s+/).length;
  return wordCount <= NAVIGATION_STANDARDS.maxWords;
};

export const validateButtonLabel = (label: string): boolean => {
  const words = label.trim().split(/\s+/);
  if (words.length < 2) return false;
  
  // Simple check for verb + noun pattern
  // First word should be an action verb, second should be a noun
  const actionVerbs = ['fix', 'view', 'start', 'take', 'save', 'export', 'create', 'delete', 'edit', 'add', 'remove', 'update', 'check', 'verify', 'analyze', 'generate'];
  const firstWord = words[0].toLowerCase();
  
  return actionVerbs.includes(firstWord) || firstWord.endsWith('e'); // Basic verb detection
};

export const isValidColor = (color: string): boolean => {
  return Object.values(CORE_COLORS).includes(color as any);
};

export const isValidTypographySize = (size: string): boolean => {
  return Object.values(TYPOGRAPHY_SIZES).includes(size as any);
};

// =============================================================================
// IMPLEMENTATION STATUS
// =============================================================================

export const IMPLEMENTATION_STATUS = {
  typography: 'COMPLETED ✅',
  colors: 'COMPLETED ✅', 
  navigation: 'COMPLETED ✅',
  buttons: 'COMPLETED ✅'
} as const;

// Foundation Fixes (Requests #79-82) have been successfully implemented
// All components should now follow these standardized patterns