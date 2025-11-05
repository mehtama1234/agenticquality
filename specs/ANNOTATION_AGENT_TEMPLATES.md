# Annotation-Specific Agent Templates

## Overview
This document defines pre-built agent templates specifically designed for annotation workflows, enabling domain experts to quickly create customized AI agents through natural language specification and template-based configuration.

## Template Architecture

### Core Template Structure
```typescript
interface AnnotationAgentTemplate {
  template_id: string;
  template_name: string;
  domain: AnnotationDomain;
  modality: Modality[];
  use_case: string;
  
  // Pre-configured components
  base_contract: AgentContract;
  workflow_stages: WorkflowStage[];
  human_loop_points: HumanLoopPoint[];
  quality_metrics: QualityMetric[];
  
  // Customization options
  configuration_knobs: ConfigurationKnob[];
  extension_points: ExtensionPoint[];
  validation_rules: ValidationRule[];
  
  // Human involvement specification
  expert_roles: ExpertRole[];
  approval_workflows: ApprovalWorkflow[];
  feedback_mechanisms: FeedbackMechanism[];
}

enum AnnotationDomain {
  MEDICAL_IMAGING = "medical_imaging",
  LEGAL_DOCUMENT = "legal_document", 
  FINANCIAL_DOCUMENT = "financial_document",
  CONTENT_MODERATION = "content_moderation",
  SCIENTIFIC_DATA = "scientific_data",
  CUSTOMER_SUPPORT = "customer_support",
  MANUFACTURING_QC = "manufacturing_qc",
  AUTONOMOUS_VEHICLE = "autonomous_vehicle",
  SECURITY_MONITORING = "security_monitoring"
}
```

## Domain-Specific Templates

### 1. Medical Imaging Annotation Agent Template
```typescript
interface MedicalImagingTemplate extends AnnotationAgentTemplate {
  template_id: "medical_imaging_v1";
  template_name: "Medical Image Analysis & Annotation";
  domain: AnnotationDomain.MEDICAL_IMAGING;
  modality: [Modality.VISION, Modality.STRUCTURED_DATA];
  
  // Specialized configuration for medical imaging
  imaging_modalities: ImageModality[];
  clinical_contexts: ClinicalContext[];
  regulatory_requirements: MedicalRegulation[];
  physician_oversight: PhysicianOversight;
}

// Pre-built workflow stages for medical imaging
const MEDICAL_IMAGING_WORKFLOW = {
  stages: [
    {
      stage_name: "Image Quality Assessment",
      ai_component: "QualityAssessmentAgent",
      human_validation: "required_for_poor_quality",
      quality_gates: ["min_resolution", "contrast_check", "artifact_detection"]
    },
    {
      stage_name: "Anatomical Structure Detection", 
      ai_component: "AnatomyDetectionAgent",
      human_validation: "sample_validation",
      confidence_threshold: 0.85
    },
    {
      stage_name: "Pathology Screening",
      ai_component: "PathologyScreeningAgent", 
      human_validation: "always_required",
      expert_role: "radiologist"
    },
    {
      stage_name: "Report Generation",
      ai_component: "MedicalReportAgent",
      human_validation: "physician_review",
      approval_required: true
    }
  ]
};

// Example customization interface for radiologist
interface RadiologistAgentCreator {
  problem_specification: string; // "I need to detect lung nodules in chest CT scans"
  imaging_type: "CT" | "MRI" | "X-Ray" | "Ultrasound";
  body_region: string;
  pathology_focus: string[];
  urgency_levels: UrgencyLevel[];
  integration_requirements: IntegrationRequirement[];
  
  // Human-in-the-loop preferences
  review_percentage: number; // What % of cases need human review
  escalation_criteria: EscalationCriteria[];
  reporting_format: ReportingFormat;
}
```

