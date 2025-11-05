# Comprehensive Frontend Design & Figma Specifications

## Overview
This document provides a complete frontend architecture and design system for the AI Agent Factory, including detailed Figma specifications, component libraries, and implementation guidelines for both naive users and technical reviewers.

## Frontend Architecture

### Core Design Principles

```typescript
interface DesignPrinciples {
  progressive_disclosure: "Show simple first, complexity on demand",
  dual_personality: "Different UX for different user types",
  visual_feedback: "Always show what's happening",
  guided_experience: "Never leave users wondering what to do next",
  reversibility: "Every action can be undone",
  accessibility_first: "WCAG 2.1 AA compliance minimum"
}
```

### Application Structure

```typescript
interface FrontendArchitecture {
  // Core Application Shell
  shell: {
    navigation: NavigationSystem,
    workspace_switcher: WorkspaceSwitcher,
    user_profile: UserProfileMenu,
    notification_center: NotificationCenter,
    help_system: ContextualHelp,
    command_palette: CommandPalette  // Cmd+K for power users
  },
  
  // Major Application Areas
  areas: {
    dashboard: DashboardArea,
    workflow_designer: WorkflowDesignerArea,
    agent_studio: AgentStudioArea,
    review_center: ReviewCenterArea,
    monitoring_hub: MonitoringHubArea,
    marketplace: MarketplaceArea,
    settings: SettingsArea
  },
  
  // Shared Components
  shared: {
    modals: ModalSystem,
    forms: FormLibrary,
    data_visualization: ChartLibrary,
    code_editor: CodeEditorComponent,
    collaboration: CollaborationTools
  }
}
```

## Complete Screen Inventory

### 1. Dashboard & Home

```typescript
interface DashboardScreens {
  // Naive User Dashboard
  naive_user_home: {
    sections: [
      "Welcome message with guided actions",
      "Recent projects (card grid)",
      "Quick start templates",
      "Learning resources",
      "Success metrics (simplified)"
    ],
    key_actions: [
      "Create New Agent",
      "Browse Templates", 
      "View My Agents",
      "Get Help"
    ]
  },
  
  // Technical Reviewer Dashboard  
  technical_dashboard: {
    sections: [
      "Review queue with priority",
      "System health metrics",
      "Performance analytics",
      "Recent deployments",
      "Cost analysis",
      "Alert center"
    ],
    key_actions: [
      "Review Pending",
      "System Monitor",
      "Cost Report",
      "Deploy Agent"
    ]
  },
  
  // Unified Project View
  project_overview: {
    tabs: [
      "Overview",
      "Workflow",
      "Agents",
      "Reviews",
      "Metrics",
      "Settings"
    ],
    widgets: [
      "Project timeline",
      "Agent status grid",
      "Performance charts",
      "Activity feed",
      "Team members"
    ]
  }
}
```

### 2. Workflow Designer

```typescript
interface WorkflowDesignerScreens {
  // Main Canvas
  workflow_canvas: {
    components: {
      toolbar: "Node palette, zoom controls, alignment tools",
      canvas: "Infinite canvas with grid",
      properties_panel: "Node configuration sidebar",
      minimap: "Canvas overview navigation",
      version_history: "Timeline of changes"
    },
    
    node_types: [
      { type: "trigger", icon: "▶️", color: "#4CAF50" },
      { type: "ai_agent", icon: "🤖", color: "#2196F3" },
      { type: "human_task", icon: "👤", color: "#FF9800" },
      { type: "decision", icon: "◇", color: "#9C27B0" },
      { type: "data_source", icon: "📊", color: "#00BCD4" },
      { type: "integration", icon: "🔌", color: "#795548" },
      { type: "output", icon: "📤", color: "#607D8B" }
    ],
    
    interactions: {
      drag_drop: "Add nodes from palette",
      connect: "Click and drag between ports",
      configure: "Double-click to open settings",
      test: "Right-click to test node",
      annotate: "Add comments to nodes"
    }
  },
  
  // Agent Discovery Wizard
  discovery_wizard: {
    steps: [
      {
        title: "Describe Your Process",
        content: "Text area with examples",
        help: "Video tutorial link"
      },
      {
        title: "Identify Repetitive Tasks",
        content: "Checklist of common patterns",
        ai_assist: "Auto-suggestions based on description"
      },
      {
        title: "Review Suggested Agents",
        content: "Card grid of recommended agents",
        actions: "Accept, modify, or skip"
      },
      {
        title: "Configure Workflow",
        content: "Visual workflow preview",
        actions: "Adjust connections and settings"
      }
    ]
  }
}
```

