import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './ui/sonner';

// Import our new components
import { PDFUploadManager } from './PDFUploadManager';
import { EnhancedPDFViewer } from './EnhancedPDFViewer';
import { PDFSearchAndFilters } from './PDFSearchAndFilters';
import { PDFExportManager } from './PDFExportManager';
import { SplitScreenExtractionInterface } from './SplitScreenExtractionInterface';
import { toast } from 'sonner@2.0.3';

import { 
  FileText,
  Search,
  Download,
  Brain,
  BarChart3,
  Settings,
  Eye,
  Upload,
  Target,
  Zap,
  Link,
  ExternalLink,
  TrendingUp,
  Info,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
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
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Users,
  Activity,
  Cpu,
  Globe,
  EyeOff
} from 'lucide-react';

interface TextSelection {
  text: string;
  page: number;
  startOffset: number;
  endOffset: number;
  boundingRect: DOMRect;
}

interface SearchResult {
  id: string;
  text: string;
  page: number;
  confidence: number;
  category?: string;
  context: string;
  matchType: 'exact' | 'partial' | 'semantic';
}

interface FilterState {
  confidence: [number, number];
  categories: string[];
  dateRange: string;
  importance: string[];
  sourceType: string[];
}

// Ver II Specific Interfaces
interface Extraction {
  id: string;
  text: string;
  page: number;
  categoryId: string;
  confidence: number;
  timestamp: string;
  businessImpact: string;
  extractionType: 'direct_quote' | 'inferred' | 'derived';
  regulatoryFlag?: 'HIPAA' | 'GDPR' | 'SOX';
  costImpact?: number;
}

interface Category {
  id: string;
  name: string;
  description: string;
  priority: 'critical' | 'high' | 'medium';
  color: string;
  count: number;
  businessImpact: string;
  icon: React.ReactNode;
}

// ========================================
// COMPLETE 20-CATEGORY ENTERPRISE SYSTEM
// ========================================

const enterpriseCategories = [
  // Critical Priority Categories (7)
  "Strategic Objectives & Goals",
  "Quality Standards & Requirements", 
  "Compliance & Regulatory Constraints",
  "AI Agent Specifications & Requirements",
  "Success Metrics & KPIs",
  "Technology Stack & Tools",
  "Security & Privacy Protocols",
  
  // High Priority Categories (8)
  "Process Workflows & Steps",
  "Classification Taxonomy & Hierarchies",
  "Annotation Specifications & Guidelines",
  "Measurement & Quantification Methods",
  "Domain Knowledge & Expertise",
  "Timeline & Throughput Requirements",
  "Training & Capability Requirements",
  "Integration & System Dependencies",
  
  // Medium Priority Categories (5)
  "Data Format & Structure Specifications",
  "Quality Assurance & Testing Protocols",
  "Edge Cases & Exception Handling",
  "Feedback & Continuous Improvement",
  "User Experience & Interface Design"
];

// Mock data for extractions
interface Extraction {
  id: string;
  text: string;
  page: number;
  categoryId: string;
  confidence: number;
  timestamp: string;
  boundingBox?: { x: number; y: number; width: number; height: number };
  regulatoryFlag?: 'HIPAA' | 'GDPR' | 'SOX' | 'PCI-DSS';
  costImpact?: number;
  businessImpact: string;
  extractionType: 'direct_quote' | 'inferred';
}

interface Category {
  id: string;
  name: string;
  description: string;
  priority: 'critical' | 'high' | 'medium';
  color: string;
  count: number;
  businessImpact: string;
  icon: React.ReactNode;
}

