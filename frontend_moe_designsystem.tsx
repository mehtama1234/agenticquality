
// design-system/tokens.ts
export const designTokens = {
  colors: {
    // AI Expert Domains
    medical: {
      primary: '#ef4444',    // red-500
      light: '#fecaca',      // red-200
      dark: '#dc2626',       // red-600
    },
    legal: {
      primary: '#3b82f6',    // blue-500
      light: '#bfdbfe',      // blue-200
      dark: '#2563eb',       // blue-600
    },
    quality: {
      primary: '#10b981',    // emerald-500
      light: '#a7f3d0',      // emerald-200
      dark: '#059669',       // emerald-600
    },
    financial: {
      primary: '#f59e0b',    // amber-500
      light: '#fde68a',      // amber-200
      dark: '#d97706',       // amber-600
    },

    // Confidence Levels
    confidence: {
      high: '#10b981',       // emerald-500
      medium: '#f59e0b',     // amber-500
      low: '#ef4444',        // red-500
    },

    // AI States
    thinking: '#8b5cf6',     // violet-500
    responding: '#06b6d4',   // cyan-500
    idle: '#6b7280',         // gray-500
    error: '#ef4444',        // red-500
  },

  spacing: {
    expertCircle: '120px',
    roundtableRadius: '192px',
    messageBubble: '16px',
    evidenceTrail: '12px',
  },

  animations: {
    thinking: {
      duration: '2s',
      easing: 'ease-in-out',
    },
    confidence: {
      duration: '0.8s',
      delay: '0.2s',
    },
    expertTransition: {
      duration: '0.5s',
      stagger: '0.1s',
    },
  },

  typography: {
    expertName: {
      fontSize: '14px',
      fontWeight: '600',
      lineHeight: '20px',
    },
    userMessage: {
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '24px',
    },
    expertResponse: {
      fontSize: '15px',
      fontWeight: '400',
      lineHeight: '22px',
    },
    evidence: {
      fontSize: '13px',
      fontWeight: '400',
      lineHeight: '18px',
    },
  },
};

// Component Variants
export const componentVariants = {
  expertCard: {
    idle: {
      scale: 1,
      opacity: 0.8,
    },
    thinking: {
      scale: [1, 1.1, 1],
      opacity: [0.8, 1, 0.8],
      transition: { duration: 2, repeat: Infinity },
    },
    responding: {
      scale: [1, 1.2, 1],
      opacity: [0.8, 1, 0.8],
      transition: { duration: 1.5, repeat: Infinity },
    },
    active: {
      scale: 1.1,
      opacity: 1,
      boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
    },
  },

  messageBubble: {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  },

  evidenceItem: {
    collapsed: {
      height: 0,
      opacity: 0,
    },
    expanded: {
      height: 'auto',
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
  },
};
