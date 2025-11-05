# UI Integration Mapping: Guidelines to Agents in Current Design

## Overview
This document maps the new Guidelines-to-Workflow-to-Agents specifications to our existing UI implementation, showing exactly where and how these features integrate with the current Figma designs and live application.

## Current UI Structure & Integration Points

### 1. Problem Discovery Page (Entry Point for Guidelines)
**Current Location**: `/src/components/agentic-qm/ProblemDiscoveryPage.tsx`
**Route**: `discover`
**User Flow Position**: First step for naive users

#### Current Features:
- Chat-based requirement capture
- AI-powered requirement extraction
- Progress tracking

#### 🔗 **NEW INTEGRATION: Guideline Input System**
```typescript
// Add to ProblemDiscoveryPage
interface GuidelineIntegration {
  // New panel alongside chat interface
  guideline_input_panel: {
    position: "right_sidebar",
    features: [
      "Guideline Templates",
      "Compliance Rule Builder",
      "Business Process Import",
      "Industry-Specific Guidelines"
    ]
  };
  
  // Enhanced AI conversation
  enhanced_ai_responses: {
    guideline_recognition: "I see you've mentioned GDPR compliance...",
    workflow_preview: "Based on this guideline, I'll create a 5-step workflow",
    agent_suggestions: "You'll need 3 agents for this process"
  };
}
```

**Visual Integration**:
- Add "Import Guidelines" button next to attachment icon
- Show guideline tags in requirement cards
- Display mini workflow preview as guidelines are recognized

### 2. Workflow Designer Page (Guidelines → Workflow Translation)
**Current Location**: `/src/components/agentic-qm/WorkflowDesignerPage.tsx`
**Route**: `workflow`
**User Flow Position**: Second step - visual workflow creation

#### Current Features:
- React Flow canvas
- Node palette
- Visual workflow builder

#### 🔗 **NEW INTEGRATION: Automated Workflow Generation**
```typescript
// Enhancement to WorkflowDesignerPage
interface WorkflowGenerationFromGuidelines {
  // New toolbar section
  guideline_toolbar: {
    position: "top_bar",
    actions: [
      "Generate from Guidelines",
      "Apply Compliance Template",
      "Suggest Missing Steps"
    ]
  };
  
  // Agent mapping overlay
  agent_mapping_panel: {
    position: "right_panel",
    shows: {
      available_agents: Agent[],
      missing_agents: MissingAgent[],
      confidence_scores: number[]
    }
  };
  
  // Visual indicators on nodes
  node_enhancements: {
    agent_status_badge: "✓ Agent Available" | "⚠️ Agent Missing" | "🔄 Creating",
    agent_preview_on_hover: AgentCapabilities,
    one_click_agent_creation: boolean
  };
}
```

**Visual Changes**:
1. **Node Badges**: Each workflow node shows agent availability
   - Green check: Agent exists and mapped
   - Yellow warning: Agent missing, creation needed
   - Blue spinner: Agent being generated

2. **Side Panel**: New "Agent Mapper" panel showing:
   - List of required agents for workflow
   - One-click creation for missing agents
   - Agent marketplace suggestions

### 3. Agent Generation Page (Missing Agent Creation)
**Current Location**: `/src/components/agentic-qm/AgentGenerationPage.tsx`
**Route**: `generate`
**User Flow Position**: Agent creation and customization

#### Current Features:
- Methodology selection (BDD, Agile, Waterfall)
- Code generation preview
- Testing interface

#### 🔗 **NEW INTEGRATION: Non-Technical Agent Creation Wizard**
```typescript
// Add new mode to AgentGenerationPage
interface NonTechnicalAgentCreation {
  creation_modes: {
    existing: "technical_mode",  // Current implementation
    new: "wizard_mode"           // New non-technical mode
  };
  
  wizard_mode_panels: {
    problem_description: {
      conversational_ui: true,
      example_upload: true,
      template_suggestions: true
    },
    
    visual_rule_builder: {
      drag_drop_components: Component[],
      if_then_logic: VisualLogic,
      test_with_examples: boolean
    },
    
    one_click_deployment: {
      test_mode: Button,
      pilot_mode: Button,
      production_mode: Button
    }
  };
}
```

**UI Additions**:
1. **Mode Toggle**: Switch between "Developer Mode" and "Business Mode"
2. **Wizard Steps**: 
   - Step 1: Describe Your Problem (conversational)
   - Step 2: Show Examples (drag & drop)
   - Step 3: Define Rules (visual builder)
   - Step 4: Test & Deploy (simplified metrics)

