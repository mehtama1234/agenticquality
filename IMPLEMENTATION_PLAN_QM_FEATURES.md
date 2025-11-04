# QM-Focused Implementation Plan: Backend & Frontend Changes

## Executive Summary
Transform the platform from "technical extraction tool" to "QM operational command center" by adding practical features that Quality Managers actually need for running annotation projects.

## Critical Changes Needed (Top Priority)

### 1. Workflow Designer with Decision Logic

#### Backend Changes:
```python
# In app/pipeline/unified_pipeline.py, enhance _extract_workflow_stages():

def _extract_decision_points(self, content: str, requirements: List[ExtractedRequirement]):
    """Extract if-then-else decision logic from guidelines"""
    decision_patterns = [
        r'[Ii]f\s+(.+?)\s+then\s+(.+?)(?:\s+else\s+(.+?))?',
        r'[Ww]hen\s+(.+?),\s+(.+)',
        r'[Ff]or\s+(.+?)\s+cases?,\s+(.+)',
    ]
    
    decision_points = []
    for pattern in decision_patterns:
        matches = re.finditer(pattern, content, re.IGNORECASE)
        for match in matches:
            decision_points.append({
                "condition": match.group(1),
                "action": match.group(2),
                "else_action": match.group(3) if len(match.groups()) > 2 else None,
                "location": f"line_{content[:match.start()].count(chr(10)) + 1}"
            })
    
    return decision_points

# Add to WorkflowStage dataclass:
decision_points: List[Dict[str, Any]]
error_handling_procedures: List[str]
time_estimates_per_condition: Dict[str, int]
```

#### Frontend Changes:
```typescript
// New component: WorkflowDesigner.tsx
interface WorkflowNode {
  id: string;
  type: 'step' | 'decision' | 'error';
  title: string;
  description: string;
  timeEstimate: number;
  conditions?: {
    if: string;
    then: string;
    else?: string;
  }[];
  nextNodes: string[];
}

export const WorkflowDesigner: React.FC = () => {
  // Visual workflow builder with:
  // - Drag-drop nodes
  // - Decision diamond shapes
  // - Time estimates on each path
  // - Error handling paths in red
  // - Export to training materials
};
```

### 2. Training Content Generator

#### Backend Changes:
```python
# New file: app/pipeline/training/training_content_generator.py

class TrainingContentGeneratorFromExtractedRequirements:
    def generate_training_modules(self, requirements, workflow_stages, quality_rubrics):
        """Generate complete training content"""
        modules = []
        
        # 1. Extract key concepts to teach
        concepts = self._extract_training_concepts(requirements)
        
        # 2. Find good/bad examples from guideline
        examples = self._extract_examples(requirements, quality_rubrics)
        
        # 3. Identify common mistakes
        mistakes = self._identify_common_mistakes(workflow_stages)
        
        # 4. Create quiz questions
        quiz = self._generate_quiz_questions(concepts, examples)
        
        # 5. Build calibration exercises
        calibration = self._create_calibration_exercises(quality_rubrics)
        
        return TrainingPackage(
            modules=modules,
            examples=examples,
            common_mistakes=mistakes,
            quiz_questions=quiz,
            calibration_exercises=calibration,
            estimated_duration_hours=self._estimate_training_time(modules)
        )
```

#### Frontend Changes:
```typescript
// New component: TrainingModuleBuilder.tsx
export const TrainingModuleBuilder: React.FC<{guidelineId: string}> = () => {
  const [modules, setModules] = useState<TrainingModule[]>([]);
  
  return (
    <div className="training-builder">
      <div className="modules-list">
        {modules.map(module => (
          <ModuleCard
            key={module.id}
            module={module}
            onEdit={handleEdit}
            examples={module.examples}
            quiz={module.quiz}
          />
        ))}
      </div>
      
      <div className="training-preview">
        {/* Show what trainees will see */}
        <TrainingPreview modules={modules} />
      </div>
      
      <div className="actions">
        <Button onClick={generatePDF}>Export Training PDF</Button>
        <Button onClick={assignToTeam}>Assign to Team</Button>
      </div>
    </div>
  );
};
```

### 3. Resource Planning Calculator

