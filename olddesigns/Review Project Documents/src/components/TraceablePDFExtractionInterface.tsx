import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './ui/sonner';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  FileText,
  CheckCircle2,
  Brain,
  Target,
  AlertTriangle,
  Plus,
  Activity,
  TrendingUp,
  Link,
  Eye,
  ArrowRight,
  Zap,
  Settings,
  Users
} from 'lucide-react';

interface TextSelection {
  text: string;
  page: number;
  startOffset: number;
  endOffset: number;
  position: { x: number; y: number; width: number; height: number };
}

interface ExtractionItem {
  id: string;
  categoryId: string;
  text: string;
  confidence: number;
  page: number;
  position: { x: number; y: number; width: number; height: number };
  sourceQuote: string;
  businessImpact: string;
  isTraceHighlighted: boolean;
}

interface ExtractionCategory {
  id: string;
  question: string;
  icon: React.ReactNode;
  description: string;
  extractionCount: number;
  avgConfidence: number;
  isActive: boolean;
  hasNewExtractions: boolean;
}

// Mock data with traceability information
const mockCategories: ExtractionCategory[] = [
  {
    id: 'goal',
    question: "What's the Goal?",
    icon: <Target className="w-4 h-4" />,
    description: 'Objectives and outcomes',
    extractionCount: 8,
    avgConfidence: 94,
    isActive: false,
    hasNewExtractions: true
  },
  {
    id: 'process',
    question: "How Do We Do It?",
    icon: <Activity className="w-4 h-4" />,
    description: 'Procedures and workflows',
    extractionCount: 12,
    avgConfidence: 91,
    isActive: false,
    hasNewExtractions: false
  },
  {
    id: 'tools',
    question: "What Tools Do We Need?",
    icon: <Settings className="w-4 h-4" />,
    description: 'Required resources',
    extractionCount: 6,
    avgConfidence: 88,
    isActive: false,
    hasNewExtractions: false
  },
  {
    id: 'roles',
    question: "Who Does the Work?",
    icon: <Users className="w-4 h-4" />,
    description: 'Responsibilities and roles',
    extractionCount: 7,
    avgConfidence: 92,
    isActive: false,
    hasNewExtractions: true
  },
  {
    id: 'quality',
    question: "How Fast & How Good?",
    icon: <TrendingUp className="w-4 h-4" />,
    description: 'Performance metrics',
    extractionCount: 9,
    avgConfidence: 96,
    isActive: false,
    hasNewExtractions: false
  },
  {
    id: 'exceptions',
    question: "What If Something's Different?",
    icon: <AlertTriangle className="w-4 h-4" />,
    description: 'Edge cases and exceptions',
    extractionCount: 5,
    avgConfidence: 87,
    isActive: false,
    hasNewExtractions: true
  }
];

