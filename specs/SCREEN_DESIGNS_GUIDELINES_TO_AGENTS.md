# Detailed Screen Specifications: Guidelines to Agents UI Components

## Overview
This document provides detailed screen-by-screen specifications for implementing the Guidelines-to-Workflow-to-Agents features in our existing UI, following our established Figma design system.

---

## 1. Enhanced Problem Discovery Page

### 1.1 Guideline Input Panel (New Component)

**Location**: Right sidebar of Problem Discovery Page  
**Dimensions**: 400px width, full height  
**Background**: `bg-card/50` with `backdrop-blur-sm`

#### Visual Mockup
```
┌─────────────────────────────────────────────────┐
│ 📋 Business Guidelines              [Import ↓]  │
├─────────────────────────────────────────────────┤
│                                                 │
│ Quick Templates:                               │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│ │ GDPR     │ │ HIPAA    │ │ SOC 2    │       │
│ │ ✓ Ready  │ │ ✓ Ready  │ │ ✓ Ready  │       │
│ └──────────┘ └──────────┘ └──────────┘       │
│                                                 │
│ ┌─────────────────────────────────────┐       │
│ │ Enter your business rules...         │       │
│ │                                       │       │
│ │ Example: "All invoices must be       │       │
│ │ approved within 24 hours"            │       │
│ └─────────────────────────────────────┘       │
│                                                 │
│ 🤖 AI Detected:                               │
│ ┌─────────────────────────────────────┐       │
│ │ ⚡ SLA Requirement                   │       │
│ │ "24-hour approval timeline"          │       │
│ │                                       │       │
│ │ This will create:                    │       │
│ │ • 4 workflow steps                   │       │
│ │ • 2 required agents                  │       │
│ │                                       │       │
│ │ [Apply Template →]                   │       │
│ └─────────────────────────────────────┘       │
│                                                 │
│ Active Guidelines (3):                         │
│ ┌─────────────────────────────────────┐       │
│ │ ✓ Invoice approval SLA     [Edit]   │       │
│ │ ✓ GDPR compliance          [Edit]   │       │
│ │ ✓ Quality threshold 95%    [Edit]   │       │
│ └─────────────────────────────────────┘       │
└─────────────────────────────────────────────────┘
```

#### Component Specifications
```typescript
interface GuidelineInputPanel {
  // Header Section
  header: {
    title: "Business Guidelines";
    icon: "clipboard-list";
    action_button: {
      label: "Import";
      icon: "download";
      onClick: () => void; // Opens file picker or URL import
    };
  };
  
  // Template Gallery
  template_section: {
    layout: "grid";
    columns: 3;
    templates: Template[];
    template_card: {
      height: "80px";
      padding: "12px";
      border: "1px solid border";
      hover_effect: "shadow-md transform scale(1.02)";
      status_indicator: "checkmark" | "lock" | "beta";
    };
  };
  
  // Input Area
  input_section: {
    component: "Textarea";
    placeholder: "Enter your business rules, compliance requirements, or quality standards...";
    min_height: "120px";
    auto_expand: true;
    max_height: "300px";
    helper_text: "Use natural language - our AI will understand";
  };
  
  // AI Detection Card
  ai_detection: {
    visible_when: "text_entered";
    animation: "slide_in_from_bottom";
    card_style: {
      background: "gradient(blue-500/10, purple-500/10)";
      border: "1px solid primary/20";
      padding: "16px";
    };
    content: {
      detected_type: string;
      key_phrase: string;
      workflow_preview: {
        step_count: number;
        agent_count: number;
      };
      action_button: "Apply Template";
    };
  };
  
  // Active Guidelines List
  active_guidelines: {
    max_items_shown: 5;
    expandable: true;
    item_actions: ["edit", "delete", "duplicate"];
    item_status: "active" | "draft" | "archived";
  };
}
```

### 1.2 Workflow Preview Popover (New Component)

**Trigger**: Hover or click on "This will create X workflow steps"  
**Position**: Floating overlay centered on screen  
**Size**: 600px × 400px

#### Visual Mockup
```
┌──────────────────────────────────────────────┐
│ Workflow Preview                        [X] │
├──────────────────────────────────────────────┤
│                                              │
│  [Start] → [PII Check] → [Sanitize] →       │
│             ↓                                │
│          [Review?]                           │
│             ↓                                │
│         [Process] → [End]                    │
│                                              │
│ Required Agents:                            │
│ ┌────────────────────────────────────┐      │
│ │ ✓ PII Detection Agent (Available)  │      │
│ │ ⚠️ Data Sanitizer (Missing)        │      │
│ └────────────────────────────────────┘      │
│                                              │
│ [Create Workflow] [Customize]                │
└──────────────────────────────────────────────┘
```