#### Backend Changes:
```python
# New file: app/pipeline/resource_planning/staffing_calculator.py

class StaffingCalculatorForAnnotationProjects:
    def calculate_staffing_needs(self, workflow_stages, volume_per_day, quality_requirements):
        """Calculate how many people needed"""
        
        staffing_plan = {}
        
        for stage in workflow_stages:
            # Calculate based on:
            # - Time per task
            # - Volume expected
            # - Quality requirements (may need double-checking)
            # - Skill level needed
            
            if stage.requires_human:
                people_needed = self._calculate_people_for_stage(
                    tasks_per_day=volume_per_day,
                    time_per_task=stage.estimated_duration,
                    working_hours_per_person=8,
                    efficiency_factor=0.85  # Account for breaks, meetings
                )
                
                staffing_plan[stage.name] = {
                    "people_needed": people_needed,
                    "skill_level": self._determine_skill_level(stage),
                    "training_required": self._estimate_training_time(stage),
                    "cost_estimate": self._calculate_cost(people_needed, skill_level)
                }
        
        return StaffingPlan(
            total_people_needed=sum(p["people_needed"] for p in staffing_plan.values()),
            by_role=staffing_plan,
            timeline=self._create_hiring_timeline(staffing_plan),
            total_cost=sum(p["cost_estimate"] for p in staffing_plan.values())
        )
```

#### Frontend Changes:
```typescript
// New component: ResourcePlanningDashboard.tsx
export const ResourcePlanningDashboard: React.FC = () => {
  return (
    <div className="resource-planning">
      <Card>
        <CardHeader>Staffing Calculator</CardHeader>
        <CardContent>
          <div className="inputs">
            <Input label="Expected Volume/Day" type="number" />
            <Select label="Project Duration" options={['1 month', '3 months', '6 months']} />
          </div>
          
          <div className="results">
            <StaffingBreakdown>
              {/* Visual breakdown showing:
                  - How many people per role
                  - Skill requirements
                  - Training timeline
                  - Cost projections
              */}
            </StaffingBreakdown>
            
            <Timeline>
              {/* Hiring and training timeline */}
            </Timeline>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
```

### 4. Edge Case Manager

#### Backend Changes:
```python
# Enhance unified_pipeline.py with comprehensive edge case extraction:

def _extract_edge_cases_with_metadata(self, content: str, workflow_stages):
    """Extract edge cases with frequency and handling procedures"""
    
    edge_cases = []
    
    # Pattern matching for edge cases
    edge_patterns = [
        r'(?:rare|unusual|exception|special case|edge case):\s*(.+)',
        r'(?:sometimes|occasionally|infrequently)\s+(.+)',
        r'(?:except when|unless)\s+(.+)',
    ]
    
    for pattern in edge_patterns:
        matches = re.finditer(pattern, content, re.IGNORECASE)
        for match in matches:
            edge_case = {
                "description": match.group(1),
                "frequency_estimate": self._estimate_frequency(match.group(0)),
                "handling_procedure": self._extract_handling_procedure(content, match),
                "severity": self._assess_severity(match.group(1)),
                "escalation_needed": self._needs_escalation(match.group(1))
            }
            edge_cases.append(edge_case)
    
    # Also infer edge cases from workflow
    inferred_edges = self._infer_edge_cases_from_workflow(workflow_stages)
    edge_cases.extend(inferred_edges)
    
    return edge_cases
```

#### Frontend Changes:
```typescript
// New component: EdgeCaseManager.tsx
export const EdgeCaseManager: React.FC = () => {
  const [edgeCases, setEdgeCases] = useState<EdgeCase[]>([]);
  const [filter, setFilter] = useState<'frequency' | 'severity'>('frequency');
  
  return (
    <div className="edge-case-manager">
      <Tabs>
        <TabsList>
          <TabsTrigger value="catalog">Edge Case Catalog</TabsTrigger>
          <TabsTrigger value="simulator">Test Scenarios</TabsTrigger>
          <TabsTrigger value="training">Training Cases</TabsTrigger>
        </TabsList>
        
        <TabsContent value="catalog">
          <EdgeCaseCatalog 
            cases={edgeCases}
            onAddHandlingProcedure={handleAddProcedure}
            onEstimateFrequency={handleEstimateFrequency}
          />
        </TabsContent>
        
        <TabsContent value="simulator">
          <EdgeCaseSimulator 
            cases={edgeCases}
            onTestScenario={handleTestScenario}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
```

### 5. Interface Requirements Designer

#### Backend Changes:
```python
# New file: app/pipeline/interface_design/interface_requirements_extractor.py

class InterfaceRequirementsExtractorFromGuidelines:
    def extract_interface_specifications(self, requirements, data_specs, quality_rubrics):
        """Extract what annotation interface needs"""
        
        interface_spec = {
            "fields": self._extract_required_fields(requirements),
            "validations": self._extract_validation_rules(requirements),
            "layouts": self._suggest_optimal_layout(requirements),
            "shortcuts": self._generate_keyboard_shortcuts(requirements),
            "help_content": self._generate_contextual_help(requirements),
            "error_messages": self._create_error_messages(requirements)
        }
        
        # Generate mockup data
        mockup = self._generate_interface_mockup(interface_spec)
        
        return InterfaceSpecification(
            fields=interface_spec["fields"],
            validations=interface_spec["validations"],
            mockup_html=mockup,
            estimated_completion_time=self._estimate_annotation_time(interface_spec)
        )
```

