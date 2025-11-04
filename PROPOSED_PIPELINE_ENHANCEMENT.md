# Proposed Pipeline Enhancement: Adding Workflow & Skills Stages

## Current Gap

The pipeline currently has 10 stages but **does NOT include**:
1. Workflow step extraction
2. Skill requirement analysis
3. Team composition planning

These are shown as separate tabs AFTER the pipeline, but should be part of the core extraction process.

## Proposed New Pipeline Stages

### Option 1: Add as New Stages (11 & 12)

```typescript
{
  id: 'workflow-generation',
  technicalName: 'Workflow Generation & Optimization',
  clarityName: 'We Map Out Your Work Process',
  shortName: 'Workflow Steps',
  description: {
    technical: 'Generate 5-stage workflows with agent assignments and quality gates',
    clarity: 'Creating step-by-step workflows showing who does what and when'
  },
  icon: Workflow,
  duration: '6s',
  phase: 11
},
{
  id: 'skills-extraction',
  technicalName: 'Skills & Team Composition Analysis',
  clarityName: 'We Identify Who You Need',
  shortName: 'Team Skills',
  description: {
    technical: 'Extract human skills, certifications, and team composition requirements',
    clarity: 'Figuring out what skills your team needs and how many people to hire'
  },
  icon: Users,
  duration: '5s',
  phase: 12
}
```

### Option 2: Integrate into Existing Stages

Enhance existing stages to include workflow and skills:

1. **Stage 7: Requirements Decomposition**
   - Currently: Break down functional requirements
   - Enhanced: Break down functional requirements AND workflow steps

2. **Stage 9: UI Generation**
   - Currently: Generate interfaces
   - Enhanced: Generate interfaces AND extract team skills needed

## Recommended Approach

**Add as new stages (Option 1)** because:

1. **Clear Separation** - Workflow and skills are distinct extraction tasks
2. **User Understanding** - Easier to see "We Map Your Process" and "We Identify Your Team"
3. **Progress Tracking** - Users can see these as specific pipeline steps
4. **Backend Alignment** - Matches the enhanced backend workflow generator

## Implementation Steps

1. **Update pipelineStages.ts**:
```typescript
export const PIPELINE_STAGES: PipelineStage[] = [
  // ... existing 10 stages ...
  {
    id: 'workflow-generation',
    technicalName: 'Workflow Generation & Optimization',
    clarityName: 'We Map Out Your Work Process',
    shortName: 'Workflow Steps',
    description: {
      technical: 'Generate 5-stage workflows with agent assignments and quality gates',
      clarity: 'Creating step-by-step workflows showing who does what and when'
    },
    icon: Workflow,
    duration: '6s',
    phase: 11
  },
  {
    id: 'skills-extraction',
    technicalName: 'Skills & Team Composition Analysis',
    clarityName: 'We Identify Who You Need',
    shortName: 'Team Skills',
    description: {
      technical: 'Extract human skills, certifications, and team composition requirements',
      clarity: 'Figuring out what skills your team needs and how many people to hire'
    },
    icon: Users,
    duration: '5s',
    phase: 12
  }
];
```

2. **Create Stage Showcases**:
   - `WorkflowGenerationShowcase.tsx`
   - `SkillsExtractionShowcase.tsx`

3. **Update Pipeline Display**:
   - Show these as active pipeline stages
   - Display extracted workflows and skills during processing

## Benefits

1. **Complete Story** - Pipeline tells full story from document to team requirements
2. **Visibility** - Users see workflow/skills as core pipeline outputs
3. **Value Communication** - Shows we extract everything needed to execute
4. **Progress Tracking** - Users see these steps happening in real-time

## Visual Flow

```
Document → Requirements → Personas → Patterns → Validation → 
Quality Framework → Decomposition → Business Intelligence → 
UI Generation → Knowledge Graph → **Workflow Generation** → **Skills Extraction**
```

This creates a complete end-to-end pipeline that answers:
- What are the requirements? ✓
- What quality standards? ✓
- What's the workflow? ✓ (NEW)
- Who do we need? ✓ (NEW)
- What interfaces? ✓
- How does it connect? ✓