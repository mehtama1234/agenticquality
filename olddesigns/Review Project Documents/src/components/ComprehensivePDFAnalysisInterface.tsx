import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './ui/sonner';

// Import our new components
import { PDFUploadManager } from './PDFUploadManager';
import { EnhancedPDFViewer } from './EnhancedPDFViewer';
import { PDFSearchAndFilters } from './PDFSearchAndFilters';
import { PDFExportManager } from './PDFExportManager';
import { SplitScreenExtractionInterface } from './SplitScreenExtractionInterface';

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
  Users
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

const availableCategories = [
  // Critical Priority Categories
  "Quality Requirements",
  "Compliance & Constraints", 
  "AI Agent Requirements",
  "Success Metrics",
  "Tools & Technology",
  "Cost & Pricing Constraints",
  "Security & Privacy",
  // High Priority Categories
  "Workflow Steps",
  "Classification Taxonomy",
  "Annotation Specifications",
  "Measurement & Quantification",
  "Domain Knowledge",
  "Time & Throughput",
  "Training Requirements",
  "Integration & Dependencies",
  "Data Format & Structure",
  "Quality Assurance & Testing",
  // Medium Priority Categories
  "Edge Cases & Exceptions",
  "Feedback & Iteration",
  "User Experience & Interface"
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
  // 🔴 Critical Priority Categories (Must Extract)
  {
    id: 'quality-requirements',
    name: 'Quality Requirements',
    description: 'Accuracy thresholds, quality gates, error tolerance',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 8,
    businessImpact: 'Direct ROI, customer satisfaction',
    icon: <Target className="w-4 h-4" />
  },
  {
    id: 'compliance-constraints',
    name: 'Compliance & Constraints',
    description: 'Regulatory requirements (HIPAA, GDPR, SOX)',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 6,
    businessImpact: 'Avoid fines, maintain certifications',
    icon: <Shield className="w-4 h-4" />
  },
  {
    id: 'ai-agent-requirements',
    name: 'AI Agent Requirements',
    description: 'AI capabilities, performance, model constraints',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 12,
    businessImpact: 'Technical feasibility, cost efficiency',
    icon: <Brain className="w-4 h-4" />
  },
  {
    id: 'success-metrics',
    name: 'Success Metrics',
    description: 'KPIs, time reduction targets, cost savings',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 9,
    businessImpact: 'Prove ROI, justify investment',
    icon: <TrendingUp className="w-4 h-4" />
  },
  {
    id: 'tools-technology',
    name: 'Tools & Technology',
    description: 'Infrastructure, API integrations, platforms',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 7,
    businessImpact: 'Implementation cost, timeline',
    icon: <Settings className="w-4 h-4" />
  },
  {
    id: 'cost-pricing',
    name: 'Cost & Pricing Constraints',
    description: 'Budget limits, resource allocation, scaling',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 5,
    businessImpact: 'Project viability, margins',
    icon: <DollarSign className="w-4 h-4" />
  },
  {
    id: 'security-privacy',
    name: 'Security & Privacy',
    description: 'Data protection, access controls, encryption',
    priority: 'critical',
    color: 'var(--destructive)',
    count: 8,
    businessImpact: 'Risk mitigation, trust',
    icon: <Lock className="w-4 h-4" />
  },
  
  // 🟡 High Priority Categories
  {
    id: 'workflow-steps',
    name: 'Workflow Steps',
    description: 'Process flows (3-6 steps, 30min-4hr SLAs)',
    priority: 'high',
    color: 'var(--warning)',
    count: 15,
    businessImpact: 'Operational efficiency',
    icon: <Workflow className="w-4 h-4" />
  },
  {
    id: 'classification-taxonomy',
    name: 'Classification Taxonomy',
    description: 'Categories and hierarchies',
    priority: 'high',
    color: 'var(--warning)',
    count: 11,
    businessImpact: 'Data organization',
    icon: <TreePine className="w-4 h-4" />
  },
  {
    id: 'annotation-specs',
    name: 'Annotation Specifications',
    description: 'Marking requirements and standards',
    priority: 'high',
    color: 'var(--warning)',
    count: 9,
    businessImpact: 'Quality consistency',
    icon: <PenTool className="w-4 h-4" />
  },
  {
    id: 'measurement-quantification',
    name: 'Measurement & Quantification',
    description: 'Metrics and scales',
    priority: 'high',
    color: 'var(--warning)',
    count: 7,
    businessImpact: 'Performance tracking',
    icon: <Ruler className="w-4 h-4" />
  },
  {
    id: 'domain-knowledge',
    name: 'Domain Knowledge',
    description: 'Expertise requirements',
    priority: 'high',
    color: 'var(--warning)',
    count: 6,
    businessImpact: 'Subject matter accuracy',
    icon: <BookOpen className="w-4 h-4" />
  },
  {
    id: 'time-throughput',
    name: 'Time & Throughput',
    description: 'Speed and volume needs',
    priority: 'high',
    color: 'var(--warning)',
    count: 8,
    businessImpact: 'Scalability planning',
    icon: <Clock className="w-4 h-4" />
  },
  {
    id: 'training-requirements',
    name: 'Training Requirements',
    description: 'Human and AI training needs',
    priority: 'high',
    color: 'var(--warning)',
    count: 5,
    businessImpact: 'Implementation readiness',
    icon: <GraduationCap className="w-4 h-4" />
  },
  {
    id: 'integration-dependencies',
    name: 'Integration & Dependencies',
    description: 'System connections',
    priority: 'high',
    color: 'var(--warning)',
    count: 10,
    businessImpact: 'Technical complexity',
    icon: <Network className="w-4 h-4" />
  },
  {
    id: 'data-format-structure',
    name: 'Data Format & Structure',
    description: 'I/O specifications',
    priority: 'high',
    color: 'var(--warning)',
    count: 12,
    businessImpact: 'Data pipeline design',
    icon: <Database className="w-4 h-4" />
  },
  {
    id: 'quality-assurance-testing',
    name: 'Quality Assurance & Testing',
    description: 'Verification methods',
    priority: 'high',
    color: 'var(--warning)',
    count: 9,
    businessImpact: 'Reliability assurance',
    icon: <CheckCircle2 className="w-4 h-4" />
  },
  
  // 🟢 Medium Priority Categories
  {
    id: 'edge-cases-exceptions',
    name: 'Edge Cases & Exceptions',
    description: 'Unusual scenarios',
    priority: 'medium',
    color: 'var(--info)',
    count: 4,
    businessImpact: 'Robustness planning',
    icon: <AlertTriangle className="w-4 h-4" />
  },
  {
    id: 'feedback-iteration',
    name: 'Feedback & Iteration',
    description: 'Improvement cycles',
    priority: 'medium',
    color: 'var(--info)',
    count: 6,
    businessImpact: 'Continuous improvement',
    icon: <RefreshCw className="w-4 h-4" />
  },
  {
    id: 'user-experience-interface',
    name: 'User Experience & Interface',
    description: 'Usability requirements',
    priority: 'medium',
    color: 'var(--info)',
    count: 7,
    businessImpact: 'User adoption',
    icon: <Users className="w-4 h-4" />
  }
];