#### Frontend Changes:
```typescript
// New component: InterfaceRequirementsDesigner.tsx
export const InterfaceRequirementsDesigner: React.FC = () => {
  return (
    <div className="interface-designer">
      <div className="requirements-panel">
        <h3>Extracted Interface Needs</h3>
        <FieldList fields={extractedFields} />
        <ValidationRules rules={validationRules} />
      </div>
      
      <div className="mockup-panel">
        <h3>Interface Mockup</h3>
        <MockupCanvas>
          {/* Drag-drop interface builder */}
          <DraggableField type="text" label="Finding" />
          <DraggableField type="select" label="Severity" options={[1,2,3,4,5]} />
          <DraggableField type="textarea" label="Notes" />
        </MockupCanvas>
      </div>
      
      <div className="preview-panel">
        <h3>Worker View Preview</h3>
        <AnnotationInterfacePreview fields={fields} />
      </div>
    </div>
  );
};
```

### 6. QM Operational Dashboard

#### Frontend Changes:
```typescript
// New component: QMOperationalDashboard.tsx
export const QMOperationalDashboard: React.FC = () => {
  return (
    <div className="qm-dashboard">
      <div className="quick-stats grid grid-cols-4 gap-4">
        <StatCard title="Workers Active" value={activeWorkers} target={plannedWorkers} />
        <StatCard title="Quality Score" value={qualityScore} target={95} />
        <StatCard title="Throughput" value={throughputPerHour} target={targetThroughput} />
        <StatCard title="Training Progress" value={trainedWorkers} target={totalWorkers} />
      </div>
      
      <div className="main-tools grid grid-cols-3 gap-4 mt-6">
        <ToolCard
          title="Workflow Manager"
          description="Design and monitor workflows"
          icon={<Workflow />}
          onClick={() => navigate('/qm/workflow')}
          alerts={workflowAlerts}
        />
        
        <ToolCard
          title="Training Center"
          description="Create and track training"
          icon={<GraduationCap />}
          onClick={() => navigate('/qm/training')}
          progress={trainingProgress}
        />
        
        <ToolCard
          title="Quality Monitor"
          description="Real-time quality tracking"
          icon={<Target />}
          onClick={() => navigate('/qm/quality')}
          status={qualityStatus}
        />
      </div>
      
      <div className="alerts-section mt-6">
        <h3>Requires Attention</h3>
        <AlertsList>
          <Alert severity="high">5 edge cases need handling procedures</Alert>
          <Alert severity="medium">Training module outdated for Team B</Alert>
          <Alert severity="low">Consider hiring 2 more reviewers next week</Alert>
        </AlertsList>
      </div>
    </div>
  );
};
```

## Implementation Timeline

### Week 1: Foundation
1. **Day 1-2**: Backend enhancement for decision extraction and edge cases
2. **Day 3-4**: Workflow Designer component (frontend)
3. **Day 5**: Integration and testing

### Week 2: Training & Resources
1. **Day 1-2**: Training content generator (backend)
2. **Day 3-4**: Training Module Builder (frontend)
3. **Day 5**: Resource Planning Calculator

### Week 3: Advanced Features
1. **Day 1-2**: Interface Requirements Designer
2. **Day 3-4**: Edge Case Manager
3. **Day 5**: QM Operational Dashboard

### Week 4: Polish & Integration
1. **Day 1-2**: API integration for all components
2. **Day 3-4**: WebSocket for real-time updates
3. **Day 5**: Testing and refinement

## Success Metrics

### For QMs:
- Time to create training: 4 hours → 30 minutes
- Time to plan resources: 2 days → 2 hours
- Edge case discovery: 60% → 95%
- Workflow clarity: "Confusing" → "Crystal clear"

### For Business:
- Project setup time: 2 weeks → 3 days
- Quality issues: 15% → 5%
- Worker confusion: High → Minimal
- Scaling capability: 10x easier

## Key Insight

Stop building for engineers. Start building for QMs who need to:
1. Train people quickly
2. Handle real-world messiness
3. Monitor quality in real-time
4. Scale operations smoothly

The backend has the data. Now make it useful for the people who actually run annotation projects.