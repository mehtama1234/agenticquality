// Shared agent data to ensure continuity across Acts 1 and 2

export interface AgentRecommendation {
  id: string;
  name: string;
  description: string;
  status: 'library' | 'custom';
  accuracy?: string;
  matches: string[];
  reason: string;
  icon: string; // Icon name as string for consistency
  estimatedTime?: string;
  category: 'vision' | 'speech' | 'text' | 'safety' | 'workflow';
  deploymentStatus?: 'ready' | 'deploying' | 'training' | 'deployed';
  businessValue?: string;
}

// The exact same agents that Act 1 recommends - ensures perfect continuity
export const RECOMMENDED_AGENTS: AgentRecommendation[] = [
  // Library Agents (Ready to Deploy)
  {
    id: 'ag-001',
    name: 'Medical Vision Agent',
    description: 'Pre-trained medical imaging analysis with 98.2% accuracy for pneumonia detection',
    status: 'library',
    accuracy: '98.2%',
    matches: ['Medical imaging', 'Pneumonia detection', '95% sensitivity requirement'],
    reason: 'Exact match for medical imaging requirements with proven accuracy',
    icon: 'EyeIcon',
    estimatedTime: 'Deploy in 2 minutes',
    category: 'vision',
    deploymentStatus: 'ready',
    businessValue: '$800K annually'
  },
  {
    id: 'ag-015', 
    name: 'Quality Validator Agent',
    description: 'Real-time quality monitoring and threshold management with configurable rules',
    status: 'library',
    accuracy: 'Real-time',
    matches: ['95% sensitivity requirement', 'Quality monitoring', 'Performance thresholds'],
    reason: 'Handles quality thresholds, validation, and performance monitoring',
    icon: 'CheckCircleIcon',
    estimatedTime: 'Deploy in 1 minute',
    category: 'workflow',
    deploymentStatus: 'ready',
    businessValue: '$400K annually'
  },
  {
    id: 'ag-025',
    name: 'Human Routing Agent',
    description: 'Intelligent routing based on confidence thresholds and expert availability',
    status: 'library',
    accuracy: 'Configurable',
    matches: ['<85% confidence rule', 'Expert routing', 'Human review workflow'],
    reason: 'Perfect match for confidence-based routing to radiologists',
    icon: 'UserIcon',
    estimatedTime: 'Deploy in 3 minutes',
    category: 'workflow',
    deploymentStatus: 'ready',
    businessValue: '$600K annually'
  },
  
  // Custom Agents (Need to Create)
  {
    id: 'custom-001',
    name: 'Hospital-Specific Pneumonia Classifier',
    description: 'Custom pneumonia classifier trained on Mercy Hospital\'s specific patient population and imaging equipment',
    status: 'custom',
    matches: ['Hospital-specific training data', 'Custom accuracy targets', 'Equipment calibration'],
    reason: 'Hospital requires classifier trained on their specific patient demographics and imaging protocols',
    icon: 'SparklesIcon',
    estimatedTime: 'Create in 12 minutes',
    category: 'vision',
    deploymentStatus: 'ready',
    businessValue: '$1.2M annually'
  },
  {
    id: 'custom-002',
    name: 'Radiology Report Generator',
    description: 'Custom report formatting agent that generates reports in Mercy Hospital\'s specific template format',
    status: 'custom',
    matches: ['Custom report templates', 'Hospital format requirements', 'PACS integration'],
    reason: 'Hospital needs reports in their specific format with custom fields and terminology',
    icon: 'DocumentTextIcon',
    estimatedTime: 'Create in 8 minutes',
    category: 'text',
    deploymentStatus: 'ready',
    businessValue: '$300K annually'
  },
  {
    id: 'custom-003',
    name: 'PACS Integration Agent',
    description: 'Custom API integration agent for seamless connection with Mercy Hospital\'s PACS system',
    status: 'custom',
    matches: ['PACS system integration', 'Hospital-specific APIs', 'Legacy system compatibility'],
    reason: 'Hospital requires custom integration with their existing PACS infrastructure',
    icon: 'CpuChipIcon',
    estimatedTime: 'Create in 15 minutes',
    category: 'workflow',
    deploymentStatus: 'ready',
    businessValue: '$500K annually'
  }
];

