import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Search,
  Maximize2,
  RotateCw,
  Bookmark,
  Highlighter,
  MessageSquare,
  Share2,
  Download,
  FileText,
  Target,
  Eye
} from 'lucide-react';

interface PDFViewerProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onTextSelect: (selection: TextSelection) => void;
  searchQuery?: string;
  searchResults?: SearchHighlight[];
}

interface TextSelection {
  text: string;
  page: number;
  startOffset: number;
  endOffset: number;
  boundingRect: DOMRect;
}

interface SearchHighlight {
  id: string;
  text: string;
  page: number;
  position: { x: number; y: number; width: number; height: number };
}

interface Annotation {
  id: string;
  type: 'highlight' | 'comment' | 'extraction';
  text: string;
  page: number;
  position: { x: number; y: number; width: number; height: number };
  color: string;
  category?: string;
  confidence?: number;
  timestamp: string;
}

interface Bookmark {
  id: string;
  page: number;
  title: string;
  category?: string;
  timestamp: string;
}

const mockAnnotations: Annotation[] = [
  {
    id: 'ann-1',
    type: 'extraction',
    text: 'transform data annotation from manual labor',
    page: 2,
    position: { x: 120, y: 280, width: 280, height: 20 },
    color: 'var(--confidence-high)',
    category: "What's the Goal?",
    confidence: 94,
    timestamp: '2 min ago'
  },
  {
    id: 'ann-2',
    type: 'extraction',
    text: '95% accuracy threshold required',
    page: 3,
    position: { x: 80, y: 320, width: 220, height: 20 },
    color: 'var(--confidence-high)',
    category: "What's the Goal?",
    confidence: 96,
    timestamp: '5 min ago'
  },
  {
    id: 'ann-3',
    type: 'extraction',
    text: '3-layer architecture',
    page: 6,
    position: { x: 90, y: 250, width: 140, height: 20 },
    color: 'var(--info)',
    category: "How Do We Do It?",
    confidence: 92,
    timestamp: '8 min ago'
  }
];

const mockBookmarks: Bookmark[] = [
  {
    id: 'bm-1',
    page: 1,
    title: 'Title Page',
    timestamp: '10 min ago'
  },
  {
    id: 'bm-2',
    page: 2,
    title: 'Strategic Objectives',
    category: "What's the Goal?",
    timestamp: '8 min ago'
  },
  {
    id: 'bm-3',
    page: 6,
    title: 'Architectural Framework',
    category: "How Do We Do It?",
    timestamp: '6 min ago'
  },
  {
    id: 'bm-4',
    page: 12,
    title: 'Validation Protocols',
    category: "How Do We Do It?",
    timestamp: '4 min ago'
  },
  {
    id: 'bm-5',
    page: 18,
    title: 'Performance Standards',
    category: "How Fast & How Good?",
    timestamp: '2 min ago'
  }
];

