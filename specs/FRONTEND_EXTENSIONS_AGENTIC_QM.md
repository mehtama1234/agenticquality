# Frontend Extensions for Agentic Quality Management

## Overview

This document outlines the additional frontend components, interfaces, and user experiences required to support the agentic quality management system for LLM data annotation workflows. These extensions build upon the existing frontend architecture while adding specialized interfaces for knowledge graphs, multi-modal annotation, RLHF, and chain-of-thought reasoning.

## New Route Components

### 1. Knowledge Graph Management Routes

```typescript
// New route: /knowledge-graphs
// Component: KnowledgeGraphManagementPage
interface KnowledgeGraphManagementPageProps {
  projectId: string;
}

export const KnowledgeGraphManagementPage: React.FC<KnowledgeGraphManagementPageProps> = ({ 
  projectId 
}) => {
  const [graphs, setGraphs] = useState<KnowledgeGraph[]>([]);
  const [selectedGraph, setSelectedGraph] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'visualization' | 'query'>('list');

  return (
    <div className="knowledge-graph-management">
      <div className="kg-header">
        <h1>Knowledge Graph Management</h1>
        <div className="kg-actions">
          <CreateGraphButton onGraphCreated={(graph) => setGraphs([...graphs, graph])} />
          <ImportOntologyButton />
          <ExportGraphButton selectedGraph={selectedGraph} />
        </div>
      </div>

      <div className="kg-content">
        <div className="kg-sidebar">
          <GraphListPanel
            graphs={graphs}
            selectedGraph={selectedGraph}
            onGraphSelect={setSelectedGraph}
          />
          <GraphStatsPanel selectedGraph={selectedGraph} />
        </div>

        <div className="kg-main-content">
          <div className="view-mode-selector">
            <button 
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              <List size={16} />
              List View
            </button>
            <button 
              className={viewMode === 'visualization' ? 'active' : ''}
              onClick={() => setViewMode('visualization')}
            >
              <Network size={16} />
              Graph View
            </button>
            <button 
              className={viewMode === 'query' ? 'active' : ''}
              onClick={() => setViewMode('query')}
            >
              <Code size={16} />
              Query Builder
            </button>
          </div>

          <div className="kg-view-content">
            {viewMode === 'list' && (
              <EntityRelationshipListView graphId={selectedGraph} />
            )}
            {viewMode === 'visualization' && (
              <InteractiveGraphVisualization graphId={selectedGraph} />
            )}
            {viewMode === 'query' && (
              <KnowledgeGraphQueryBuilder graphId={selectedGraph} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
```

### 2. Multi-Modal Annotation Interface

