/**
 * Centralized Theme Configuration System
 * 
 * This file contains all standardized colors and typography for the AI/ML evaluation platform.
 * All components must use this theme system to ensure consistency and maintainability.
 */

export const theme = {
  colors: {
    // Primary palette (exact hex values from Foundation Standards)
    primary: '#0066CC',        // Main brand blue
    primaryHover: '#0052A3',   // Calculated darker variant
    accent: '#00D9FF',         // Accent blue
    accentHover: '#00B8D4',    // Calculated darker variant
    
    // Core layout colors
    background: '#FFFFFF',     // Light background
    foreground: '#030213',     // Dark text (becomes background in dark mode)
    
    // Text hierarchy colors  
    textPrimary: '#030213',    // Primary text color
    textSecondary: '#71717A',  // Secondary/muted text
    
    // Semantic state colors
    success: '#22C55E',        // Green for success states
    warning: '#F59E0B',        // Yellow for warnings
    destructive: '#DC2626',    // Red for errors/destructive actions
    
    // Layout and border colors
    border: '#71717A',         // Border color (with opacity applied in usage)
    muted: '#71717A',          // Muted elements
    
    // Specialized semantic colors
    securityRisk: '#DC2626',   // Red for security issues
    performanceIssue: '#F59E0B', // Yellow for performance problems
    successState: '#22C55E',   // Green for success indicators
  },
  
  typography: {
    // Standard font sizes (only these 5 allowed per Foundation Standards)
    sizes: {
      xs: 'text-xs',    // 12px - Captions, helpers, metadata
      sm: 'text-sm',    // 14px - Secondary text, descriptions  
      base: 'text-base', // 16px - Body text, default
      lg: 'text-lg',    // 18px - Large text, subheadings
      xl: 'text-xl'     // 20px - Headings, titles
    },
    
    // Standard font weights (only these 3 allowed)
    weights: {
      normal: 'font-normal',   // 400 - Regular text
      medium: 'font-medium',   // 500 - Emphasized text, labels
      semibold: 'font-semibold' // 600 - Headers (use sparingly)
    }
  },
  
  // Spacing system for consistent layouts
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px  
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
  },
  
  // Border radius system
  radius: {
    sm: '0.375rem',   // 6px
    md: '0.5rem',     // 8px
    lg: '0.625rem',   // 10px (matches --radius)
    xl: '0.75rem',    // 12px
  }
} as const;

/**
 * Helper function to get consistent text classes
 * @param size - Typography size from theme.typography.sizes
 * @param weight - Font weight from theme.typography.weights (defaults to 'normal')
 * @returns Combined Tailwind classes for typography
 */
export const getTextClass = (
  size: keyof typeof theme.typography.sizes, 
  weight: keyof typeof theme.typography.weights = 'normal'
) => {
  return `${theme.typography.sizes[size]} ${theme.typography.weights[weight]}`;
};

/**
 * Helper function to get consistent color classes
 * @param colorName - Color name from theme.colors
 * @param type - Color application type ('text', 'bg', 'border')
 * @returns Tailwind class with CSS custom property reference
 */
export const getColorClass = (
  colorName: keyof typeof theme.colors, 
  type: 'text' | 'bg' | 'border' = 'text'
) => {
  return `${type}-[${theme.colors[colorName]}]`;
};

/**
 * Helper function to get hover color classes
 * @param colorName - Base color name from theme.colors
 * @param type - Color application type ('text', 'bg', 'border')
 * @returns Tailwind hover class with appropriate hover variant
 */
export const getHoverColorClass = (
  colorName: keyof typeof theme.colors,
  type: 'text' | 'bg' | 'border' = 'text'
) => {
  // Map colors to their hover variants
  const hoverMap = {
    primary: theme.colors.primaryHover,
    accent: theme.colors.accentHover,
    // For other colors, use slightly darker variants
    success: '#16A34A',
    warning: '#D97706', 
    destructive: '#B91C1C',
    // Fallback to same color for others
    background: theme.colors.background,
    foreground: theme.colors.foreground,
    textPrimary: theme.colors.textPrimary,
    textSecondary: theme.colors.textSecondary,
    border: theme.colors.border,
    muted: theme.colors.muted,
    securityRisk: theme.colors.securityRisk,
    performanceIssue: theme.colors.performanceIssue,
    successState: theme.colors.successState,
  };
  
  const hoverColor = hoverMap[colorName] || theme.colors[colorName];
  return `hover:${type}-[${hoverColor}]`;
};

/**
 * Helper function to get spacing classes
 * @param size - Spacing size from theme.spacing
 * @param type - Spacing type ('p', 'm', 'px', 'py', 'pt', 'pb', 'pl', 'pr', 'mx', 'my', 'mt', 'mb', 'ml', 'mr')
 * @returns Tailwind spacing class
 */
export const getSpacingClass = (
  size: keyof typeof theme.spacing,
  type: 'p' | 'm' | 'px' | 'py' | 'pt' | 'pb' | 'pl' | 'pr' | 'mx' | 'my' | 'mt' | 'mb' | 'ml' | 'mr'
) => {
  const spacingMap = {
    xs: '1',
    sm: '2', 
    md: '4',
    lg: '6',
    xl: '8',
    '2xl': '12'
  };
  
  return `${type}-${spacingMap[size]}`;
};

/**
 * Helper function to get button color classes following Foundation Standards
 * @param variant - Button variant ('primary', 'secondary', 'outline', 'ghost', 'destructive')
 * @returns Object with base and hover classes for buttons
 */
export const getButtonClasses = (
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' = 'primary'
) => {
  const variants = {
    primary: {
      base: `${getColorClass('primary', 'bg')} ${getColorClass('background', 'text')}`,
      hover: `${getHoverColorClass('primary', 'bg')}`,
    },
    secondary: {
      base: `bg-secondary ${getColorClass('foreground', 'text')}`,
      hover: 'hover:bg-secondary/80',
    },
    outline: {
      base: `border ${getColorClass('border', 'border')} ${getColorClass('foreground', 'text')}`,
      hover: `${getColorClass('muted', 'bg')}`,
    },
    ghost: {
      base: `${getColorClass('foreground', 'text')}`,
      hover: `${getColorClass('muted', 'bg')}`,
    },
    destructive: {
      base: `${getColorClass('destructive', 'bg')} ${getColorClass('background', 'text')}`,
      hover: `${getHoverColorClass('destructive', 'bg')}`,
    }
  };
  
  return variants[variant];
};

/**
 * Utility type for theme color keys
 */
export type ThemeColor = keyof typeof theme.colors;

/**
 * Utility type for typography size keys  
 */
export type TypographySize = keyof typeof theme.typography.sizes;

/**
 * Utility type for typography weight keys
 */
export type TypographyWeight = keyof typeof theme.typography.weights;

/**
 * Verification helper to ensure no hardcoded colors are used
 * This function can be used in development to validate theme usage
 */
export const validateThemeUsage = (className: string): boolean => {
  // Check for hardcoded hex colors
  const hexColorRegex = /#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}/;
  
  // Check for hardcoded rgb/rgba colors
  const rgbColorRegex = /rgb\(|rgba\(/;
  
  // Check for hardcoded color names (basic validation)
  const colorNameRegex = /\b(red|blue|green|yellow|purple|orange|pink|gray|black|white)-\d+\b/;
  
  return !hexColorRegex.test(className) && 
         !rgbColorRegex.test(className) && 
         !colorNameRegex.test(className);
};

export default theme;