---

## 2. Enhanced Workflow Designer Page

### 2.1 Agent Mapping Sidebar (New Component)

**Location**: Right panel, replaces properties panel when workflow selected  
**Width**: 360px  
**Behavior**: Auto-opens when workflow has missing agents

#### Visual Mockup
```
┌────────────────────────────────────────────┐
│ 🤖 Agent Requirements                     │
├────────────────────────────────────────────┤
│                                            │
│ Coverage: ████████░░ 80%                  │
│ 4 of 5 agents available                   │
│                                            │
│ Required Agents:                          │
│                                            │
│ ┌──────────────────────────────────┐      │
│ │ ✓ Ticket Classifier              │      │
│ │   Status: Ready                  │      │
│ │   Confidence: 95%                │      │
│ │   [View Details]                 │      │
│ └──────────────────────────────────┘      │
│                                            │
│ ┌──────────────────────────────────┐      │
│ │ ✓ Auto Responder                 │      │
│ │   Status: Ready                  │      │
│ │   Confidence: 88%                │      │
│ │   [View Details]                 │      │
│ └──────────────────────────────────┘      │
│                                            │
│ ┌──────────────────────────────────┐      │
│ │ ⚠️ Fraud Detector                │      │
│ │   Status: Missing                │      │
│ │   Required for: Step 3           │      │
│ │   [Create Agent →]               │      │
│ └──────────────────────────────────┘      │
│                                            │
│ Suggested from Marketplace:               │
│ ┌──────────────────────────────────┐      │
│ │ 🏪 Generic Fraud Detection v2.1  │      │
│ │   ⭐⭐⭐⭐⭐ (4.8) 1.2k installs    │      │
│ │   Match: 78%                     │      │
│ │   [Install] [Preview]            │      │
│ └──────────────────────────────────┘      │
│                                            │
│ [Create All Missing] [Browse More]        │
└────────────────────────────────────────────┘
```

#### Component Specifications
```typescript
interface AgentMappingSidebar {
  header: {
    title: "Agent Requirements";
    icon: "robot";
    close_button: boolean;
  };
  
  coverage_meter: {
    type: "progress_bar";
    color_scheme: {
      0_50: "red";
      50_80: "yellow";
      80_100: "green";
    };
    label: "X of Y agents available";
    animated: true;
  };
  
  agent_list: {
    sections: ["available", "missing", "suggested"];
    
    agent_card: {
      layout: "vertical";
      elements: {
        status_icon: "check" | "warning" | "error";
        title: string;
        status_label: "Ready" | "Missing" | "Creating";
        confidence_score?: number;
        mapped_to_step?: string;
        actions: Button[];
      };
      
      expandable: true;
      expanded_content: {
        capabilities: string[];
        requirements: string[];
        estimated_creation_time: string;
      };
    };
  };
  
  marketplace_suggestions: {
    enabled: boolean;
    max_suggestions: 3;
    sort_by: "relevance" | "popularity" | "rating";
    
    suggestion_card: {
      marketplace_icon: true;
      rating_display: "stars";
      install_count: number;
      match_percentage: number;
      preview_on_hover: true;
    };
  };
  
  bulk_actions: {
    create_all_missing: {
      style: "primary";
      estimated_time: "~15 minutes";
    };
    browse_marketplace: {
      style: "outline";
      opens: "marketplace_modal";
    };
  };
}
```

### 2.2 Node Agent Status Badges (Enhancement)

**Location**: On each workflow node  
**Position**: Top-right corner of node  
**Size**: 24px × 24px

#### Visual States
```
Available Agent:     [✓] Green circle with checkmark
Missing Agent:       [!] Yellow triangle with exclamation
Creating Agent:      [⟲] Blue circle with spinner
Error:              [✗] Red circle with X
Multiple Agents:    [2] Number badge
```

---

## 3. Agent Creation Wizard (New Mode)

### 3.1 Mode Toggle (Enhancement)

**Location**: Top of Agent Generation Page  
**Style**: Segmented control

#### Visual Mockup
```
┌─────────────────────────────────────────┐
│ Creation Mode:                          │
│ ┌─────────────┬─────────────┐          │
│ │ Business 👔 │ Developer 💻 │          │
│ └─────────────┴─────────────┘          │
└─────────────────────────────────────────┘
```

### 3.2 Business Mode - Step 1: Problem Description