```typescript
// New route: /annotation-projects
// Component: MultiModalAnnotationInterface
interface MultiModalAnnotationInterfaceProps {
  projectId: string;
  taskId?: string;
}

export const MultiModalAnnotationInterface: React.FC<MultiModalAnnotationInterfaceProps> = ({
  projectId,
  taskId
}) => {
  const [currentTask, setCurrentTask] = useState<AnnotationTask | null>(null);
  const [annotationState, setAnnotationState] = useState<AnnotationState>({});
  const [activeModality, setActiveModality] = useState<string>('text');
  const [fusionMode, setFusionMode] = useState<'individual' | 'fused'>('individual');

  return (
    <div className="multi-modal-annotation-interface">
      <div className="annotation-header">
        <TaskNavigator 
          currentTaskId={currentTask?.id}
          onTaskChange={setCurrentTask}
          projectId={projectId}
        />
        <AnnotationProgress 
          completed={currentTask?.annotations ? 1 : 0}
          total={1}
          qualityScore={currentTask?.qualityScore}
        />
        <FusionModeToggle 
          mode={fusionMode}
          onModeChange={setFusionMode}
        />
      </div>

      <div className="annotation-workspace">
        {/* Multi-Modal Input Display */}
        <div className="input-display-area">
          <div className="modality-tabs">
            {currentTask?.inputData?.modalities?.map((modality: any) => (
              <button
                key={modality.type}
                className={`modality-tab ${activeModality === modality.type ? 'active' : ''}`}
                onClick={() => setActiveModality(modality.type)}
              >
                <ModalityIcon type={modality.type} />
                {modality.type}
              </button>
            ))}
            <button
              className={`modality-tab ${fusionMode === 'fused' ? 'active' : ''}`}
              onClick={() => setFusionMode('fused')}
            >
              <Layers size={16} />
              Fused View
            </button>
          </div>

          <div className="modality-content">
            {fusionMode === 'individual' ? (
              <SingleModalityView 
                modality={activeModality}
                data={currentTask?.inputData}
                annotations={annotationState[activeModality]}
                onAnnotationChange={(annotations) => 
                  setAnnotationState(prev => ({ ...prev, [activeModality]: annotations }))
                }
              />
            ) : (
              <FusedModalityView
                data={currentTask?.inputData}
                fusionStrategy={currentTask?.annotationProject?.fusionStrategy}
                annotations={annotationState}
                onAnnotationChange={setAnnotationState}
              />
            )}
          </div>
        </div>

        {/* Annotation Tools */}
        <div className="annotation-tools-panel">
          <div className="annotation-schema-display">
            <h3>Annotation Schema</h3>
            <AnnotationSchemaViewer 
              schema={currentTask?.annotationProject?.annotationSchema}
            />
          </div>

          <div className="annotation-controls">
            <AnnotationToolbar
              activeModality={activeModality}
              annotationSchema={currentTask?.annotationProject?.annotationSchema}
              onAnnotationAdd={(annotation) => addAnnotation(annotation)}
            />
          </div>

          <div className="quality-indicators">
            <h3>Quality Metrics</h3>
            <QualityMetricsDisplay
              currentAnnotations={annotationState}
              qualityThresholds={currentTask?.annotationProject?.qualityThresholds}
            />
          </div>
        </div>
      </div>

      {/* Chain-of-Thought Reasoning Panel */}
      <div className="reasoning-panel">
        <ChainOfThoughtAnnotationAssistant
          currentTask={currentTask}
          annotationState={annotationState}
          onReasoningGuidance={(guidance) => showReasoningGuidance(guidance)}
        />
      </div>

      {/* Action Bar */}
      <div className="annotation-actions">
        <button 
          onClick={() => saveAnnotationDraft()}
          disabled={!hasUnsavedChanges()}
        >
          <Save size={16} />
          Save Draft
        </button>
        <button 
          onClick={() => submitForReview()}
          disabled={!isAnnotationComplete()}
        >
          <CheckCircle size={16} />
          Submit for Review
        </button>
        <button onClick={() => requestHelp()}>
          <HelpCircle size={16} />
          Request Help
        </button>
      </div>
    </div>
  );
};
```

### 3. RLHF Feedback Collection Interface

```typescript
// New route: /rlhf-feedback
// Component: RLHFFeedbackInterface
export const RLHFFeedbackInterface: React.FC<{
  sessionId: string;
  feedbackType: FeedbackType;
}> = ({ sessionId, feedbackType }) => {
  const [currentComparisons, setCurrentComparisons] = useState<ComparisonPair[]>([]);
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackRecord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confidenceLevel, setConfidenceLevel] = useState(0.8);

  return (
    <div className="rlhf-feedback-interface">
      <div className="feedback-header">
        <h1>Human Feedback Collection</h1>
        <div className="feedback-stats">
          <FeedbackProgressIndicator 
            completed={feedbackHistory.length}
            target={currentComparisons.length}
          />
          <FeedbackQualityScore score={calculateFeedbackQuality(feedbackHistory)} />
        </div>
      </div>

      <div className="feedback-content">
        {feedbackType === 'PREFERENCE' && (
          <PreferenceFeedbackInterface
            comparison={currentComparisons[currentIndex]}
            onPreferenceSelect={(preference) => handlePreferenceFeedback(preference)}
            confidenceLevel={confidenceLevel}
            onConfidenceChange={setConfidenceLevel}
          />
        )}

        {feedbackType === 'RANKING' && (
          <RankingFeedbackInterface
            items={currentComparisons[currentIndex]?.items}
            onRankingSubmit={(ranking) => handleRankingFeedback(ranking)}
          />
        )}

        {feedbackType === 'CORRECTION' && (
          <CorrectionFeedbackInterface
            originalOutput={currentComparisons[currentIndex]?.original}
            onCorrectionSubmit={(correction) => handleCorrectionFeedback(correction)}
          />
        )}

        {feedbackType === 'EXPLANATION' && (
          <ExplanationFeedbackInterface
            output={currentComparisons[currentIndex]?.output}
            onExplanationSubmit={(explanation) => handleExplanationFeedback(explanation)}
          />
        )}
      </div>

      <div className="feedback-actions">
        <button 
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
        >
          <ArrowLeft size={16} />
          Previous
        </button>
        <button onClick={() => skipCurrentItem()}>
          <SkipForward size={16} />
          Skip
        </button>
        <button 
          onClick={() => setCurrentIndex(Math.min(currentComparisons.length - 1, currentIndex + 1))}
          disabled={currentIndex === currentComparisons.length - 1}
        >
          <ArrowRight size={16} />
          Next
        </button>
      </div>

      <div className="feedback-sidebar">
        <FeedbackHistoryPanel history={feedbackHistory} />
        <RewardModelInsights sessionId={sessionId} />
      </div>
    </div>
  );
};
```

