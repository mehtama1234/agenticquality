import { useState, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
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
  Activity,
  TrendingUp,
  Link,
  Eye,
  ArrowRight,
  Zap,
  Settings,
  Users,
  Sparkles,
  RefreshCw
} from 'lucide-react';

import { useSimpleTraceability } from '../hooks/useSimpleTraceability';
import { useSimplePDFHighlighting } from '../hooks/useSimplePDFHighlighting';
import type { SimpleTraceableItem, SimpleTraceableCategory } from '../hooks/useSimpleTraceability';

// Demo data - different structure from the TraceablePDFExtractionInterface
const demoCategories: SimpleTraceableCategory[] = [
  {
    id: 'requirements',
    question: "Quality Requirements",
    icon: <Target className="w-4 h-4" />,
    description: 'Performance and quality standards',
    extractionCount: 2,
    avgConfidence: 95,
    isActive: false,
    hasNewExtractions: true
  },
  {
    id: 'process',
    question: "How Does It Work?",
    icon: <Activity className="w-4 h-4" />,
    description: 'Workflow and process steps',
    extractionCount: 7,
    avgConfidence: 89,
    isActive: false,
    hasNewExtractions: false
  },
  {
    id: 'tools',
    question: "What Tools Are Needed?",
    icon: <Settings className="w-4 h-4" />,
    description: 'Technology and resources',
    extractionCount: 4,
    avgConfidence: 91,
    isActive: false,
    hasNewExtractions: true
  },
  {
    id: 'stakeholders',
    question: "Who Is Involved?",
    icon: <Users className="w-4 h-4" />,
    description: 'Roles and responsibilities',
    extractionCount: 6,
    avgConfidence: 87,
    isActive: false,
    hasNewExtractions: false
  },
  {
    id: 'metrics',
    question: "How Do We Measure Success?",
    icon: <TrendingUp className="w-4 h-4" />,
    description: 'KPIs and success criteria',
    extractionCount: 8,
    avgConfidence: 95,
    isActive: false,
    hasNewExtractions: true
  },
  {
    id: 'risks',
    question: "What Could Go Wrong?",
    icon: <AlertTriangle className="w-4 h-4" />,
    description: 'Risk factors and mitigation',
    extractionCount: 3,
    avgConfidence: 85,
    isActive: false,
    hasNewExtractions: false
  }
];

