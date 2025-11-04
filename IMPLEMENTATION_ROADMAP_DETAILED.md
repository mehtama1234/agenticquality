# Implementation Roadmap: From Academic Tool to QM Operational Platform

## Phase 1: Backend Enhanced Extraction (Week 1)

### 1. Enhanced PDF Parsing with Table Intelligence

#### File: `app/pipeline/enhanced_pdf_parser.py`
```python
class EnhancedPDFParserForQMExtraction:
    """PDF parser that understands QM-relevant structures"""
    
    def parse_with_qm_intelligence(self, pdf_path: str) -> QMRichExtraction:
        """Parse PDF understanding tables, decision trees, examples"""
        
        # Use pdfplumber for structured extraction
        basic_extraction = self._extract_basic_content(pdf_path)
        tables = self._extract_tables_with_context(pdf_path)
        
        # Analyze table types for QM relevance
        scoring_rubrics = self._identify_scoring_tables(tables)
        workflow_matrices = self._identify_workflow_tables(tables)
        example_tables = self._identify_training_examples(tables)
        
        # Extract decision logic from text
        decision_trees = self._extract_decision_logic(basic_extraction.text)
        
        # Combine for rich context
        return QMRichExtraction(
            workflow_procedures=self._extract_detailed_procedures(basic_extraction.text),
            decision_trees=decision_trees,
            scoring_rubrics=scoring_rubrics,
            training_examples=example_tables,
            quality_criteria=self._extract_quality_standards(tables),
            edge_cases=self._extract_edge_cases_with_context(basic_extraction.text)
        )
    
    def _extract_decision_logic(self, content: str) -> List[DecisionNode]:
        """Extract if-then-else logic from guidelines"""
        decision_patterns = [
            r'[Ii]f\s+(.+?)\s+then\s+(.+?)(?:\s+else\s+(.+?))?[\.|\n]',
            r'Exit Clause:\s*If\s+(.+?),?\s+then\s+(.+?)[\.\n]',
            r'Skip Clause:\s*If\s+(.+?),?\s+then\s+(.+?)[\.\n]',
            r'[Ww]hen\s+(.+?),\s+(.+?)[\.\n]'
        ]
        
        decision_nodes = []
        for pattern in decision_patterns:
            matches = re.finditer(pattern, content, re.IGNORECASE | re.DOTALL)
            for match in matches:
                decision_nodes.append(DecisionNode(
                    condition=match.group(1).strip(),
                    action_if_true=match.group(2).strip(),
                    action_if_false=match.group(3).strip() if len(match.groups()) > 2 else None,
                    node_type=self._classify_decision_type(match.group(0))
                ))
        
        return decision_nodes
    
    def _extract_detailed_procedures(self, content: str) -> List[DetailedWorkflowStep]:
        """Extract rich workflow steps with sub-questions"""
        
        # Find step sections
        step_pattern = r'(Step\s+\d+[^:]*:?\s*[^\n]+)(.*?)(?=Step\s+\d+|$)'
        steps = []
        
        for match in re.finditer(step_pattern, content, re.IGNORECASE | re.DOTALL):
            step_title = match.group(1).strip()
            step_content = match.group(2).strip()
            
            # Extract sub-questions
            questions = self._extract_questions_from_step(step_content)
            
            # Extract guidelines
            guidelines = self._extract_guidelines_from_step(step_content)
            
            # Extract examples
            examples = self._extract_examples_from_step(step_content)
            
            # Estimate complexity/time
            complexity = self._estimate_step_complexity(step_content, questions)
            
            steps.append(DetailedWorkflowStep(
                title=step_title,
                questions=questions,
                guidelines=guidelines,
                examples=examples,
                estimated_time_minutes=complexity.time_estimate,
                failure_scenarios=self._extract_failure_scenarios(step_content),
                success_criteria=self._extract_success_criteria(step_content)
            ))
        
        return steps
```

### 2. QM Resource Calculator