const mockExtractions: Extraction[] = [
  // Critical Priority Extractions
  {
    id: 'ext-1',
    text: '95% accuracy threshold required across all automated extraction processes',
    page: 3,
    categoryId: 'quality-requirements',
    confidence: 96,
    timestamp: '1 min ago'
  },
  {
    id: 'ext-2',
    text: '99.5% uptime SLA with maximum 2-minute response time for critical alerts',
    page: 3,
    categoryId: 'quality-requirements',
    confidence: 94,
    timestamp: '2 min ago'
  },
  {
    id: 'ext-3',
    text: 'HIPAA compliance required for all patient data handling and storage systems',
    page: 5,
    categoryId: 'compliance-constraints',
    confidence: 98,
    timestamp: '3 min ago'
  },
  {
    id: 'ext-4',
    text: 'GDPR data protection regulations must be enforced for EU patient records',
    page: 5,
    categoryId: 'compliance-constraints',
    confidence: 97,
    timestamp: '4 min ago'
  },
  {
    id: 'ext-5',
    text: 'AI models must achieve minimum 90% precision and 85% recall on validation datasets',
    page: 7,
    categoryId: 'ai-agent-requirements',
    confidence: 93,
    timestamp: '5 min ago'
  },
  {
    id: 'ext-6',
    text: 'Meta-Agentic Orchestration system with 8 specialized agents creating autonomous learning workflows',
    page: 8,
    categoryId: 'ai-agent-requirements',
    confidence: 91,
    timestamp: '6 min ago'
  },
  {
    id: 'ext-7',
    text: '60% reduction in manual annotation time with measurable ROI within 6 months',
    page: 10,
    categoryId: 'success-metrics',
    confidence: 89,
    timestamp: '7 min ago'
  },
  {
    id: 'ext-8',
    text: 'Cost per annotation target: $0.50-$2.00 per medical image with 95% accuracy',
    page: 12,
    categoryId: 'cost-pricing',
    confidence: 92,
    timestamp: '8 min ago'
  },
  {
    id: 'ext-9',
    text: 'End-to-end encryption required for all data transmission and storage',
    page: 14,
    categoryId: 'security-privacy',
    confidence: 95,
    timestamp: '9 min ago'
  },
  
  // High Priority Extractions
  {
    id: 'ext-10',
    text: '3-layer architecture: Knowledge Graph Universe (2.4M capacity), Meta-Agentic Orchestration, Workflow Intelligence',
    page: 6,
    categoryId: 'workflow-steps',
    confidence: 88,
    timestamp: '10 min ago'
  },
  {
    id: 'ext-11',
    text: 'Medical imaging taxonomy: Normal, Abnormal, Suspicious, Critical requiring specialized classification',
    page: 16,
    categoryId: 'classification-taxonomy',
    confidence: 87,
    timestamp: '11 min ago'
  },
  {
    id: 'ext-12',
    text: 'Bounding box annotations must include confidence scores and anatomical region labels',
    page: 18,
    categoryId: 'annotation-specs',
    confidence: 85,
    timestamp: '12 min ago'
  },
  {
    id: 'ext-13',
    text: 'Performance metrics: processing time <30 seconds, throughput 1000+ images/hour',
    page: 20,
    categoryId: 'measurement-quantification',
    confidence: 90,
    timestamp: '13 min ago'
  },
  {
    id: 'ext-14',
    text: 'Board-certified radiologists must perform final validation for critical diagnoses',
    page: 22,
    categoryId: 'domain-knowledge',
    confidence: 94,
    timestamp: '14 min ago'
  },
  {
    id: 'ext-15',
    text: '4-hour turnaround time for critical cases, 24-hour for routine annotations',
    page: 24,
    categoryId: 'time-throughput',
    confidence: 91,
    timestamp: '15 min ago'
  },
  
  // Medium Priority Extractions
  {
    id: 'ext-16',
    text: 'Edge cases with confidence below 80% require automatic escalation to senior reviewers',
    page: 26,
    categoryId: 'edge-cases-exceptions',
    confidence: 83,
    timestamp: '16 min ago'
  },
  {
    id: 'ext-17',
    text: 'Continuous learning pipeline with weekly model updates based on human feedback',
    page: 28,
    categoryId: 'feedback-iteration',
    confidence: 86,
    timestamp: '17 min ago'
  },
  {
    id: 'ext-18',
    text: 'Intuitive web interface with drag-and-drop annotation tools and real-time collaboration',
    page: 30,
    categoryId: 'user-experience-interface',
    confidence: 82,
    timestamp: '18 min ago'
  },
  
  // Additional extractions for comprehensive coverage
  {
    id: 'ext-19',
    text: 'DICOM file format support with HL7 FHIR integration for hospital systems',
    page: 32,
    categoryId: 'data-format-structure',
    confidence: 88,
    timestamp: '19 min ago'
  },
  {
    id: 'ext-20',
    text: 'Automated quality assurance with inter-annotator agreement tracking >90%',
    page: 34,
    categoryId: 'quality-assurance-testing',
    confidence: 89,
    timestamp: '20 min ago'
  }
];

