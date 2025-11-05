import React, { useState, useEffect, useCallback } from 'react';
import { 
  Upload, 
  FileSpreadsheet, 
  Network, 
  Brain,
  CheckCircle,
  ArrowRight,
  Play,
  Pause,
  SkipForward,
  Eye,
  Code,
  Download,
  Settings,
  Zap,
  Target,
  Clock,
  Users,
  BarChart3,
  AlertCircle,
  Sparkles,
  Cpu
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  ReactFlow, 
  Background, 
  Controls,
  useNodesState,
  useEdgesState,
  ConnectionMode,
  MarkerType,
  ReactFlowProvider,
  BackgroundVariant,
  Node,
  Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

interface ExtractionStage {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'ready';
  progress: number;
  duration: number;
  icon: React.ElementType;
}

interface QualityAnalysisData {
  categories: Record<string, number>;
  totalElements: number;
  confidence: number;
  qualityGates: Array<{
    name: string;
    score: number;
    status: 'pass' | 'fail' | 'warning';
  }>;
}

interface KnowledgeGraphData {
  nodes: number;
  relationships: number;
  concepts: string[];
  extractedWorkflows: Array<{
    id: string;
    name: string;
    steps: string[];
    complexity: 'low' | 'medium' | 'high';
  }>;
}

interface AIAgentSpec {
  id: string;
  name: string;
  type: string;
  category: string;
  capabilities: string[];
  priority: 'high' | 'medium' | 'low';
  implementationEffort: number;
  businessValue: number;
  source: 'library' | 'custom' | 'hybrid';
  requiredInputs: string[];
  outputFormat: Record<string, string>;
}

const ComprehensiveExtractionFlow: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<string>('upload');
  const [isPlaying, setIsPlaying] = useState(false);
  const [extractedData, setExtractedData] = useState<{
    qualityAnalysis: QualityAnalysisData | null;
    knowledgeGraph: KnowledgeGraphData | null;
    aiAgents: AIAgentSpec[];
  }>({
    qualityAnalysis: null,
    knowledgeGraph: null,
    aiAgents: []
  });
  
  const [stages, setStages] = useState<ExtractionStage[]>([
    {
      id: 'upload',
      name: 'Document Upload',
      description: 'Smart PDF upload with validation and preprocessing',
      status: 'ready',
      progress: 0,
      duration: 3,
      icon: Upload
    },
    {
      id: 'extraction',
      name: 'Content Extraction',
      description: 'Extract text, structure, and semantic elements from document',
      status: 'pending',
      progress: 0,
      duration: 8,
      icon: FileSpreadsheet
    },
    {
      id: 'quality-analysis',
      name: 'Quality Analysis',
      description: 'Populate QualityAnalysis.xlsx with assessment results',
      status: 'pending',
      progress: 0,
      duration: 12,
      icon: BarChart3
    },
    {
      id: 'knowledge-graph',
      name: 'Knowledge Graph',
      description: 'Build KnowledgeGraph.xlsx with entities and relationships',
      status: 'pending',
      progress: 0,
      duration: 15,
      icon: Network
    },
    {
      id: 'workflow-identification',
      name: 'Workflow Identification',
      description: 'Identify and extract workflow patterns for React Flow',
      status: 'pending',
      progress: 0,
      duration: 10,
      icon: Target
    },
    {
      id: 'agent-specification',
      name: 'AI Agent Specs',
      description: 'Generate AI agent specifications from library and custom needs',
      status: 'pending',
      progress: 0,
      duration: 18,
      icon: Brain
    },
    {
      id: 'visualization',
      name: 'Visual Creation',
      description: 'Create React Flow diagrams and AI agent creation visuals',
      status: 'pending',
      progress: 0,
      duration: 8,
      icon: Code
    }
  ]);

  // Mock data for demonstration
  const mockQualityAnalysis: QualityAnalysisData = {
    categories: {
      'Quality Requirements': 15,
      'Workflow Steps': 8,
      'Classification Taxonomy': 12,
      'Annotation Specifications': 9,
      'AI Agent Requirements': 7,
      'Success Metrics': 5,
      'Edge Cases': 6,
      'Compliance Rules': 4,
      'Domain Knowledge': 11,
      'Feedback Loops': 3,
      'Measurement Scales': 8
    },
    totalElements: 88,
    confidence: 0.94,
    qualityGates: [
      { name: 'Format Validation', score: 98, status: 'pass' },
      { name: 'Content Completeness', score: 89, status: 'pass' },
      { name: 'Structure Clarity', score: 76, status: 'warning' },
      { name: 'Decision Complexity', score: 92, status: 'pass' }
    ]
  };

  const mockKnowledgeGraph: KnowledgeGraphData = {
    nodes: 156,
    relationships: 298,
    concepts: ['Annotation Quality', 'Process Flow', 'Validation Rules', 'Error Handling', 'User Roles', 'Data Types'],
    extractedWorkflows: [
      {
        id: 'wf-1',
        name: 'Document Classification Workflow',
        steps: ['Upload', 'Preprocessing', 'AI Classification', 'Human Review', 'Final Validation'],
        complexity: 'medium'
      },
      {
        id: 'wf-2',
        name: 'Quality Assurance Workflow',
        steps: ['Initial Check', 'Automated Testing', 'Edge Case Review', 'Approval Process'],
        complexity: 'high'
      },
      {
        id: 'wf-3',
        name: 'Feedback Integration Workflow',
        steps: ['Collect Feedback', 'Analyze Patterns', 'Update Models', 'Deploy Changes'],
        complexity: 'low'
      }
    ]
  };

  const mockAIAgents: AIAgentSpec[] = [
    {
      id: 'AG-001',
      name: 'Document Classification Agent',
      type: 'classification',
      category: 'Text Processing',
      capabilities: ['Multi-format support', 'Confidence scoring', 'Batch processing'],
      priority: 'high',
      implementationEffort: 75,
      businessValue: 92,
      source: 'library',
      requiredInputs: ['document_content', 'format_type'],
      outputFormat: { classification: 'string', confidence: 'float', metadata: 'object' }
    },
    {
      id: 'AG-002',
      name: 'Quality Validation Agent',
      type: 'validation',
      category: 'Quality Assurance',
      capabilities: ['Rule-based validation', 'Anomaly detection', 'Quality scoring'],
      priority: 'high',
      implementationEffort: 68,
      businessValue: 89,
      source: 'custom',
      requiredInputs: ['annotation_data', 'quality_rules'],
      outputFormat: { quality_score: 'float', issues: 'array', recommendations: 'array' }
    },
    {
      id: 'AG-003',
      name: 'Workflow Optimization Agent',
      type: 'optimization',
      category: 'Process Management',
      capabilities: ['Bottleneck detection', 'Process mining', 'Efficiency optimization'],
      priority: 'medium',
      implementationEffort: 82,
      businessValue: 76,
      source: 'hybrid',
      requiredInputs: ['workflow_data', 'performance_metrics'],
      outputFormat: { optimizations: 'array', impact_score: 'float', implementation_plan: 'object' }
    }
  ];

  // Workflow nodes for React Flow
  const workflowNodes: Node[] = [
    {
      id: 'wf-upload',
      position: { x: 50, y: 100 },
      data: { label: 'Document Upload', type: 'ai_powered', confidence: 95 },
      type: 'input'
    },
    {
      id: 'wf-preprocess',
      position: { x: 250, y: 100 },
      data: { label: 'AI Preprocessing', type: 'ai_powered', confidence: 91 },
      type: 'default'
    },
    {
      id: 'wf-classify',
      position: { x: 450, y: 100 },
      data: { label: 'Classification', type: 'ai_assisted', confidence: 87 },
      type: 'default'
    },
    {
      id: 'wf-review',
      position: { x: 650, y: 100 },
      data: { label: 'Human Review', type: 'human_expert', confidence: 100 },
      type: 'default'
    },
    {
      id: 'wf-validate',
      position: { x: 850, y: 100 },
      data: { label: 'Final Validation', type: 'ai_powered', confidence: 93 },
      type: 'output'
    }
  ];

  const workflowEdges: Edge[] = [
    { id: 'e1-2', source: 'wf-upload', target: 'wf-preprocess', animated: true },
    { id: 'e2-3', source: 'wf-preprocess', target: 'wf-classify', animated: true },
    { id: 'e3-4', source: 'wf-classify', target: 'wf-review', animated: true },
    { id: 'e4-5', source: 'wf-review', target: 'wf-validate', animated: true }
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(workflowNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(workflowEdges);

  // Animation control
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      interval = setInterval(() => {
        setStages(prevStages => {
          const updatedStages = [...prevStages];
          const currentStageIndex = updatedStages.findIndex(stage => stage.status === 'in_progress');
          
          if (currentStageIndex !== -1) {
            const stage = updatedStages[currentStageIndex];
            stage.progress = Math.min(stage.progress + 5, 100);
            
            if (stage.progress >= 100) {
              stage.status = 'completed';
              
              // Populate mock data based on completed stage
              if (stage.id === 'quality-analysis') {
                setExtractedData(prev => ({ ...prev, qualityAnalysis: mockQualityAnalysis }));
              } else if (stage.id === 'knowledge-graph') {
                setExtractedData(prev => ({ ...prev, knowledgeGraph: mockKnowledgeGraph }));
              } else if (stage.id === 'agent-specification') {
                setExtractedData(prev => ({ ...prev, aiAgents: mockAIAgents }));
              }
              
              // Start next stage
              if (currentStageIndex < updatedStages.length - 1) {
                updatedStages[currentStageIndex + 1].status = 'in_progress';
                setCurrentStage(updatedStages[currentStageIndex + 1].id);
              }
            }
          } else {
            // Start first pending stage
            const firstPending = updatedStages.find(stage => stage.status === 'pending');
            if (firstPending) {
              firstPending.status = 'in_progress';
              setCurrentStage(firstPending.id);
            }
          }
          
          return updatedStages;
        });
      }, 200);
    }
    
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlay = () => setIsPlaying(!isPlaying);
  
  const handleSkipToStage = (stageId: string) => {
    const stageIndex = stages.findIndex(stage => stage.id === stageId);
    if (stageIndex !== -1) {
      setStages(prevStages => {
        const updatedStages = [...prevStages];
        // Complete all previous stages
        for (let i = 0; i < stageIndex; i++) {
          updatedStages[i].status = 'completed';
          updatedStages[i].progress = 100;
        }
        // Set current stage
        updatedStages[stageIndex].status = 'in_progress';
        updatedStages[stageIndex].progress = 0;
        setCurrentStage(stageId);
        return updatedStages;
      });
    }
  };

  const getStageStatusColor = (status: ExtractionStage['status']) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'ready': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: AIAgentSpec['priority']) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-500/10 text-red-700';
      case 'medium': return 'border-yellow-500/50 bg-yellow-500/10 text-yellow-700';
      case 'low': return 'border-green-500/50 bg-green-500/10 text-green-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Complete Extraction Pipeline</h1>
              <p className="text-slate-600">From guideline upload to AI agent creation with Excel data population</p>
            </div>
          </div>
          
          {/* Playback Controls */}
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handlePlay}>
              {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isPlaying ? 'Pause' : 'Start'} Pipeline
            </Button>
            <Button variant="outline" onClick={() => handleSkipToStage('visualization')}>
              <SkipForward className="h-4 w-4 mr-2" />
              Skip to End
            </Button>
          </div>
        </div>

        {/* Pipeline Progress */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <div key={stage.id} className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${getStageStatusColor(stage.status)}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-sm text-center mb-1">{stage.name}</h3>
                    <p className="text-xs text-gray-600 text-center mb-2">{stage.description}</p>
                    <Progress value={stage.progress} className="w-full h-2 mb-1" />
                    <span className="text-xs text-gray-500">{Math.round(stage.progress)}%</span>
                    {index < stages.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-gray-400 absolute mt-6 ml-24 hidden md:block" />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Data Extraction Results */}
        <div className="space-y-6">
          {/* Quality Analysis Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                QualityAnalysis.xlsx Results
                {extractedData.qualityAnalysis && <Badge className="bg-green-100 text-green-800">Populated</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {extractedData.qualityAnalysis ? (
                <div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{extractedData.qualityAnalysis.totalElements}</div>
                      <div className="text-sm text-gray-600">Total Elements</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{Math.round(extractedData.qualityAnalysis.confidence * 100)}%</div>
                      <div className="text-sm text-gray-600">Confidence</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <h4 className="font-semibold">Extracted Categories</h4>
                    {Object.entries(extractedData.qualityAnalysis.categories).map(([category, count]) => (
                      <div key={category} className="flex items-center justify-between">
                        <span className="text-sm">{category}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${(count / Math.max(...Object.values(extractedData.qualityAnalysis.categories))) * 100}%` }}
                            />
                          </div>
                          <Badge variant="secondary" className="text-xs">{count}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Quality Gates</h4>
                    {extractedData.qualityAnalysis.qualityGates.map((gate, index) => (
                      <div key={index} className="flex items-center justify-between py-1">
                        <span className="text-sm">{gate.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{gate.score}%</span>
                          {gate.status === 'pass' && <CheckCircle className="h-4 w-4 text-green-500" />}
                          {gate.status === 'warning' && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileSpreadsheet className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Waiting for quality analysis to complete...</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Knowledge Graph Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5 text-purple-600" />
                KnowledgeGraph.xlsx Results
                {extractedData.knowledgeGraph && <Badge className="bg-green-100 text-green-800">Populated</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {extractedData.knowledgeGraph ? (
                <div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{extractedData.knowledgeGraph.nodes}</div>
                      <div className="text-sm text-gray-600">Knowledge Nodes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-indigo-600">{extractedData.knowledgeGraph.relationships}</div>
                      <div className="text-sm text-gray-600">Relationships</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Concepts</h4>
                    <div className="flex flex-wrap gap-1">
                      {extractedData.knowledgeGraph.concepts.map((concept, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Extracted Workflows</h4>
                    {extractedData.knowledgeGraph.extractedWorkflows.map((workflow) => (
                      <div key={workflow.id} className="border rounded-lg p-3 mb-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{workflow.name}</span>
                          <Badge className={
                            workflow.complexity === 'high' ? 'bg-red-100 text-red-800' :
                            workflow.complexity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }>
                            {workflow.complexity}
                          </Badge>
                        </div>
                        <div className="text-xs text-gray-600">
                          {workflow.steps.join(' → ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Network className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Building knowledge graph...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Workflow & Agents */}
        <div className="space-y-6">
          {/* Workflow Visualization */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                React Flow Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 border rounded-lg">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  connectionMode={ConnectionMode.Loose}
                  fitView
                  fitViewOptions={{ padding: 0.1 }}
                >
                  <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
                  <Controls />
                </ReactFlow>
              </div>
            </CardContent>
          </Card>

          {/* AI Agent Specifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-orange-600" />
                AI Agent Specifications
                {extractedData.aiAgents.length > 0 && <Badge className="bg-green-100 text-green-800">{extractedData.aiAgents.length} agents</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {extractedData.aiAgents.length > 0 ? (
                <div className="space-y-3">
                  {extractedData.aiAgents.map((agent) => (
                    <div key={agent.id} className={`p-3 rounded-lg border ${getPriorityColor(agent.priority)}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-sm">{agent.name}</h4>
                          <div className="flex gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">{agent.category}</Badge>
                            <Badge variant="outline" className="text-xs capitalize">{agent.source}</Badge>
                          </div>
                        </div>
                        <Badge className={`text-xs ${getPriorityColor(agent.priority)}`}>
                          {agent.priority}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-2">
                        <div>
                          <span className="text-xs text-gray-600">Implementation:</span>
                          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                            <div 
                              className="bg-blue-600 h-1.5 rounded-full" 
                              style={{ width: `${agent.implementationEffort}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <span className="text-xs text-gray-600">Business Value:</span>
                          <div className="text-sm font-semibold text-green-600">{agent.businessValue}/100</div>
                        </div>
                      </div>

                      <div className="mb-2">
                        <span className="text-xs font-medium text-gray-700">Capabilities:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {agent.capabilities.map((capability, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {capability}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="text-xs text-gray-600">
                          Inputs: {agent.requiredInputs.join(', ')}
                        </div>
                        <Button size="sm" variant="outline">
                          <Code className="h-3 w-3 mr-1" />
                          Create
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Cpu className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Generating AI agent specifications...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex justify-center gap-4">
        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Download className="h-4 w-4 mr-2" />
          Download Excel Files
        </Button>
        <Button size="lg" variant="outline">
          <Eye className="h-4 w-4 mr-2" />
          View Complete Results
        </Button>
        <Button size="lg" variant="outline">
          <Settings className="h-4 w-4 mr-2" />
          Configure Pipeline
        </Button>
      </div>
    </div>
  );
};

// Wrapper with ReactFlowProvider
const ComprehensiveExtractionFlowWithProvider: React.FC = () => (
  <ReactFlowProvider>
    <ComprehensiveExtractionFlow />
  </ReactFlowProvider>
);

export default ComprehensiveExtractionFlowWithProvider;