const mockExtractions: ExtractionItem[] = [
  {
    id: 'ext-1',
    categoryId: 'goal',
    text: '95% accuracy threshold required',
    confidence: 94,
    page: 1,
    position: { x: 120, y: 280, width: 180, height: 20 },
    sourceQuote: 'All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability',
    businessImpact: 'Critical for patient safety and regulatory compliance',
    isTraceHighlighted: false
  },
  {
    id: 'ext-2',
    categoryId: 'process',
    text: 'Double-blind validation required',
    confidence: 91,
    page: 2,
    position: { x: 80, y: 450, width: 200, height: 20 },
    sourceQuote: 'Critical diagnoses require independent validation by two board-certified radiologists',
    businessImpact: 'Ensures quality control and reduces diagnostic errors',
    isTraceHighlighted: false
  },
  {
    id: 'ext-3',
    categoryId: 'quality',
    text: '4-hour turnaround time',
    confidence: 96,
    page: 2,
    position: { x: 150, y: 320, width: 150, height: 20 },
    sourceQuote: 'Quality checks must be completed within 4-hour turnaround time for critical cases',
    businessImpact: 'Meets clinical workflow requirements for urgent cases',
    isTraceHighlighted: false
  },
  {
    id: 'ext-4',
    categoryId: 'roles',
    text: 'Board-certified radiologists',
    confidence: 92,
    page: 2,
    position: { x: 180, y: 180, width: 180, height: 20 },
    sourceQuote: 'Board-certified radiologists must perform final validation for all critical diagnoses',
    businessImpact: 'Ensures expert-level quality control',
    isTraceHighlighted: false
  },
  {
    id: 'ext-5',
    categoryId: 'exceptions',
    text: 'Confidence below 80% requires escalation',
    confidence: 87,
    page: 3,
    position: { x: 100, y: 250, width: 220, height: 20 },
    sourceQuote: 'Complex cases should be flagged for senior review when confidence levels fall below 80%',
    businessImpact: 'Prevents low-confidence decisions from affecting patient care',
    isTraceHighlighted: false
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

export function TraceablePDFExtractionInterface() {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [categories, setCategories] = useState(mockCategories);
  const [extractions, setExtractions] = useState(mockExtractions);
  const [hoveredExtraction, setHoveredExtraction] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [selectedExtraction, setSelectedExtraction] = useState<string | null>(null);
  const [showTraceLines, setShowTraceLines] = useState(true);

  const pageRef = useRef<HTMLDivElement>(null);
  const totalPages = 3;

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));

  const handleCategoryHover = (categoryId: string | null) => {
    setHoveredCategory(categoryId);
    // Highlight all extractions in this category
    setExtractions(prev => prev.map(ext => ({
      ...ext,
      isTraceHighlighted: categoryId ? ext.categoryId === categoryId : false
    })));
  };

  const handleExtractionHover = (extractionId: string | null) => {
    setHoveredExtraction(extractionId);
    // Find the extraction and highlight its category
    if (extractionId) {
      const extraction = extractions.find(ext => ext.id === extractionId);
      if (extraction) {
        setCategories(prev => prev.map(cat => ({
          ...cat,
          isActive: cat.id === extraction.categoryId
        })));
      }
    } else {
      setCategories(prev => prev.map(cat => ({ ...cat, isActive: false })));
    }
  };

  const handleExtractionClick = (extractionId: string) => {
    const extraction = extractions.find(ext => ext.id === extractionId);
    if (extraction) {
      setCurrentPage(extraction.page);
      setSelectedExtraction(extractionId);
      toast.success(`Jumped to page ${extraction.page}`);
    }
  };

  const getCategoryColor = (categoryId: string) => {
    const colors = {
      'goal': 'var(--confidence-high)',
      'process': 'var(--info)',
      'tools': 'var(--warning)',
      'roles': 'var(--insight)',
      'quality': 'var(--chart-1)',
      'exceptions': 'var(--destructive)'
    };
    return colors[categoryId as keyof typeof colors] || 'var(--primary)';
  };

  const renderTraceableAnnotations = () => {
    return extractions
      .filter(ext => ext.page === currentPage)
      .map(extraction => (
        <div key={extraction.id}>
          {/* Annotation highlight on PDF */}
          <div
            className={`absolute pointer-events-none transition-all duration-300 ${
              extraction.isTraceHighlighted || selectedExtraction === extraction.id
                ? 'ring-2 ring-offset-2 ring-offset-background' 
                : ''
            }`}
            style={{
              left: extraction.position.x,
              top: extraction.position.y,
              width: extraction.position.width,
              height: extraction.position.height,
              backgroundColor: `${getCategoryColor(extraction.categoryId)}20`,
              border: `2px solid ${getCategoryColor(extraction.categoryId)}`,
              borderRadius: '4px',
              ringColor: getCategoryColor(extraction.categoryId)
            }}
          >
            {/* Category badge */}
            <div 
              className="absolute -top-6 left-0 text-2xs px-2 py-1 rounded text-white pointer-events-auto cursor-pointer z-10"
              style={{ backgroundColor: getCategoryColor(extraction.categoryId) }}
              onClick={() => handleExtractionClick(extraction.id)}
            >
              {categories.find(cat => cat.id === extraction.categoryId)?.question.split(' ')[0]}
            </div>
          </div>

          {/* Trace line from PDF to category (when appropriate) */}
          {showTraceLines && extraction.isTraceHighlighted && (
            <svg
              className="absolute inset-0 pointer-events-none z-20"
              style={{ width: '100%', height: '100%' }}
            >
              <defs>
                <marker
                  id={`arrowhead-${extraction.id}`}
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon
                    points="0 0, 10 3.5, 0 7"
                    fill={getCategoryColor(extraction.categoryId)}
                  />
                </marker>
              </defs>
              <path
                d={`M ${extraction.position.x - 50} ${extraction.position.y + 10} 
                   Q ${extraction.position.x - 100} ${extraction.position.y + 10} 
                   ${extraction.position.x - 150} ${extraction.position.y + 10}`}
                stroke={getCategoryColor(extraction.categoryId)}
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
                markerEnd={`url(#arrowhead-${extraction.id})`}
                className="animate-pulse"
              />
            </svg>
          )}
        </div>
      ));
  };

  const currentPageContent = mockPDFPages.find(page => page.pageNumber === currentPage);

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Left Panel - Extraction Categories */}
      <div className="w-96 bg-background-subtle border-r border-border flex flex-col">
        {/* Categories Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading-subsection text-primary">Smart Extraction</h2>
            <div className="flex items-center gap-2">
              <Badge className="status-automated">
                <Brain className="w-3 h-3" />
                AI Active
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowTraceLines(!showTraceLines)}
                className={showTraceLines ? 'bg-primary-subtle' : ''}
              >
                <Link className="w-3 h-3 mr-1" />
                Trace
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-caption">
              <span>Total Extractions</span>
              <span className="metric-primary text-lg">47</span>
            </div>
            <div className="flex items-center justify-between text-caption">
              <span>Avg Confidence</span>
              <span className="text-confidence-high font-medium">92%</span>
            </div>
            <Progress value={85} className="h-2" />
          </div>
        </div>

        {/* Categories List */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-3">
            {categories.map((category) => (
              <Card
                key={category.id}
                className={`card-sophisticated p-4 cursor-pointer transition-all duration-300 ${
                  category.isActive ? 'ring-2 border-primary bg-primary-subtle' : ''
                } ${
                  hoveredCategory === category.id ? 'shadow-lg transform scale-[1.02]' : ''
                }`}
                onMouseEnter={() => handleCategoryHover(category.id)}
                onMouseLeave={() => handleCategoryHover(null)}
                style={{
                  borderLeft: `4px solid ${getCategoryColor(category.id)}`
                }}
              >
                <div className="space-y-3">
                  {/* Category Header */}
                  <div className="flex items-start gap-3">
                    <div 
                      className="icon-container icon-container-md"
                      style={{
                        backgroundColor: `${getCategoryColor(category.id)}20`,
                        color: getCategoryColor(category.id),
                        border: `1px solid ${getCategoryColor(category.id)}`
                      }}
                    >
                      {category.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-label font-medium mb-1">{category.question}</h3>
                      <p className="text-caption text-muted-foreground">{category.description}</p>
                    </div>
                    {category.hasNewExtractions && (
                      <div className="w-2 h-2 bg-confidence-high rounded-full animate-pulse" />
                    )}
                  </div>

                  {/* Category Stats */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-metric-small font-semibold">{category.extractionCount}</div>
                        <div className="text-2xs text-muted-foreground">found</div>
                      </div>
                      <div className="text-center">
                        <div 
                          className={`text-metric-small font-semibold ${
                            category.avgConfidence >= 90 ? 'text-confidence-high' :
                            category.avgConfidence >= 80 ? 'text-confidence-medium' :
                            'text-confidence-low'
                          }`}
                        >
                          {category.avgConfidence}%
                        </div>
                        <div className="text-2xs text-muted-foreground">confidence</div>
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm" className="text-2xs">
                      <Eye className="w-3 h-3 mr-1" />
                      View All
                    </Button>
                  </div>

                  {/* Extraction Items for this Category */}
                  <div className="space-y-2">
                    {extractions
                      .filter(ext => ext.categoryId === category.id)
                      .slice(0, 2)
                      .map((extraction) => (
                        <div
                          key={extraction.id}
                          className={`glass-morphism-card p-3 cursor-pointer transition-all duration-200 ${
                            extraction.isTraceHighlighted ? 'ring-2 ring-opacity-50' : ''
                          } ${
                            selectedExtraction === extraction.id ? 'bg-primary-subtle' : ''
                          }`}
                          style={{
                            ringColor: extraction.isTraceHighlighted ? getCategoryColor(category.id) : 'transparent'
                          }}
                          onMouseEnter={() => handleExtractionHover(extraction.id)}
                          onMouseLeave={() => handleExtractionHover(null)}
                          onClick={() => handleExtractionClick(extraction.id)}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <p className="text-caption font-medium truncate">{extraction.text}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-2xs text-muted-foreground">Page {extraction.page}</span>
                                <Badge 
                                  variant="outline" 
                                  className={`text-2xs ${
                                    extraction.confidence >= 90 ? 'border-confidence-high text-confidence-high' :
                                    extraction.confidence >= 80 ? 'border-confidence-medium text-confidence-medium' :
                                    'border-confidence-low text-confidence-low'
                                  }`}
                                >
                                  {extraction.confidence}%
                                </Badge>
                              </div>
                            </div>
                            <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel - PDF Viewer */}
      <div className="flex-1 flex flex-col">
        {/* PDF Toolbar */}
        <div className="bg-background-elevated border-b border-border p-4">
          <div className="flex items-center justify-between">
            {/* Page Navigation */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage <= 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={currentPage}
                  onChange={(e) => {
                    const page = parseInt(e.target.value);
                    if (page >= 1 && page <= totalPages) {
                      setCurrentPage(page);
                    }
                  }}
                  className="w-16 text-center text-sm"
                  min={1}
                  max={totalPages}
                />
                <span className="text-caption">of {totalPages}</span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage >= totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleZoomOut}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-caption w-12 text-center">{zoom}%</span>
              <Button variant="outline" size="sm" onClick={handleZoomIn}>
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>

            {/* Extraction Status */}
            <div className="flex items-center gap-3">
              <Badge variant="outline">
                <Zap className="w-3 h-3 mr-1" />
                {extractions.filter(ext => ext.page === currentPage).length} extractions
              </Badge>
              <Badge className="status-completed">
                <CheckCircle2 className="w-3 h-3" />
                Analysis Complete
              </Badge>
            </div>
          </div>
        </div>

        {/* PDF Content with Traceability */}
        <div className="flex-1 overflow-auto bg-gray-100 p-8 relative">
          <div className="mx-auto max-w-4xl">
            <Card 
              ref={pageRef}
              className="card-sophisticated bg-white mx-auto shadow-xl relative"
              style={{
                transform: `scale(${zoom / 100})`,
                transformOrigin: 'center top',
                width: '8.5in',
                minHeight: '11in',
                padding: '1in'
              }}
            >
              {/* Page Content */}
              <div className="prose prose-sm max-w-none leading-relaxed user-select-text">
                {currentPageContent?.content}
              </div>

              {/* Traceable Annotations Overlay */}
              {renderTraceableAnnotations()}
            </Card>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-background-elevated border-t border-border p-2">
          <div className="flex items-center justify-between text-caption text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>Page {currentPage} of {totalPages}</span>
              <span>•</span>
              <span>{extractions.filter(ext => ext.page === currentPage).length} extractions on this page</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Traceability: {showTraceLines ? 'ON' : 'OFF'}</span>
              <span>•</span>
              <span>{zoom}% zoom</span>
            </div>
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
}