## Enhanced Specialized Components

### 1. Interactive Knowledge Graph Visualization

```typescript
// Component: InteractiveGraphVisualization
export const InteractiveGraphVisualization: React.FC<{
  graphId: string | null;
  onEntitySelect?: (entityId: string) => void;
  onRelationshipSelect?: (relationshipId: string) => void;
}> = ({ graphId, onEntitySelect, onRelationshipSelect }) => {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [selectedNodes, setSelectedNodes] = useState<string[]>([]);
  const [layoutAlgorithm, setLayoutAlgorithm] = useState<'force' | 'hierarchical' | 'circular'>('force');
  const [filterCriteria, setFilterCriteria] = useState<GraphFilter>({});

  const forceGraphRef = useRef<ForceGraphMethods>();

  useEffect(() => {
    if (graphId) {
      loadGraphData(graphId);
    }
  }, [graphId, filterCriteria]);

  return (
    <div className="interactive-graph-visualization">
      <div className="graph-controls">
        <div className="layout-controls">
          <select 
            value={layoutAlgorithm}
            onChange={(e) => setLayoutAlgorithm(e.target.value as any)}
          >
            <option value="force">Force Layout</option>
            <option value="hierarchical">Hierarchical</option>
            <option value="circular">Circular</option>
          </select>
        </div>

        <div className="filter-controls">
          <GraphFilterPanel
            criteria={filterCriteria}
            onCriteriaChange={setFilterCriteria}
            availableEntityTypes={graphData?.entityTypes || []}
          />
        </div>

        <div className="view-controls">
          <button onClick={() => forceGraphRef.current?.zoomToFit()}>
            <ZoomIn size={14} />
            Fit to Screen
          </button>
          <button onClick={() => exportGraphVisualization()}>
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      <div className="graph-canvas-container">
        <ForceGraph3D
          ref={forceGraphRef}
          graphData={graphData}
          nodeLabel="name"
          nodeColor={(node: any) => getNodeColor(node.entityType)}
          nodeSize={(node: any) => getNodeSize(node)}
          linkColor={() => '#cccccc'}
          linkWidth={2}
          onNodeClick={handleNodeClick}
          onLinkClick={handleLinkClick}
          enablePointerInteraction={true}
          enableNodeDrag={true}
          cooldownTicks={100}
          onEngineStop={() => forceGraphRef.current?.zoomToFit(400)}
        />

        {/* Node/Edge Inspector */}
        {selectedNodes.length > 0 && (
          <div className="selection-inspector">
            <GraphElementInspector
              selectedElements={selectedNodes}
              graphData={graphData}
              onElementUpdate={(id, updates) => updateGraphElement(id, updates)}
            />
          </div>
        )}
      </div>

      <div className="graph-legend">
        <GraphLegend
          entityTypes={graphData?.entityTypes || []}
          relationshipTypes={graphData?.relationshipTypes || []}
        />
      </div>
    </div>
  );
};
```