#### File: `app/pipeline/qm_resource_calculator.py`
```python
class QMResourceCalculatorFromGuidelines:
    """Calculate staffing, training, and resource needs from guidelines"""
    
    def calculate_operational_requirements(self, extracted_procedures: List[DetailedWorkflowStep]) -> QMResourcePlan:
        """Calculate everything QM needs to run this project"""
        
        # Calculate timing requirements
        total_time_per_item = sum(step.estimated_time_minutes for step in extracted_procedures)
        complexity_multiplier = self._calculate_complexity_multiplier(extracted_procedures)
        actual_time_per_item = total_time_per_item * complexity_multiplier
        
        # Calculate staffing needs
        people_needed = self._calculate_staffing_requirements(
            time_per_item=actual_time_per_item,
            expected_volume_per_day=1000,  # Default, can be configured
            working_hours_per_person=7,    # Account for breaks, meetings
            quality_overhead=1.2           # QA, training, rework
        )
        
        # Calculate training requirements
        training_plan = self._generate_training_plan(extracted_procedures)
        
        # Generate interface requirements
        interface_specs = self._derive_interface_requirements(extracted_procedures)
        
        # Calculate quality monitoring needs
        quality_plan = self._design_quality_monitoring(extracted_procedures)
        
        return QMResourcePlan(
            staffing=StaffingPlan(
                total_people_needed=people_needed,
                skill_requirements=self._extract_skill_requirements(extracted_procedures),
                training_duration_hours=training_plan.total_hours,
                ramp_up_time_weeks=self._estimate_ramp_up_time(training_plan)
            ),
            training=training_plan,
            interface_requirements=interface_specs,
            quality_monitoring=quality_plan,
            cost_projections=self._calculate_cost_projections(people_needed, training_plan)
        )
    
    def _generate_training_plan(self, procedures: List[DetailedWorkflowStep]) -> TrainingPlan:
        """Generate comprehensive training plan from procedures"""
        
        modules = []
        for step in procedures:
            # Create training module for each complex step
            if len(step.questions) > 1 or step.estimated_time_minutes > 5:
                module = TrainingModule(
                    name=f"Training: {step.title}",
                    learning_objectives=self._extract_learning_objectives(step),
                    content_sections=[
                        TrainingSection(
                            title="Overview",
                            content=step.title,
                            duration_minutes=5
                        ),
                        TrainingSection(
                            title="Detailed Procedures",
                            content=self._format_procedures_for_training(step.questions),
                            duration_minutes=15
                        ),
                        TrainingSection(
                            title="Common Mistakes",
                            content=self._extract_failure_scenarios_for_training(step.failure_scenarios),
                            duration_minutes=10
                        ),
                        TrainingSection(
                            title="Practice Examples",
                            content=step.examples,
                            duration_minutes=20
                        )
                    ],
                    quiz_questions=self._generate_quiz_from_step(step),
                    pass_threshold=85
                )
                modules.append(module)
        
        return TrainingPlan(
            modules=modules,
            total_hours=sum(m.total_duration_minutes for m in modules) / 60,
            certification_requirements=self._define_certification_requirements(procedures),
            refresh_schedule_weeks=self._calculate_refresh_schedule(procedures)
        )
```

### 3. Enhanced Unified Pipeline Integration

#### Modify: `app/pipeline/unified_pipeline.py`
```python
# Add to UnifiedGuidelinePipeline class

def process_guideline_with_qm_enhancement(self, pdf_path: str, metadata: Dict[str, Any]) -> Dict[str, Any]:
    """Enhanced processing for QM operational needs"""
    
    # Stage 1: Enhanced PDF extraction
    enhanced_parser = EnhancedPDFParserForQMExtraction()
    rich_extraction = enhanced_parser.parse_with_qm_intelligence(pdf_path)
    
    # Stage 2: Original unified pipeline processing
    basic_results = self.process_guideline(rich_extraction.text_content, metadata)
    
    # Stage 3: QM resource calculation
    resource_calculator = QMResourceCalculatorFromGuidelines()
    operational_requirements = resource_calculator.calculate_operational_requirements(
        rich_extraction.workflow_procedures
    )
    
    # Stage 4: Training content generation
    training_generator = TrainingContentGeneratorFromProcedures()
    training_materials = training_generator.generate_complete_training_package(
        rich_extraction.workflow_procedures,
        rich_extraction.training_examples
    )
    
    # Stage 5: Interface specification generation
    interface_generator = InterfaceSpecificationGeneratorFromWorkflow()
    interface_specs = interface_generator.generate_annotation_interface_mockup(
        rich_extraction.workflow_procedures
    )
    
    # Combine all results
    return {
        **basic_results,
        "qm_operational_guide": {
            "resource_planning": operational_requirements,
            "training_materials": training_materials,
            "interface_specifications": interface_specs,
            "decision_trees": rich_extraction.decision_trees,
            "edge_case_catalog": rich_extraction.edge_cases,
            "implementation_timeline": self._generate_implementation_timeline(operational_requirements)
        }
    }
```

