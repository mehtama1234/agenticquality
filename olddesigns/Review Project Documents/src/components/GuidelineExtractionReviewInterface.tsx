import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { FullHeightPDFViewer } from './FullHeightPDFViewer';
import { 
  FileText,
  ThumbsUp,
  ThumbsDown,
  Edit3,
  ChevronDown,
  ChevronRight,
  Plus,
  Download,
  Copy,
  Filter,
  Search,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  HelpCircle,
  Target,
  CheckCircle,
  AlertTriangle,
  Users,
  Clock,
  Tag,
  BookOpen,
  Eye,
  X,
  MoreHorizontal,
  ArrowRight
} from 'lucide-react';

// Types
interface ExtractionSource {
  page: number;
  quote: string;
  context: string;
  position?: { x: number; y: number; width: number; height: number };
}

interface Extraction {
  id: string;
  text: string;
  confidence: number;
  source: ExtractionSource;
  status: 'pending' | 'approved' | 'rejected' | 'modified';
  notes?: string;
  businessImpact?: string;
  modifiedText?: string;
}

interface ExtractionCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  priority: 'critical' | 'high' | 'medium';
  extractionCount: number;
  approvedCount: number;
  extractions: Extraction[];
  color: string;
}

interface OpenQuestion {
  id: string;
  question: string;
  context: string;
  relatedExtractionId?: string;
  category?: string;
  priority: 'critical' | 'high' | 'medium';
  assignedTo?: string;
  page?: number;
}

interface ExperimentalSettings {
  qualityScoring?: boolean;
  conflictDetection?: boolean;
  completenessAnalysis?: boolean;
  confidenceWorkflow?: boolean;
  smartClustering?: boolean;
  contextualExpansion?: boolean;
}