### 2. Legal Document Annotation Agent Template
```typescript
interface LegalDocumentTemplate extends AnnotationAgentTemplate {
  template_id: "legal_document_v1";
  template_name: "Legal Document Analysis & Classification";
  domain: AnnotationDomain.LEGAL_DOCUMENT;
  modality: [Modality.TEXT, Modality.STRUCTURED_DATA];
  
  // Legal-specific configurations
  document_types: LegalDocumentType[];
  jurisdictions: Jurisdiction[];
  confidentiality_levels: ConfidentialityLevel[];
  attorney_oversight: AttorneyOversight;
}

const LEGAL_DOCUMENT_WORKFLOW = {
  stages: [
    {
      stage_name: "Document Classification",
      ai_component: "LegalDocumentClassifier",
      human_validation: "confidence_based",
      legal_categories: ["contract", "litigation", "regulatory", "compliance"]
    },
    {
      stage_name: "Entity Extraction",
      ai_component: "LegalEntityExtractor",
      human_validation: "sample_validation", 
      entities: ["parties", "dates", "monetary_amounts", "jurisdictions"]
    },
    {
      stage_name: "Risk Assessment",
      ai_component: "LegalRiskAnalyzer",
      human_validation: "always_required",
      expert_role: "attorney"
    },
    {
      stage_name: "Compliance Check",
      ai_component: "ComplianceValidator",
      human_validation: "exception_based",
      regulatory_frameworks: ["SOX", "GDPR", "CCPA"]
    }
  ]
};

// Example customization for legal expert
interface LegalExpertAgentCreator {
  problem_specification: string; // "I need to identify high-risk clauses in vendor contracts"
  document_scope: string;
  risk_categories: string[];
  compliance_requirements: string[];
  review_workflows: ReviewWorkflow[];
  
  // Attorney involvement
  attorney_review_triggers: ReviewTrigger[];
  escalation_matrix: EscalationMatrix;
  audit_requirements: AuditRequirement[];
}
```

### 3. Content Moderation Agent Template
```typescript
interface ContentModerationTemplate extends AnnotationAgentTemplate {
  template_id: "content_moderation_v1";
  template_name: "Content Moderation & Safety";
  domain: AnnotationDomain.CONTENT_MODERATION;
  modality: [Modality.TEXT, Modality.VISION, Modality.AUDIO, Modality.MULTIMODAL];
  
  // Content moderation specific
  platform_types: PlatformType[];
  safety_categories: SafetyCategory[];
  cultural_contexts: CulturalContext[];
  moderator_oversight: ModeratorOversight;
}

const CONTENT_MODERATION_WORKFLOW = {
  stages: [
    {
      stage_name: "Content Analysis",
      ai_component: "ContentAnalyzer",
      human_validation: "confidence_based",
      analysis_types: ["toxicity", "harassment", "misinformation", "spam"]
    },
    {
      stage_name: "Policy Violation Detection",
      ai_component: "PolicyViolationDetector",
      human_validation: "edge_cases_only",
      policy_categories: ["community_guidelines", "terms_of_service", "legal_compliance"]
    },
    {
      stage_name: "Cultural Context Assessment",
      ai_component: "CulturalContextAnalyzer",
      human_validation: "required_for_ambiguous",
      expert_role: "cultural_expert"
    },
    {
      stage_name: "Moderation Decision",
      ai_component: "ModerationDecisionAgent",
      human_validation: "appeals_process",
      actions: ["approve", "flag", "remove", "escalate"]
    }
  ]
};

// Content moderation expert interface
interface ModerationExpertAgentCreator {
  problem_specification: string; // "I need to detect hate speech in multilingual social media posts"
  content_types: string[];
  languages: string[];
  platform_context: string;
  safety_priorities: SafetyPriority[];
  
  // Human moderator involvement
  escalation_thresholds: EscalationThreshold[];
  reviewer_expertise_requirements: ExpertiseRequirement[];
  appeals_process: AppealsProcess;
}
```

## Template Customization System

