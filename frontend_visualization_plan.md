# Frontend Visualization Plan for Guideline Processing Pipeline

## 🎯 Overview

We'll modify the existing `backend-app-clean` frontend to create a comprehensive visualization system for our guideline processing pipeline results. The frontend already has components we can adapt.

## 📊 Visualization Requirements

### **1. Pipeline Overview Dashboard**
Show the complete pipeline status and navigation to different stages.

### **2. Extraction Results Viewer**
Display extracted requirements with confidence levels, assumptions, and open questions.

### **3. Agent Definition Explorer**
Visualize AI agents, quality agents, and rubrics with their relationships.

### **4. Workflow Execution Visualizer**
Show workflow steps, agent assignments, and human resource requirements.

### **5. Knowledge Graph Explorer**
Interactive graph visualization with query capabilities.

## 🏗️ Component Architecture

### **Existing Components to Leverage**

```typescript
// Components we can adapt:
├── WorkflowBuilder.tsx       → Adapt for workflow visualization
├── AIAgentsManagement.tsx    → Show agent definitions
├── HumanInLoopObservability.tsx → Display human roles/skills
├── PMDashboard.tsx          → Pipeline overview dashboard
└── AnimatedMetricCounter.tsx → Show statistics/metrics
```

### **New Components Needed**

```typescript
// New components to create:
├── pipeline/
│   ├── PipelineOverview.tsx          // Main dashboard
│   ├── ExtractionResultsViewer.tsx   // Stage 1 results
│   ├── AgentDefinitionExplorer.tsx   // Stage 2 results
│   ├── WorkflowExecutionVisualizer.tsx // Stage 3 results
│   └── KnowledgeGraphExplorer.tsx    // Stage 4 results
├── visualization/
│   ├── ConfidenceLevelIndicator.tsx  // Show confidence visually
│   ├── SourceTypeDisplay.tsx         // Explicit/Inferred/Assumed
│   ├── TraceabilityView.tsx          // Show relationships
│   └── QueryInterface.tsx            // Graph query UI
└── common/
    ├── EntityCard.tsx                 // Reusable entity display
    ├── RelationshipLine.tsx           // Connection visualization
    └── FilterPanel.tsx                // Filter by confidence/type
```

## 💻 Implementation Plan

### **Phase 1: Pipeline Dashboard (Week 1)**

#### **1.1 Pipeline Overview Component**
```tsx
interface PipelineOverviewProps {
  guidelines: Guideline[];
  currentStage: PipelineStage;
  statistics: PipelineStats;
}

const PipelineOverview: React.FC<PipelineOverviewProps> = () => {
  return (
    <div className="pipeline-dashboard">
      {/* Stage Progress Indicator */}
      <StageProgress 
        stages={['Extraction', 'Agent Definition', 'Workflow Planning', 'Knowledge Graph']}
        currentStage={currentStage}
      />
      
      {/* Key Metrics */}
      <div className="metrics-grid">
        <MetricCard 
          title="Requirements Extracted" 
          value={stats.totalRequirements}
          breakdown={{
            explicit: stats.explicitCount,
            inferred: stats.inferredCount,
            assumed: stats.assumedCount
          }}
        />
        <MetricCard title="AI Agents Defined" value={stats.aiAgents} />
        <MetricCard title="Human Roles" value={stats.humanRoles} />
        <MetricCard title="Confidence Score" value={stats.avgConfidence} />
      </div>
      
      {/* Navigation to Stages */}
      <StageNavigation onStageSelect={handleStageSelect} />
    </div>
  );
};
```

#### **1.2 Stage Progress Visualization**
```tsx
const StageProgress: React.FC<StageProgressProps> = ({ stages, currentStage }) => {
  return (
    <div className="stage-progress">
      {stages.map((stage, index) => (
        <div key={stage} className={`stage-item ${getStageStatus(index, currentStage)}`}>
          <div className="stage-icon">{getStageIcon(stage)}</div>
          <div className="stage-name">{stage}</div>
          <div className="stage-status">{getStageStatusText(index, currentStage)}</div>
        </div>
      ))}
    </div>
  );
};
```

### **Phase 2: Extraction Results Viewer (Week 1-2)**

