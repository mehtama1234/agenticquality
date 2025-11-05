import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './ui/sonner';
import { AIReasoningButton } from './AIReasoningPanel';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  FileText,
  CheckCircle2,
  Settings,
  Brain,
  Users,
  Zap,
  Shield,
  Search,
  Maximize2,
  Target,
  AlertTriangle,
  Plus,
  Activity,
  TrendingUp
} from 'lucide-react';

interface PDFViewerProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onTextSelect: (selection: TextSelection) => void;
}

interface TextSelection {
  text: string;
  page: number;
  startOffset: number;
  endOffset: number;
}

interface ExtractionCategory {
  id: string;
  question: string;
  icon: React.ReactNode;
  importance: 'critical' | 'high' | 'medium';
  completeness: number;
  extractions: DetailedExtraction[];
}

interface DetailedExtraction {
  id: string;
  value: string;
  confidence: number;
  source: {
    page: number;
    type: 'direct_quote' | 'inferred';
    text: string;
  };
  businessImpact: string;
  timestamp: string;
}

interface UncategorizedExtraction {
  id: string;
  value: string;
  confidence: number;
  source: {
    page: number;
    type: 'direct_quote' | 'inferred';
    text: string;
  };
  suggestedCategories: string[];
  importance: 'high' | 'medium' | 'low';
  timestamp: string;
}

const mockCategories: ExtractionCategory[] = [
  {
    id: 'whats-the-goal',
    question: "What's the Goal?",
    icon: <Target className="w-4 h-4" />,
    importance: 'critical',
    completeness: 85,
    extractions: [
      {
        id: 'goal-1',
        value: '95% accuracy threshold required for medical image classification',
        confidence: 94,
        source: {
          page: 3,
          type: 'direct_quote',
          text: 'All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability'
        },
        businessImpact: 'Ensures diagnostic reliability and reduces malpractice risk',
        timestamp: '2 min ago'
      },
      {
        id: 'goal-2', 
        value: 'Budget constraint: $2.50 per transaction maximum',
        confidence: 96,
        source: {
          page: 7,
          type: 'direct_quote',
          text: 'Processing costs must not exceed $2.50 per annotated case to maintain project viability'
        },
        businessImpact: 'Maintains project profitability and scalability',
        timestamp: '1 min ago'
      },
      {
        id: 'goal-3',
        value: 'HIPAA compliance required for all patient data handling',
        confidence: 98,
        source: {
          page: 2,
          type: 'direct_quote', 
          text: 'All patient data must be processed in accordance with HIPAA regulations'
        },
        businessImpact: 'Avoids regulatory fines and maintains certifications',
        timestamp: '4 min ago'
      },
      {
        id: 'goal-4',
        value: '80% time reduction target compared to manual processes',
        confidence: 87,
        source: {
          page: 1,
          type: 'inferred',
          text: 'Automation should significantly reduce manual annotation time while maintaining quality'
        },
        businessImpact: 'Proves ROI and justifies automation investment',
        timestamp: '6 min ago'
      }
    ]
  },
  {
    id: 'how-do-we-do-it',
    question: "How Do We Do It?",
    icon: <Settings className="w-4 h-4" />,
    importance: 'critical',
    completeness: 78,
    extractions: [
      {
        id: 'process-1',
        value: '3-step workflow: AI screening, expert review, quality assurance',
        confidence: 89,
        source: {
          page: 4,
          type: 'inferred',
          text: 'AI pre-screening should reduce manual review time by approximately 60% while maintaining quality standards'
        },
        businessImpact: 'Reduces processing time while maintaining quality standards',
        timestamp: '5 min ago'
      },
      {
        id: 'process-2',
        value: 'Double-blind validation required for critical cases',
        confidence: 91,
        source: {
          page: 5,
          type: 'direct_quote',
          text: 'Critical diagnoses require independent validation by two board-certified radiologists'
        },
        businessImpact: 'Ensures accuracy in high-stakes diagnoses',
        timestamp: '6 min ago'
      },
      {
        id: 'process-3',
        value: 'Structured annotation taxonomy with 15 primary categories',
        confidence: 94,
        source: {
          page: 8,
          type: 'direct_quote',
          text: 'Annotations must follow the standardized 15-category classification system'
        },
        businessImpact: 'Ensures consistency and enables automated processing',
        timestamp: '3 min ago'
      },
      {
        id: 'process-4',
        value: 'Measurement scale: 1-5 severity ratings with detailed criteria',
        confidence: 92,
        source: {
          page: 9,
          type: 'direct_quote',
          text: 'Severity ratings must use standardized 1-5 scale with specific criteria for each level'
        },
        businessImpact: 'Provides quantifiable diagnostic metrics for treatment planning',
        timestamp: '8 min ago'
      }
    ]
  },
  {
    id: 'what-tools-do-we-need',
    question: "What Tools Do We Need?",
    icon: <Brain className="w-4 h-4" />,
    importance: 'high',
    completeness: 72,
    extractions: [
      {
        id: 'tools-1',
        value: 'Deep learning AI model for automated image analysis',
        confidence: 93,
        source: {
          page: 10,
          type: 'direct_quote',
          text: 'Deep learning models trained on 50,000+ medical images required for initial screening'
        },
        businessImpact: 'Enables automated processing and reduces manual workload',
        timestamp: '7 min ago'
      },
      {
        id: 'tools-2',
        value: 'DICOM-compatible viewing software with annotation tools',
        confidence: 95,
        source: {
          page: 11,
          type: 'direct_quote',
          text: 'All imaging software must be DICOM-compatible with integrated annotation capabilities'
        },
        businessImpact: 'Ensures compatibility with existing hospital systems',
        timestamp: '8 min ago'
      },
      {
        id: 'tools-3',
        value: 'Integration with Epic EMR system via HL7 FHIR',
        confidence: 89,
        source: {
          page: 12,
          type: 'direct_quote',
          text: 'System integration with Epic EMR required using HL7 FHIR standards'
        },
        businessImpact: 'Seamless workflow integration with existing clinical systems',
        timestamp: '5 min ago'
      }
    ]
  },
  {
    id: 'who-does-the-work',
    question: "Who Does the Work?",
    icon: <Users className="w-4 h-4" />,
    importance: 'high', 
    completeness: 68,
    extractions: [
      {
        id: 'people-1',
        value: 'Board-certified radiologists required for final validation',
        confidence: 96,
        source: {
          page: 6,
          type: 'direct_quote',
          text: 'Final diagnostic validation must be performed by board-certified radiologists'
        },
        businessImpact: 'Ensures clinical expertise and legal compliance',
        timestamp: '9 min ago'
      },
      {
        id: 'people-2',
        value: 'Minimum 5 years experience required for senior reviewers',
        confidence: 88,
        source: {
          page: 15,
          type: 'direct_quote',
          text: 'Senior reviewing radiologists must have minimum 5 years of subspecialty experience'
        },
        businessImpact: 'Maintains diagnostic quality and reduces training time',
        timestamp: '12 min ago'
      },
      {
        id: 'people-3',
        value: 'Training program: 40 hours initial, 8 hours quarterly refresh',
        confidence: 91,
        source: {
          page: 16,
          type: 'inferred',
          text: 'Comprehensive training program covering system operation and quality standards'
        },
        businessImpact: 'Ensures consistent quality and system proficiency',
        timestamp: '15 min ago'
      }
    ]
  },
  {
    id: 'how-fast-and-how-good',
    question: "How Fast & How Good?",
    icon: <Zap className="w-4 h-4" />,
    importance: 'high',
    completeness: 82,
    extractions: [
      {
        id: 'performance-1',
        value: '4-hour turnaround time for critical cases',
        confidence: 85,
        source: {
          page: 13,
          type: 'direct_quote',
          text: 'Critical cases must be processed within 4 hours of submission'
        },
        businessImpact: 'Meets clinical workflow requirements for urgent care',
        timestamp: '10 min ago'
      },
      {
        id: 'performance-2',
        value: '30 minutes per case target processing time',
        confidence: 82,
        source: {
          page: 14,
          type: 'direct_quote',
          text: 'Standard processing target: 30 minutes per case for routine studies'
        },
        businessImpact: 'Optimizes throughput and resource allocation',
        timestamp: '11 min ago'
      },
      {
        id: 'performance-3',
        value: 'Quality assurance: Random 10% sample review',
        confidence: 94,
        source: {
          page: 17,
          type: 'direct_quote',
          text: 'Quality assurance requires random sampling of 10% of all processed cases'
        },
        businessImpact: 'Maintains consistent quality standards across all cases',
        timestamp: '13 min ago'
      }
    ]
  },
  {
    id: 'what-if-somethings-different',
    question: "What If Something's Different?",
    icon: <Shield className="w-4 h-4" />,
    importance: 'medium',
    completeness: 65,
    extractions: [
      {
        id: 'exceptions-1',
        value: 'Emergency cases bypass standard workflow for immediate processing',
        confidence: 88,
        source: {
          page: 18,
          type: 'direct_quote',
          text: 'Emergency cases bypass standard workflow for immediate processing'
        },
        businessImpact: 'Ensures rapid response for critical situations',
        timestamp: '11 min ago'
      },
      {
        id: 'exceptions-2',
        value: 'Escalation protocol for AI confidence below 80%',
        confidence: 78,
        source: {
          page: 19,
          type: 'inferred',
          text: 'Complex cases should be flagged for senior review when confidence levels fall below threshold'
        },
        businessImpact: 'Prevents errors in difficult edge cases',
        timestamp: '14 min ago'
      },
      {
        id: 'exceptions-3',
        value: 'Data encryption required for all patient information',
        confidence: 99,
        source: {
          page: 20,
          type: 'direct_quote',
          text: 'All patient data must be encrypted using AES-256 standards both in transit and at rest'
        },
        businessImpact: 'Ensures compliance with security regulations and patient privacy',
        timestamp: '16 min ago'
      },
      {
        id: 'exceptions-4',
        value: 'Monthly process review and improvement cycle',
        confidence: 84,
        source: {
          page: 21,
          type: 'direct_quote',
          text: 'Process improvement reviews must be conducted monthly with stakeholder feedback'
        },
        businessImpact: 'Enables continuous optimization and quality enhancement',
        timestamp: '18 min ago'
      }
    ]
  }
];

