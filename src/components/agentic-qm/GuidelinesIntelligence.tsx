import { useState, useCallback, useRef } from 'react';
import { useGuidelines } from '../../contexts/GuidelinesContext';
import {
  getClientProjects,
  getClientProject,
  toLegacySampleGuideline,
  generateExtractedSections,
  DEFAULT_PROJECT_ID
} from '../../data/clientDemoData';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  ChevronRight,
  Brain,
  Shield,
  Zap,
  Target,
  Scan,
  Eye,
  Settings,
  Clock,
  BookOpen,
  Users,
  Database,
  Layers,
  BarChart3,
  MapPin,
  Tag,
  Filter,
  Search,
  Download,
  RefreshCw,
  Check,
  X,
  ChevronDown,
  Plus,
  Minus,
  Edit3,
  Save,
  Copy,
  ExternalLink,
  Info,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Slider } from '../ui/slider';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';

interface SampleGuideline {
  id: string;
  title: string;
  description: string;
  industry: string;
  complexity: 'Simple' | 'Medium' | 'Complex';
  expectedAgents: number;
  expectedSteps: number;
  estimatedTime: string;
  accuracy: string;
  isRealProject?: boolean;
  businessMetrics?: {
    timeReduction: string;
    costSavings: string;
    accuracyTarget: string;
    throughputIncrease: string;
    automationLevel: string;
  };
}

interface ExtractedSection {
  id: string;
  type: 'workflow' | 'quality' | 'agent' | 'requirement';
  title: string;
  content: string;
  sourcePage: number;
  confidence: number;
  validated: boolean;
  guidelineQuote?: string;
  rationale?: string;
}

interface ExtractionProgress {
  stage: 'upload' | 'parsing' | 'analyzing' | 'extracting' | 'validating' | 'complete';
  progress: number;
  currentStep: string;
  timeElapsed: number;
}

// Load sample guidelines from centralized data container
const sampleGuidelines: SampleGuideline[] = getClientProjects().map(toLegacySampleGuideline);
  {
    id: 'financial-invoice',
    title: 'Financial Document Processing',
    description: 'Invoice and receipt processing with fraud detection and compliance validation',
    industry: 'Finance',
    complexity: 'Medium',
    expectedAgents: 3,
    expectedSteps: 5,
    estimatedTime: '8-12 min',
    accuracy: '96.2%'
  },
  {
    id: 'customer-support',
    title: 'Customer Support Automation',
    description: 'Multi-channel customer support ticket routing and response generation',
    industry: 'Technology',
    complexity: 'Medium',
    expectedAgents: 3,
    expectedSteps: 4,
    estimatedTime: '5-8 min',
    accuracy: '94.7%'
  },
  {
    id: 'ecommerce-quality',
    title: 'E-commerce Product Quality',
    description: 'Product listing quality and compliance verification with marketplace standards',
    industry: 'E-commerce',
    complexity: 'Simple',
    expectedAgents: 2,
    expectedSteps: 3,
    estimatedTime: '3-5 min',
    accuracy: '92.1%'
  },
  {
    id: 'legal-contracts',
    title: 'Legal Contract Analysis',
    description: 'Contract review and clause extraction with compliance checking',
    industry: 'Legal',
    complexity: 'Complex',
    expectedAgents: 5,
    expectedSteps: 8,
    estimatedTime: '25-30 min',
    accuracy: '97.8%'
  },
  {
    id: 'manufacturing-qc',
    title: 'Manufacturing Quality Control',
    description: 'Visual inspection protocols for manufacturing defect detection',
    industry: 'Manufacturing',
    complexity: 'Complex',
    expectedAgents: 4,
    expectedSteps: 7,
    estimatedTime: '12-18 min',
    accuracy: '95.9%'
  }
];

