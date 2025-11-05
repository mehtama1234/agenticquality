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
  Info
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
  extractionType: 'direct' | 'inferred';
  reasoning?: string;
}

interface ExtractionCategory {
  id: string;
  name: string;
  description: string;
  priority: 'critical' | 'high' | 'medium';
  icon: React.ReactNode;
  businessImpact: string;
  extractionCount: number;
  avgConfidence: number;
  isActive: boolean;
  hasNewExtractions: boolean;
  color: string;
}

// Complete 20-Category System with Enterprise Specifications
const sophisticatedCategories: ExtractionCategory[] = [
  // 🔴 Critical Priority Categories (Must Extract)
  {
    id: 'quality-requirements',
    name: 'Quality Requirements',
    description: 'Accuracy thresholds (90-99%), quality gates, error tolerance levels',
    priority: 'critical',
    icon: <Target className="w-4 h-4" />,
    businessImpact: 'Direct ROI, customer satisfaction',
    extractionCount: 8,
    avgConfidence: 96,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--destructive)'
  },
  {
    id: 'compliance-constraints',
    name: 'Compliance & Constraints',
    description: 'Regulatory requirements (HIPAA, GDPR, SOX), industry standards',
    priority: 'critical',
    icon: <Shield className="w-4 h-4" />,
    businessImpact: 'Avoid fines, maintain certifications',
    extractionCount: 6,
    avgConfidence: 98,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--destructive)'
  },
  {
    id: 'ai-agent-requirements',
    name: 'AI Agent Requirements',
    description: 'AI capabilities needed, performance requirements, model constraints',
    priority: 'critical',
    icon: <Brain className="w-4 h-4" />,
    businessImpact: 'Technical feasibility, cost efficiency',
    extractionCount: 12,
    avgConfidence: 93,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--destructive)'
  },
  {
    id: 'success-metrics',
    name: 'Success Metrics',
    description: 'KPIs, time reduction targets (60-80%), cost savings goals',
    priority: 'critical',
    icon: <TrendingUp className="w-4 h-4" />,
    businessImpact: 'Prove ROI, justify investment',
    extractionCount: 9,
    avgConfidence: 94,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--destructive)'
  },
  {
    id: 'tools-technology',
    name: 'Tools & Technology',
    description: 'Required infrastructure, API integrations, platform requirements',
    priority: 'critical',
    icon: <Settings className="w-4 h-4" />,
    businessImpact: 'Implementation cost, timeline',
    extractionCount: 7,
    avgConfidence: 91,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--destructive)'
  },
  {
    id: 'cost-pricing',
    name: 'Cost & Pricing Constraints',
    description: 'Budget limits ($0.50-$5 per transaction), resource allocation',
    priority: 'critical',
    icon: <DollarSign className="w-4 h-4" />,
    businessImpact: 'Project viability, margins',
    extractionCount: 5,
    avgConfidence: 89,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--destructive)'
  },
  {
    id: 'security-privacy',
    name: 'Security & Privacy',
    description: 'Data protection requirements, access controls, encryption needs',
    priority: 'critical',
    icon: <Lock className="w-4 h-4" />,
    businessImpact: 'Risk mitigation, trust',
    extractionCount: 8,
    avgConfidence: 97,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--destructive)'
  },

  // 🟡 High Priority Categories
  {
    id: 'workflow-steps',
    name: 'Workflow Steps',
    description: 'Process flows (3-6 steps, 30min-4hr SLAs)',
    priority: 'high',
    icon: <Workflow className="w-4 h-4" />,
    businessImpact: 'Operational efficiency',
    extractionCount: 15,
    avgConfidence: 88,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--warning)'
  },
  {
    id: 'classification-taxonomy',
    name: 'Classification Taxonomy',
    description: 'Categories and hierarchies for data organization',
    priority: 'high',
    icon: <TreePine className="w-4 h-4" />,
    businessImpact: 'Data organization efficiency',
    extractionCount: 11,
    avgConfidence: 86,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--warning)'
  },
  {
    id: 'annotation-specs',
    name: 'Annotation Specifications',
    description: 'Marking requirements and standards',
    priority: 'high',
    icon: <PenTool className="w-4 h-4" />,
    businessImpact: 'Quality consistency',
    extractionCount: 9,
    avgConfidence: 90,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--warning)'
  },
  {
    id: 'measurement-quantification',
    name: 'Measurement & Quantification',
    description: 'Metrics and scales for performance tracking',
    priority: 'high',
    icon: <Ruler className="w-4 h-4" />,
    businessImpact: 'Performance tracking accuracy',
    extractionCount: 7,
    avgConfidence: 87,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--warning)'
  },
  {
    id: 'domain-knowledge',
    name: 'Domain Knowledge',
    description: 'Expertise requirements for subject matter accuracy',
    priority: 'high',
    icon: <BookOpen className="w-4 h-4" />,
    businessImpact: 'Subject matter accuracy',
    extractionCount: 6,
    avgConfidence: 92,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--warning)'
  },
  {
    id: 'time-throughput',
    name: 'Time & Throughput',
    description: 'Speed and volume needs for scalability',
    priority: 'high',
    icon: <Clock className="w-4 h-4" />,
    businessImpact: 'Scalability planning',
    extractionCount: 8,
    avgConfidence: 85,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--warning)'
  },
  {
    id: 'training-requirements',
    name: 'Training Requirements',
    description: 'Human and AI training needs for implementation',
    priority: 'high',
    icon: <GraduationCap className="w-4 h-4" />,
    businessImpact: 'Implementation readiness',
    extractionCount: 5,
    avgConfidence: 83,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--warning)'
  },
  {
    id: 'integration-dependencies',
    name: 'Integration & Dependencies',
    description: 'System connections and technical dependencies',
    priority: 'high',
    icon: <Network className="w-4 h-4" />,
    businessImpact: 'Technical complexity management',
    extractionCount: 10,
    avgConfidence: 84,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--warning)'
  },
  {
    id: 'data-format-structure',
    name: 'Data Format & Structure',
    description: 'I/O specifications for data pipeline design',
    priority: 'high',
    icon: <Database className="w-4 h-4" />,
    businessImpact: 'Data pipeline efficiency',
    extractionCount: 12,
    avgConfidence: 89,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--warning)'
  },
  {
    id: 'quality-assurance-testing',
    name: 'Quality Assurance & Testing',
    description: 'Verification methods for reliability assurance',
    priority: 'high',
    icon: <CheckCircle2 className="w-4 h-4" />,
    businessImpact: 'Reliability assurance',
    extractionCount: 9,
    avgConfidence: 91,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--warning)'
  },

  // 🟢 Medium Priority Categories
  {
    id: 'edge-cases-exceptions',
    name: 'Edge Cases & Exceptions',
    description: 'Unusual scenarios and exception handling',
    priority: 'medium',
    icon: <AlertTriangle className="w-4 h-4" />,
    businessImpact: 'Robustness planning',
    extractionCount: 4,
    avgConfidence: 81,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--info)'
  },
  {
    id: 'feedback-iteration',
    name: 'Feedback & Iteration',
    description: 'Improvement cycles for continuous enhancement',
    priority: 'medium',
    icon: <RefreshCw className="w-4 h-4" />,
    businessImpact: 'Continuous improvement',
    extractionCount: 6,
    avgConfidence: 79,
    isActive: false,
    hasNewExtractions: false,
    color: 'var(--info)'
  },
  {
    id: 'user-experience-interface',
    name: 'User Experience & Interface',
    description: 'Usability requirements for user adoption',
    priority: 'medium',
    icon: <Users className="w-4 h-4" />,
    businessImpact: 'User adoption rates',
    extractionCount: 7,
    avgConfidence: 82,
    isActive: false,
    hasNewExtractions: true,
    color: 'var(--info)'
  }
];