### 3. Agent Studio

```typescript
interface AgentStudioScreens {
  // Agent Creation
  agent_builder: {
    naive_view: {
      tabs: [
        "Describe Purpose",
        "Provide Examples",
        "Set Rules",
        "Test Agent",
        "Review & Deploy"
      ],
      
      purpose_tab: {
        components: [
          "Conversational purpose capture",
          "Template suggestions",
          "Success criteria builder",
          "Example uploader"
        ]
      },
      
      examples_tab: {
        components: [
          "Drag-drop file upload",
          "Example annotation tools",
          "Pattern highlighting",
          "Validation feedback"
        ]
      },
      
      rules_tab: {
        components: [
          "Visual rule builder",
          "Threshold sliders",
          "Exception handling",
          "Approval gates"
        ]
      }
    },
    
    technical_view: {
      tabs: [
        "Contract Definition",
        "Architecture",
        "Implementation",
        "Testing",
        "Optimization"
      ],
      
      contract_tab: {
        components: [
          "JSON Schema editor",
          "Input/output specifications",
          "SLA configuration",
          "Integration requirements"
        ]
      },
      
      implementation_tab: {
        components: [
          "Code editor (Monaco)",
          "Model selection dropdown",
          "Prompt engineering panel",
          "Dependency manager"
        ]
      }
    }
  },
  
  // Agent Testing
  agent_testing: {
    layout: "Split screen",
    left_panel: {
      title: "Test Inputs",
      components: [
        "Test data uploader",
        "Input parameter forms",
        "Batch test configurator"
      ]
    },
    right_panel: {
      title: "Results",
      components: [
        "Output display",
        "Confidence scores",
        "Performance metrics",
        "Error logs"
      ]
    },
    bottom_panel: {
      title: "Test History",
      components: [
        "Previous test runs",
        "Regression detection",
        "Comparison tools"
      ]
    }
  }
}
```

### 4. Review Center

```typescript
interface ReviewCenterScreens {
  // Review Queue
  review_queue: {
    filters: {
      priority: ["Critical", "High", "Medium", "Low"],
      type: ["New Agent", "Update", "Bug Fix"],
      domain: ["Medical", "Legal", "Financial", "General"],
      status: ["Pending", "In Review", "Approved", "Rejected"]
    },
    
    list_view: {
      columns: [
        "Agent Name",
        "Submitter",
        "Priority",
        "Domain",
        "Complexity Score",
        "Time in Queue",
        "Actions"
      ],
      row_actions: [
        "Start Review",
        "Quick Approve",
        "Assign to Expert",
        "Request Info"
      ]
    },
    
    kanban_view: {
      columns: [
        "New",
        "In Review",
        "Testing",
        "Needs Changes",
        "Approved",
        "Deployed"
      ],
      card_info: [
        "Agent name and icon",
        "Reviewer avatar",
        "Priority badge",
        "Time estimate"
      ]
    }
  },
  
  // Review Interface
  review_interface: {
    layout: "Three-column",
    
    left_column: {
      title: "Requirements & Context",
      sections: [
        "User requirements",
        "Examples provided",
        "Success criteria",
        "Workflow context"
      ]
    },
    
    center_column: {
      title: "Generated Code",
      features: [
        "Syntax highlighting",
        "Line numbers",
        "Inline comments",
        "Diff view",
        "Code folding"
      ],
      actions: [
        "Edit directly",
        "Suggest changes",
        "Run tests",
        "Check security"
      ]
    },
    
    right_column: {
      title: "Analysis & Feedback",
      sections: [
        "Automated analysis results",
        "Security scan report",
        "Performance metrics",
        "Review checklist",
        "Feedback form"
      ]
    }
  }
}
```