// Mock PDF content for each page
const mockPDFPages = [
  {
    pageNumber: 1,
    content: `ENTERPRISE AI DEVELOPMENT PLATFORM
Intelligence Infrastructure Guidelines v3.2
    
CONFIDENTIAL - INTERNAL USE ONLY
Document ID: EAI-2024-001
Effective Date: January 2024
Last Revision: March 2024`,
    highlights: []
  },
  {
    pageNumber: 2,
    content: `STRATEGIC OBJECTIVES AND GOALS

MISSION STATEMENT
The primary goal of our Intelligence Infrastructure is to transform data annotation from manual labor into strategic AI development advantage. Our platform achieves enterprise-grade reliability for mission-critical AI applications across healthcare, finance, and manufacturing sectors.

CORE OBJECTIVES
• Achieve 95% accuracy threshold required across all automated extraction processes
• Reduce manual annotation workload by 75% while maintaining quality standards
• Enable real-time pattern detection and response capabilities
• Establish transparent, auditable AI decision-making processes`,
    highlights: [
      { text: 'transform data annotation from manual labor into strategic AI development advantage', start: 120, end: 210, category: "What's the Goal?" },
      { text: '95% accuracy threshold required across all automated extraction processes', start: 280, end: 350, category: "What's the Goal?" }
    ]
  },
  {
    pageNumber: 3,
    content: `SCOPE AND COVERAGE

ENTERPRISE APPLICATIONS
This platform supports mission-critical applications requiring the highest levels of accuracy and reliability. Target domains include medical diagnostics, financial compliance, manufacturing quality control, and regulatory documentation.

QUALITY STANDARDS
Enterprise-grade reliability for mission-critical AI applications across healthcare, finance, and manufacturing sectors demands rigorous quality control and continuous improvement processes.`,
    highlights: [
      { text: 'Enterprise-grade reliability for mission-critical AI applications across healthcare, finance, and manufacturing sectors', start: 180, end: 300, category: "What's the Goal?" }
    ]
  },
  {
    pageNumber: 4,
    content: `STRATEGIC BENEFITS

COMPETITIVE ADVANTAGE
The Intelligence Infrastructure provides measurable improvement in annotation efficiency while maintaining the highest standards of accuracy and compliance.

ROI PROJECTIONS
• 60% reduction in manual annotation costs
• 40% faster time-to-market for AI models
• 25% improvement in model accuracy through better training data
• 90% reduction in compliance audit preparation time`,
    highlights: [
      { text: 'Enterprise-grade reliability for mission-critical AI applications across healthcare, finance, and manufacturing sectors', start: 50, end: 170, category: "What's the Goal?" }
    ]
  },
  {
    pageNumber: 5,
    content: `ARCHITECTURAL FRAMEWORK

SYSTEM OVERVIEW
The platform implements a sophisticated 3-layer architecture designed for scalability, reliability, and performance.

LAYER 1: KNOWLEDGE GRAPH UNIVERSE
The foundation layer consists of a massive knowledge graph with 2.4M entity capacity, providing semantic understanding and relationship mapping across all data types.`,
    highlights: []
  },
  {
    pageNumber: 6,
    content: `ARCHITECTURAL COMPONENTS

3-LAYER ARCHITECTURE
The system consists of three interconnected layers working in harmony:

1. Knowledge Graph Universe (2.4M entity capacity) with real-time semantic relationship mapping
2. Meta-Agentic Orchestration (8 specialized agents) with autonomous learning capabilities  
3. Workflow Intelligence utilizing 500+ building blocks for custom pipeline construction

DESIGN PRINCIPLES
Each layer is designed for maximum modularity, scalability, and maintainability while ensuring seamless integration between components.`,
    highlights: [
      { text: '3-layer architecture consisting of Knowledge Graph, Meta-Agentic Orchestration, and Workflow Intelligence', start: 50, end: 150, category: "How Do We Do It?" }
    ]
  },
  {
    pageNumber: 7,
    content: `KNOWLEDGE GRAPH UNIVERSE

TECHNICAL SPECIFICATIONS
• Capacity: 2.4M entities with complex relationship modeling
• Real-time updates: Sub-second entity relationship updates
• Query performance: <100ms for complex graph traversals
• Consistency: ACID compliance for all graph operations

SEMANTIC CAPABILITIES
Advanced natural language understanding enables automatic entity extraction, relationship inference, and semantic validation across diverse data sources.`,
    highlights: []
  },
  {
    pageNumber: 8,
    content: `KNOWLEDGE GRAPH IMPLEMENTATION

REAL-TIME PROCESSING
Knowledge Graph Universe (2.4M entity capacity) with real-time semantic relationship mapping provides the foundation for intelligent decision-making across all system components.

SCALABILITY FEATURES
• Horizontal scaling across multiple data centers
• Automatic load balancing and failover
• Distributed caching for optimal performance
• Real-time backup and disaster recovery`,
    highlights: [
      { text: 'Knowledge Graph Universe (2.4M entity capacity) with real-time semantic relationship mapping', start: 80, end: 180, category: "How Do We Do It?" }
    ]
  },
  {
    pageNumber: 9,
    content: `META-AGENTIC ORCHESTRATION

AGENT ARCHITECTURE
The Meta-Agentic layer employs 8 specialized AI agents, each designed for specific aspects of the annotation and quality assurance pipeline.

AGENT SPECIALIZATIONS
1. Pattern Recognition Agent - Identifies recurring annotation patterns
2. Quality Assurance Agent - Monitors and validates annotation quality
3. Edge Case Detection Agent - Flags unusual or problematic cases
4. Workflow Optimization Agent - Continuously improves process efficiency`,
    highlights: []
  },
  {
    pageNumber: 10,
    content: `AGENT COORDINATION SYSTEM

AUTONOMOUS LEARNING
Meta-Agentic Orchestration (8 specialized agents) with autonomous learning capabilities enables the system to continuously improve its performance without human intervention.

COLLABORATIVE INTELLIGENCE
Agents work collaboratively, sharing insights and learning from each other's experiences to optimize overall system performance and accuracy.

PERFORMANCE MONITORING
Real-time monitoring systems track agent performance, resource utilization, and decision quality across all operational parameters.`,
    highlights: [
      { text: 'Meta-Agentic Orchestration (8 specialized agents) with autonomous learning capabilities', start: 80, end: 170, category: "How Do We Do It?" }
    ]
  },
  {
    pageNumber: 11,
    content: `WORKFLOW INTELLIGENCE

BUILDING BLOCK SYSTEM
The Workflow Intelligence layer provides 500+ pre-built components that can be combined to create custom annotation and validation pipelines.

CONFIGURATION FLEXIBILITY
• Drag-and-drop workflow designer
• Custom business logic integration
• Real-time pipeline modification
• A/B testing capabilities for workflow optimization`,
    highlights: []
  },
  {
    pageNumber: 12,
    content: `VALIDATION PROTOCOLS

QUALITY ASSURANCE FRAMEWORK
Double-blind validation required for all high-stakes model training scenarios ensures the highest levels of accuracy and removes potential bias from the annotation process.

VALIDATION STAGES
1. Automated pre-validation using AI algorithms
2. Expert human review for complex cases
3. Cross-validation between multiple annotators
4. Final quality assurance review`,
    highlights: [
      { text: 'double-blind validation required for all high-stakes model training scenarios', start: 80, end: 150, category: "How Do We Do It?" }
    ]
  },
  {
    pageNumber: 13,
    content: `QUALITY CONTROL MEASURES

ACCURACY STANDARDS
All annotation processes must maintain strict quality standards with measurable performance indicators and continuous monitoring.

COMPLIANCE REQUIREMENTS
• ISO 27001 security compliance
• GDPR data protection compliance
• SOC 2 Type II certification
• Industry-specific regulatory adherence`,
    highlights: []
  },
  {
    pageNumber: 14,
    content: `WORKFLOW CONSTRUCTION

INTELLIGENT AUTOMATION
Workflow Intelligence utilizing 500+ building blocks for custom pipeline construction enables organizations to rapidly deploy and iterate on annotation workflows.

BUILDING BLOCK CATEGORIES
• Data ingestion and preprocessing
• ML model integration
• Quality validation checkpoints
• Output formatting and delivery
• Audit trail and compliance logging`,
    highlights: [
      { text: 'Workflow Intelligence utilizing 500+ building blocks for custom pipeline construction', start: 80, end: 170, category: "How Do We Do It?" }
    ]
  },
  {
    pageNumber: 15,
    content: `PERFORMANCE STANDARDS

SERVICE LEVEL AGREEMENTS
The platform maintains strict SLAs for all critical operations:

RESPONSE TIME REQUIREMENTS
• Standard processing: <2 hours
• Priority processing: <30 minutes
• Critical/emergency processing: <15 minutes
• System availability: 99.9% uptime guarantee`,
    highlights: []
  },
  {
    pageNumber: 16,
    content: `QUALITY METRICS

ACCURACY BENCHMARKS
Quality measurement frameworks ensure consistent performance across all annotation tasks and use cases.

KEY PERFORMANCE INDICATORS
• Annotation accuracy: >95% for all categories
• Inter-annotator agreement: >90%
• Processing throughput: 1000+ cases per hour
• Error detection rate: <2% false positives`,
    highlights: []
  },
  {
    pageNumber: 17,
    content: `REAL-TIME MONITORING

SYSTEM OVERSIGHT
Comprehensive monitoring provides real-time visibility into all aspects of system performance and quality.

MONITORING CAPABILITIES
• Live performance dashboards
• Automated alert systems
• Predictive failure detection
• Capacity planning and scaling`,
    highlights: []
  },
  {
    pageNumber: 18,
    content: `CRITICAL RESPONSE PROTOCOLS

EMERGENCY PROCEDURES
4-hour turnaround time for critical pattern detection and response ensures rapid identification and resolution of system issues.

ESCALATION MATRIX
• Level 1: Automated system response
• Level 2: Technical team intervention
• Level 3: Senior engineering escalation
• Level 4: Executive team notification`,
    highlights: [
      { text: '4-hour turnaround time for critical pattern detection and response', start: 80, end: 150, category: "How Fast & How Good?" }
    ]
  },
  {
    pageNumber: 19,
    content: `PERFORMANCE OPTIMIZATION

CONTINUOUS IMPROVEMENT
The platform employs advanced optimization techniques to maintain peak performance across all operational parameters.

OPTIMIZATION STRATEGIES
• Machine learning-driven performance tuning
• Predictive resource allocation
• Automated workflow optimization
• Real-time capacity management`,
    highlights: []
  },
  {
    pageNumber: 20,
    content: `MONITORING AND ANALYTICS

COMPREHENSIVE OVERSIGHT
Real-time monitoring systems track confidence levels, drift detection, and edge case identification across all system components.

ANALYTICS CAPABILITIES
• Performance trend analysis
• Predictive maintenance scheduling
• Resource utilization optimization
• Quality trend monitoring`,
    highlights: [
      { text: 'real-time monitoring systems track confidence levels, drift detection, and edge case identification', start: 80, end: 170, category: "How Fast & How Good?" }
    ]
  },
  {
    pageNumber: 21,
    content: `CONTINUOUS IMPROVEMENT

FEEDBACK LOOPS
The system implements sophisticated feedback mechanisms to ensure continuous improvement in annotation quality and system performance.

IMPROVEMENT MECHANISMS
• RLHF (Reinforcement Learning from Human Feedback)
• Automated quality assessment
• Performance benchmarking
• User experience optimization`,
    highlights: []
  },
  {
    pageNumber: 22,
    content: `QUALITY OUTCOMES

MEASURABLE RESULTS
The platform delivers measurable improvement in annotation efficiency while maintaining the highest standards of accuracy and compliance.

SUCCESS METRICS
• 75% reduction in manual annotation time
• 95% accuracy across all annotation categories
• 40% improvement in model training efficiency
• 60% reduction in quality assurance overhead`,
    highlights: [
      { text: 'measurable improvement in annotation efficiency while maintaining the highest standards', start: 80, end: 170, category: "How Fast & How Good?" }
    ]
  },
  {
    pageNumber: 23,
    content: `FUTURE ENHANCEMENTS

ROADMAP OVERVIEW
Planned enhancements focus on further automation, improved accuracy, and expanded integration capabilities.

UPCOMING FEATURES
• Advanced multi-modal processing
• Enhanced edge case detection
• Expanded API integrations
• Advanced analytics dashboards`,
    highlights: []
  },
  {
    pageNumber: 24,
    content: `CONCLUSION

STRATEGIC VALUE
Continuous performance optimization through RLHF feedback loops and edge case detection ensures the platform remains at the forefront of AI annotation technology.

COMPETITIVE ADVANTAGE
The Intelligence Infrastructure Platform provides organizations with a significant competitive advantage through improved efficiency, accuracy, and scalability.

CONTACT INFORMATION
For technical support or additional information, contact the AI Infrastructure team at ai-support@enterprise.com`,
    highlights: [
      { text: 'continuous performance optimization through RLHF feedback loops and edge case detection', start: 80, end: 170, category: "How Fast & How Good?" }
    ]
  }
];