**Layout**: Center-aligned wizard  
**Width**: 800px max  
**Progress**: Step indicator at top

#### Visual Mockup
```
┌──────────────────────────────────────────────────┐
│     Step 1 of 4: Describe Your Problem          │
│                                                  │
│     ○───────○───────○───────○                   │
│     ●       ○       ○       ○                   │
│  Describe  Examples  Rules   Test               │
│                                                  │
├──────────────────────────────────────────────────┤
│                                                  │
│  💬 Let's create your AI agent!                 │
│                                                  │
│  What problem are you trying to solve?          │
│  ┌────────────────────────────────────┐         │
│  │ I need to automatically extract     │         │
│  │ invoice numbers and dates from      │         │
│  │ PDF documents we receive...         │         │
│  └────────────────────────────────────┘         │
│                                                  │
│  🤖 I understand! You need a document           │
│     extraction agent. Let me ask a few          │
│     questions:                                  │
│                                                  │
│  What format are these invoices in?             │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐              │
│  │ PDF │ │Word │ │Image│ │Email│              │
│  │  ✓  │ │     │ │     │ │     │              │
│  └─────┘ └─────┘ └─────┘ └─────┘              │
│                                                  │
│  How many invoices do you process daily?        │
│  ○ 1-10  ● 10-100  ○ 100-1000  ○ 1000+        │
│                                                  │
│  What should happen after extraction?           │
│  ┌────────────────────────────────────┐         │
│  │ Save to spreadsheet for accounting  │         │
│  └────────────────────────────────────┘         │
│                                                  │
│           [Back] [Continue →]                    │
└──────────────────────────────────────────────────┘
```

### 3.3 Business Mode - Step 2: Provide Examples

#### Visual Mockup
```
┌──────────────────────────────────────────────────┐
│     Step 2 of 4: Show Me Examples               │
│                                                  │
│     ●───────●───────○───────○                   │
│     ●       ●       ○       ○                   │
│                                                  │
├──────────────────────────────────────────────────┤
│                                                  │
│  📎 Upload Example Documents                    │
│                                                  │
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐              │
│  │                                │              │
│  │    Drag & drop files here      │              │
│  │           or browse             │              │
│  │                                │              │
│  │    [Choose Files]              │              │
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘              │
│                                                  │
│  Uploaded Examples (3):                         │
│                                                  │
│  ┌────────────────────────────────────┐         │
│  │ 📄 invoice_001.pdf                 │         │
│  │                                    │         │
│  │ Show me what to extract:          │         │
│  │ ┌──────────────────────┐          │         │
│  │ │ [PDF Preview Area]   │          │         │
│  │ │                      │          │         │
│  │ │  Invoice #: INV-2024 │← Click   │         │
│  │ │  Date: 01/15/2024    │← Click   │         │
│  │ └──────────────────────┘          │         │
│  │                                    │         │
│  │ Tagged items:                     │         │
│  │ • Invoice Number: INV-2024-001    │         │
│  │ • Date: January 15, 2024          │         │
│  └────────────────────────────────────┘         │
│                                                  │
│  ✨ Pattern Detected!                           │
│  I can see the invoice numbers follow           │
│  the pattern: INV-YYYY-NNN                     │
│                                                  │
│           [Back] [Continue →]                    │
└──────────────────────────────────────────────────┘
```

### 3.4 Business Mode - Step 3: Define Rules (Visual Builder)

#### Visual Mockup
```
┌──────────────────────────────────────────────────┐
│     Step 3 of 4: Define Your Rules              │
│                                                  │
│     ●───────●───────●───────○                   │
│                                                  │
├──────────────────────────────────────────────────┤
│                                                  │
│  🔧 Visual Rule Builder                         │
│                                                  │
│  ┌────────────────────────────────────┐         │
│  │ IF document contains                │         │
│  │    ┌─────────────────┐             │         │
│  │    │ "Invoice"       │             │         │
│  │    └─────────────────┘             │         │
│  │ THEN look for                      │         │
│  │    ┌─────────────────┐             │         │
│  │    │ Pattern: INV-*  │             │         │
│  │    └─────────────────┘             │         │
│  │ AND extract                        │         │
│  │    ┌─────────────────┐             │         │
│  │    │ Next 10 chars   │             │         │
│  │    └─────────────────┘             │         │
│  └────────────────────────────────────┘         │
│                                                  │
│  + Add Another Rule                             │
│                                                  │
│  Validation Rules:                              │
│  ☑ Invoice number must start with "INV"         │
│  ☑ Date must be within last 90 days            │
│  ☐ Amount must be positive number              │
│                                                  │
│  Error Handling:                                │
│  ○ Skip and log error                          │
│  ● Flag for human review                       │
│  ○ Use default value                           │
│                                                  │
│           [Back] [Continue →]                    │
└──────────────────────────────────────────────────┘
```