const mockCategories: Category[] = [
  // 🔴 Critical Priority Categories (7)
  {
    id: 'strategic-objectives',
    name: 'Strategic Objectives & Goals',
    description: 'Business goals, strategic outcomes, and success targets',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 12,
    businessImpact: 'Direct ROI, strategic alignment',
    icon: <Target className="w-4 h-4" />
  },
  {
    id: 'quality-requirements',
    name: 'Quality Standards & Requirements',
    description: 'Accuracy thresholds, quality gates, error tolerance',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 8,
    businessImpact: 'Customer satisfaction, compliance',
    icon: <Shield className="w-4 h-4" />
  },
  {
    id: 'compliance-constraints',
    name: 'Compliance & Regulatory Constraints',
    description: 'Regulatory requirements (HIPAA, GDPR, SOX)',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 6,
    businessImpact: 'Avoid fines, maintain certifications',
    icon: <Lock className="w-4 h-4" />
  },
  {
    id: 'ai-agent-requirements',
    name: 'AI Agent Specifications & Requirements',
    description: 'AI capabilities, performance, model constraints',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 15,
    businessImpact: 'Technical feasibility, cost efficiency',
    icon: <Brain className="w-4 h-4" />
  },
  {
    id: 'success-metrics',
    name: 'Success Metrics & KPIs',
    description: 'Performance indicators, time reduction targets, cost savings',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 9,
    businessImpact: 'Prove ROI, justify investment',
    icon: <TrendingUp className="w-4 h-4" />
  },
  {
    id: 'tools-technology',
    name: 'Technology Stack & Tools',
    description: 'Infrastructure, API integrations, platforms',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 11,
    businessImpact: 'Implementation cost, timeline',
    icon: <Settings className="w-4 h-4" />
  },
  {
    id: 'security-privacy',
    name: 'Security & Privacy Protocols',
    description: 'Data protection, access controls, encryption',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 8,
    businessImpact: 'Risk mitigation, trust',
    icon: <Shield className="w-4 h-4" />
  },
  
  // 🟡 High Priority Categories (8)
  {
    id: 'workflow-steps',
    name: 'Process Workflows & Steps',
    description: 'Process flows (3-6 steps, 30min-4hr SLAs)',
    priority: 'high',
    color: 'var(--warning)',
    count: 18,
    businessImpact: 'Operational efficiency',
    icon: <Workflow className="w-4 h-4" />
  },
  {
    id: 'classification-taxonomy',
    name: 'Classification Taxonomy & Hierarchies',
    description: 'Categories and hierarchies',
    priority: 'high',
    color: 'var(--warning)',
    count: 14,
    businessImpact: 'Data organization',
    icon: <TreePine className="w-4 h-4" />
  },
  {
    id: 'annotation-specs',
    name: 'Annotation Specifications & Guidelines',
    description: 'Marking requirements and standards',
    priority: 'high',
    color: 'var(--warning)',
    count: 12,
    businessImpact: 'Quality consistency',
    icon: <PenTool className="w-4 h-4" />
  },
  {
    id: 'measurement-quantification',
    name: 'Measurement & Quantification Methods',
    description: 'Metrics and scales',
    priority: 'high',
    color: 'var(--warning)',
    count: 10,
    businessImpact: 'Performance tracking',
    icon: <Ruler className="w-4 h-4" />
  },
  {
    id: 'domain-knowledge',
    name: 'Domain Knowledge & Expertise',
    description: 'Expertise requirements',
    priority: 'high',
    color: 'var(--warning)',
    count: 9,
    businessImpact: 'Subject matter accuracy',
    icon: <BookOpen className="w-4 h-4" />
  },
  {
    id: 'time-throughput',
    name: 'Timeline & Throughput Requirements',
    description: 'Speed and volume needs',
    priority: 'high',
    color: 'var(--warning)',
    count: 13,
    businessImpact: 'Scalability planning',
    icon: <Clock className="w-4 h-4" />
  },
  {
    id: 'training-requirements',
    name: 'Training & Capability Requirements',
    description: 'Human and AI training needs',
    priority: 'high',
    color: 'var(--warning)',
    count: 7,
    businessImpact: 'Implementation readiness',
    icon: <GraduationCap className="w-4 h-4" />
  },
  {
    id: 'integration-dependencies',
    name: 'Integration & System Dependencies',
    description: 'System connections',
    priority: 'high',
    color: 'var(--warning)',
    count: 16,
    businessImpact: 'Technical complexity',
    icon: <Network className="w-4 h-4" />
  },
  
  // 🟢 Medium Priority Categories (5)
  {
    id: 'data-format-structure',
    name: 'Data Format & Structure Specifications',
    description: 'I/O specifications',
    priority: 'medium',
    color: 'var(--info)',
    count: 11,
    businessImpact: 'Data pipeline design',
    icon: <Database className="w-4 h-4" />
  },
  {
    id: 'quality-assurance-testing',
    name: 'Quality Assurance & Testing Protocols',
    description: 'Verification methods',
    priority: 'medium',
    color: 'var(--info)',
    count: 8,
    businessImpact: 'Reliability assurance',
    icon: <CheckCircle2 className="w-4 h-4" />
  },
  {
    id: 'edge-cases-exceptions',
    name: 'Edge Cases & Exception Handling',
    description: 'Unusual scenarios',
    priority: 'medium',
    color: 'var(--info)',
    count: 6,
    businessImpact: 'Robustness planning',
    icon: <AlertTriangle className="w-4 h-4" />
  },
  {
    id: 'feedback-iteration',
    name: 'Feedback & Continuous Improvement',
    description: 'Improvement cycles',
    priority: 'medium',
    color: 'var(--info)',
    count: 9,
    businessImpact: 'Continuous improvement',
    icon: <RefreshCw className="w-4 h-4" />
  },
  {
    id: 'user-experience-interface',
    name: 'User Experience & Interface Design',
    description: 'Usability requirements',
    priority: 'medium',
    color: 'var(--info)',
    count: 10,
    businessImpact: 'User adoption',
    icon: <Users className="w-4 h-4" />
  }
];

