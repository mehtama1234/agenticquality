import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  CloudArrowUpIcon,
  DocumentTextIcon,
  SparklesIcon,
  CheckCircleIcon,
  ClockIcon,
  CpuChipIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ArrowRightIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  BoltIcon,
  EyeIcon,
  UserIcon,
  PlayIcon,
  BeakerIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';
// Remove the problematic import temporarily to fix the build issue
// import { RECOMMENDED_AGENTS, AGENT_SUMMARY, WORKFLOW_STEPS, QUALITY_REQUIREMENTS } from '../../data/agentData';

interface EnhancedUploadAndExtractProps {
  onComplete: () => void;
}

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  guidelineText: string;
  stepType: 'ai_powered' | 'ai_assisted' | 'human_expert' | 'quality_gate';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  trigger?: string;
  action?: string;
}

interface QualityRequirement {
  category: 'Performance' | 'Accuracy' | 'Compliance';
  requirements: string[];
  agentsNeeded: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface AgentRecommendation {
  id: string;
  name: string;
  description: string;
  status: 'library' | 'custom';
  accuracy?: string;
  matches: string[];
  reason: string;
  icon: React.ComponentType<{ className?: string }>;
  estimatedTime?: string;
}

interface ExtractionBox {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  progress: number;
  status: 'waiting' | 'processing' | 'complete';
  color: string;
  items: string[];
}

interface UploadState {
  stage: 'upload' | 'analyzing' | 'parallel_extraction' | 'complete';
  progress: number;
  file?: File;
  extractionBoxes: ExtractionBox[];
  workflowSteps: WorkflowStep[];
  qualityRequirements: QualityRequirement[];
  agentRecommendations: AgentRecommendation[];
  animationKey: number;
}

const sampleWorkflowSteps: WorkflowStep[] = [
  {
    id: '1',
    title: 'Human Review Node',
    description: 'Route cases below confidence threshold to expert radiologists',
    guidelineText: 'Radiologist must review cases below 85% confidence',
    stepType: 'human_expert',
    icon: UserIcon,
    color: 'orange',
    trigger: 'Confidence < 85%',
    action: 'Route to Expert'
  },
  {
    id: '2',
    title: 'Performance SLA Gate',
    description: 'Ensure processing completes within time constraints',
    guidelineText: 'Process within 15 minutes to meet clinical workflow',
    stepType: 'quality_gate',
    icon: ClockIcon,
    color: 'blue',
    trigger: 'Timeout: 15min',
    action: 'Alert if exceeded'
  },
  {
    id: '3',
    title: 'Quality Validation',
    description: 'Automated quality check ensuring accuracy standards',
    guidelineText: '95% sensitivity required for pneumonia detection',
    stepType: 'ai_powered',
    icon: CheckCircleIcon,
    color: 'green',
    trigger: 'Every prediction',
    action: 'Validate accuracy'
  },
  {
    id: '4',
    title: 'HIPAA Compliance Check',
    description: 'Ensure all processing meets healthcare privacy requirements',
    guidelineText: 'Must maintain HIPAA compliance throughout process',
    stepType: 'quality_gate',
    icon: ShieldCheckIcon,
    color: 'purple',
    trigger: 'Data access',
    action: 'Audit & log'
  }
];

const sampleQualityRequirements: QualityRequirement[] = [
  {
    category: 'Performance',
    requirements: ['<15min per case', 'Real-time processing', '24/7 uptime', '99.9% availability'],
    agentsNeeded: 3,
    color: 'blue',
    icon: BoltIcon
  },
  {
    category: 'Accuracy',
    requirements: ['95% sensitivity', '98% precision', 'No false negatives', 'Continuous monitoring'],
    agentsNeeded: 5,
    color: 'green',
    icon: ChartBarIcon
  },
  {
    category: 'Compliance',
    requirements: ['HIPAA required', 'Audit trails', 'Data encryption', 'Access controls'],
    agentsNeeded: 2,
    color: 'purple',
    icon: ShieldCheckIcon
  }
];

const sampleAgentRecommendations: AgentRecommendation[] = [
  {
    id: 'ag-001',
    name: 'Medical Vision Agent',
    description: 'Pre-trained medical imaging analysis with 98.2% accuracy',
    status: 'library',
    accuracy: '98.2%',
    matches: ['Medical imaging', 'Pneumonia detection'],
    reason: 'Exact match for medical imaging requirements',
    icon: EyeIcon,
    estimatedTime: 'Ready to deploy'
  },
  {
    id: 'ag-015', 
    name: 'Quality Validator',
    description: 'Real-time quality monitoring and threshold management',
    status: 'library',
    accuracy: 'Real-time',
    matches: ['95% sensitivity requirement', 'Quality monitoring'],
    reason: 'Handles quality thresholds and validation',
    icon: CheckCircleIcon,
    estimatedTime: 'Ready to deploy'
  },
  {
    id: 'ag-025',
    name: 'Human Routing Agent',
    description: 'Intelligent routing based on confidence thresholds',
    status: 'library',
    accuracy: 'Configurable',
    matches: ['<85% confidence rule', 'Expert routing'],
    reason: 'Perfect match for confidence-based routing',
    icon: UserIcon,
    estimatedTime: 'Ready to deploy'
  },
  {
    id: 'custom-001',
    name: 'Hospital-Specific Pneumonia Classifier',
    description: 'Custom classifier trained on hospital-specific data',
    status: 'custom',
    matches: ['Hospital-specific training data', 'Custom accuracy targets'],
    reason: 'Client requires hospital-specific customization',
    icon: SparklesIcon,
    estimatedTime: '12 minutes to create'
  },
  {
    id: 'custom-002',
    name: 'Radiology Report Generator',
    description: 'Custom report formatting for hospital systems',
    status: 'custom',
    matches: ['Custom report templates', 'Hospital format requirements'],
    reason: 'Client needs custom report formatting',
    icon: DocumentTextIcon,
    estimatedTime: '8 minutes to create'
  },
  {
    id: 'custom-003',
    name: 'PACS Integration Agent',
    description: 'Custom API integration with hospital PACS system',
    status: 'custom',
    matches: ['PACS system integration', 'Hospital-specific APIs'],
    reason: 'Client requires custom system integration',
    icon: CpuChipIcon,
    estimatedTime: '15 minutes to create'
  }
];

const sampleGuidelines = [
  {
    title: "Pneumonia Detection Guidelines",
    subtitle: "Medical Imaging Standards - Mercy Hospital",
    icon: "🫁",
    domain: "Medical",
    color: "red"
  },
  {
    title: "Document Processing Rules", 
    subtitle: "Financial Compliance - Goldman Sachs",
    icon: "💼",
    domain: "Financial",
    color: "blue"
  },
  {
    title: "Customer Support Guidelines",
    subtitle: "AI-Assisted Service - Amazon",
    icon: "🎧",
    domain: "Support",
    color: "green"
  }
];

const initialExtractionBoxes: ExtractionBox[] = [
  {
    id: 'workflow',
    title: 'Workflow Steps',
    subtitle: 'Converting guidelines to logic',
    icon: RocketLaunchIcon,
    progress: 0,
    status: 'waiting',
    color: 'blue',
    items: []
  },
  {
    id: 'quality',
    title: 'Quality Requirements',
    subtitle: 'Performance & compliance',
    icon: ChartBarIcon,
    progress: 0,
    status: 'waiting',
    color: 'green',
    items: []
  },
  {
    id: 'agents',
    title: 'Agent Matching',
    subtitle: 'Library & custom needs',
    icon: SparklesIcon,
    progress: 0,
    status: 'waiting',
    color: 'purple',
    items: []
  },
  {
    id: 'compliance',
    title: 'Compliance Mapping',
    subtitle: 'Regulatory requirements',
    icon: ShieldCheckIcon,
    progress: 0,
    status: 'waiting',
    color: 'orange',
    items: []
  }
];

export function EnhancedUploadAndExtract({ onComplete }: EnhancedUploadAndExtractProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    stage: 'upload',
    progress: 0,
    extractionBoxes: initialExtractionBoxes,
    workflowSteps: [],
    qualityRequirements: [],
    agentRecommendations: [],
    animationKey: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [showCodeGeneration, setShowCodeGeneration] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [codeProgress, setCodeProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      startProcessing(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      startProcessing(files[0]);
    }
  }, []);