### 3.5 Business Mode - Step 4: Test & Deploy

#### Visual Mockup
```
┌──────────────────────────────────────────────────┐
│     Step 4 of 4: Test Your Agent                │
│                                                  │
│     ●───────●───────●───────●                   │
│                                                  │
├──────────────────────────────────────────────────┤
│                                                  │
│  🧪 Test Results                                │
│                                                  │
│  ┌────────────────────────────────────┐         │
│  │ Success Rate: ████████░░ 85%       │         │
│  │ 17 of 20 documents processed       │         │
│  └────────────────────────────────────┘         │
│                                                  │
│  ✅ Successful Extractions (17)                 │
│  ⚠️ Needs Review (3)                            │
│                                                  │
│  Common Issues Found:                           │
│  • 2 invoices had non-standard format          │
│  • 1 invoice number was handwritten            │
│                                                  │
│  📊 Performance Metrics                         │
│  ┌────────────────────────────────────┐         │
│  │ Accuracy:    ████████░░ 85%       │         │
│  │ Speed:       ~2 sec/document      │         │
│  │ Confidence:  ███████░░░ 72%       │         │
│  └────────────────────────────────────┘         │
│                                                  │
│  AI Suggestions:                                │
│  💡 Add more examples of handwritten            │
│     invoices to improve accuracy               │
│                                                  │
│  Ready to Deploy?                               │
│                                                  │
│  ┌─────────────────────────────┐               │
│  │ 🧪 Test Mode                 │               │
│  │ Try with sample data first   │               │
│  │         [Deploy]             │               │
│  └─────────────────────────────┘               │
│                                                  │
│  ┌─────────────────────────────┐               │
│  │ 🚀 Production Mode           │               │
│  │ Process all real documents   │               │
│  │    [Request Approval]        │               │
│  └─────────────────────────────┘               │
│                                                  │
│           [Back] [Save Draft]                    │
└──────────────────────────────────────────────────┘
```

---

## 4. Guideline Compliance Dashboard (New Section)

### 4.1 Human Control Dashboard Enhancement

**Location**: New tab in Human Control Dashboard  
**Title**: "Guideline Compliance"

#### Visual Mockup
```
┌──────────────────────────────────────────────────┐
│ Guideline Compliance Overview                   │
├──────────────────────────────────────────────────┤
│                                                  │
│ Overall Compliance: ████████░░ 94%              │
│                                                  │
│ ┌─────────────┬─────────────┬─────────────┐    │
│ │ Active      │ Violations  │ Overrides   │    │
│ │ Guidelines  │ Today       │ This Week   │    │
│ │     23      │     7       │     2       │    │
│ └─────────────┴─────────────┴─────────────┘    │
│                                                  │
│ Real-time Violations:                           │
│ ┌────────────────────────────────────────┐      │
│ │ ⚠️ HIGH: GDPR Violation                │      │
│ │ PII detected without consent flag      │      │
│ │ Workflow: Customer Onboarding          │      │
│ │ Time: 2 min ago                        │      │
│ │ [Intervene] [Override] [Details]       │      │
│ └────────────────────────────────────────┘      │
│                                                  │
│ ┌────────────────────────────────────────┐      │
│ │ ⚠️ MEDIUM: SLA Breach Risk             │      │
│ │ Ticket approaching 2-hour limit        │      │
│ │ Workflow: Support Ticket Router        │      │
│ │ Time to breach: 12 minutes             │      │
│ │ [Escalate] [Extend] [Details]          │      │
│ └────────────────────────────────────────┘      │
│                                                  │
│ Guideline Performance (Last 7 Days):            │
│ ┌────────────────────────────────────────┐      │
│ │ [Line chart showing compliance trend]  │      │
│ └────────────────────────────────────────┘      │
└──────────────────────────────────────────────────┘
```

---

## 5. Agent Marketplace Modal (New Component)

**Trigger**: "Browse Marketplace" button  
**Type**: Full-screen modal with sidebar  
**Background**: Overlay with blur