### Configuration Knob Types
```typescript
interface ConfigurationKnob {
  knob_id: string;
  display_name: string;
  description: string;
  knob_type: KnobType;
  domain_context: string;
  
  // User-friendly controls
  user_interface: UserInterface;
  impact_explanation: string;
  recommended_values: RecommendedValue[];
  
  // Technical mapping
  technical_parameter: string;
  value_transformation: ValueTransformation;
  validation_rules: ValidationRule[];
}

enum KnobType {
  CONFIDENCE_THRESHOLD = "confidence_threshold",    // Slider: 0.0 - 1.0
  HUMAN_REVIEW_RATE = "human_review_rate",         // Percentage: 0% - 100%
  QUALITY_STRICTNESS = "quality_strictness",       // Low/Medium/High
  PROCESSING_SPEED = "processing_speed",           // Fast/Balanced/Thorough  
  DOMAIN_SPECIALIZATION = "domain_specialization", // Dropdown with domain options
  ESCALATION_SENSITIVITY = "escalation_sensitivity" // How quickly to escalate to humans
}

// Example: Medical imaging confidence threshold knob
const MEDICAL_CONFIDENCE_KNOB: ConfigurationKnob = {
  knob_id: "medical_confidence_threshold",
  display_name: "Diagnostic Confidence Threshold",
  description: "How confident must the AI be before making a diagnosis recommendation?",
  knob_type: KnobType.CONFIDENCE_THRESHOLD,
  domain_context: "Medical imaging requires high confidence due to patient safety implications",
  
  user_interface: {
    type: "slider_with_labels",
    min_value: 0.7,
    max_value: 0.99,
    step: 0.01,
    labels: {
      0.7: "More sensitive (catches more cases, more false positives)",
      0.85: "Balanced (recommended for screening)",
      0.95: "Highly specific (fewer false positives, may miss subtle cases)"
    }
  },
  
  impact_explanation: "Higher thresholds mean fewer false positives but risk missing subtle pathology. Lower thresholds catch more cases but require more radiologist review time.",
  
  recommended_values: [
    { value: 0.85, use_case: "General screening", rationale: "Good balance for most cases" },
    { value: 0.95, use_case: "High-stakes diagnosis", rationale: "When false positives are very costly" },
    { value: 0.75, use_case: "Early detection screening", rationale: "When missing cases is more costly than false alarms" }
  ]
};
```

### Extension Points System
```typescript
interface ExtensionPoint {
  extension_id: string;
  extension_name: string;
  extension_type: ExtensionType;
  
  // Where in workflow this extension applies
  workflow_stage: string;
  insertion_point: InsertionPoint;
  
  // What can be customized
  customizable_components: CustomizableComponent[];
  plugin_interface: PluginInterface;
  
  // Human involvement options
  human_configuration: HumanConfiguration;
  approval_requirements: ApprovalRequirement[];
}

enum ExtensionType {
  PREPROCESSING_STEP = "preprocessing_step",      // Add custom data preprocessing
  VALIDATION_RULE = "validation_rule",           // Add custom validation logic
  QUALITY_METRIC = "quality_metric",             // Add custom quality measurements
  HUMAN_REVIEW_TRIGGER = "human_review_trigger", // Custom conditions for human review
  OUTPUT_FORMATTER = "output_formatter",         // Custom output formatting
  INTEGRATION_CONNECTOR = "integration_connector" // Connect to external systems
}

// Example: Custom quality metric extension for medical imaging
const CUSTOM_QUALITY_METRIC_EXTENSION: ExtensionPoint = {
  extension_id: "custom_image_quality_metric",
  extension_name: "Custom Image Quality Assessment",
  extension_type: ExtensionType.QUALITY_METRIC,
  
  workflow_stage: "Image Quality Assessment",
  insertion_point: "after_standard_quality_checks",
  
  customizable_components: [
    {
      component_name: "Quality Calculation Logic",
      input_interface: "ImageQualityData",
      output_interface: "QualityScore",
      human_configuration: {
        configuration_method: "natural_language_description",
        example_prompt: "Calculate quality based on sharpness and contrast, with extra weight on anatomical region clarity"
      }
    }
  ],
  
  human_configuration: {
    setup_method: "guided_wizard",
    requires_domain_expertise: true,
    expert_role: "radiologist",
    configuration_steps: [
      "Describe what constitutes high quality for your specific use case",
      "Provide examples of acceptable vs unacceptable image quality", 
      "Define quality thresholds and review triggers",
      "Test with sample images and refine"
    ]
  }
};
```