#### **2.1 Requirements Display with Confidence**
```tsx
interface ExtractionResultsViewerProps {
  requirements: ExtractedRequirement[];
  assumptions: Assumption[];
  questions: OpenQuestion[];
}

const ExtractionResultsViewer: React.FC<ExtractionResultsViewerProps> = () => {
  const [filter, setFilter] = useState<SourceType | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  return (
    <div className="extraction-results">
      {/* Filter Panel */}
      <FilterPanel 
        onSourceTypeChange={setFilter}
        onCategoryChange={setSelectedCategory}
        categories={extractCategories(requirements)}
      />
      
      {/* Requirements Grid */}
      <div className="requirements-grid">
        {filteredRequirements.map(req => (
          <RequirementCard 
            key={req.id}
            requirement={req}
            showTraceability={true}
          />
        ))}
      </div>
      
      {/* Assumptions Registry */}
      <AssumptionsPanel 
        assumptions={assumptions}
        onValidate={handleAssumptionValidation}
      />
      
      {/* Open Questions */}
      <OpenQuestionsPanel 
        questions={questions}
        onResearch={handleQuestionResearch}
      />
    </div>
  );
};
```

#### **2.2 Requirement Card with Visual Indicators**
```tsx
const RequirementCard: React.FC<RequirementCardProps> = ({ requirement }) => {
  return (
    <div className={`requirement-card ${requirement.sourceType}`}>
      <div className="requirement-header">
        <SourceTypeIndicator type={requirement.sourceType} />
        <ConfidenceLevelBadge level={requirement.confidence} />
      </div>
      
      <div className="requirement-text">{requirement.text}</div>
      
      {requirement.evidence && (
        <div className="evidence-section">
          <span className="evidence-label">Evidence:</span>
          <span className="evidence-text">{requirement.evidence}</span>
        </div>
      )}
      
      {requirement.riskAssessment && (
        <RiskIndicator risk={requirement.riskAssessment} />
      )}
      
      <div className="requirement-actions">
        <button onClick={() => showTraceability(requirement.id)}>
          View Impact
        </button>
      </div>
    </div>
  );
};
```

### **Phase 3: Agent & Workflow Visualization (Week 2)**

#### **3.1 Agent Definition Explorer**
```tsx
const AgentDefinitionExplorer: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  
  return (
    <div className="agent-explorer">
      {/* Agent Categories */}
      <div className="agent-categories">
        <CategoryTab label="AI Agents" count={aiAgents.length} />
        <CategoryTab label="Quality Agents" count={qualityAgents.length} />
        <CategoryTab label="Quality Rubrics" count={rubrics.length} />
      </div>
      
      {/* Agent Grid */}
      <div className="agent-grid">
        {agents.map(agent => (
          <AgentCard 
            agent={agent}
            onClick={() => setSelectedAgent(agent)}
            showConfidence={true}
            showSource={true}
          />
        ))}
      </div>
      
      {/* Agent Details Panel */}
      {selectedAgent && (
        <AgentDetailsPanel 
          agent={selectedAgent}
          rubrics={getRelatedRubrics(selectedAgent)}
          requirements={getSourceRequirements(selectedAgent)}
        />
      )}
    </div>
  );
};
```

#### **3.2 Workflow Execution Visualizer**
Adapt the existing WorkflowBuilder component:

```tsx
const WorkflowExecutionVisualizer: React.FC = () => {
  return (
    <div className="workflow-visualizer">
      {/* Workflow Steps Flow */}
      <ReactFlow
        nodes={workflowNodes}
        edges={workflowEdges}
        nodeTypes={nodeTypes}
      >
        <Controls />
        <Background />
      </ReactFlow>
      
      {/* Step Details Sidebar */}
      <StepDetailsSidebar 
        step={selectedStep}
        showAgentAssignments={true}
        showAutomationLevel={true}
        showDuration={true}
      />
      
      {/* Human Resources Panel */}
      <HumanResourcesPanel 
        roles={humanRoles}
        skillsets={skillsets}
        showSourceType={true}
        showCost={true}
      />
    </div>
  );
};
```

### **Phase 4: Knowledge Graph Explorer (Week 2-3)**

#### **4.1 Interactive Graph Visualization**
```tsx
const KnowledgeGraphExplorer: React.FC = () => {
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [queryMode, setQueryMode] = useState(false);
  
  return (
    <div className="knowledge-graph-explorer">
      {/* Graph Visualization */}
      <ForceGraph2D
        graphData={knowledgeGraphData}
        nodeLabel="name"
        nodeColor={node => getNodeColor(node.type)}
        linkLabel="relationship"
        onNodeClick={handleNodeClick}
        nodeCanvasObject={renderCustomNode}
      />
      
      {/* Entity Inspector */}
      {selectedEntity && (
        <EntityInspector 
          entity={selectedEntity}
          relationships={getEntityRelationships(selectedEntity)}
          traceability={getTraceabilityChain(selectedEntity)}
        />
      )}
      
      {/* Query Interface */}
      <QueryPanel 
        onQuery={executeGraphQuery}
        presetQueries={[
          'Find all AI agents for medical workflows',
          'Show critical skills required',
          'Trace requirement to implementation'
        ]}
      />
    </div>
  );
};
```

