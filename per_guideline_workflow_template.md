# Per-Guideline Workflow Specification Template

## 🎯 Workflow Generation Framework

### Template Structure: Generic + Domain-Specific

Every guideline analysis produces:
1. **Generic Workflow Backbone** (70% reusable)
2. **Domain-Specific Customizations** (30% unique)
3. **Quality Gates & Thresholds** (from validated foundation)
4. **Human/AI Collaboration Points** (optimized ratios)
5. **Implementation Artifacts** (ready-to-deploy)

## 📋 Workflow Specification Template

### Guideline: [GUIDELINE_NAME]
**Domain**: [DOMAIN]  
**Risk Level**: [HIGH/MEDIUM/LOW]  
**Quality Strategy**: [BINARY/THRESHOLD/MULTI-GATE/RUBRIC]  
**Analysis Date**: [DATE]  
**Foundation Version**: [VERSION]

---

## 🔄 Workflow Overview

### Input Requirements
```yaml
Input Specifications:
  Data Types: [Image/Text/Audio/Video/Multi-modal]
  Volume: [Items per hour/day/batch]
  Quality Requirements: [Source quality, format requirements]
  Business SLA: [Response time, accuracy targets]
  Compliance: [Regulatory requirements, audit needs]
```

### Output Specifications
```yaml
Output Requirements:
  Deliverables: [Annotations, classifications, extracted data]
  Quality Targets: [Accuracy %, completeness %, consistency %]
  Format: [JSON, XML, Database, Report]
  Validation: [Self-validation, peer review, expert sign-off]
  Documentation: [Audit trail, decision rationale, confidence scores]
```

---

## ⚙️ Step-by-Step Workflow

### Phase 1: Input Processing & Preparation
```yaml
Step 1.1: Data Ingestion
  Agent: [DataIngestionAgent | Configuration: domain_specific_parsers]
  Process: 
    - Validate input format and quality
    - Extract metadata and context
    - Check compliance requirements
    - Route to appropriate processing queue
  
  Quality Gate 1.1:
    - Input completeness: 100% required fields
    - Format validation: Pass/Fail
    - Quality baseline: Meets minimum standards
  
  Human Touchpoint: None (automated)
  Escalation: Format errors → Data team
  SLA: <30 seconds per item

Step 1.2: Domain-Specific Preprocessing  
  Agent: [DomainPreprocessorAgent | Configuration: {domain}_preprocessing_rules]
  Process:
    - Apply domain-specific cleaning/normalization
    - Extract domain entities and context
    - Prepare for annotation workflow
    - Set up tracking and audit trail
  
  Quality Gate 1.2:
    - Preprocessing success: >95%
    - Entity extraction: Confidence >80%
    - Ready for annotation: Pass/Fail
  
  Human Touchpoint: Review failed preprocessing (5-10% expected)
  Escalation: Systematic failures → Domain expert
  SLA: <2 minutes per item
```

### Phase 2: AI-Assisted Annotation
```yaml
Step 2.1: Primary AI Processing
  Agents: [From validated foundation, mapped to guideline needs]
    - DetectionAgent: [Configuration: {domain}_detection_model]
    - ExtractionAgent: [Configuration: {domain}_extraction_rules]  
    - ClassificationAgent: [Configuration: {domain}_taxonomy]
  
  Process:
    - Apply AI models for primary annotation tasks
    - Generate confidence scores for all outputs
    - Create preliminary annotation results
    - Flag uncertain cases for human review
  
  Quality Gate 2.1:
    - Processing success: >90%
    - Confidence distribution: Meets expected profile
    - Error rate: <{domain_threshold}%
  
  Human Touchpoint: None (automated)
  Escalation: Model performance degradation → AI team
  SLA: <{processing_time} per item

Step 2.2: AI Quality Scoring
  Agents: [From validated foundation]
    - ScoringAgent: [Configuration: {domain}_scoring_criteria]
    - ValidationAgent: [Configuration: {domain}_validation_rules]
    - ComparisonAgent: [Configuration: {domain}_reference_standards]
  
  Process:
    - Calculate quality scores for AI outputs
    - Validate against domain rules and standards
    - Compare to reference patterns and history
    - Generate quality assessment report
  
  Quality Gate 2.2:
    - Quality scoring: Complete for all items
    - Validation checks: All rules applied
    - Comparison results: Available where applicable
  
  Human Touchpoint: None (automated)
  Escalation: Quality scoring failures → Quality team
  SLA: <1 minute per item
```

### Phase 3: Human Review & Validation
```yaml
Step 3.1: Intelligent Routing
  Agent: [RoutingAgent | Configuration: {domain}_routing_rules]
  Process:
    - Route based on AI confidence and quality scores
    - Apply domain-specific routing rules
    - Balance workload across human reviewers
    - Prioritize based on business impact
  
  Routing Rules:
    High Confidence (>95%): Auto-approve (1% random sampling)
    Medium Confidence (80-95%): Quick review (100% coverage)
    Low Confidence (60-80%): Detailed review (100% coverage)
    Very Low Confidence (<60%): Expert review (100% coverage)
  
  Quality Gate 3.1:
    - Routing decision: 100% of items routed
    - Load balancing: Within 20% across reviewers
    - Priority handling: High priority items flagged
  
  Human Touchpoint: None (automated routing)
  Escalation: Routing failures → Operations team
  SLA: <10 seconds per item

Step 3.2: Human Review Process
  Process varies by confidence tier:
  
  Quick Review (80-95% confidence):
    - Human Task: Verify AI outputs, flag major errors
    - Time Allocation: 30 seconds per item
    - Decision Options: Approve / Minor Edit / Major Revision
    - Quality Focus: Catch obvious errors, validate critical fields
  
  Detailed Review (60-80% confidence):
    - Human Task: Thorough review and correction
    - Time Allocation: 2-3 minutes per item  
    - Decision Options: Accept / Edit / Reject / Escalate
    - Quality Focus: Complete accuracy check, domain validation
  
  Expert Review (<60% confidence):
    - Human Task: Expert analysis and annotation
    - Time Allocation: 5-10 minutes per item
    - Decision Options: Complete / Escalate / Request additional info
    - Quality Focus: Domain expertise, complex reasoning
  
  Quality Gate 3.2:
    - Review completion: 100% of assigned items
    - Quality targets: Meet domain-specific thresholds
    - Consistency: Inter-annotator agreement >{target}%
  
  Human Touchpoint: All medium/low confidence items
  Escalation: Complex cases → Senior domain expert
  SLA: Varies by tier (30 sec to 10 min)
```

### Phase 4: Final Quality Assurance
```yaml
Step 4.1: Quality Validation
  Agents: [From validated foundation]
    - FinalValidationAgent: [Configuration: {domain}_final_checks]
    - ConsistencyAgent: [Configuration: {domain}_consistency_rules]
    - ComplianceAgent: [Configuration: {domain}_compliance_requirements]
  
  Process:
    - Final validation of all annotation results
    - Check consistency across related items
    - Verify compliance with all requirements
    - Generate final quality report
  
  Quality Gate 4.1:
    - Final validation: Pass all critical checks
    - Consistency: Meet inter-item consistency targets
    - Compliance: 100% compliance verification
  
  Human Touchpoint: Review validation failures only
  Escalation: Systematic issues → Quality manager
  SLA: <1 minute per item

Step 4.2: Output Generation & Delivery
  Agent: [OutputGeneratorAgent | Configuration: {domain}_output_format]
  Process:
    - Format outputs according to specifications
    - Generate audit trail and quality documentation
    - Create delivery package with metadata
    - Confirm delivery requirements met
  
  Quality Gate 4.2:
    - Output format: 100% specification compliance
    - Documentation: Complete audit trail
    - Delivery package: All required components
  
  Human Touchpoint: None (automated)
  Escalation: Format/delivery failures → Operations team
  SLA: <2 minutes per batch
```

---

## 📊 Quality Rubric Specification

### Quality Dimensions (Based on Validated Foundation)
```yaml
1. COMPLETENESS (Weight: 25%):
   Definition: All required annotation elements present
   Measurement: % of required fields completed
   Thresholds:
     - Excellent: 100%
     - Good: 95-99%
     - Acceptable: 90-94%
     - Unacceptable: <90%

2. ACCURACY (Weight: 40%):
   Definition: Correctness of annotation content
   Measurement: % agreement with ground truth/expert
   Thresholds:
     - Excellent: >{domain_excellent}%
     - Good: >{domain_good}%
     - Acceptable: >{domain_acceptable}%
     - Unacceptable: <{domain_min}%

3. CONSISTENCY (Weight: 20%):
   Definition: Agreement with established patterns
   Measurement: Inter-annotator agreement / Pattern compliance
   Thresholds:
     - Excellent: >95%
     - Good: 90-95%
     - Acceptable: 85-90%
     - Unacceptable: <85%

4. COMPLIANCE (Weight: 10%):
   Definition: Adherence to domain rules and regulations
   Measurement: % compliance with requirements
   Thresholds:
     - Excellent: 100%
     - Good: 98-99%
     - Acceptable: 95-97%
     - Unacceptable: <95%

5. EFFICIENCY (Weight: 5%):
   Definition: Resource utilization and timeliness
   Measurement: Time/cost vs targets
   Thresholds:
     - Excellent: <80% of target time/cost
     - Good: 80-100% of target
     - Acceptable: 100-120% of target
     - Unacceptable: >120% of target
```