## Phase 2: Frontend QM Dashboard (Week 2)

### 1. QM Operational Dashboard

#### File: `src/components/qm/QMOperationalDashboard.tsx`
```typescript
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Users, Clock, CheckCircle, AlertTriangle, FileText, Settings } from 'lucide-react';

interface QMDashboardProps {
  guidelineId: string;
  projectName: string;
}

export const QMOperationalDashboard: React.FC<QMDashboardProps> = ({ guidelineId, projectName }) => {
  const [qmData, setQmData] = useState<QMOperationalData | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchQMOperationalData(guidelineId).then(data => {
      setQmData(data);
      setLoading(false);
    });
  }, [guidelineId]);
  
  if (loading) return <LoadingSpinner />;
  if (!qmData) return <ErrorMessage />;
  
  return (
    <div className="qm-dashboard space-y-6">
      {/* Header with project status */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{projectName} - QM Dashboard</h1>
          <p className="text-muted-foreground">Complete operational control center</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Export Setup Guide
          </Button>
          <Button>
            <Settings className="w-4 h-4 mr-2" />
            Configure Project
          </Button>
        </div>
      </div>
      
      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatusCard
          title="Team Size"
          value={`${qmData.resource_planning.staffing.total_people_needed} people`}
          icon={<Users />}
          status={qmData.staffing_status}
          subtitle="Based on workflow complexity"
        />
        <StatusCard
          title="Training Required"
          value={`${qmData.resource_planning.training.total_hours}h`}
          icon={<Clock />}
          status="pending"
          subtitle={`${qmData.resource_planning.training.modules.length} modules`}
        />
        <StatusCard
          title="Implementation Readiness"
          value={`${Math.round(qmData.implementation_readiness * 100)}%`}
          icon={<CheckCircle />}
          status={qmData.implementation_readiness > 0.8 ? "ready" : "needs_work"}
        />
        <StatusCard
          title="Critical Issues"
          value={qmData.critical_issues.length}
          icon={<AlertTriangle />}
          status={qmData.critical_issues.length > 0 ? "warning" : "good"}
          subtitle="Require attention"
        />
      </div>
      
      {/* Main content tabs */}
      <Tabs defaultValue="workflow" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="workflow">Workflow Design</TabsTrigger>
          <TabsTrigger value="staffing">Staffing Plan</TabsTrigger>
          <TabsTrigger value="training">Training Builder</TabsTrigger>
          <TabsTrigger value="quality">Quality Control</TabsTrigger>
          <TabsTrigger value="interface">Interface Design</TabsTrigger>
          <TabsTrigger value="timeline">Implementation</TabsTrigger>
        </TabsList>
        
        <TabsContent value="workflow" className="space-y-4">
          <WorkflowDesignerView 
            procedures={qmData.workflow_procedures}
            decisionTrees={qmData.decision_trees}
            onUpdateWorkflow={handleWorkflowUpdate}
          />
        </TabsContent>
        
        <TabsContent value="staffing" className="space-y-4">
          <StaffingPlanView 
            staffingPlan={qmData.resource_planning.staffing}
            costProjections={qmData.resource_planning.cost_projections}
            onUpdateStaffing={handleStaffingUpdate}
          />
        </TabsContent>
        
        <TabsContent value="training" className="space-y-4">
          <TrainingBuilderView 
            trainingPlan={qmData.resource_planning.training}
            trainingMaterials={qmData.training_materials}
            onGenerateContent={handleTrainingGeneration}
          />
        </TabsContent>
        
        <TabsContent value="quality" className="space-y-4">
          <QualityControlView 
            qualityPlan={qmData.resource_planning.quality_monitoring}
            edgeCases={qmData.edge_case_catalog}
            onSetupQuality={handleQualitySetup}
          />
        </TabsContent>
        
        <TabsContent value="interface" className="space-y-4">
          <InterfaceDesignerView 
            interfaceSpecs={qmData.interface_specifications}
            workflowProcedures={qmData.workflow_procedures}
            onGenerateMockup={handleInterfaceGeneration}
          />
        </TabsContent>
        
        <TabsContent value="timeline" className="space-y-4">
          <ImplementationTimelineView 
            timeline={qmData.implementation_timeline}
            milestones={qmData.milestones}
            onUpdateTimeline={handleTimelineUpdate}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
```