### 5. Monitoring Hub

```typescript
interface MonitoringScreens {
  // Real-time Operations
  operations_dashboard: {
    widgets: [
      {
        type: "agent_status_grid",
        content: "Live status of all deployed agents",
        indicators: ["Running", "Idle", "Error", "Maintenance"]
      },
      {
        type: "throughput_chart",
        content: "Requests per second over time",
        timeframes: ["1h", "24h", "7d", "30d"]
      },
      {
        type: "error_rate_graph",
        content: "Error percentage by agent",
        alerts: "Threshold breaches highlighted"
      },
      {
        type: "latency_heatmap",
        content: "Response times by agent and time",
        drill_down: "Click for detailed traces"
      }
    ],
    
    controls: [
      "Pause/Resume agents",
      "Adjust thresholds",
      "Force refresh",
      "Export metrics"
    ]
  },
  
  // Performance Analytics
  analytics_dashboard: {
    sections: {
      accuracy_tracking: {
        charts: ["Accuracy over time", "Confusion matrix", "Drift detection"],
        filters: ["Agent", "Date range", "User segment"]
      },
      
      cost_analysis: {
        charts: ["Cost by agent", "Cost trends", "ROI calculation"],
        breakdowns: ["LLM costs", "Compute costs", "Storage costs"]
      },
      
      user_satisfaction: {
        metrics: ["Feedback scores", "Override rates", "Usage patterns"],
        insights: ["Problem areas", "Improvement opportunities"]
      }
    }
  },
  
  // Intervention Console
  intervention_console: {
    alert_panel: {
      content: "Active alerts requiring attention",
      actions: ["Acknowledge", "Investigate", "Escalate", "Resolve"]
    },
    
    override_interface: {
      components: [
        "Current agent decision",
        "Confidence breakdown",
        "Override input form",
        "Justification field"
      ]
    },
    
    feedback_collector: {
      quick_actions: ["Mark Correct", "Mark Incorrect", "Needs Review"],
      detailed_form: "Structured feedback with examples"
    }
  }
}
```

## Figma Design System Specifications

### 1. Foundation

```scss
// Color System
$colors: (
  // Primary Palette
  primary: (
    50: #E3F2FD,
    100: #BBDEFB,
    200: #90CAF9,
    300: #64B5F6,
    400: #42A5F5,
    500: #2196F3,  // Main brand color
    600: #1E88E5,
    700: #1976D2,
    800: #1565C0,
    900: #0D47A1
  ),
  
  // Semantic Colors
  semantic: (
    success: #4CAF50,
    warning: #FF9800,
    error: #F44336,
    info: #2196F3
  ),
  
  // User Type Colors
  user_types: (
    naive: #9C27B0,     // Purple for naive users
    technical: #00BCD4  // Cyan for technical users
  ),
  
  // Neutral Palette
  neutral: (
    0: #FFFFFF,
    50: #FAFAFA,
    100: #F5F5F5,
    200: #EEEEEE,
    300: #E0E0E0,
    400: #BDBDBD,
    500: #9E9E9E,
    600: #757575,
    700: #616161,
    800: #424242,
    900: #212121,
    1000: #000000
  )
);

// Typography System
$typography: (
  // Font Families
  families: (
    display: 'Inter Display',
    body: 'Inter',
    mono: 'JetBrains Mono'
  ),
  
  // Type Scale
  scale: (
    h1: (size: 48px, weight: 700, line-height: 1.2),
    h2: (size: 36px, weight: 600, line-height: 1.3),
    h3: (size: 28px, weight: 600, line-height: 1.4),
    h4: (size: 24px, weight: 500, line-height: 1.4),
    h5: (size: 20px, weight: 500, line-height: 1.5),
    h6: (size: 18px, weight: 500, line-height: 1.5),
    body1: (size: 16px, weight: 400, line-height: 1.6),
    body2: (size: 14px, weight: 400, line-height: 1.6),
    caption: (size: 12px, weight: 400, line-height: 1.5),
    button: (size: 14px, weight: 500, line-height: 1),
    overline: (size: 12px, weight: 600, line-height: 1, transform: uppercase)
  )
);

// Spacing System (8px grid)
$spacing: (
  xs: 4px,
  sm: 8px,
  md: 16px,
  lg: 24px,
  xl: 32px,
  xxl: 48px,
  xxxl: 64px
);

// Border Radius
$radius: (
  sm: 4px,
  md: 8px,
  lg: 12px,
  xl: 16px,
  full: 9999px
);

// Shadows
$shadows: (
  sm: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
  md: '0 3px 6px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.12)',
  lg: '0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10)',
  xl: '0 15px 25px rgba(0,0,0,0.15), 0 5px 10px rgba(0,0,0,0.05)'
);
```