// Summary statistics for display
export const AGENT_SUMMARY = {
  libraryAgents: RECOMMENDED_AGENTS.filter(a => a.status === 'library').length,
  customAgents: RECOMMENDED_AGENTS.filter(a => a.status === 'custom').length,
  totalBusinessValue: '$3.8M annually',
  deploymentTime: {
    library: '8 minutes total',
    custom: '35 minutes total'
  },
  roi: '850%'
};

// Workflow steps that correspond to these agents
export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  guidelineText: string;
  stepType: 'ai_powered' | 'ai_assisted' | 'human_expert' | 'quality_gate';
  icon: string;
  color: string;
  trigger?: string;
  action?: string;
  relatedAgents: string[]; // IDs of agents that handle this step
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'step-1',
    title: 'Human Review Node',
    description: 'Route cases below confidence threshold to expert radiologists',
    guidelineText: 'Radiologist must review cases below 85% confidence',
    stepType: 'human_expert',
    icon: 'UserIcon',
    color: 'orange',
    trigger: 'Confidence < 85%',
    action: 'Route to Expert',
    relatedAgents: ['ag-025'] // Human Routing Agent
  },
  {
    id: 'step-2',
    title: 'Performance SLA Gate',
    description: 'Ensure processing completes within time constraints',
    guidelineText: 'Process within 15 minutes to meet clinical workflow',
    stepType: 'quality_gate',
    icon: 'ClockIcon',
    color: 'blue',
    trigger: 'Timeout: 15min',
    action: 'Alert if exceeded',
    relatedAgents: ['ag-015'] // Quality Validator
  },
  {
    id: 'step-3',
    title: 'Quality Validation',
    description: 'Automated quality check ensuring accuracy standards',
    guidelineText: '95% sensitivity required for pneumonia detection',
    stepType: 'ai_powered',
    icon: 'CheckCircleIcon',
    color: 'green',
    trigger: 'Every prediction',
    action: 'Validate accuracy',
    relatedAgents: ['ag-015', 'custom-001'] // Quality Validator + Custom Classifier
  },
  {
    id: 'step-4',
    title: 'HIPAA Compliance Check',
    description: 'Ensure all processing meets healthcare privacy requirements',
    guidelineText: 'Must maintain HIPAA compliance throughout process',
    stepType: 'quality_gate',
    icon: 'ShieldCheckIcon',
    color: 'purple',
    trigger: 'Data access',
    action: 'Audit & log',
    relatedAgents: ['custom-003'] // PACS Integration Agent
  }
];

// Quality requirements that drive agent selection
export interface QualityRequirement {
  category: 'Performance' | 'Accuracy' | 'Compliance';
  requirements: string[];
  agentsNeeded: string[]; // Agent IDs that fulfill these requirements
  color: string;
  icon: string;
}

export const QUALITY_REQUIREMENTS: QualityRequirement[] = [
  {
    category: 'Performance',
    requirements: ['<15min per case', 'Real-time processing', '24/7 uptime', '99.9% availability'],
    agentsNeeded: ['ag-015', 'custom-003'], // Quality Validator, PACS Integration
    color: 'blue',
    icon: 'BoltIcon'
  },
  {
    category: 'Accuracy',
    requirements: ['95% sensitivity', '98% precision', 'No false negatives', 'Continuous monitoring'],
    agentsNeeded: ['ag-001', 'ag-015', 'custom-001'], // Medical Vision, Quality Validator, Custom Classifier
    color: 'green',
    icon: 'ChartBarIcon'
  },
  {
    category: 'Compliance',
    requirements: ['HIPAA required', 'Audit trails', 'Data encryption', 'Access controls'],
    agentsNeeded: ['custom-003'], // PACS Integration Agent
    color: 'purple',
    icon: 'ShieldCheckIcon'
  }
];