### 2. Chain-of-Thought Reasoning Visualizer

```typescript
// Component: ChainOfThoughtVisualizer
export const ChainOfThoughtVisualizer: React.FC<{
  reasoningTrace: ReasoningTrace;
  interactive?: boolean;
  onStepSelect?: (stepId: string) => void;
}> = ({ reasoningTrace, interactive = false, onStepSelect }) => {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'linear' | 'tree' | 'graph'>('linear');

  return (
    <div className="chain-of-thought-visualizer">
      <div className="cot-header">
        <h3>Chain-of-Thought Reasoning</h3>
        <div className="cot-controls">
          <div className="view-mode-selector">
            <button 
              className={viewMode === 'linear' ? 'active' : ''}
              onClick={() => setViewMode('linear')}
            >
              <List size={14} />
              Linear
            </button>
            <button 
              className={viewMode === 'tree' ? 'active' : ''}
              onClick={() => setViewMode('tree')}
            >
              <GitBranch size={14} />
              Tree
            </button>
            <button 
              className={viewMode === 'graph' ? 'active' : ''}
              onClick={() => setViewMode('graph')}
            >
              <Network size={14} />
              Graph
            </button>
          </div>
          
          <div className="reasoning-stats">
            <ReasoningStats trace={reasoningTrace} />
          </div>
        </div>
      </div>

      <div className="cot-content">
        {viewMode === 'linear' && (
          <LinearReasoningView
            steps={reasoningTrace.steps}
            selectedStep={selectedStep}
            onStepSelect={setSelectedStep}
            interactive={interactive}
          />
        )}

        {viewMode === 'tree' && (
          <TreeReasoningView
            steps={reasoningTrace.steps}
            selectedStep={selectedStep}
            onStepSelect={setSelectedStep}
            interactive={interactive}
          />
        )}

        {viewMode === 'graph' && (
          <GraphReasoningView
            steps={reasoningTrace.steps}
            selectedStep={selectedStep}
            onStepSelect={setSelectedStep}
            interactive={interactive}
          />
        )}
      </div>

      {selectedStep && (
        <div className="step-details-panel">
          <ReasoningStepDetails
            step={reasoningTrace.steps.find(s => s.id === selectedStep)}
            onStepUpdate={interactive ? (updates) => updateReasoningStep(selectedStep, updates) : undefined}
          />
        </div>
      )}
    </div>
  );
};

// Sub-component: LinearReasoningView
const LinearReasoningView: React.FC<{
  steps: ReasoningStep[];
  selectedStep: string | null;
  onStepSelect: (stepId: string) => void;
  interactive: boolean;
}> = ({ steps, selectedStep, onStepSelect, interactive }) => {
  return (
    <div className="linear-reasoning-view">
      <div className="reasoning-timeline">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`reasoning-step ${selectedStep === step.id ? 'selected' : ''}`}
            onClick={() => onStepSelect(step.id)}
          >
            <div className="step-number">
              <span>{step.stepNumber}</span>
            </div>
            <div className="step-content">
              <div className="step-description">
                {step.description}
              </div>
              <div className="step-confidence">
                <ConfidenceIndicator confidence={step.confidence} />
              </div>
              <div className="step-reasoning">
                {step.reasoning.substring(0, 100)}
                {step.reasoning.length > 100 ? '...' : ''}
              </div>
            </div>
            {step.evidenceSources.length > 0 && (
              <div className="evidence-indicators">
                <EvidenceSourceBadges sources={step.evidenceSources} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
```

### 3. Multi-Modal Quality Dashboard