// Mock uncategorized extractions - things that don't fit predefined categories
const mockUncategorizedExtractions: UncategorizedExtraction[] = [
  {
    id: 'uncat-1',
    value: 'Radiology residents may observe but not participate in final decisions',
    confidence: 73,
    source: {
      page: 22,
      type: 'direct_quote',
      text: 'Radiology residents are permitted to observe the annotation process but may not make final diagnostic determinations'
    },
    suggestedCategories: ['Who Does the Work?', 'What If Something\'s Different?'],
    importance: 'medium',
    timestamp: '20 min ago'
  },
  {
    id: 'uncat-2',
    value: 'System must maintain 99.9% uptime during business hours',
    confidence: 91,
    source: {
      page: 23,
      type: 'direct_quote',
      text: 'System availability requirements: 99.9% uptime during standard business hours (7 AM - 7 PM)'
    },
    suggestedCategories: ['What Tools Do We Need?', 'How Fast & How Good?'],
    importance: 'high',
    timestamp: '22 min ago'
  },
  {
    id: 'uncat-3',
    value: 'Multi-language support required for Spanish and Mandarin annotations',
    confidence: 86,
    source: {
      page: 24,
      type: 'inferred',
      text: 'Support for diverse patient populations requires multilingual capabilities'
    },
    suggestedCategories: ['What Tools Do We Need?', 'What If Something\'s Different?'],
    importance: 'medium',
    timestamp: '25 min ago'
  },
  {
    id: 'uncat-4',
    value: 'Patient consent required for research use of anonymized data',
    confidence: 95,
    source: {
      page: 25,
      type: 'direct_quote',
      text: 'Patient consent must be obtained for any research use of anonymized annotation data'
    },
    suggestedCategories: ['What\'s the Goal?', 'What If Something\'s Different?'],
    importance: 'high',
    timestamp: '28 min ago'
  }
];

