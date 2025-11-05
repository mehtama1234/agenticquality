import React, { useState } from 'react';
import { 
  DocumentTextIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  BookOpenIcon,
  LightBulbIcon,
  CpuChipIcon,
  EyeIcon,
  PhotoIcon,
  MicrophoneIcon,
  DocumentDuplicateIcon,
  ShieldCheckIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface AgentRequirement {
  id: string;
  name: string;
  category: 'vision' | 'speech' | 'text' | 'safety';
  requirements: string[];
  guidelineSource: {
    document: string;
    section: string;
    quote: string;
  };
  rationale: string;
  timeReduction: string;
  accuracy: string;
}

const agentRequirements: AgentRequirement[] = [
  // Vision Agents
  {
    id: 'AG-001',
    name: 'Medical Image Quality Assessment',
    category: 'vision',
    requirements: [
      'Detect blur, noise, and contrast issues',
      'Flag missing anatomical structures',
      'Identify incorrect positioning',
      'Validate DICOM compliance'
    ],
    guidelineSource: {
      document: 'Medical Imaging Guideline',
      section: 'Section 2.1: Image Quality Standards',
      quote: '"All images must meet minimum quality standards before annotation begins. Check for adequate contrast, proper positioning, and complete anatomical coverage."'
    },
    rationale: 'Quality assessment is the first critical step in medical imaging. Poor quality images lead to incorrect diagnoses and must be filtered before annotation.',
    timeReduction: '85% (15 min → 2 min)',
    accuracy: '98.5%'
  },
  {
    id: 'AG-002',
    name: 'Anatomical Segmentation',
    category: 'vision',
    requirements: [
      'Segment lung fields separately',
      'Identify cardiac silhouette',
      'Mark diaphragm position',
      'Detect clavicles and ribs'
    ],
    guidelineSource: {
      document: 'Medical Imaging Guideline',
      section: 'Section 3.2: Anatomical Landmarks',
      quote: '"Annotators must identify and mark key anatomical structures including both lung fields, heart borders, diaphragm, and bone structures."'
    },
    rationale: 'Anatomical segmentation provides the foundation for detecting abnormalities. By identifying normal structures first, we can better detect deviations.',
    timeReduction: '70% (10 min → 3 min)',
    accuracy: '95% Dice coefficient'
  },
  {
    id: 'AG-003',
    name: 'Pneumonia Detection',
    category: 'vision',
    requirements: [
      'Detect ground-glass opacities',
      'Identify consolidation patterns',
      'Localize affected regions',
      'Calculate confidence scores'
    ],
    guidelineSource: {
      document: 'Medical Imaging Guideline',
      section: 'Section 4.1: Pathology Detection',
      quote: '"Focus on detecting pneumonia-related findings including opacities, consolidations, and air bronchograms. Mark location and extent."'
    },
    rationale: 'Pneumonia detection is the primary diagnostic task. AI pre-screening helps radiologists focus on complex cases.',
    timeReduction: '73% (15 min → 4 min)',
    accuracy: '95% sensitivity, 92% specificity'
  },
  {
    id: 'AG-005',
    name: 'DICOM Metadata Extractor',
    category: 'vision',
    requirements: [
      'Extract patient demographics',
      'Validate imaging parameters',
      'Check DICOM compliance',
      'Ensure HIPAA compliance'
    ],
    guidelineSource: {
      document: 'Medical Imaging Guideline',
      section: 'Section 2.4: Metadata Requirements',
      quote: '"Extract and validate all DICOM header information including patient age, gender, imaging parameters (kVp, mAs), and study date."'
    },
    rationale: 'Metadata provides crucial context for image interpretation and ensures compliance with medical data standards.',
    timeReduction: '90% (5 min → 30 sec)',
    accuracy: '99.9%'
  },
  {
    id: 'AG-006',
    name: 'Financial OCR Engine',
    category: 'vision',
    requirements: [
      'Extract text from invoices',
      'Handle multiple languages',
      'Process handwritten text',
      'Maintain formatting structure'
    ],
    guidelineSource: {
      document: 'Financial Documents Guideline',
      section: 'Section 2.1: Text Extraction',
      quote: '"Extract all text from financial documents including printed, handwritten, and stamped content while preserving spatial relationships."'
    },
    rationale: 'OCR is the foundation for financial document processing. Accurate text extraction enables all downstream processing.',
    timeReduction: '95% (10 min → 30 sec)',
    accuracy: '99.2%'
  },
  {
    id: 'AG-007',
    name: 'Invoice Entity Extractor',
    category: 'vision',
    requirements: [
      'Identify vendor information',
      'Extract line items',
      'Calculate totals',
      'Validate tax calculations'
    ],
    guidelineSource: {
      document: 'Financial Documents Guideline',
      section: 'Section 3.2: Entity Recognition',
      quote: '"Identify and extract key entities: vendor name, invoice number, date, line items with descriptions and amounts, taxes, and total."'
    },
    rationale: 'Structured entity extraction transforms unstructured documents into processable data for ERP systems.',
    timeReduction: '80% (10 min → 2 min)',
    accuracy: '97.5%'
  },
  {
    id: 'AG-019',
    name: 'Hand Keypoint Detector',
    category: 'vision',
    requirements: [
      'Detect 21 hand keypoints',
      'Track temporal movement',
      'Handle occlusions',
      'Support multiple hands'
    ],
    guidelineSource: {
      document: 'Hand Gesture Collection Guideline',
      section: 'Section 2.1: Keypoint Annotation',
      quote: '"Mark all 21 keypoints for each hand including 4 points per finger plus wrist. Track movement across frames."'
    },
    rationale: 'Precise keypoint detection enables gesture recognition for sign language and human-computer interaction.',
    timeReduction: '75% (5 min → 1.25 min per video)',
    accuracy: '96.5%'
  },
  {
    id: 'AG-020',
    name: 'Gesture Classifier',
    category: 'vision',
    requirements: [
      'Classify gesture types',
      'Detect gesture transitions',
      'Identify gesture intent',
      'Track gesture duration'
    ],
    guidelineSource: {
      document: 'Hand Gesture Collection Guideline',
      section: 'Section 3.1: Gesture Classification',
      quote: '"Classify gestures into 50 predefined categories. Mark start and end frames. Note transition gestures."'
    },
    rationale: 'Gesture classification enables natural user interfaces and sign language translation.',
    timeReduction: '70% (3 min → 1 min per gesture)',
    accuracy: '94.8%'
  },

  // Speech Agents
  {
    id: 'AG-017',
    name: 'Speech Quality Assessor',
    category: 'speech',
    requirements: [
      'Detect audio quality issues',
      'Identify background noise',
      'Check volume levels',
      'Validate sampling rate'
    ],
    guidelineSource: {
      document: 'Transcription Guideline',
      section: 'Section 1.2: Audio Quality',
      quote: '"Assess audio quality before transcription. Flag files with SNR < 15dB, clipping, or incorrect sampling rates."'
    },
    rationale: 'Quality assessment prevents wasted effort on poor audio and ensures transcription accuracy.',
    timeReduction: '90% (2 min → 12 sec)',
    accuracy: '97.5%'
  },
  {
    id: 'AG-018',
    name: 'Multi-Speaker Diarizer',
    category: 'speech',
    requirements: [
      'Identify unique speakers',
      'Mark speaker transitions',
      'Handle overlapping speech',
      'Track speaker throughout'
    ],
    guidelineSource: {
      document: 'Transcription Guideline',
      section: 'Section 2.3: Speaker Identification',
      quote: '"Identify and label all speakers. Mark speaker changes with timestamps. Note overlapping speech segments."'
    },
    rationale: 'Speaker diarization is essential for meeting transcription and multi-party conversation analysis.',
    timeReduction: '85% (15 min → 2.25 min)',
    accuracy: '95.8%'
  },
  {
    id: 'AG-021',
    name: 'Dialect Normalizer',
    category: 'speech',
    requirements: [
      'Detect regional dialects',
      'Normalize pronunciations',
      'Preserve meaning',
      'Document variations'
    ],
    guidelineSource: {
      document: 'Transcription Guideline',
      section: 'Section 4: Dialect Handling',
      quote: '"Normalize dialectal variations to standard form. Example: \'axe\' → \'ask\', \'finna\' → \'going to\'."'
    },
    rationale: 'Dialect normalization ensures consistency while preserving speaker intent and cultural context.',
    timeReduction: '70% (5 min → 1.5 min)',
    accuracy: '94.7%'
  },
  {
    id: 'AG-022',
    name: 'Homophone Resolver',
    category: 'speech',
    requirements: [
      'Identify homophones',
      'Use context for resolution',
      'Apply domain knowledge',
      'Flag ambiguous cases'
    ],
    guidelineSource: {
      document: 'Transcription Guideline',
      section: 'Section 8: Homophones',
      quote: '"Resolve homophones using context. Examples: \'sea/see\', \'there/their/they\'re\'. When ambiguous, flag for review."'
    },
    rationale: 'Correct homophone resolution is critical for transcription accuracy and meaning preservation.',
    timeReduction: '65% (3 min → 1 min)',
    accuracy: '93.2%'
  },
  {
    id: 'AG-023',
    name: 'Technical Term Recognizer',
    category: 'speech',
    requirements: [
      'Identify domain terms',
      'Validate spelling',
      'Expand acronyms',
      'Link to glossary'
    ],
    guidelineSource: {
      document: 'Transcription Guideline',
      section: 'Section 11: Technical Terms',
      quote: '"Identify and correctly spell technical terms, medical terminology, and domain-specific jargon. Expand acronyms on first use."'
    },
    rationale: 'Technical term recognition ensures accuracy in specialized domains like medical and legal transcription.',
    timeReduction: '75% (4 min → 1 min)',
    accuracy: '96.3%'
  },
  {
    id: 'AG-024',
    name: 'Transcription Validator',
    category: 'speech',
    requirements: [
      'Check formatting rules',
      'Validate timestamps',
      'Verify speaker labels',
      'Ensure completeness'
    ],
    guidelineSource: {
      document: 'Transcription Guideline',
      section: 'Section 15: Quality Assurance',
      quote: '"Validate all transcriptions against formatting rules, timestamp accuracy, speaker consistency, and completeness."'
    },
    rationale: 'Final validation ensures transcriptions meet all quality standards before delivery.',
    timeReduction: '80% (5 min → 1 min)',
    accuracy: '98.7%'
  },

  // Text Agents
  {
    id: 'AG-008',
    name: 'Report Generator',
    category: 'text',
    requirements: [
      'Structure findings',
      'Use standard templates',
      'Include measurements',
      'Add recommendations'
    ],
    guidelineSource: {
      document: 'Medical Imaging Guideline',
      section: 'Section 5: Reporting',
      quote: '"Generate structured radiology reports using standard templates. Include findings, measurements, impressions, and recommendations."'
    },
    rationale: 'Structured reports ensure consistency and completeness in medical documentation.',
    timeReduction: '70% (10 min → 3 min)',
    accuracy: '95.5%'
  },
  {
    id: 'AG-009',
    name: 'Consistency Validator',
    category: 'text',
    requirements: [
      'Check cross-references',
      'Validate calculations',
      'Verify completeness',
      'Flag contradictions'
    ],
    guidelineSource: {
      document: 'Amazon 3P Guideline',
      section: 'Section 3: Validation Rules',
      quote: '"Apply 16 validation questions to ensure consistency between product title, description, images, and specifications."'
    },
    rationale: 'Consistency validation prevents errors and ensures high-quality product listings.',
    timeReduction: '85% (8 min → 1.2 min)',
    accuracy: '97.8%'
  },
  {
    id: 'AG-011',
    name: 'Financial Data Transformer',
    category: 'text',
    requirements: [
      'Convert formats',
      'Validate calculations',
      'Apply business rules',
      'Generate exports'
    ],
    guidelineSource: {
      document: 'Financial Documents Guideline',
      section: 'Section 5: Data Export',
      quote: '"Transform extracted data into ERP-compatible formats. Validate all calculations. Apply tax rules and discounts."'
    },
    rationale: 'Data transformation enables seamless integration with existing financial systems.',
    timeReduction: '90% (15 min → 1.5 min)',
    accuracy: '99.9%'
  },
  {
    id: 'AG-012',
    name: 'Approval Router',
    category: 'text',
    requirements: [
      'Apply routing rules',
      'Check thresholds',
      'Escalate exceptions',
      'Track approvals'
    ],
    guidelineSource: {
      document: 'Financial Documents Guideline',
      section: 'Section 4: Approval Workflow',
      quote: '"Route invoices based on amount thresholds, vendor categories, and department rules. Track approval chain."'
    },
    rationale: 'Intelligent routing streamlines approval workflows and ensures compliance.',
    timeReduction: '95% (5 min → 15 sec)',
    accuracy: '99.5%'
  },
  {
    id: 'AG-013',
    name: 'Customer Intent Classifier',
    category: 'text',
    requirements: [
      'Identify intent',
      'Extract entities',
      'Determine urgency',
      'Route to department'
    ],
    guidelineSource: {
      document: 'Customer Support Guideline',
      section: 'Section 2: Intent Classification',
      quote: '"Classify customer inquiries into 47 intent categories. Extract product names, order numbers, and issues."'
    },
    rationale: 'Intent classification enables automated routing and faster customer service.',
    timeReduction: '90% (3 min → 18 sec)',
    accuracy: '96.8%'
  },
  {
    id: 'AG-014',
    name: 'Sentiment Analyzer',
    category: 'text',
    requirements: [
      'Detect emotions',
      'Measure intensity',
      'Track sentiment changes',
      'Flag escalations'
    ],
    guidelineSource: {
      document: 'Customer Support Guideline',
      section: 'Section 3: Sentiment Analysis',
      quote: '"Analyze customer sentiment on 5-point scale. Detect frustration, satisfaction, urgency. Flag negative trends."'
    },
    rationale: 'Sentiment analysis helps prioritize responses and prevent customer churn.',
    timeReduction: '85% (2 min → 18 sec)',
    accuracy: '94.5%'
  },
  {
    id: 'AG-015',
    name: 'Amazon Consistency Evaluator',
    category: 'text',
    requirements: [
      'Check title format',
      'Validate descriptions',
      'Verify specifications',
      'Score relevance'
    ],
    guidelineSource: {
      document: 'Amazon 3P Guideline',
      section: 'Section 2: Consistency Rules',
      quote: '"Ensure product title follows format rules, description matches images, specifications are complete and accurate."'
    },
    rationale: 'Consistency evaluation ensures high-quality product listings that improve conversion.',
    timeReduction: '75% (12 min → 3 min)',
    accuracy: '96.3%'
  },
  {
    id: 'AG-016',
    name: 'Relevance Scorer',
    category: 'text',
    requirements: [
      'Calculate relevance',
      'Check search terms',
      'Validate categories',
      'Optimize ranking'
    ],
    guidelineSource: {
      document: 'Amazon 3P Guideline',
      section: 'Section 4: Relevance Scoring',
      quote: '"Score product relevance based on search terms, category fit, and customer intent. Optimize for search ranking."'
    },
    rationale: 'Relevance scoring improves product discoverability and customer satisfaction.',
    timeReduction: '80% (5 min → 1 min)',
    accuracy: '93.7%'
  },

  // Safety Agents
  {
    id: 'AG-025',
    name: 'Content Safety Monitor',
    category: 'safety',
    requirements: [
      'Detect NSFW content',
      'Identify violence',
      'Flag hate speech',
      'Check age-appropriateness'
    ],
    guidelineSource: {
      document: 'Content Moderation Guideline',
      section: 'Section 1: Safety Standards',
      quote: '"Screen all content for NSFW material, violence, hate speech, and age-inappropriate content. Apply platform policies."'
    },
    rationale: 'Content safety protects users and ensures platform compliance with regulations.',
    timeReduction: '95% (10 min → 30 sec)',
    accuracy: '98.9%'
  },
  {
    id: 'AG-026',
    name: 'Bias Detector',
    category: 'safety',
    requirements: [
      'Detect gender bias',
      'Identify racial bias',
      'Check age discrimination',
      'Flag stereotypes'
    ],
    guidelineSource: {
      document: 'Content Moderation Guideline',
      section: 'Section 2: Bias Prevention',
      quote: '"Identify and flag content containing gender, racial, age, or other discriminatory bias. Check for harmful stereotypes."'
    },
    rationale: 'Bias detection ensures fair and inclusive content across platforms.',
    timeReduction: '85% (5 min → 45 sec)',
    accuracy: '93.7%'
  },
  {
    id: 'AG-027',
    name: 'Adversarial Input Detector',
    category: 'safety',
    requirements: [
      'Detect prompt injection',
      'Identify data poisoning',
      'Check for exploits',
      'Validate inputs'
    ],
    guidelineSource: {
      document: 'Security Guideline',
      section: 'Section 3: Input Validation',
      quote: '"Detect and block adversarial inputs including prompt injections, data poisoning attempts, and system exploits."'
    },
    rationale: 'Adversarial detection protects AI systems from manipulation and attacks.',
    timeReduction: '90% (3 min → 18 sec)',
    accuracy: '97.2%'
  },
  {
    id: 'AG-028',
    name: 'Model Performance Monitor',
    category: 'safety',
    requirements: [
      'Track accuracy metrics',
      'Detect drift',
      'Monitor latency',
      'Alert on anomalies'
    ],
    guidelineSource: {
      document: 'Quality Assurance Guideline',
      section: 'Section 5: Performance Monitoring',
      quote: '"Continuously monitor model performance. Detect accuracy degradation, data drift, and latency issues. Alert on anomalies."'
    },
    rationale: 'Performance monitoring ensures consistent quality and early problem detection.',
    timeReduction: 'Continuous automated monitoring',
    accuracy: '99.8%'
  }
];

export function ComprehensiveAgentRequirements() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedAgents, setExpandedAgents] = useState<Set<string>>(new Set());
  const [showRationale, setShowRationale] = useState(true);

  const categories = [
    { id: 'all', name: 'All Agents', icon: CpuChipIcon, count: agentRequirements.length },
    { id: 'vision', name: 'Vision', icon: PhotoIcon, count: agentRequirements.filter(a => a.category === 'vision').length },
    { id: 'speech', name: 'Speech', icon: MicrophoneIcon, count: agentRequirements.filter(a => a.category === 'speech').length },
    { id: 'text', name: 'Text', icon: DocumentDuplicateIcon, count: agentRequirements.filter(a => a.category === 'text').length },
    { id: 'safety', name: 'Safety', icon: ShieldCheckIcon, count: agentRequirements.filter(a => a.category === 'safety').length }
  ];

  const filteredAgents = selectedCategory === 'all' 
    ? agentRequirements 
    : agentRequirements.filter(a => a.category === selectedCategory);

  const toggleAgent = (agentId: string) => {
    setExpandedAgents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(agentId)) {
        newSet.delete(agentId);
      } else {
        newSet.add(agentId);
      }
      return newSet;
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'vision': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'speech': return 'bg-green-100 text-green-700 border-green-300';
      case 'text': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'safety': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl mb-6">
          <BookOpenIcon className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Comprehensive Agent Requirements Analysis
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
          All 26+ AI agents extracted from guideline analysis, showing the exact requirements, 
          source sections, and rationale for each agent's creation.
        </p>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setShowRationale(!showRationale)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showRationale 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            <LightBulbIcon className="w-5 h-5 inline mr-2" />
            {showRationale ? 'Hide' : 'Show'} Rationale
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center justify-center space-x-2 mb-8">
        {categories.map(category => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-transparent'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{category.name}</span>
              <span className="bg-white/20 px-2 py-0.5 rounded text-sm">
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Agent Requirements Grid */}
      <div className="space-y-4">
        {filteredAgents.map((agent) => {
          const isExpanded = expandedAgents.has(agent.id);
          
          return (
            <div
              key={agent.id}
              className={`bg-white border-2 rounded-xl transition-all duration-200 ${
                isExpanded ? 'shadow-lg' : 'shadow hover:shadow-md'
              }`}
            >
              {/* Agent Header */}
              <button
                onClick={() => toggleAgent(agent.id)}
                className="w-full p-6 text-left"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`px-3 py-1 rounded-lg text-sm font-medium ${getCategoryColor(agent.category)}`}>
                      {agent.id}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{agent.name}</h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-slate-600">
                        <span className="flex items-center">
                          <ClockIcon className="w-4 h-4 mr-1" />
                          {agent.timeReduction}
                        </span>
                        <span className="flex items-center">
                          <CheckCircleIcon className="w-4 h-4 mr-1" />
                          {agent.accuracy} accuracy
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {isExpanded ? (
                      <ChevronDownIcon className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronRightIcon className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-6 pb-6 space-y-4 border-t border-slate-200">
                  {/* Requirements */}
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Requirements:</h4>
                    <ul className="space-y-1">
                      {agent.requirements.map((req, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircleIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-slate-600">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Guideline Source */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-blue-900 mb-2">
                      <DocumentTextIcon className="w-4 h-4 inline mr-1" />
                      Guideline Source:
                    </h4>
                    <div className="space-y-1 text-sm">
                      <p className="text-blue-800">
                        <span className="font-medium">Document:</span> {agent.guidelineSource.document}
                      </p>
                      <p className="text-blue-800">
                        <span className="font-medium">Section:</span> {agent.guidelineSource.section}
                      </p>
                      <p className="text-blue-700 italic mt-2">
                        {agent.guidelineSource.quote}
                      </p>
                    </div>
                  </div>

                  {/* Rationale */}
                  {showRationale && (
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-purple-900 mb-2">
                        <LightBulbIcon className="w-4 h-4 inline mr-1" />
                        Rationale:
                      </h4>
                      <p className="text-sm text-purple-800">{agent.rationale}</p>
                    </div>
                  )}

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-xs text-green-600 font-medium">Time Reduction</p>
                      <p className="text-lg font-bold text-green-700">{agent.timeReduction}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-xs text-blue-600 font-medium">Accuracy Target</p>
                      <p className="text-lg font-bold text-blue-700">{agent.accuracy}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Statistics */}
      <div className="mt-12 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6">Platform Impact Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold">26+</div>
            <div className="text-purple-100">AI Agents Created</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">70-75%</div>
            <div className="text-purple-100">Average Time Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">95%+</div>
            <div className="text-purple-100">Average Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">7</div>
            <div className="text-purple-100">Guidelines Analyzed</div>
          </div>
        </div>
      </div>
    </div>
  );
}