```typescript
// Component: MultiModalQualityDashboard
export const MultiModalQualityDashboard: React.FC<{
  projectId: string;
  timeRange: string;
}> = ({ projectId, timeRange }) => {
  const [qualityMetrics, setQualityMetrics] = useState<QualityMetrics | null>(null);
  const [modalityBreakdown, setModalityBreakdown] = useState<ModalityMetrics[]>([]);
  const [trends, setTrends] = useState<QualityTrend[]>([]);

  return (
    <div className="multi-modal-quality-dashboard">
      <div className="dashboard-header">
        <h2>Multi-Modal Quality Dashboard</h2>
        <div className="time-range-selector">
          <TimeRangeSelector 
            selected={timeRange}
            onChange={(range) => updateTimeRange(range)}
          />
        </div>
      </div>

      <div className="quality-overview-section">
        <div className="quality-summary-cards">
          <QualitySummaryCard
            title="Overall Quality Score"
            value={qualityMetrics?.overallScore}
            trend={getTrendDirection(trends, 'overall')}
            threshold={0.8}
          />
          <QualitySummaryCard
            title="Inter-Annotator Agreement"
            value={qualityMetrics?.interAnnotatorAgreement}
            trend={getTrendDirection(trends, 'iaa')}
            threshold={0.7}
          />
          <QualitySummaryCard
            title="Completeness Rate"
            value={qualityMetrics?.completenessRate}
            trend={getTrendDirection(trends, 'completeness')}
            threshold={0.95}
          />
          <QualitySummaryCard
            title="RLHF Reward Score"
            value={qualityMetrics?.rlhfReward}
            trend={getTrendDirection(trends, 'rlhf')}
            threshold={0.75}
          />
        </div>
      </div>

      <div className="modality-breakdown-section">
        <h3>Quality by Modality</h3>
        <div className="modality-metrics-grid">
          {modalityBreakdown.map(modality => (
            <div key={modality.type} className="modality-metric-card">
              <div className="modality-header">
                <ModalityIcon type={modality.type} />
                <h4>{modality.type}</h4>
              </div>
              <div className="modality-metrics">
                <div className="metric">
                  <span>Quality Score:</span>
                  <QualityIndicator score={modality.qualityScore} />
                </div>
                <div className="metric">
                  <span>Task Count:</span>
                  <span>{modality.taskCount}</span>
                </div>
                <div className="metric">
                  <span>Avg. Processing Time:</span>
                  <span>{modality.avgProcessingTime}ms</span>
                </div>
              </div>
              <div className="modality-issues">
                {modality.commonIssues.map(issue => (
                  <IssueBadge key={issue.type} issue={issue} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="trends-section">
        <h3>Quality Trends</h3>
        <div className="trend-charts">
          <QualityTrendChart
            data={trends}
            metric="overall"
            title="Overall Quality Trend"
          />
          <QualityTrendChart
            data={trends}
            metric="iaa"
            title="Inter-Annotator Agreement Trend"
          />
        </div>
      </div>

      <div className="knowledge-graph-quality-section">
        <h3>Knowledge Graph Quality Impact</h3>
        <KnowledgeGraphQualityAnalysis
          projectId={projectId}
          timeRange={timeRange}
        />
      </div>

      <div className="chain-of-thought-analysis-section">
        <h3>Reasoning Quality Analysis</h3>
        <ChainOfThoughtQualityMetrics
          projectId={projectId}
          timeRange={timeRange}
        />
      </div>

      <div className="quality-interventions-section">
        <h3>Quality Interventions</h3>
        <QualityInterventionPanel
          currentMetrics={qualityMetrics}
          onInterventionTrigger={(intervention) => handleQualityIntervention(intervention)}
        />
      </div>
    </div>
  );
};
```

### 4. RLHF Learning Progress Visualizer

