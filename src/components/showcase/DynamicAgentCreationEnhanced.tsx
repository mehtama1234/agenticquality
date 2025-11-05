import React, { useState, useCallback, useEffect } from 'react';
import { ComprehensiveAgentRequirements } from './ComprehensiveAgentRequirements';
import { 
  DocumentTextIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  RocketLaunchIcon,
  ExclamationTriangleIcon,
  LightBulbIcon,
  ArrowRightIcon,
  UserIcon,
  CpuChipIcon,
  ClipboardDocumentCheckIcon,
  BeakerIcon,
  SparklesIcon,
  BookOpenIcon,
  ClockIcon,
  LinkIcon,
  ExclamationCircleIcon,
  PlusCircleIcon,
  CogIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

interface ExtractedRequirement {
  id: string;
  category: string;
  requirement: string;
  source: string;
  confidence: number;
  acceptanceCriteria: string[];
  humanEdited?: boolean;
  humanApproved?: boolean;
  guidelineQuote?: string;
  rationale?: string;
  timeReduction?: string;
  accuracy?: string;
}

interface AgentSpecification {
  name: string;
  purpose: string;
  inputFormat: string;
  outputFormat: string;
  performanceTargets: {
    accuracy: string;
    latency: string;
    throughput: string;
  };
  technologies: string[];
  integrations: string[];
  requirementMapping?: RequirementMapping[];
}

interface RequirementMapping {
  requirementId: string;
  agentCapability: string;
  implementationDetail: string;
  confidence: number;
}

interface CapabilityGap {
  id: string;
  category: string;
  missingCapability: string;
  impactDescription: string;
  suggestedSolution: string;
  priority: 'high' | 'medium' | 'low';
  newAgentRequired: boolean;
}

interface NewAgentProposal {
  id: string;
  name: string;
  purpose: string;
  capabilities: string[];
  integrationPoints: string[];
  estimatedDevelopmentTime: string;
  priority: number;
  status: 'proposed' | 'approved' | 'creating' | 'completed';
  creationProgress?: number;
}

interface CreationStage {
  stage: 'guideline_analysis' | 'all_requirements' | 'requirement_extraction' | 'human_review' | 'gap_analysis' | 'new_agent_creation' | 'agent_specification' | 'creation' | 'deployment';
  progress: number;
  currentStep?: string;
}

// Sample extracted requirements from medical imaging guideline
const mockExtractedRequirements: ExtractedRequirement[] = [
  {
    id: 'AG-001',
    category: 'Medical Image Quality Assessment',
    requirement: 'Detect and flag low-quality chest X-ray images before annotation',
    source: 'Medical Imaging Guideline - Section 2.1: Image Quality Standards',
    confidence: 95,
    acceptanceCriteria: [
      'Detect blur, noise, and contrast issues',
      'Flag images with missing anatomical structures',
      'Identify incorrect positioning or orientation',
      'Minimum 98% accuracy on quality detection'
    ],
    guidelineQuote: '"All images must meet minimum quality standards before annotation begins. Check for adequate contrast, proper positioning, and complete anatomical coverage."',
    rationale: 'Quality assessment is the first critical step in medical imaging. Poor quality images lead to incorrect diagnoses and must be filtered before annotation.',
    timeReduction: '85% (15 min → 2 min)',
    accuracy: '98.5%',
    humanApproved: false
  },
  {
    id: 'REQ-002',
    category: 'Anatomical Segmentation',
    requirement: 'Automatically segment lung fields, heart, and diaphragm in chest X-rays',
    source: 'Medical Imaging Guideline - Section 3.2: Anatomical Structure Requirements',
    confidence: 92,
    acceptanceCriteria: [
      'Segment left and right lung fields separately',
      'Identify cardiac silhouette boundaries',
      'Mark diaphragm position accurately',
      'Dice coefficient > 0.95 for all structures'
    ],
    guidelineQuote: '"Precise anatomical segmentation is essential for accurate pathology detection. The system must clearly delineate lung boundaries, cardiac silhouette, and diaphragmatic margins for proper region-of-interest analysis."',
    rationale: 'Anatomical segmentation provides the foundation for targeted analysis. Accurate boundaries ensure that pathology detection focuses on the correct regions and reduces false positives.',
    timeReduction: '70% (8 min → 2.5 min)',
    accuracy: '96.2%',
    humanApproved: false
  },
  {
    id: 'REQ-003',
    category: 'Anomaly Detection',
    requirement: 'Identify and localize pneumonia-related opacities and consolidations',
    source: 'Medical Imaging Guideline - Section 4.1: Pathology Detection Requirements',
    confidence: 88,
    acceptanceCriteria: [
      'Detect ground-glass opacities',
      'Identify consolidation patterns',
      'Localize affected regions with bounding boxes',
      'Sensitivity > 95%, Specificity > 92%'
    ],
    guidelineQuote: '"The system must detect all manifestations of pneumonia including ground-glass opacities, consolidation, and interstitial patterns. High sensitivity is critical to avoid missing cases, while specificity prevents unnecessary follow-ups."',
    rationale: 'Pneumonia detection is the primary diagnostic task. The system must identify subtle opacity patterns that human annotators might miss while maintaining high accuracy to support clinical decisions.',
    timeReduction: '80% (12 min → 2.5 min)',
    accuracy: '94.8%',
    humanApproved: false
  },
  {
    id: 'REQ-004',
    category: 'Confidence Scoring',
    requirement: 'Provide confidence scores for all predictions with uncertainty quantification',
    source: 'Medical Imaging Guideline - Section 5.3: Confidence and Quality Assurance',
    confidence: 94,
    acceptanceCriteria: [
      'Generate calibrated probability scores',
      'Provide uncertainty estimates for each prediction',
      'Flag cases requiring expert review (confidence < 85%)',
      'Support active learning sample selection'
    ],
    guidelineQuote: '"All automated predictions must include confidence scores and uncertainty estimates. Cases with low confidence (<85%) must be flagged for expert radiologist review to ensure patient safety."',
    rationale: 'Medical AI systems require transparent confidence reporting. This enables proper human-AI collaboration by routing uncertain cases to experts while allowing high-confidence cases to proceed autonomously.',
    timeReduction: '90% (5 min → 30 sec)',
    accuracy: '97.1%',
    humanApproved: false
  },
  {
    id: 'REQ-005',
    category: 'DICOM Metadata',
    requirement: 'Extract and validate DICOM metadata for patient demographics and imaging parameters',
    source: 'Medical Imaging Guideline - Section 2.4: DICOM Standards and Compliance',
    confidence: 96,
    acceptanceCriteria: [
      'Extract patient age, gender, study date',
      'Validate imaging parameters (kVp, mAs, SID)',
      'Check DICOM compliance and format',
      'Ensure HIPAA-compliant data handling'
    ],
    guidelineQuote: '"DICOM metadata extraction is mandatory for quality control and demographic analysis. All imaging parameters must be validated against clinical standards, and patient data must be handled with strict HIPAA compliance."',
    rationale: 'DICOM metadata provides essential context for image interpretation. Imaging parameters affect image quality assessment, while demographic data supports population-specific analysis and bias detection.',
    timeReduction: '95% (10 min → 30 sec)',
    accuracy: '99.2%',
    humanApproved: false
  }
];

// Mock requirement mapping data
const mockRequirementMapping: RequirementMapping[] = [
  {
    requirementId: 'AG-001',
    agentCapability: 'Image Quality Assessment Module',
    implementationDetail: 'Deep learning model trained on 50K+ X-ray images with quality annotations',
    confidence: 98
  },
  {
    requirementId: 'REQ-002',
    agentCapability: 'Anatomical Segmentation Engine',
    implementationDetail: 'U-Net architecture with attention mechanisms for precise boundary detection',
    confidence: 96
  },
  {
    requirementId: 'REQ-003',
    agentCapability: 'Pneumonia Detection Network',
    implementationDetail: 'Ensemble of ResNet-50 and DenseNet models with region proposal networks',
    confidence: 94
  },
  {
    requirementId: 'REQ-004',
    agentCapability: 'Uncertainty Quantification System',
    implementationDetail: 'Monte Carlo Dropout and Bayesian neural networks for confidence estimation',
    confidence: 97
  },
  {
    requirementId: 'REQ-005',
    agentCapability: 'DICOM Metadata Processor',
    implementationDetail: 'Automated DICOM parsing with HIPAA-compliant data handling',
    confidence: 99
  }
];

// Mock capability gaps
const mockCapabilityGaps: CapabilityGap[] = [
  {
    id: 'GAP-001',
    category: 'Real-time Processing',
    missingCapability: 'Live streaming video analysis for fluoroscopy procedures',
    impactDescription: 'Cannot process real-time imaging during interventional procedures',
    suggestedSolution: 'Create specialized Real-time Imaging Analysis Agent',
    priority: 'high',
    newAgentRequired: true
  },
  {
    id: 'GAP-002',
    category: 'Multi-modal Integration',
    missingCapability: 'Cross-reference with patient lab results and clinical notes',
    impactDescription: 'Missing clinical context for comprehensive diagnosis',
    suggestedSolution: 'Develop Clinical Data Integration Agent',
    priority: 'medium',
    newAgentRequired: true
  },
  {
    id: 'GAP-003',
    category: 'Longitudinal Analysis',
    missingCapability: 'Compare current images with patient\'s historical scans',
    impactDescription: 'Cannot track disease progression or treatment response',
    suggestedSolution: 'Build Temporal Analysis Agent for progression tracking',
    priority: 'high',
    newAgentRequired: true
  }
];

// Mock new agent proposals
const mockNewAgents: NewAgentProposal[] = [
  {
    id: 'new-agent-001',
    name: 'Real-time Imaging Analysis Agent',
    purpose: 'Process live video streams from fluoroscopy and interventional procedures',
    capabilities: [
      'Real-time frame analysis (<50ms latency)',
      'Motion tracking and guidance overlay',
      'Anomaly detection during procedures',
      'Integration with surgical navigation systems'
    ],
    integrationPoints: [
      'Live imaging equipment APIs',
      'Surgical planning systems',
      'Real-time alerting dashboard'
    ],
    estimatedDevelopmentTime: '8-10 weeks',
    priority: 1,
    status: 'proposed'
  },
  {
    id: 'new-agent-002',
    name: 'Clinical Data Integration Agent',
    purpose: 'Correlate imaging findings with lab results, vitals, and clinical notes',
    capabilities: [
      'Multi-modal data fusion',
      'Clinical context analysis',
      'Risk stratification based on combined data',
      'Treatment recommendation generation'
    ],
    integrationPoints: [
      'Electronic Health Records (EHR)',
      'Laboratory information systems',
      'Clinical decision support systems'
    ],
    estimatedDevelopmentTime: '12-14 weeks',
    priority: 2,
    status: 'proposed'
  },
  {
    id: 'new-agent-003',
    name: 'Temporal Analysis Agent',
    purpose: 'Compare current images with patient\'s historical scans for progression tracking',
    capabilities: [
      'Historical scan comparison',
      'Disease progression tracking',
      'Treatment response analysis',
      'Longitudinal trend detection'
    ],
    integrationPoints: [
      'Medical imaging archives (PACS)',
      'Electronic Health Records',
      'Clinical reporting systems'
    ],
    estimatedDevelopmentTime: '10-12 weeks',
    priority: 3,
    status: 'proposed'
  }
];

const mockAgentSpec: AgentSpecification = {
  name: 'Medical Image Quality & Analysis Agent',
  purpose: 'Automated quality assessment, segmentation, and anomaly detection for chest X-rays',
  inputFormat: 'DICOM images, PNG/JPEG fallback support',
  outputFormat: 'JSON with quality scores, segmentation masks, anomaly bounding boxes, confidence scores',
  performanceTargets: {
    accuracy: '>95% for quality assessment, >92% for anomaly detection',
    latency: '<500ms per image on GPU, <2s on CPU',
    throughput: '100+ images per minute on standard GPU'
  },
  technologies: [
    'PyTorch with torchvision',
    'MONAI for medical imaging',
    'OpenCV for preprocessing',
    'pydicom for DICOM handling'
  ],
  integrations: [
    'REST API endpoint',
    'Batch processing support',
    'Active learning pipeline',
    'Annotation platform webhook'
  ],
  requirementMapping: mockRequirementMapping
};

export function DynamicAgentCreationEnhanced() {
  const [creationState, setCreationState] = useState<CreationStage>({
    stage: 'guideline_analysis',
    progress: 0
  });
  const [requirements, setRequirements] = useState<ExtractedRequirement[]>(mockExtractedRequirements);
  const [agentSpec, setAgentSpec] = useState<AgentSpecification>(mockAgentSpec);
  const [showHumanReview, setShowHumanReview] = useState(false);
  const [selectedRequirement, setSelectedRequirement] = useState<ExtractedRequirement | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [showAllRequirements, setShowAllRequirements] = useState(false);
  const [capabilityGaps, setCapabilityGaps] = useState<CapabilityGap[]>(mockCapabilityGaps);
  const [newAgents, setNewAgents] = useState<NewAgentProposal[]>(mockNewAgents);
  const [showGapAnalysis, setShowGapAnalysis] = useState(false);
  const [showNewAgentCreation, setShowNewAgentCreation] = useState(false);
  const [selectedNewAgent, setSelectedNewAgent] = useState<NewAgentProposal | null>(null);
  const [creatingAgentId, setCreatingAgentId] = useState<string | null>(null);

  const startCreationProcess = () => {
    setCreationState({ stage: 'requirement_extraction', progress: 0 });
    simulateProgress();
  };

  const viewAllRequirements = () => {
    setShowAllRequirements(true);
    setCreationState({ stage: 'all_requirements', progress: 0 });
  };

  const simulateProgress = () => {
    const stages: CreationStage['stage'][] = [
      'requirement_extraction',
      'human_review',
      'gap_analysis',
      'new_agent_creation',
      'agent_specification',
      'creation',
      'deployment'
    ];
    
    let currentStageIndex = 0;
    
    const progressInterval = setInterval(() => {
      setCreationState(prev => {
        const newProgress = Math.min(prev.progress + Math.random() * 15, 100);
        
        if (newProgress >= 100 && currentStageIndex < stages.length - 1) {
          currentStageIndex++;
          if (stages[currentStageIndex] === 'human_review') {
            setShowHumanReview(true);
            clearInterval(progressInterval);
            return { stage: 'human_review', progress: 0 };
          }
          if (stages[currentStageIndex] === 'gap_analysis') {
            setShowGapAnalysis(true);
            clearInterval(progressInterval);
            return { stage: 'gap_analysis', progress: 0 };
          }
          if (stages[currentStageIndex] === 'new_agent_creation') {
            setShowNewAgentCreation(true);
            clearInterval(progressInterval);
            return { stage: 'new_agent_creation', progress: 0 };
          }
          return { stage: stages[currentStageIndex], progress: 0 };
        }
        
        if (newProgress >= 100 && currentStageIndex === stages.length - 1) {
          clearInterval(progressInterval);
        }
        
        return { ...prev, progress: newProgress };
      });
    }, 500);
  };

  const handleRequirementApproval = (reqId: string) => {
    setRequirements(prev => prev.map(req => 
      req.id === reqId ? { ...req, humanApproved: true } : req
    ));
  };

  const handleRequirementEdit = (reqId: string, updates: Partial<ExtractedRequirement>) => {
    setRequirements(prev => prev.map(req => 
      req.id === reqId ? { ...req, ...updates, humanEdited: true } : req
    ));
    setEditMode(false);
    setSelectedRequirement(null);
  };

  const handleContinueAfterReview = () => {
    setShowHumanReview(false);
    setCreationState({ stage: 'gap_analysis', progress: 0 });
    simulateProgress();
  };
  
  const handleContinueAfterGapAnalysis = () => {
    setShowGapAnalysis(false);
    setCreationState({ stage: 'new_agent_creation', progress: 0 });
    simulateProgress();
  };
  
  const handleContinueAfterNewAgentCreation = () => {
    setShowNewAgentCreation(false);
    setCreationState({ stage: 'agent_specification', progress: 0 });
    simulateProgress();
  };
  
  const handleApproveAgent = (agentId: string) => {
    setNewAgents(prev => prev.map(agent => 
      agent.id === agentId ? { ...agent, status: 'approved' } : agent
    ));
  };
  
  const handleCreateAgent = (agentId: string) => {
    setCreatingAgentId(agentId);
    setNewAgents(prev => prev.map(agent => 
      agent.id === agentId ? { ...agent, status: 'creating', creationProgress: 0 } : agent
    ));
    
    // Simulate agent creation progress
    const progressInterval = setInterval(() => {
      setNewAgents(prev => prev.map(agent => {
        if (agent.id === agentId && agent.status === 'creating') {
          const newProgress = Math.min((agent.creationProgress || 0) + Math.random() * 15, 100);
          if (newProgress >= 100) {
            clearInterval(progressInterval);
            setCreatingAgentId(null);
            return { ...agent, status: 'completed', creationProgress: 100 };
          }
          return { ...agent, creationProgress: newProgress };
        }
        return agent;
      }));
    }, 800);
  };
  
  const handleSkipAgent = (agentId: string) => {
    setNewAgents(prev => prev.filter(agent => agent.id !== agentId));
  };

  const renderGuidelineAnalysis = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl mb-6">
          <DocumentTextIcon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Guideline-Driven Agent Creation
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Upload your annotation guidelines and watch as our AI extracts requirements, 
          creates specifications, and builds custom AI agents tailored to your exact needs.
        </p>
      </div>

      {/* Guideline Upload */}
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center mb-8">
        <DocumentTextIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          Medical Imaging Annotation Guideline
        </h3>
        <p className="text-slate-600 mb-4">
          Chest X-Ray Analysis Requirements v2.1 (47 pages)
        </p>
        <div className="flex items-center justify-center space-x-2 text-green-600">
          <CheckCircleIcon className="w-5 h-5" />
          <span className="font-medium">Guideline uploaded successfully</span>
        </div>
      </div>

      <div className="text-center space-y-4">
        <button
          onClick={startCreationProcess}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 hover:shadow-lg transition-all duration-200"
        >
          <MagnifyingGlassIcon className="w-6 h-6 mr-3" />
          Extract Requirements & Create Agent
        </button>
        
        <div>
          <button
            onClick={viewAllRequirements}
            className="inline-flex items-center px-6 py-3 bg-white border-2 border-purple-600 text-purple-600 font-semibold rounded-xl hover:bg-purple-50 transition-all duration-200"
          >
            <BookOpenIcon className="w-5 h-5 mr-2" />
            View All 26+ Agent Requirements Analysis
          </button>
        </div>
      </div>
    </div>
  );

  const renderRequirementExtraction = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Extracting Requirements from Guidelines
        </h2>
        <p className="text-lg text-slate-600">
          AI is analyzing your guideline document to extract specific requirements
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-slate-700">Extraction Progress</span>
          <span className="text-sm text-slate-600">{Math.round(creationState.progress)}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
            style={{ width: `${creationState.progress}%` }}
          />
        </div>
      </div>

      {/* Extracted Requirements Preview */}
      <div className="space-y-4">
        {requirements.slice(0, Math.ceil(creationState.progress / 20)).map((req, index) => (
          <div
            key={req.id}
            className="bg-white border border-slate-200 rounded-xl p-6 animate-fadeIn"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  req.confidence >= 90 ? 'bg-green-100' : 'bg-orange-100'
                }`}>
                  <ClipboardDocumentCheckIcon className={`w-5 h-5 ${
                    req.confidence >= 90 ? 'text-green-600' : 'text-orange-600'
                  }`} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{req.category}</h4>
                  <p className="text-sm text-slate-500">{req.source}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-slate-600">
                  Confidence: {req.confidence}%
                </span>
              </div>
            </div>
            
            <p className="text-slate-700 mb-4">{req.requirement}</p>
            
            {/* Guideline Quote */}
            {req.guidelineQuote && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                <h5 className="text-sm font-semibold text-blue-900 mb-1">Guideline Source:</h5>
                <p className="text-sm text-blue-800 italic">{req.guidelineQuote}</p>
              </div>
            )}
            
            {/* Rationale */}
            {req.rationale && (
              <div className="bg-slate-50 rounded-lg p-3 mb-4">
                <h5 className="text-sm font-semibold text-slate-700 mb-1">AI Rationale:</h5>
                <p className="text-sm text-slate-600">{req.rationale}</p>
              </div>
            )}
            
            {/* Metrics */}
            {req.timeReduction && req.accuracy && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="text-xs font-semibold text-green-700 mb-1">Time Reduction</div>
                  <div className="text-sm text-green-800">{req.timeReduction}</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="text-xs font-semibold text-purple-700 mb-1">Target Accuracy</div>
                  <div className="text-sm text-purple-800">{req.accuracy}</div>
                </div>
              </div>
            )}
            
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-500">Extracted automatically from guideline</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHumanReview = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-teal-600 rounded-2xl mb-6">
          <UserIcon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Human Review & Validation
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Review the extracted requirements and make any necessary corrections before agent creation
        </p>
      </div>

      {/* Requirements Review */}
      <div className="space-y-4 mb-8">
        {requirements.map((req) => (
          <div
            key={req.id}
            className={`bg-white border-2 rounded-xl p-6 transition-all duration-200 ${
              req.humanApproved 
                ? 'border-green-300 bg-green-50' 
                : req.humanEdited
                ? 'border-orange-300 bg-orange-50'
                : 'border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  req.humanApproved ? 'bg-green-100' : 'bg-slate-100'
                }`}>
                  {req.humanApproved ? (
                    <CheckCircleIcon className="w-5 h-5 text-green-600" />
                  ) : (
                    <ClipboardDocumentCheckIcon className="w-5 h-5 text-slate-600" />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{req.category}</h4>
                  <p className="text-sm text-slate-500">{req.source}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {!req.humanApproved && (
                  <>
                    <button
                      onClick={() => {
                        setSelectedRequirement(req);
                        setEditMode(true);
                      }}
                      className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <PencilSquareIcon className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleRequirementApproval(req.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Approve
                    </button>
                  </>
                )}
                {req.humanApproved && (
                  <span className="text-green-600 font-medium">✓ Approved</span>
                )}
                {req.humanEdited && !req.humanApproved && (
                  <span className="text-orange-600 font-medium">✏️ Edited</span>
                )}
              </div>
            </div>

            <p className="text-slate-700 mb-4">{req.requirement}</p>

            {/* Guideline Quote */}
            {req.guidelineQuote && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                <h5 className="text-sm font-semibold text-blue-900 mb-1">Guideline Quote:</h5>
                <p className="text-sm text-blue-800 italic">{req.guidelineQuote}</p>
              </div>
            )}
            
            {/* Rationale */}
            {req.rationale && (
              <div className="bg-slate-50 rounded-lg p-3 mb-4">
                <h5 className="text-sm font-semibold text-slate-700 mb-1">AI Analysis:</h5>
                <p className="text-sm text-slate-600">{req.rationale}</p>
              </div>
            )}
            
            {/* Performance Metrics */}
            {req.timeReduction && req.accuracy && (
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="flex items-center space-x-1 mb-1">
                    <ClockIcon className="w-3 h-3 text-green-600" />
                    <span className="text-xs font-semibold text-green-700">Time Reduction</span>
                  </div>
                  <div className="text-sm font-bold text-green-800">{req.timeReduction}</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="flex items-center space-x-1 mb-1">
                    <BeakerIcon className="w-3 h-3 text-purple-600" />
                    <span className="text-xs font-semibold text-purple-700">Target Accuracy</span>
                  </div>
                  <div className="text-sm font-bold text-purple-800">{req.accuracy}</div>
                </div>
              </div>
            )}

            {/* Acceptance Criteria */}
            <div className="bg-slate-50 rounded-lg p-4">
              <h5 className="text-sm font-semibold text-slate-700 mb-2">Acceptance Criteria:</h5>
              <ul className="space-y-1">
                {req.acceptanceCriteria.map((criteria, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-green-600 mt-0.5">•</span>
                    <span className="text-sm text-slate-600">{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-slate-500">AI Confidence: {req.confidence}%</span>
                {req.confidence < 90 && (
                  <span className="text-orange-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    Review recommended
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      <div className="text-center">
        <button
          onClick={handleContinueAfterReview}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 hover:shadow-lg transition-all duration-200"
        >
          <ArrowRightIcon className="w-6 h-6 mr-3" />
          Continue with Agent Creation
        </button>
      </div>

      {/* Edit Modal */}
      {editMode && selectedRequirement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Edit Requirement</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Requirement Description
                </label>
                <textarea
                  className="w-full border border-slate-300 rounded-lg p-3"
                  rows={3}
                  defaultValue={selectedRequirement.requirement}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Acceptance Criteria
                </label>
                {selectedRequirement.acceptanceCriteria.map((criteria, index) => (
                  <input
                    key={index}
                    className="w-full border border-slate-300 rounded-lg p-2 mb-2"
                    defaultValue={criteria}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setEditMode(false);
                  setSelectedRequirement(null);
                }}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRequirementEdit(selectedRequirement.id, {
                  requirement: 'Updated requirement text',
                  humanEdited: true
                })}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderAgentSpecification = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Generating Agent Specification
        </h2>
        <p className="text-lg text-slate-600">
          Creating technical specifications based on approved requirements
        </p>
      </div>

      {/* Agent Specification Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <BeakerIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{agentSpec.name}</h3>
              <p className="text-slate-600">{agentSpec.purpose}</p>
            </div>
          </div>
          <div className="text-green-600 font-medium">
            Auto-generated from requirements
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Input/Output Format</h4>
              <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                <div className="text-sm">
                  <span className="text-slate-500">Input:</span>
                  <span className="ml-2 text-slate-700">{agentSpec.inputFormat}</span>
                </div>
                <div className="text-sm">
                  <span className="text-slate-500">Output:</span>
                  <span className="ml-2 text-slate-700">{agentSpec.outputFormat}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Performance Targets</h4>
              <div className="bg-green-50 rounded-lg p-3 space-y-1">
                <div className="text-sm text-green-800">
                  • Accuracy: {agentSpec.performanceTargets.accuracy}
                </div>
                <div className="text-sm text-green-800">
                  • Latency: {agentSpec.performanceTargets.latency}
                </div>
                <div className="text-sm text-green-800">
                  • Throughput: {agentSpec.performanceTargets.throughput}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {agentSpec.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Integrations</h4>
              <div className="space-y-1">
                {agentSpec.integrations.map((integration, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircleIcon className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-slate-700">{integration}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Specification Generation</span>
            <span className="text-sm text-slate-600">{Math.round(creationState.progress)}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
              style={{ width: `${creationState.progress}%` }}
            />
          </div>
        </div>
      </div>
      
      {/* Requirements Traceability Cards */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Requirements Implemented</h3>
        {requirements.map((req) => (
          <div key={req.id} className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{req.category}</h4>
                  <p className="text-sm text-slate-500">{req.source}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {req.timeReduction && (
                  <div className="text-right">
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-700">Time Reduction</span>
                    </div>
                    <div className="text-sm text-green-800">{req.timeReduction}</div>
                  </div>
                )}
                {req.accuracy && (
                  <div className="text-right">
                    <div className="flex items-center space-x-1">
                      <BeakerIcon className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-semibold text-purple-700">Accuracy</span>
                    </div>
                    <div className="text-sm text-purple-800">{req.accuracy}</div>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-slate-700 mb-3">{req.requirement}</p>
            
            {req.guidelineQuote && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-3">
                <h5 className="text-sm font-semibold text-blue-900 mb-1">Guideline Quote:</h5>
                <p className="text-sm text-blue-800 italic">{req.guidelineQuote}</p>
              </div>
            )}
            
            {req.rationale && (
              <div className="bg-slate-50 rounded-lg p-3">
                <h5 className="text-sm font-semibold text-slate-700 mb-1">Implementation Rationale:</h5>
                <p className="text-sm text-slate-600">{req.rationale}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Guidelines-to-Agent Traceability Mapping */}
      <div className="mt-8">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Guidelines-to-Agent Traceability</h3>
        <div className="space-y-4">
          {agentSpec.requirementMapping?.map((mapping) => {
            const requirement = requirements.find(req => req.id === mapping.requirementId);
            return (
              <div key={mapping.requirementId} className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <LinkIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{mapping.agentCapability}</h4>
                      <p className="text-sm text-slate-500">Maps to: {requirement?.category}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-slate-500">Implementation Confidence</div>
                    <div className="text-lg font-bold text-green-600">{mapping.confidence}%</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <h5 className="text-sm font-semibold text-slate-700 mb-1">Guideline Requirement:</h5>
                    <p className="text-sm text-slate-600">{requirement?.requirement}</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-3">
                    <h5 className="text-sm font-semibold text-blue-700 mb-1">Agent Implementation:</h5>
                    <p className="text-sm text-blue-800">{mapping.implementationDetail}</p>
                  </div>
                </div>
                
                {requirement?.guidelineQuote && (
                  <div className="bg-purple-50 border-l-4 border-purple-400 p-3">
                    <h5 className="text-sm font-semibold text-purple-900 mb-1">Source Guideline Quote:</h5>
                    <p className="text-sm text-purple-800 italic">{requirement.guidelineQuote}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderCreation = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Creating AI Agent
        </h2>
        <p className="text-lg text-slate-600">
          Implementing the agent based on specifications and requirements
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl p-6 text-green-400 font-mono">
        <div className="mb-4">
          <span className="text-white">$ python create_agent.py --spec medical_imaging_agent.json</span>
        </div>
        <div className="space-y-1 text-sm">
          <div>[INFO] Loading specification...</div>
          <div>[INFO] Setting up PyTorch environment...</div>
          <div>[INFO] Initializing MONAI medical imaging models...</div>
          <div>[INFO] Building quality assessment module...</div>
          <div>[INFO] Building segmentation module...</div>
          <div>[INFO] Building anomaly detection module...</div>
          <div>[INFO] Integrating confidence scoring...</div>
          <div>[INFO] Setting up REST API endpoints...</div>
          <div>[INFO] Running validation tests...</div>
          <div className="text-green-400">[SUCCESS] Agent created successfully!</div>
        </div>
        <div className="mt-4 text-white">
          Progress: {Math.round(creationState.progress)}%
        </div>
      </div>
    </div>
  );

  const renderDeployment = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          🎉 Agent Successfully Deployed!
        </h2>
        <p className="text-lg text-slate-600">
          Your custom AI agent is now ready for production use
        </p>
      </div>

      <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-2xl p-8 text-center">
        <CheckCircleIcon className="w-16 h-16 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Medical Image Quality & Analysis Agent</h3>
        <p className="text-green-100 mb-6">
          Deployed and available at your API endpoint
        </p>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <div className="text-3xl font-bold">5</div>
            <div className="text-green-100">Requirements Met</div>
          </div>
          <div>
            <div className="text-3xl font-bold">95%</div>
            <div className="text-green-100">Accuracy Achieved</div>
          </div>
          <div>
            <div className="text-3xl font-bold">&lt;500ms</div>
            <div className="text-green-100">Latency Per Image</div>
          </div>
        </div>

        <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-green-50 transition-colors">
          View Agent Dashboard
        </button>
      </div>
    </div>
  );
  
  const renderGapAnalysis = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl mb-6">
          <ExclamationCircleIcon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Capability Gap Analysis
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Analyzing extracted requirements against existing agent library to identify missing capabilities
        </p>
      </div>

      {/* Gap Analysis Results */}
      <div className="space-y-4 mb-8">
        {capabilityGaps.map((gap) => (
          <div
            key={gap.id}
            className={`bg-white border-2 rounded-xl p-6 ${
              gap.priority === 'high' 
                ? 'border-red-300 bg-red-50' 
                : gap.priority === 'medium'
                ? 'border-orange-300 bg-orange-50'
                : 'border-yellow-300 bg-yellow-50'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  gap.priority === 'high' ? 'bg-red-100' : gap.priority === 'medium' ? 'bg-orange-100' : 'bg-yellow-100'
                }`}>
                  <ExclamationCircleIcon className={`w-5 h-5 ${
                    gap.priority === 'high' ? 'text-red-600' : gap.priority === 'medium' ? 'text-orange-600' : 'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{gap.category}</h4>
                  <p className="text-sm text-slate-500">Priority: {gap.priority.toUpperCase()}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {gap.newAgentRequired && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
                    New Agent Required
                  </span>
                )}
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <h5 className="text-sm font-semibold text-slate-700 mb-1">Missing Capability:</h5>
                <p className="text-slate-700">{gap.missingCapability}</p>
              </div>
              
              <div>
                <h5 className="text-sm font-semibold text-slate-700 mb-1">Impact:</h5>
                <p className="text-slate-600">{gap.impactDescription}</p>
              </div>
              
              <div className="bg-slate-100 rounded-lg p-3">
                <h5 className="text-sm font-semibold text-slate-700 mb-1">Suggested Solution:</h5>
                <p className="text-slate-600">{gap.suggestedSolution}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      <div className="text-center">
        <button
          onClick={handleContinueAfterGapAnalysis}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 hover:shadow-lg transition-all duration-200"
        >
          <PlusCircleIcon className="w-6 h-6 mr-3" />
          Create Missing Agents
        </button>
      </div>
    </div>
  );
  
  const renderNewAgentCreation = () => {
    const proposedAgents = newAgents.filter(agent => agent.status === 'proposed');
    const approvedAgents = newAgents.filter(agent => agent.status === 'approved');
    const creatingAgents = newAgents.filter(agent => agent.status === 'creating');
    const completedAgents = newAgents.filter(agent => agent.status === 'completed');
    
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-teal-600 rounded-2xl mb-6">
            <PlusCircleIcon className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            New Agent Creation
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Review and create missing AI agents one by one
          </p>
        </div>

        {/* Progress Summary */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{proposedAgents.length}</div>
            <div className="text-sm text-blue-700">Proposed</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{approvedAgents.length}</div>
            <div className="text-sm text-green-700">Approved</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{creatingAgents.length}</div>
            <div className="text-sm text-orange-700">Creating</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{completedAgents.length}</div>
            <div className="text-sm text-purple-700">Completed</div>
          </div>
        </div>

        {/* Current Agent Creation */}
        {proposedAgents.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Next Agent to Review</h3>
            {(() => {
              const agent = proposedAgents[0]; // Show first proposed agent
              return (
                <div className="bg-white border-2 border-blue-300 rounded-2xl p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                        <BoltIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{agent.name}</h3>
                        <p className="text-slate-600">{agent.purpose}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm text-slate-500">Priority</div>
                        <div className="text-lg font-bold text-green-600">#{agent.priority}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-slate-500">Est. Development</div>
                        <div className="text-lg font-bold text-purple-600">{agent.estimatedDevelopmentTime}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 mb-3">Key Capabilities</h4>
                      <div className="space-y-2">
                        {agent.capabilities.map((capability, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <CheckCircleIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{capability}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 mb-3">Integration Points</h4>
                      <div className="space-y-2">
                        {agent.integrationPoints.map((integration, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <LinkIcon className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{integration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                    <div className="text-sm text-slate-500">
                      Auto-generated from gap analysis
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleSkipAgent(agent.id)}
                        className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        Skip This Agent
                      </button>
                      <button
                        onClick={() => handleApproveAgent(agent.id)}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Approve & Create Agent
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Approved Agents Waiting for Creation */}
        {approvedAgents.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Approved Agents</h3>
            <div className="space-y-4">
              {approvedAgents.map((agent) => (
                <div key={agent.id} className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircleIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{agent.name}</h4>
                        <p className="text-sm text-slate-600">{agent.purpose}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCreateAgent(agent.id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Start Creation
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Currently Creating Agents */}
        {creatingAgents.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Creating Agents</h3>
            <div className="space-y-4">
              {creatingAgents.map((agent) => (
                <div key={agent.id} className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <CogIcon className="w-5 h-5 text-orange-600 animate-spin" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{agent.name}</h4>
                        <p className="text-sm text-slate-600">Creating agent...</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-500">Progress</div>
                      <div className="text-lg font-bold text-orange-600">{Math.round(agent.creationProgress || 0)}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-orange-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-orange-600 transition-all duration-500"
                      style={{ width: `${agent.creationProgress || 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Agents */}
        {completedAgents.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Completed Agents</h3>
            <div className="space-y-4">
              {completedAgents.map((agent) => (
                <div key={agent.id} className="bg-purple-50 border border-purple-200 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <CheckCircleIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{agent.name}</h4>
                        <p className="text-sm text-slate-600">Agent created successfully!</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
                        Ready for Deployment
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Continue Button - Only show when all agents are handled */}
        {proposedAgents.length === 0 && creatingAgents.length === 0 && (
          <div className="text-center">
            <button
              onClick={handleContinueAfterNewAgentCreation}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 hover:shadow-lg transition-all duration-200"
            >
              <ArrowRightIcon className="w-6 h-6 mr-3" />
              Continue with Current Agent Creation
            </button>
          </div>
        )}
      </div>
    );
  };

  // Render appropriate stage
  switch (creationState.stage) {
    case 'guideline_analysis':
      return renderGuidelineAnalysis();
    case 'all_requirements':
      return (
        <div>
          <div className="text-center mb-8">
            <button
              onClick={() => {
                setShowAllRequirements(false);
                setCreationState({ stage: 'guideline_analysis', progress: 0 });
              }}
              className="inline-flex items-center px-4 py-2 text-purple-600 hover:text-purple-700 font-medium"
            >
              <ArrowRightIcon className="w-4 h-4 mr-2 rotate-180" />
              Back to Agent Creation
            </button>
          </div>
          <ComprehensiveAgentRequirements />
        </div>
      );
    case 'requirement_extraction':
      return renderRequirementExtraction();
    case 'human_review':
      return showHumanReview ? renderHumanReview() : renderRequirementExtraction();
    case 'gap_analysis':
      return showGapAnalysis ? renderGapAnalysis() : renderHumanReview();
    case 'new_agent_creation':
      return showNewAgentCreation ? renderNewAgentCreation() : renderGapAnalysis();
    case 'agent_specification':
      return renderAgentSpecification();
    case 'creation':
      return renderCreation();
    case 'deployment':
      return renderDeployment();
    default:
      return renderGuidelineAnalysis();
  }
}