### 2. Component Library

```typescript
interface ComponentLibrary {
  // Atoms
  atoms: {
    buttons: {
      variants: ["primary", "secondary", "tertiary", "ghost", "danger"],
      sizes: ["small", "medium", "large"],
      states: ["default", "hover", "active", "disabled", "loading"]
    },
    
    inputs: {
      types: ["text", "number", "select", "multiselect", "date", "file"],
      variants: ["outlined", "filled", "borderless"],
      states: ["default", "focused", "error", "disabled", "success"]
    },
    
    badges: {
      variants: ["default", "success", "warning", "error", "info"],
      sizes: ["small", "medium"],
      types: ["solid", "outlined", "subtle"]
    },
    
    icons: {
      sizes: ["16px", "20px", "24px", "32px", "48px"],
      style: "Outlined (primary), Filled (secondary)"
    }
  },
  
  // Molecules
  molecules: {
    cards: {
      variants: ["default", "elevated", "outlined", "interactive"],
      layouts: ["vertical", "horizontal", "compact"],
      components: ["header", "body", "footer", "media", "actions"]
    },
    
    form_groups: {
      layouts: ["vertical", "horizontal", "inline"],
      components: ["label", "input", "helper_text", "error_message"]
    },
    
    navigation: {
      types: ["tabs", "breadcrumbs", "pagination", "stepper"],
      variants: ["default", "pills", "underlined", "contained"]
    },
    
    feedback: {
      types: ["alert", "toast", "snackbar", "banner"],
      variants: ["info", "success", "warning", "error"],
      features: ["dismissible", "action_button", "icon"]
    }
  },
  
  // Organisms
  organisms: {
    headers: {
      types: ["app_header", "page_header", "section_header"],
      components: ["logo", "navigation", "search", "user_menu", "actions"]
    },
    
    sidebars: {
      variants: ["fixed", "collapsible", "floating", "responsive"],
      width: ["240px (default)", "280px (expanded)", "64px (collapsed)"]
    },
    
    modals: {
      sizes: ["small (400px)", "medium (600px)", "large (800px)", "fullscreen"],
      types: ["default", "confirmation", "form", "wizard"],
      components: ["header", "body", "footer", "close_button"]
    },
    
    tables: {
      features: ["sorting", "filtering", "pagination", "selection", "actions"],
      variants: ["default", "compact", "spacious"],
      responsive: ["horizontal_scroll", "stacked_mobile", "card_view"]
    }
  },
  
  // Templates
  templates: {
    layouts: {
      dashboard: "Header + Sidebar + Main Content",
      workspace: "Header + Toolbar + Canvas + Properties Panel",
      review: "Header + Split View + Action Bar",
      wizard: "Progress Bar + Content + Navigation"
    }
  }
}
```

### 3. Interaction Patterns