#### Visual Mockup
```
┌──────────────────────────────────────────────────┐
│ 🏪 Agent Marketplace                      [X]   │
├──────────────────────────────────────────────────┤
│                                                  │
│ ┌──────────┬────────────────────────────┐       │
│ │ Filters  │  Search: [___________] 🔍  │       │
│ │          │                            │       │
│ │ Category │  Featured Agents           │       │
│ │ ☑ Data   │                            │       │
│ │ ☑ ML     │ ┌──────────┐ ┌──────────┐ │       │
│ │ ☐ NLP    │ │ Invoice  │ │ Fraud    │ │       │
│ │          │ │ Extract  │ │ Detect   │ │       │
│ │ Rating   │ │ ⭐⭐⭐⭐⭐  │ │ ⭐⭐⭐⭐    │ │       │
│ │ ⭐⭐⭐⭐+   │ │ 2.3k     │ │ 1.8k     │ │       │
│ │          │ │ [Install]│ │ [Install]│ │       │
│ │ Price    │ └──────────┘ └──────────┘ │       │
│ │ ○ Free   │                            │       │
│ │ ○ Paid   │ Browse by Category          │       │
│ │          │                            │       │
│ │ Compat.  │ ▼ Document Processing (45) │       │
│ │ ☑ Your   │ ▼ Data Validation (32)     │       │
│ │   System │ ▼ Communication (28)       │       │
│ └──────────┴────────────────────────────┘       │
│                                                  │
│ [Previous]  Page 1 of 12  [Next]                │
└──────────────────────────────────────────────────┘
```

---

## Component Library Extensions

### New Components to Add
```typescript
// Add to component library
export const GuidelineComponents = {
  GuidelineInputPanel,
  WorkflowPreviewPopover,
  AgentMappingSidebar,
  AgentStatusBadge,
  BusinessModeWizard,
  ProblemDescriptionStep,
  ExampleUploadStep,
  VisualRuleBuilder,
  TestDeployStep,
  GuidelineComplianceDashboard,
  AgentMarketplaceModal
};
```

### Color Scheme Additions
```css
/* Guideline-specific colors */
--guideline-primary: #3B82F6;
--guideline-success: #10B981;
--guideline-warning: #F59E0B;
--guideline-error: #EF4444;
--agent-available: #10B981;
--agent-missing: #F59E0B;
--agent-creating: #3B82F6;
--marketplace-featured: #8B5CF6;
```

### Animation Specifications
```css
/* New animations */
@keyframes slideInFromRight {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes pulseWarning {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
}

@keyframes shimmerLoading {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

---

## Responsive Design Considerations

### Mobile/Tablet Adaptations
- Guideline panel becomes full-screen drawer on mobile
- Wizard steps stack vertically on tablets
- Agent cards become single column on mobile
- Visual rule builder uses simplified interface on touch devices

### Accessibility Requirements
- All interactive elements keyboard accessible
- ARIA labels for all icons and status indicators
- Screen reader announcements for status changes
- High contrast mode support
- Focus indicators on all interactive elements

---

## Implementation Notes

### State Management
```typescript
// New Redux/Context states needed
interface GuidelineState {
  activeGuidelines: Guideline[];
  workflowMappings: WorkflowMapping[];
  agentRequirements: AgentRequirement[];
  creationWizardState: WizardState;
  marketplaceCache: MarketplaceItem[];
}
```

### API Endpoints Required
```typescript
// New API endpoints
POST   /api/guidelines/parse
POST   /api/guidelines/to-workflow
GET    /api/agents/check-availability
POST   /api/agents/create-from-wizard
GET    /api/marketplace/search
POST   /api/marketplace/install
GET    /api/compliance/violations
POST   /api/compliance/override
```

### Performance Considerations
- Lazy load marketplace items (virtualized scrolling)
- Cache guideline parsing results
- Debounce AI detection in input fields
- Progressive loading for PDF previews
- WebSocket for real-time compliance alerts

---

## Success Metrics Display

### KPIs to Show in UI
1. **Guideline Coverage**: "23 of 25 guidelines automated (92%)"
2. **Agent Success Rate**: "Created 45 agents, 42 working perfectly (93%)"
3. **Time Saved**: "Average agent creation: 12 minutes (vs 2 days manual)"
4. **Compliance Score**: "98% guideline adherence this week"

---

## User Onboarding Flow

### First-Time User Experience
1. **Welcome Modal**: "Let's create your first AI agent in 3 easy steps!"
2. **Interactive Tutorial**: Highlights each new component with tooltips
3. **Sample Guideline**: Pre-filled example to demonstrate the flow
4. **Success Celebration**: Confetti animation on first agent deployment

This detailed specification ensures that designers and developers have all the information needed to implement the Guidelines-to-Agents features while maintaining consistency with the existing Figma design system and Amazon-like polish.