// Enhanced mock extractions covering all 20 categories
const sophisticatedExtractions: ExtractionItem[] = [
  // Critical Priority Extractions
  {
    id: 'ext-1',
    categoryId: 'quality-requirements',
    text: '95% accuracy threshold required across all automated extraction processes',
    confidence: 96,
    page: 1,
    position: { x: 120, y: 280, width: 420, height: 20 },
    sourceQuote: 'All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability and patient safety',
    businessImpact: 'Ensures diagnostic reliability and patient safety compliance',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },
  {
    id: 'ext-2',
    categoryId: 'compliance-constraints',
    text: 'HIPAA compliance required for all patient data handling and storage systems',
    confidence: 98,
    page: 2,
    position: { x: 80, y: 320, width: 380, height: 20 },
    sourceQuote: 'Patient data handling must comply with HIPAA regulations and maintain audit trails for regulatory compliance',
    businessImpact: 'Avoids regulatory fines and maintains healthcare certifications',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },
  {
    id: 'ext-3',
    categoryId: 'ai-agent-requirements',
    text: 'Meta-Agentic Orchestration system with 8 specialized agents creating autonomous learning workflows',
    confidence: 93,
    page: 3,
    position: { x: 100, y: 250, width: 450, height: 20 },
    sourceQuote: 'The platform implements Meta-Agentic Orchestration featuring 8 specialized agents with autonomous learning capabilities',
    businessImpact: 'Enables scalable AI deployment with reduced manual intervention',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },
  {
    id: 'ext-4',
    categoryId: 'success-metrics',
    text: '60% reduction in manual annotation time with measurable ROI within 6 months',
    confidence: 94,
    page: 4,
    position: { x: 140, y: 300, width: 400, height: 20 },
    sourceQuote: 'Target 60% reduction in manual review time while maintaining quality standards',
    businessImpact: 'Demonstrates clear ROI and justifies platform investment',
    isTraceHighlighted: false,
    extractionType: 'inferred',
    reasoning: 'Combined time reduction target with industry standard ROI timeframes'
  },
  {
    id: 'ext-5',
    categoryId: 'cost-pricing',
    text: 'Cost per annotation target: $0.50-$2.00 per medical image with 95% accuracy',
    confidence: 89,
    page: 5,
    position: { x: 110, y: 270, width: 430, height: 20 },
    sourceQuote: 'Budget constraints require cost-effective annotation pipeline',
    businessImpact: 'Ensures project viability and competitive pricing structure',
    isTraceHighlighted: false,
    extractionType: 'inferred',
    reasoning: 'Derived from budget requirements and industry benchmarks'
  },
  {
    id: 'ext-6',
    categoryId: 'security-privacy',
    text: 'End-to-end encryption required for all data transmission and storage',
    confidence: 97,
    page: 6,
    position: { x: 90, y: 290, width: 390, height: 20 },
    sourceQuote: 'All data transmissions must use end-to-end encryption with AES-256 standards',
    businessImpact: 'Protects sensitive medical data and maintains patient trust',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },

  // High Priority Extractions
  {
    id: 'ext-7',
    categoryId: 'workflow-steps',
    text: '3-layer architecture: Knowledge Graph Universe (2.4M capacity), Meta-Agentic Orchestration, Workflow Intelligence',
    confidence: 88,
    page: 7,
    position: { x: 70, y: 260, width: 480, height: 20 },
    sourceQuote: '3-layer architecture consisting of Knowledge Graph, Meta-Agentic Orchestration, and Workflow Intelligence',
    businessImpact: 'Enables systematic processing and scalable workflow management',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },
  {
    id: 'ext-8',
    categoryId: 'annotation-specs',
    text: 'Bounding box annotations must include confidence scores and anatomical region labels',
    confidence: 90,
    page: 8,
    position: { x: 130, y: 310, width: 410, height: 20 },
    sourceQuote: 'Annotation requirements include bounding boxes with confidence scoring and anatomical labeling',
    businessImpact: 'Ensures consistent annotation quality and traceability',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },
  {
    id: 'ext-9',
    categoryId: 'time-throughput',
    text: '4-hour turnaround time for critical cases, 24-hour for routine annotations',
    confidence: 91,
    page: 9,
    position: { x: 105, y: 285, width: 425, height: 20 },
    sourceQuote: 'Critical cases require 4-hour turnaround while routine cases allow 24-hour processing',
    businessImpact: 'Meets clinical workflow requirements for urgent and routine cases',
    isTraceHighlighted: false,
    extractionType: 'direct'
  },

  // Medium Priority Extractions
  {
    id: 'ext-10',
    categoryId: 'edge-cases-exceptions',
    text: 'Edge cases with confidence below 80% require automatic escalation to senior reviewers',
    confidence: 83,
    page: 10,
    position: { x: 95, y: 275, width: 445, height: 20 },
    sourceQuote: 'Complex cases should be flagged for senior review when confidence levels fall below 80%',
    businessImpact: 'Prevents low-confidence decisions from affecting patient care',
    isTraceHighlighted: false,
    extractionType: 'direct'
  }
];

export function Enhanced20CategoryExtractionInterface() {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [categories, setCategories] = useState(sophisticatedCategories);
  const [extractions, setExtractions] = useState(sophisticatedExtractions);
  const [hoveredExtraction, setHoveredExtraction] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [selectedExtraction, setSelectedExtraction] = useState<string | null>(null);
  const [showTraceLines, setShowTraceLines] = useState(true);

  const pageRef = useRef<HTMLDivElement>(null);
  const totalPages = 10;

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));

  const handleCategoryHover = (categoryId: string | null) => {
    setHoveredCategory(categoryId);
    // Highlight all extractions in this category
    setExtractions(prev => prev.map(ext => ({
      ...ext,
      isTraceHighlighted: categoryId ? ext.categoryId === categoryId : false
    })));
    
    // Update categories to show active state
    setCategories(prev => prev.map(cat => ({
      ...cat,
      isActive: cat.id === categoryId
    })));
  };

  const handleExtractionClick = (extractionId: string) => {
    const extraction = extractions.find(ext => ext.id === extractionId);
    if (extraction) {
      setCurrentPage(extraction.page);
      setSelectedExtraction(extractionId);
      
      const category = categories.find(cat => cat.id === extraction.categoryId);
      
      // Store for cross-tab navigation if needed
      localStorage.setItem('highlightExtraction', extractionId);
      
      toast.success(`🎯 Source Located: "${extraction.text.substring(0, 30)}..." • Page ${extraction.page} • ${category?.name} • ${extraction.confidence}% confidence • ${extraction.extractionType === 'direct' ? 'Direct Quote' : 'Inferred'}`, {
        duration: 5000
      });
      
      // Auto-scroll to extraction after page change
      setTimeout(() => {
        const element = document.getElementById(`extraction-${extractionId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlight-extraction');
          setTimeout(() => element.classList.remove('highlight-extraction'), 2500);
        }
      }, 300);
    }
  };

  const handleCrossTabNavigation = (tab: string, page: number, extractionId?: string) => {
    setCurrentPage(page);
    if (extractionId) {
      setSelectedExtraction(extractionId);
      localStorage.setItem('highlightExtraction', extractionId);
    }
    toast.info(`🔄 Navigated to ${tab} • Page ${page}${extractionId ? ' • Highlighting extraction' : ''}`, {
      duration: 3000
    });
  };

  // Enhanced traceability with visual connections
  const handleExtractionHover = (extractionId: string | null) => {
    setHoveredExtraction(extractionId);
    // Bidirectional highlighting: highlight category when hovering extraction
    if (extractionId) {
      const extraction = extractions.find(ext => ext.id === extractionId);
      if (extraction) {
        setCategories(prev => prev.map(cat => ({
          ...cat,
          isActive: cat.id === extraction.categoryId
        })));
        const category = categories.find(cat => cat.id === extraction.categoryId);
        toast.info(`🔍 Page ${extraction.page} • ${extraction.confidence}% confidence • ${category?.name} • Click to view in document`, { 
          duration: 1500 
        });
      }
    } else {
      setCategories(prev => prev.map(cat => ({ ...cat, isActive: false })));
    }
  };

  // Get category color helper
  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.color || 'var(--primary)';
  };

  // Render precise PDF annotations with position-based highlighting
  const renderTraceableAnnotations = () => {
    return extractions
      .filter(ext => ext.page === currentPage)
      .map(extraction => {
        const category = categories.find(cat => cat.id === extraction.categoryId);
        return (
          <div key={extraction.id}>
            {/* Precise annotation highlight on PDF */}
            <div
              id={`trace-${extraction.id}`}
              className={`absolute pointer-events-auto cursor-pointer transition-all duration-300 z-20 ${
                extraction.isTraceHighlighted || selectedExtraction === extraction.id || hoveredExtraction === extraction.id
                  ? 'ring-2 ring-offset-2 ring-offset-background shadow-lg' 
                  : 'hover:ring-1 hover:ring-offset-1 hover:ring-offset-background'
              }`}
              style={{
                left: extraction.position.x,
                top: extraction.position.y,
                width: extraction.position.width,
                height: extraction.position.height,
                backgroundColor: `${getCategoryColor(extraction.categoryId)}15`,
                border: `2px solid ${getCategoryColor(extraction.categoryId)}`,
                borderRadius: '4px',
                ringColor: getCategoryColor(extraction.categoryId)
              }}
              onMouseEnter={() => handleExtractionHover(extraction.id)}
              onMouseLeave={() => handleExtractionHover(null)}
              onClick={() => handleExtractionClick(extraction.id)}
            >
              {/* Floating category badge with enhanced styling */}
              <div 
                className="absolute -top-8 -left-1 text-2xs px-2 py-1 rounded-md text-white shadow-md pointer-events-auto cursor-pointer z-30 font-medium"
                style={{ backgroundColor: getCategoryColor(extraction.categoryId) }}
              >
                <div className="flex items-center gap-1">
                  {category?.icon}
                  <span>{category?.name.split(' ')[0]}</span>
                  <span className="opacity-80">{extraction.confidence}%</span>
                </div>
              </div>
              
              {/* Confidence indicator */}
              <div 
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white shadow-sm"
                style={{ 
                  backgroundColor: extraction.confidence >= 90 ? 'var(--confidence-high)' :
                                   extraction.confidence >= 80 ? 'var(--confidence-medium)' :
                                   'var(--confidence-low)'
                }}
              />
            </div>

            {/* Advanced trace line with SVG path when highlighted */}
            {showTraceLines && extraction.isTraceHighlighted && (
              <svg
                className="absolute inset-0 pointer-events-none z-10"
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
                  <linearGradient id={`gradient-${extraction.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={getCategoryColor(extraction.categoryId)} stopOpacity="0.8" />
                    <stop offset="50%" stopColor={getCategoryColor(extraction.categoryId)} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={getCategoryColor(extraction.categoryId)} stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path
                  d={`M ${extraction.position.x - 60} ${extraction.position.y + 15} 
                     Q ${extraction.position.x - 120} ${extraction.position.y + 15} 
                     ${extraction.position.x - 180} ${extraction.position.y + 15}`}
                  stroke={`url(#gradient-${extraction.id})`}
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="6,4"
                  markerEnd={`url(#arrowhead-${extraction.id})`}
                  className="animate-pulse"
                />
                {/* Connection pulse effect */}
                <circle
                  cx={extraction.position.x + extraction.position.width / 2}
                  cy={extraction.position.y + extraction.position.height / 2}
                  r="4"
                  fill={getCategoryColor(extraction.categoryId)}
                  className="animate-ping"
                  opacity="0.6"
                />
              </svg>
            )}
          </div>
        );
      });
  };

  // Get statistics for the interface
  const totalExtractions = extractions.length;
  const avgConfidence = Math.round(extractions.reduce((sum, ext) => sum + ext.confidence, 0) / totalExtractions);
  const criticalCount = categories.filter(cat => cat.priority === 'critical').length;
  const highCount = categories.filter(cat => cat.priority === 'high').length;
  const mediumCount = categories.filter(cat => cat.priority === 'medium').length;

  const renderCategoryGroup = (priority: 'critical' | 'high' | 'medium', title: string, description: string) => {
    const groupCategories = categories.filter(cat => cat.priority === priority);
    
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
          <div className={`text-2xs ${
            priority === 'critical' ? 'text-destructive/70' :
            priority === 'high' ? 'text-warning/70' :
            'text-info/70'
          }`}>
            {description}
          </div>
        </div>
        
        <div className="space-y-3">
          {groupCategories.map((category, categoryIndex) => (
            <Card
              key={category.id}
              className={`card-sophisticated p-4 cursor-pointer transition-all duration-300 hover-sophisticated group ${
                category.isActive ? 'ring-2 border-primary bg-primary-subtle shadow-lg scale-[1.01]' : 'hover:shadow-md'
              }`}
              onMouseEnter={() => {
                handleCategoryHover(category.id);
                toast.info(`🎯 Highlighting "${category.name}" extractions in PDF`, { duration: 2000 });
              }}
              onMouseLeave={() => handleCategoryHover(null)}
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
                  <div className="text-2xs text-primary mb-2 font-medium">💼 {category.businessImpact}</div>
                  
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

              {/* Extraction Items */}
              {/* Enhanced Extraction Items with Traceability */}
              <div className="mt-4 space-y-2">
                {extractions
                  .filter(ext => ext.categoryId === category.id)
                  .slice(0, 2)
                  .map((extraction, extractionIndex) => (
                    <div
                      key={extraction.id}
                      id={`trace-${extraction.id}`}
                      className={`glass-morphism-card p-3 cursor-pointer transition-all duration-200 hover-sophisticated ${
                        extraction.isTraceHighlighted || selectedExtraction === extraction.id 
                          ? 'ring-2 ring-opacity-70 shadow-md scale-[1.02] bg-background' 
                          : 'hover:bg-background-elevated'
                      }`}
                      style={{
                        ringColor: extraction.isTraceHighlighted ? category.color : 'transparent',
                        animationDelay: `${(extractionIndex * 50)}ms`
                      }}
                      onMouseEnter={() => {
                        handleExtractionHover(extraction.id);
                      }}
                      onMouseLeave={() => handleExtractionHover(null)}
                      onClick={() => handleExtractionClick(extraction.id)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium leading-relaxed">{extraction.text}</p>
                          <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <Badge 
                              variant="outline" 
                              className="text-2xs h-5"
                              style={{ borderColor: category.color, color: category.color }}
                            >
                              <FileText className="w-3 h-3 mr-1" />
                              Page {extraction.page}
                            </Badge>
                            <Badge 
                              className={`text-2xs h-5 ${
                                extraction.confidence >= 90 ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                                extraction.confidence >= 80 ? 'bg-confidence-medium-subtle text-confidence-medium border-confidence-medium' :
                                'bg-confidence-low-subtle text-confidence-low border-confidence-low'
                              }`}
                            >
                              <TrendingUp className="w-3 h-3 mr-1" />
                              {extraction.confidence}%
                            </Badge>
                            <Badge 
                              variant="outline"
                              className={`text-2xs h-5 ${
                                extraction.extractionType === 'direct' 
                                  ? 'border-confidence-high text-confidence-high' 
                                  : 'border-warning text-warning'
                              }`}
                            >
                              {extraction.extractionType === 'direct' ? '📄 Direct' : '🔍 Inferred'}
                            </Badge>
                          </div>
                          {/* Business Impact Indicator */}
                          <div className="text-2xs text-primary mt-1 font-medium">
                            💼 {category.businessImpact}
                          </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                          {extraction.isTraceHighlighted && (
                            <div className="w-2 h-2 rounded-full animate-pulse bg-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                {/* Show more indicator if there are additional extractions */}
                {extractions.filter(ext => ext.categoryId === category.id).length > 2 && (
                  <div className="text-center py-2">
                    <button
                      className="text-2xs text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => {
                        const allExtractions = extractions.filter(ext => ext.categoryId === category.id);
                        if (allExtractions.length > 0) {
                          handleExtractionClick(allExtractions[0].id);
                        }
                      }}
                    >
                      +{extractions.filter(ext => ext.categoryId === category.id).length - 2} more extractions → Click to view all
                    </button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Enhanced Left Panel - 20 Category System */}
      <div className="w-96 bg-background-subtle border-r border-border flex flex-col">
        {/* Enhanced Header with Traceability Controls */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading-subsection text-primary">Enterprise Extraction</h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowTraceLines(!showTraceLines)}
                className={`text-2xs h-7 ${showTraceLines ? 'bg-primary-subtle' : ''}`}
              >
                <Link className="w-3 h-3 mr-1" />
                {showTraceLines ? 'Hide' : 'Show'} Traces
              </Button>
              <Badge className="status-automated">
                <Brain className="w-3 h-3" />
                20-Category AI
              </Badge>
            </div>
          </div>
          
          {/* Interactive Status Indicator */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-confidence-high rounded-full animate-pulse"></div>
              <span className="text-2xs text-confidence-high font-medium">Interactive Traceability Active</span>
            </div>
            {!hoveredCategory && !hoveredExtraction && (
              <div className="p-2 bg-warning-ghost rounded-md border border-warning/20">
                <div className="text-2xs text-warning font-medium">💡 Hover categories to see PDF highlights!</div>
              </div>
            )}
            {hoveredCategory && (
              <div className="p-2 bg-primary-ghost rounded-md border border-primary/20">
                <div className="text-2xs text-primary font-medium">
                  🎯 Highlighting {categories.find(c => c.id === hoveredCategory)?.name} extractions
                </div>
              </div>
            )}
          </div>
          
          {/* Enhanced Statistics Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-background rounded-lg border border-border">
              <div className="metric-primary text-center">{totalExtractions}</div>
              <div className="text-2xs text-center text-muted-foreground">Total Extractions</div>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border">
              <div className="text-confidence-high text-center font-bold text-lg">{avgConfidence}%</div>
              <div className="text-2xs text-center text-muted-foreground">Avg Confidence</div>
            </div>
          </div>
          
          {/* Priority Summary */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-destructive-ghost rounded border border-destructive/20">
              <div className="text-destructive font-bold">{criticalCount}</div>
              <div className="text-2xs text-destructive/70">Critical</div>
            </div>
            <div className="p-2 bg-warning-ghost rounded border border-warning/20">
              <div className="text-warning font-bold">{highCount}</div>
              <div className="text-2xs text-warning/70">High</div>
            </div>
            <div className="p-2 bg-info-ghost rounded border border-info/20">
              <div className="text-info font-bold">{mediumCount}</div>
              <div className="text-2xs text-info/70">Medium</div>
            </div>
          </div>
        </div>

        {/* Categories with Priority Grouping */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            {renderCategoryGroup('critical', 'Critical Priority', 'Must Extract')}
            {renderCategoryGroup('high', 'High Priority', 'Important')}
            {renderCategoryGroup('medium', 'Medium Priority', 'Beneficial')}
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
                {extractions.filter(ext => ext.page === currentPage).length} on page
              </Badge>
              <Badge className="status-completed">
                <CheckCircle2 className="w-3 h-3" />
                20-Category Analysis
              </Badge>
            </div>
          </div>
        </div>

        {/* Superior PDF Content Area with Position-Based Traceability */}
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
                <h1 className="text-center mb-6">ENTERPRISE AI DEVELOPMENT PLATFORM</h1>
                <h2 className="text-center mb-8 text-muted-foreground">Intelligence Infrastructure Guidelines v3.2</h2>
                
                <div className="space-y-6">
                  <section>
                    <h3>Page {currentPage}: Advanced Extraction Categories</h3>
                    <p>
                      This comprehensive guide outlines the strategic implementation of our Intelligence Infrastructure for AI Development, 
                      designed to transform traditional data annotation into a competitive advantage through our sophisticated 20-category extraction system.
                    </p>
                    
                    <p>
                      The platform achieves enterprise-grade reliability through <span className="decisions-highlight">{criticalCount}</span> critical categories, <span className="decisions-highlight">{highCount}</span> high-priority categories, 
                      and <span className="decisions-highlight">{mediumCount}</span> medium-priority categories, ensuring comprehensive coverage of all business requirements.
                    </p>
                  </section>
                  
                  {/* Mock content with position markers for demonstration */}
                  <div className="relative">
                    <p>Quality requirements include maintaining 95% accuracy across all automated extraction processes while ensuring compliance with HIPAA regulations.</p>
                    <p>The Meta-Agentic Orchestration system features 8 specialized agents creating autonomous learning workflows.</p>
                    <p>Cost per annotation targets range from $0.50 to $2.00 per medical image with 95% accuracy standards.</p>
                    <p>End-to-end encryption is required for all data transmission and storage systems.</p>
                    <p>The 3-layer architecture consists of Knowledge Graph Universe, Meta-Agentic Orchestration, and Workflow Intelligence.</p>
                  </div>
                </div>
              </div>

              {/* Superior Position-Based Traceability Annotations */}
              {renderTraceableAnnotations()}
            </div>
          </div>
        </div>

        {/* Enhanced Status Bar */}
        <div className="bg-background-elevated border-t border-border p-2">
          <div className="flex items-center justify-between text-caption text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>Page {currentPage} of {totalPages}</span>
              <span>•</span>
              <span>{extractions.filter(ext => ext.page === currentPage).length} extractions on this page</span>
              <span>•</span>
              <span>20-Category Enterprise System</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Coverage: {Math.round((categories.filter(cat => cat.extractionCount > 0).length / categories.length) * 100)}%</span>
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