### 4. Technical Review Page (Agent Validation)
**Current Location**: `/src/components/agentic-qm/TechnicalReviewPage.tsx`
**Route**: `review`
**User Flow Position**: Technical validation and approval

#### Current Features:
- Code review interface
- Security scanning
- Performance metrics

#### 🔗 **NEW INTEGRATION: Business-Created Agent Review**
```typescript
interface BusinessAgentReview {
  review_queue_filters: {
    source: "technical_team" | "business_users",
    priority: "auto_generated" | "manually_created",
    risk_level: "high" | "medium" | "low"
  };
  
  simplified_review_for_business_agents: {
    auto_validation: SecurityCheck[],
    performance_benchmarks: AutomatedTest[],
    one_click_approval: boolean,
    feedback_to_creator: SimplifiedFeedback
  };
}
```

### 5. Human Control Dashboard (Guideline Enforcement)
**Current Location**: `/src/components/agentic-qm/HumanControlDashboard.tsx`
**Route**: `control`
**User Flow Position**: Runtime monitoring and intervention

#### 🔗 **NEW INTEGRATION: Guideline Compliance Monitoring**
```typescript
interface GuidelineComplianceMonitoring {
  compliance_dashboard: {
    guideline_adherence_rate: Percentage,
    violation_alerts: Alert[],
    real_time_interventions: Intervention[]
  };
  
  guideline_override_controls: {
    temporary_bypass: Authorization,
    permanent_exception: ApprovalWorkflow,
    audit_trail: ComplianceLog
  };
}
```

## Visual Flow Integration

### Complete User Journey with New Features

```mermaid
graph LR
    A[Problem Discovery] -->|Guidelines Input| B[Auto-Generated Workflow]
    B -->|Missing Agents Detected| C[Agent Creation Wizard]
    C -->|Business User Creates| D[Auto-Validation]
    D -->|Technical Review| E[Deployment]
    E -->|Runtime| F[Guideline Monitoring]
    
    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style D fill:#e8f5e9
    style E fill:#fff9c4
    style F fill:#fce4ec
```

## Specific UI Component Additions

### 1. Navigation Sidebar Enhancement
**File**: `/src/components/navigation/NavigationSidebar.tsx`

Add new navigation items:
```typescript
const additionalNavItems = [
  {
    route: 'guidelines',
    label: 'Guideline Manager',
    icon: Book,
    roles: ['NAIVE_USER', 'ADMIN'],
    description: 'Manage business guidelines and rules'
  },
  {
    route: 'agent-marketplace',
    label: 'Agent Marketplace',
    icon: Store,
    roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Browse and install pre-built agents'
  }
];
```

### 2. New Guideline Input Component
**Location**: Add to Problem Discovery Page

```typescript
// New component to add
const GuidelineInputPanel = () => {
  return (
    <Card className="guideline-panel">
      <CardHeader>
        <CardTitle>Business Guidelines</CardTitle>
        <Button variant="outline" size="sm">
          <Upload className="h-4 w-4 mr-2" />
          Import Guidelines
        </Button>
      </CardHeader>
      <CardContent>
        {/* Guideline templates */}
        <div className="guideline-templates">
          <Badge>GDPR Compliance</Badge>
          <Badge>HIPAA Rules</Badge>
          <Badge>SOC 2 Requirements</Badge>
        </div>
        
        {/* Custom guideline input */}
        <Textarea 
          placeholder="Enter your business rules..."
          className="mt-4"
        />
        
        {/* AI suggestions */}
        <div className="ai-suggestions mt-4">
          <p className="text-sm text-muted-foreground">
            AI detected: Response time SLA requirement
          </p>
          <Button size="sm" variant="ghost">
            Apply Template →
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
```

### 3. Agent Mapping Overlay for Workflow Designer
**Location**: Add to Workflow Designer Page

```typescript
const AgentMappingPanel = ({ workflow }) => {
  const { requiredAgents, missingAgents } = analyzeWorkflow(workflow);
  
  return (
    <Card className="agent-mapping-panel">
      <CardHeader>
        <CardTitle>Required Agents</CardTitle>
        <Badge variant="outline">
          {requiredAgents.length - missingAgents.length}/{requiredAgents.length} Available
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="agent-list">
          {requiredAgents.map(agent => (
            <div key={agent.id} className="agent-item">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {agent.available ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                  )}
                  <span>{agent.name}</span>
                </div>
                {!agent.available && (
                  <Button size="sm" variant="outline">
                    Create Agent
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {missingAgents.length > 0 && (
          <div className="mt-4">
            <Button className="w-full">
              <Zap className="h-4 w-4 mr-2" />
              Create All Missing Agents
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
```