export function EnhancedPDFViewer({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  onTextSelect,
  searchQuery,
  searchResults = []
}: PDFViewerProps) {
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [selectedText, setSelectedText] = useState<string>('');
  const [selectionPosition, setSelectionPosition] = useState<{ x: number; y: number } | null>(null);
  const [annotations, setAnnotations] = useState<Annotation[]>(mockAnnotations);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(mockBookmarks);
  const [isSelecting, setIsSelecting] = useState(false);
  
  const pageRef = useRef<HTMLDivElement>(null);
  const selectionPopupRef = useRef<HTMLDivElement>(null);

  const currentPageContent = mockPDFPages.find(page => page.pageNumber === currentPage) || {
    pageNumber: currentPage,
    content: `ENTERPRISE AI DEVELOPMENT PLATFORM
Page ${currentPage}

This page contains additional technical documentation and implementation details for the Intelligence Infrastructure Platform.

CONTENT PLACEHOLDER
This section would contain detailed technical specifications, implementation guidelines, and operational procedures relevant to the enterprise AI development platform.

For complete documentation, please refer to the full technical specification documents available through the enterprise portal.`,
    highlights: []
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));
  const handleRotate = () => setRotation(prev => (prev + 90) % 360);

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      const selectedText = selection.toString().trim();
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      
      setSelectedText(selectedText);
      setSelectionPosition({ x: rect.left, y: rect.top - 60 });
      
      const textSelection: TextSelection = {
        text: selectedText,
        page: currentPage,
        startOffset: range.startOffset,
        endOffset: range.endOffset,
        boundingRect: rect
      };
      
      onTextSelect(textSelection);
    }
  };

  const addAnnotation = (type: 'highlight' | 'comment' | 'extraction') => {
    if (!selectedText || !selectionPosition) return;

    const newAnnotation: Annotation = {
      id: `ann-${Date.now()}`,
      type,
      text: selectedText,
      page: currentPage,
      position: { 
        x: selectionPosition.x, 
        y: selectionPosition.y + 60, 
        width: selectedText.length * 8, 
        height: 20 
      },
      color: type === 'extraction' ? 'var(--confidence-high)' : 
             type === 'highlight' ? 'var(--warning)' : 'var(--info)',
      timestamp: 'Just now'
    };

    setAnnotations(prev => [...prev, newAnnotation]);
    clearSelection();
  };

  const addBookmark = () => {
    const newBookmark: Bookmark = {
      id: `bm-${Date.now()}`,
      page: currentPage,
      title: `Page ${currentPage} Bookmark`,
      timestamp: 'Just now'
    };

    setBookmarks(prev => [...prev, newBookmark]);
  };

  const clearSelection = () => {
    setSelectedText('');
    setSelectionPosition(null);
    window.getSelection()?.removeAllRanges();
  };

  const jumpToBookmark = (page: number) => {
    onPageChange(page);
    setShowBookmarks(false);
  };

  const highlightSearchTerms = (text: string) => {
    if (!searchQuery) return text;
    
    const regex = new RegExp(`(${searchQuery})`, 'gi');
    return text.replace(regex, '<mark class="bg-warning text-warning-foreground">$1</mark>');
  };

  const renderPageAnnotations = () => {
    return annotations
      .filter(ann => ann.page === currentPage)
      .map(annotation => (
        <div
          key={annotation.id}
          className="absolute pointer-events-none"
          style={{
            left: annotation.position.x,
            top: annotation.position.y,
            width: annotation.position.width,
            height: annotation.position.height,
            backgroundColor: `${annotation.color}20`,
            border: `2px solid ${annotation.color}`,
            borderRadius: '4px'
          }}
        >
          {annotation.type === 'extraction' && (
            <div 
              className="absolute -top-6 left-0 text-2xs px-2 py-1 rounded text-white pointer-events-auto cursor-pointer"
              style={{ backgroundColor: annotation.color }}
            >
              {annotation.category}
            </div>
          )}
        </div>
      ));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectionPopupRef.current && !selectionPopupRef.current.contains(event.target as Node)) {
        clearSelection();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="h-full flex flex-col bg-background">
      {/* PDF Toolbar */}
      <div className="flex-shrink-0 bg-subtle-neutral border-b p-3">
        <div className="flex items-center justify-between gap-4">
          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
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
                    onPageChange(page);
                  }
                }}
                className="w-16 text-center text-sm"
                min={1}
                max={totalPages}
              />
              <span className="text-caption text-muted-foreground">of {totalPages}</span>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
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
            <span className="text-caption text-muted-foreground w-12 text-center">
              {zoom}%
            </span>
            <Button variant="outline" size="sm" onClick={handleZoomIn}>
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Button variant="outline" size="sm" onClick={handleRotate}>
              <RotateCw className="w-4 h-4" />
            </Button>
          </div>

          {/* Tools */}
          <div className="flex items-center gap-2">
            <Button 
              variant={showAnnotations ? "default" : "outline"} 
              size="sm"
              onClick={() => setShowAnnotations(!showAnnotations)}
            >
              <Eye className="w-4 h-4 mr-1" />
              Annotations
            </Button>
            <Button 
              variant={showBookmarks ? "default" : "outline"} 
              size="sm"
              onClick={() => setShowBookmarks(!showBookmarks)}
            >
              <Bookmark className="w-4 h-4 mr-1" />
              Bookmarks
            </Button>
            <Button variant="outline" size="sm" onClick={addBookmark}>
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Bookmarks Sidebar */}
        {showBookmarks && (
          <Card className="w-64 border-r border-border-subtle p-4 space-y-4">
            <h4 className="text-label">Bookmarks</h4>
            <div className="space-y-2">
              {bookmarks.map((bookmark) => (
                <div
                  key={bookmark.id}
                  className="glass-morphism-card p-3 cursor-pointer hover-sophisticated"
                  onClick={() => jumpToBookmark(bookmark.page)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h5 className="text-caption font-medium truncate">{bookmark.title}</h5>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-2xs text-muted-foreground">Page {bookmark.page}</span>
                        {bookmark.category && (
                          <Badge variant="outline" className="text-2xs">
                            {bookmark.category}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <span className="text-2xs text-muted-foreground">{bookmark.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* PDF Content */}
        <div className="flex-1 overflow-auto bg-gray-100 p-8">
          <div className="mx-auto max-w-4xl">
            <Card 
              ref={pageRef}
              className="card-sophisticated bg-white mx-auto shadow-xl relative user-select-text"
              style={{
                transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                transformOrigin: 'center top',
                width: '8.5in',
                minHeight: '11in',
                padding: '1in'
              }}
              onMouseUp={handleTextSelection}
            >
              {/* Page Content */}
              <div 
                className="prose prose-sm max-w-none leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: currentPageContent ? highlightSearchTerms(currentPageContent.content) : ''
                }}
              />

              {/* Annotations Overlay */}
              {showAnnotations && renderPageAnnotations()}

              {/* Text Selection Popup */}
              {selectedText && selectionPosition && (
                <div
                  ref={selectionPopupRef}
                  className="text-selection-popup absolute z-50 bg-card border border-border-subtle rounded-lg shadow-lg p-2 flex gap-2"
                  style={{
                    left: selectionPosition.x,
                    top: selectionPosition.y
                  }}
                >
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => addAnnotation('highlight')}
                  >
                    <Highlighter className="w-3 h-3 mr-1" />
                    Highlight
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => addAnnotation('extraction')}
                  >
                    <Target className="w-3 h-3 mr-1" />
                    Extract
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => addAnnotation('comment')}
                  >
                    <MessageSquare className="w-3 h-3 mr-1" />
                    Comment
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Page Info */}
      <div className="flex-shrink-0 bg-subtle-neutral border-t p-2">
        <div className="flex items-center justify-between text-caption text-muted-foreground">
          <span>Page {currentPage} of {totalPages}</span>
          <div className="flex items-center gap-4">
            <span>{annotations.filter(a => a.page === currentPage).length} annotations</span>
            <span>{zoom}% zoom</span>
          </div>
        </div>
      </div>
    </div>
  );
}