const demoItems: SimpleTraceableItem[] = [
  {
    id: 'req-1',
    categoryId: 'requirements',
    text: '95% accuracy threshold required',
    confidence: 95,
    page: 1,
    position: { x: 635, y: 191, width: 158, height: 16 },
    sourceQuote: '95% accuracy threshold required across all automated extraction processes',
    businessImpact: 'Critical for maintaining data quality and compliance',
    isTraceHighlighted: false
  },
  {
    id: 'req-2',
    categoryId: 'requirements',
    text: '99.5% uptime SLA with maximum 2-minute response time',
    confidence: 94,
    page: 1,
    position: { x: 788, y: 207, width: 260, height: 34 },
    sourceQuote: '99.5% uptime SLA with maximum 2-minute response time for critical alerts',
    businessImpact: 'Ensures system reliability and user satisfaction',
    isTraceHighlighted: false
  },
  {
    id: 'proc-1',
    categoryId: 'process',
    text: 'Three-stage validation pipeline',
    confidence: 89,
    page: 2,
    position: { x: 100, y: 180, width: 200, height: 20 },
    sourceQuote: 'Data processing follows a three-stage validation pipeline for quality assurance',
    businessImpact: 'Maintains data quality and reduces errors',
    isTraceHighlighted: false
  },
  {
    id: 'proc-2',
    categoryId: 'process',
    text: 'Automated rollback on failure',
    confidence: 91,
    page: 2,
    position: { x: 130, y: 260, width: 190, height: 20 },
    sourceQuote: 'System implements automatic rollback mechanisms in case of deployment failures',
    businessImpact: 'Minimizes downtime and service interruption',
    isTraceHighlighted: false
  },
  {
    id: 'tool-1',
    categoryId: 'tools',
    text: 'Docker containerization required',
    confidence: 88,
    page: 2,
    position: { x: 160, y: 340, width: 180, height: 20 },
    sourceQuote: 'All services must be containerized using Docker for consistent deployment',
    businessImpact: 'Enables scalable and portable deployments',
    isTraceHighlighted: false
  },
  {
    id: 'stake-1',
    categoryId: 'stakeholders',
    text: 'DevOps team manages infrastructure',
    confidence: 87,
    page: 3,
    position: { x: 110, y: 200, width: 210, height: 20 },
    sourceQuote: 'DevOps team is responsible for infrastructure management and monitoring',
    businessImpact: 'Clear accountability for system reliability',
    isTraceHighlighted: false
  },
  {
    id: 'metric-1',
    categoryId: 'metrics',
    text: '99.9% uptime SLA target',
    confidence: 96,
    page: 3,
    position: { x: 140, y: 280, width: 160, height: 20 },
    sourceQuote: 'Service level agreement specifies 99.9% uptime as the minimum requirement',
    businessImpact: 'Defines clear performance expectations',
    isTraceHighlighted: false
  },
  {
    id: 'risk-1',
    categoryId: 'risks',
    text: 'Third-party API dependency risk',
    confidence: 83,
    page: 3,
    position: { x: 90, y: 360, width: 230, height: 20 },
    sourceQuote: 'System relies on external APIs which may introduce availability risks',
    businessImpact: 'Requires contingency planning and monitoring',
    isTraceHighlighted: false
  }
];

// Mock PDF content
const mockPDFPages = [
  {
    pageNumber: 1,
    content: `QUALITY STANDARDS AND REQUIREMENTS

PERFORMANCE BENCHMARKS

The primary goal of our Intelligence Infrastructure is to achieve 95% accuracy threshold required across all automated extraction processes through our enterprise-grade platform. Additionally, 99.5% uptime SLA with maximum 2-minute response time for critical alerts ensuring reliable operation.

IMPLEMENTATION NOTES

This page contains comprehensive documentation for the Enterprise AI Development Platform, including technical specifications, implementation guidelines, and operational procedures for page 3 of 24.

TECHNICAL SPECIFICATIONS
• Microservices architecture pattern
• Event-driven communication
• Horizontal scaling capabilities
• Load balancing implementation`
  },
  {
    pageNumber: 2,
    content: `IMPLEMENTATION WORKFLOW

Process Overview:
Data processing follows a three-stage validation pipeline for quality assurance, ensuring data integrity at each step of the transformation process.

System implements automatic rollback mechanisms in case of deployment failures to minimize downtime and maintain service continuity.

TECHNOLOGY STACK

Container Strategy:
All services must be containerized using Docker for consistent deployment across development, staging, and production environments.

Infrastructure as Code:
• Terraform for resource provisioning
• Kubernetes for orchestration
• Jenkins for CI/CD automation`
  },
  {
    pageNumber: 3,
    content: `OPERATIONAL MANAGEMENT

Team Responsibilities:
DevOps team is responsible for infrastructure management and monitoring, including performance optimization and security compliance.

SERVICE LEVEL AGREEMENTS

Performance Metrics:
Service level agreement specifies 99.9% uptime as the minimum requirement for all critical system components.

RISK ASSESSMENT

Dependency Analysis:
System relies on external APIs which may introduce availability risks requiring comprehensive monitoring and fallback strategies.

Mitigation Strategies:
• Circuit breaker patterns
• Retry mechanisms with exponential backoff
• Health check monitoring`
  }
];

export function ReusableSimpleTraceabilityDemo() {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const pageRef = useRef<HTMLDivElement>(null);
  const totalPages = 3;

  // Initialize the reusable simple traceability system
  const traceability = useSimpleTraceability(demoItems, demoCategories, {
    showTraceLines: true,
    enableToastNotifications: true,
    enableAutoScroll: true,
    colorScheme: {
      requirements: 'var(--destructive)',        // RED like original "Quality Requirements"
      process: 'var(--info)',                   // BLUE like original
      tools: 'var(--warning)',                  // ORANGE like original
      stakeholders: 'var(--insight)',           // PURPLE like original
      metrics: 'var(--chart-1)',               // BLUE like original
      risks: 'var(--confidence-high)'          // GREEN like original
    }
  });

  // Initialize PDF highlighting system
  const pdfHighlighting = useSimplePDFHighlighting(
    traceability.items,
    traceability.getCategoryColor,
    traceability.showTraceLines,
    traceability.selectedItem,
    traceability.hoveredItem
  );

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));

  // Helper to get category name by ID
  const getCategoryName = (categoryId: string) => {
    const category = traceability.categories.find(cat => cat.id === categoryId);
    return category ? category.question.split(' ')[0] : categoryId;
  };

  const currentPageContent = mockPDFPages.find(page => page.pageNumber === currentPage);
  const stats = traceability.getStats();

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Left Panel - Source Traceability */}
      <div className="w-96 bg-background-subtle border-r border-border flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading-subsection text-primary">Source Traceability</h2>
            <div className="flex items-center gap-2">
              <Badge className="status-automated">
                <Sparkles className="w-3 h-3" />
                Reusable Hooks
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={traceability.toggleTraceLines}
                className={`text-2xs ${traceability.showTraceLines ? 'bg-primary-subtle' : ''}`}
              >
                <Link className="w-3 h-3 mr-1" />
                {traceability.showTraceLines ? 'Hide' : 'Show'}
              </Button>
            </div>
          </div>
          
          {/* Interactive Status - matches original */}
          <div className="mb-4">
            {traceability.hoveredCategory ? (
              <div className="p-3 bg-primary-ghost rounded-lg border border-primary/20">
                <div className="text-xs text-primary font-medium mb-1">
                  Interactive Traceability Active
                </div>
                <div className="text-2xs text-muted-foreground">
                  🎯 Try hovering over a category below to see highlights!
                </div>
              </div>
            ) : (
              <div className="text-2xs text-muted-foreground">
                Hover categories → see PDF highlights. Click extractions → jump to source.
              </div>
            )}
          </div>
          
          {/* Statistics */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-caption">
              <span>Total Extractions</span>
              <span className="metric-primary text-lg">{stats.totalItems}</span>
            </div>
            <div className="flex items-center justify-between text-caption">
              <span>Avg Confidence</span>
              <span className="text-confidence-high font-medium">{stats.avgConfidence}%</span>
            </div>
            <Progress value={85} className="h-2" />
          </div>
        </div>

        {/* Categories List */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-3">
            {traceability.categories.map((category) => (
              <Card
                key={category.id}
                className={`card-sophisticated p-4 cursor-pointer transition-all duration-300 ${
                  category.isActive ? 'ring-2 border-primary bg-primary-subtle' : ''
                } ${
                  traceability.hoveredCategory === category.id ? 'shadow-lg transform scale-[1.02]' : ''
                }`}
                onMouseEnter={() => traceability.handleCategoryHover(category.id)}
                onMouseLeave={() => traceability.handleCategoryHover(null)}
                style={{
                  borderLeft: `4px solid ${traceability.getCategoryColor(category.id)}`
                }}
              >
                <div className="space-y-3">
                  {/* Category Header */}
                  <div className="flex items-start gap-3">
                    <div 
                      className="icon-container icon-container-md"
                      style={{
                        backgroundColor: `${traceability.getCategoryColor(category.id)}20`,
                        color: traceability.getCategoryColor(category.id),
                        border: `1px solid ${traceability.getCategoryColor(category.id)}`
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
                        <div 
                          className="text-metric-small font-semibold"
                          style={{ color: traceability.getCategoryColor(category.id) }}
                        >
                          {category.extractionCount}
                        </div>
                        <div className="text-2xs text-muted-foreground">extractions</div>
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
                      View
                    </Button>
                  </div>

                  {/* Extraction Items */}
                  <div className="space-y-2">
                    {traceability.items
                      .filter(item => item.categoryId === category.id)
                      .slice(0, 2)
                      .map((item) => (
                        <div
                          key={item.id}
                          id={`item-${item.id}`}
                          className={`glass-morphism-card p-3 cursor-pointer transition-all duration-200 ${
                            item.isTraceHighlighted ? 'ring-2 ring-opacity-50' : ''
                          } ${
                            traceability.selectedItem === item.id ? 'bg-primary-subtle' : ''
                          }`}
                          style={{
                            ringColor: item.isTraceHighlighted ? traceability.getCategoryColor(category.id) : 'transparent'
                          }}
                          onMouseEnter={() => traceability.handleItemHover(item.id)}
                          onMouseLeave={() => traceability.handleItemHover(null)}
                          onClick={() => traceability.handleItemClick(item.id)}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <p className="text-caption font-medium truncate">{item.text}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-2xs text-muted-foreground">Page {item.page}</span>
                                <Badge 
                                  variant="outline" 
                                  className={`text-2xs ${pdfHighlighting.getConfidenceBadgeClass(item.confidence)}`}
                                >
                                  {item.confidence}%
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
                onClick={() => {
                  const newPage = Math.max(1, currentPage - 1);
                  setCurrentPage(newPage);
                  traceability.setCurrentPage(newPage);
                }}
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
                      traceability.setCurrentPage(page);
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
                onClick={() => {
                  const newPage = Math.min(totalPages, currentPage + 1);
                  setCurrentPage(newPage);
                  traceability.setCurrentPage(newPage);
                }}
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

            {/* Status */}
            <div className="flex items-center gap-3">
              <Badge variant="outline">
                <Zap className="w-3 h-3 mr-1" />
                {stats.currentPageItemCount} extractions
              </Badge>
              <Badge className="status-completed">
                <RefreshCw className="w-3 h-3" />
                Reusable System
              </Badge>
            </div>
          </div>
        </div>

        {/* PDF Content with Reusable Traceability */}
        <div className="flex-1 overflow-auto bg-gray-100 relative">
          {/* Source Traceability Header */}
          <div className="flex items-center justify-between p-4 bg-white border-b border-border-subtle sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm font-medium">Source Traceability</span>
              </div>
              <div className="flex items-center gap-2 text-caption">
                <FileText className="w-4 h-4" />
                <span>Page {currentPage} of {totalPages}</span>
                <span className="text-primary">• {traceability.items.filter(item => item.page === currentPage).length} extractions</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary-ghost text-primary border-primary">
                Traceability
              </Badge>
              <div className="text-2xs text-muted-foreground">100%</div>
            </div>
          </div>
          
          <div className="p-8">
          <div className="mx-auto max-w-4xl">
            <div 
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
                <pre className="whitespace-pre-wrap font-sans text-sm">
                  {currentPageContent?.content}
                </pre>
              </div>

              {/* Reusable PDF Annotations */}
              {pdfHighlighting.renderPageAnnotations(
                currentPage,
                traceability.handleItemClick,
                getCategoryName
              )}
            </div>
          </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-background-elevated border-t border-border p-2">
          <div className="flex items-center justify-between text-caption text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>Page {currentPage} of {totalPages}</span>
              <span>•</span>
              <span>{stats.currentPageItemCount} extractions on this page</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Reusable Hooks: useSimpleTraceability + useSimplePDFHighlighting</span>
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