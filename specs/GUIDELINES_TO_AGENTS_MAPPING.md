# Guidelines to Workflow to AI Agents Mapping Specification

## Overview
This document defines how business guidelines translate into workflow steps, which AI agents are mapped to each workflow item, and how non-technical users can develop missing AI agents through the platform.

## 1. Guidelines to Workflow Transformation

### 1.1 Guideline Capture Process
```mermaid
flowchart TD
    A[Business Guidelines Input] --> B[NLP Requirement Parser]
    B --> C[Guideline Categorization]
    C --> D[Workflow Step Generation]
    D --> E[Agent Requirement Identification]
    E --> F[Agent Mapping/Creation]
```

### 1.2 Guideline Categories and Workflow Mapping

#### Compliance Guidelines
**Input Example**: "All customer data must be reviewed for PII before processing"
**Workflow Steps Generated**:
1. Data Ingestion Node
2. PII Detection Agent Node
3. Data Sanitization Node
4. Human Review Gate (if PII found)
5. Processing Node

**Agents Required**:
- `pii-detection-agent`: Scans for personal identifiable information
- `data-sanitization-agent`: Removes or masks sensitive data
- `compliance-validation-agent`: Ensures data meets regulatory requirements

#### Quality Guidelines
**Input Example**: "All medical images must achieve 95% accuracy in diagnosis"
**Workflow Steps Generated**:
1. Image Input Node
2. Pre-processing Node (quality check)
3. Primary Diagnosis Agent Node
4. Secondary Validation Agent Node
5. Confidence Threshold Gate
6. Human Expert Review (if < 95% confidence)

**Agents Required**:
- `image-quality-checker`: Validates image quality and format
- `medical-diagnosis-agent`: Primary diagnostic AI model
- `confidence-calculator-agent`: Calculates and validates confidence scores
- `expert-routing-agent`: Routes to appropriate specialist based on findings

#### Business Process Guidelines
**Input Example**: "Customer support tickets must be responded to within 2 hours"
**Workflow Steps Generated**:
1. Ticket Ingestion Node
2. Priority Classification Agent Node
3. Auto-Response Agent Node
4. Routing Agent Node
5. SLA Monitor Node
6. Escalation Trigger Node

**Agents Required**:
- `ticket-classifier-agent`: Categorizes and prioritizes tickets
- `auto-responder-agent`: Generates initial responses
- `smart-routing-agent`: Routes to appropriate department/person
- `sla-monitor-agent`: Tracks response time compliance

## 2. Workflow to Agent Mapping

### 2.1 Agent Mapping Structure
```typescript
interface WorkflowAgentMapping {
  workflow_id: string;
  workflow_name: string;
  workflow_steps: WorkflowStep[];
  agent_mappings: AgentMapping[];
  missing_agents: MissingAgent[];
}

interface WorkflowStep {
  step_id: string;
  step_name: string;
  step_type: StepType;
  required_capabilities: Capability[];
  assigned_agents: Agent[];
}

interface AgentMapping {
  step_id: string;
  agent_id: string;
  agent_name: string;
  agent_type: AgentType;
  confidence_score: number;
  alternatives: AlternativeAgent[];
}

interface MissingAgent {
  step_id: string;
  required_capabilities: Capability[];
  suggested_template: string;
  creation_wizard_url: string;
}
```

### 2.2 Pre-built Agent Library

#### Available Agent Categories
1. **Data Processing Agents**
   - Text Extraction Agent
   - Data Validation Agent
   - Format Conversion Agent
   - Data Enrichment Agent

2. **Analysis Agents**
   - Sentiment Analysis Agent
   - Pattern Recognition Agent
   - Anomaly Detection Agent
   - Trend Analysis Agent

3. **Decision Agents**
   - Rule-Based Decision Agent
   - ML Classification Agent
   - Risk Assessment Agent
   - Prioritization Agent

4. **Integration Agents**
   - API Connector Agent
   - Database Query Agent
   - File System Agent
   - Messaging Agent

5. **Human Interface Agents**
   - Notification Agent
   - Approval Request Agent
   - Feedback Collection Agent
   - Report Generation Agent

### 2.3 Agent Selection Algorithm
```python
def select_agent_for_step(workflow_step, agent_library):
    """
    Matches workflow steps to appropriate agents
    """
    matched_agents = []
    
    # Extract requirements from step
    required_capabilities = workflow_step.required_capabilities
    input_type = workflow_step.input_type
    output_type = workflow_step.output_type
    
    # Search agent library
    for agent in agent_library:
        match_score = calculate_match_score(
            agent.capabilities,
            required_capabilities,
            input_type,
            output_type
        )
        
        if match_score > 0.7:  # 70% match threshold
            matched_agents.append({
                'agent': agent,
                'score': match_score
            })
    
    # Sort by match score
    matched_agents.sort(key=lambda x: x['score'], reverse=True)
    
    if matched_agents:
        return matched_agents[0]['agent']
    else:
        return create_missing_agent_spec(workflow_step)
```