### 4. Non-Technical Agent Creation Wizard
**Location**: New mode in Agent Generation Page

```typescript
const AgentCreationWizard = () => {
  const [step, setStep] = useState(1);
  
  return (
    <div className="agent-wizard">
      {/* Step indicator */}
      <div className="flex items-center justify-between mb-8">
        {['Describe', 'Examples', 'Rules', 'Test'].map((label, i) => (
          <div 
            key={i}
            className={`step ${i + 1 <= step ? 'active' : ''}`}
          >
            <div className="step-number">{i + 1}</div>
            <div className="step-label">{label}</div>
          </div>
        ))}
      </div>
      
      {/* Step content */}
      {step === 1 && <ProblemDescriptionStep />}
      {step === 2 && <ExampleUploadStep />}
      {step === 3 && <VisualRuleBuilder />}
      {step === 4 && <TestingDashboard />}
      
      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          onClick={() => setStep(Math.max(1, step - 1))}
        >
          Back
        </Button>
        <Button 
          onClick={() => setStep(Math.min(4, step + 1))}
        >
          {step === 4 ? 'Deploy Agent' : 'Next'}
        </Button>
      </div>
    </div>
  );
};
```

## Database Schema Extensions

```sql
-- New tables to support guideline-to-agent mapping
CREATE TABLE guidelines (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  description TEXT,
  category VARCHAR(50),
  compliance_framework VARCHAR(100),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP
);

CREATE TABLE workflow_guidelines (
  workflow_id UUID REFERENCES workflows(id),
  guideline_id UUID REFERENCES guidelines(id),
  PRIMARY KEY (workflow_id, guideline_id)
);

CREATE TABLE agent_mappings (
  id UUID PRIMARY KEY,
  workflow_step_id UUID REFERENCES workflow_steps(id),
  agent_id UUID REFERENCES agents(id),
  confidence_score DECIMAL(3,2),
  is_missing BOOLEAN DEFAULT FALSE,
  creation_method VARCHAR(50) -- 'technical' | 'wizard' | 'marketplace'
);

CREATE TABLE agent_templates (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  category VARCHAR(100),
  base_capabilities JSON,
  customization_schema JSON,
  difficulty_level VARCHAR(20) -- 'beginner' | 'intermediate' | 'advanced'
);
```

## Implementation Priority

### Phase 1: Foundation (Weeks 1-2)
1. ✅ Add guideline input to Problem Discovery
2. ✅ Show agent availability in Workflow Designer
3. ✅ Add "Create Missing Agent" buttons

### Phase 2: Wizard Creation (Weeks 3-4)
1. 🔄 Implement non-technical agent creation wizard
2. 🔄 Add example-based training interface
3. 🔄 Create visual rule builder

### Phase 3: Integration (Weeks 5-6)
1. ⏳ Connect guideline → workflow generation
2. ⏳ Implement agent marketplace
3. ⏳ Add compliance monitoring dashboard

### Phase 4: Polish (Week 7-8)
1. ⏳ Enhance AI assistance in wizard
2. ⏳ Add performance optimization
3. ⏳ Complete end-to-end testing

## Success Metrics in UI

### Display these metrics in the UI:
1. **Problem Discovery Page**: "Guidelines processed: 15, Workflows generated: 3"
2. **Workflow Designer**: "Agent coverage: 80%, Missing agents: 2"
3. **Agent Generation**: "Time to create: 12 minutes, Success rate: 95%"
4. **Dashboard**: "Guideline compliance: 98%, Interventions today: 3"

## Conclusion

The new Guidelines-to-Agents specifications integrate seamlessly with our existing UI through:
1. **Minimal disruption** - Additions enhance rather than replace current features
2. **Progressive disclosure** - Advanced features hidden behind "Business Mode" toggle
3. **Consistent design** - Uses existing Figma component library
4. **Clear user journey** - Natural flow from guidelines → workflows → agents → deployment

All new features maintain the Amazon-like polish and professional aesthetic while making the platform accessible to non-technical users.