  const startProcessing = useCallback((file: File) => {
    setUploadState(prev => ({
      ...prev,
      stage: 'analyzing',
      file,
      progress: 0,
      animationKey: Date.now(),
    }));
  }, []);

  // Parallel processing simulation
  useEffect(() => {
    if (uploadState.stage === 'analyzing') {
      const interval = setInterval(() => {
        setUploadState(prev => {
          const newProgress = Math.min(prev.progress + 4, 100);
          if (newProgress === 100) {
            setTimeout(() => {
              setUploadState(current => ({
                ...current,
                stage: 'parallel_extraction',
                progress: 0,
                extractionBoxes: current.extractionBoxes.map(box => ({
                  ...box,
                  status: 'processing'
                }))
              }));
            }, 300);
          }
          return { ...prev, progress: newProgress };
        });
      }, 50);
      return () => clearInterval(interval);
    }

    if (uploadState.stage === 'parallel_extraction') {
      const interval = setInterval(() => {
        setUploadState(prev => {
          const updatedBoxes = prev.extractionBoxes.map(box => {
            if (box.status === 'processing') {
              const increment = Math.random() * 8 + 2; // Random progress between 2-10
              const newProgress = Math.min(box.progress + increment, 100);
              
              // Add items as progress increases
              const items = getItemsForBox(box.id, newProgress);
              
              return {
                ...box,
                progress: newProgress,
                status: newProgress >= 100 ? 'complete' : 'processing',
                items
              };
            }
            return box;
          });

          // Check if all boxes are complete
          const allComplete = updatedBoxes.every(box => box.status === 'complete');
          if (allComplete) {
            setTimeout(() => {
              setUploadState(current => ({
                ...current,
                stage: 'complete',
                workflowSteps: sampleWorkflowSteps,
                qualityRequirements: sampleQualityRequirements,
                agentRecommendations: sampleAgentRecommendations,
              }));
            }, 800);
          }

          return { ...prev, extractionBoxes: updatedBoxes };
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [uploadState.stage]);

  // Code generation effect
  useEffect(() => {
    if (uploadState.stage === 'parallel_extraction' || uploadState.stage === 'complete') {
      setShowCodeGeneration(true);
      
      const codeSnippets = {
        parallel_extraction: `# Parallel Extraction Pipeline\n\nclass IntelligentExtractor:\n    def __init__(self):\n        self.workflow_analyzer = WorkflowAnalyzer()\n        self.quality_extractor = QualityExtractor()\n        self.agent_matcher = AgentMatcher()\n        self.compliance_mapper = ComplianceMapper()\n    \n    async def extract_parallel(self, guidelines_text):\n        # Run all extraction processes simultaneously\n        tasks = [\n            self.workflow_analyzer.extract_steps(guidelines_text),\n            self.quality_extractor.extract_requirements(guidelines_text),\n            self.agent_matcher.find_matching_agents(guidelines_text),\n            self.compliance_mapper.map_regulations(guidelines_text)\n        ]\n        \n        results = await asyncio.gather(*tasks)\n        return self.combine_results(results)\n\n# Medical Imaging Workflow Generated\nworkflow_config = {\n    'input_validation': {\n        'file_formats': ['DICOM', 'PNG', 'JPEG'],\n        'max_file_size': '50MB'\n    },\n    'processing_pipeline': [\n        {\n            'stage': 'medical_vision_analysis',\n            'agent': 'AG-001',\n            'confidence_threshold': 0.85,\n            'timeout': 30\n        },\n        {\n            'stage': 'quality_validation',\n            'agent': 'AG-015',\n            'accuracy_target': 0.95\n        },\n        {\n            'stage': 'human_routing',\n            'agent': 'AG-025',\n            'route_if': 'confidence < 0.85'\n        }\n    ]\n}`,
        complete: `# Generated Workflow Implementation\n\nfrom typing import Dict, List, Optional\nfrom dataclasses import dataclass\nimport asyncio\nimport logging\n\n@dataclass\nclass WorkflowStep:\n    id: str\n    name: str\n    agent_id: str\n    confidence_threshold: float\n    timeout: int\n\nclass MedicalImagingWorkflow:\n    def __init__(self):\n        self.steps = [\n            WorkflowStep('vision', 'Medical Vision Analysis', 'AG-001', 0.85, 30),\n            WorkflowStep('quality', 'Quality Validation', 'AG-015', 0.95, 10),\n            WorkflowStep('routing', 'Human Routing', 'AG-025', 0.70, 5)\n        ]\n        self.quality_requirements = {\n            'accuracy': 0.965,\n            'sensitivity': 0.95,\n            'processing_time': 240  # 4 minutes max\n        }\n    \n    async def process_case(self, image_data: bytes) -> Dict:\n        results = {}\n        \n        for step in self.steps:\n            agent = self.get_agent(step.agent_id)\n            result = await agent.process(image_data, timeout=step.timeout)\n            \n            if result.confidence < step.confidence_threshold:\n                # Route to human expert\n                result = await self.route_to_human(result, step)\n            \n            results[step.id] = result\n            \n            # Early termination if quality gate fails\n            if not self.validate_quality(result):\n                break\n        \n        return self.compile_final_result(results)\n\n# Agent Configuration Generated\nagent_config = {\n    'AG-001': {\n        'name': 'Medical Vision Agent',\n        'model_path': 'models/medical-vision-v3.2.onnx',\n        'preprocessing': 'dicom_normalize',\n        'output_format': 'medical_report'\n    },\n    'AG-015': {\n        'name': 'Quality Validator',\n        'validation_rules': ['sensitivity_check', 'specificity_check'],\n        'thresholds': {'accuracy': 0.95, 'confidence': 0.85}\n    },\n    'AG-025': {\n        'name': 'Human Routing Agent',\n        'routing_logic': 'confidence_threshold',\n        'human_reviewers': ['radiologist', 'attending_physician']\n    }\n}`
      };

      const targetCode = codeSnippets[uploadState.stage] || codeSnippets.complete;
      let currentIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (currentIndex < targetCode.length) {
          setGeneratedCode(targetCode.slice(0, currentIndex + 1));
          setCodeProgress((currentIndex / targetCode.length) * 100);
          currentIndex += Math.random() > 0.7 ? 3 : 1; // Variable typing speed
        } else {
          clearInterval(typeInterval);
        }
      }, 50);

      return () => clearInterval(typeInterval);
    }
  }, [uploadState.stage]);

  const toggleCodeGeneration = () => {
    setShowCodeGeneration(!showCodeGeneration);
  };

  const getItemsForBox = (boxId: string, progress: number): string[] => {
    const itemSets = {
      workflow: [
        'Human Review Node (< 85% confidence)',
        'Performance SLA Gate (15 min timeout)',
        'Quality Validation (95% accuracy)',
        'HIPAA Compliance Check'
      ],
      quality: [
        'Performance: <15min per case',
        'Accuracy: 95% sensitivity required',
        'Compliance: HIPAA + audit trails',
        'Uptime: 99.9% availability'
      ],
      agents: [
        'Medical Vision Agent (Library)',
        'Quality Validator (Library)',
        'Human Routing Agent (Library)',
        'Custom Pneumonia Classifier (New)'
      ],
      compliance: [
        'HIPAA Privacy Requirements',
        'Data Encryption Standards',
        'Access Control Policies',
        'Audit Trail Requirements'
      ]
    };

    const items = itemSets[boxId as keyof typeof itemSets] || [];
    const itemCount = Math.floor((progress / 100) * items.length);
    return items.slice(0, itemCount);
  };

  const getStepColor = (stepType: string) => {
    switch (stepType) {
      case 'ai_powered': return 'border-green-500 bg-green-50';
      case 'ai_assisted': return 'border-blue-500 bg-blue-50';
      case 'human_expert': return 'border-orange-500 bg-orange-50';
      case 'quality_gate': return 'border-purple-500 bg-purple-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getStepTypeLabel = (stepType: string) => {
    switch (stepType) {
      case 'ai_powered': return 'AI Powered';
      case 'ai_assisted': return 'AI Assisted';  
      case 'human_expert': return 'Human Expert';
      case 'quality_gate': return 'Quality Gate';
      default: return 'Unknown';
    }
  };

  if (uploadState.stage === 'upload') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Transform Guidelines into Intelligent Workflows
            </h1>
            <p className="text-xl text-gray-600">
              Watch AI extract workflow steps, quality requirements, and select optimal agents
            </p>
          </div>

          {/* Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-2xl p-16 text-center transition-all duration-300 ${
              isDragging
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400 bg-white'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <CloudArrowUpIcon className="w-20 h-20 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Upload Your Guidelines
            </h3>
            <p className="text-gray-600 mb-8">
              See intelligent workflow extraction in action
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
            >
              <DocumentTextIcon className="w-5 h-5 mr-2" />
              Choose File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileSelect}
            />
          </div>

          {/* Sample Guidelines */}
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
              Or try a sample guideline to see the intelligence in action
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {sampleGuidelines.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => startProcessing(new File([], sample.title))}
                  className="p-6 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200 text-left group"
                >
                  <div className="text-3xl mb-3">{sample.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                    {sample.title}
                  </h4>
                  <p className="text-sm text-gray-600">{sample.subtitle}</p>
                  <div className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium
                    ${sample.color === 'red' ? 'bg-red-100 text-red-700' :
                      sample.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'}`}>
                    {sample.domain}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (uploadState.stage === 'analyzing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <DocumentTextIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Analyzing Your Guidelines
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              AI is reading and understanding your document structure...
            </p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
              <div 
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${uploadState.progress}%` }}
              />
            </div>
            <p className="text-lg font-medium text-gray-700">
              {uploadState.progress}% complete
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (uploadState.stage === 'parallel_extraction') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              AI Intelligence Extraction in Progress
            </h1>
            <p className="text-xl text-gray-600">
              Parallel processing of your guidelines across multiple intelligence layers
            </p>
          </div>

          {/* Main Content Area */}
          <div className={`grid gap-6 mb-8 ${
            showCodeGeneration ? 'lg:grid-cols-3' : 'grid-cols-1'
          }`}>
            {/* Parallel Extraction Section */}
            <div className={`${
              showCodeGeneration ? 'lg:col-span-2' : ''
            }`}>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {uploadState.extractionBoxes.map((box) => {
              const Icon = box.icon;
              const statusColor = box.status === 'complete' ? 'green' : 
                                box.status === 'processing' ? box.color : 'gray';
              
              return (
                <div
                  key={box.id}
                  className={`bg-white rounded-xl shadow-lg p-6 border-2 transition-all duration-300 ${
                    box.status === 'complete' ? 'border-green-200 shadow-green-100' :
                    box.status === 'processing' ? `border-${box.color}-200 shadow-lg` :
                    'border-gray-200'
                  }`}
                >
                  {/* Header */}
                  <div className="text-center mb-4">
                    <div className={`w-12 h-12 bg-${statusColor}-100 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                      box.status === 'processing' ? 'animate-pulse' : ''
                    }`}>
                      <Icon className={`w-6 h-6 text-${statusColor}-600`} />
                    </div>
                    <h3 className="font-semibold text-gray-900">{box.title}</h3>
                    <p className="text-sm text-gray-600">{box.subtitle}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r from-${statusColor}-500 to-${statusColor}-600 h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${box.progress}%` }}
                      />
                    </div>
                    <div className="text-center mt-2">
                      <span className={`text-sm font-medium text-${statusColor}-600`}>
                        {Math.round(box.progress)}%
                      </span>
                      {box.status === 'complete' && (
                        <span className="ml-2 text-xs text-green-600">✓ Complete</span>
                      )}
                    </div>
                  </div>

                  {/* Discovered Items */}
                  <div className="space-y-2 min-h-[120px]">
                    {box.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center text-xs text-gray-700 animate-fadeIn"
                      >
                        <CheckCircleIcon className={`w-3 h-3 text-${statusColor}-500 mr-2 flex-shrink-0`} />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                    {box.status === 'processing' && box.items.length === 0 && (
                      <div className="flex items-center justify-center h-20">
                        <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-600"></div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Overall Status */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-white rounded-lg shadow-lg p-4">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-300 border-t-blue-600"></div>
              <span className="text-gray-700 font-medium">
                Processing {uploadState.extractionBoxes.filter(b => b.status === 'complete').length} of {uploadState.extractionBoxes.length} completed
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (uploadState.stage === 'complete') {
    const libraryAgents = uploadState.agentRecommendations.filter(a => a.status === 'library');
    const customAgents = uploadState.agentRecommendations.filter(a => a.status === 'custom');

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Intelligence Extraction Complete
            </h1>
            <p className="text-xl text-gray-600">
              Your guidelines have been transformed into intelligent workflow components
            </p>
          </div>

          {/* Workflow Steps Summary */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              📋 Workflow Steps Discovered
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {uploadState.workflowSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    className={`p-6 rounded-xl border-2 ${getStepColor(step.stepType)} hover:shadow-lg transition-all duration-200`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-${step.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 text-${step.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{step.title}</h3>
                          <span className={`px-2 py-1 bg-${step.color}-100 text-${step.color}-800 rounded-full text-xs font-medium`}>
                            {getStepTypeLabel(step.stepType)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{step.description}</p>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          {step.trigger && (
                            <div>
                              <span className="font-medium text-gray-600">Trigger:</span>
                              <p className="text-gray-800">{step.trigger}</p>
                            </div>
                          )}
                          {step.action && (
                            <div>
                              <span className="font-medium text-gray-600">Action:</span>
                              <p className="text-gray-800">{step.action}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quality Requirements Matrix */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              📊 Quality Requirements Matrix
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {uploadState.qualityRequirements.map((req) => {
                const Icon = req.icon;
                return (
                  <div
                    key={req.category}
                    className={`p-6 bg-white rounded-xl border-2 border-${req.color}-200 hover:shadow-lg transition-all duration-200`}
                  >
                    <div className="text-center mb-4">
                      <div className={`w-12 h-12 bg-${req.color}-100 rounded-lg flex items-center justify-center mx-auto mb-3`}>
                        <Icon className={`w-6 h-6 text-${req.color}-600`} />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{req.category}</h3>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {req.requirements.map((requirement, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-center">
                          <CheckCircleIcon className={`w-4 h-4 text-${req.color}-500 mr-2 flex-shrink-0`} />
                          {requirement}
                        </li>
                      ))}
                    </ul>
                    <div className="text-center pt-4 border-t border-gray-100">
                      <div className={`text-2xl font-bold text-${req.color}-600`}>
                        {req.agentsNeeded}
                      </div>
                      <div className="text-xs text-gray-600">AI Agents Needed</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agent Recommendations */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              🤖 AI Agent Recommendations
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Library Agents */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">From Existing Library</h3>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    {libraryAgents.length} agents ready
                  </span>
                </div>
                
                <div className="space-y-4">
                  {libraryAgents.map((agent) => {
                    const Icon = agent.icon;
                    return (
                      <div key={agent.id} className="p-4 bg-white rounded-xl border border-green-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{agent.name}</h4>
                              {agent.accuracy && (
                                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                  {agent.accuracy}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{agent.description}</p>
                            <div className="text-xs text-gray-500">
                              <span className="font-medium">Matches:</span> {agent.matches.join(', ')}
                            </div>
                            <div className="text-xs text-green-600 font-medium mt-1">
                              ⚡ {agent.estimatedTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Custom Agents */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <SparklesIcon className="w-5 h-5 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Need to Create Custom</h3>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                    {customAgents.length} agents needed
                  </span>
                </div>
                
                <div className="space-y-4">
                  {customAgents.map((agent) => {
                    const Icon = agent.icon;
                    return (
                      <div key={agent.id} className="p-4 bg-white rounded-xl border border-orange-200 hover:shadow-md transition-all duration-200">
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-2">{agent.name}</h4>
                            <p className="text-sm text-gray-600 mb-2">{agent.description}</p>
                            <div className="text-xs text-gray-500 mb-1">
                              <span className="font-medium">Required for:</span> {agent.matches.join(', ')}
                            </div>
                            <div className="text-xs text-gray-500">
                              <span className="font-medium">Reason:</span> {agent.reason}
                            </div>
                            <div className="text-xs text-orange-600 font-medium mt-1">
                              🔨 {agent.estimatedTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Summary and Action */}
          <div className="text-center bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Ready to Deploy Your Intelligent Workflow
            </h3>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{libraryAgents.length}</div>
                <div className="text-sm text-gray-600">Library agents ready</div>
                <div className="text-xs text-green-600 font-medium">Deploy in 8 minutes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{customAgents.length}</div>
                <div className="text-sm text-gray-600">Custom agents needed</div>
                <div className="text-xs text-orange-600 font-medium">Create in 35 minutes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">$2.3M</div>
                <div className="text-sm text-gray-600">Annual business value</div>
                <div className="text-xs text-blue-600 font-medium">ROI: 850%</div>
              </div>
            </div>
            
            <button
              onClick={onComplete}
              className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 text-lg font-semibold"
            >
              Deploy Library Agents & Create Custom Ones
              <ArrowRightIcon className="w-6 h-6 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}