## 3. Non-Technical User Agent Development

### 3.1 Missing Agent Detection
When a workflow step requires capabilities not available in existing agents:

```typescript
interface MissingAgentDetection {
  detection_trigger: DetectionTrigger;
  capability_gap_analysis: GapAnalysis;
  suggested_solutions: Solution[];
  creation_wizard: CreationWizard;
}

enum DetectionTrigger {
  NO_MATCHING_AGENT = "no_matching_agent",
  LOW_CONFIDENCE_MATCH = "low_confidence_match",
  USER_REQUESTED = "user_requested",
  PERFORMANCE_ISSUE = "performance_issue"
}
```

### 3.2 Agent Creation Wizard for Non-Technical Users

#### Step 1: Problem Description
```typescript
interface ProblemDescriptionWizard {
  prompts: [
    "What problem are you trying to solve?",
    "What type of data will this agent work with?",
    "What should the agent produce as output?",
    "How will you know if the agent is successful?"
  ];
  
  example_responses: {
    problem: "I need to extract invoice numbers from PDF documents",
    input_data: "PDF files containing invoices",
    output: "A list of invoice numbers and dates",
    success_criteria: "95% accuracy in extraction"
  };
}
```

#### Step 2: Template Selection
```typescript
interface TemplateSelection {
  suggested_templates: Template[];
  comparison_view: ComparisonView;
  customization_options: CustomizationOption[];
}

const EXTRACTION_TEMPLATE = {
  name: "Document Extraction Agent",
  description: "Extracts specific information from documents",
  base_capabilities: [
    "PDF parsing",
    "Text extraction",
    "Pattern matching",
    "Data validation"
  ],
  customizable_fields: [
    {
      field: "extraction_patterns",
      description: "What patterns to look for",
      input_type: "example_based",
      wizard_prompt: "Show me examples of what you want to extract"
    },
    {
      field: "validation_rules",
      description: "How to validate extracted data",
      input_type: "rule_builder",
      wizard_prompt: "Define rules for valid data"
    }
  ]
};
```

#### Step 3: Example-Based Training
```typescript
interface ExampleBasedTraining {
  upload_interface: {
    accepted_formats: string[];
    batch_upload: boolean;
    annotation_tools: AnnotationTool[];
  };
  
  training_process: {
    example_collection: ExampleCollection;
    pattern_recognition: PatternRecognition;
    validation_testing: ValidationTesting;
    iterative_refinement: IterativeRefinement;
  };
}

// Non-technical user provides examples
const USER_EXAMPLES = [
  {
    input_file: "invoice_001.pdf",
    expected_output: {
      invoice_number: "INV-2024-001",
      date: "2024-01-15",
      amount: "$1,234.56"
    },
    user_annotations: [
      {
        page: 1,
        region: {x: 100, y: 50, width: 200, height: 30},
        label: "invoice_number"
      }
    ]
  }
];
```

#### Step 4: Visual Rule Builder
```typescript
interface VisualRuleBuilder {
  rule_components: RuleComponent[];
  logical_operators: LogicalOperator[];
  drag_drop_interface: DragDropInterface;
  
  example_rule: {
    description: "Extract invoice number",
    visual_flow: [
      {
        component: "FIND_TEXT",
        parameters: {
          pattern: "Invoice #",
          search_area: "top_third_of_page"
        }
      },
      {
        component: "EXTRACT_FOLLOWING",
        parameters: {
          type: "alphanumeric",
          length: "variable",
          until: "whitespace"
        }
      },
      {
        component: "VALIDATE",
        parameters: {
          format: "INV-YYYY-NNN",
          required: true
        }
      }
    ]
  };
}
```

#### Step 5: Testing and Validation
```typescript
interface AgentTesting {
  test_data_upload: TestDataUpload;
  automated_testing: AutomatedTesting;
  result_visualization: ResultVisualization;
  performance_metrics: PerformanceMetrics;
  
  user_friendly_results: {
    success_rate: "85% of documents processed correctly",
    common_errors: [
      "Missed invoice numbers in non-standard formats",
      "Confusion with order numbers"
    ],
    improvement_suggestions: [
      "Provide more examples of edge cases",
      "Add rule for alternative invoice formats"
    ]
  };
}
```

### 3.3 Collaborative Agent Development