const mockExtractions: Extraction[] = [
  // Strategic Objectives & Goals
  {
    id: 'ext-1',
    text: '95% accuracy threshold required across all automated extraction processes',
    page: 3,
    categoryId: 'strategic-objectives',
    confidence: 96,
    timestamp: '1 min ago',
    businessImpact: 'Critical for maintaining service quality and customer trust',
    extractionType: 'direct_quote',
    regulatoryFlag: 'SOX',
    costImpact: 450000
  },
  {
    id: 'ext-2',
    text: 'Target 50% reduction in manual annotation workload through automation',
    page: 3,
    categoryId: 'strategic-objectives',
    confidence: 94,
    timestamp: '2 min ago',
    businessImpact: 'Significant cost savings and improved operational efficiency',
    extractionType: 'direct_quote',
    costImpact: 2500000
  },

  // Quality Standards & Requirements
  {
    id: 'ext-3',
    text: '99.5% uptime SLA with maximum 2-minute response time for critical alerts',
    page: 5,
    categoryId: 'quality-requirements',
    confidence: 98,
    timestamp: '3 min ago',
    businessImpact: 'Essential for enterprise customer satisfaction',
    extractionType: 'direct_quote',
    regulatoryFlag: 'SOX'
  },
  {
    id: 'ext-4',
    text: 'End-to-end traceability for all extractions with confidence scoring',
    page: 5,
    categoryId: 'quality-requirements',
    confidence: 97,
    timestamp: '4 min ago',
    businessImpact: 'Ensures accountability and regulatory compliance',
    extractionType: 'direct_quote',
    regulatoryFlag: 'GDPR'
  },

  // Compliance & Regulatory Constraints
  {
    id: 'ext-5',
    text: 'HIPAA compliance required for all patient data handling and storage systems',
    page: 7,
    categoryId: 'compliance-constraints',
    confidence: 99,
    timestamp: '5 min ago',
    businessImpact: 'Legal compliance essential for healthcare market entry',
    extractionType: 'direct_quote',
    regulatoryFlag: 'HIPAA',
    costImpact: 150000
  },
  {
    id: 'ext-6',
    text: 'GDPR data protection regulations must be enforced for EU patient records',
    page: 7,
    categoryId: 'compliance-constraints',
    confidence: 98,
    timestamp: '6 min ago',
    businessImpact: 'Critical for European market expansion',
    extractionType: 'direct_quote',
    regulatoryFlag: 'GDPR',
    costImpact: 200000
  },

  // AI Agent Specifications & Requirements
  {
    id: 'ext-7',
    text: 'Multi-modal transformer architecture for document analysis with 8 specialized agents',
    page: 9,
    categoryId: 'ai-agent-requirements',
    confidence: 93,
    timestamp: '7 min ago',
    businessImpact: 'Enables comprehensive document understanding',
    extractionType: 'direct_quote',
    costImpact: 180000
  },
  {
    id: 'ext-8',
    text: 'Meta-Agentic Orchestration system creating autonomous learning workflows',
    page: 10,
    categoryId: 'ai-agent-requirements',
    confidence: 91,
    timestamp: '8 min ago',
    businessImpact: 'Advanced AI capability for competitive advantage',
    extractionType: 'inferred',
    costImpact: 300000
  },

  // Success Metrics & KPIs
  {
    id: 'ext-9',
    text: '60% reduction in manual annotation time with measurable ROI within 6 months',
    page: 12,
    categoryId: 'success-metrics',
    confidence: 89,
    timestamp: '9 min ago',
    businessImpact: 'Quantifiable business value and ROI justification',
    extractionType: 'direct_quote',
    costImpact: 1200000
  },

  // Technology Stack & Tools
  {
    id: 'ext-10',
    text: 'Microservices architecture with Kubernetes orchestration for scalability',
    page: 14,
    categoryId: 'tools-technology',
    confidence: 95,
    timestamp: '10 min ago',
    businessImpact: 'Enables horizontal scaling and independent deployment',
    extractionType: 'direct_quote'
  },
  {
    id: 'ext-11',
    text: 'Redis caching layer for sub-200ms response times',
    page: 14,
    categoryId: 'tools-technology',
    confidence: 93,
    timestamp: '11 min ago',
    businessImpact: 'Critical for user experience and system performance',
    extractionType: 'direct_quote'
  },

  // Security & Privacy Protocols
  {
    id: 'ext-12',
    text: 'End-to-end encryption required for all data transmission and storage',
    page: 16,
    categoryId: 'security-privacy',
    confidence: 97,
    timestamp: '12 min ago',
    businessImpact: 'Essential for data protection and customer trust',
    extractionType: 'direct_quote',
    regulatoryFlag: 'PCI-DSS'
  },

  // Process Workflows & Steps
  {
    id: 'ext-13',
    text: 'Auto-Extraction → Human Review → Enhancement workflow pipeline',
    page: 18,
    categoryId: 'workflow-steps',
    confidence: 88,
    timestamp: '13 min ago',
    businessImpact: 'Optimizes human resources while maintaining quality',
    extractionType: 'inferred'
  },
  {
    id: 'ext-14',
    text: '3-layer architecture: Knowledge Graph Universe, Meta-Agentic Orchestration, Workflow Intelligence',
    page: 18,
    categoryId: 'workflow-steps',
    confidence: 92,
    timestamp: '14 min ago',
    businessImpact: 'Comprehensive platform architecture design',
    extractionType: 'direct_quote'
  },

  // Additional extractions across remaining categories...
  {
    id: 'ext-15',
    text: 'Medical imaging taxonomy: Normal, Abnormal, Suspicious, Critical classification',
    page: 20,
    categoryId: 'classification-taxonomy',
    confidence: 87,
    timestamp: '15 min ago',
    businessImpact: 'Standardized medical classification system',
    extractionType: 'direct_quote'
  }
];



