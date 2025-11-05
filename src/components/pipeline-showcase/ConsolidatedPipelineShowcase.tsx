import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, FileText, Workflow, TrendingUp, 
  Brain, Layout, Database, CheckCircle,
  ChevronRight, Eye, EyeOff, Info,
  Upload, Building2, BarChart3, Activity,
  Loader2, ArrowRight, GitBranch, Users,
  Target, Clock, Zap
} from 'lucide-react';

// Import existing powerful components
import { EnhancedTraceabilityInterface } from '../pipeline/EnhancedTraceabilityInterface';
import { QualityWorkflowExecutionWrapper } from '../quality/pipeline-components/QualityWorkflowExecutionWrapper';
import BusinessIntelligenceShowcaseMinimal from './stages/BusinessIntelligenceShowcase-Minimal';

// Import technical components for engineering view
import { KnowledgeGraphExplorer } from '../pipeline/KnowledgeGraphExplorer';
import UIGenerationShowcaseCLARITY from './stages/UIGenerationShowcase-CLARITY';

// Import team skills component
import SkillsExtractionShowcaseVisual from './stages/SkillsExtractionShowcase-Visual';
import SkillsExtractionShowcaseEnhanced from './stages/SkillsExtractionShowcase-Enhanced';

// Import AI agents display
import { AIAgentsDisplay } from './displays/AIAgentsDisplay';
import { AIAgentsDisplayEnhanced } from './displays/AIAgentsDisplayEnhanced';

// Pipeline stages configuration - simplified for now
const PIPELINE_STAGES = [];