---

## 🎯 Resource Allocation

### AI Agent Resources
```yaml
Agent Deployment:
  Total AI Agents: {calculated_from_foundation}
  Agent Types:
    - Detection: {count} instances
    - Extraction: {count} instances  
    - Classification: {count} instances
    - Scoring: {count} instances
    - Validation: {count} instances
    - Routing: {count} instances

  Resource Requirements:
    - Compute: {GPU/CPU requirements}
    - Memory: {memory requirements}
    - Storage: {storage requirements}
    - Network: {bandwidth requirements}
```

### Human Resource Planning
```yaml
Human Workforce:
  Based on AI confidence distribution and review requirements
  
  Quick Reviewers: {count}
    - Skill Level: Trained operators
    - Throughput: 120 items/hour
    - Quality Focus: Error detection
    - Training Required: {domain} basics (2 days)
  
  Detailed Reviewers: {count}
    - Skill Level: Domain specialists
    - Throughput: 20-30 items/hour
    - Quality Focus: Accuracy verification
    - Training Required: {domain} expertise (2 weeks)
  
  Expert Reviewers: {count}
    - Skill Level: Senior domain experts
    - Throughput: 6-12 items/hour
    - Quality Focus: Complex reasoning
    - Training Required: Advanced {domain} (2+ years experience)
  
  Quality Auditors: {count}
    - Skill Level: Quality specialists
    - Throughput: Statistical sampling
    - Quality Focus: Process validation
    - Training Required: Quality methodology (1 week)
```

---

## 📈 Performance Monitoring

### Real-Time Metrics
```yaml
Operational Metrics:
  - Throughput: Items processed per hour
  - Queue Length: Items awaiting processing
  - SLA Compliance: % meeting time targets
  - Resource Utilization: AI/Human capacity usage

Quality Metrics:
  - Quality Score Distribution: Real-time quality trends
  - Error Rate: By type and stage
  - Escalation Rate: % requiring human/expert review
  - Rework Rate: % requiring correction/redo

Business Metrics:
  - Cost per Item: Total cost / items processed
  - Customer Satisfaction: Quality feedback scores
  - Compliance Rate: % meeting regulatory requirements
  - ROI: Cost savings vs manual process
```

### Continuous Improvement
```yaml
Learning Loop:
  - Weekly: Review quality metrics and error patterns
  - Monthly: Update AI models based on human corrections
  - Quarterly: Review and optimize workflow efficiency
  - Annually: Major process improvements and strategy updates

Feedback Integration:
  - Human corrections → AI model training
  - Error patterns → Process improvements
  - Quality trends → Threshold adjustments
  - Performance data → Resource optimization
```

---

## 🔧 Implementation Artifacts

### Technical Configuration
```yaml
Agent Configurations:
  - {agent_name}_config.json: Configuration for each agent
  - {domain}_models.yaml: AI model specifications
  - {domain}_rules.json: Business rule definitions
  - quality_thresholds.yaml: Quality gate definitions

Workflow Configuration:
  - workflow_definition.json: Step-by-step process
  - routing_rules.yaml: Human/AI routing logic
  - escalation_procedures.json: Exception handling
  - sla_definitions.yaml: Performance targets

Integration Specifications:
  - api_endpoints.yaml: System integration points
  - data_schemas.json: Input/output data formats
  - monitoring_config.yaml: Metrics and alerting
  - deployment_guide.md: Implementation instructions
```

### Operational Documentation
```yaml
Training Materials:
  - human_reviewer_guide.pdf: Training for human workers
  - quality_standards.pdf: Quality expectations
  - escalation_procedures.pdf: When and how to escalate
  - troubleshooting_guide.pdf: Common issues and solutions

Management Reports:
  - implementation_roadmap.pdf: Step-by-step deployment plan
  - resource_requirements.pdf: Staffing and infrastructure needs
  - roi_projection.pdf: Expected return on investment
  - risk_assessment.pdf: Identified risks and mitigation
```

This template ensures every guideline gets a complete, implementable workflow specification that leverages our validated foundation while addressing domain-specific needs.