## Human-AI Collaboration Patterns

### 1. Expert-in-the-Loop Pattern
```typescript
interface ExpertInTheLoopPattern {
  pattern_name: "Expert Validation";
  description: "Domain expert reviews AI decisions at critical points";
  
  trigger_conditions: TriggerCondition[];
  expert_interface: ExpertInterface;
  decision_support: DecisionSupport;
  feedback_integration: FeedbackIntegration;
}

// Example: Radiologist reviewing AI-flagged abnormalities
const RADIOLOGIST_REVIEW_PATTERN: ExpertInTheLoopPattern = {
  pattern_name: "Radiologist Abnormality Review",
  description: "Radiologist reviews all AI-detected abnormalities before final diagnosis",
  
  trigger_conditions: [
    { condition: "abnormality_detected", threshold: 0.3 },
    { condition: "low_confidence", threshold: 0.8 },
    { condition: "critical_anatomy", regions: ["brain", "heart", "spine"] }
  ],
  
  expert_interface: {
    display_format: "side_by_side_comparison",
    ai_annotations: "highlighted_regions_with_confidence",
    expert_tools: ["measurement_tools", "window_level_controls", "comparison_studies"],
    decision_options: ["approve", "modify", "reject", "request_additional_imaging"]
  },
  
  decision_support: {
    relevant_guidelines: "ACR_imaging_guidelines",
    similar_cases: "case_based_reasoning_system", 
    literature_references: "pubmed_integration",
    colleague_consultation: "expert_network_access"
  }
};
```

### 2. Active Learning Pattern
```typescript
interface ActiveLearningPattern {
  pattern_name: "Continuous Improvement";
  description: "System learns from human corrections and feedback";
  
  learning_triggers: LearningTrigger[];
  feedback_capture: FeedbackCapture;
  model_update_strategy: ModelUpdateStrategy;
  human_teaching_interface: TeachingInterface;
}

const ANNOTATION_ACTIVE_LEARNING: ActiveLearningPattern = {
  pattern_name: "Annotation Quality Improvement",
  description: "System learns from annotator corrections to improve future predictions",
  
  learning_triggers: [
    { trigger: "human_correction", frequency: "every_correction" },
    { trigger: "quality_threshold_drop", threshold: 0.85 },
    { trigger: "new_data_domain", similarity_threshold: 0.7 }
  ],
  
  feedback_capture: {
    correction_types: ["annotation_boundary", "classification_change", "quality_flag"],
    explanation_capture: "optional_text_explanation",
    confidence_rating: "human_confidence_in_correction",
    teaching_examples: "before_after_comparison"
  },
  
  human_teaching_interface: {
    teaching_method: "example_based_teaching",
    difficulty_progression: "adaptive_complexity",
    batch_teaching: "weekly_focused_sessions",
    expert_validation: "senior_annotator_approval"
  }
};
```

## Template Usage Examples