// Mock PDF content for each page
const mockPDFPages = [
  {
    pageNumber: 1,
    content: `MEDICAL IMAGING ANNOTATION GUIDELINES
    
Version 2.1 | Effective Date: January 2024

OVERVIEW
This document provides comprehensive guidelines for medical imaging annotation tasks. All procedures must comply with HIPAA regulations and maintain the highest standards of accuracy.

ACCURACY REQUIREMENTS
All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability and patient safety.

QUALITY STANDARDS
• Annotations must be reviewed by board-certified radiologists
• Double-blind validation required for critical cases
• Error rates must not exceed 5% for any category`
  },
  {
    pageNumber: 2,
    content: `WORKFLOW PROCEDURES

STEP 1: Initial Screening
AI pre-screening should reduce manual review time by approximately 60% while maintaining quality standards.

STEP 2: Expert Review
Board-certified radiologists must perform final validation for all critical diagnoses.

STEP 3: Quality Assurance
Quality checks must be completed within 4-hour turnaround time for critical cases to meet clinical workflow requirements.

COMPLIANCE REQUIREMENTS
Patient data handling must comply with HIPAA regulations. All annotations must maintain audit trails for regulatory compliance.`
  },
  {
    pageNumber: 3,
    content: `EDGE CASE HANDLING

UNCLEAR CASES
Complex cases should be flagged for senior review when confidence levels fall below 80%.

ESCALATION PROTOCOL
• Low confidence annotations require supervisor approval
• Unusual findings must be documented with detailed reasoning
• Emergency cases bypass standard workflow for immediate processing

PERFORMANCE METRICS
• Target processing time: 30 minutes per case
• Quality score threshold: 95% accuracy
• Reviewer agreement: >90% inter-annotator reliability`
  }
];

// Mock AI reasoning data for different extraction types
const mockAIReasoningData = {
  'goal-1': {
    decision: '95% accuracy threshold required for medical image classification',
    confidence: 94,
    plainEnglishExplanation: 'I found this requirement because the document explicitly states "All medical image classifications must achieve minimum 95% accuracy" in a dedicated accuracy requirements section. This is clearly a hard requirement, not a suggestion, based on the formal language and placement in the guidelines.',
    keyFactors: [
      'Explicit numerical requirement (95%) found in formal document section',
      'Uses mandatory language ("must achieve") indicating non-negotiable requirement',
      'Located in dedicated "Accuracy Requirements" section showing high importance',
      'Connected to diagnostic reliability and patient safety concerns'
    ],
    confidenceBreakdown: {
      sourceQuality: {
        score: 98,
        description: 'Direct quote from official medical guidelines document',
        details: [
          'Text appears in formal guidelines document',
          'Uses official regulatory language',
          'Located in dedicated requirements section'
        ]
      },
      dataConsistency: {
        score: 95,
        description: 'Consistent with medical industry standards',
        details: [
          'Aligns with FDA medical device accuracy requirements',
          'Matches typical diagnostic threshold expectations',
          'Consistent across similar medical AI systems'
        ]
      },
      contextRelevance: {
        score: 92,
        description: 'Directly relevant to project scope and objectives',
        details: [
          'Medical image classification is core project function',
          'Accuracy thresholds are critical for healthcare applications',
          'Requirement directly impacts system design decisions'
        ]
      },
      historicalAccuracy: {
        score: 88,
        description: 'Similar extractions have been validated by domain experts',
        details: [
          'Previous accuracy requirement extractions confirmed correct',
          'Medical professionals have validated similar interpretations',
          'Pattern matches established regulatory compliance requirements'
        ]
      }
    },
    supportingEvidence: [
      {
        type: 'direct_quote' as const,
        source: 'Page 3, Accuracy Requirements Section',
        relevance: 98,
        text: 'All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability'
      },
      {
        type: 'cross_reference' as const,
        source: 'Page 1, Quality Standards',
        relevance: 85,
        text: 'Error rates must not exceed 5% for any category'
      }
    ],
    uncertaintyFactors: [
      'Could be interpreted as initial target vs. ongoing requirement',
      'Unclear if 95% applies to all image types or specific categories'
    ],
    alternativeInterpretations: [
      'Might refer to system accuracy rather than individual classification accuracy',
      'Could be aspirational goal rather than hard requirement'
    ]
  },
  'goal-2': {
    decision: 'Budget constraint: $2.50 per transaction maximum',
    confidence: 96,
    plainEnglishExplanation: 'This cost constraint was clearly stated as "Processing costs must not exceed $2.50 per annotated case to maintain project viability." The word "viability" indicates this is a business-critical constraint, not just a target.',
    keyFactors: [
      'Explicit monetary amount ($2.50) with clear scope (per annotated case)',
      'Business justification provided (maintain project viability)',
      'Uses constraint language ("must not exceed") indicating hard limit',
      'Directly ties cost to operational sustainability'
    ],
    confidenceBreakdown: {
      sourceQuality: {
        score: 97,
        description: 'Clear financial constraint from budget section',
        details: [
          'Specific dollar amount clearly stated',
          'Business justification provided',
          'Located in project viability context'
        ]
      },
      dataConsistency: {
        score: 94,
        description: 'Consistent with typical healthcare AI economics',
        details: [
          'Amount reasonable for medical annotation services',
          'Aligns with industry cost benchmarks',
          'Consistent with automation ROI expectations'
        ]
      },
      contextRelevance: {
        score: 98,
        description: 'Critical business constraint for project planning',
        details: [
          'Directly impacts technology choices and workflows',
          'Essential for vendor selection and pricing models',
          'Affects scalability and deployment decisions'
        ]
      },
      historicalAccuracy: {
        score: 91,
        description: 'Similar cost constraints accurately extracted before',
        details: [
          'Previous budget extractions have been validated',
          'Cost per unit patterns well understood',
          'Financial constraint recognition has high accuracy'
        ]
      }
    },
    supportingEvidence: [
      {
        type: 'direct_quote' as const,
        source: 'Page 7, Budget Constraints',
        relevance: 96,
        text: 'Processing costs must not exceed $2.50 per annotated case to maintain project viability'
      }
    ],
    uncertaintyFactors: [
      'Unclear if cost includes all processing steps or just annotation',
      'May not account for volume discounts or scaling effects'
    ]
  },
  'uncat-1': {
    decision: 'Radiology residents may observe but not participate in final decisions',
    confidence: 73,
    plainEnglishExplanation: 'This rule about radiology residents was found in the personnel section, but the confidence is lower because it uses "may observe" language which could be interpreted in different ways, and the scope of "final decisions" needs clarification.',
    keyFactors: [
      'Clear distinction between observation and participation rights',
      'Specific mention of radiology residents as distinct group',
      'Restriction on decision-making authority explicitly stated',
      'Language suggests training/educational context'
    ],
    confidenceBreakdown: {
      sourceQuality: {
        score: 85,
        description: 'Clear statement in personnel guidelines section',
        details: [
          'Located in appropriate personnel section',
          'Uses specific role terminology',
          'Provides clear permission boundaries'
        ]
      },
      dataConsistency: {
        score: 78,
        description: 'Consistent with medical training protocols',
        details: [
          'Aligns with typical resident supervision requirements',
          'Matches educational observation standards',
          'Consistent with liability and responsibility frameworks'
        ]
      },
      contextRelevance: {
        score: 70,
        description: 'May impact workflow design and access controls',
        details: [
          'Affects user role definitions in system',
          'Impacts training and onboarding procedures',
          'Relevant for audit trail and accountability'
        ]
      },
      historicalAccuracy: {
        score: 65,
        description: 'Personnel rule extraction has moderate reliability',
        details: [
          'Role-based restrictions sometimes ambiguous',
          'Training context rules often need clarification',
          'Supervision requirements may have exceptions'
        ]
      }
    },
    supportingEvidence: [
      {
        type: 'direct_quote' as const,
        source: 'Page 22, Personnel Guidelines',
        relevance: 85,
        text: 'Radiology residents are permitted to observe the annotation process but may not make final diagnostic determinations'
      }
    ],
    uncertaintyFactors: [
      'Scope of "final decisions" not clearly defined',
      'Unclear if residents can provide input or suggestions',
      'May have exceptions for specific training scenarios',
      'Supervision requirements not specified'
    ],
    alternativeInterpretations: [
      'Could refer only to final diagnostic approval, not all decisions',
      'Might allow residents to participate in preliminary assessments',
      'Could be specific to certain types of cases or training phases'
    ]
  }
};