export function ComprehensivePDFAnalysisInterface() {
  const [activeTab, setActiveTab] = useState('upload');
  const [selectedFileId, setSelectedFileId] = useState<string | null>('doc-medical-imaging-v2.1');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [analysisMode, setAnalysisMode] = useState<'overview' | 'detailed' | 'extraction'>('overview');
  
  const totalPages = 24; // Realistic enterprise document length

  const handleFileSelect = (fileId: string) => {
    setSelectedFileId(fileId);
    setActiveTab('analysis');
    toast.success('Document loaded successfully');
  };

  const handleTextSelect = (selection: TextSelection) => {
    console.log('Text selected:', selection);
    // This could trigger automatic extraction categorization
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

  // Enhanced navigation function for cross-tab navigation
  const handleCrossTabNavigation = (tab: string, page: number, extractionId?: string) => {
    setActiveTab(tab);
    setCurrentPage(page);
    
    if (extractionId) {
      // Store the extraction ID for highlighting in the target tab
      localStorage.setItem('highlightExtraction', extractionId);
      console.log('Cross-tab navigation to:', { tab, page, extractionId });
      
      // Scroll to the extraction in the document after a brief delay
      setTimeout(() => {
        const element = document.getElementById(`trace-${extractionId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Add a pulse effect
          element.classList.add('highlight-extraction');
          setTimeout(() => element.classList.remove('highlight-extraction'), 2500);
        }
      }, 500);
    }
    
    toast.success(`📍 Navigated to ${tab.toUpperCase()} tab • Page ${page}${extractionId ? ' • Text highlighted' : ''}`, { 
      duration: 3000,
      action: extractionId ? {
        label: 'Focus',
        onClick: () => {
          const element = document.getElementById(`trace-${extractionId}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        },
      } : undefined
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
      {/* Compact Interface Header */}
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
          </div>
        </div>
      </div>

      {/* Main Interface */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          {/* Compact Tab Navigation */}
          <div className="bg-background border-b px-4 py-1 flex-shrink-0">
            <TabsList className="grid grid-cols-6 w-full max-w-3xl h-9">
              <TabsTrigger value="upload" className="flex items-center gap-1 text-xs">
                {getTabIcon('upload')}
                Upload
              </TabsTrigger>
              <TabsTrigger 
                value="analysis" 
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('analysis')}
                Analysis
              </TabsTrigger>
              <TabsTrigger 
                value="extraction" 
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('extraction')}
                Extraction
              </TabsTrigger>
              <TabsTrigger 
                value="traceability" 
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('traceability')}
                Traceability
              </TabsTrigger>
              <TabsTrigger 
                value="search" 
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('search')}
                Search
              </TabsTrigger>
              <TabsTrigger 
                value="export" 
                className="flex items-center gap-1 text-xs"
                disabled={!selectedFileId}
              >
                {getTabIcon('export')}
                Export
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            {/* Upload & Document Management */}
            <TabsContent value="upload" className="h-full p-4 overflow-auto">
              <PDFUploadManager
                onFileSelect={handleFileSelect}
                selectedFileId={selectedFileId}
              />
            </TabsContent>

            {/* Enhanced PDF Analysis */}
            <TabsContent value="analysis" className="h-full overflow-hidden">
              {selectedFileId ? (
                <div className="h-full">
                  <EnhancedPDFViewer
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    onTextSelect={handleTextSelect}
                    searchQuery={searchQuery}
                  />
                </div>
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
            </TabsContent>

            {/* AI Extraction Interface */}
            <TabsContent value="extraction" className="h-full overflow-hidden">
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
            </TabsContent>

            {/* Traceability Interface */}
            <TabsContent value="traceability" className="h-full overflow-hidden">
              {selectedFileId ? (
                <TraceabilityInterface 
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
            </TabsContent>

            {/* Advanced Search */}
            <TabsContent value="search" className="h-full p-4 overflow-auto">
              {selectedFileId ? (
                <PDFSearchAndFilters
                  onSearch={handleSearch}
                  onResultSelect={handleSearchResultSelect}
                  availableCategories={availableCategories}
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
            </TabsContent>

            {/* Export & Sharing */}
            <TabsContent value="export" className="h-full p-4 overflow-auto">
              {selectedFileId ? (
                <PDFExportManager
                  documentName="Medical_Imaging_Guidelines_v2.1.pdf"
                  extractionCount={47}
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
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Compact Status Bar */}
      <div className="bg-subtle-neutral border-t px-4 py-1 flex-shrink-0">
        <div className="flex items-center justify-between text-2xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>
              {selectedFileId ? `Enterprise_AI_Development_Platform_v3.2.pdf` : 'No document selected'}
            </span>
            {selectedFileId && (
              <>
                <span className="text-primary">•</span>
                <span>Page {currentPage}/{totalPages}</span>
                <span className="text-primary">•</span>
                <span className="text-confidence-high">{mockExtractions.length} extractions</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="realtime-activity-dot"></div>
              <span>AI Active</span>
            </div>
            <span className="text-primary">•</span>
            <span>Enterprise</span>
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
}

// Traceability Interface Component
function TraceabilityInterface({ 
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
  const [showTraceLines, setShowTraceLines] = useState(true);
  const [zoom, setZoom] = useState(100);

  // Check for cross-tab navigation highlighting
  useEffect(() => {
    const highlightExtractionId = localStorage.getItem('highlightExtraction');
    if (highlightExtractionId) {
      setSelectedExtraction(highlightExtractionId);
      // Clear the stored extraction ID
      localStorage.removeItem('highlightExtraction');
      
      // Auto-scroll to the highlighted extraction after render
      setTimeout(() => {
        const element = document.getElementById(`trace-${highlightExtractionId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlight-extraction');
          setTimeout(() => element.classList.remove('highlight-extraction'), 2500);
        }
      }, 300);
    }
  }, [currentPage]);

  // Create dynamic categories with icons and stats based on props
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

  // Add traceability-specific properties to extractions  
  const extractionsWithTraceability = mockExtractions.map(extraction => ({
    ...extraction,
    position: { 
      x: 100 + (extraction.page * 10), 
      y: 250 + (extraction.page * 15), 
      width: 400 + extraction.text.length, 
      height: 22 
    },
    isHighlighted: hoveredCategory === extraction.categoryId || hoveredExtraction === extraction.id,
    // Add semantic content mapping for better text highlighting
    contextBefore: getContextBefore(extraction),
    contextAfter: getContextAfter(extraction)
  }));

  // Helper functions for dynamic content generation
  function getContextBefore(extraction: Extraction): string {
    switch (extraction.id) {
      case 'ext-1': return 'The primary goal of our Intelligence Infrastructure is to ';
      case 'ext-2': return 'All automated processes must achieve a ';
      case 'ext-3': return 'Our system ensures ';
      case 'ext-4': return 'The platform implements a ';
      case 'ext-5': return 'Central to our architecture is the ';
      case 'ext-6': return 'Our orchestration layer features ';
      case 'ext-7': return 'For critical situations, we maintain a ';
      case 'ext-8': return 'Performance monitoring includes ';
      case 'ext-9': return 'Quality assurance demands ';
      case 'ext-10': return 'Our monitoring infrastructure provides ';
      case 'ext-11': return 'The platform ensures ';
      case 'ext-12': return 'Validation processes require ';
      default: return 'This section details ';
    }
  }

  function getContextAfter(extraction: Extraction): string {
    switch (extraction.id) {
      case 'ext-1': return ' through our enterprise-grade platform.';
      case 'ext-2': return ', ensuring reliable operation.';
      case 'ext-3': return ' across all deployment scenarios.';
      case 'ext-4': return ' to support complex workflows.';
      case 'ext-5': return ' for comprehensive data management.';
      case 'ext-6': return ' enabling autonomous operations.';
      case 'ext-7': return ' for rapid response capabilities.';
      case 'ext-8': return ' across all system components.';
      case 'ext-9': return ' to meet enterprise standards.';
      case 'ext-10': return ' for comprehensive oversight.';
      case 'ext-11': return ' through continuous optimization.';
      case 'ext-12': return ' before deployment to production.';
      default: return ' as part of our comprehensive platform.';
    }
  }

  const handleExtractionClick = (extractionId: string) => {
    const extraction = extractionsWithTraceability.find(ext => ext.id === extractionId);
    if (extraction) {
      // Set selection before navigation to maintain highlighting
      setSelectedExtraction(extractionId);
      
      // Stay in traceability mode and navigate to the correct page with highlighting
      onCrossTabNavigation('traceability', extraction.page, extractionId);
      
      const category = categoriesWithStats.find(cat => cat.id === extraction.categoryId);
      
      // Enhanced toast with traceability-specific information
      toast.success(`🎯 Source Located: "${extraction.text.substring(0, 40)}..." • TRACEABILITY Tab • Page ${extraction.page} • ${category?.name || 'Unknown'} • ${extraction.confidence}% confidence`, {
        duration: 5000,
        action: {
          label: 'Focus',
          onClick: () => onCrossTabNavigation('traceability', extraction.page, extractionId),
        },
      });

      // Scroll to the extraction in the traceability view if needed
      setTimeout(() => {
        const element = document.getElementById(`trace-${extractionId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  const getCategoryColor = (categoryId: string) => {
    const category = categoriesWithStats.find(cat => cat.id === categoryId);
    return category?.color || 'var(--primary)';
  };

  // Enhanced dynamic page content generator with extraction-aware content
  const getPageContent = (pageNum: number) => {
    const pageExtractions = extractionsWithTraceability.filter(ext => ext.page === pageNum);
    
    if (pageNum === 1) {
      return {
        title: "ENTERPRISE AI DEVELOPMENT PLATFORM",
        subtitle: "Intelligence Infrastructure Guidelines v3.2",
        sections: [
          {
            heading: "DOCUMENT OVERVIEW",
            content: "This comprehensive guide outlines the strategic implementation of our Intelligence Infrastructure for AI Development, designed to transform traditional data annotation into a competitive advantage."
          }
        ]
      };
    } else if (pageNum === 2) {
      return {
        title: "STRATEGIC OBJECTIVES AND GOALS",
        subtitle: "",
        sections: [
          {
            heading: "MISSION STATEMENT",
            content: pageExtractions.length > 0 ? generateDynamicContent(pageExtractions) : "The primary goal of our Intelligence Infrastructure is to transform data annotation from manual labor into strategic AI development advantage. Our platform achieves enterprise-grade reliability for mission-critical AI applications."
          }
        ]
      };
    } else if (pageNum === 3) {
      return {
        title: "QUALITY STANDARDS AND REQUIREMENTS",
        subtitle: "",
        sections: [
          {
            heading: "PERFORMANCE BENCHMARKS",
            content: pageExtractions.length > 0 ? generateDynamicContent(pageExtractions) : "All automated processes must achieve a 95% accuracy threshold required across all automated extraction processes, ensuring enterprise-grade reliability and consistency."
          }
        ]
      };
    } else if (pageNum <= 6) {
      return {
        title: "ARCHITECTURAL FRAMEWORK",
        subtitle: "",
        sections: [
          {
            heading: "SYSTEM COMPONENTS",
            content: pageExtractions.length > 0 ? generateDynamicContent(pageExtractions) : "The system consists of three interconnected layers: Knowledge Graph Universe, Meta-Agentic Orchestration, and Workflow Intelligence."
          }
        ]
      };
    } else {
      return {
        title: `TECHNICAL DOCUMENTATION - PAGE ${pageNum}`,
        subtitle: "Enterprise AI Development Platform",
        sections: [
          {
            heading: "IMPLEMENTATION DETAILS",
            content: pageExtractions.length > 0 ? generateDynamicContent(pageExtractions) : `This page contains detailed technical specifications and implementation guidelines for page ${pageNum} of the Intelligence Infrastructure Platform documentation.`
          }
        ]
      };
    }
  };

  // Generate dynamic content that incorporates extractions naturally
  const generateDynamicContent = (pageExtractions: any[]) => {
    let content = "";
    
    pageExtractions.forEach((extraction, index) => {
      if (index === 0) {
        content += extraction.contextBefore;
      } else {
        content += " Additionally, ";
      }
      content += `[EXTRACT:${extraction.id}]${extraction.text}[/EXTRACT:${extraction.id}]`;
      content += extraction.contextAfter;
      if (index < pageExtractions.length - 1) {
        content += " ";
      }
    });
    
    return content || "This section contains comprehensive documentation for the Enterprise AI Development Platform.";
  };

  // Render content with dynamic extraction highlighting
  const renderContentWithHighlights = (content: string) => {
    if (!content) return content;
    
    // Find extraction markers in content
    const extractPattern = /\[EXTRACT:([^\]]+)\](.*?)\[\/EXTRACT:[^\]]+\]/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = extractPattern.exec(content)) !== null) {
      const [fullMatch, extractionId, extractionText] = match;
      const extraction = extractionsWithTraceability.find(ext => ext.id === extractionId);
      const category = categoriesWithStats.find(cat => cat.id === extraction?.categoryId);
      
      // Add text before the extraction
      if (match.index > lastIndex) {
        parts.push(content.slice(lastIndex, match.index));
      }
      
      // Add the highlighted extraction
      parts.push(
        <span 
          key={extractionId}
          id={`trace-${extractionId}`}
          className={`transition-all duration-300 cursor-pointer px-1 py-0.5 rounded-sm border ${ 
            (hoveredCategory === extraction?.categoryId || hoveredExtraction === extractionId || selectedExtraction === extractionId) 
              ? 'text-white font-medium shadow-lg ring-2 ring-opacity-50 scale-[1.01]' 
              : 'hover:bg-opacity-20 hover:shadow-sm hover:scale-[1.005] border-transparent'
          }`}
          style={{
            backgroundColor: (hoveredCategory === extraction?.categoryId || hoveredExtraction === extractionId || selectedExtraction === extractionId) 
              ? category?.color || 'var(--primary)' 
              : `${category?.color || 'var(--primary)'}10`,
            borderColor: (hoveredCategory === extraction?.categoryId || hoveredExtraction === extractionId || selectedExtraction === extractionId) 
              ? category?.color || 'var(--primary)' 
              : `${category?.color || 'var(--primary)'}30`,
            ringColor: category?.color || 'var(--primary)'
          }}
          onClick={() => handleExtractionClick(extractionId)}
          onMouseEnter={() => {
            setHoveredExtraction(extractionId);
            toast.info(`💡 Click to jump to page ${extraction?.page || 'N/A'} and highlight in traceability view`, { duration: 1500 });
          }}
          onMouseLeave={() => setHoveredExtraction(null)}
          title={`${category?.name || 'Unknown category'} • ${extraction?.confidence || 0}% confidence • Click to jump to page ${extraction?.page || 'N/A'} in traceability view`}
        >
          {extractionText}
        </span>
      );
      
      lastIndex = match.index + fullMatch.length;
    }
    
    // Add remaining text
    if (lastIndex < content.length) {
      parts.push(content.slice(lastIndex));
    }
    
    return parts.length > 0 ? parts : content;
  };

  const currentPageData = getPageContent(currentPage);

  return (
    <div className="h-full flex bg-background overflow-hidden">
      {/* Left Panel - Extraction Categories */}
      <div className="w-80 bg-background-subtle border-r border-border flex flex-col">
        <div className="p-3 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-label text-primary">Source Traceability</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTraceLines(!showTraceLines)}
              className={`text-2xs h-7 ${showTraceLines ? 'bg-primary-subtle' : ''}`}
            >
              <Link className="w-3 h-3 mr-1" />
              {showTraceLines ? 'Hide' : 'Show'}
            </Button>
          </div>
          
          <div className="text-2xs text-muted-foreground mb-2">
            Hover categories → see PDF highlights. Click extractions → jump to source.
          </div>
          
          {/* Interactive Status Indicator */}
          <div className="px-3 pb-2">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-confidence-high rounded-full animate-pulse"></div>
              <span className="text-2xs text-confidence-high font-medium">Interactive Traceability Active</span>
            </div>
            {!hoveredCategory && !hoveredExtraction && (
              <div className="p-2 bg-warning-ghost rounded-md border border-warning/20">
                <div className="text-2xs text-warning font-medium">💡 Try hovering over a category below to see highlights!</div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-auto p-3">
          <div className="space-y-4">
            {categoriesWithStats.map((category, categoryIndex) => (
              <Card
                key={category.id}
                className={`card-sophisticated p-4 cursor-pointer transition-all duration-300 hover-sophisticated group ${
                  category.isActive ? 'ring-2 border-primary bg-primary-subtle shadow-lg scale-[1.01]' : 'hover:shadow-md'
                }`}
                onMouseEnter={() => {
                  setHoveredCategory(category.id);
                  toast.info(`🎯 Highlighting "${category.name}" extractions in PDF`, { duration: 2000 });
                }}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{
                  borderLeft: `4px solid ${category.color}`,
                  animationDelay: `${categoryIndex * 100}ms`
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
                      {category.isActive && (
                        <div className="realtime-activity-dot"></div>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className={`text-metric-small font-bold transition-all duration-300 ${
                          category.isActive ? 'scale-110' : ''
                        }`} style={{ color: category.color }}>
                          {category.extractionCount}
                        </div>
                        <div className="text-2xs text-muted-foreground">extractions</div>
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

                {/* Enhanced Extractions Display */}
                <div className="mt-4 space-y-2">
                  {extractionsWithTraceability
                    .filter(ext => ext.categoryId === category.id)
                    .map((extraction, extractionIndex) => (
                      <div
                        key={extraction.id}
                        id={`trace-${extraction.id}`}
                        className={`glass-morphism-card p-3 cursor-pointer transition-all duration-200 hover-sophisticated ${
                          extraction.isHighlighted || selectedExtraction === extraction.id 
                            ? 'ring-2 ring-opacity-70 shadow-md scale-[1.02] bg-background' 
                            : 'hover:bg-background-elevated'
                        }`}
                        style={{
                          ringColor: extraction.isHighlighted ? category.color : 'transparent',
                          animationDelay: `${(categoryIndex * 100) + (extractionIndex * 50)}ms`
                        }}
                        onMouseEnter={() => {
                          setHoveredExtraction(extraction.id);
                          toast.info(`🔍 Page ${extraction.page} • ${extraction.confidence}% confidence • Click to view in document`, { duration: 1500 });
                        }}
                        onMouseLeave={() => setHoveredExtraction(null)}
                        onClick={() => handleExtractionClick(extraction.id)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium leading-relaxed text-foreground">
                              "{extraction.text}"
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge 
                                variant="outline" 
                                className="text-2xs h-5"
                                style={{ borderColor: category.color, color: category.color }}
                              >
                                <FileText className="w-3 h-3 mr-1" />
                                Page {extraction.page}
                              </Badge>
                              <Badge 
                                className="text-2xs h-5"
                                style={{ 
                                  backgroundColor: `${category.color}20`,
                                  color: category.color,
                                  border: `1px solid ${category.color}`
                                }}
                              >
                                <TrendingUp className="w-3 h-3 mr-1" />
                                {extraction.confidence}%
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-col items-center gap-1 text-muted-foreground">
                            <ExternalLink className="w-3.5 h-3.5" />
                            <div className="text-2xs">Jump</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  
                  {/* Show more extractions if available */}
                  {extractionsWithTraceability.filter(ext => ext.categoryId === category.id).length > 2 && (
                    <div className="text-center pt-2">
                      <Button variant="ghost" size="sm" className="text-2xs h-6" style={{ color: category.color }}>
                        +{extractionsWithTraceability.filter(ext => ext.categoryId === category.id).length - 2} more
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          {/* Enhanced Statistics Panel */}
          <Card className="card-sophisticated p-4 mt-4">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-primary" />
              <h4 className="text-label text-primary font-semibold">Traceability Overview</h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-background-subtle rounded-lg">
                <div className="text-xl font-bold text-foreground">
                  {extractionsWithTraceability.length}
                </div>
                <div className="text-2xs text-muted-foreground">Total Mappings</div>
              </div>
              <div className="text-center p-3 bg-background-subtle rounded-lg">
                <div className="text-xl font-bold text-confidence-high">
                  {Math.round(extractionsWithTraceability.reduce((sum, ext) => sum + ext.confidence, 0) / extractionsWithTraceability.length)}%
                </div>
                <div className="text-2xs text-muted-foreground">Avg Confidence</div>
              </div>
            </div>
            <div className="mt-3 p-2 bg-info-ghost rounded-lg">
              <div className="flex items-center gap-2 text-2xs text-info">
                <Info className="w-3 h-3" />
                <span>Hover categories to highlight source locations</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Enhanced PDF Viewer Panel */}
      <div className="flex-1 flex flex-col">
        <div className="bg-background-elevated border-b border-border px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                <span className="text-label font-semibold">Page {currentPage} of {totalPages}</span>
              </div>
              <Badge 
                variant="outline" 
                className={`transition-all duration-300 ${
                  mockExtractions.filter(ext => ext.page === currentPage).length > 0 
                    ? 'border-confidence-high text-confidence-high' 
                    : ''
                }`}
              >
                <Zap className="w-3 h-3 mr-1" />
                {extractionsWithTraceability.filter(ext => ext.page === currentPage).length} extractions
              </Badge>
              {hoveredCategory && (
                <Badge className="status-automated animate-pulse">
                  <Eye className="w-3 h-3 mr-1" />
                  Highlighting {categoriesWithStats.find(c => c.id === hoveredCategory)?.name?.split(' ')[0] || 'Category'}
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-2xs text-muted-foreground">Traceability:</span>
                <Badge 
                  variant={showTraceLines ? "default" : "outline"}
                  className={`text-2xs cursor-pointer transition-all duration-200 ${
                    showTraceLines ? 'bg-confidence-high text-white' : ''
                  }`}
                  onClick={() => setShowTraceLines(!showTraceLines)}
                >
                  {showTraceLines ? 'ON' : 'OFF'}
                </Badge>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setZoom(zoom === 100 ? 125 : zoom === 125 ? 150 : 100)}
                className="text-2xs"
              >
                <ZoomIn className="w-3 h-3 mr-1" />
                {zoom}%
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-gray-100 p-3 relative">
          <div className="mx-auto max-w-5xl">
            <Card 
              className={`bg-white mx-auto shadow-2xl relative transition-all duration-500 border-2 ${
                hoveredCategory || selectedExtraction 
                  ? 'border-primary shadow-xl' 
                  : 'border-border'
              }`}
              style={{
                transform: `scale(${zoom / 100})`,
                transformOrigin: 'center top',
                width: '8.5in',
                minHeight: '11in',
                padding: '1in'
              }}
            >
              {/* Enhanced PDF Content with Dynamic Semantic Highlighting */}
              <div className="max-w-none leading-relaxed user-select-text text-foreground">
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-foreground mb-2">{currentPageData.title}</h1>
                    {currentPageData.subtitle && (
                      <p className="text-sm text-muted-foreground">{currentPageData.subtitle}</p>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    {currentPageData.sections.map((section, index) => (
                      <div key={index}>
                        <h2 className="text-lg font-semibold text-foreground mb-2">{section.heading}</h2>
                        <div className="text-sm text-foreground leading-relaxed">
                          {renderContentWithHighlights(section.content)}
                        </div>
                      </div>
                    ))}
                    
                    {/* Additional page content for context */}
                    <div>
                      <h2 className="text-lg font-semibold text-foreground mb-2">IMPLEMENTATION NOTES</h2>
                      <p className="text-sm text-foreground leading-relaxed">
                        This page contains comprehensive documentation for the Enterprise AI Development Platform, including technical specifications, implementation guidelines, and operational procedures for page {currentPage} of {totalPages}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* PDF Enhancement Overlay */}
              {(hoveredCategory || selectedExtraction) && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-2xs font-semibold shadow-lg">
                    Source Tracing Active
                  </div>
                </div>
              )}
            </Card>
            
            {/* Enhanced Page Navigation */}
            <div className="flex justify-center items-center gap-4 mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage <= 1}
                className="text-2xs"
              >
                <ChevronLeft className="w-3 h-3" />
                Previous
              </Button>
              
              <div className="flex items-center gap-2">
                {[1, 2, 3].map(page => (
                  <Button
                    key={page}
                    variant={page === currentPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => onPageChange(page)}
                    className={`w-8 h-8 p-0 text-2xs ${
                      page === currentPage ? 'bg-primary text-primary-foreground' : ''
                    }`}
                  >
                    {page}
                  </Button>
                ))}
              </div>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => onPageChange(Math.min(3, currentPage + 1))}
                disabled={currentPage >= 3}
                className="text-2xs"
              >
                Next
                <ChevronRight className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}