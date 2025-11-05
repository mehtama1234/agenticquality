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
  ArrowRight,
  Brain,
  Activity,
  TrendingUp,
  Link,
  Settings,
  Shield,
  DollarSign,
  Lock,
  Workflow,
  TreePine,
  PenTool,
  Ruler,
  GraduationCap,
  Network,
  Database,
  CheckCircle2,
  RefreshCw,
  Zap
} from 'lucide-react';

// Types
interface ExtractionSource {
  page: number;
  quote: string;
  context: string;
  position: { x: number; y: number; width: number; height: number };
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
  isTraceHighlighted: boolean;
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
  isActive: boolean;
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

export function GuidelineExtractionReviewInterfaceV2({ 
  experimentalFeatures = {} 
}: { 
  experimentalFeatures?: ExperimentalSettings 
}) {
  const [activeTab, setActiveTab] = useState('extractions');
  const [currentPage, setCurrentPage] = useState(3); // Start with page 3 which has extractions
  const [zoom, setZoom] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  
  // CRITICAL: Traceability state management
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredExtraction, setHoveredExtraction] = useState<string | null>(null);
  const [selectedExtraction, setSelectedExtraction] = useState<string | null>(null);
  const [showTraceLines, setShowTraceLines] = useState(true);
  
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

  // Mock data - organized by categories with proper traceability data
  const [categories, setCategories] = useState<ExtractionCategory[]>([
    {
      id: 'quality',
      name: 'Quality Requirements',
      icon: <Target className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 3,
      approvedCount: 1,
      color: 'var(--destructive)',
      isActive: false,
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
          notes: 'Approved - aligns with FDA requirements',
          isTraceHighlighted: false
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
          businessImpact: 'Essential for emergency case management',
          isTraceHighlighted: false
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
          businessImpact: 'Reduces healthcare costs and patient anxiety',
          isTraceHighlighted: false
        }
      ]
    },
    {
      id: 'workflow',
      name: 'Workflow Steps',
      icon: <ArrowRight className="w-4 h-4" />,
      priority: 'high',
      extractionCount: 2,
      approvedCount: 1,
      color: 'var(--primary)',
      isActive: false,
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
          businessImpact: 'Critical for emergency department workflow',
          isTraceHighlighted: false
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
          businessImpact: 'Ensures quality control through consensus validation',
          isTraceHighlighted: false
        }
      ]
    },
    {
      id: 'compliance',
      name: 'Compliance & Constraints',
      icon: <Shield className="w-4 h-4" />,
      priority: 'critical',
      extractionCount: 1,
      approvedCount: 1,
      color: 'var(--warning)',
      isActive: false,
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
          businessImpact: 'Legal requirement - avoid fines and maintain certifications',
          isTraceHighlighted: false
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
      }
    ]);
  }, []);

  // Get all extractions across categories
  const allExtractions = categories.flatMap(cat => cat.extractions);

  // Statistics
  const stats = {
    total: allExtractions.length,
    approved: allExtractions.filter(ext => ext.status === 'approved').length,
    questions: openQuestions.length,
    uncategorized: 0
  };

  // CRITICAL: Enhanced category hover with bidirectional highlighting
  const handleCategoryHover = (categoryId: string | null) => {
    setHoveredCategory(categoryId);
    
    // Update categories to show active state
    setCategories(prev => prev.map(cat => ({
      ...cat,
      isActive: cat.id === categoryId,
      extractions: cat.extractions.map(ext => ({
        ...ext,
        isTraceHighlighted: categoryId ? cat.id === categoryId : false
      }))
    })));

    // Show toast notification
    if (categoryId) {
      const category = categories.find(cat => cat.id === categoryId);
      if (category) {
        toast.info(`🎯 Highlighting "${category.name}" extractions in PDF`, { duration: 2000 });
      }
    }
  };

  // CRITICAL: Enhanced extraction hover with category sync
  const handleExtractionHover = (extractionId: string | null) => {
    setHoveredExtraction(extractionId);
    
    if (extractionId) {
      const extraction = allExtractions.find(ext => ext.id === extractionId);
      if (extraction) {
        // Highlight the parent category
        setCategories(prev => prev.map(cat => ({
          ...cat,
          isActive: cat.extractions.some(ext => ext.id === extractionId)
        })));

        // Show context toast
        toast.info(`🔍 Page ${extraction.source.page} • ${extraction.confidence}% confidence • Click to jump to source`, { 
          duration: 1500 
        });
      }
    } else {
      // Clear category highlights
      setCategories(prev => prev.map(cat => ({ ...cat, isActive: false })));
    }
  };

  // CRITICAL: Enhanced jump to extraction with traceability
  const jumpToExtraction = (extraction: Extraction) => {
    setCurrentPage(extraction.source.page);
    setSelectedExtraction(extraction.id);
    
    // Clear all trace highlights first
    setCategories(prev => prev.map(cat => ({
      ...cat,
      extractions: cat.extractions.map(ext => ({
        ...ext,
        isTraceHighlighted: false
      }))
    })));

    // Set the selected extraction as highlighted
    setTimeout(() => {
      setCategories(prev => prev.map(cat => ({
        ...cat,
        extractions: cat.extractions.map(ext => ({
          ...ext,
          isTraceHighlighted: ext.id === extraction.id
        }))
      })));

      // Scroll to the highlighted element in PDF
      const element = document.getElementById(`trace-${extraction.id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('highlight-extraction');
        setTimeout(() => element.classList.remove('highlight-extraction'), 2500);
      }
    }, 300);
    
    toast.success(`📍 Jumped to page ${extraction.source.page} • "${extraction.text.substring(0, 50)}..."`, {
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

  // PDF Navigation
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Helper function to get category color for extraction
  const getCategoryColor = (extractionId: string) => {
    for (const category of categories) {
      if (category.extractions.some(ext => ext.id === extractionId)) {
        return category.color;
      }
    }
    return 'var(--muted-foreground)';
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

  // CRITICAL: Render traceable annotations on PDF with TEXT HIGHLIGHTING
  const renderTraceableText = (pageContent: string) => {
    const extractionsOnPage = allExtractions.filter(ext => ext.source.page === currentPage);
    
    if (extractionsOnPage.length === 0) {
      return <div className="prose prose-sm max-w-none leading-relaxed user-select-text">{pageContent}</div>;
    }

    // Parse the text and apply highlighting
    let highlightedContent = pageContent;
    
    extractionsOnPage.forEach((extraction) => {
      const isHighlighted = extraction.isTraceHighlighted || selectedExtraction === extraction.id;
      const categoryColor = getCategoryColor(extraction.id);
      
      if (isHighlighted) {
        // Create a highlighted version of the source quote
        const highlightedText = `<span 
          id="trace-${extraction.id}"
          class="pdf-highlighted-text highlight-extraction" 
          style="background-color: ${categoryColor}40; border: 1px solid ${categoryColor}; cursor: pointer; padding: 0.125rem 0.25rem; border-radius: 0.125rem; transition: all 300ms ease;"
          data-extraction-id="${extraction.id}"
        >${extraction.source.quote}</span>`;
        
        // Replace the quote in the content
        highlightedContent = highlightedContent.replace(
          extraction.source.quote,
          highlightedText
        );
      }
    });

    return (
      <div 
        className="prose prose-sm max-w-none leading-relaxed user-select-text"
        dangerouslySetInnerHTML={{ __html: highlightedContent }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          const extractionId = target.getAttribute('data-extraction-id');
          if (extractionId) {
            const extraction = allExtractions.find(ext => ext.id === extractionId);
            if (extraction) {
              jumpToExtraction(extraction);
            }
          }
        }}
      />
    );
  };

  // Mock PDF content
  const renderMockPDFPage = (pageNumber: number) => {
    let pageContent = '';
    
    if (pageNumber === 3) {
      pageContent = `
        <h2 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 1rem;">
          Section 3.2 Quality Standards for Medical Imaging Systems
        </h2>
        
        <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
          Medical imaging AI systems represent a critical component of modern healthcare infrastructure, 
          requiring rigorous standards to ensure patient safety and diagnostic accuracy.
        </p>

        <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
          All medical image classification systems must maintain a minimum accuracy rate of 95% as measured by expert radiologist validation against ground truth annotations.
        </p>

        <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
          For critical findings such as acute hemorrhage, pneumothorax, or mass lesions, the system sensitivity must exceed 92%.
        </p>

        <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
          The implementation of these standards requires careful consideration of both technical 
          capabilities and clinical workflows to ensure seamless integration into existing 
          healthcare systems.
        </p>
      `;
    } else {
      const sections = {
        1: "Executive Summary",
        2: "System Overview", 
        4: "Section 3.3 Performance Thresholds",
        7: "Section 4.1 Emergency Response Time Requirements",
        9: "Section 7.1 Regulatory Compliance Requirements",
        12: "Section 5.3 Multi-Annotator Consensus Requirements"
      };
      
      const sectionTitle = sections[pageNumber as keyof typeof sections] || `Section ${pageNumber - 10}.${pageNumber % 5} Additional Requirements`;
      
      pageContent = `
        <h2 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 1rem;">
          ${sectionTitle}
        </h2>
        
        <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
          This section contains important information about medical imaging standards and requirements.
          Please refer to the specific extraction panels on the left to see detailed requirements 
          extracted from this document.
        </p>

        <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
          Hover over categories or click on extractions to see the precise source locations 
          highlighted in this document with full traceability.
        </p>
      `;
      
      // Add specific content for pages with extractions
      if (pageNumber === 4) {
        pageContent += `
          <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
            To minimize false positive rates and reduce unnecessary follow-up procedures, specificity must meet or exceed 90% across all diagnostic categories.
          </p>
        `;
      }
      
      if (pageNumber === 7) {
        pageContent += `
          <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
            Emergency radiology reports shall be completed and reviewed within two (2) hours of image acquisition to ensure timely patient care decisions.
          </p>
        `;
      }
      
      if (pageNumber === 9) {
        pageContent += `
          <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
            All patient data handling procedures must maintain strict HIPAA compliance with end-to-end encryption and audit trails.
          </p>
        `;
      }
      
      if (pageNumber === 12) {
        pageContent += `
          <p style="margin-bottom: 1rem; color: #374151; line-height: 1.625;">
            Complex diagnostic cases requiring multi-annotator review must achieve at least 85% inter-annotator agreement before finalization.
          </p>
        `;
      }
    }

    return (
      <div 
        className="p-8 relative h-full w-full flex flex-col"
        style={{ minHeight: '100%' }}
      >
        {/* Page Header */}
        <div className="text-center mb-6 flex-shrink-0">
          <h1 className="text-xl font-bold text-gray-800 mb-2">
            Medical Imaging Standards v2.1
          </h1>
          <div className="h-0.5 bg-gray-300 mb-4"></div>
        </div>

        {/* Page Content with Text Highlighting */}
        <div className="flex-1">
          {renderTraceableText(pageContent)}
        </div>

        {/* Page Footer */}
        <div className="flex justify-between items-center pt-6 mt-auto text-xs text-gray-500 border-t border-gray-200 flex-shrink-0">
          <span>Medical Imaging Standards v2.1</span>
          <span className="font-medium">Page {pageNumber} of {totalPages}</span>
          <span>Confidential</span>
        </div>
      </div>
    );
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
                <Progress value={(stats.total - 0) / stats.total * 100} className="w-24 h-1.5" />
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>📊 {stats.total}</span>
                  <span>✅ {stats.approved}</span>
                  <span>❓ {stats.questions}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTraceLines(!showTraceLines)}
              className={`h-7 px-3 text-xs ${showTraceLines ? 'bg-primary-subtle' : ''}`}
            >
              <Link className="w-3 h-3 mr-1" />
              {showTraceLines ? 'Hide' : 'Show'} Traces
            </Button>
            <Badge className="status-automated text-xs">
              <Brain className="w-3 h-3 mr-1" />
              AI Active
            </Badge>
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
                <TabsList className="grid w-full grid-cols-2 h-7">
                  <TabsTrigger value="extractions" className="text-xs h-5">Extractions</TabsTrigger>
                  <TabsTrigger value="questions" className="text-xs h-5">Questions ({openQuestions.length})</TabsTrigger>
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
                          category.isActive ? 'shadow-md ring-2 ring-primary' : ''
                        } ${
                          hoveredCategory === category.id ? 'shadow-lg transform scale-[1.02]' : ''
                        }`}
                        onMouseEnter={() => handleCategoryHover(category.id)}
                        onMouseLeave={() => handleCategoryHover(null)}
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
                                } ${
                                  extraction.isTraceHighlighted ? 'ring-2 ring-opacity-50 shadow-md' : ''
                                }`}
                                onClick={() => jumpToExtraction(extraction)}
                                onMouseEnter={() => handleExtractionHover(extraction.id)}
                                onMouseLeave={() => handleExtractionHover(null)}
                                style={{
                                  borderLeft: `3px solid ${category.color}`,
                                  backgroundColor: selectedExtraction === extraction.id || extraction.isTraceHighlighted ? 
                                    `${category.color}10` : undefined,
                                  ringColor: extraction.isTraceHighlighted ? category.color : undefined
                                }}
                              >
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium mb-1 leading-tight">
                                      {extraction.text}
                                    </p>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <span>Page {extraction.source.page}</span>
                                      <span>•</span>
                                      <span 
                                        className="font-medium"
                                        style={{ color: getConfidenceColor(extraction.confidence) }}
                                      >
                                        {extraction.confidence}% confidence
                                      </span>
                                    </div>
                                  </div>
                                  <Badge 
                                    variant="outline" 
                                    className="text-xs h-5 px-2 ml-2 flex-shrink-0"
                                    style={{ 
                                      backgroundColor: `${getStatusColor(extraction.status)}10`,
                                      borderColor: getStatusColor(extraction.status),
                                      color: getStatusColor(extraction.status)
                                    }}
                                  >
                                    {extraction.status}
                                  </Badge>
                                </div>

                                {extraction.businessImpact && (
                                  <p className="text-2xs text-muted-foreground italic mb-2">
                                    💼 {extraction.businessImpact}
                                  </p>
                                )}

                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1">
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateExtractionStatus(extraction.id, 'approved');
                                      }}
                                      className="h-6 w-6 p-0 hover:bg-success/10 hover:text-success"
                                    >
                                      <ThumbsUp className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateExtractionStatus(extraction.id, 'rejected');
                                      }}
                                      className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive"
                                    >
                                      <ThumbsDown className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        // Handle edit functionality
                                      }}
                                      className="h-6 w-6 p-0 hover:bg-primary/10 hover:text-primary"
                                    >
                                      <Edit3 className="w-3 h-3" />
                                    </Button>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      jumpToExtraction(extraction);
                                    }}
                                    className="h-6 px-2 text-xs"
                                  >
                                    Jump to Page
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
                        Add Question
                      </Button>
                    </div>

                    {openQuestions.map((question) => (
                      <Card key={question.id} className="border-l-4 border-l-warning">
                        <CardContent className="p-3">
                          <div className="flex items-start justify-between mb-2">
                            <Badge 
                              className={`text-xs h-5 px-2 ${
                                question.priority === 'critical' ? 'bg-destructive text-destructive-foreground' :
                                question.priority === 'high' ? 'bg-warning text-warning-foreground' :
                                'bg-muted text-muted-foreground'
                              }`}
                            >
                              {question.priority}
                            </Badge>
                            {question.page && (
                              <span className="text-xs text-muted-foreground">Page {question.page}</span>
                            )}
                          </div>
                          <h4 className="text-sm font-medium mb-2">{question.question}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{question.context}</p>
                          {question.category && (
                            <Badge variant="outline" className="text-xs">
                              {question.category}
                            </Badge>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* PDF Viewer Panel (Right 2/3) - RESTORED WITH TRACEABILITY! */}
        <div className="w-full lg:w-2/3 flex flex-col bg-background overflow-hidden">
          {/* PDF Navigation Header */}
          <div className="flex-shrink-0 px-4 py-2 border-b border-border bg-background">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="h-7 px-2"
                >
                  <ChevronLeft className="w-3 h-3" />
                </Button>
                <span className="text-xs text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="h-7 px-2"
                >
                  <ChevronRightIcon className="w-3 h-3" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setZoom(Math.max(50, zoom - 25))}
                  className="h-7 px-2"
                >
                  <ZoomOut className="w-3 h-3" />
                </Button>
                <span className="text-xs text-muted-foreground w-12 text-center">
                  {zoom}%
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setZoom(Math.min(200, zoom + 25))}
                  className="h-7 px-2"
                >
                  <ZoomIn className="w-3 h-3" />
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  {allExtractions.filter(ext => ext.source.page === currentPage).length} extractions
                </Badge>
                <Badge className="status-completed text-xs">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Analysis Complete
                </Badge>
              </div>
            </div>
          </div>

          {/* PDF Viewer with Traceability */}
          <div className="flex-1 min-h-0 overflow-auto bg-gray-100 p-4 relative">
            <div className="mx-auto max-w-4xl">
              <Card 
                ref={pdfRef}
                className="bg-white mx-auto shadow-xl relative"
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'center top',
                  width: '8.5in',
                  minHeight: '11in',
                  padding: '1in'
                }}
              >
                {renderMockPDFPage(currentPage)}
              </Card>
            </div>
          </div>

          {/* Status Bar */}
          <div className="flex-shrink-0 bg-background border-t border-border p-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span>Page {currentPage} of {totalPages}</span>
                <span>•</span>
                <span>{allExtractions.filter(ext => ext.source.page === currentPage).length} extractions on this page</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Traceability: {showTraceLines ? 'ON' : 'OFF'}</span>
                <span>•</span>
                <span>{zoom}% zoom</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}