```typescript
interface InteractionPatterns {
  // Micro-interactions
  micro_interactions: {
    hover_effects: {
      buttons: "Subtle elevation + color shift",
      cards: "Soft shadow + 2px translate Y",
      links: "Underline animation",
      icons: "Scale 1.1 + rotate for actions"
    },
    
    loading_states: {
      skeleton: "Content placeholder animation",
      spinner: "Circular progress indicator",
      progress_bar: "Linear progress indicator",
      shimmer: "Gradient animation for content loading"
    },
    
    transitions: {
      duration: "200ms (fast), 300ms (normal), 500ms (slow)",
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      properties: "opacity, transform, background-color"
    }
  },
  
  // Gesture Support
  gestures: {
    canvas: {
      pan: "Click and drag to move canvas",
      zoom: "Pinch or scroll to zoom",
      select: "Click to select, shift+click for multi-select",
      connect: "Drag from port to port"
    },
    
    mobile: {
      swipe: "Navigate between tabs/screens",
      pull_to_refresh: "Update data",
      long_press: "Context menu",
      pinch: "Zoom in/out"
    }
  },
  
  // Feedback Mechanisms
  feedback: {
    visual: {
      success: "Green check animation",
      error: "Red shake animation",
      processing: "Pulsing indicator",
      completion: "Confetti or subtle celebration"
    },
    
    auditory: {
      success: "Subtle chime",
      error: "Soft error tone",
      notification: "Gentle bell",
      warning: "Alert sound"
    },
    
    haptic: {
      success: "Single tap",
      error: "Double tap",
      warning: "Long vibration"
    }
  }
}
```

### 4. Responsive Design

```typescript
interface ResponsiveDesign {
  breakpoints: {
    mobile: "0-767px",
    tablet: "768px-1023px", 
    desktop: "1024px-1439px",
    wide: "1440px+"
  },
  
  layout_adaptations: {
    mobile: {
      navigation: "Bottom tab bar",
      sidebar: "Full-screen overlay",
      tables: "Card view",
      workflow_canvas: "Simplified view with zoom",
      code_editor: "Read-only with syntax highlighting"
    },
    
    tablet: {
      navigation: "Collapsible sidebar",
      layout: "Single column with toggles",
      modals: "Full-screen",
      workflow_canvas: "Touch-optimized controls"
    },
    
    desktop: {
      navigation: "Fixed sidebar",
      layout: "Multi-column",
      modals: "Centered overlay",
      workflow_canvas: "Full features"
    }
  }
}
```

### 5. Accessibility Requirements

```typescript
interface AccessibilityRequirements {
  standards: "WCAG 2.1 Level AA",
  
  features: {
    keyboard_navigation: {
      tab_order: "Logical flow through interface",
      shortcuts: "Documented keyboard shortcuts",
      focus_indicators: "Clear visible focus states",
      skip_links: "Skip to main content"
    },
    
    screen_readers: {
      aria_labels: "All interactive elements labeled",
      live_regions: "Dynamic content announced",
      landmarks: "Proper page structure",
      alt_text: "Images and icons described"
    },
    
    visual: {
      contrast_ratios: "4.5:1 minimum for text",
      text_sizing: "Supports 200% zoom",
      color_independence: "Not solely color-dependent",
      dark_mode: "Full dark mode support"
    }
  }
}
```

## Figma Implementation Guide

### 1. File Structure

```
AI Agent Factory Design System/
├── 📁 Foundation
│   ├── Colors
│   ├── Typography
│   ├── Grid & Spacing
│   ├── Icons
│   └── Effects (Shadows, Blur)
├── 📁 Components
│   ├── Atoms
│   ├── Molecules
│   ├── Organisms
│   └── Templates
├── 📁 Screens
│   ├── Dashboard
│   ├── Workflow Designer
│   ├── Agent Studio
│   ├── Review Center
│   └── Monitoring Hub
├── 📁 Prototypes
│   ├── Naive User Journey
│   ├── Technical Reviewer Journey
│   └── End-to-End Flow
└── 📁 Documentation
    ├── Component Guidelines
    ├── Interaction Patterns
    └── Implementation Notes
```

