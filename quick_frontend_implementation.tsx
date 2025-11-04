// Quick Frontend Implementation Example
// Shows how to adapt existing backend-app-clean components for pipeline visualization

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  AlertCircle, 
  Info, 
  HelpCircle,
  ArrowRight,
  FileText,
  Bot,
  Users,
  GitBranch
} from 'lucide-react';

// ==================== MAIN PIPELINE DASHBOARD ====================
export const PipelineDashboard: React.FC = () => {
  const [selectedGuideline, setSelectedGuideline] = useState<string>('GL_MED_001');
  const [pipelineData, setPipelineData] = useState<any>(null);
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Guideline Processing Pipeline</h1>
          <p className="text-gray-600 mt-2">Transform annotation guidelines into implementation-ready systems</p>
        </div>

        {/* Pipeline Progress */}
        <PipelineProgress currentStage={2} />

        {/* Main Content Tabs */}
        <Tabs defaultValue="extraction" className="mt-8">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="extraction">
              <FileText className="w-4 h-4 mr-2" />
              Extraction Results
            </TabsTrigger>
            <TabsTrigger value="agents">
              <Bot className="w-4 h-4 mr-2" />
              Agent Definitions
            </TabsTrigger>
            <TabsTrigger value="workflow">
              <GitBranch className="w-4 h-4 mr-2" />
              Workflow Execution
            </TabsTrigger>
            <TabsTrigger value="knowledge">
              <Users className="w-4 h-4 mr-2" />
              Knowledge Graph
            </TabsTrigger>
          </TabsList>

          <TabsContent value="extraction">
            <ExtractionResultsView />
          </TabsContent>
          
          <TabsContent value="agents">
            <AgentDefinitionsView />
          </TabsContent>
          
          <TabsContent value="workflow">
            <WorkflowExecutionView />
          </TabsContent>
          
          <TabsContent value="knowledge">
            <KnowledgeGraphView />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// ==================== PIPELINE PROGRESS COMPONENT ====================
const PipelineProgress: React.FC<{ currentStage: number }> = ({ currentStage }) => {
  const stages = [
    { name: 'Extraction', icon: FileText, status: 'completed' },
    { name: 'Agent Definition', icon: Bot, status: 'completed' },
    { name: 'Workflow Planning', icon: GitBranch, status: 'in-progress' },
    { name: 'Knowledge Graph', icon: Users, status: 'pending' }
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        {stages.map((stage, index) => (
          <React.Fragment key={stage.name}>
            <div className="flex flex-col items-center">
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center
                ${index <= currentStage ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'}
              `}>
                <stage.icon className="w-6 h-6" />
              </div>
              <span className="mt-2 text-sm font-medium">{stage.name}</span>
              <Badge 
                variant={index <= currentStage ? "default" : "secondary"}
                className="mt-1"
              >
                {stage.status}
              </Badge>
            </div>
            {index < stages.length - 1 && (
              <ArrowRight className={`w-6 h-6 ${index < currentStage ? 'text-blue-500' : 'text-gray-300'}`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// ==================== EXTRACTION RESULTS VIEW ====================
const ExtractionResultsView: React.FC = () => {
  const [filter, setFilter] = useState('all');
  
  // Mock data - would come from API
  const requirements = [
    {
      id: 'REQ_001',
      text: '95% accuracy threshold for pneumonia detection',
      category: 'quality_requirements',
      sourceType: 'explicit',
      confidence: 'high',
      evidence: 'Section 1: "Achieve 95% accuracy in pneumonia detection"',
      location: 'Section 1, Objectives'
    },
    {
      id: 'REQ_002',
      text: 'False negative rate must be minimized due to patient safety',
      category: 'quality_requirements',
      sourceType: 'inferred',
      confidence: 'medium_high',
      evidence: 'Context of medical safety and 95% accuracy requirement',
      reasoning: 'Medical domain prioritizes avoiding missed diagnoses'
    },
    {
      id: 'REQ_003',
      text: 'Inter-annotator agreement should exceed 90%',
      category: 'quality_requirements',
      sourceType: 'assumed',
      confidence: 'medium',
      reasoning: 'Medical domains typically require high consistency',
      riskIfWrong: 'Could set wrong quality expectations for team'
    }
  ];

  const assumptions = [
    {
      id: 'ASM_001',
      text: 'Inter-annotator agreement >90% for medical annotations',
      basis: 'Medical domains require high consistency for safety',
      confidence: 'medium',
      risk: 'Could set unrealistic quality bar',
      validationPlan: 'Literature review + expert consultation'
    }
  ];

  const questions = [
    {
      id: 'QST_001',
      question: 'What is acceptable false positive rate for pneumonia detection?',
      priority: 'high',
      stakeholders: 'Radiologists, Clinical workflow managers',
      researchNeeded: 'Clinical workflow analysis'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-4">
        <MetricCard
          title="Total Requirements"
          value="19"
          subtitle="Extracted elements"
          icon={FileText}
        />
        <MetricCard
          title="Confidence Score"
          value="78%"
          subtitle="Average confidence"
          icon={CheckCircle}
        />
        <MetricCard
          title="Assumptions"
          value="3"
          subtitle="Need validation"
          icon={AlertCircle}
        />
        <MetricCard
          title="Open Questions"
          value="2"
          subtitle="Research needed"
          icon={HelpCircle}
        />
      </div>

      {/* Filter Bar */}
      <div className="flex gap-2">
        <Badge 
          variant={filter === 'all' ? 'default' : 'outline'}
          className="cursor-pointer"
          onClick={() => setFilter('all')}
        >
          All (19)
        </Badge>
        <Badge 
          variant={filter === 'explicit' ? 'default' : 'outline'}
          className="cursor-pointer bg-green-100 text-green-800"
          onClick={() => setFilter('explicit')}
        >
          Explicit (10)
        </Badge>
        <Badge 
          variant={filter === 'inferred' ? 'default' : 'outline'}
          className="cursor-pointer bg-blue-100 text-blue-800"
          onClick={() => setFilter('inferred')}
        >
          Inferred (6)
        </Badge>
        <Badge 
          variant={filter === 'assumed' ? 'default' : 'outline'}
          className="cursor-pointer bg-amber-100 text-amber-800"
          onClick={() => setFilter('assumed')}
        >
          Assumed (3)
        </Badge>
      </div>

      {/* Requirements List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Extracted Requirements</h3>
        {requirements.map(req => (
          <RequirementCard key={req.id} requirement={req} />
        ))}
      </div>

      {/* Assumptions & Questions */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Assumptions Registry</h3>
          {assumptions.map(asm => (
            <AssumptionCard key={asm.id} assumption={asm} />
          ))}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Open Questions</h3>
          {questions.map(q => (
            <QuestionCard key={q.id} question={q} />
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== REQUIREMENT CARD COMPONENT ====================
const RequirementCard: React.FC<{ requirement: any }> = ({ requirement }) => {
  const getSourceTypeColor = (type: string) => {
    switch(type) {
      case 'explicit': return 'bg-green-50 border-green-200';
      case 'inferred': return 'bg-blue-50 border-blue-200';
      case 'assumed': return 'bg-amber-50 border-amber-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getConfidenceIndicator = (level: string) => {
    switch(level) {
      case 'high': return '●●●●●';
      case 'medium_high': return '●●●●○';
      case 'medium': return '●●●○○';
      case 'low': return '●●○○○';
      default: return '●○○○○';
    }
  };

  return (
    <Card className={`${getSourceTypeColor(requirement.sourceType)} border`}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className="capitalize">
            {requirement.sourceType}
          </Badge>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Confidence:</span>
            <span className="font-mono text-sm">{getConfidenceIndicator(requirement.confidence)}</span>
          </div>
        </div>
        
        <p className="font-medium text-gray-900 mb-2">{requirement.text}</p>
        
        {requirement.evidence && (
          <div className="text-sm text-gray-600 mb-2">
            <span className="font-medium">Evidence: </span>
            {requirement.evidence}
          </div>
        )}
        
        {requirement.reasoning && (
          <div className="text-sm text-gray-600 mb-2">
            <span className="font-medium">Reasoning: </span>
            {requirement.reasoning}
          </div>
        )}
        
        {requirement.riskIfWrong && (
          <div className="text-sm text-red-600 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            {requirement.riskIfWrong}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// ==================== AGENT DEFINITIONS VIEW ====================
const AgentDefinitionsView: React.FC = () => {
  const aiAgents = [
    {
      id: 'AI_001',
      name: 'Medical Image Analysis Agent',
      type: 'ai_agent',
      capability: 'Computer vision analysis of medical imagery',
      sourceType: 'inferred',
      confidence: 'high',
      performance: '95% accuracy, <5 min processing time'
    }
  ];

  const qualityAgents = [
    {
      id: 'QA_001',
      name: 'Accuracy Validation Agent',
      type: 'quality_agent',
      function: 'Validate annotation accuracy against ground truth',
      checkType: 'threshold',
      automation: 0.9,
      sourceType: 'explicit'
    }
  ];

  const rubrics = [
    {
      id: 'RUB_001',
      name: 'Comprehensive Quality Rubric',
      type: 'multi_criteria',
      dimensions: [
        { name: 'accuracy', weight: 0.4, threshold: 0.95 },
        { name: 'completeness', weight: 0.3, threshold: 1.0 }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* AI Agents */}
      <div>
        <h3 className="text-lg font-semibold mb-4">AI Agents (Processing)</h3>
        <div className="grid grid-cols-2 gap-4">
          {aiAgents.map(agent => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      {/* Quality Agents */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Quality Agents (Validation)</h3>
        <div className="grid grid-cols-2 gap-4">
          {qualityAgents.map(agent => (
            <QualityAgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      {/* Quality Rubrics */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Quality Rubrics</h3>
        <div className="grid grid-cols-2 gap-4">
          {rubrics.map(rubric => (
            <RubricCard key={rubric.id} rubric={rubric} />
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== WORKFLOW EXECUTION VIEW ====================
const WorkflowExecutionView: React.FC = () => {
  const workflowSteps = [
    {
      id: 'STEP_001',
      number: 1,
      name: 'AI Primary Analysis',
      type: 'ai_processing',
      duration: '2-5 minutes',
      aiAgent: 'Medical Image Analysis Agent',
      automation: 0.95
    },
    {
      id: 'STEP_002',
      number: 2,
      name: 'Automated Quality Check',
      type: 'quality_check',
      duration: '30 seconds',
      qualityAgent: 'Accuracy Validation Agent',
      automation: 0.90
    },
    {
      id: 'STEP_004',
      number: 4,
      name: 'Expert Human Review',
      type: 'human_review',
      duration: '10-30 minutes',
      humanRole: 'Board-Certified Medical Expert',
      automation: 0.10
    }
  ];

  const humanRoles = [
    {
      id: 'ROLE_001',
      name: 'Board-Certified Medical Expert',
      skillLevel: 'expert',
      skills: ['Chest X-ray Interpretation', 'HIPAA Compliance'],
      capacity: '20-30 cases per day',
      cost: '$150-300 per hour'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Workflow Steps */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Workflow Steps</h3>
        <div className="space-y-3">
          {workflowSteps.map((step, index) => (
            <WorkflowStepCard key={step.id} step={step} />
          ))}
        </div>
      </div>

      {/* Human Resources */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Human Resources Required</h3>
        <div className="grid grid-cols-2 gap-4">
          {humanRoles.map(role => (
            <HumanRoleCard key={role.id} role={role} />
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== KNOWLEDGE GRAPH VIEW ====================
const KnowledgeGraphView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-6 h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
        <div className="text-center">
          <GitBranch className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700">Interactive Knowledge Graph</h3>
          <p className="text-gray-500 mt-2">42 entities • 43 relationships • Full traceability</p>
          <Button className="mt-4">Launch Graph Explorer</Button>
        </div>
      </div>

      {/* Query Examples */}
      <div className="grid grid-cols-3 gap-4">
        <QueryExampleCard 
          query="Find all AI agents for medical workflows"
          result="3 agents: Medical Image Analysis, Quality Assessment, Human-AI Coordination"
        />
        <QueryExampleCard 
          query="Show critical skills required"
          result="2 critical skills: Chest X-ray Interpretation, HIPAA Compliance"
        />
        <QueryExampleCard 
          query="Trace accuracy requirement to implementation"
          result="Requirement → Quality Agent → Accuracy Rubric → Workflow Step"
        />
      </div>
    </div>
  );
};

// ==================== HELPER COMPONENTS ====================
const MetricCard: React.FC<{
  title: string;
  value: string;
  subtitle: string;
  icon: any;
}> = ({ title, value, subtitle, icon: Icon }) => (
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
    </CardContent>
  </Card>
);

const AssumptionCard: React.FC<{ assumption: any }> = ({ assumption }) => (
  <Card className="bg-amber-50 border-amber-200">
    <CardContent className="p-4">
      <p className="font-medium mb-2">{assumption.text}</p>
      <div className="space-y-1 text-sm">
        <div><span className="font-medium">Basis:</span> {assumption.basis}</div>
        <div><span className="font-medium">Risk:</span> {assumption.risk}</div>
        <div><span className="font-medium">Validation:</span> {assumption.validationPlan}</div>
      </div>
      <Button size="sm" variant="outline" className="mt-3">
        Validate Assumption
      </Button>
    </CardContent>
  </Card>
);

const QuestionCard: React.FC<{ question: any }> = ({ question }) => (
  <Card className="bg-red-50 border-red-200">
    <CardContent className="p-4">
      <div className="flex items-start gap-2">
        <HelpCircle className="w-5 h-5 text-red-600 mt-0.5" />
        <div className="flex-1">
          <p className="font-medium mb-2">{question.question}</p>
          <div className="space-y-1 text-sm">
            <div><span className="font-medium">Priority:</span> {question.priority}</div>
            <div><span className="font-medium">Stakeholders:</span> {question.stakeholders}</div>
            <div><span className="font-medium">Research:</span> {question.researchNeeded}</div>
          </div>
          <Button size="sm" variant="outline" className="mt-3">
            Start Research
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

const AgentCard: React.FC<{ agent: any }> = ({ agent }) => (
  <Card>
    <CardHeader className="pb-3">
      <div className="flex items-center gap-2">
        <Bot className="w-5 h-5 text-blue-600" />
        <CardTitle className="text-base">{agent.name}</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-gray-600 mb-2">{agent.capability}</p>
      <div className="flex justify-between items-center">
        <Badge variant="outline">{agent.sourceType}</Badge>
        <span className="text-sm text-gray-500">{agent.confidence} confidence</span>
      </div>
    </CardContent>
  </Card>
);

const QualityAgentCard: React.FC<{ agent: any }> = ({ agent }) => (
  <Card>
    <CardHeader className="pb-3">
      <div className="flex items-center gap-2">
        <CheckCircle className="w-5 h-5 text-green-600" />
        <CardTitle className="text-base">{agent.name}</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-gray-600 mb-2">{agent.function}</p>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm">Check Type:</span>
          <Badge variant="secondary">{agent.checkType}</Badge>
        </div>
        <div className="flex justify-between">
          <span className="text-sm">Automation:</span>
          <span className="text-sm font-medium">{(agent.automation * 100).toFixed(0)}%</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

const RubricCard: React.FC<{ rubric: any }> = ({ rubric }) => (
  <Card>
    <CardHeader className="pb-3">
      <CardTitle className="text-base">{rubric.name}</CardTitle>
    </CardHeader>
    <CardContent>
      <Badge className="mb-3">{rubric.type}</Badge>
      <div className="space-y-1">
        {rubric.dimensions.map((dim: any, i: number) => (
          <div key={i} className="flex justify-between text-sm">
            <span>{dim.name}</span>
            <span className="font-medium">{(dim.weight * 100)}%</span>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const WorkflowStepCard: React.FC<{ step: any }> = ({ step }) => (
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
          {step.number}
        </div>
        <div className="flex-1">
          <h4 className="font-medium">{step.name}</h4>
          <p className="text-sm text-gray-600">Duration: {step.duration}</p>
          <div className="flex gap-2 mt-2">
            {step.aiAgent && <Badge variant="outline">AI: {step.aiAgent}</Badge>}
            {step.humanRole && <Badge variant="outline">Human: {step.humanRole}</Badge>}
            {step.qualityAgent && <Badge variant="outline">QA: {step.qualityAgent}</Badge>}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">Automation</div>
          <div className="font-bold text-lg">{(step.automation * 100).toFixed(0)}%</div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const HumanRoleCard: React.FC<{ role: any }> = ({ role }) => (
  <Card>
    <CardHeader className="pb-3">
      <div className="flex items-center gap-2">
        <Users className="w-5 h-5 text-purple-600" />
        <CardTitle className="text-base">{role.name}</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-2 text-sm">
        <div>
          <span className="font-medium">Skill Level:</span> {role.skillLevel}
        </div>
        <div>
          <span className="font-medium">Required Skills:</span>
          <div className="flex gap-1 mt-1 flex-wrap">
            {role.skills.map((skill: string) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <span className="font-medium">Capacity:</span> {role.capacity}
        </div>
        <div>
          <span className="font-medium">Cost:</span> {role.cost}
        </div>
      </div>
    </CardContent>
  </Card>
);

const QueryExampleCard: React.FC<{ query: string; result: string }> = ({ query, result }) => (
  <Card className="cursor-pointer hover:bg-gray-50">
    <CardContent className="p-4">
      <div className="text-sm font-medium text-gray-700 mb-1">Query:</div>
      <div className="text-sm text-blue-600 mb-2">{query}</div>
      <div className="text-sm font-medium text-gray-700 mb-1">Result:</div>
      <div className="text-sm text-gray-600">{result}</div>
    </CardContent>
  </Card>
);

export default PipelineDashboard;