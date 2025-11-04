# Workflow Steps and Skills Analysis

## Current State

### ✅ What We ARE Extracting

#### 1. **Workflow Stages** (5 standard stages)
- **Data Preparation & Validation**
  - Validates input formats (JPEG, DICOM, etc.)
  - Ensures data completeness
  - Duration: ~10 minutes

- **Annotation Execution**
  - Core annotation work
  - Follows extracted guidelines
  - Duration: ~30 minutes

- **Quality Control & Validation**
  - Checks against quality thresholds
  - Validates accuracy requirements
  - Duration: ~15 minutes

- **Review & Approval**
  - Expert review for compliance
  - Regulatory sign-off
  - Duration: ~20 minutes

- **Delivery & Archival**
  - Final packaging and delivery
  - Project data archival
  - Duration: ~5 minutes

#### 2. **AI Agent Assignments**
Each stage has assigned agents:
- DataValidationAgentForFormatCompliance
- AnnotationAssistanceAgentForProductivity
- QualityAssessmentAgentForStandardsCompliance
- ComplianceCheckAgentForRegulatoryAdherence
- DeliveryArchivalAgentForProjectCompletion

#### 3. **Quality Gates**
- data_format_validation
- annotation_completeness_check
- accuracy_threshold_check
- sampling_validation_check
- regulatory_compliance_check

#### 4. **Human Touchpoints**
- quality_review_decision
- edge_case_resolution
- regulatory_approval_decision
- expert_validation_review

### ❌ What We're NOT Extracting (But Should)

#### 1. **Human Skills Required**
We're not extracting:
- Technical skills needed (e.g., medical knowledge, legal expertise)
- Tool proficiency requirements (annotation software, review tools)
- Language requirements
- Domain expertise level needed
- Years of experience required

#### 2. **Team Composition**
Missing extraction of:
- Number of annotators needed
- Ratio of junior to senior annotators
- Quality reviewer requirements
- Subject matter expert availability

#### 3. **Skill-Based Agent Matching**
Not matching agents based on:
- Specific expertise areas
- Complexity handling capability
- Domain specialization

#### 4. **Training Requirements**
Not capturing:
- Onboarding needs for new team members
- Guideline familiarization time
- Tool training requirements

## Recommended Enhancements

### 1. **Enhance Skill Extraction Schema**

```python
@dataclass
class WorkflowStageSkillRequirements:
    """Skills required for a workflow stage."""
    
    # Human skills
    human_skills: List[HumanSkillRequirement]
    # AI capabilities
    ai_capabilities: List[AICapabilityRequirement]
    # Quality agent needs
    quality_agents: List[QualityAgentRequirement]
    
@dataclass
class HumanSkillRequirement:
    """Human skill needed for workflow execution."""
    
    skill_name: str  # "Medical Terminology"
    skill_level: str  # "Expert", "Intermediate", "Basic"
    skill_type: str  # "Domain", "Technical", "Language"
    is_mandatory: bool
    certification_required: Optional[str]
    years_experience: Optional[int]
    
@dataclass
class AICapabilityRequirement:
    """AI capability needed for stage."""
    
    capability_name: str  # "Image Classification"
    accuracy_threshold: float
    processing_speed: str  # "Real-time", "Batch"
    specialization: str  # "Medical", "Legal", etc.
```

### 2. **Update Workflow Display**

Add new tabs/sections to show:

#### Skills Overview Tab
```typescript
interface WorkflowSkillsDisplay {
  stage: string;
  humanSkills: {
    role: string;  // "Senior Medical Annotator"
    requiredSkills: string[];
    experienceLevel: string;
    certifications?: string[];
  }[];
  aiAgents: {
    name: string;
    capabilities: string[];
    accuracy: number;
    specialization: string;
  }[];
  qualityAgents: {
    name: string;
    checkType: string;
    threshold: number;
  }[];
}
```

#### Team Composition View
- Visual representation of team structure
- Skill distribution chart
- Agent coverage map
- Training timeline

### 3. **Enhanced Workflow Visualization**

Update `WorkflowVisualization.tsx` to include:

```typescript
// For each stage node
<StageNode>
  <div className="stage-header">
    <Icon />
    <h3>{stage.name}</h3>
    <duration>{stage.duration}</duration>
  </div>
  
  <div className="skills-summary">
    <div className="human-skills">
      <Users className="w-4 h-4" />
      <span>2 Senior Annotators</span>
      <Tooltip>Medical expertise required</Tooltip>
    </div>
    
    <div className="ai-agents">
      <Bot className="w-4 h-4" />
      <span>3 AI Agents</span>
      <Tooltip>Classification, NER, Validation</Tooltip>
    </div>
    
    <div className="quality-gates">
      <Shield className="w-4 h-4" />
      <span>4 Quality Checks</span>
      <Tooltip>95% accuracy threshold</Tooltip>
    </div>
  </div>
</StageNode>
```

### 4. **Skills Extraction Patterns**

Add patterns to extract skills from guidelines:

```python
skill_patterns = {
    'domain_expertise': [
        r'(medical|clinical|legal|financial)\s+expertise',
        r'knowledge\s+of\s+(\w+)',
        r'familiarity\s+with\s+(\w+)',
        r'understanding\s+of\s+(\w+)'
    ],
    'technical_skills': [
        r'proficiency\s+in\s+(\w+)',
        r'experience\s+with\s+(\w+)\s+software',
        r'ability\s+to\s+use\s+(\w+)'
    ],
    'experience_level': [
        r'(\d+)\s+years?\s+experience',
        r'(senior|junior|entry)\s+level',
        r'(expert|intermediate|basic)\s+knowledge'
    ],
    'certifications': [
        r'(certified|certification)\s+in\s+(\w+)',
        r'(\w+)\s+license\s+required',
        r'must\s+be\s+(\w+)\s+certified'
    ]
}
```

### 5. **Integration Points**

1. **Backend Enhancement**
   - Add skill extraction to personas
   - Create skill-to-agent mapping
   - Generate team composition recommendations

2. **Frontend Display**
   - Add "Team & Skills" tab to workflow view
   - Show skill requirements per stage
   - Display agent capabilities matrix
   - Add training timeline visualization

3. **Validation Integration**
   - Allow users to validate skill requirements
   - Edit team composition
   - Adjust agent assignments

## Implementation Priority

### Phase 1: Basic Skill Extraction (Week 1)
- Add skill patterns to extraction
- Create skill requirement schemas
- Extract human expertise requirements

### Phase 2: Display Integration (Week 2)
- Update workflow visualization
- Add skills summary to stages
- Create team composition view

### Phase 3: Advanced Features (Week 3)
- Skill-based agent matching
- Training requirement generation
- Cost estimation based on skills

## Benefits

1. **Better Planning**: Know exact team composition needed
2. **Cost Estimation**: Calculate costs based on skill requirements
3. **Quality Assurance**: Match skills to quality needs
4. **Training Planning**: Identify training gaps upfront
5. **Agent Selection**: Choose right AI agents for the job

This enhancement would make the workflow extraction much more actionable for project planning and team allocation.