#### Business User + AI Assistant Collaboration
```typescript
interface CollaborativeCreation {
  ai_assistant: {
    role: "Agent Creation Helper",
    capabilities: [
      "Understand business requirements",
      "Suggest appropriate templates",
      "Generate initial agent configuration",
      "Explain technical concepts simply"
    ]
  };
  
  conversation_flow: ConversationFlow;
  iterative_refinement: IterativeRefinement;
  technical_translation: TechnicalTranslation;
}

// Example conversation
const AGENT_CREATION_DIALOGUE = {
  user: "I need something to check if our contracts have all required signatures",
  
  ai_assistant: "I can help you create a Contract Signature Verification Agent. Let me ask a few questions:",
  
  questions: [
    {
      ai: "What format are your contracts in?",
      user: "PDF files, usually 10-20 pages",
      ai_understanding: "Input: PDF documents, multi-page"
    },
    {
      ai: "Where are signatures typically located?",
      user: "Last 2-3 pages, in signature blocks",
      ai_understanding: "Signature location: document end, structured blocks"
    },
    {
      ai: "How many signatures are required?",
      user: "Varies - usually 2-4 depending on contract type",
      ai_understanding: "Variable signature count, contract-type dependent"
    }
  ],
  
  ai_proposal: {
    agent_name: "Contract Signature Validator",
    capabilities: [
      "PDF signature detection",
      "Signature block identification",
      "Signature presence validation",
      "Missing signature reporting"
    ],
    configuration: "Based on your requirements, I'll create an agent that scans the last 3 pages of PDFs for signature blocks and validates against contract-type rules"
  }
};
```

### 3.4 Agent Deployment for Non-Technical Users

#### One-Click Deployment
```typescript
interface SimplifiedDeployment {
  deployment_options: {
    test_mode: {
      name: "Test with Sample Data",
      description: "Try your agent with test data before using real data",
      requirements: "none",
      instant: true
    },
    
    pilot_mode: {
      name: "Pilot Deployment",
      description: "Run agent on small subset of real data",
      requirements: "approval from supervisor",
      monitoring: "enhanced"
    },
    
    production_mode: {
      name: "Full Production",
      description: "Deploy agent for all data",
      requirements: "technical review completed",
      monitoring: "standard"
    }
  };
  
  deployment_dashboard: {
    status_indicator: "visual_traffic_light",
    performance_metrics: "simplified_charts",
    issue_alerts: "plain_english_notifications",
    rollback_option: "one_click_rollback"
  };
}
```

## 4. Integration Points

### 4.1 Guideline Management System
- Centralized repository for business guidelines
- Version control and change tracking
- Automatic workflow regeneration on guideline changes
- Impact analysis for guideline modifications

### 4.2 Agent Marketplace
- Pre-built agents for common use cases
- Community-contributed agents
- Agent ratings and reviews
- One-click installation for compatible agents

### 4.3 Continuous Improvement
```typescript
interface ContinuousImprovement {
  performance_monitoring: {
    agent_accuracy: number;
    processing_speed: number;
    error_rate: number;
    user_satisfaction: number;
  };
  
  improvement_suggestions: {
    source: "ai_analysis" | "user_feedback" | "performance_metrics";
    suggestion: string;
    expected_improvement: string;
    implementation_difficulty: "easy" | "medium" | "hard";
  }[];
  
  automated_retraining: {
    trigger: "performance_degradation" | "new_data_patterns" | "user_request";
    process: "background" | "scheduled" | "manual";
    validation: "automatic" | "requires_approval";
  };
}
```

## 5. Success Metrics

### For Non-Technical Users
- Time to create first agent: < 30 minutes
- Success rate without technical help: > 80%
- Agent performance satisfaction: > 85%
- Iteration cycles needed: < 3

### For Organizations
- Reduction in technical team involvement: 70%
- Agent development cost reduction: 60%
- Time to production: 90% faster
- Business user adoption rate: > 75%

## 6. Example End-to-End Flow

### Scenario: Insurance Claim Processing
1. **Guideline Input**: "All insurance claims must be validated for completeness, fraud risk assessed, and approved within 24 hours"

2. **Workflow Generation**:
   - Claim Ingestion → Completeness Check → Fraud Detection → Risk Assessment → Approval Routing → Notification

3. **Agent Mapping**:
   - Completeness Check: `document-validation-agent` ✓ (exists)
   - Fraud Detection: `fraud-detection-agent` ✗ (missing)
   - Risk Assessment: `risk-scoring-agent` ✓ (exists)
   - Approval Routing: `approval-workflow-agent` ✓ (exists)

4. **Missing Agent Creation** (Fraud Detection):
   - User describes: "I need to detect suspicious patterns in claims"
   - System suggests: Anomaly Detection template
   - User provides: 100 historical fraud cases as examples
   - System generates: Custom fraud detection agent
   - User tests: 90% accuracy on test data
   - Deployment: Pilot mode with 10% of claims

5. **Production Workflow**:
   - Fully automated pipeline processing 500+ claims/day
   - Human intervention only for high-risk cases
   - 24-hour SLA compliance: 98%
   - Fraud detection accuracy: 92%

This comprehensive mapping ensures that business guidelines seamlessly translate into executable workflows with appropriate AI agents, while enabling non-technical users to fill gaps through intuitive agent creation tools.