function PDFViewer({ currentPage, totalPages, onPageChange, onTextSelect }: PDFViewerProps) {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [selectedText, setSelectedText] = useState<string>('');
  const [showSelectionModal, setShowSelectionModal] = useState(false);

  const handlePageChange = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentPage > 1) {
      onPageChange(currentPage - 1);
    } else if (direction === 'next' && currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (direction === 'in' && zoomLevel < 200) {
      setZoomLevel(prev => Math.min(prev + 25, 200));
    } else if (direction === 'out' && zoomLevel > 50) {
      setZoomLevel(prev => Math.max(prev - 25, 50));
    }
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) {
      const text = selection.toString().trim();
      setSelectedText(text);
      setShowSelectionModal(true);
      
      // Create text selection object
      const textSelection: TextSelection = {
        text,
        page: currentPage,
        startOffset: 0,
        endOffset: text.length
      };
      
      onTextSelect(textSelection);
    }
  };

  const currentPageData = mockPDFPages[currentPage - 1];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* PDF Controls */}
      <div className="border-b p-3 bg-background-subtle flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange('prev')}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <span className="text-caption px-3">
            Page {currentPage} of {totalPages}
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange('next')}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleZoom('out')}
            disabled={zoomLevel <= 50}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          
          <span className="text-caption px-2 min-w-[3rem] text-center">
            {zoomLevel}%
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleZoom('in')}
            disabled={zoomLevel >= 200}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* PDF Content */}
      <ScrollArea className="flex-1 p-6">
        <div 
          className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8 user-select-text"
          style={{ 
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.2s ease'
          }}
          onMouseUp={handleTextSelection}
        >
          <div className="text-gray-800 leading-relaxed whitespace-pre-wrap font-mono text-sm">
            {currentPageData?.content || 'Loading page content...'}
          </div>
        </div>
      </ScrollArea>

      {/* Text Selection Modal */}
      <Dialog open={showSelectionModal} onOpenChange={setShowSelectionModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Selected Text</DialogTitle>
            <DialogDescription>
              You've selected text from page {currentPage}. This will be processed for guideline extraction.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="p-3 bg-muted rounded-lg border-l-4 border-primary">
              <p className="text-sm italic">"{selectedText}"</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSelectionModal(false)}>
              Close
            </Button>
            <Button 
              onClick={() => {
                toast.success('Text added to extraction queue for processing');
                setShowSelectionModal(false);
              }}
              className="button-primary-sophisticated"
            >
              Add to Queue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ExtractionPanel({ 
  categories, 
  selectedCategory, 
  onCategorySelect,
  uncategorizedExtractions,
  onAssignToCategory,
  onOpenNewCategoryDialog,
  onSkipAll,
  onMarkComplete
}: {
  categories: ExtractionCategory[];
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string) => void;
  uncategorizedExtractions: UncategorizedExtraction[];
  onAssignToCategory: (extractionId: string, categoryQuestion: string) => void;
  onOpenNewCategoryDialog: (extractionId?: string) => void;
  onSkipAll: () => void;
  onMarkComplete: () => void;
}) {
  const [viewMode, setViewMode] = useState<'overview' | 'detailed' | 'uncategorized'>('overview');
  const [expandedExtraction, setExpandedExtraction] = useState<string | null>(null);
  const [showAllExtractions, setShowAllExtractions] = useState(false);

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'critical': return 'border-destructive text-destructive';
      case 'high': return 'border-warning text-warning';
      default: return 'border-muted-foreground text-muted-foreground';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'confidence-high';
    if (confidence >= 70) return 'confidence-medium';
    return 'confidence-low';
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Extraction Header */}
      <div className="p-6 border-b bg-subtle-neutral flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="icon-container icon-container-md icon-confidence-high">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-heading-subsection">Live Extraction</h2>
              <p className="text-caption">
                {categories.length} categories • {categories.reduce((acc, cat) => acc + cat.extractions.length, 0)} extractions found
                {uncategorizedExtractions.length > 0 && (
                  <span className="text-warning"> • {uncategorizedExtractions.length} uncategorized</span>
                )}
              </p>
            </div>
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex gap-1">
            <Button
              variant={viewMode === 'overview' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('overview')}
              className="text-2xs px-3"
            >
              Overview
            </Button>
            <Button
              variant={viewMode === 'detailed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('detailed')}
              className="text-2xs px-3"
            >
              Detailed
            </Button>
            <Button
              variant={viewMode === 'uncategorized' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('uncategorized')}
              className="text-2xs px-3"
            >
              Discovery
              {uncategorizedExtractions.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-4 w-4 p-0 text-2xs">
                  {uncategorizedExtractions.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>
        
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-caption">Overall Completeness</span>
            <span className="text-caption font-medium">
              {Math.round(categories.reduce((acc, cat) => acc + cat.completeness, 0) / categories.length)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-500" 
              style={{ width: `${Math.round(categories.reduce((acc, cat) => acc + cat.completeness, 0) / categories.length)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <ScrollArea className="flex-1 min-h-0">
        {viewMode === 'uncategorized' ? (
          // Uncategorized Discovery Zone
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-label text-muted-foreground uppercase tracking-wide">Uncategorized Discovery Zone</h3>
                <p className="text-caption mt-1">Information that doesn't fit predefined categories</p>
              </div>
              <span className="text-caption">
                {uncategorizedExtractions.length} items need categorization
              </span>
            </div>
            
            <div className="space-y-4">
              {uncategorizedExtractions.map((extraction) => (
                <Card key={extraction.id} className="card-sophisticated p-6 space-y-5 hover-sophisticated">
                  {/* Header with Priority Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      {/* Icon Container */}
                      <div className={`icon-container icon-container-md ${
                        extraction.confidence >= 90 ? 'icon-confidence-high' :
                        extraction.confidence >= 75 ? 'icon-confidence-medium' : 'icon-confidence-low'
                      }`}>
                        <FileText className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="text-heading-subsection mb-2">Medical Imaging Guideline</h4>
                        <p className="text-body-small text-muted-foreground">
                          Gradual accuracy analysis requirement
                        </p>
                      </div>
                    </div>
                    
                    {extraction.importance === 'high' && (
                      <div className="status-high-priority">
                        <AlertTriangle className="w-3 h-3" />
                        HIGH PRIORITY
                      </div>
                    )}
                  </div>

                  {/* Large Confidence Display */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <div className={`metric-large ${
                        extraction.confidence >= 90 ? 'text-confidence-high' :
                        extraction.confidence >= 75 ? 'metric-warning' : 'text-destructive'
                      }`}>
                        {extraction.confidence}%
                      </div>
                      <div className="text-caption text-muted-foreground">Confidence</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="decisions-highlight">1</div>
                      <div className="text-caption text-muted-foreground">Similar cases affected</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <p className="text-sm leading-relaxed flex-1 pr-3">{extraction.value}</p>
                      {/* AI Reasoning Button */}
                      {mockAIReasoningData[extraction.id as keyof typeof mockAIReasoningData] && (
                        <AIReasoningButton 
                          reasoning={mockAIReasoningData[extraction.id as keyof typeof mockAIReasoningData]}
                          onFeedback={(feedback) => handleAIReasoningFeedback(extraction.id, feedback)}
                        />
                      )}
                    </div>
                    
                    {/* Impact Section */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-destructive" />
                        <span className="text-label">Impact</span>
                      </div>
                      <p className="text-caption ml-4">
                        Affecting annotation workflow compliance decisions
                      </p>
                    </div>

                    {/* Recommendation Section */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-insight" />
                        <span className="text-label">Recommendation</span>
                      </div>
                      <p className="text-caption ml-4 text-insight">
                        Categorize with recent annotation guidelines
                      </p>
                    </div>

                    {/* Affected Systems */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                        <span className="text-label">Affected Systems (1)</span>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Badge variant="outline" className="text-2xs">
                          guideline_analyzer
                        </Badge>
                      </div>
                    </div>

                    {/* Source Information */}
                    <div className="flex items-center gap-4 text-caption text-muted-foreground">
                      <span>Page {extraction.source.page}</span>
                      <span>•</span>
                      <span>{extraction.source.type.replace('_', ' ')}</span>
                      <span>•</span>
                      <span>{extraction.timestamp}</span>
                    </div>
                  </div>

                  {/* Action Section */}
                  <div className="pt-4 border-t border-border-subtle space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-label">Suggested Categories</span>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-2xs hover-sophisticated"
                        onClick={() => onOpenNewCategoryDialog(extraction.id)}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Create New
                      </Button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {extraction.suggestedCategories.map((category, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="text-2xs button-primary-sophisticated border-primary/20 hover:border-primary"
                          onClick={() => onAssignToCategory(extraction.id, category)}
                        >
                          {category}
                        </Button>
                      ))}
                    </div>

                    {/* Investigation Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Search className="w-3 h-3 mr-1" />
                        Investigate
                      </Button>
                      <Button size="sm" className="flex-1 bg-destructive hover:bg-destructive/90 text-white">
                        <Zap className="w-3 h-3 mr-1" />
                        Apply Fix
                      </Button>
                    </div>
                  </div>

                  {/* Bottom Status */}
                  <div className="flex items-center justify-between text-caption text-muted-foreground border-t border-border-subtle pt-3">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3" />
                      Last detected: {extraction.timestamp}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-warning">GUIDELINE</span>
                      <span>•</span>
                      <span>1 requirement</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
              {uncategorizedExtractions.length === 0 ? (
                <span className="text-caption text-confidence-high">
                  ✓ All items categorized! Discovery phase complete.
                </span>
              ) : (
                <span className="text-caption text-muted-foreground">
                  {uncategorizedExtractions.length} items remaining. Mark as complete to proceed.
                </span>
              )}
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={onSkipAll}
                  disabled={uncategorizedExtractions.length === 0}
                >
                  Skip All
                </Button>
                <Button 
                  size="sm" 
                  className="button-primary-sophisticated"
                  onClick={onMarkComplete}
                >
                  {uncategorizedExtractions.length === 0 ? 'Return to Overview' : 'Mark Complete'}
                </Button>
              </div>
            </div>
          </div>
        ) : viewMode === 'overview' ? (
          // Overview Mode - Priority-First Design
          <div className="p-6 space-y-6">
            {/* Critical Priorities Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  <h3 className="text-heading-subsection text-destructive">Top 3 Priorities</h3>
                </div>
                <span className="text-caption text-destructive">
                  Requires immediate attention
                </span>
              </div>
              
              {/* Priority Items - Large, Prominent Display */}
              {categories
                .filter(cat => cat.importance === 'critical' || cat.importance === 'high')
                .slice(0, 3)
                .map((category, index) => (
                <Card key={category.id} className={`p-6 space-y-4 ${
                  category.importance === 'critical' ? 'glass-accent-error' : 'glass-accent-warning'
                } hover-sophisticated`}>
                  {/* Large Priority Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        category.importance === 'critical' 
                          ? 'bg-destructive text-white' 
                          : 'bg-warning text-white'
                      }`}>
                        <span className="text-xl font-weight-semibold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="text-heading-subsection mb-1">{category.question}</h4>
                        <p className="text-body-small text-muted-foreground">
                          {category.extractions.length} critical requirements • 
                          <span className={category.importance === 'critical' ? 'text-destructive' : 'text-warning'}>
                            {category.importance.toUpperCase()} PRIORITY
                          </span>
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`text-4xl font-weight-semibold leading-none ${
                        category.completeness >= 90 ? 'text-confidence-high' :
                        category.completeness >= 70 ? 'text-warning' : 'text-destructive'
                      }`}>
                        {category.completeness}%
                      </div>
                      <div className="text-caption text-muted-foreground">Complete</div>
                    </div>
                  </div>

                  {/* Most Critical Extraction */}
                  {category.extractions.length > 0 && (
                    <div className={`p-4 rounded-lg ${
                      category.importance === 'critical' 
                        ? 'bg-destructive-subtle border border-destructive' 
                        : 'bg-warning-subtle border border-warning'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className={`icon-container icon-container-sm ${
                          category.importance === 'critical' ? 'bg-destructive text-white' : 'bg-warning text-white'
                        }`}>
                          {category.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <p className="text-body-small font-weight-medium flex-1 pr-3">
                              {category.extractions[0].value}
                            </p>
                            {/* AI Reasoning Button */}
                            {mockAIReasoningData[category.extractions[0].id as keyof typeof mockAIReasoningData] && (
                              <AIReasoningButton 
                                reasoning={mockAIReasoningData[category.extractions[0].id as keyof typeof mockAIReasoningData]}
                                onFeedback={(feedback) => handleAIReasoningFeedback(category.extractions[0].id, feedback)}
                              />
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-caption">
                            <Badge className={`${
                              category.extractions[0].confidence >= 85 ? 'bg-confidence-high text-white' :
                              category.extractions[0].confidence >= 70 ? 'bg-warning text-white' :
                              'bg-destructive text-white'
                            }`}>
                              {category.extractions[0].confidence}% confidence
                            </Badge>
                            <span className="text-muted-foreground">Page {category.extractions[0].source.page}</span>
                            <span className="text-muted-foreground">{category.extractions[0].timestamp}</span>
                          </div>
                          {category.extractions.length > 1 && (
                            <p className="text-2xs text-muted-foreground mt-2">
                              +{category.extractions.length - 1} more requirements in this category
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="flex justify-end">
                    <Button 
                      onClick={() => onCategorySelect(category.id)}
                      className={category.importance === 'critical' 
                        ? 'bg-destructive hover:bg-destructive/90 text-white' 
                        : 'bg-warning hover:bg-warning/90 text-white'
                      }
                    >
                      Review Details
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Collapsed/Expanded Section for Everything Else */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <h3 className="text-label text-muted-foreground">
                    {showAllExtractions ? 'All Other Categories' : 'Other Categories'}
                  </h3>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowAllExtractions(!showAllExtractions)}
                  className="text-2xs"
                >
                  {showAllExtractions ? 'Show Less' : `Show More (${categories.length - 3})`}
                  <ChevronRight className={`w-3 h-3 ml-1 transition-transform ${showAllExtractions ? 'rotate-90' : ''}`} />
                </Button>
              </div>

              {/* Compact List when Collapsed */}
              {!showAllExtractions && (
                <div className="grid gap-3">
                  {categories
                    .filter(cat => !(cat.importance === 'critical' || cat.importance === 'high'))
                    .concat(categories.filter(cat => cat.importance === 'critical' || cat.importance === 'high').slice(3))
                    .map((category) => (
                    <Card key={category.id} className="glass-morphism-card p-4 hover-sophisticated cursor-pointer"
                          onClick={() => onCategorySelect(category.id)}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="icon-container icon-container-sm bg-muted text-foreground">
                            {category.icon}
                          </div>
                          <div>
                            <h4 className="text-label">{category.question}</h4>
                            <p className="text-2xs text-muted-foreground">
                              {category.extractions.length} requirements • {category.completeness}% complete
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {/* Full Display when Expanded - Simplified */}
              {showAllExtractions && (
                <div className="space-y-3">
                  {categories
                    .filter(cat => !(cat.importance === 'critical' || cat.importance === 'high'))
                    .concat(categories.filter(cat => cat.importance === 'critical' || cat.importance === 'high').slice(3))
                    .map((category) => (
                    <Card key={category.id} className="card-sophisticated p-4 space-y-3 hover-sophisticated cursor-pointer"
                          onClick={() => onCategorySelect(category.id)}>
                      {/* Simplified Category Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="icon-container icon-container-sm bg-muted text-foreground">
                            {category.icon}
                          </div>
                          <div>
                            <h4 className="text-label">{category.question}</h4>
                            <p className="text-2xs text-muted-foreground">
                              {category.extractions.length} requirements • {category.completeness}% complete
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className={`text-lg font-weight-medium ${
                            category.completeness >= 90 ? 'text-confidence-high' :
                            category.completeness >= 70 ? 'text-warning' : 'text-destructive'
                          }`}>
                            {category.completeness}%
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </div>

                      {/* Most Important Extraction Preview */}
                      {category.extractions.length > 0 && (
                        <div className="pl-9 space-y-2">
                          <p className="text-2xs text-muted-foreground line-clamp-2">
                            {category.extractions[0].value}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-2xs">
                              {category.extractions[0].confidence}% confidence
                            </Badge>
                            <span className="text-2xs text-muted-foreground">
                              Page {category.extractions[0].source.page}
                            </span>
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Summary Stats */}
            <div className="pt-4 border-t border-border-subtle">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="metric-primary">{categories.reduce((acc, cat) => acc + cat.extractions.length, 0)}</div>
                  <div className="text-caption text-muted-foreground">Total Requirements</div>
                </div>
                <div>
                  <div className="metric-success">
                    {categories.filter(cat => cat.completeness >= 90).length}
                  </div>
                  <div className="text-caption text-muted-foreground">Categories Complete</div>
                </div>
                <div>
                  <div className="metric-warning">
                    {categories.filter(cat => cat.importance === 'critical' || cat.importance === 'high').length}
                  </div>
                  <div className="text-caption text-muted-foreground">High Priority</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Detailed Mode - Category Selection
          <div className="p-6 space-y-4">
            <h3 className="text-label text-muted-foreground uppercase tracking-wide">Select Category for Details</h3>
            
            {categories.map((category) => (
              <Card 
                key={category.id}
                className={`glass-morphism-card p-4 cursor-pointer transition-all duration-300 ${
                  selectedCategory === category.id ? 
                  'ring-2 ring-primary bg-primary-subtle border-primary shadow-lg transform scale-[1.02]' : 
                  'hover-sophisticated'
                }`}
                onClick={() => {
                  onCategorySelect(category.id);
                  console.log('Category clicked:', category.id, category.question);
                }}
              >
                <div className="flex items-start gap-3">
                  <div className={`icon-container icon-container-sm ${
                    category.importance === 'critical' ? 'icon-confidence-low' :
                    category.importance === 'high' ? 'icon-confidence-medium' : 'icon-confidence-high'
                  }`}>
                    {category.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-label truncate">{category.question}</h4>
                      <Badge variant="outline" className={`text-2xs ${getImportanceColor(category.importance)}`}>
                        {category.importance}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <Progress value={category.completeness} className="h-2" />
                      
                      <div className="flex justify-between items-center">
                        <span className="text-caption">{category.extractions.length} extractions</span>
                        <span className="text-caption font-medium">{category.completeness}% complete</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Selected Category Details */}
            {selectedCategory && (() => {
              const category = categories.find(c => c.id === selectedCategory);
              if (!category) return null;

              return (
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-primary-subtle rounded-lg border-l-4 border-l-primary">
                    <div className="icon-container icon-container-md icon-confidence-high">
                      {category.icon}
                    </div>
                    <div>
                      <h4 className="text-heading-subsection text-primary">{category.question}</h4>
                      <p className="text-caption">
                        {category.extractions.length} requirements extracted • {category.completeness}% complete
                      </p>
                    </div>
                  </div>

                  {category.extractions.map((extraction) => (
                    <Card key={extraction.id} className={`glass-gradient-${getConfidenceColor(extraction.confidence)} p-4 space-y-3`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <p className="text-body-small font-medium">{extraction.value}</p>
                          <p className="text-caption text-muted-foreground italic">
                            💡 {extraction.businessImpact}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <Badge 
                            variant="secondary" 
                            className={`text-2xs ${
                              extraction.confidence >= 85 ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                              extraction.confidence >= 70 ? 'bg-confidence-medium-subtle text-confidence-medium border-confidence-medium' :
                              'bg-confidence-low-subtle text-confidence-low border-confidence-low'
                            }`}
                          >
                            {extraction.confidence}% confidence
                          </Badge>
                          <span className="text-2xs text-muted-foreground">{extraction.timestamp}</span>
                        </div>
                      </div>

                      <div className="border-t border-border-subtle pt-3 space-y-2">
                        <div className="flex items-center gap-2 text-caption text-muted-foreground">
                          <FileText className="w-3 h-3" />
                          Page {extraction.source.page} • 
                          {extraction.source.type === 'direct_quote' ? (
                            <span className="text-confidence-high font-medium">Direct Quote</span>
                          ) : (
                            <span className="text-confidence-medium font-medium">AI Inferred</span>
                          )}
                        </div>
                        <div className="relative">
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-full"></div>
                          <p className="text-caption italic bg-muted/30 p-2 pl-4 rounded border-l-4 border-primary/20">
                            "{extraction.source.text}..."
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              );
            })()}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

export function SplitScreenExtractionInterface() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>('goals'); // Default to first category
  const [recentExtractions, setRecentExtractions] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed' | 'uncategorized'>('overview');
  const [expandedExtraction, setExpandedExtraction] = useState<string | null>(null);
  const [uncategorizedExtractions, setUncategorizedExtractions] = useState(mockUncategorizedExtractions);
  const [categories, setCategories] = useState(mockCategories);
  const [showNewCategoryDialog, setShowNewCategoryDialog] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [selectedExtractionForCategory, setSelectedExtractionForCategory] = useState<string | null>(null);
  const totalPages = mockPDFPages.length;

  const handleTextSelect = (selection: TextSelection) => {
    console.log('Text selected:', selection);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    console.log('Navigating to page:', newPage);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    console.log('Selected category:', categoryId);
  };

  // Handle AI reasoning feedback
  const handleAIReasoningFeedback = (extractionId: string, feedback: string) => {
    console.log('AI Reasoning Feedback received:', { extractionId, feedback });
    
    // In a real implementation, this would send feedback to AI training system
    // For now, we'll just show a success message and log it
    toast.success('Thank you for the feedback! This will help improve AI accuracy.');
    
    // You could also update local state to track feedback
    // setAIFeedback(prev => [...prev, { extractionId, feedback, timestamp: new Date() }]);
  };

  // Handle assigning an uncategorized extraction to an existing category
  const handleAssignToCategory = (extractionId: string, categoryQuestion: string) => {
    const extraction = uncategorizedExtractions.find(e => e.id === extractionId);
    if (!extraction) return;

    // Find the category by question
    const targetCategory = categories.find(cat => cat.question === categoryQuestion);
    if (!targetCategory) return;

    // Convert uncategorized extraction to detailed extraction
    const newExtraction: DetailedExtraction = {
      id: extraction.id,
      value: extraction.value,
      confidence: extraction.confidence,
      source: extraction.source,
      businessImpact: `Categorized as "${categoryQuestion}" - ${extraction.value}`,
      timestamp: extraction.timestamp
    };

    // Add to target category
    setCategories(prev => prev.map(cat => 
      cat.id === targetCategory.id 
        ? { ...cat, extractions: [...cat.extractions, newExtraction] }
        : cat
    ));

    // Remove from uncategorized
    setUncategorizedExtractions(prev => prev.filter(e => e.id !== extractionId));
    
    // Show success notification
    toast.success(`Item categorized under "${categoryQuestion}"`);
  };

  // Handle creating a new category
  const handleCreateNewCategory = (extractionId?: string) => {
    if (!newCategoryName.trim()) return;

    const newCategory: ExtractionCategory = {
      id: `custom-${Date.now()}`,
      question: newCategoryName,
      importance: 'medium',
      completeness: 0,
      icon: <FileText className="w-4 h-4" />,
      extractions: []
    };

    // If we have a selected extraction, add it to the new category
    if (extractionId) {
      const extraction = uncategorizedExtractions.find(e => e.id === extractionId);
      if (extraction) {
        const newExtraction: DetailedExtraction = {
          id: extraction.id,
          value: extraction.value,
          confidence: extraction.confidence,
          source: extraction.source,
          businessImpact: `Categorized under new category "${newCategoryName}"`,
          timestamp: extraction.timestamp
        };

        newCategory.extractions = [newExtraction];
        newCategory.completeness = 100;

        // Remove from uncategorized
        setUncategorizedExtractions(prev => prev.filter(e => e.id !== extractionId));
      }
    }

    // Add new category
    setCategories(prev => [...prev, newCategory]);
    
    // Reset form
    setNewCategoryName('');
    setShowNewCategoryDialog(false);
    setSelectedExtractionForCategory(null);
    
    // Show success notification
    toast.success(`New category "${newCategoryName}" created!`);
  };

  // Handle opening new category dialog
  const handleOpenNewCategoryDialog = (extractionId?: string) => {
    setSelectedExtractionForCategory(extractionId || null);
    setShowNewCategoryDialog(true);
  };

  // Handle skipping all uncategorized items
  const handleSkipAll = () => {
    setUncategorizedExtractions([]);
  };

  // Handle marking discovery as complete
  const handleMarkComplete = () => {
    if (uncategorizedExtractions.length === 0) {
      setViewMode('overview');
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Interface Header */}
      <div className="bg-subtle-neutral border-b p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-heading-section text-primary">Guideline Extraction Interface</h1>
            <p className="text-caption">
              Split-screen PDF analysis with live categorization • 
              Navigate pages with arrows • Select text to categorize • Click categories to view details
            </p>
          </div>
          <Badge className="status-automated">
            <Brain className="w-3 h-3" />
            AI Extracting
          </Badge>
        </div>
      </div>

      {/* Split Screen Layout */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left Panel - PDF Viewer (40%) */}
        <div className="w-2/5 border-r bg-background flex flex-col">
          <PDFViewer
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onTextSelect={handleTextSelect}
          />
        </div>

        {/* Right Panel - Extraction Interface (60%) */}
        <div className="w-3/5 bg-background flex flex-col">
          <ExtractionPanel
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
            uncategorizedExtractions={uncategorizedExtractions}
            onAssignToCategory={handleAssignToCategory}
            onOpenNewCategoryDialog={handleOpenNewCategoryDialog}
            onSkipAll={handleSkipAll}
            onMarkComplete={handleMarkComplete}
          />
        </div>
      </div>

      {/* New Category Dialog */}
      <Dialog open={showNewCategoryDialog} onOpenChange={setShowNewCategoryDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Category</DialogTitle>
            <DialogDescription>
              Create a new category for organizing and classifying extracted information.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Question</Label>
              <Input
                id="category-name"
                placeholder="e.g., What about data security?"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newCategoryName.trim()) {
                    handleCreateNewCategory(selectedExtractionForCategory || undefined);
                  }
                }}
              />
            </div>
            {selectedExtractionForCategory && (
              <div className="text-caption text-muted-foreground p-3 bg-muted/30 rounded border-l-4 border-primary/20">
                This will categorize the selected extraction under your new category.
              </div>
            )}
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowNewCategoryDialog(false);
                setNewCategoryName('');
                setSelectedExtractionForCategory(null);
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={() => handleCreateNewCategory(selectedExtractionForCategory || undefined)}
              disabled={!newCategoryName.trim()}
              className="button-primary-sophisticated"
            >
              Create Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Toaster />
    </div>
  );
}