```typescript
// Component: RLHFLearningProgressVisualizer
export const RLHFLearningProgressVisualizer: React.FC<{
  configId: string;
  sessionId: string;
}> = ({ configId, sessionId }) => {
  const [learningMetrics, setLearningMetrics] = useState<RLHFLearningMetrics | null>(null);
  const [rewardHistory, setRewardHistory] = useState<RewardDataPoint[]>([]);
  const [modelPerformance, setModelPerformance] = useState<ModelPerformanceMetrics | null>(null);

  return (
    <div className="rlhf-learning-progress">
      <div className="learning-overview">
        <h3>RLHF Learning Progress</h3>
        <div className="learning-stats">
          <div className="stat-card">
            <h4>Total Feedback</h4>
            <span className="stat-value">{learningMetrics?.totalFeedback || 0}</span>
          </div>
          <div className="stat-card">
            <h4>Model Updates</h4>
            <span className="stat-value">{learningMetrics?.modelUpdates || 0}</span>
          </div>
          <div className="stat-card">
            <h4>Avg. Reward</h4>
            <span className="stat-value">{learningMetrics?.averageReward?.toFixed(3) || 0}</span>
          </div>
          <div className="stat-card">
            <h4>Learning Rate</h4>
            <span className="stat-value">{learningMetrics?.currentLearningRate || 0}</span>
          </div>
        </div>
      </div>

      <div className="reward-progression-chart">
        <h4>Reward Signal Progression</h4>
        <RewardProgressionChart data={rewardHistory} />
      </div>

      <div className="model-performance-section">
        <h4>Model Performance Metrics</h4>
        <div className="performance-metrics-grid">
          <PerformanceMetricCard
            title="Prediction Accuracy"
            value={modelPerformance?.accuracy}
            trend={modelPerformance?.accuracyTrend}
          />
          <PerformanceMetricCard
            title="Loss Function"
            value={modelPerformance?.loss}
            trend={modelPerformance?.lossTrend}
          />
          <PerformanceMetricCard
            title="Validation Score"
            value={modelPerformance?.validationScore}
            trend={modelPerformance?.validationTrend}
          />
        </div>
      </div>

      <div className="feedback-analysis-section">
        <h4>Feedback Analysis</h4>
        <FeedbackAnalysisVisualization
          feedbackData={learningMetrics?.feedbackBreakdown}
          onFeedbackTypeFilter={(type) => filterByFeedbackType(type)}
        />
      </div>

      <div className="learning-recommendations">
        <h4>Learning Recommendations</h4>
        <LearningRecommendationsList
          recommendations={learningMetrics?.recommendations || []}
          onRecommendationApply={(rec) => applyRecommendation(rec)}
        />
      </div>
    </div>
  );
};
```

## New State Management Extensions

### Knowledge Graph State

```typescript
// store/knowledgeGraphStore.ts
interface KnowledgeGraphState {
  graphs: KnowledgeGraph[];
  selectedGraph: string | null;
  entities: KGEntity[];
  relationships: KGRelationship[];
  queryResults: QueryResult[];
  loading: boolean;
  error: string | null;
}

export const useKnowledgeGraphStore = create<KnowledgeGraphState>((set, get) => ({
  graphs: [],
  selectedGraph: null,
  entities: [],
  relationships: [],
  queryResults: [],
  loading: false,
  error: null,

  // Actions
  setSelectedGraph: (graphId: string) => {
    set({ selectedGraph: graphId });
    // Load graph data
    get().loadGraphData(graphId);
  },

  loadGraphData: async (graphId: string) => {
    set({ loading: true });
    try {
      const response = await api.get(`/knowledge-graphs/${graphId}`);
      set({ 
        entities: response.data.entities,
        relationships: response.data.relationships,
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to load graph data', loading: false });
    }
  },

  executeQuery: async (graphId: string, query: string, parameters?: any) => {
    set({ loading: true });
    try {
      const response = await api.post(`/knowledge-graphs/${graphId}/query`, {
        query,
        parameters,
      });
      set(state => ({ 
        queryResults: [...state.queryResults, response.data],
        loading: false 
      }));
    } catch (error) {
      set({ error: 'Query execution failed', loading: false });
    }
  },

  addEntity: async (graphId: string, entity: KGEntityInput) => {
    try {
      const response = await api.post(`/knowledge-graphs/${graphId}/entities`, entity);
      set(state => ({
        entities: [...state.entities, response.data]
      }));
    } catch (error) {
      set({ error: 'Failed to add entity' });
    }
  },
}));
```

### Multi-Modal Annotation State