## 🎨 UI/UX Design Considerations

### **Visual Language**
```scss
// Color coding for source types
.explicit { 
  --color: #10b981; // Green - high confidence
  --bg: #d1fae5;
}

.inferred { 
  --color: #3b82f6; // Blue - medium-high confidence
  --bg: #dbeafe;
}

.assumed { 
  --color: #f59e0b; // Amber - medium confidence
  --bg: #fef3c7;
}

.unknown { 
  --color: #ef4444; // Red - needs research
  --bg: #fee2e2;
}

// Confidence level indicators
.confidence-high { --indicator: '⬤⬤⬤⬤⬤'; }
.confidence-medium-high { --indicator: '⬤⬤⬤⬤○'; }
.confidence-medium { --indicator: '⬤⬤⬤○○'; }
.confidence-low { --indicator: '⬤⬤○○○'; }
```

### **Interactive Elements**
- **Hover**: Show additional context and relationships
- **Click**: Drill down to details and traceability
- **Filter**: By source type, confidence, category
- **Search**: Full-text search across all entities
- **Export**: Generate reports in various formats

## 🔧 Technical Integration

### **Backend API Endpoints Needed**
```typescript
// Pipeline APIs
GET /api/pipeline/overview
GET /api/pipeline/{guidelineId}/status
GET /api/pipeline/{guidelineId}/statistics

// Extraction APIs  
GET /api/extraction/{guidelineId}/requirements
GET /api/extraction/{guidelineId}/assumptions
GET /api/extraction/{guidelineId}/questions

// Agent APIs
GET /api/agents/ai
GET /api/agents/quality
GET /api/rubrics
GET /api/agents/{agentId}/relationships

// Workflow APIs
GET /api/workflows/{workflowId}
GET /api/workflows/{workflowId}/steps
GET /api/workflows/{workflowId}/resources

// Knowledge Graph APIs
GET /api/knowledge-graph/entities
GET /api/knowledge-graph/relationships
POST /api/knowledge-graph/query
```

### **State Management**
```typescript
// Redux slices
├── pipelineSlice.ts     // Pipeline overview state
├── extractionSlice.ts   // Extraction results
├── agentsSlice.ts       // Agent definitions
├── workflowSlice.ts     // Workflow execution
└── graphSlice.ts        // Knowledge graph

// Key actions
- loadPipelineData()
- filterBySourceType()
- selectEntity()
- executeQuery()
- updateConfidence()
```

## 📦 Libraries to Use

### **Core Visualization**
- **React Flow** - Workflow visualization (already in use)
- **Force-Graph** or **vis-network** - Knowledge graph
- **Recharts** or **Chart.js** - Metrics and analytics
- **Framer Motion** - Smooth animations

### **UI Components**
- **Shadcn/ui** - Base components (already in use)
- **Radix UI** - Accessible components
- **Tailwind CSS** - Styling (already in use)

### **Data Handling**
- **React Query** or **SWR** - Data fetching
- **Redux Toolkit** - State management (if not already)
- **Fuse.js** - Client-side search

## 🚀 Implementation Priorities

### **Week 1: Foundation**
1. Pipeline Overview Dashboard
2. Basic Extraction Results Viewer
3. API integration setup

### **Week 2: Core Features**
1. Agent Definition Explorer
2. Workflow Execution Visualizer
3. Confidence and source type indicators

### **Week 3: Advanced Features**
1. Knowledge Graph Explorer
2. Query interface
3. Traceability views

### **Week 4: Polish & Export**
1. Export functionality
2. Performance optimization
3. User testing and refinement

## ✅ Success Criteria

### **Usability**
- ✓ Non-technical users can understand the pipeline flow
- ✓ Clear visual distinction between confidence levels
- ✓ Easy navigation between pipeline stages
- ✓ Intuitive drill-down to details

### **Functionality**
- ✓ Complete visibility into all extraction results
- ✓ Clear agent and workflow visualization
- ✓ Interactive knowledge graph exploration
- ✓ Export capabilities for stakeholders

### **Performance**
- ✓ Handle 100s of requirements smoothly
- ✓ Fast graph rendering (<2s)
- ✓ Responsive filtering and search
- ✓ Efficient data loading

This plan leverages our existing frontend infrastructure while adding powerful visualization capabilities specifically designed for our guideline processing pipeline results.