### Medical Imaging Agent Creation Walkthrough
```typescript
// Step 1: Domain expert (radiologist) starts with natural language
const userInput = {
  problem_description: "I need help detecting pneumonia in chest X-rays for our emergency department. We see about 200 chest X-rays per day and need to prioritize urgent cases while maintaining high accuracy.",
  
  current_process: "Radiologists manually review all X-rays, causing 2-4 hour delays in urgent cases",
  
  success_criteria: "Reduce time to diagnosis for pneumonia cases to under 30 minutes while maintaining 95% sensitivity",
  
  constraints: "Must integrate with our PACS system and follow HIPAA compliance"
};

// Step 2: Template selection and customization
const selectedTemplate = getTemplate("medical_imaging_v1");
const customizedAgent = customizeTemplate(selectedTemplate, {
  imaging_modality: "chest_xray",
  pathology_focus: ["pneumonia", "consolidation", "pleural_effusion"],
  urgency_detection: true,
  integration_target: "GE_PACS_system",
  
  // Configuration knobs set by radiologist
  confidence_threshold: 0.85,         // Balanced sensitivity/specificity
  human_review_rate: 15,              // Review 15% of cases
  escalation_sensitivity: "medium",   // Escalate borderline cases
  processing_priority: "urgent_first" // Process urgent cases first
});

// Step 3: Human-in-the-loop configuration
const hitlConfiguration = {
  radiologist_review: {
    triggers: ["confidence_below_threshold", "critical_findings", "patient_history_flags"],
    interface: "enhanced_viewer_with_ai_overlays",
    decision_time_target: "under_2_minutes",
    escalation_path: "senior_radiologist_then_attending"
  },
  
  continuous_learning: {
    correction_capture: "automatic",
    retraining_frequency: "monthly",
    validation_set: "held_out_expert_annotations"
  }
};

// Step 4: Generated agent contract
const generatedContract = generateAgentContract(customizedAgent, hitlConfiguration);
```

### Legal Document Processing Agent Creation
```typescript
// Step 1: Legal expert specification
const legalExpertInput = {
  problem_description: "We need to review vendor contracts for compliance and risk assessment. We process 50-100 contracts monthly and need to identify high-risk clauses quickly.",
  
  contract_types: ["vendor_agreements", "service_contracts", "licensing_deals"],
  risk_categories: ["liability_exposure", "termination_clauses", "IP_ownership", "regulatory_compliance"],
  review_urgency: "7_day_turnaround_required",
  
  current_bottleneck: "Junior attorneys spend too much time on initial review instead of strategic analysis"
};

// Step 2: Template customization with legal-specific knobs
const legalAgentConfig = {
  document_classification_confidence: 0.9,
  risk_sensitivity: "high",              // Flag anything potentially risky
  clause_extraction_completeness: "comprehensive", // Don't miss important clauses
  attorney_review_trigger: "any_high_risk_finding",
  
  // Legal-specific extensions
  custom_risk_rules: [
    "Flag unlimited liability clauses",
    "Identify non-standard termination provisions", 
    "Check for missing indemnification language"
  ]
};

// Step 3: Attorney oversight configuration
const attorneyOversight = {
  review_workflow: {
    junior_attorney_pre_review: "flagged_items_only",
    senior_partner_approval: "high_risk_contracts_only",
    client_consultation: "contracts_above_500k"
  },
  
  learning_integration: {
    capture_attorney_edits: true,
    quarterly_model_updates: true,
    firm_specific_precedent_learning: true
  }
};
```

## Implementation Framework

### Template Engine Architecture
```typescript
interface TemplateEngine {
  template_registry: TemplateRegistry;
  customization_engine: CustomizationEngine;
  validation_engine: ValidationEngine;
  deployment_engine: DeploymentEngine;
}

interface CustomizationEngine {
  natural_language_processor: NLPProcessor;
  configuration_mapper: ConfigurationMapper;
  workflow_generator: WorkflowGenerator;
  contract_generator: ContractGenerator;
}

// The engine takes natural language input and produces configured agents
const templateEngine = new TemplateEngine();
const configuredAgent = await templateEngine.createAgentFromTemplate({
  template_id: "medical_imaging_v1",
  user_specification: userInput,
  customization_preferences: customizedAgent,
  human_loop_configuration: hitlConfiguration
});
```

This template system enables domain experts to create sophisticated AI agents through natural language specification while maintaining the flexibility for advanced customization and seamless human-AI collaboration.