### 2. Workflow Designer with Decision Trees

#### File: `src/components/qm/WorkflowDesignerView.tsx`
```typescript
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, PauseCircle, AlertCircle, CheckCircle } from 'lucide-react';

interface WorkflowDesignerViewProps {
  procedures: DetailedWorkflowStep[];
  decisionTrees: DecisionNode[];
  onUpdateWorkflow: (updatedProcedures: DetailedWorkflowStep[]) => void;
}

export const WorkflowDesignerView: React.FC<WorkflowDesignerViewProps> = ({
  procedures,
  decisionTrees,
  onUpdateWorkflow
}) => {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Workflow Overview */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Workflow Steps
              <Button variant="outline" size="sm">
                <PlayCircle className="w-4 h-4 mr-2" />
                Test Workflow
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {procedures.map((step, index) => (
                <WorkflowStepCard
                  key={step.id}
                  step={step}
                  stepNumber={index + 1}
                  isSelected={selectedStep === step.id}
                  onClick={() => setSelectedStep(step.id)}
                  decisionNodes={decisionTrees.filter(dt => dt.relatedStep === step.id)}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Step Details Panel */}
      <div className="space-y-4">
        {selectedStep && (
          <StepDetailsPanel 
            step={procedures.find(p => p.id === selectedStep)!}
            onUpdateStep={handleStepUpdate}
          />
        )}
        
        {/* Workflow Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Workflow Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <MetricItem 
              label="Total Time"
              value={`${procedures.reduce((sum, p) => sum + p.estimated_time_minutes, 0)} min`}
              icon={<Clock />}
            />
            <MetricItem 
              label="Decision Points"
              value={decisionTrees.length}
              icon={<AlertCircle />}
            />
            <MetricItem 
              label="Quality Gates"
              value={procedures.filter(p => p.hasQualityGate).length}
              icon={<CheckCircle />}
            />
            <MetricItem 
              label="Complexity Score"
              value={calculateComplexityScore(procedures)}
              icon={<TrendingUp />}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const WorkflowStepCard: React.FC<{
  step: DetailedWorkflowStep;
  stepNumber: number;
  isSelected: boolean;
  onClick: () => void;
  decisionNodes: DecisionNode[];
}> = ({ step, stepNumber, isSelected, onClick, decisionNodes }) => {
  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Step {stepNumber}</Badge>
              <h3 className="font-medium">{step.title}</h3>
            </div>
            
            <div className="mt-2 space-y-1">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>⏱️ {step.estimated_time_minutes} min</span>
                <span>❓ {step.questions.length} questions</span>
                {decisionNodes.length > 0 && (
                  <span>🔀 {decisionNodes.length} decisions</span>
                )}
              </div>
            </div>
            
            {/* Decision Flow Preview */}
            {decisionNodes.length > 0 && (
              <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                <strong>Decision Logic:</strong>
                {decisionNodes.slice(0, 2).map((node, idx) => (
                  <div key={idx} className="mt-1">
                    If {node.condition} → {node.action_if_true}
                  </div>
                ))}
                {decisionNodes.length > 2 && (
                  <div className="text-muted-foreground">+{decisionNodes.length - 2} more...</div>
                )}
              </div>
            )}
          </div>
          
          <div className="flex flex-col items-end space-y-1">
            <Badge variant={getStepStatusVariant(step.status)}>
              {step.status}
            </Badge>
            {step.hasQualityGate && (
              <Badge variant="secondary" size="sm">Quality Gate</Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
```