export function CompletePDFPlatformVerII() {
  const [activeTab, setActiveTab] = useState('upload');
  const [selectedFileId, setSelectedFileId] = useState<string | null>('doc-medical-imaging-v2.1');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  
  const totalPages = 24; // Realistic enterprise document length

  const handleFileSelect = (fileId: string) => {
    setSelectedFileId(fileId);
    setActiveTab('analysis');
    toast.success('Document loaded successfully');
  };

  const handleTextSelect = (selection: TextSelection) => {
    console.log('Text selected:', selection);
  };

  const handleSearch = (query: string, filters: FilterState) => {
    setSearchQuery(query);
    console.log('Search initiated:', query, filters);
  };

  const handleSearchResultSelect = (result: SearchResult) => {
    setCurrentPage(result.page);
    setActiveTab('analysis');
    console.log('Jumping to search result:', result);
  };

  const handleCrossTabNavigation = (tab: string, page: number, extractionId?: string) => {
    setActiveTab(tab);
    setCurrentPage(page);
    
    if (extractionId) {
      localStorage.setItem('highlightExtraction', extractionId);
      console.log('Cross-tab navigation to:', { tab, page, extractionId });
      
      setTimeout(() => {
        const element = document.getElementById(`trace-${extractionId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlight-extraction');
          setTimeout(() => element.classList.remove('highlight-extraction'), 2500);
        }
      }, 500);
    }
    
    toast.success(`📍 Navigated to ${tab.toUpperCase()} tab • Page ${page}${extractionId ? ' • Text highlighted' : ''}`, { 
      duration: 3000,
    });
  };

  const handleExport = (format: string, options: any) => {
    console.log('Export initiated:', format, options);
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'upload': return <Upload className="w-4 h-4" />;
      case 'analysis': return <Eye className="w-4 h-4" />;
      case 'extraction': return <Target className="w-4 h-4" />;
      case 'traceability': return <Link className="w-4 h-4" />;
      case 'search': return <Search className="w-4 h-4" />;
      case 'export': return <Download className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Toaster />
      
      {/* EXACT SAME Header as Ver I with Enterprise Header */}
      <div className="bg-subtle-neutral border-b px-4 py-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-lg font-semibold text-primary">PDF Analysis Platform</h1>
            </div>
            <div className="text-caption text-muted-foreground">
              Enterprise document intelligence
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="status-automated text-2xs">
              <Brain className="w-3 h-3" />
              AI Active
            </Badge>
            {selectedFileId && (
              <Badge variant="outline" className="text-2xs">
                <FileText className="w-3 h-3 mr-1" />
                Document Ready
              </Badge>
            )}
            <Badge className="status-completed text-2xs">
              <Cpu className="w-3 h-3" />
              Ver II
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Interface */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          {/* EXACT SAME Tab Navigation as Ver I */}
          <div className="bg-background border-b px-4 py-1 flex-shrink-0">
            <div className="grid grid-cols-6 w-full max-w-3xl h-9">
              <Button
                variant={activeTab === 'upload' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('upload')}
                className="flex items-center gap-1 text-xs"
              >
                {getTabIcon('upload')}
                Upload
              </Button>
              <Button
                variant={activeTab === 'analysis' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('analysis')}
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('analysis')}
                Analysis
              </Button>
              <Button
                variant={activeTab === 'extraction' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('extraction')}
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('extraction')}
                Extraction
              </Button>
              <Button
                variant={activeTab === 'traceability' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('traceability')}
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('traceability')}
                Traceability
              </Button>
              <Button
                variant={activeTab === 'search' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('search')}
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('search')}
                Search
              </Button>
              <Button
                variant={activeTab === 'export' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('export')}
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('export')}
                Export
              </Button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            {/* Upload & Document Management */}
            {activeTab === 'upload' && (
              <div className="h-full p-4 overflow-auto">
                <PDFUploadManager
                  onFileSelect={handleFileSelect}
                  selectedFileId={selectedFileId}
                />
              </div>
            )}

            {/* Enhanced PDF Analysis */}
            {activeTab === 'analysis' && (
              <div className="h-full overflow-hidden">
                {selectedFileId ? (
                  <EnhancedPDFViewer
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    onTextSelect={handleTextSelect}
                    searchQuery={searchQuery}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <Card className="card-sophisticated p-8 text-center max-w-md">
                      <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-heading-subsection mb-2">No Document Selected</h3>
                      <p className="text-body-small text-muted-foreground mb-4">
                        Upload and select a document to begin analysis
                      </p>
                      <Button onClick={() => setActiveTab('upload')}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* AI Extraction Interface */}
            {activeTab === 'extraction' && (
              <div className="h-full overflow-hidden">
                {selectedFileId ? (
                  <SplitScreenExtractionInterface />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <Card className="card-sophisticated p-8 text-center max-w-md">
                      <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-heading-subsection mb-2">No Document Selected</h3>
                      <p className="text-body-small text-muted-foreground mb-4">
                        Select a document to begin AI-powered extraction
                      </p>
                      <Button onClick={() => setActiveTab('upload')}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* Ver II Specific Traceability Interface */}
            {activeTab === 'traceability' && (
              <div className="h-full overflow-hidden">
                {selectedFileId ? (
                  <VerIITraceabilityInterface 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    onCrossTabNavigation={handleCrossTabNavigation}
                    mockExtractions={mockExtractions}
                    mockCategories={mockCategories}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <Card className="card-sophisticated p-8 text-center max-w-md">
                      <Link className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-heading-subsection mb-2">No Document Selected</h3>
                      <p className="text-body-small text-muted-foreground mb-4">
                        Select a document to view extraction-to-source traceability mapping
                      </p>
                      <Button onClick={() => setActiveTab('upload')}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* Advanced Search */}
            {activeTab === 'search' && (
              <div className="h-full p-4 overflow-auto">
                {selectedFileId ? (
                  <PDFSearchAndFilters
                    onSearch={handleSearch}
                    onResultSelect={handleSearchResultSelect}
                    availableCategories={enterpriseCategories}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <Card className="card-sophisticated p-8 text-center max-w-md">
                      <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-heading-subsection mb-2">No Document Selected</h3>
                      <p className="text-body-small text-muted-foreground mb-4">
                        Select a document to enable advanced search capabilities
                      </p>
                      <Button onClick={() => setActiveTab('upload')}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* Export & Sharing */}
            {activeTab === 'export' && (
              <div className="h-full p-4 overflow-auto">
                {selectedFileId ? (
                  <PDFExportManager
                    documentName="Enterprise_AI_Development_Platform_v4.0.pdf"
                    extractionCount={mockExtractions.length}
                    onExport={handleExport}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <Card className="card-sophisticated p-8 text-center max-w-md">
                      <Download className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-heading-subsection mb-2">No Document Selected</h3>
                      <p className="text-body-small text-muted-foreground mb-4">
                        Select a document to export analysis results
                      </p>
                      <Button onClick={() => setActiveTab('upload')}>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </Card>
                  </div>
                )}
              </div>
            )}
          </div>
        </Tabs>
      </div>

      {/* EXACT SAME Status Bar as Ver I */}
      <div className="bg-subtle-neutral border-t px-4 py-1 flex-shrink-0">
        <div className="flex items-center justify-between text-2xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>
              {selectedFileId ? `Enterprise_AI_Development_Platform_v4.0.pdf` : 'No document selected'}
            </span>
            {selectedFileId && (
              <>
                <span className="text-primary">•</span>
                <span>Page {currentPage}/{totalPages}</span>
                <span className="text-primary">•</span>
                <span className="text-confidence-high">{mockExtractions.length} extractions across 20 categories</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-2xs">
              Ver II Enhanced
            </Badge>
            <span className="text-primary">Enterprise Grade</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ========================================
// VER II SPECIFIC TRACEABILITY INTERFACE
// ========================================

function VerIITraceabilityInterface({ 
  currentPage, 
  totalPages,
  onPageChange,
  onCrossTabNavigation,
  mockExtractions,
  mockCategories
}: { 
  currentPage: number; 
  totalPages: number;
  onPageChange: (page: number) => void; 
  onCrossTabNavigation: (tab: string, page: number, extractionId?: string) => void;
  mockExtractions: Extraction[];
  mockCategories: Category[];
}) {
  const [hoveredExtraction, setHoveredExtraction] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [selectedExtraction, setSelectedExtraction] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);

  // Process categories for display
  const categoriesWithStats = mockCategories.map(category => ({
    ...category,
    extractionCount: mockExtractions.filter(ext => ext.categoryId === category.id).length,
    avgConfidence: Math.round(
      mockExtractions.filter(ext => ext.categoryId === category.id)
        .reduce((sum, ext) => sum + ext.confidence, 0) / 
      Math.max(1, mockExtractions.filter(ext => ext.categoryId === category.id).length)
    ),
    isActive: hoveredCategory === category.id
  }));

  // Get extractions for current page
  const currentPageExtractions = mockExtractions.filter(ext => ext.page === currentPage);

  const handleExtractionClick = (extractionId: string) => {
    const extraction = mockExtractions.find(ext => ext.id === extractionId);
    if (extraction) {
      setSelectedExtraction(extractionId);
      const category = mockCategories.find(cat => cat.id === extraction.categoryId);
      
      toast.success(`🎯 Extraction Located: "${extraction.text.substring(0, 40)}..." • ${category?.name || 'Unknown'} • ${extraction.confidence}% confidence`, {
        duration: 3000,
      });
    }
  };

  const getCategoryColor = (categoryId: string) => {
    const category = mockCategories.find(cat => cat.id === categoryId);
    return category?.color || 'var(--primary)';
  };

  // Generate realistic PDF content with embedded extractions
  const generatePageContent = (pageNum: number) => {
    const pageExtractions = mockExtractions.filter(ext => ext.page === pageNum);
    
    if (pageNum === 1) {
      return {
        title: "ENTERPRISE AI DEVELOPMENT PLATFORM",
        subtitle: "Intelligence Infrastructure Guidelines v4.0",
        content: `This comprehensive guide outlines the strategic implementation of our Intelligence Infrastructure for AI Development, designed to transform traditional data annotation into a competitive advantage through enterprise-grade automation and quality assurance.`
      };
    } else if (pageNum === 3) {
      return {
        title: "STRATEGIC OBJECTIVES AND PERFORMANCE BENCHMARKS",
        subtitle: "Quality Standards and Operational Goals",
        content: `Our platform must maintain the highest standards of performance and reliability. ${pageExtractions.map(ext => `The system requires ${ext.text}, which is essential for ${ext.businessImpact.toLowerCase()}.`).join(' ')} These requirements form the foundation of our enterprise-grade solution.`
      };
    } else if (pageNum === 5) {
      return {
        title: "QUALITY ASSURANCE AND SYSTEM RELIABILITY",
        subtitle: "Operational Excellence Standards",
        content: `Quality assurance is paramount in our enterprise solution. ${pageExtractions.map(ext => `We implement ${ext.text} to ensure ${ext.businessImpact.toLowerCase()}.`).join(' ')} These standards guarantee consistent performance across all deployment scenarios.`
      };
    } else if (pageNum === 7) {
      return {
        title: "COMPLIANCE AND REGULATORY FRAMEWORK",
        subtitle: "Legal and Regulatory Requirements",
        content: `Regulatory compliance is non-negotiable for enterprise deployment. ${pageExtractions.map(ext => `${ext.text} is mandatory for ${ext.businessImpact.toLowerCase()}.`).join(' ')} These regulations govern our entire operational framework.`
      };
    } else if (pageNum === 9 || pageNum === 10) {
      return {
        title: "AI ARCHITECTURE AND TECHNICAL SPECIFICATIONS",
        subtitle: "Advanced AI Systems and Implementation",
        content: `Our AI architecture represents the cutting edge of enterprise technology. ${pageExtractions.map(ext => `The platform utilizes ${ext.text}, enabling ${ext.businessImpact.toLowerCase()}.`).join(' ')} This technological foundation supports our competitive advantage.`
      };
    } else {
      return {
        title: `TECHNICAL DOCUMENTATION - PAGE ${pageNum}`,
        subtitle: "Implementation Guidelines and Specifications",
        content: `${pageExtractions.length > 0 ? 
          pageExtractions.map(ext => `${ext.text} contributes to ${ext.businessImpact.toLowerCase()}.`).join(' ') :
          `This page contains detailed technical specifications and implementation guidelines for the Intelligence Infrastructure Platform.`}`
      };
    }
  };

  const renderContentWithHighlights = (content: string) => {
    if (!currentPageExtractions.length) return content;
    
    let highlightedContent = content;
    
    currentPageExtractions.forEach(extraction => {
      const category = mockCategories.find(cat => cat.id === extraction.categoryId);
      const isHighlighted = hoveredCategory === extraction.categoryId || hoveredExtraction === extraction.id || selectedExtraction === extraction.id;
      
      const highlightSpan = `<span 
        id="trace-${extraction.id}"
        class="transition-all duration-300 cursor-pointer px-1 py-0.5 rounded-sm border ${
          isHighlighted 
            ? 'text-white font-medium shadow-lg ring-2 ring-opacity-50 scale-[1.01]' 
            : 'hover:bg-opacity-20 hover:shadow-sm hover:scale-[1.005] border-transparent'
        }"
        style="background-color: ${isHighlighted ? category?.color || 'var(--primary)' : `${category?.color || 'var(--primary)'}10`}; 
               border-color: ${isHighlighted ? category?.color || 'var(--primary)' : `${category?.color || 'var(--primary)'}30`};"
        data-extraction-id="${extraction.id}"
        title="${category?.name || 'Unknown category'} • ${extraction.confidence}% confidence • ${extraction.extractionType}"
      >${extraction.text}</span>`;
      
      highlightedContent = highlightedContent.replace(extraction.text, highlightSpan);
    });
    
    return <div dangerouslySetInnerHTML={{ __html: highlightedContent }} 
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  const extractionId = target.getAttribute('data-extraction-id');
                  if (extractionId) {
                    handleExtractionClick(extractionId);
                  }
                }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLElement;
                  const extractionId = target.getAttribute('data-extraction-id');
                  if (extractionId) {
                    setHoveredExtraction(extractionId);
                  }
                }}
                onMouseLeave={() => setHoveredExtraction(null)}
           />;
  };

  const currentPageData = generatePageContent(currentPage);

  return (
    <div className="h-full flex bg-background overflow-hidden">
      {/* Left Panel - Categories */}
      <div className="w-80 bg-background-subtle border-r border-border flex flex-col">
        <div className="p-3 border-b border-border">
          <h3 className="text-label text-primary mb-3">Ver II Traceability</h3>
          
          <div className="grid grid-cols-2 gap-2 text-2xs">
            <div className="text-center p-2 bg-background rounded">
              <div className="metric-primary text-lg">{mockExtractions.length}</div>
              <div className="text-muted-foreground">Total</div>
            </div>
            <div className="text-center p-2 bg-background rounded">
              <div className="text-confidence-high font-medium text-lg">
                {Math.round(mockExtractions.reduce((sum, ext) => sum + ext.confidence, 0) / mockExtractions.length)}%
              </div>
              <div className="text-muted-foreground">Avg Confidence</div>
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1 p-3">
          <div className="space-y-2">
            {categoriesWithStats.map((category) => (
              <Card
                key={category.id}
                className={`p-3 cursor-pointer transition-all duration-300 ${
                  category.isActive ? 'ring-2 border-primary bg-primary-subtle' : ''
                }`}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{
                  borderLeft: `4px solid ${category.color}`
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-6 h-6 rounded flex items-center justify-center"
                    style={{
                      backgroundColor: `${category.color}20`,
                      color: category.color
                    }}
                  >
                    {category.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium truncate">{category.name}</h4>
                  </div>
                </div>
                <div className="flex justify-between text-2xs text-muted-foreground">
                  <span>{category.extractionCount} items</span>
                  <span>{category.avgConfidence}%</span>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Content Area - PDF Viewer */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-background-elevated border-b border-border p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage <= 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <span className="text-sm">Page {currentPage} of {totalPages}</span>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage >= totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(50, zoom - 25))}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm min-w-[4rem] text-center">{zoom}%</span>
              <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(200, zoom + 25))}>
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>

            <Badge variant="outline" className="text-confidence-high">
              Ver II Enhanced
            </Badge>
          </div>
        </div>

        {/* PDF Content */}
        <div className="flex-1 overflow-auto bg-gray-100 p-6">
          <div className="mx-auto max-w-4xl">
            <div 
              className="bg-white shadow-xl mx-auto relative"
              style={{
                transform: `scale(${zoom / 100})`,
                transformOrigin: 'center top',
                width: '8.5in',
                minHeight: '11in',
                padding: '1in'
              }}
            >
              {/* Document Header */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2">{currentPageData.title}</h1>
                {currentPageData.subtitle && (
                  <p className="text-lg text-muted-foreground">{currentPageData.subtitle}</p>
                )}
              </div>

              {/* Document Content with Embedded Extractions */}
              <div className="leading-relaxed">
                {renderContentWithHighlights(currentPageData.content)}
              </div>

              {/* Page Footer */}
              <div className="absolute bottom-4 right-4 text-sm text-muted-foreground">
                Page {currentPage} • {currentPageExtractions.length} extractions
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}