### 2. Component Creation Guidelines

```typescript
interface FigmaComponentGuidelines {
  naming_convention: {
    format: "Category/Component/Variant/State",
    example: "Button/Primary/Large/Hover"
  },
  
  auto_layout: {
    use_everywhere: true,
    padding: "Use spacing tokens",
    gap: "Consistent 8px grid"
  },
  
  variants: {
    create_for: ["Size", "Type", "State"],
    properties: "Use interactive components"
  },
  
  documentation: {
    description: "Purpose and usage",
    do_dont: "Best practices",
    code_snippet: "Implementation reference"
  }
}
```

### 3. Prototyping Strategy

```typescript
interface PrototypingStrategy {
  key_flows: [
    {
      name: "First Agent Creation",
      persona: "Naive User",
      steps: [
        "Landing → Dashboard",
        "Dashboard → Create Agent",
        "Workflow Designer → Agent Discovery",
        "Agent Builder → Test → Deploy",
        "Success Celebration"
      ]
    },
    {
      name: "Technical Review Process",
      persona: "Technical Reviewer",
      steps: [
        "Dashboard → Review Queue",
        "Select Agent → Review Interface",
        "Code Analysis → Modifications",
        "Testing → Approval",
        "Deployment Monitoring"
      ]
    },
    {
      name: "Human Intervention Flow",
      persona: "Both",
      steps: [
        "Alert Received",
        "Navigate to Issue",
        "Review Context",
        "Override Decision",
        "Provide Feedback"
      ]
    }
  ],
  
  interaction_details: {
    transitions: "Smart animate for smooth flows",
    overlays: "For modals and tooltips",
    scroll_behavior: "Preserve scroll position",
    component_states: "Interactive components for all states"
  }
}
```

### 4. Design Tokens Export

```json
{
  "design_tokens": {
    "colors": {
      "primary": {
        "500": {
          "value": "#2196F3",
          "type": "color"
        }
      }
    },
    "typography": {
      "heading": {
        "h1": {
          "fontSize": "48px",
          "fontWeight": "700",
          "lineHeight": "1.2"
        }
      }
    },
    "spacing": {
      "md": {
        "value": "16px",
        "type": "spacing"
      }
    },
    "shadows": {
      "md": {
        "value": "0 3px 6px rgba(0,0,0,0.15)",
        "type": "boxShadow"
      }
    }
  }
}
```

### 5. Handoff Specifications

```typescript
interface DesignHandoff {
  deliverables: {
    figma_files: "View-only access with comments enabled",
    design_tokens: "JSON export for development",
    assets: "SVG icons, images in 1x, 2x, 3x",
    documentation: "Storybook integration specs"
  },
  
  developer_resources: {
    component_specs: "Detailed measurements and behaviors",
    interaction_videos: "Micro-interaction recordings",
    edge_cases: "Error states, empty states, loading",
    responsive_behavior: "Breakpoint-specific layouts"
  },
  
  collaboration: {
    design_reviews: "Weekly sync with development",
    feedback_loop: "Dev mode comments in Figma",
    version_control: "Branch strategy for design files",
    updates: "Change log for design updates"
  }
}
```

## Specific Figma Improvements & Additions

### 1. New Screens to Add