### 3. Training Module Builder

#### File: `src/components/qm/TrainingBuilderView.tsx`
```typescript
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Users, Clock, Award, Download } from 'lucide-react';

interface TrainingBuilderViewProps {
  trainingPlan: TrainingPlan;
  trainingMaterials: TrainingMaterials;
  onGenerateContent: (moduleId: string) => void;
}

export const TrainingBuilderView: React.FC<TrainingBuilderViewProps> = ({
  trainingPlan,
  trainingMaterials,
  onGenerateContent
}) => {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  
  return (
    <div className="space-y-6">
      {/* Training Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Training Modules</p>
                <p className="text-2xl font-bold">{trainingPlan.modules.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Total Duration</p>
                <p className="text-2xl font-bold">{trainingPlan.total_hours}h</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">Trainees/Cohort</p>
                <p className="text-2xl font-bold">15</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium">Pass Threshold</p>
                <p className="text-2xl font-bold">85%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Training Modules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Training Modules
            <div className="space-x-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export All
              </Button>
              <Button size="sm">
                Generate Missing Content
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {trainingPlan.modules.map((module, index) => (
              <TrainingModuleCard
                key={module.id}
                module={module}
                moduleNumber={index + 1}
                generatedContent={trainingMaterials.modules.find(m => m.id === module.id)}
                onSelect={() => setSelectedModule(module.id)}
                onGenerate={() => onGenerateContent(module.id)}
              />
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Module Detail View */}
      {selectedModule && (
        <TrainingModuleDetailView 
          module={trainingPlan.modules.find(m => m.id === selectedModule)!}
          generatedContent={trainingMaterials.modules.find(m => m.id === selectedModule)}
        />
      )}
    </div>
  );
};

const TrainingModuleCard: React.FC<{
  module: TrainingModule;
  moduleNumber: number;
  generatedContent?: GeneratedTrainingContent;
  onSelect: () => void;
  onGenerate: () => void;
}> = ({ module, moduleNumber, generatedContent, onSelect, onGenerate }) => {
  const completionPercentage = generatedContent ? 
    (generatedContent.completedSections.length / module.content_sections.length) * 100 : 0;
  
  return (
    <Card className="cursor-pointer hover:shadow-md transition-all" onClick={onSelect}>
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline">Module {moduleNumber}</Badge>
                <h3 className="font-medium">{module.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {module.content_sections.length} sections • {module.total_duration_minutes} min
              </p>
            </div>
            <Badge variant={completionPercentage === 100 ? "default" : "secondary"}>
              {completionPercentage}% Ready
            </Badge>
          </div>
          
          <Progress value={completionPercentage} className="h-2" />
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {module.quiz_questions.length} quiz questions
            </span>
            {completionPercentage < 100 && (
              <Button variant="outline" size="sm" onClick={(e) => {
                e.stopPropagation();
                onGenerate();
              }}>
                Generate Content
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
```

## Phase 3: Integration & Testing (Week 3)

### 1. API Endpoints for QM Features