export function GuidelinesIntelligence() {
  const { setGuidelinesData, setCurrentStep } = useGuidelines();
  const [selectedSample, setSelectedSample] = useState<string>('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [extractionProgress, setExtractionProgress] = useState<ExtractionProgress>({
    stage: 'upload',
    progress: 0,
    currentStep: 'Ready to begin',
    timeElapsed: 0
  });
  const [extractedSections, setExtractedSections] = useState<ExtractedSection[]>([]);
  const [activeTab, setActiveTab] = useState('upload');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedSection, setSelectedSection] = useState<ExtractedSection | null>(null);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState<string>('');
  const [showValidationDialog, setShowValidationDialog] = useState(false);
  const [validationNotes, setValidationNotes] = useState<Record<string, string>>({});
  const [humanCorrections, setHumanCorrections] = useState<Record<string, number>>({});
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [extractionSettings, setExtractionSettings] = useState({
    confidenceThreshold: 0.8,
    includeMetadata: true,
    autoValidate: false,
    deepAnalysis: true
  });

  // Enhanced extraction simulation with detailed progress
  const simulateExtraction = useCallback(async (sampleId: string) => {
    const sample = sampleGuidelines.find(g => g.id === sampleId)!;
    const clientProject = getClientProject(sampleId);
    const stages = ['upload', 'parsing', 'analyzing', 'extracting', 'validating', 'complete'] as const;
    
    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i];
      const progress = ((i + 1) / stages.length) * 100;
      
      setExtractionProgress({
        stage,
        progress,
        currentStep: getStageDescription(stage, sample),
        timeElapsed: (i + 1) * 2
      });
      
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
    }

    // Generate detailed extracted sections with real E-commerce Company data or sample data
    const isEcommerceProject = sampleId === 'ecommerce-3p-consistency';
    const sections: ExtractedSection[] = isEcommerceProject ? [
      // Real E-commerce Company Workflow Steps
      {
        id: 'workflow-1',
        type: 'workflow',
        title: 'Data Preparation (2 minutes, 95% automated)',
        content: 'Parse product listings and validate data structure. AI agents handle routine parsing, humans validate complex cases requiring judgment.',
        sourcePage: 4,
        confidence: 0.94,
        validated: true,
        guidelineQuote: 'Consistency evaluation requires fact-checkable content such as product specifications',
        rationale: 'Foundation stage ensuring data quality for downstream consistency checks'
      },
      {
        id: 'workflow-2',
        type: 'workflow',
        title: 'Annotation Execution (8 minutes, 70% automated)',
        content: 'Check product listings against consistency rules. AI identifies patterns, humans review flagged items and edge cases.',
        sourcePage: 6,
        confidence: 0.89,
        validated: true,
        guidelineQuote: 'Evaluate consistency of responses for customer shopping experience',
        rationale: 'Core processing stage where most consistency violations are detected'
      },
      {
        id: 'workflow-3',
        type: 'workflow',
        title: 'Quality Control (3 minutes, 85% automated)',
        content: 'Validate annotations meet quality thresholds. AI performs automated checks, humans spot-check samples.',
        sourcePage: 8,
        confidence: 0.92,
        validated: true,
        guidelineQuote: 'Quality metrics reporting requires validated consistency scores',
        rationale: 'Quality assurance step ensuring output meets business standards'
      },
      {
        id: 'workflow-4',
        type: 'workflow',
        title: 'Review & Approval (1 minute, 60% automated)',
        content: 'Final review of flagged cases and batch approval. AI prepares summary reports, humans make final decisions.',
        sourcePage: 10,
        confidence: 0.91,
        validated: true,
        guidelineQuote: 'Offline evaluation and RCA requires human oversight of AI decisions',
        rationale: 'Human oversight ensures complex edge cases are properly handled'
      },
      {
        id: 'workflow-5',
        type: 'workflow',
        title: 'Delivery (1 minute, 80% automated)',
        content: 'Format and deliver consistency evaluation results. AI handles report generation, humans confirm delivery.',
        sourcePage: 12,
        confidence: 0.90,
        validated: true,
        guidelineQuote: 'Results used for P0 metrics reporting and quality evaluation',
        rationale: 'Final stage ensuring proper formatting and delivery of results'
      },

      // Real Quality Requirements
      {
        id: 'quality-1',
        type: 'quality',
        title: 'Fact-Checkable Content Requirement',
        content: 'All evaluated content must have verifiable product specifications or information',
        sourcePage: 5,
        confidence: 0.96,
        validated: true,
        guidelineQuote: 'Answer must have fact-checkable content, such as product specification',
        rationale: 'Fundamental requirement ensuring consistency evaluation is based on verifiable data'
      },
      {
        id: 'quality-2',
        type: 'quality',
        title: 'Customer Experience Focus',
        content: 'Evaluate consistency from customer shopping experience perspective',
        sourcePage: 3,
        confidence: 0.93,
        validated: true,
        guidelineQuote: 'Imagine customer interacting with AI technology for shopping experience',
        rationale: 'Customer-centric approach ensures practical relevance of consistency checks'
      },
      {
        id: 'quality-3',
        type: 'quality',
        title: 'P0 Metrics Compliance',
        content: 'Results must support P0 metrics reporting and quality evaluation requirements',
        sourcePage: 1,
        confidence: 0.91,
        validated: true,
        guidelineQuote: 'Data used for P0 metrics reporting and offline evaluation',
        rationale: 'Business requirement ensuring output supports critical performance metrics'
      },

      // Real AI Agent Requirements (5 AI + 5 Human)
      {
        id: 'agent-1',
        type: 'agent',
        title: 'Document Parser AI',
        content: 'Extracts and structures product data from listings, handles standard formatting patterns',
        sourcePage: 4,
        confidence: 0.92,
        validated: true,
        guidelineQuote: 'Process product specifications and information from listings',
        rationale: 'Automated parsing handles 95% of standard product data extraction'
      },
      {
        id: 'agent-2',
        type: 'agent',
        title: 'Consistency Checker AI',
        content: 'Validates product information consistency using learned patterns and rules',
        sourcePage: 6,
        confidence: 0.89,
        validated: true,
        guidelineQuote: 'Evaluate consistency of responses for shopping experience',
        rationale: 'Core AI agent that identifies consistency violations automatically'
      },
      {
        id: 'agent-3',
        type: 'agent',
        title: 'Pattern Matcher AI',
        content: 'Applies learned consistency patterns to new product listings and categories',
        sourcePage: 7,
        confidence: 0.88,
        validated: false,
        guidelineQuote: 'Apply consistent evaluation criteria across product categories',
        rationale: 'Machine learning component that improves accuracy over time'
      },
      {
        id: 'agent-4',
        type: 'agent',
        title: 'Quality Validator AI',
        content: 'Performs automated quality checks and confidence scoring on annotations',
        sourcePage: 8,
        confidence: 0.90,
        validated: true,
        guidelineQuote: 'Quality metrics reporting requires validated scores',
        rationale: 'Ensures all outputs meet minimum quality thresholds'
      },
      {
        id: 'agent-5',
        type: 'agent',
        title: 'Report Generator AI',
        content: 'Formats consistency evaluation results for P0 metrics and quality reporting',
        sourcePage: 12,
        confidence: 0.87,
        validated: true,
        guidelineQuote: 'Generate reports for metrics and offline evaluation',
        rationale: 'Automated report generation reduces manual formatting work'
      },
      {
        id: 'agent-6',
        type: 'agent',
        title: 'Electronics Category Specialist (Human)',
        content: 'Reviews complex electronics products requiring domain expertise and judgment',
        sourcePage: 9,
        confidence: 0.95,
        validated: true,
        guidelineQuote: 'Human oversight required for complex product categories',
        rationale: 'Domain expertise needed for technical product specifications'
      },
      {
        id: 'agent-7',
        type: 'agent',
        title: 'Compliance Officer (Human)',
        content: 'Ensures consistency evaluations meet regulatory and marketplace requirements',
        sourcePage: 11,
        confidence: 0.93,
        validated: true,
        guidelineQuote: 'Compliance with marketplace standards and regulations',
        rationale: 'Legal and regulatory compliance requires human judgment'
      },
      {
        id: 'agent-8',
        type: 'agent',
        title: 'Quality Auditor (Human)',
        content: 'Performs random sampling and validation of AI consistency decisions',
        sourcePage: 10,
        confidence: 0.94,
        validated: true,
        guidelineQuote: 'Human validation of automated evaluation quality',
        rationale: 'Quality assurance requires independent human verification'
      },
      {
        id: 'agent-9',
        type: 'agent',
        title: 'Customer Experience Reviewer (Human)',
        content: 'Evaluates consistency from customer perspective and shopping experience',
        sourcePage: 3,
        confidence: 0.91,
        validated: true,
        guidelineQuote: 'Customer shopping experience perspective evaluation',
        rationale: 'Customer-centric view requires human empathy and understanding'
      },
      {
        id: 'agent-10',
        type: 'agent',
        title: 'Process Coordinator (Human)',
        content: 'Oversees workflow execution and manages escalations between AI and human agents',
        sourcePage: 13,
        confidence: 0.89,
        validated: false,
        guidelineQuote: 'Coordination between automated and manual evaluation processes',
        rationale: 'Human coordination ensures smooth workflow execution'
      },

      // Real Business Requirements
      {
        id: 'requirement-1',
        type: 'requirement',
        title: 'Processing Capacity: 356 products per day',
        content: 'System must handle 356 products daily (up from 127 manual baseline)',
        sourcePage: 2,
        confidence: 0.94,
        validated: true,
        guidelineQuote: 'Scale evaluation capacity for marketplace volume requirements',
        rationale: 'Business scalability requirement for production deployment'
      },
      {
        id: 'requirement-2',
        type: 'requirement',
        title: 'Cost Reduction: $33M annually',
        content: 'Achieve 73% cost reduction through automation (from $45M to $12M annually)',
        sourcePage: 14,
        confidence: 0.92,
        validated: true,
        guidelineQuote: 'Cost optimization through automated consistency evaluation',
        rationale: 'Financial justification for AI automation investment'
      },
      {
        id: 'requirement-3',
        type: 'requirement',
        title: 'Quality Improvement: 96% accuracy target',
        content: 'Maintain 96% accuracy while increasing speed and reducing costs',
        sourcePage: 8,
        confidence: 0.90,
        validated: true,
        guidelineQuote: 'Quality metrics must meet or exceed manual evaluation standards',
        rationale: 'Quality cannot be compromised for efficiency gains'
      }
    ] : [
      // Sample data for other projects
      {
        id: 'workflow-1',
        type: 'workflow',
        title: 'Initial Data Validation',
        content: 'Validate input data format and quality standards before processing',
        sourcePage: 3,
        confidence: 0.92,
        validated: true,
        guidelineQuote: 'All input data must meet quality standards as defined in section 2.1',
        rationale: 'Critical first step to ensure data integrity throughout the workflow'
      },
      {
        id: 'workflow-2',
        type: 'workflow',
        title: 'Primary Analysis Processing',
        content: 'Perform main analysis using specified algorithms and parameters',
        sourcePage: 5,
        confidence: 0.87,
        validated: false,
        guidelineQuote: 'Primary analysis shall use approved algorithms with 95% confidence threshold',
        rationale: 'Core processing step that determines final output quality'
      },
      {
        id: 'workflow-3',
        type: 'workflow',
        title: 'Quality Validation & Review',
        content: 'Human review process for quality assurance and final validation',
        sourcePage: 8,
        confidence: 0.94,
        validated: true,
        guidelineQuote: 'All outputs must undergo human review before final approval',
        rationale: 'Essential human oversight for quality control'
      },

      // Quality Requirements
      {
        id: 'quality-1',
        type: 'quality',
        title: 'Accuracy Requirement',
        content: 'Minimum 95% accuracy on validation dataset',
        sourcePage: 2,
        confidence: 0.96,
        validated: true,
        guidelineQuote: 'System accuracy must exceed 95% on standardized test cases',
        rationale: 'Critical quality metric for system reliability'
      },
      {
        id: 'quality-2',
        type: 'quality',
        title: 'Processing Speed',
        content: 'Maximum 30 seconds per item processing time',
        sourcePage: 4,
        confidence: 0.88,
        validated: true,
        guidelineQuote: 'Processing time shall not exceed 30 seconds per individual item',
        rationale: 'Performance requirement for operational efficiency'
      },
      {
        id: 'quality-3',
        type: 'quality',
        title: 'Compliance Standards',
        content: 'Must adhere to industry regulatory compliance requirements',
        sourcePage: 6,
        confidence: 0.93,
        validated: false,
        guidelineQuote: 'All processes must comply with regulatory standards section 4.2',
        rationale: 'Legal and regulatory compliance mandatory for deployment'
      },

      // AI Agent Requirements
      {
        id: 'agent-1',
        type: 'agent',
        title: `${sample.title} Classifier`,
        content: 'AI agent for primary classification and categorization tasks',
        sourcePage: 7,
        confidence: 0.89,
        validated: false,
        guidelineQuote: 'Classification system must handle multiple categories with high precision',
        rationale: 'Primary processing agent based on domain requirements'
      },
      {
        id: 'agent-2',
        type: 'agent',
        title: 'Quality Assessment Agent',
        content: 'AI agent for automated quality scoring and validation',
        sourcePage: 9,
        confidence: 0.91,
        validated: true,
        guidelineQuote: 'Quality assessment must be performed automatically with human oversight',
        rationale: 'Essential for maintaining consistent quality standards'
      },
      {
        id: 'agent-3',
        type: 'agent',
        title: 'Anomaly Detection Agent',
        content: 'AI agent for identifying outliers and edge cases requiring human review',
        sourcePage: 11,
        confidence: 0.85,
        validated: false,
        guidelineQuote: 'System must identify and flag unusual cases for manual review',
        rationale: 'Critical for handling edge cases and maintaining accuracy'
      },

      // Business Requirements
      {
        id: 'requirement-1',
        type: 'requirement',
        title: 'Volume Capacity',
        content: 'System must handle minimum 10,000 items per hour',
        sourcePage: 12,
        confidence: 0.90,
        validated: true,
        guidelineQuote: 'Processing capacity must support at least 10,000 items hourly',
        rationale: 'Business scalability requirement for production deployment'
      },
      {
        id: 'requirement-2',
        type: 'requirement',
        title: 'Data Security',
        content: 'All data must be encrypted at rest and in transit',
        sourcePage: 13,
        confidence: 0.95,
        validated: true,
        guidelineQuote: 'Data encryption is mandatory for all stored and transmitted information',
        rationale: 'Security requirement to protect sensitive information'
      },
      {
        id: 'requirement-3',
        type: 'requirement',
        title: 'Audit Trail',
        content: 'Complete audit trail required for all processing decisions',
        sourcePage: 14,
        confidence: 0.92,
        validated: false,
        guidelineQuote: 'All processing decisions must be logged with full traceability',
        rationale: 'Compliance and debugging requirement for system transparency'
      }
    ];

    setExtractedSections(sections);
    
    // Generate final data structure with real E-commerce Company data
    const mockData = isEcommerceProject ? {
      documentName: 'E-commerce Company 3P Consistency Evaluation SOP',
      projectMetrics: {
        timeReduction: '73%',
        costSavings: '$33M annually',
        qualityImprovement: '96% accuracy',
        throughputIncrease: '180% (127 → 356 products/day)',
        automationLevel: '73% overall'
      },
      workflowSteps: sections.filter(s => s.type === 'workflow').map((s, i) => ({
        id: s.id,
        title: s.title,
        description: s.content,
        sourcePage: s.sourcePage,
        confidence: s.confidence,
        validated: s.validated,
        duration: [2, 8, 3, 1, 1][i] || 2, // Real timing
        automationLevel: [95, 70, 85, 60, 80][i] || 80 // Real automation %
      })),
      qualityRequirements: sections.filter(s => s.type === 'quality').map(s => ({
        id: s.id,
        type: 'business_critical' as const,
        requirement: s.title,
        value: s.content,
        priority: 'critical' as const,
        sourcePage: s.sourcePage,
        businessImpact: s.title.includes('Cost') ? '$33M savings' : s.title.includes('Capacity') ? '180% increase' : 'Quality maintained'
      })),
      agentRequirements: sections.filter(s => s.type === 'agent').map(s => ({
        id: s.id,
        purpose: s.title,
        description: s.content,
        dataType: s.title.includes('Human') ? 'human_judgment' as const : 'automated_processing' as const,
        accuracy: s.title.includes('Human') ? '98%' : '94%',
        suggestedAgents: [s.title],
        customNeeded: s.title.includes('Coordinator'),
        sourcePage: s.sourcePage,
        agentType: s.title.includes('Human') ? 'human' : 'ai',
        specialization: s.title.includes('Electronics') ? 'electronics' :
                       s.title.includes('Compliance') ? 'compliance' :
                       s.title.includes('Quality') ? 'quality' : 'general'
      })),
      fromGuidelines: true,
      projectType: 'real_enterprise_deployment'
    } : {
      documentName: sample.title,
      workflowSteps: sections.filter(s => s.type === 'workflow').map((s, i) => ({
        id: s.id,
        title: s.title,
        description: s.content,
        sourcePage: s.sourcePage,
        confidence: s.confidence,
        validated: s.validated
      })),
      qualityRequirements: sections.filter(s => s.type === 'quality').map(s => ({
        id: s.id,
        type: 'accuracy' as const,
        requirement: s.title,
        value: s.content,
        priority: 'critical' as const,
        sourcePage: s.sourcePage
      })),
      agentRequirements: Array.from({ length: sample.expectedAgents }, (_, i) => ({
        id: `agent-${i + 1}`,
        purpose: `${sample.title} Agent ${i + 1}`,
        dataType: i % 2 === 0 ? 'image' as const : 'text' as const,
        accuracy: sample.accuracy,
        suggestedAgents: [`Agent-${i + 1}A`, `Agent-${i + 1}B`],
        customNeeded: i === sample.expectedAgents - 1,
        sourcePage: 4 + i
      })),
      fromGuidelines: true
    };
    
    setExtractedData(mockData);
    setActiveTab('extracted');
  }, []);

  const getStageDescription = (stage: ExtractionProgress['stage'], sample: SampleGuideline): string => {
    switch (stage) {
      case 'upload': return 'Processing document upload...';
      case 'parsing': return 'Parsing document structure and content...';
      case 'analyzing': return `Analyzing ${sample.industry.toLowerCase()} domain requirements...`;
      case 'extracting': return 'Extracting workflow steps and agent requirements...';
      case 'validating': return 'Validating extracted information for consistency...';
      case 'complete': return 'Extraction completed successfully!';
      default: return 'Processing...';
    }
  };

  const handleSampleSelect = (sampleId: string) => {
    setSelectedSample(sampleId);
    setIsExtracting(true);
    setActiveTab('processing');
    simulateExtraction(sampleId).finally(() => setIsExtracting(false));
  };

  const handleFileUpload = useCallback((file: File) => {
    setUploadedFile(file);
    setIsExtracting(true);
    setActiveTab('processing');
    
    // Simulate file processing
    setTimeout(() => {
      simulateExtraction('custom-upload').finally(() => setIsExtracting(false));
    }, 1000);
  }, [simulateExtraction]);

  const handleProceedToAgents = () => {
    if (extractedData) {
      setGuidelinesData(extractedData);
      setCurrentStep('agents');
      // Navigate to agent generation page
      window.dispatchEvent(new CustomEvent('navigate', { detail: 'generate' }));
    }
  };

  const filteredSections = extractedSections.filter(section => {
    const matchesSearch = section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         section.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || section.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleSectionEdit = (sectionId: string, newContent: string, notes?: string) => {
    const originalSection = extractedSections.find(s => s.id === sectionId);
    const isHumanEdit = originalSection && originalSection.content !== newContent;
    
    setExtractedSections(prev => prev.map(section => 
      section.id === sectionId 
        ? { 
            ...section, 
            content: newContent, 
            validated: false, // Reset validation when edited
            confidence: isHumanEdit ? Math.min(section.confidence + 0.1, 0.99) : section.confidence // Boost confidence for human edits
          }
        : section
    ));
    
    if (notes) {
      setValidationNotes(prev => ({ ...prev, [sectionId]: notes }));
    }
    
    if (isHumanEdit) {
      setHumanCorrections(prev => ({ ...prev, [sectionId]: (prev[sectionId] || 0) + 1 }));
    }
    
    setEditingSection(null);
    setEditingContent('');
  };

  const handleSectionValidation = (sectionId: string, validated: boolean, notes?: string) => {
    setExtractedSections(prev => prev.map(section => 
      section.id === sectionId 
        ? { 
            ...section, 
            validated,
            confidence: validated ? Math.min(section.confidence + 0.05, 0.99) : Math.max(section.confidence - 0.1, 0.5)
          }
        : section
    ));
    
    if (notes) {
      setValidationNotes(prev => ({ ...prev, [sectionId]: notes }));
    }
  };

  const startEditing = (section: ExtractedSection) => {
    setEditingSection(section.id);
    setEditingContent(section.content);
  };

  const cancelEditing = () => {
    setEditingSection(null);
    setEditingContent('');
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-50 to-blue-50/30 dark:from-slate-900 dark:to-blue-950/20">
      {/* Enhanced Header with Status */}
      <div className="p-6 border-b border-border bg-card/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white">
                <Brain className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Guidelines Intelligence
                </h1>
                <p className="text-muted-foreground mt-1">
                  Advanced AI-powered extraction of workflows, requirements, and agent specifications
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                <Zap className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
              {selectedSample && (
                <Badge className={selectedSample === 'ecommerce-3p-consistency' ? "bg-purple-600" : "bg-green-600"}>
                  {selectedSample === 'ecommerce-3p-consistency' ?
                    '🏆 Real Enterprise Project' :
                    `${sampleGuidelines.find(g => g.id === selectedSample)?.industry} Ready`
                  }
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex w-full max-w-7xl mx-auto">
          
          {/* Left Panel - Upload & Sample Selection */}
          <div className="w-1/3 p-6 border-r border-border bg-card/50">
            <ScrollArea className="h-full">
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Upload className="h-5 w-5" />
                      Document Input
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* File Upload Area */}
                    <div 
                      className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-all"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file);
                        }}
                      />
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm font-medium mb-1">Drop files here or click to browse</p>
                      <p className="text-xs text-muted-foreground">PDF, Word, TXT files supported</p>
                    </div>

                    {/* Upload Status */}
                    {uploadedFile && (
                      <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium truncate">{uploadedFile.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {(uploadedFile.size / 1024 / 1024).toFixed(1)}MB
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Sample Guidelines */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Sample Guidelines
                      <Badge variant="secondary" className="ml-auto text-xs">Try First</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {sampleGuidelines.map((sample) => (
                        <Card 
                          key={sample.id} 
                          className={`cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02] ${
                            selectedSample === sample.id 
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20 shadow-md' 
                              : 'hover:border-blue-300'
                          }`}
                          onClick={() => handleSampleSelect(sample.id)}
                        >
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <div className="flex items-start justify-between">
                                <h4 className="font-semibold text-sm leading-tight">
                                  {sample.id === 'ecommerce-3p-consistency' && '🏆 '}
                                  {sample.title}
                                </h4>
                                <div className="flex gap-1">
                                  {sample.id === 'ecommerce-3p-consistency' && (
                                    <Badge className="text-xs bg-purple-600 text-white">
                                      Real Data
                                    </Badge>
                                  )}
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      sample.complexity === 'Complex' ? 'border-red-300 text-red-700' :
                                      sample.complexity === 'Medium' ? 'border-yellow-300 text-yellow-700' :
                                      'border-green-300 text-green-700'
                                    }`}
                                  >
                                    {sample.complexity}
                                  </Badge>
                                </div>
                              </div>
                              
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {sample.description}
                                {sample.id === 'ecommerce-3p-consistency' && (
                                  <span className="block mt-1 text-purple-600 font-medium">
                                    • 73% automation • 15-min workflow • 10 agents (5 AI + 5 Human)
                                  </span>
                                )}
                              </p>
                              
                              <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    {sample.expectedAgents}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {sample.estimatedTime}
                                  </span>
                                </div>
                                <div className={`text-xs font-semibold ${
                                  sample.id === 'ecommerce-3p-consistency' ? 'text-purple-600' : 'text-green-600'
                                }`}>
                                  {sample.accuracy}
                                  {sample.id === 'ecommerce-3p-consistency' && ' (Real)'}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Extraction Settings */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      Extraction Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="confidence" className="text-sm">Confidence Threshold</Label>
                        <span className="text-xs text-muted-foreground">{extractionSettings.confidenceThreshold * 100}%</span>
                      </div>
                      <Slider
                        id="confidence"
                        min={0.5}
                        max={1}
                        step={0.05}
                        value={[extractionSettings.confidenceThreshold]}
                        onValueChange={([value]) => 
                          setExtractionSettings(prev => ({ ...prev, confidenceThreshold: value }))
                        }
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="metadata" className="text-sm">Include Metadata</Label>
                        <Switch
                          id="metadata"
                          checked={extractionSettings.includeMetadata}
                          onCheckedChange={(checked) =>
                            setExtractionSettings(prev => ({ ...prev, includeMetadata: checked }))
                          }
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Label htmlFor="auto-validate" className="text-sm">Auto-validate</Label>
                        <Switch
                          id="auto-validate"
                          checked={extractionSettings.autoValidate}
                          onCheckedChange={(checked) =>
                            setExtractionSettings(prev => ({ ...prev, autoValidate: checked }))
                          }
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Label htmlFor="deep-analysis" className="text-sm">Deep Analysis</Label>
                        <Switch
                          id="deep-analysis"
                          checked={extractionSettings.deepAnalysis}
                          onCheckedChange={(checked) =>
                            setExtractionSettings(prev => ({ ...prev, deepAnalysis: checked }))
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>

          {/* Center Panel - Extracted Content with Tabs */}
          <div className="flex-1 flex flex-col">
            <div className="p-6 pb-4 bg-card/30">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-4">
                  <TabsTrigger value="upload" className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Upload
                  </TabsTrigger>
                  <TabsTrigger value="processing" className="flex items-center gap-2" disabled={!isExtracting && extractedSections.length === 0}>
                    <Scan className="h-4 w-4" />
                    Processing
                  </TabsTrigger>
                  <TabsTrigger value="extracted" className="flex items-center gap-2" disabled={extractedSections.length === 0}>
                    <Eye className="h-4 w-4" />
                    Extracted ({extractedSections.length})
                  </TabsTrigger>
                  <TabsTrigger value="validation" className="flex items-center gap-2" disabled={extractedSections.length === 0}>
                    <CheckCircle className="h-4 w-4" />
                    Validation
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upload" className="flex-1 mt-0">
                  <Card className="h-full border-0 shadow-none bg-transparent">
                    <CardContent className="flex flex-col items-center justify-center h-full p-12 text-center">
                      <div className="p-6 bg-blue-100 dark:bg-blue-900 rounded-full mb-6">
                        <FileText className="h-12 w-12 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">Ready to Extract Intelligence</h3>
                      <p className="text-muted-foreground mb-6 max-w-md">
                        Upload your guidelines document or select a sample to begin AI-powered extraction 
                        of workflows, requirements, and agent specifications.
                      </p>
                      <div className="flex gap-3">
                        <Button onClick={() => fileInputRef.current?.click()} className="bg-blue-600 hover:bg-blue-700">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Document
                        </Button>
                        <Button variant="outline" onClick={() => setActiveTab('validation')}>
                          <Lightbulb className="h-4 w-4 mr-2" />
                          View Samples
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="processing" className="flex-1 mt-0">
                  <Card className="h-full border-0 shadow-none bg-transparent">
                    <CardContent className="p-6 h-full">
                      {isExtracting ? (
                        <div className="flex flex-col items-center justify-center h-full">
                          <div className="w-full max-w-md space-y-6">
                            {/* Progress Indicator */}
                            <div className="text-center">
                              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
                              </div>
                              <h3 className="text-xl font-semibold mb-2">Processing Guidelines</h3>
                              <p className="text-muted-foreground text-sm">{extractionProgress.currentStep}</p>
                            </div>

                            {/* Progress Bar */}
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="capitalize font-medium">{extractionProgress.stage}</span>
                                <span>{Math.round(extractionProgress.progress)}%</span>
                              </div>
                              <Progress value={extractionProgress.progress} className="h-2" />
                            </div>

                            {/* Time Elapsed */}
                            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>Elapsed: {extractionProgress.timeElapsed}s</span>
                            </div>

                            {/* Stage Indicators */}
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              {(['parsing', 'analyzing', 'extracting'] as const).map((stage, i) => (
                                <div key={stage} className={`text-center p-2 rounded-lg ${
                                  extractionProgress.stage === stage 
                                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600'
                                    : extractionProgress.progress > ((i + 1) / 6) * 100
                                    ? 'bg-green-100 dark:bg-green-900 text-green-600'
                                    : 'bg-muted text-muted-foreground'
                                }`}>
                                  <div className="capitalize font-medium">{stage}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full">
                          <div className="p-6 bg-green-100 dark:bg-green-900 rounded-full mb-4">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                          </div>
                          <h3 className="text-xl font-semibold mb-2">Processing Complete</h3>
                          <p className="text-muted-foreground mb-4">Successfully extracted {extractedSections.length} sections</p>
                          <Button onClick={() => setActiveTab('extracted')}>
                            View Results
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="extracted" className="flex-1 mt-0">
                  <div className="h-full flex flex-col">
                    {/* Search and Filter Bar */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search extracted content..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9"
                        />
                      </div>
                      <Select value={filterType} onValueChange={setFilterType}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="workflow">Workflow Steps</SelectItem>
                          <SelectItem value="quality">Quality Requirements</SelectItem>
                          <SelectItem value="agent">AI Agents</SelectItem>
                          <SelectItem value="requirement">Business Requirements</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Extracted Sections List */}
                    <ScrollArea className="flex-1">
                      <div className="space-y-3">
                        {filteredSections.map((section) => (
                          <Card 
                            key={section.id} 
                            className={`transition-all hover:shadow-md ${
                              selectedSection?.id === section.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20' : ''
                            } ${editingSection === section.id ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20' : ''}`}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs capitalize">
                                    {section.type}
                                  </Badge>
                                  <h4 className="font-medium text-sm">{section.title}</h4>
                                  {humanCorrections[section.id] && (
                                    <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                      {humanCorrections[section.id]} edit{humanCorrections[section.id] > 1 ? 's' : ''}
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge 
                                    variant={section.validated ? "default" : "secondary"}
                                    className="text-xs"
                                  >
                                    {section.validated ? (
                                      <><Check className="h-3 w-3 mr-1" />Validated</>
                                    ) : (
                                      <><AlertCircle className="h-3 w-3 mr-1" />Pending</>
                                    )}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">
                                    {Math.round(section.confidence * 100)}%
                                  </span>
                                </div>
                              </div>
                              
                              {editingSection === section.id ? (
                                <div className="space-y-3">
                                  <Textarea
                                    value={editingContent}
                                    onChange={(e) => setEditingContent(e.target.value)}
                                    className="min-h-[80px] text-sm"
                                    placeholder="Edit section content..."
                                  />
                                  <Input
                                    placeholder="Add validation notes (optional)"
                                    className="text-sm"
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        handleSectionEdit(section.id, editingContent, e.currentTarget.value);
                                      }
                                    }}
                                  />
                                  <div className="flex items-center gap-2">
                                    <Button 
                                      size="sm" 
                                      onClick={() => handleSectionEdit(section.id, editingContent)}
                                      className="h-7"
                                    >
                                      <Save className="h-3 w-3 mr-1" />
                                      Save
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={cancelEditing} className="h-7">
                                      Cancel
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <p 
                                    className="text-sm text-muted-foreground mb-3 line-clamp-2 cursor-pointer hover:bg-muted/50 rounded p-1 -m-1"
                                    onClick={() => setSelectedSection(section)}
                                  >
                                    {section.content}
                                  </p>
                                  
                                  {validationNotes[section.id] && (
                                    <div className="bg-blue-50 dark:bg-blue-950/20 rounded p-2 mb-3">
                                      <div className="text-xs font-semibold text-blue-600 mb-1">Human Notes:</div>
                                      <div className="text-xs text-blue-700">{validationNotes[section.id]}</div>
                                    </div>
                                  )}
                                  
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <div className="flex items-center gap-3">
                                      <span className="flex items-center gap-1">
                                        <MapPin className="h-3 w-3" />
                                        Page {section.sourcePage}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <BarChart3 className="h-3 w-3" />
                                        {Math.round(section.confidence * 100)}% confidence
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-6 w-6 p-0"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          startEditing(section);
                                        }}
                                      >
                                        <Edit3 className="h-3 w-3" />
                                      </Button>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-6 w-6 p-0"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleSectionValidation(section.id, !section.validated);
                                        }}
                                      >
                                        {section.validated ? <X className="h-3 w-3" /> : <Check className="h-3 w-3" />}
                                      </Button>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-6 w-6 p-0"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          navigator.clipboard.writeText(section.content);
                                        }}
                                      >
                                        <Copy className="h-3 w-3" />
                                      </Button>
                                    </div>
                                  </div>
                                </>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </TabsContent>

                <TabsContent value="validation" className="flex-1 mt-0">
                  <div className="h-full flex flex-col">
                    {/* Validation Summary */}
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-4 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">
                              {extractedSections.filter(s => s.type === 'workflow').length}
                            </div>
                            <div className="text-sm text-muted-foreground">Workflow Steps</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                              {extractedSections.filter(s => s.type === 'quality').length}
                            </div>
                            <div className="text-sm text-muted-foreground">Quality Requirements</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">
                              {extractedSections.filter(s => s.type === 'agent').length}
                            </div>
                            <div className="text-sm text-muted-foreground">AI Agents</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-orange-600">
                              {extractedSections.filter(s => s.type === 'requirement').length}
                            </div>
                            <div className="text-sm text-muted-foreground">Business Requirements</div>
                          </div>
                        </div>
                        
                        {/* Validation Status */}
                        <div className="mt-4 pt-4 border-t">
                          <div className="grid grid-cols-3 gap-3">
                            <div className="text-center">
                              <div className="text-lg font-bold text-green-600">
                                {extractedSections.filter(s => s.validated).length}
                              </div>
                              <div className="text-xs text-muted-foreground">Validated</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-yellow-600">
                                {extractedSections.filter(s => !s.validated).length}
                              </div>
                              <div className="text-xs text-muted-foreground">Pending Review</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-blue-600">
                                {Math.round((extractedSections.reduce((sum, s) => sum + s.confidence, 0) / extractedSections.length) * 100) || 0}%
                              </div>
                              <div className="text-xs text-muted-foreground">Avg. Confidence</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Ready to Proceed */}
                    {extractedData && (
                      <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
                        <CardContent className="p-6 text-center">
                          <div className="flex items-center justify-center mb-4">
                            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                          </div>
                          <h3 className="text-xl font-semibold mb-2">Extraction Complete!</h3>
                          <p className="text-muted-foreground mb-6">
                            Successfully extracted {extractedData.workflowSteps.length} workflow steps, {' '}
                            {extractedData.qualityRequirements.length} quality requirements, and {' '}
                            {extractedData.agentRequirements.length} AI agent specifications.
                          </p>
                          <Button 
                            onClick={handleProceedToAgents}
                            size="lg"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Brain className="h-5 w-5 mr-2" />
                            Proceed to Create Agents
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Right Panel - Actions & Details */}
          <div className="w-1/3 p-6 border-l border-border bg-card/50">
            <ScrollArea className="h-full">
              <div className="space-y-6">
                {/* Quick Stats */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Extraction Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {extractedData ? (
                        <>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-3 text-center">
                              <div className="text-lg font-bold text-blue-600">
                                {extractedSections.filter(s => s.type === 'workflow').length}
                              </div>
                              <div className="text-xs text-muted-foreground">Workflow Steps</div>
                            </div>
                            <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-3 text-center">
                              <div className="text-lg font-bold text-green-600">
                                {extractedSections.filter(s => s.type === 'quality').length}
                              </div>
                              <div className="text-xs text-muted-foreground">Quality Reqs</div>
                            </div>
                            <div className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-3 text-center">
                              <div className="text-lg font-bold text-purple-600">
                                {extractedSections.filter(s => s.type === 'agent').length}
                              </div>
                              <div className="text-xs text-muted-foreground">AI Agents</div>
                            </div>
                            <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-3 text-center">
                              <div className="text-lg font-bold text-orange-600">
                                {extractedSections.filter(s => s.type === 'requirement').length}
                              </div>
                              <div className="text-xs text-muted-foreground">Business Reqs</div>
                            </div>
                          </div>

                          <Separator />

                          <div className="space-y-3">
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Processing Accuracy</span>
                                <span className="font-semibold">
                                  {Math.round((extractedSections.reduce((sum, s) => sum + s.confidence, 0) / extractedSections.length) * 100)}%
                                </span>
                              </div>
                              <Progress value={Math.round((extractedSections.reduce((sum, s) => sum + s.confidence, 0) / extractedSections.length) * 100)} />
                            </div>
                            
                            {/* Human Validation Impact */}
                            {Object.keys(humanCorrections).length > 0 && (
                              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg p-3">
                                <div className="text-sm font-semibold text-green-700 dark:text-green-300 mb-2">
                                  Human Validation Impact
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between text-xs">
                                    <span>Sections Improved:</span>
                                    <span className="font-semibold">{Object.keys(humanCorrections).length}</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span>Total Edits:</span>
                                    <span className="font-semibold">{Object.values(humanCorrections).reduce((sum, count) => sum + count, 0)}</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span>Confidence Boost:</span>
                                    <span className="font-semibold text-green-600">+{Math.round(Object.keys(humanCorrections).length * 10)}%</span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-8">
                          <Database className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                          <p className="text-sm text-muted-foreground">No data extracted yet</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Selected Section Details */}
                {selectedSection && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Eye className="h-5 w-5" />
                        Section Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" className="capitalize">
                            {selectedSection.type}
                          </Badge>
                          <Badge variant={selectedSection.validated ? "default" : "secondary"}>
                            {selectedSection.validated ? "Validated" : "Pending"}
                          </Badge>
                        </div>
                        <h4 className="font-semibold text-sm mb-2">{selectedSection.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {selectedSection.content}
                        </p>
                      </div>

                      {selectedSection.guidelineQuote && (
                        <div className="bg-muted/50 rounded-lg p-3">
                          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Source Quote
                          </Label>
                          <p className="text-sm mt-1 italic">
                            "{selectedSection.guidelineQuote}"
                          </p>
                        </div>
                      )}

                      {selectedSection.rationale && (
                        <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-3">
                          <Label className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                            AI Rationale
                          </Label>
                          <p className="text-sm mt-1">{selectedSection.rationale}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="text-xs text-muted-foreground">
                          Page {selectedSection.sourcePage} • {Math.round(selectedSection.confidence * 100)}% confidence
                        </div>
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleSectionValidation(selectedSection.id, !selectedSection.validated)}
                              className={selectedSection.validated ? "border-red-300 text-red-700 hover:bg-red-50" : "border-green-300 text-green-700 hover:bg-green-50"}
                            >
                              {selectedSection.validated ? <X className="h-3 w-3 mr-1" /> : <Check className="h-3 w-3 mr-1" />}
                              {selectedSection.validated ? "Reject" : "Validate"}
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => startEditing(selectedSection)}
                              className="border-blue-300 text-blue-700 hover:bg-blue-50"
                            >
                              <Edit3 className="h-3 w-3 mr-1" />
                              Edit Content
                            </Button>
                          </div>
                          
                          {/* Human feedback form */}
                          <div className="pt-2 border-t">
                            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              Add Validation Notes
                            </Label>
                            <div className="mt-1 flex gap-2">
                              <Input
                                placeholder="Your feedback or corrections..."
                                className="flex-1 text-sm"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    const notes = e.currentTarget.value;
                                    if (notes.trim()) {
                                      handleSectionValidation(selectedSection.id, true, notes);
                                      e.currentTarget.value = '';
                                    }
                                  }
                                }}
                              />
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={(e) => {
                                  const input = e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement;
                                  const notes = input?.value;
                                  if (notes?.trim()) {
                                    handleSectionValidation(selectedSection.id, true, notes);
                                    input.value = '';
                                  }
                                }}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          
                          {/* Show human corrections count */}
                          {humanCorrections[selectedSection.id] && (
                            <div className="bg-green-50 dark:bg-green-950/20 rounded p-2">
                              <div className="text-xs font-semibold text-green-600">
                                Human Improvements: {humanCorrections[selectedSection.id]} edit{humanCorrections[selectedSection.id] > 1 ? 's' : ''}
                              </div>
                              <div className="text-xs text-green-700">
                                Confidence boosted by human validation
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quick Actions */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => setShowValidationDialog(true)}
                        disabled={extractedSections.length === 0}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Validate All Sections
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        disabled={extractedSections.length === 0}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Results
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        disabled={extractedSections.length === 0}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Re-process Document
                      </Button>
                      <Separator className="my-3" />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                      >
                        <HelpCircle className="h-4 w-4 mr-2" />
                        Help & Documentation
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Sample Information */}
                {selectedSample && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Info className="h-5 w-5" />
                        Sample Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {(() => {
                        const sample = sampleGuidelines.find(g => g.id === selectedSample);
                        return sample ? (
                          <div className="space-y-3">
                            <div>
                              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                Industry
                              </Label>
                              <p className="text-sm font-medium">{sample.industry}</p>
                            </div>
                            <div>
                              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                Complexity
                              </Label>
                              <Badge variant="outline" className="text-xs">
                                {sample.complexity}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                  Expected Time
                                </Label>
                                <p className="text-sm font-medium">{sample.estimatedTime}</p>
                              </div>
                              <div>
                                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                  Target Accuracy
                                </Label>
                                <p className="text-sm font-medium">{sample.accuracy}</p>
                              </div>
                            </div>
                          </div>
                        ) : null;
                      })()}
                    </CardContent>
                  </Card>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>

      {/* Validation Dialog */}
      <Dialog open={showValidationDialog} onOpenChange={setShowValidationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Validate All Extracted Sections</DialogTitle>
            <DialogDescription>
              Review and approve all extracted sections before proceeding to agent creation.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {extractedSections.map((section) => (
                <div key={section.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1 mr-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs capitalize">
                        {section.type}
                      </Badge>
                      <span className="font-medium text-sm">{section.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {section.content}
                    </p>
                  </div>
                  <Switch
                    checked={section.validated}
                    onCheckedChange={(checked) => handleSectionValidation(section.id, checked)}
                  />
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowValidationDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Validate all sections
              setExtractedSections(prev => prev.map(s => ({ ...s, validated: true })));
              setShowValidationDialog(false);
            }}>
              Validate All
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}