export function GuidelineExtractionReviewInterface({ 
  experimentalFeatures = {} 
}: { 
  experimentalFeatures?: ExperimentalSettings 
}) {
  const [activeTab, setActiveTab] = useState('extractions');
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  
  // CRITICAL: Traceability state management (from ComprehensivePDFAnalysisInterface)
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredExtraction, setHoveredExtraction] = useState<string | null>(null);
  const [selectedExtraction, setSelectedExtraction] = useState<string | null>(null);
  
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['quality', 'workflow']));
  const [selectedExtractions, setSelectedExtractions] = useState<Set<string>>(new Set());
  const [openQuestions, setOpenQuestions] = useState<OpenQuestion[]>([]);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportOptions, setExportOptions] = useState({
    approved: true,
    rejected: true,
    questions: true,
    notes: true,
    confidence: true,
    traceability: true
  });

  const pdfRef = useRef<HTMLDivElement>(null);
  const totalPages = 24;

  // Mock data for extraction categories
  const [categories, setCategories] = useState<ExtractionCategory[]>([
    {
      id: 'quality',
      name: 'Quality Requirements',
      icon: <Target className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 8,
      approvedCount: 3,
      color: 'var(--destructive)', // Critical red for quality requirements
      extractions: [
        {
          id: 'ext-1',
          text: 'Must achieve 95% accuracy for medical image classification',
          confidence: 94,
          source: {
            page: 3,
            quote: 'All medical image classification systems must maintain a minimum accuracy rate of 95% as measured by expert radiologist validation against ground truth annotations.',
            context: 'Section 3.2 Quality Standards for Medical Imaging Systems',
            position: { x: 50, y: 200, width: 400, height: 60 }
          },
          status: 'approved',
          businessImpact: 'Critical for diagnostic reliability and patient safety',
          notes: 'Approved - aligns with FDA requirements'
        },
        {
          id: 'ext-2',
          text: 'Sensitivity must exceed 92% for critical findings',
          confidence: 89,
          source: {
            page: 3,
            quote: 'For critical findings such as acute hemorrhage, pneumothorax, or mass lesions, the system sensitivity must exceed 92%.',
            context: 'Section 3.2.1 Critical Finding Detection',
            position: { x: 50, y: 300, width: 450, height: 40 }
          },
          status: 'pending',
          businessImpact: 'Essential for emergency case management'
        },
        {
          id: 'ext-3',
          text: 'Specificity threshold of 90% for all diagnostic categories',
          confidence: 86,
          source: {
            page: 4,
            quote: 'To minimize false positive rates and reduce unnecessary follow-up procedures, specificity must meet or exceed 90% across all diagnostic categories.',
            context: 'Section 3.3 Performance Thresholds',
            position: { x: 50, y: 180, width: 420, height: 50 }
          },
          status: 'pending',
          businessImpact: 'Reduces healthcare costs and patient anxiety'
        }
      ]
    },
    {
      id: 'workflow',
      name: 'Workflow Steps',
      icon: <ArrowRight className="w-4 h-4" />,
      priority: 'high',
      extractionCount: 5,
      approvedCount: 1,
      color: 'var(--primary)', // Primary blue for workflow processes
      extractions: [
        {
          id: 'ext-4',
          text: 'Emergency radiology reports must be completed within 2 hours',
          confidence: 91,
          source: {
            page: 7,
            quote: 'Emergency radiology reports shall be completed and reviewed within two (2) hours of image acquisition to ensure timely patient care decisions.',
            context: 'Section 4.1 Emergency Response Time Requirements',
            position: { x: 50, y: 220, width: 380, height: 45 }
          },
          status: 'approved',
          businessImpact: 'Critical for emergency department workflow'
        },
        {
          id: 'ext-5',
          text: 'Multi-annotator review required for complex cases',
          confidence: 78,
          source: {
            page: 12,
            quote: 'Complex diagnostic cases requiring multi-annotator review must achieve at least 85% inter-annotator agreement before finalization.',
            context: 'Section 5.3 Multi-Annotator Consensus Requirements',
            position: { x: 50, y: 160, width: 440, height: 55 }
          },
          status: 'pending',
          businessImpact: 'Ensures quality control through consensus validation'
        }
      ]
    },
    {
      id: 'compliance',
      name: 'Compliance & Constraints',
      icon: <CheckCircle className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 6,
      approvedCount: 2,
      color: 'var(--warning)', // Warning orange for regulatory compliance
      extractions: [
        {
          id: 'ext-7',
          text: 'HIPAA compliance required for all patient data handling',
          confidence: 98,
          source: {
            page: 9,
            quote: 'All patient data handling procedures must maintain strict HIPAA compliance with end-to-end encryption and audit trails.',
            context: 'Section 7.1 Regulatory Compliance Requirements',
            position: { x: 50, y: 190, width: 410, height: 50 }
          },
          status: 'approved',
          businessImpact: 'Legal requirement - avoid fines and maintain certifications'
        }
      ]
    },
    {
      id: 'ai-agents',
      name: 'AI Agent Requirements',
      icon: <Eye className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 12,
      approvedCount: 4,
      color: 'var(--insight)', // Insight purple for AI-specific requirements
      extractions: [
        {
          id: 'ext-8',
          text: 'Meta-Agentic Orchestration system with 8 specialized agents',
          confidence: 91,
          source: {
            page: 8,
            quote: 'The Meta-Agentic Orchestration system shall coordinate 8 specialized AI agents for autonomous learning workflows.',
            context: 'Section 4.3 AI Agent Architecture',
            position: { x: 50, y: 210, width: 430, height: 45 }
          },
          status: 'approved',
          businessImpact: 'Core system architecture for AI automation'
        }
      ]
    },
    {
      id: 'success-metrics',
      name: 'Success Metrics',
      icon: <Target className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 9,
      approvedCount: 3,
      color: 'var(--success)', // Success green for metrics and KPIs
      extractions: [
        {
          id: 'ext-9',
          text: '60% reduction in manual annotation time required',
          confidence: 89,
          source: {
            page: 10,
            quote: 'The system must demonstrate a minimum 60% reduction in manual annotation time with measurable ROI within 6 months.',
            context: 'Section 5.1 Performance Targets',
            position: { x: 50, y: 170, width: 420, height: 50 }
          },
          status: 'pending',
          businessImpact: 'Justify investment and prove business value'
        }
      ]
    },
    {
      id: 'tools-technology',
      name: 'Tools & Technology',
      icon: <Users className="w-4 h-4" />,
      priority: 'high',
      extractionCount: 7,
      approvedCount: 2,
      color: 'var(--info)', // Info blue for technical infrastructure
      extractions: [
        {
          id: 'ext-10',
          text: 'DICOM file format support with HL7 FHIR integration',
          confidence: 88,
          source: {
            page: 14,
            quote: 'System must support DICOM file formats with seamless HL7 FHIR integration for hospital information systems.',
            context: 'Section 6.2 Technical Integration Requirements',
            position: { x: 50, y: 200, width: 400, height: 45 }
          },
          status: 'approved',
          businessImpact: 'Essential for hospital system integration'
        }
      ]
    },
    {
      id: 'security-privacy',
      name: 'Security & Privacy',
      icon: <AlertTriangle className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 8,
      approvedCount: 3,
      color: 'var(--destructive)', // Destructive red for security concerns
      extractions: [
        {
          id: 'ext-11',
          text: 'End-to-end encryption required for all data transmission',
          confidence: 95,
          source: {
            page: 16,
            quote: 'All data transmission and storage must implement end-to-end encryption with AES-256 standards.',
            context: 'Section 8.1 Data Security Requirements',
            position: { x: 50, y: 180, width: 440, height: 50 }
          },
          status: 'approved',
          businessImpact: 'Critical for data protection and regulatory compliance'
        }
      ]
    },
    {
      id: 'uncategorized',
      name: 'Uncategorized',
      icon: <HelpCircle className="w-4 h-4" />,
      priority: 'medium',
      extractionCount: 4,
      approvedCount: 0,
      color: 'var(--muted-foreground)', // Muted gray for items needing categorization
      extractions: [
        {
          id: 'ext-6',
          text: 'Radiologists must complete 40-hour annual training program',
          confidence: 73,
          source: {
            page: 15,
            quote: 'All practicing radiologists must complete a minimum 40-hour annual continuing education program focused on AI-assisted diagnostic techniques.',
            context: 'Section 6.2 Training Requirements',
            position: { x: 50, y: 250, width: 390, height: 45 }
          },
          status: 'pending',
          businessImpact: 'Ensures staff competency with new AI tools'
        }
      ]
    }
  ]);

  // Mock initial open questions
  useEffect(() => {
    setOpenQuestions([
      {
        id: 'q-1',
        question: 'What accuracy threshold applies to emergency cases?',
        context: 'General 95% accuracy specified but emergency cases may have different requirements',
        relatedExtractionId: 'ext-1',
        category: 'Quality Requirements',
        priority: 'critical',
        page: 3
      },
      {
        id: 'q-2',
        question: 'How should inter-annotator disagreements be resolved?',
        context: '85% agreement threshold specified but resolution process unclear',
        relatedExtractionId: 'ext-5',
        category: 'Workflow Steps',
        priority: 'high',
        page: 12
      },
      {
        id: 'q-3',
        question: 'What constitutes "complex cases" for multi-annotator review?',
        context: 'Multi-annotator review mentioned but complexity criteria not defined',
        category: 'Workflow Steps',
        priority: 'medium',
        page: 12
      }
    ]);
  }, []);

  // Get all extractions across categories
  const allExtractions = categories.flatMap(cat => cat.extractions);
  const uncategorizedExtractions = categories.find(cat => cat.id === 'uncategorized')?.extractions || [];

  // Helper function to get category color for extraction
  const getCategoryColor = (extractionId: string) => {
    for (const category of categories) {
      if (category.extractions.some(ext => ext.id === extractionId)) {
        return category.color;
      }
    }
    return 'var(--muted-foreground)';
  };

  // Helper function to get category ID for extraction
  const getCategoryId = (extractionId: string) => {
    for (const category of categories) {
      if (category.extractions.some(ext => ext.id === extractionId)) {
        return category.id;
      }
    }
    return 'uncategorized';
  };

  // Statistics
  const stats = {
    total: allExtractions.length,
    approved: allExtractions.filter(ext => ext.status === 'approved').length,
    questions: openQuestions.length,
    uncategorized: uncategorizedExtractions.length
  };

  // PDF Navigation
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // CRITICAL: Enhanced jump to extraction with traceability (from ComprehensivePDFAnalysisInterface)
  const jumpToExtraction = (extraction: Extraction) => {
    setCurrentPage(extraction.source.page);
    setSelectedExtraction(extraction.id);
    
    // Scroll to highlight after a brief delay for page change
    setTimeout(() => {
      const element = document.getElementById(`trace-${extraction.id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Add pulse effect
        element.classList.add('highlight-extraction');
        setTimeout(() => element.classList.remove('highlight-extraction'), 2500);
      }
    }, 300);
    
    toast.success(`📍 Jumped to page ${extraction.source.page} • ${extraction.text.substring(0, 50)}...`, {
      duration: 3000,
      action: {
        label: 'Focus',
        onClick: () => {
          const element = document.getElementById(`trace-${extraction.id}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        },
      }
    });
  };

  // Extraction Actions
  const updateExtractionStatus = (extractionId: string, status: Extraction['status'], notes?: string, modifiedText?: string) => {
    setCategories(prev => prev.map(category => ({
      ...category,
      extractions: category.extractions.map(ext =>
        ext.id === extractionId 
          ? { ...ext, status, notes: notes || ext.notes, modifiedText }
          : ext
      ),
      approvedCount: category.extractions.filter(ext => 
        ext.id === extractionId ? status === 'approved' : ext.status === 'approved'
      ).length
    })));
    
    toast.success(`Extraction ${status}`);
  };

  const toggleCategoryExpansion = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'var(--confidence-high)';
    if (confidence >= 70) return 'var(--confidence-medium)';
    return 'var(--confidence-low)';
  };

  const getStatusColor = (status: Extraction['status']) => {
    switch (status) {
      case 'approved': return 'var(--success)';
      case 'rejected': return 'var(--destructive)';
      case 'modified': return 'var(--info)';
      default: return 'var(--warning)';
    }
  };

  // Add Question
  const addQuestion = (question: Omit<OpenQuestion, 'id'>) => {
    const newQuestion: OpenQuestion = {
      ...question,
      id: `q-${Date.now()}`
    };
    setOpenQuestions(prev => [...prev, newQuestion]);
    setShowAddQuestion(false);
    toast.success('Question added successfully');
  };

  // Export Functions
  const handleExport = () => {
    const exportData = {
      guideline: "Medical_Imaging_Standards_v2.1.pdf",
      timestamp: new Date().toISOString(),
      statistics: stats,
      categories: exportOptions.approved || exportOptions.rejected ? 
        categories.map(cat => ({
          ...cat,
          extractions: cat.extractions.filter(ext => 
            (exportOptions.approved && ext.status === 'approved') ||
            (exportOptions.rejected && ext.status === 'rejected') ||
            (ext.status !== 'approved' && ext.status !== 'rejected')
          )
        })) : [],
      openQuestions: exportOptions.questions ? openQuestions : [],
      metadata: {
        includeNotes: exportOptions.notes,
        includeConfidence: exportOptions.confidence,
        includeTraceability: exportOptions.traceability
      }
    };

    if (exportFormat === 'json') {
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `guideline-extraction-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
    
    toast.success(`Export started (${exportFormat.toUpperCase()})`);
  };

  const copyToClipboard = () => {
    const exportData = {
      guideline: "Medical_Imaging_Standards_v2.1.pdf",
      categories: categories.map(cat => ({
        name: cat.name,
        extractions: cat.extractions.filter(ext => ext.status === 'approved').map(ext => ({
          text: ext.text,
          confidence: ext.confidence,
          page: ext.source.page
        }))
      })),
      openQuestions: openQuestions.map(q => q.question)
    };
    
    navigator.clipboard.writeText(JSON.stringify(exportData, null, 2));
    toast.success('Copied to clipboard');
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Ultra-Compact Header */}
      <div className="flex-shrink-0 bg-background border-b border-border px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <FileText className="w-5 h-5 text-primary flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <h1 className="text-sm font-medium truncate">Medical_Imaging_Standards_v2.1.pdf</h1>
              <div className="flex items-center gap-4 mt-1">
                <Progress value={(stats.total - stats.uncategorized) / stats.total * 100} className="w-24 h-1.5" />
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>📊 {stats.total}</span>
                  <span>✅ {stats.approved}</span>
                  <span>❓ {stats.questions}</span>
                  <span>🔄 {stats.uncategorized}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Maximum Height */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        {/* Extraction Panel (Left 1/3) */}
        <div className="w-full lg:w-1/3 flex flex-col bg-background overflow-hidden border-r border-border">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="flex-shrink-0 px-3 py-2 border-b border-border bg-background">
              <div className="flex items-center justify-between mb-2">
                <TabsList className="grid w-full grid-cols-3 h-7">
                  <TabsTrigger value="extractions" className="text-xs h-5">Extractions</TabsTrigger>
                  <TabsTrigger value="questions" className="text-xs h-5">Questions ({openQuestions.length})</TabsTrigger>
                  <TabsTrigger value="export" className="text-xs h-5">Export</TabsTrigger>
                </TabsList>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-3 h-3" />
                  <Input
                    placeholder="Search extractions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-7 h-7 text-xs"
                  />
                </div>
                <Button variant="outline" size="sm" className="h-7 px-2">
                  <Filter className="w-3 h-3" />
                </Button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              <TabsContent value="extractions" className="h-full m-0">
                <ScrollArea className="h-full">
                  <div className="p-3 space-y-2">
                    {categories.map((category) => (
                      <Card 
                        key={category.id} 
                        className={`transition-all duration-300 ${
                          hoveredCategory === category.id ? 'shadow-md' : ''
                        }`}
                        onMouseEnter={() => setHoveredCategory(category.id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                      >
                        <CardHeader 
                          className="cursor-pointer pb-2 px-3 py-2"
                          onClick={() => toggleCategoryExpansion(category.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                                style={{ 
                                  backgroundColor: `${category.color}20`,
                                  color: category.color,
                                  border: `1px solid ${category.color}40`
                                }}
                              >
                                {category.icon}
                              </div>
                              <div className="min-w-0 flex-1">
                                <CardTitle className="text-xs flex items-center gap-2">
                                  <span className="truncate">{category.name}</span>
                                  <Badge 
                                    variant="outline" 
                                    style={{ 
                                      borderColor: category.color,
                                      color: category.color 
                                    }}
                                    className="text-xs h-4 px-1 flex-shrink-0"
                                  >
                                    {category.extractionCount}
                                  </Badge>
                                </CardTitle>
                                <p className="text-xs text-muted-foreground">
                                  {category.approvedCount} approved
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <Badge 
                                className={`text-xs h-4 px-1 ${
                                  category.priority === 'critical' ? 'bg-destructive text-destructive-foreground' :
                                  category.priority === 'high' ? 'bg-warning text-warning-foreground' :
                                  'bg-muted text-muted-foreground'
                                }`}
                              >
                                {category.priority}
                              </Badge>
                              {expandedCategories.has(category.id) ? (
                                <ChevronDown className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                              ) : (
                                <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                              )}
                            </div>
                          </div>
                        </CardHeader>

                        {expandedCategories.has(category.id) && (
                          <CardContent className="space-y-1 pt-0 px-3 pb-3">
                            {category.extractions.map((extraction) => (
                              <div 
                                key={extraction.id}
                                className={`p-2 rounded border transition-all duration-300 cursor-pointer hover:shadow-sm ${
                                  selectedExtraction === extraction.id ? 'ring-2 ring-primary' : ''
                                } ${
                                  hoveredExtraction === extraction.id ? 'bg-muted/50' : ''
                                }`}
                                onClick={() => jumpToExtraction(extraction)}
                                onMouseEnter={() => setHoveredExtraction(extraction.id)}
                                onMouseLeave={() => setHoveredExtraction(null)}
                                style={{
                                  borderLeft: `3px solid ${getCategoryColor(extraction.id)}`,
                                  backgroundColor: selectedExtraction === extraction.id ? 
                                    `${getCategoryColor(extraction.id)}10` : undefined
                                }}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <Badge 
                                    className="text-xs h-4 px-1"
                                    style={{ 
                                      backgroundColor: getStatusColor(extraction.status),
                                      color: 'white'
                                    }}
                                  >
                                    {extraction.status}
                                  </Badge>
                                  <div className="flex items-center gap-1">
                                    <Badge 
                                      variant="outline" 
                                      className="text-xs h-4 px-1"
                                      style={{ color: getConfidenceColor(extraction.confidence) }}
                                    >
                                      {extraction.confidence}%
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                      p.{extraction.source.page}
                                    </span>
                                  </div>
                                </div>
                                <p className="text-xs leading-relaxed text-foreground mb-2">
                                  {extraction.text}
                                </p>
                                {extraction.businessImpact && (
                                  <p className="text-xs text-muted-foreground italic">
                                    💼 {extraction.businessImpact}
                                  </p>
                                )}
                                <div className="flex gap-1 mt-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      updateExtractionStatus(extraction.id, 'approved');
                                    }}
                                    className="h-6 px-2 text-xs"
                                  >
                                    <ThumbsUp className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      updateExtractionStatus(extraction.id, 'rejected');
                                    }}
                                    className="h-6 px-2 text-xs"
                                  >
                                    <ThumbsDown className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // Could open edit dialog
                                    }}
                                    className="h-6 px-2 text-xs"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="questions" className="h-full m-0">
                <ScrollArea className="h-full">
                  <div className="p-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium">Open Questions</h3>
                      <Button
                        size="sm"
                        onClick={() => setShowAddQuestion(true)}
                        className="h-7 px-3 text-xs"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </div>
                    
                    {openQuestions.map((question) => (
                      <Card key={question.id} className="p-3">
                        <div className="flex items-start justify-between mb-2">
                          <Badge 
                            className={`text-xs h-4 px-1 ${
                              question.priority === 'critical' ? 'bg-destructive text-destructive-foreground' :
                              question.priority === 'high' ? 'bg-warning text-warning-foreground' :
                              'bg-muted text-muted-foreground'
                            }`}
                          >
                            {question.priority}
                          </Badge>
                          {question.page && (
                            <span className="text-xs text-muted-foreground">p.{question.page}</span>
                          )}
                        </div>
                        <h4 className="text-sm font-medium mb-1">{question.question}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{question.context}</p>
                        {question.category && (
                          <Badge variant="outline" className="text-xs h-4 px-1">
                            {question.category}
                          </Badge>
                        )}
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="export" className="h-full m-0">
                <ScrollArea className="h-full">
                  <div className="p-3 space-y-4">
                    <div>
                      <h3 className="text-sm font-medium mb-3">Export Options</h3>
                      
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={exportOptions.approved}
                            onChange={(e) => setExportOptions(prev => ({
                              ...prev,
                              approved: e.target.checked
                            }))}
                            className="w-3 h-3"
                          />
                          Include approved extractions
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={exportOptions.rejected}
                            onChange={(e) => setExportOptions(prev => ({
                              ...prev,
                              rejected: e.target.checked
                            }))}
                            className="w-3 h-3"
                          />
                          Include rejected extractions
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={exportOptions.questions}
                            onChange={(e) => setExportOptions(prev => ({
                              ...prev,
                              questions: e.target.checked
                            }))}
                            className="w-3 h-3"
                          />
                          Include open questions
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={exportOptions.confidence}
                            onChange={(e) => setExportOptions(prev => ({
                              ...prev,
                              confidence: e.target.checked
                            }))}
                            className="w-3 h-3"
                          />
                          Include confidence scores
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={exportOptions.traceability}
                            onChange={(e) => setExportOptions(prev => ({
                              ...prev,
                              traceability: e.target.checked
                            }))}
                            className="w-3 h-3"
                          />
                          Include source traceability
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium block mb-2">Format</label>
                      <Select value={exportFormat} onValueChange={setExportFormat}>
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="json">JSON</SelectItem>
                          <SelectItem value="pdf">PDF Report</SelectItem>
                          <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={handleExport}
                        className="flex-1 h-8 text-xs"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Export
                      </Button>
                      <Button
                        variant="outline"
                        onClick={copyToClipboard}
                        className="h-8 px-3 text-xs"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* PDF Viewer Panel (Right 2/3) - FIXED LAYOUT */}
        <FullHeightPDFViewer
          currentPage={currentPage}
          totalPages={totalPages}
          zoom={zoom}
          onPageChange={goToPage}
          onZoomChange={setZoom}
          selectedExtraction={selectedExtraction}
          hoveredExtraction={hoveredExtraction}
          pdfRef={pdfRef}
        />
      </div>
    </div>
  );
}