```typescript
// store/annotationStore.ts
interface AnnotationState {
  projects: AnnotationProject[];
  currentProject: string | null;
  tasks: AnnotationTask[];
  currentTask: string | null;
  annotationData: Record<string, any>;
  qualityMetrics: QualityMetrics | null;
  loading: boolean;
}

export const useAnnotationStore = create<AnnotationState>((set, get) => ({
  projects: [],
  currentProject: null,
  tasks: [],
  currentTask: null,
  annotationData: {},
  qualityMetrics: null,
  loading: false,

  // Actions
  loadProjects: async () => {
    set({ loading: true });
    try {
      const response = await api.get('/annotation/projects');
      set({ projects: response.data, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  setCurrentProject: (projectId: string) => {
    set({ currentProject: projectId });
    get().loadTasks(projectId);
  },

  loadTasks: async (projectId: string) => {
    try {
      const response = await api.get(`/annotation/projects/${projectId}/tasks`);
      set({ tasks: response.data });
    } catch (error) {
      console.error('Failed to load tasks');
    }
  },

  updateAnnotation: (modalityType: string, annotations: any) => {
    set(state => ({
      annotationData: {
        ...state.annotationData,
        [modalityType]: annotations
      }
    }));
  },

  submitAnnotations: async (taskId: string) => {
    const { annotationData } = get();
    try {
      await api.post(`/annotation/tasks/${taskId}/annotate`, {
        annotations: annotationData
      });
      // Refresh task data
      get().refreshCurrentTask();
    } catch (error) {
      console.error('Failed to submit annotations');
    }
  },
}));
```

### RLHF State Management

```typescript
// store/rlhfStore.ts
interface RLHFState {
  configurations: RLHFConfiguration[];
  currentSession: string | null;
  feedbackQueue: ComparisonPair[];
  feedbackHistory: FeedbackRecord[];
  rewardMetrics: RewardMetrics | null;
  learningProgress: LearningProgress | null;
}

export const useRLHFStore = create<RLHFState>((set, get) => ({
  configurations: [],
  currentSession: null,
  feedbackQueue: [],
  feedbackHistory: [],
  rewardMetrics: null,
  learningProgress: null,

  startFeedbackSession: async (configId: string) => {
    try {
      const response = await api.post(`/rlhf/configurations/${configId}/sessions`);
      set({ 
        currentSession: response.data.sessionId,
      });
      get().loadFeedbackQueue(response.data.sessionId);
    } catch (error) {
      console.error('Failed to start feedback session');
    }
  },

  submitFeedback: async (feedback: FeedbackInput) => {
    const { currentSession } = get();
    if (!currentSession) return;

    try {
      await api.post(`/rlhf/sessions/${currentSession}/feedback`, feedback);
      
      // Update local state
      set(state => ({
        feedbackHistory: [...state.feedbackHistory, {
          id: Date.now().toString(), // Temporary ID
          ...feedback,
          timestamp: new Date(),
        }]
      }));

      // Move to next item in queue
      get().nextFeedbackItem();
    } catch (error) {
      console.error('Failed to submit feedback');
    }
  },

  loadRewardMetrics: async (sessionId: string) => {
    try {
      const response = await api.get(`/rlhf/sessions/${sessionId}/rewards`);
      set({ rewardMetrics: response.data });
    } catch (error) {
      console.error('Failed to load reward metrics');
    }
  },
}));
```

## New Route Definitions

```typescript
// app/layout.tsx - Add new routes
const additionalRoutes = [
  {
    path: '/knowledge-graphs',
    component: KnowledgeGraphManagementPage,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
  },
  {
    path: '/annotation-projects',
    component: MultiModalAnnotationInterface,
    roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
  },
  {
    path: '/rlhf-feedback',
    component: RLHFFeedbackInterface,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
  },
  {
    path: '/quality-dashboard',
    component: MultiModalQualityDashboard,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
  },
  {
    path: '/chain-of-thought',
    component: ChainOfThoughtVisualizer,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
  },
];
```

These frontend extensions provide comprehensive user interfaces for all the agentic quality management capabilities, ensuring that both naive users and technical reviewers have appropriate tools for working with knowledge graphs, multi-modal annotations, RLHF feedback collection, and chain-of-thought reasoning analysis.