```typescript
const NEW_FIGMA_SCREENS = {
  // Workflow Designer Screens
  workflow_screens: [
    "Empty State - First Workflow",
    "Workflow Canvas - Complex Example",
    "Agent Discovery Wizard (4 steps)",
    "Node Configuration Panel",
    "Workflow Testing Interface",
    "Version History Modal"
  ],
  
  // Agent Studio Screens
  agent_screens: [
    "Conversational Agent Builder",
    "Example Annotation Interface",
    "Visual Rule Builder",
    "Agent Testing Sandbox",
    "Performance Metrics Dashboard",
    "A/B Testing Interface"
  ],
  
  // Review Center Screens
  review_screens: [
    "Review Queue - List View",
    "Review Queue - Kanban View",
    "Code Review Interface - Split Screen",
    "Inline Code Editing",
    "Security Analysis Report",
    "Approval Workflow"
  ],
  
  // Monitoring Screens
  monitoring_screens: [
    "Real-time Operations Dashboard",
    "Agent Performance Heatmap",
    "Cost Analysis Dashboard",
    "Alert Management Center",
    "Human Override Interface",
    "Feedback Collection Modal"
  ],
  
  // Collaboration Screens
  collaboration_screens: [
    "Shared Workspace View",
    "Technical Translation Interface",
    "Decision History Timeline",
    "Comment Thread Panel",
    "Handoff Package View",
    "Team Activity Feed"
  ]
};
```

### 2. Component Enhancements

```typescript
const COMPONENT_ENHANCEMENTS = {
  // Enhanced Existing Components
  improvements: {
    cards: "Add loading skeletons and hover states",
    buttons: "Add icon-only variants and split buttons",
    forms: "Add inline validation and smart suggestions",
    tables: "Add inline editing and bulk actions",
    charts: "Add interactive tooltips and drill-down"
  },
  
  // New Complex Components
  new_components: {
    workflow_node: {
      variants: ["AI Agent", "Human Task", "Decision", "Integration"],
      states: ["Default", "Selected", "Running", "Error", "Success"],
      features: ["Port indicators", "Status badge", "Progress ring"]
    },
    
    code_diff_viewer: {
      features: ["Side-by-side view", "Inline comments", "Line highlighting"],
      actions: ["Accept change", "Reject change", "Suggest edit"]
    },
    
    confidence_meter: {
      display: "Circular or linear progress",
      thresholds: "Color-coded ranges",
      labels: "Percentage and description"
    },
    
    timeline_component: {
      views: ["Hourly", "Daily", "Weekly", "Monthly"],
      events: ["Agent events", "User actions", "System events"],
      interactions: ["Zoom", "Filter", "Export"]
    }
  }
};
```

### 3. Design System Updates

```typescript
const DESIGN_SYSTEM_UPDATES = {
  // Dual-User Theming
  user_themes: {
    naive_user: {
      primary_color: "#9C27B0",
      mood: "Friendly and approachable",
      complexity: "Hidden by default",
      language: "Plain English",
      icons: "Friendly, rounded"
    },
    
    technical_user: {
      primary_color: "#00BCD4",
      mood: "Professional and efficient",
      complexity: "Full details visible",
      language: "Technical terminology",
      icons: "Sharp, precise"
    }
  },
  
  // Motion Design
  animations: {
    page_transitions: "Slide for linear flow, fade for context switch",
    loading_patterns: "Skeleton → content fade in",
    success_feedback: "Subtle scale + check mark",
    error_feedback: "Shake + red highlight",
    data_updates: "Smooth number transitions"
  },
  
  // Empty States
  empty_states: {
    first_time: "Welcome illustration + getting started guide",
    no_data: "Contextual message + action button",
    error: "Error illustration + retry option",
    searching: "No results found + suggestions"
  }
};
```

## Implementation Priorities

### Phase 1: Core Screens (Week 1)
1. Dashboard (both user types)
2. Workflow Designer Canvas
3. Basic Agent Builder
4. Review Queue

### Phase 2: Advanced Features (Week 2)
1. Agent Studio (complete)
2. Review Interface
3. Monitoring Dashboard
4. Collaboration Tools

### Phase 3: Polish & Optimization (Week 3)
1. Micro-interactions
2. Empty states
3. Error handling
4. Mobile responsive

This comprehensive frontend design provides:
- **Complete screen inventory** for all user journeys
- **Detailed component library** with variants and states
- **Figma-specific guidelines** for consistent implementation
- **Responsive and accessible** design considerations
- **Clear implementation priorities** for MVP development

The design supports both naive users and technical reviewers with appropriate complexity levels while maintaining a cohesive visual language throughout the application.