// Consolidated Quality Framework component
const QualityFrameworkConsolidated: React.FC = () => {
  const [expandedRubric, setExpandedRubric] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [thresholds, setThresholds] = useState({
    accuracy: 95,
    completeness: 90,
    timeliness: 85,
    consistency: 92
  });

  // Category-based requirements data
  const requirementCategories = [
    { id: 'quality', name: 'Quality Requirements', count: 12, icon: Shield, color: 'purple' },
    { id: 'performance', name: 'Performance', count: 8, icon: Zap, color: 'purple' },
    { id: 'compliance', name: 'Compliance', count: 15, icon: CheckCircle, color: 'purple' },
    { id: 'functional', name: 'Functional', count: 23, icon: Database, color: 'purple' },
    { id: 'security', name: 'Security', count: 7, icon: Shield, color: 'purple' }
  ];

  // Workflow stages with quality gates
  const workflowStages = [
    { id: 'input', name: 'Data Input', hasGate: false },
    { id: 'ai-process', name: 'AI Processing', hasGate: true, threshold: thresholds.accuracy },
    { id: 'quality-check', name: 'Quality Gate', hasGate: true, threshold: thresholds.completeness },
    { id: 'human-review', name: 'Human Review', hasGate: false },
    { id: 'final-validation', name: 'Final Validation', hasGate: true, threshold: thresholds.consistency },
    { id: 'output', name: 'Approved Output', hasGate: false }
  ];

  const qualityRubrics = [
    {
      id: 'accuracy',
      name: 'Accuracy Rubric',
      description: 'Measures correctness of annotations',
      type: 'threshold',
      criteria: [
        { metric: 'Overall Accuracy', threshold: '95%', current: '96.2%', status: 'pass' },
        { metric: 'Critical Fields', threshold: '99%', current: '99.1%', status: 'pass' },
        { metric: 'Edge Cases', threshold: '90%', current: '88%', status: 'fail' }
      ],
      scoring: 'Weighted average with critical fields at 2x weight',
      source: 'Page 12 - Quality Requirements Section'
    },
    {
      id: 'completeness',
      name: 'Completeness Rubric',
      description: 'Ensures all required fields are annotated',
      type: 'binary',
      criteria: [
        { metric: 'Required Fields', threshold: '100%', current: '100%', status: 'pass' },
        { metric: 'Optional Fields', threshold: '80%', current: '85%', status: 'pass' }
      ],
      scoring: 'All required fields must be present',
      source: 'Page 15 - Annotation Guidelines'
    },
    {
      id: 'compliance',
      name: 'Compliance Rubric',
      description: 'Validates regulatory requirements',
      type: 'multi-criteria',
      criteria: [
        { metric: 'HIPAA Compliance', threshold: 'Pass', current: 'Pass', status: 'pass' },
        { metric: 'Data Privacy', threshold: 'Pass', current: 'Pass', status: 'pass' },
        { metric: 'Audit Trail', threshold: '100%', current: '100%', status: 'pass' }
      ],
      scoring: 'All compliance checks must pass',
      source: 'Page 8 - Regulatory Requirements'
    }
  ];

  const filteredCategories = selectedCategory === 'all' 
    ? requirementCategories 
    : requirementCategories.filter(cat => cat.id === selectedCategory);

  const totalRequirements = requirementCategories.reduce((sum, cat) => sum + cat.count, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Unified Quality Dashboard */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Unified Quality Framework</h3>
        <div className="grid grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{totalRequirements}</div>
            <div className="text-sm text-gray-600">Total Requirements</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">3</div>
            <div className="text-sm text-gray-600">Quality Rubrics</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">6</div>
            <div className="text-sm text-gray-600">Quality Gates</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">13</div>
            <div className="text-sm text-gray-600">Passing</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600">2</div>
            <div className="text-sm text-gray-600">Need Review</div>
          </div>
        </div>
      </div>

      {/* Category-Based Requirements Display */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-700">Requirements by Category</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {requirementCategories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            return (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCategory(isSelected ? 'all' : category.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isSelected 
                    ? 'border-purple-500 bg-purple-50 shadow-md' 
                    : 'border-gray-200 bg-white hover:border-purple-300'
                }`}
              >
                <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-purple-600' : 'text-gray-500'}`} />
                <div className="text-2xl font-bold text-gray-900">{category.count}</div>
                <div className="text-xs text-gray-600">{category.name}</div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-purple-500 h-1.5 rounded-full transition-all"
                    style={{ width: `${(category.count / totalRequirements) * 100}%` }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Visual Workflow with Quality Gates */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="text-sm font-medium text-gray-700 mb-4">Quality Gate Workflow</h4>
        <div className="overflow-x-auto pb-4">
          <div className="flex items-center gap-2 min-w-max">
            {workflowStages.map((stage, index) => (
              <React.Fragment key={stage.id}>
                <div className="relative">
                  <div className={`
                    px-4 py-3 rounded-lg border-2 min-w-[140px] text-center
                    ${stage.hasGate 
                      ? 'border-purple-400 bg-purple-50' 
                      : 'border-gray-300 bg-white'}
                  `}>
                    <div className="font-medium text-sm text-gray-900">{stage.name}</div>
                    {stage.hasGate && stage.threshold && (
                      <div className="text-xs text-purple-600 mt-1">
                        Threshold: {stage.threshold}%
                      </div>
                    )}
                  </div>
                  {stage.hasGate && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <Shield className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                {index < workflowStages.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-gray-400" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Quality Thresholds */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="text-sm font-medium text-gray-700 mb-4">Adjustable Quality Thresholds</h4>
        <div className="space-y-4">
          {Object.entries(thresholds).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 capitalize">{key}</label>
                <span className="text-sm font-bold text-purple-700">{value}%</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={value}
                  onChange={(e) => setThresholds(prev => ({
                    ...prev,
                    [key]: parseInt(e.target.value)
                  }))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #7c3aed 0%, #7c3aed ${value}%, #e5e7eb ${value}%, #e5e7eb 100%)`
                  }}
                />
                <div className="absolute top-1/2 -translate-y-1/2 flex justify-between w-full px-2 pointer-events-none">
                  <span className="text-xs text-gray-500">0</span>
                  <span className="text-xs text-gray-500">100</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
          <p className="text-xs text-purple-700">
            Adjusting thresholds will update quality gates in the workflow. Higher thresholds mean stricter quality control.
          </p>
        </div>
      </div>

      {/* Quality Rubrics - The Core */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-700">Quality Evaluation Rubrics</h4>
        {qualityRubrics.map((rubric) => {
          const isExpanded = expandedRubric === rubric.id;
          const failCount = rubric.criteria.filter(c => c.status === 'fail').length;
          
          return (
            <div key={rubric.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedRubric(isExpanded ? null : rubric.id)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-purple-600" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">{rubric.name}</div>
                    <div className="text-sm text-gray-600">{rubric.description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {failCount > 0 ? (
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                      {failCount} issues
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded">
                      All passing
                    </span>
                  )}
                  <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${
                    isExpanded ? 'rotate-90' : ''
                  }`} />
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-gray-200 px-4 py-4 space-y-4">
                  {/* Rubric Type */}
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">Type:</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded capitalize">
                      {rubric.type.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Criteria */}
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-700">Evaluation Criteria:</div>
                    {rubric.criteria.map((criterion, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full ${
                            criterion.status === 'pass' ? 'bg-purple-600' : 'bg-gray-400'
                          }`}>
                            {criterion.status === 'pass' && (
                              <CheckCircle className="w-4 h-4 text-white" />
                            )}
                          </div>
                          <span className="text-sm text-gray-700">{criterion.metric}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-gray-500">Target: {criterion.threshold}</span>
                          <span className="font-medium">{criterion.current}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Scoring Method */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">Scoring Method:</div>
                    <div className="text-sm text-gray-600 bg-purple-50 p-2 rounded">
                      {rubric.scoring}
                    </div>
                  </div>

                  {/* Source */}
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <Info className="w-3 h-3" />
                    Source: {rubric.source}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quality Gates in Workflow */}
      <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-2">How Rubrics Become Quality Gates</h4>
        <div className="text-sm text-gray-700 space-y-1">
          <div>• Each rubric automatically creates validation checkpoints in the workflow</div>
          <div>• Failing criteria trigger human review or rework loops</div>
          <div>• All rubrics must pass before final approval</div>
        </div>
      </div>
    </div>
  );
};

// Sample documents with different domains (copied from EnhancedPipelineShowcase)
const sampleDocuments = [
  {
    id: 'healthcare-radiology',
    name: 'Medical_Radiology_Guidelines_v2.1.pdf',
    domain: 'Healthcare',
    size: '2.4 MB',
    type: 'Radiology Annotation',
    icon: Building2,
    description: 'Comprehensive guidelines for medical image annotation including X-rays, MRIs, and CT scans'
  },
  {
    id: 'finance-kyc',
    name: 'Financial_KYC_Document_Processing.pdf',
    domain: 'Finance',
    size: '1.8 MB',
    type: 'KYC Processing',
    icon: Shield,
    description: 'Know Your Customer document verification and data extraction requirements'
  },
  {
    id: 'retail-product',
    name: 'Ecommerce_Product_Categorization.pdf',
    domain: 'Retail',
    size: '3.1 MB',
    type: 'Product Classification',
    icon: BarChart3,
    description: 'Product attribute extraction and categorization for e-commerce platforms'
  },
  {
    id: 'automotive-damage',
    name: 'Vehicle_Damage_Assessment_Guide.pdf',
    domain: 'Automotive',
    size: '4.2 MB',
    type: 'Damage Assessment',
    icon: Activity,
    description: 'Vehicle damage identification and severity classification guidelines'
  }
];

// Define document processing stages matching full orchestration view
const documentProcessingStages = [
  {
    id: 'requirements-traceability',
    name: 'Requirements & Traceability',
    shortName: 'Requirements',
    description: 'Extract and trace quality requirements from guidelines',
    icon: FileText,
    duration: '8s'
  },
  {
    id: 'quality-framework',
    name: 'Quality Framework',
    shortName: 'Quality',
    description: 'Build comprehensive quality rubrics and scoring systems',
    icon: Shield,
    duration: '6s'
  },
  {
    id: 'team-composition',
    name: 'Team Composition',
    shortName: 'Team',
    description: 'Identify roles and skills needed for annotation team',
    icon: Users,
    duration: '5s'
  },
  {
    id: 'ai-quality-agents',
    name: 'AI & Quality Agents',
    shortName: 'AI Agents',
    description: 'Configure AI processing and quality validation agents',
    icon: Brain,
    duration: '7s'
  },
  {
    id: 'workflow-execution',
    name: 'Workflow Execution',
    shortName: 'Workflow',
    description: 'Generate workflows with quality gates and checkpoints',
    icon: Workflow,
    duration: '6s'
  },
  {
    id: 'business-impact',
    name: 'Business Impact',
    shortName: 'Impact',
    description: 'Calculate ROI, time savings, and optimizations',
    icon: TrendingUp,
    duration: '4s'
  },
  {
    id: 'knowledge-graph',
    name: 'Knowledge Graph',
    shortName: 'Knowledge',
    description: 'Build entity relationships and connections',
    icon: Activity,
    duration: '5s'
  },
  {
    id: 'interface-design',
    name: 'Interface Design',
    shortName: 'Interface',
    description: 'Generate user interfaces for annotation',
    icon: Layout,
    duration: '6s'
  },
  {
    id: 'technical-metrics',
    name: 'Technical Metrics',
    shortName: 'Metrics',
    description: 'Track performance and system health',
    icon: Database,
    duration: '3s'
  }
];

// Component for horizontal pipeline stages display - Using the exact step-by-step visual style
const PipelineStagesDisplay: React.FC<{ 
  currentStage?: string; 
  completedStages: string[];
  processing: boolean;
}> = ({ currentStage, completedStages, processing }) => {
  const currentStageIndex = currentStage ? documentProcessingStages.findIndex(s => s.id === currentStage) : -1;
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Quality Analysis Workflow</h3>
      
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        <div className="text-sm text-gray-600">
          Stage {currentStageIndex + 1} of {documentProcessingStages.length}
        </div>
        <div className="flex-1 mx-6 bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-purple-400 to-purple-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((completedStages.length + (processing ? 0.5 : 0)) / documentProcessingStages.length) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <div className="text-sm font-semibold text-purple-700">
          {Math.round((completedStages.length / documentProcessingStages.length) * 100)}%
        </div>
      </div>

      {/* Horizontal Stage Display - Exact style from StageByStageShowcase */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 pb-4 min-w-fit px-4">
          {documentProcessingStages.map((stage, index) => {
            const isActive = currentStage === stage.id;
            const isCompleted = completedStages.includes(stage.id);
            const isPending = !isActive && !isCompleted;
            const Icon = stage.icon;

            return (
              <div key={stage.id} className="flex flex-col items-center">
                {/* Stage Button with animations */}
                <motion.button
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={!isPending ? { scale: 1.05 } : {}}
                  className={`
                    relative w-16 h-16 rounded-full flex items-center justify-center
                    transition-all duration-300 cursor-pointer
                    ${isActive 
                      ? 'bg-gradient-to-r from-purple-400 to-purple-500 shadow-lg scale-110' 
                      : isCompleted 
                        ? 'bg-gradient-to-r from-purple-400 to-purple-500' 
                        : isPending
                          ? 'bg-gray-200 cursor-not-allowed'
                          : 'bg-gray-300 hover:bg-gray-400'}
                  `}
                  disabled={isPending}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-white"
                    >
                      <CheckCircle className="w-7 h-7" />
                    </motion.div>
                  ) : isActive ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="text-white"
                    >
                      <Icon className="w-7 h-7" />
                    </motion.div>
                  ) : (
                    <Icon className={`w-6 h-6 ${isPending ? 'text-gray-400' : 'text-gray-600'}`} />
                  )}
                  
                  {/* Pulse Effect for Active Stage */}
                  {isActive && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-purple-400"
                    />
                  )}
                </motion.button>

                {/* Stage Label */}
                <div className="text-center max-w-28">
                  <p className={`text-sm font-semibold mb-1 mt-3 ${
                    isActive ? 'text-purple-700' : 
                    isCompleted ? 'text-purple-700' : 
                    'text-gray-600'
                  }`}>
                    {stage.shortName}
                  </p>
                  <p className={`text-xs font-medium ${
                    isActive ? 'text-purple-600' : 
                    isCompleted ? 'text-purple-600' : 
                    'text-gray-500'
                  }`}>
                    {stage.duration}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="mt-2">
                  {isCompleted && (
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                    >
                      Done
                    </motion.span>
                  )}
                  {isActive && (
                    <motion.span
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                    >
                      Current
                    </motion.span>
                  )}
                  {isPending && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

type ViewMode = 'quality' | 'engineering' | 'all';

const ConsolidatedPipelineShowcase: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('quality');
  const [activeStage, setActiveStage] = useState(0);
  const [selectedDocument, setSelectedDocument] = useState<typeof sampleDocuments[0] | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [currentPipelineStage, setCurrentPipelineStage] = useState<string>('');
  const [completedPipelineStages, setCompletedPipelineStages] = useState<string[]>([]);
  const [documentProcessed, setDocumentProcessed] = useState(false);

  // Quality Manager focused stages
  const qualityStages = [
    {
      id: 'traceability',
      name: 'Requirements & Traceability',
      icon: FileText,
      component: <EnhancedTraceabilityInterface guidelineId="GL_DEMO_001" />,
      description: 'See exactly where each requirement comes from in the original document'
    },
    {
      id: 'quality-framework',
      name: 'Quality Framework',
      icon: Shield,
      component: <QualityFrameworkConsolidated />,
      description: 'Unified quality rubrics, rules, and scorecards'
    },
    {
      id: 'team-skills',
      name: 'Team Composition',
      icon: Users,
      component: <SkillsExtractionShowcaseEnhanced />,
      description: 'Roles and skills needed for your annotation team'
    },
    {
      id: 'ai-quality-agents',
      name: 'AI & Quality Agents',
      icon: Brain,
      component: <AIAgentsDisplayEnhanced showOrchestration={true} />,
      description: 'AI processing agents and quality validation agents working together'
    },
    {
      id: 'workflow-execution',
      name: 'Workflow Execution',
      icon: Workflow,
      component: <QualityWorkflowExecutionWrapper />,
      description: 'Rich React Flow workflow with 9 quality-first steps and live execution'
    },
    {
      id: 'business-intelligence',
      name: 'Business Impact',
      icon: TrendingUp,
      component: <BusinessIntelligenceShowcaseMinimal />,
      description: 'ROI, time savings, and resource optimization'
    }
  ];

  // Engineering focused stages
  const engineeringStages = [
    {
      id: 'ai-quality-agents',
      name: 'AI & Quality Agents',
      icon: Brain,
      component: <AIAgentsDisplayEnhanced showOrchestration={true} />,
      description: 'Technical details of AI processing and quality validation agents'
    },
    {
      id: 'system-architecture',
      name: 'Knowledge Graph',
      icon: Activity,
      component: <KnowledgeGraphExplorer />,
      description: 'Knowledge entities and relationships'
    },
    {
      id: 'interface-design',
      name: 'Interface Design',
      icon: Layout,
      component: <UIGenerationShowcaseCLARITY />,
      description: 'Generated UIs for annotation and data collection'
    },
    {
      id: 'technical-metrics',
      name: 'Technical Metrics',
      icon: Database,
      component: <div className="p-6 text-center text-gray-500">Technical metrics dashboard</div>,
      description: 'Processing performance and system health'
    }
  ];

  const stages = viewMode === 'quality' ? qualityStages : 
                 viewMode === 'engineering' ? engineeringStages :
                 [...qualityStages, ...engineeringStages];

  // Handle document selection
  const handleDocumentSelection = async (doc: typeof sampleDocuments[0]) => {
    setSelectedDocument(doc);
    setProcessing(true);
    setCompletedPipelineStages([]);
    
    // Simulate pipeline processing
    for (let i = 0; i < documentProcessingStages.length; i++) {
      const stage = documentProcessingStages[i];
      setCurrentPipelineStage(stage.id);
      await new Promise(resolve => setTimeout(resolve, 800));
      setCompletedPipelineStages(prev => [...prev, stage.id]);
    }
    
    setCurrentPipelineStage('');
    setProcessing(false);
    setDocumentProcessed(true);
    // Switch to full orchestration view to show results
    setViewMode('all');
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const customDoc = {
        id: 'custom',
        name: file.name,
        domain: 'Custom',
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type: 'Custom Document',
        icon: FileText,
        description: 'User uploaded document'
      };
      handleDocumentSelection(customDoc);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Document Selection (First Step) */}
      {!selectedDocument && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Step 1: Select Your Annotation Guideline</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleDocuments.map((doc) => (
              <motion.div
                key={doc.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleDocumentSelection(doc)}
                className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 border-2 border-transparent hover:border-purple-300"
              >
                <doc.icon className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{doc.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{doc.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{doc.domain}</span>
                  <span>{doc.size}</span>
                </div>
              </motion.div>
            ))}
            
            {/* Upload Option */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 border-2 border-dashed border-gray-300 hover:border-purple-300 flex flex-col items-center justify-center"
            >
              <Upload className="w-12 h-12 text-gray-400 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Upload Your Own</h3>
              <p className="text-sm text-gray-600 mb-4 text-center">Drop your PDF guideline here</p>
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg cursor-pointer transition-colors text-sm">
                <Upload className="w-4 h-4" />
                Choose File
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Show selected document and pipeline when document is selected but not yet processed */}
      {selectedDocument && !documentProcessed && (
        <>
          {/* Selected Document Info */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <selectedDocument.icon className="w-8 h-8 text-purple-700" />
              <div>
                <h3 className="font-semibold text-gray-900">{selectedDocument.name}</h3>
                <p className="text-sm text-gray-600">{selectedDocument.domain} • {selectedDocument.type}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setSelectedDocument(null);
                setCompletedPipelineStages([]);
                setCurrentPipelineStage('');
                setDocumentProcessed(false);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              Change Document
            </button>
          </div>

          {/* Pipeline Stages Display - Always visible after document selection */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Quality Intelligence Processing</h2>
              {processing && (
                <div className="flex items-center gap-2 text-sm text-purple-600">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing your document...</span>
                </div>
              )}
            </div>
            <PipelineStagesDisplay 
              currentStage={currentPipelineStage}
              completedStages={completedPipelineStages}
              processing={processing}
            />
            
            {/* Pipeline Summary */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-700">9</div>
                <div className="text-sm text-gray-600">Orchestration Stages</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-700">48s</div>
                <div className="text-sm text-gray-600">Total Processing</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-700">6</div>
                <div className="text-sm text-gray-600">AI Agents Active</div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Show processed results when document processing is complete */}
      {selectedDocument && documentProcessed && (
        <div className="mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Quality Analysis Complete</h3>
                <p className="text-sm text-gray-600">
                  {selectedDocument.name} has been analyzed. Navigate through the stages below to review extracted insights.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setSelectedDocument(null);
                setDocumentProcessed(false);
                setCompletedPipelineStages([]);
                setActiveStage(0);
              }}
              className="text-sm text-gray-600 hover:text-gray-800 font-medium"
            >
              Analyze Another Document
            </button>
          </div>
        </div>
      )}

      {/* Header with View Toggle */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Quality Intelligence Center</h1>
        
        {/* View Mode Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => setViewMode('quality')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                viewMode === 'quality' 
                  ? 'bg-purple-50 text-purple-700 border border-purple-200' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Quality Intelligence
            </button>
            <button
              onClick={() => setViewMode('engineering')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                viewMode === 'engineering' 
                  ? 'bg-purple-50 text-purple-700 border border-purple-200' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Technical Architecture
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                viewMode === 'all' 
                  ? 'bg-purple-50 text-purple-700 border border-purple-200' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Full Orchestration
            </button>
          </div>

          <div className="text-sm text-gray-600">
            {viewMode === 'quality' && "Quality orchestration with AI-powered insights and team coordination"}
            {viewMode === 'engineering' && "Technical architecture and implementation details"}
            {viewMode === 'all' && "End-to-end quality intelligence platform"}
          </div>
        </div>
      </div>

      {/* Enhanced Stage Navigation with 12-step Design */}
      <div className="mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {viewMode === 'quality' ? 'Quality Orchestration Workflow' : 
               viewMode === 'engineering' ? 'Technical Implementation Flow' :
               'Integrated Quality Platform'}
            </h3>
            <div className="text-sm text-gray-600">
              Step {activeStage + 1} of {stages.length}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-purple-400 to-purple-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((activeStage + 1) / stages.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
            <span className="text-sm font-semibold text-purple-700">
              {Math.round(((activeStage + 1) / stages.length) * 100)}%
            </span>
          </div>

          {/* Horizontal Scrollable Pipeline */}
          <div className="overflow-x-auto" style={{ scrollbarWidth: 'thin' }}>
            <div className="flex gap-6 pb-4 min-w-fit px-4">
              {stages.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeStage;
                const isCompleted = idx < activeStage;
                const isPending = idx > activeStage;
                
                return (
                  <div key={stage.id} className="flex flex-col items-center relative">
                    {/* Connection Line */}
                    {idx < stages.length - 1 && (
                      <div 
                        className={`absolute left-16 top-8 h-0.5 transition-all duration-500 ${
                          isCompleted || isActive ? 'bg-purple-500' : 'bg-gray-300'
                        }`}
                        style={{ width: '6rem' }}
                      />
                    )}
                    
                    {/* Stage Button with animations */}
                    <motion.button
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      whileHover={!isPending ? { scale: 1.05 } : {}}
                      onClick={() => setActiveStage(idx)}
                      className={`
                        relative z-10 w-16 h-16 rounded-full flex items-center justify-center
                        transition-all duration-300 cursor-pointer
                        ${isActive 
                          ? 'bg-gradient-to-r from-purple-400 to-purple-500 shadow-lg scale-110' 
                          : isCompleted 
                            ? 'bg-gradient-to-r from-purple-400 to-purple-500' 
                            : 'bg-gray-200 hover:bg-gray-300'}
                      `}
                    >
                      {isActive ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                          className="text-white"
                        >
                          <Icon className="w-7 h-7" />
                        </motion.div>
                      ) : (
                        <Icon className={`w-6 h-6 ${
                          isCompleted ? 'text-white' : 
                          isPending ? 'text-gray-400' : 
                          'text-gray-600'
                        }`} />
                      )}
                      
                      {/* Pulse Effect for Active Stage */}
                      {isActive && (
                        <motion.div
                          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 rounded-full bg-purple-400"
                        />
                      )}
                    </motion.button>

                    {/* Stage Label */}
                    <div className="text-center mt-3 max-w-28">
                      <p className={`text-sm font-semibold ${
                        isActive ? 'text-purple-700' : 
                        isCompleted ? 'text-purple-700' : 
                        'text-gray-600'
                      }`}>
                        {stage.name}
                      </p>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-gray-500 mt-1"
                        >
                          Current Step
                        </motion.p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Stage Description */}
          {stages[activeStage] && (
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-purple-50 rounded-lg"
            >
              <p className="text-sm text-purple-800 text-center">
                {stages[activeStage].description}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Stage Content */}
      {stages[activeStage] && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          {stages[activeStage].component}
        </div>
      )}

      {/* Summary Stats */}
      {viewMode === 'quality' && (
        <div className="mt-6 grid grid-cols-4 gap-4">
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-700">73%</div>
            <div className="text-sm text-gray-600">Efficiency Gain</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-700">96%</div>
            <div className="text-sm text-gray-600">Quality Assurance</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-700">$2.4M</div>
            <div className="text-sm text-gray-600">Value Generated</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-700">100%</div>
            <div className="text-sm text-gray-600">Full Traceability</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsolidatedPipelineShowcase;