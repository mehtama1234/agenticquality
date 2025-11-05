import { useState, useRef } from 'react';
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
  Users,
  Shield,
  DollarSign,
  Lock,
  Workflow,
  TreePine,
  PenTool,
  Ruler,
  BookOpen,
  Clock,
  GraduationCap,
  Network,
  Database,
  RefreshCw,
  Info,
  Layers,
  Sparkles
} from 'lucide-react';

import { useTraceability } from '../hooks/useTraceability';
import { usePDFHighlighting } from '../hooks/usePDFHighlighting';
import type { TraceableItem, TraceableCategory } from '../hooks/useTraceability';

// Demo data for the reusable traceability system
const demoCategories: TraceableCategory[] = [
  {
    id: 'requirements',
    name: 'System Requirements',
    description: 'Core functional and technical requirements',
    priority: 'critical',
    color: 'var(--destructive)',
    icon: <Target className="w-4 h-4" />,
    isActive: false,
    extractionCount: 12,
    avgConfidence: 94,
  },
  {
    id: 'architecture',
    name: 'Architecture Patterns',
    description: 'System design and architectural decisions',
    priority: 'high',
    color: 'var(--primary)',
    icon: <Layers className="w-4 h-4" />,
    isActive: false,
    extractionCount: 8,
    avgConfidence: 89,
  },
  {
    id: 'security',
    name: 'Security Constraints',
    description: 'Security requirements and compliance',
    priority: 'critical',
    color: 'var(--warning)',
    icon: <Shield className="w-4 h-4" />,
    isActive: false,
    extractionCount: 6,
    avgConfidence: 96,
  },
  {
    id: 'performance',
    name: 'Performance Metrics',
    description: 'Performance requirements and benchmarks',
    priority: 'high',
    color: 'var(--info)',
    icon: <TrendingUp className="w-4 h-4" />,
    isActive: false,
    extractionCount: 10,
    avgConfidence: 91,
  },
  {
    id: 'integration',
    name: 'Integration Points',
    description: 'External system integrations',
    priority: 'medium',
    color: 'var(--success)',
    icon: <Network className="w-4 h-4" />,
    isActive: false,
    extractionCount: 4,
    avgConfidence: 87,
  }
];

const demoItems: TraceableItem[] = [
  {
    id: 'req-1',
    categoryId: 'requirements',
    text: 'System must handle 10,000 concurrent users with 99.9% uptime',
    confidence: 95,
    page: 1,
    position: { x: 120, y: 280, width: 420, height: 20 },
    sourceQuote: 'The platform shall support a minimum of 10,000 concurrent users while maintaining 99.9% uptime SLA',
    extractionType: 'direct',
    isTraceHighlighted: false,
  },
  {
    id: 'arch-1',
    categoryId: 'architecture',
    text: 'Microservices architecture with event-driven communication',
    confidence: 92,
    page: 1,
    position: { x: 100, y: 320, width: 380, height: 20 },
    sourceQuote: 'Implementation will follow microservices patterns with event-driven inter-service communication',
    extractionType: 'direct',
    isTraceHighlighted: false,
  },
  {
    id: 'sec-1',
    categoryId: 'security',
    text: 'OAuth 2.0 authentication with JWT tokens',
    confidence: 98,
    page: 1,
    position: { x: 80, y: 360, width: 300, height: 20 },
    sourceQuote: 'Authentication shall be implemented using OAuth 2.0 protocol with JWT token management',
    extractionType: 'direct',
    isTraceHighlighted: false,
  },
  {
    id: 'perf-1',
    categoryId: 'performance',
    text: 'API response time under 200ms for 95% of requests',
    confidence: 89,
    page: 2,
    position: { x: 140, y: 240, width: 360, height: 20 },
    sourceQuote: 'API endpoints must respond within 200ms for 95th percentile of requests',
    extractionType: 'direct',
    isTraceHighlighted: false,
  },
  {
    id: 'int-1',
    categoryId: 'integration',
    text: 'RESTful APIs for third-party system integration',
    confidence: 91,
    page: 2,
    position: { x: 110, y: 300, width: 340, height: 20 },
    sourceQuote: 'External integrations will be handled through RESTful API interfaces',
    extractionType: 'inferred',
    isTraceHighlighted: false,
  },
  {
    id: 'req-2',
    categoryId: 'requirements',
    text: 'Real-time data synchronization across all client applications',
    confidence: 93,
    page: 3,
    position: { x: 90, y: 280, width: 400, height: 20 },
    sourceQuote: 'All client applications must maintain real-time data synchronization',
    extractionType: 'direct',
    isTraceHighlighted: false,
  }
];

export function ReusableTraceabilityDemo() {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const pageRef = useRef<HTMLDivElement>(null);
  const totalPages = 3;

  // Initialize the reusable traceability system
  const traceability = useTraceability(demoItems, demoCategories, {
    showTraceLines: true,
    enableAnimations: true,
    enableCrossTabSync: true,
    enableToastNotifications: true,
    highlightDuration: 2000,
  });

  // Initialize PDF highlighting system
  const pdfHighlighting = usePDFHighlighting(
    traceability.items,
    traceability.getCategoryColor,
    traceability.config,
    traceability.selectedItem,
    traceability.hoveredItem
  );

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));

  // Create category data lookup for PDF highlighting
  const categoryDataLookup = traceability.categories.reduce((acc, cat) => ({
    ...acc,
    [cat.id]: { name: cat.name, icon: cat.icon }
  }), {});

  const renderCategoryGroup = (priority: 'critical' | 'high' | 'medium', title: string) => {
    const groupCategories = traceability.categories.filter(cat => cat.priority === priority);
    
    return (
      <div key={priority} className="mb-6">
        <div className={`flex items-center gap-2 mb-3 p-3 rounded-lg border ${
          priority === 'critical' ? 'bg-destructive-ghost border-destructive/20' :
          priority === 'high' ? 'bg-warning-ghost border-warning/20' :
          'bg-info-ghost border-info/20'
        }`}>
          <div className={`w-3 h-3 rounded-sm ${
            priority === 'critical' ? 'bg-destructive animate-pulse' :
            priority === 'high' ? 'bg-warning' :
            'bg-info'
          }`}></div>
          <h4 className={`text-xs font-semibold uppercase tracking-wide ${
            priority === 'critical' ? 'text-destructive' :
            priority === 'high' ? 'text-warning' :
            'text-info'
          }`}>
            {title} ({groupCategories.length})
          </h4>
        </div>
        
        <div className="space-y-3">
          {groupCategories.map((category) => (
            <Card
              key={category.id}
              className={`card-sophisticated p-4 cursor-pointer transition-all duration-300 hover-sophisticated group ${
                category.isActive ? 'ring-2 border-primary bg-primary-subtle shadow-lg scale-[1.01]' : 'hover:shadow-md'
              }`}
              onMouseEnter={() => {
                traceability.handleCategoryHover(category.id);
              }}
              onMouseLeave={() => traceability.handleCategoryHover(null)}
              style={{
                borderLeft: `4px solid ${category.color}`,
              }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className={`icon-container icon-container-md transition-all duration-300 ${
                    category.isActive ? 'scale-110 shadow-md' : 'group-hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: `${category.color}20`,
                    color: category.color,
                    border: `1px solid ${category.color}`
                  }}
                >
                  {category.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-label font-semibold">{category.name}</h4>
                    <Badge 
                      className={`text-2xs px-2 py-0.5 ${ 
                        category.priority === 'critical' ? 'bg-destructive-subtle text-destructive border-destructive' :
                        category.priority === 'high' ? 'bg-warning-subtle text-warning border-warning' :
                        'bg-info-subtle text-info border-info'
                      }`}
                    >
                      {category.priority.toUpperCase()}
                    </Badge>
                    {category.isActive && (
                      <div className="realtime-activity-dot"></div>
                    )}
                  </div>
                  <p className="text-2xs text-muted-foreground mb-3 leading-relaxed">{category.description}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className={`text-metric-small font-bold transition-all duration-300 ${
                        category.isActive ? 'scale-110' : ''
                      }`} style={{ color: category.color }}>
                        {category.extractionCount}
                      </div>
                      <div className="text-2xs text-muted-foreground">items</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-metric-small font-bold text-confidence-high transition-all duration-300 ${
                        category.isActive ? 'scale-110' : ''
                      }`}>
                        {category.avgConfidence}%
                      </div>
                      <div className="text-2xs text-muted-foreground">confidence</div>
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden mt-1">
                        <div 
                          className="h-full rounded-full transition-all duration-700"
                          style={{ 
                            backgroundColor: category.color,
                            width: `${category.avgConfidence}%`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category Items */}
              <div className="mt-4 space-y-2">
                {traceability.items
                  .filter(item => item.categoryId === category.id)
                  .slice(0, 2)
                  .map((item) => (
                    <div
                      key={item.id}
                      id={`extraction-${item.id}`}
                      className={`glass-morphism-card p-3 cursor-pointer transition-all duration-200 hover-sophisticated ${
                        item.isTraceHighlighted || traceability.selectedItem === item.id 
                          ? 'ring-2 ring-opacity-70 shadow-md scale-[1.02] bg-background' 
                          : 'hover:bg-background-elevated'
                      }`}
                      style={{
                        ringColor: item.isTraceHighlighted ? category.color : 'transparent',
                      }}
                      onMouseEnter={() => traceability.handleItemHover(item.id)}
                      onMouseLeave={() => traceability.handleItemHover(null)}
                      onClick={() => traceability.handleItemSelect(item.id)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium leading-relaxed">{item.text}</p>
                          <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <Badge 
                              variant="outline" 
                              className="text-2xs h-5"
                              style={{ borderColor: category.color, color: category.color }}
                            >
                              <FileText className="w-3 h-3 mr-1" />
                              Page {item.page}
                            </Badge>
                            <Badge 
                              className={`text-2xs h-5 ${
                                item.confidence >= 90 ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                                item.confidence >= 80 ? 'bg-confidence-medium-subtle text-confidence-medium border-confidence-medium' :
                                'bg-confidence-low-subtle text-confidence-low border-confidence-low'
                              }`}
                            >
                              <TrendingUp className="w-3 h-3 mr-1" />
                              {item.confidence}%
                            </Badge>
                            <Badge 
                              variant="outline"
                              className={`text-2xs h-5 ${
                                item.extractionType === 'direct' 
                                  ? 'border-confidence-high text-confidence-high' 
                                  : 'border-warning text-warning'
                              }`}
                            >
                              {item.extractionType === 'direct' ? '📄 Direct' : '🔍 Inferred'}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                          {item.isTraceHighlighted && (
                            <div className="w-2 h-2 rounded-full animate-pulse bg-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Left Panel - Reusable Traceability Categories */}
      <div className="w-96 bg-background-subtle border-r border-border flex flex-col">
        {/* Header with Traceability Controls */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading-subsection text-primary">Reusable Traceability</h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => traceability.updateConfig({ showTraceLines: !traceability.config.showTraceLines })}
                className={`text-2xs h-7 ${traceability.config.showTraceLines ? 'bg-primary-subtle' : ''}`}
              >
                <Link className="w-3 h-3 mr-1" />
                {traceability.config.showTraceLines ? 'Hide' : 'Show'} Traces
              </Button>
              <Badge className="status-automated">
                <Sparkles className="w-3 h-3" />
                Reusable System
              </Badge>
            </div>
          </div>
          
          {/* Interactive Status */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-confidence-high rounded-full animate-pulse"></div>
              <span className="text-2xs text-confidence-high font-medium">Reusable Traceability Active</span>
            </div>
            {!traceability.hoveredCategory && !traceability.hoveredItem && (
              <div className="p-2 bg-warning-ghost rounded-md border border-warning/20">
                <div className="text-2xs text-warning font-medium">💡 Hover categories to see PDF highlights!</div>
              </div>
            )}
            {traceability.hoveredCategory && (
              <div className="p-2 bg-primary-ghost rounded-md border border-primary/20">
                <div className="text-2xs text-primary font-medium">
                  🎯 Highlighting {traceability.categories.find(c => c.id === traceability.hoveredCategory)?.name} extractions
                </div>
              </div>
            )}
          </div>
          
          {/* Statistics */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-background rounded-lg border border-border">
              <div className="metric-primary text-center">{traceability.stats.totalItems}</div>
              <div className="text-2xs text-center text-muted-foreground">Total Items</div>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border">
              <div className="text-confidence-high text-center font-bold text-lg">{traceability.stats.avgConfidence}%</div>
              <div className="text-2xs text-center text-muted-foreground">Avg Confidence</div>
            </div>
          </div>
          
          {/* Priority Summary */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-destructive-ghost rounded border border-destructive/20">
              <div className="text-destructive font-bold">{traceability.stats.categoryCounts.critical || 0}</div>
              <div className="text-2xs text-destructive/70">Critical</div>
            </div>
            <div className="p-2 bg-warning-ghost rounded border border-warning/20">
              <div className="text-warning font-bold">{traceability.stats.categoryCounts.high || 0}</div>
              <div className="text-2xs text-warning/70">High</div>
            </div>
            <div className="p-2 bg-info-ghost rounded border border-info/20">
              <div className="text-info font-bold">{traceability.stats.categoryCounts.medium || 0}</div>
              <div className="text-2xs text-info/70">Medium</div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            {renderCategoryGroup('critical', 'Critical Priority')}
            {renderCategoryGroup('high', 'High Priority')}
            {renderCategoryGroup('medium', 'Medium Priority')}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel - PDF Viewer */}
      <div className="flex-1 flex flex-col">
        {/* PDF Toolbar */}
        <div className="bg-background-elevated border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const newPage = Math.max(1, traceability.currentPage - 1);
                  traceability.setCurrentPage(newPage);
                  setCurrentPage(newPage);
                }}
                disabled={traceability.currentPage <= 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={traceability.currentPage}
                  onChange={(e) => {
                    const page = parseInt(e.target.value);
                    if (page >= 1 && page <= totalPages) {
                      traceability.setCurrentPage(page);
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
                onClick={() => {
                  const newPage = Math.min(totalPages, traceability.currentPage + 1);
                  traceability.setCurrentPage(newPage);
                  setCurrentPage(newPage);
                }}
                disabled={traceability.currentPage >= totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleZoomOut}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-caption w-12 text-center">{zoom}%</span>
              <Button variant="outline" size="sm" onClick={handleZoomIn}>
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <Badge variant="outline">
                <Zap className="w-3 h-3 mr-1" />
                {traceability.stats.currentPageItemCount} on page
              </Badge>
              <Badge className="status-completed">
                <Sparkles className="w-3 h-3" />
                Reusable Demo
              </Badge>
            </div>
          </div>
        </div>

        {/* PDF Content Area with Reusable Highlighting */}
        <div className="flex-1 overflow-auto bg-gray-100 p-8 relative">
          <div className="mx-auto max-w-4xl relative">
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
              <div className="prose prose-sm max-w-none leading-relaxed user-select-text">
                <h1 className="text-center mb-6">REUSABLE TRACEABILITY SYSTEM</h1>
                <h2 className="text-center mb-8 text-muted-foreground">Architecture & Implementation Demo</h2>
                
                <div className="space-y-6">
                  <section>
                    <h3>Page {traceability.currentPage}: Reusable Architecture Demonstration</h3>
                    <p>
                      This document demonstrates the reusable traceability system built with custom hooks and 
                      configurable components. The system extracts the sophisticated highlighting and cross-reference 
                      capabilities into reusable pieces.
                    </p>
                    
                    <p>
                      The architecture includes <span className="decisions-highlight">useTraceability</span> hook for state management, 
                      <span className="decisions-highlight">usePDFHighlighting</span> for visual rendering, and configurable 
                      theme and animation systems.
                    </p>
                  </section>
                  
                  {traceability.currentPage === 1 && (
                    <div className="relative">
                      <p>System must handle 10,000 concurrent users with 99.9% uptime requirements for enterprise deployment.</p>
                      <p>Microservices architecture with event-driven communication patterns enables scalable system design.</p>
                      <p>OAuth 2.0 authentication with JWT tokens provides secure access control mechanisms.</p>
                    </div>
                  )}
                  
                  {traceability.currentPage === 2 && (
                    <div className="relative">
                      <p>API response time under 200ms for 95% of requests ensures optimal user experience.</p>
                      <p>RESTful APIs for third-party system integration provide flexible connectivity options.</p>
                    </div>
                  )}
                  
                  {traceability.currentPage === 3 && (
                    <div className="relative">
                      <p>Real-time data synchronization across all client applications maintains data consistency.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Reusable PDF Annotations */}
              {pdfHighlighting.getPageAnnotations(
                traceability.currentPage,
                traceability.handleItemHover,
                traceability.handleItemSelect,
                categoryDataLookup
              )}
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-background-elevated border-t border-border p-2">
          <div className="flex items-center justify-between text-caption text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>Page {traceability.currentPage} of {totalPages}</span>
              <span>•</span>
              <span>{traceability.stats.currentPageItemCount} extractions on this page</span>
              <span>•</span>
              <span>Reusable Traceability System</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Hooks: useTraceability + usePDFHighlighting</span>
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