#### File: `app/api/v1/qm_operations.py`
```python
from fastapi import APIRouter, HTTPException, Depends
from typing import Dict, Any
import asyncio

router = APIRouter(prefix="/api/v1/qm", tags=["QM Operations"])

@router.post("/guidelines/{guideline_id}/process")
async def process_guideline_for_qm(
    guideline_id: str,
    pdf_file: UploadFile = File(...),
    project_config: QMProjectConfig = Body(...)
) -> QMOperationalGuide:
    """Process guideline and generate complete QM operational guide"""
    
    # Save uploaded file
    pdf_path = await save_uploaded_file(pdf_file)
    
    # Process with enhanced pipeline
    pipeline = UnifiedGuidelinePipeline()
    results = pipeline.process_guideline_with_qm_enhancement(
        pdf_path=pdf_path,
        metadata={
            "guideline_id": guideline_id,
            "client": project_config.client_name,
            "domain": project_config.domain,
            "expected_volume": project_config.expected_volume_per_day
        }
    )
    
    return results

@router.get("/guidelines/{guideline_id}/operational-guide")
async def get_qm_operational_guide(guideline_id: str) -> QMOperationalGuide:
    """Get complete operational guide for QM"""
    guide = await get_cached_qm_guide(guideline_id)
    if not guide:
        raise HTTPException(status_code=404, detail="Operational guide not found")
    return guide

@router.post("/training/{module_id}/generate-content")
async def generate_training_content(
    module_id: str,
    generation_config: TrainingGenerationConfig
) -> GeneratedTrainingContent:
    """Generate training content for specific module"""
    
    generator = TrainingContentGeneratorFromProcedures()
    content = await generator.generate_module_content(
        module_id=module_id,
        config=generation_config
    )
    
    return content

@router.post("/interface/{guideline_id}/generate-mockup")
async def generate_interface_mockup(
    guideline_id: str,
    mockup_config: InterfaceMockupConfig
) -> InterfaceSpecification:
    """Generate annotation interface mockup"""
    
    procedures = await get_workflow_procedures(guideline_id)
    generator = InterfaceSpecificationGeneratorFromWorkflow()
    
    mockup = generator.generate_annotation_interface_mockup(
        procedures=procedures,
        config=mockup_config
    )
    
    return mockup

@router.get("/staffing/{guideline_id}/calculate")
async def calculate_staffing_requirements(
    guideline_id: str,
    volume_per_day: int = 1000,
    working_hours_per_day: int = 7
) -> StaffingCalculation:
    """Calculate staffing requirements for project"""
    
    procedures = await get_workflow_procedures(guideline_id)
    calculator = QMResourceCalculatorFromGuidelines()
    
    staffing = calculator.calculate_staffing_requirements(
        procedures=procedures,
        volume_per_day=volume_per_day,
        working_hours_per_day=working_hours_per_day
    )
    
    return staffing
```

### 2. Real-time Updates with WebSocket

#### File: `app/websocket/qm_updates.py`
```python
from fastapi import WebSocket, WebSocketDisconnect
from typing import Dict, List
import asyncio
import json

class QMWebSocketManager:
    def __init__(self):
        self.active_connections: Dict[str, List[WebSocket]] = {}
    
    async def connect(self, websocket: WebSocket, guideline_id: str):
        await websocket.accept()
        if guideline_id not in self.active_connections:
            self.active_connections[guideline_id] = []
        self.active_connections[guideline_id].append(websocket)
    
    def disconnect(self, websocket: WebSocket, guideline_id: str):
        if guideline_id in self.active_connections:
            self.active_connections[guideline_id].remove(websocket)
    
    async def send_qm_update(self, guideline_id: str, update: QMUpdate):
        if guideline_id in self.active_connections:
            for connection in self.active_connections[guideline_id]:
                try:
                    await connection.send_text(json.dumps(update.dict()))
                except:
                    # Remove disconnected clients
                    self.active_connections[guideline_id].remove(connection)

manager = QMWebSocketManager()

@app.websocket("/ws/qm/{guideline_id}")
async def qm_websocket_endpoint(websocket: WebSocket, guideline_id: str):
    await manager.connect(websocket, guideline_id)
    try:
        while True:
            # Keep connection alive
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket, guideline_id)
```

## Success Metrics

### Week 1 - Backend Enhancement
- ✅ Extract decision trees from real Amazon SOP
- ✅ Generate 80% accurate time estimates
- ✅ Create training content from examples
- ✅ Calculate staffing needs within 20% accuracy

### Week 2 - Frontend QM Tools  
- ✅ QM can design workflow visually
- ✅ Generate training modules automatically
- ✅ Calculate and display resource requirements
- ✅ Show interface mockups

### Week 3 - End-to-End Demo
- ✅ Upload Amazon SOP → Complete QM operational guide in 5 minutes
- ✅ QM can use output to run project immediately
- ✅ All edge cases and training content generated
- ✅ Resource planning accurate enough for real use

This transforms the platform from an academic extraction tool to a practical QM operational command center.