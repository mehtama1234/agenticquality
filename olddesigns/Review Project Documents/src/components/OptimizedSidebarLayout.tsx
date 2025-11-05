import { DocumentProcessingHub } from "./DocumentProcessingHub";

import { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { toast } from 'sonner@2.0.3';
import { EnterpriseHeader } from "./EnterpriseHeader";
import { AIAgentPanel } from "./AIAgentPanel";
import { QualityMetricsDashboard } from "./QualityMetricsDashboard";
import { DesignRefinementExplorer } from "./DesignRefinementExplorer";
import { AgentPerformanceGrid } from "./AgentPerformanceGrid";
import { PatternAlertCard } from "./PatternAlertCard";
import { KnowledgeGraphShowcase } from "./KnowledgeGraphShowcase";
import { KnowledgeGraphQueryInterface } from "./KnowledgeGraphQueryInterface";
import { GuidelineExtractionDemo } from "./GuidelineExtractionDemo";
import { SplitScreenExtractionInterface } from "./SplitScreenExtractionInterface";
import { ComprehensivePDFAnalysisInterface } from "./ComprehensivePDFAnalysisInterface";
import { EnhancedAgentMonitoring } from "./EnhancedAgentMonitoring";
import { AICorrectionDemo } from "./AICorrectionDemo";
import { WorkflowErrorDemo } from "./workflow-builder/WorkflowErrorDemo";
import { OperationsGuidelineWorkflow } from "./OperationsGuidelineWorkflow";
import { GuidelineExtractionReviewInterface } from "./GuidelineExtractionReviewInterface";
import GuidelineExperimentalTrials from "./GuidelineExperimentalTrials";
import GuidelineReviewWithExperiments from "./GuidelineReviewWithExperiments";

// Quality Intelligence Components
import { QualityDashboardExecutive } from "./quality-intelligence/QualityDashboardExecutive";
import { QualityDashboardOperational } from "./quality-intelligence/QualityDashboardOperational";
import { QualityDashboardPractitioner } from "./quality-intelligence/QualityDashboardPractitioner";
import { ChainOfThoughtReasoningCard, generateMockChainOfThoughtData } from "./quality-intelligence/ChainOfThoughtReasoningCard";
import { RLHFFeedbackInterface } from "./quality-intelligence/RLHFFeedbackInterface";
import { QualityConfigurationWizard } from "./quality-intelligence/QualityConfigurationWizard";
import { QualityThemeSelector } from "./quality-intelligence/QualityThemeSelector";
import { QualityIntelligenceOverview } from "./QualityIntelligenceOverview";

// Workflow Builder Component
import { WorkflowCanvasProvider } from "./workflow-builder/WorkflowCanvas";

import { 
  Layout,
  Brain,
  Shield,
  Settings,
  Palette,
  Activity,
  Network,
  Database,
  FileText,
  SplitSquareHorizontal,
  Menu,
  X,
  ChevronRight,
  Zap,
  BarChart3,
  Users,
  Search,
  Eye,
  Target,
  MessageSquare,
  BookOpen,
  User,
  Briefcase,
  TrendingUp,
  Clock,
  AlertTriangle,
  Workflow,
  Bug,
  Beaker,
  Play,
  Maximize2,
  Minimize2,
  Sidebar,
  ChevronLeft,
  MoreHorizontal
} from "lucide-react";

type ComponentType = 'header' | 'agents' | 'quality' | 'design' | 'knowledge-graph' | 'query-interface' | 'guideline-extraction' | 'split-screen-extraction' | 'comprehensive-pdf' | 'dashboard' | 'quality-executive' | 'quality-operational' | 'quality-practitioner' | 'chain-of-thought' | 'rlhf-feedback' | 'quality-config' | 'quality-themes' | 'quality-overview' | 'workflow-builder' | 'enhanced-agent-monitoring' | 'ai-correction-system' | 'workflow-error-demo' | 'operations-guideline-workflow' | 'guideline-review' | 'guideline-experimental-trials' | 'guideline-feature-lab' | 'document-processing-hub';

type LayoutMode = 'standard' | 'compact' | 'focus';
type SidebarMode = 'expanded' | 'collapsed' | 'minimal' | 'hidden';
type HeaderMode = 'full' | 'compact' | 'minimal' | 'hidden';

export function OptimizedSidebarLayout() {
  const [activeComponent, setActiveComponent] = useState<ComponentType>('guideline-feature-lab');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('standard');
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>('collapsed');
  const [headerMode, setHeaderMode] = useState<HeaderMode>('compact');
  const [sidebarVisible, setSidebarVisible] = useState(false);

  // Auto-collapse sidebar after selection
  const handleComponentSelect = (component: ComponentType) => {
    setActiveComponent(component);
    if (sidebarMode === 'expanded') {
      setSidebarMode('collapsed');
    }
    setSidebarVisible(false);
  };

  // Layout mode effects
  useEffect(() => {
    if (layoutMode === 'focus') {
      setSidebarMode('hidden');
      setHeaderMode('minimal');
    } else if (layoutMode === 'compact') {
      setSidebarMode('collapsed');
      setHeaderMode('compact');
    } else {
      setSidebarMode('collapsed');
      setHeaderMode('compact');
    }
  }, [layoutMode]);

  // Quick theme selector
  function QualityThemesDemo() {
    const [selectedThemes, setSelectedThemes] = useState<string[]>(['measurement-accuracy', 'consistency-agreement']);
    
    return (
      <div className="space-y-6">
        <QualityThemeSelector 
          selectedThemes={selectedThemes}
          onThemeToggle={(themeId) => {
            setSelectedThemes(prev => 
              prev.includes(themeId) 
                ? prev.filter(id => id !== themeId)
                : [...prev, themeId]
            );
          }}
          onBulkSelection={(themeIds) => setSelectedThemes(themeIds)}
          showBusinessMetrics={true}
        />
      </div>
    );
  }

  const componentGroups = [
    {
      title: "Core Interfaces",
      items: [
        {
          id: 'document-processing-hub' as const,
          name: 'Document Processing Hub',
          icon: FileText,
          status: 'new'
        },
        {
          id: 'dashboard' as const,
          name: 'Full Dashboard',
          icon: BarChart3,
          status: 'ready'
        },
        {
          id: 'comprehensive-pdf' as const,
          name: 'Complete PDF Platform Ver I',
          icon: FileText,
          status: 'ready'
        },
        {
          id: 'split-screen-extraction' as const,
          name: 'Split-Screen Extraction',
          icon: SplitSquareHorizontal,
          status: 'active'
        },
        {
          id: 'knowledge-graph' as const,
          name: 'Knowledge Graph',
          icon: Network,
          status: 'ready'
        },
        {
          id: 'query-interface' as const,
          name: 'Graph Query Interface',
          icon: Database,
          status: 'ready'
        },
      ]
    },
    {
      title: "AI & Analytics",
      items: [
        {
          id: 'agents' as const,
          name: 'AI Agent Performance',
          icon: Brain,
          status: 'ready'
        },
        {
          id: 'enhanced-agent-monitoring' as const,
          name: 'Enhanced Agent Status',
          icon: AlertTriangle,
          status: 'new'
        },
        {
          id: 'ai-correction-system' as const,
          name: 'AI Learning System',
          icon: MessageSquare,
          status: 'new'
        },
        {
          id: 'quality' as const,
          name: 'Quality Metrics',
          icon: Shield,
          status: 'ready'
        },
        {
          id: 'guideline-extraction' as const,
          name: 'Guideline Extraction',
          icon: FileText,
          status: 'new'
        },
        {
          id: 'guideline-review' as const,
          name: 'Guideline Review',
          icon: FileText,
          status: 'new'
        },
        {
          id: 'guideline-feature-lab' as const,
          name: 'Guideline Feature Lab',
          icon: Play,
          status: 'live'
        },
        {
          id: 'guideline-experimental-trials' as const,
          name: 'Experimental Trials Hub',
          icon: Beaker,
          status: 'experimental'
        },
        {
          id: 'workflow-builder' as const,
          name: 'Visual Workflow Builder',
          icon: Workflow,
          status: 'new'
        },
      ]
    },
    {
      title: "Executive View",
      items: [
        {
          id: 'quality-executive' as const,
          name: 'Executive Dashboard',
          icon: Briefcase,
          status: 'new'
        },
        {
          id: 'quality-themes' as const,
          name: '10 Quality Themes',
          icon: Target,
          status: 'new'
        }
      ]
    },
    {
      title: "Operational View",
      items: [
        {
          id: 'quality-operational' as const,
          name: 'Operations Central',
          icon: Users,
          status: 'active'
        },
        {
          id: 'operations-guideline-workflow' as const,
          name: 'Guideline Review Workflow',
          icon: BookOpen,
          status: 'new'
        },
        {
          id: 'quality-overview' as const,
          name: 'Complete Overview',
          icon: BarChart3,
          status: 'new'
        },
        {
          id: 'rlhf-feedback' as const,
          name: 'Quick Feedback',
          icon: MessageSquare,
          status: 'new'
        }
      ]
    },
    {
      title: "Practitioner View",
      items: [
        {
          id: 'quality-practitioner' as const,
          name: 'Practitioner Workspace',
          icon: User,
          status: 'new'
        },
        {
          id: 'chain-of-thought' as const,
          name: 'Reasoning Analysis',
          icon: Brain,
          status: 'new'
        },
        {
          id: 'quality-config' as const,
          name: 'Advanced Configuration',
          icon: Settings,
          status: 'new'
        },
        {
          id: 'workflow-error-demo' as const,
          name: 'Workflow Error Debugging',
          icon: Bug,
          status: 'new'
        }
      ]
    },
    {
      title: "Design System",
      items: [
        {
          id: 'header' as const,
          name: 'Enterprise Header',
          icon: Layout,
          status: 'ready'
        },
        {
          id: 'design' as const,
          name: 'Design Refinement',
          icon: Palette,
          status: 'ready'
        },
      ]
    }
  ];

  const renderComponent = () => {
    switch (activeComponent) {
      case 'document-processing-hub':
        return <DocumentProcessingHub />;
        
      case 'guideline-feature-lab':
        return <GuidelineReviewWithExperiments />;
      
      case 'header':
        return (
          <div className="space-y-6">
            <EnterpriseHeader />
            <div className="glass-morphism-card p-6">
              <h3 className="text-label mb-2">Component Testing</h3>
              <p className="text-body-small text-muted-foreground">
                Verify enterprise typography, OKLCH color system integration, and interactive elements behavior.
              </p>
            </div>
          </div>
        );
      
      case 'enhanced-agent-monitoring':
        return <EnhancedAgentMonitoring />;

      case 'ai-correction-system':
        return <AICorrectionDemo />;

      case 'workflow-error-demo':
        return <WorkflowErrorDemo />;

      case 'operations-guideline-workflow':
        return <OperationsGuidelineWorkflow />;
      
      case 'guideline-review':
        return <GuidelineExtractionReviewInterface />;

      case 'agents':
        const mockAgents = [
          {
            id: 'cv-1',
            name: 'ImageNet Pro',
            type: 'cv' as const,
            accuracy: 97.2,
            decisionsToday: 15420,
            avgConfidence: 94,
            status: 'active' as const,
            trend: { accuracy: 2.1, isPositive: true },
            lastDecision: '2 min ago',
            specialization: 'Medical Imaging',
            processingTime: 145,
            alertsCount: 0
          },
          {
            id: 'nlp-1',
            name: 'TextMind Elite',
            type: 'nlp' as const,
            accuracy: 91.8,
            decisionsToday: 8930,
            avgConfidence: 88,
            status: 'warning' as const,
            trend: { accuracy: -1.2, isPositive: false },
            lastDecision: '5 min ago',
            specialization: 'Clinical Notes',
            processingTime: 89,
            alertsCount: 2
          },
          {
            id: 'multi-1',
            name: 'FusionCore',
            type: 'multimodal' as const,
            accuracy: 95.6,
            decisionsToday: 12100,
            avgConfidence: 92,
            status: 'active' as const,
            trend: { accuracy: 3.4, isPositive: true },
            lastDecision: '1 min ago',
            specialization: 'Multi-Modal Analysis',
            processingTime: 234,
            alertsCount: 0
          },
          {
            id: 'spec-1',
            name: 'EdgeCase Pro',
            type: 'specialist' as const,
            accuracy: 88.4,
            decisionsToday: 1840,
            avgConfidence: 85,
            status: 'error' as const,
            trend: { accuracy: -0.8, isPositive: false },
            lastDecision: '12 min ago',
            specialization: 'Edge Case Detection',
            processingTime: 890,
            alertsCount: 5
          }
        ];

        return (
          <div className="space-y-6">
            <AgentPerformanceGrid 
              agents={mockAgents}
              onAgentClick={(agent) => console.log('Clicked agent:', agent.id)}
              onConfigureAgent={(agentId) => console.log('Configure agent:', agentId)}
            />
            
            <div className="mt-8">
              <h3 className="text-heading-subsection mb-4 text-insight">Pattern Alert Example</h3>
              <div className="max-w-2xl">
                <PatternAlertCard
                  patternId="PAT-2024-001"
                  title="Critical Accuracy Degradation Detected"
                  description="Multiple agents showing systematic accuracy drops in medical imaging classification"
                  frequency={12}
                  timeframe="last 2 hours"
                  impact="Patient safety risk due to increased false negative rates in critical diagnoses. Estimated 15% increase in missed abnormalities."
                  recommendation="Immediate retraining with recent edge cases. Implement enhanced validation pipeline for critical cases."
                  severity="high"
                  type="error"
                  affected={['ImageNet Pro', 'RadiologyAI', 'PathologyCore']}
                  onApplyFix={(id) => console.log('Apply fix for:', id)}
                  onInvestigate={(id) => console.log('Investigate:', id)}
                  isExpanded={true}
                />
              </div>
            </div>
          </div>
        );
      
      case 'quality':
        return <QualityMetricsDashboard />;
      
      case 'design':
        return <DesignRefinementExplorer />;
      
      case 'knowledge-graph':
        return <KnowledgeGraphShowcase />;
      
      case 'query-interface':
        return <KnowledgeGraphQueryInterface />;
      
      case 'guideline-extraction':
        return <GuidelineExtractionDemo />;
      
      case 'comprehensive-pdf':
        return <ComprehensivePDFAnalysisInterface />;

      case 'split-screen-extraction':
        return <SplitScreenExtractionInterface />;
      
      case 'dashboard':
        return (
          <div className="space-y-8">
            {/* Enhanced Dashboard Header */}
            <div className="bg-subtle-neutral p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-heading-section text-primary">
                    Intelligence Infrastructure Dashboard
                  </h1>
                  <p className="text-caption mt-2">
                    Real-time monitoring of <span className="decisions-highlight">2.4M</span> knowledge nodes • <span className="metric-primary">487</span> decisions processed today
                  </p>
                </div>
                <Badge className="status-automated">
                  <Activity className="h-4 w-4" />
                  <span>Live Monitoring</span>
                </Badge>
              </div>
              
              {/* Key Stats */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="metric-success">98.7%</div>
                  <div className="text-caption">System Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="metric-primary">8</div>
                  <div className="text-caption">Active Agents</div>
                </div>
                <div className="text-center">
                  <div className="metric-insight">47</div>
                  <div className="text-caption">Pattern Alerts</div>
                </div>
                <div className="text-center">
                  <div className="metric-warning">174</div>
                  <div className="text-caption">Cases Analyzed</div>
                </div>
              </div>
            </div>
            
            <QualityMetricsDashboard />
            <AIAgentPanel />
          </div>
        );
      
      case 'quality-executive':
        return (
          <div className="space-y-6">
            <QualityDashboardExecutive />
          </div>
        );
      
      case 'quality-operational':
        // Import the component dynamically to avoid circular dependency
        const { QualityDashboardRoleSwitch } = require('./quality-intelligence/QualityDashboardRoleSwitch');
        return <QualityDashboardRoleSwitch />;
      
      case 'quality-practitioner':
        return (
          <div className="space-y-6">
            <QualityDashboardPractitioner />
          </div>
        );
      
      case 'chain-of-thought':
        const mockData = generateMockChainOfThoughtData();
        return (
          <div className="space-y-6">
            <ChainOfThoughtReasoningCard 
              data={mockData}
              onCorrection={(stepId, correction) => console.log('Correction:', stepId, correction)}
              onFlagForReview={(stepId, reason) => console.log('Flagged:', stepId, reason)}
            />
          </div>
        );
      
      case 'rlhf-feedback':
        const mockTarget = {
          id: 'decision-001',
          type: 'decision' as const,
          content: 'Pneumonia detected in right lower lobe with 87.3% confidence',
          currentValue: 'Pneumonia - Moderate severity',
          confidence: 87.3
        };
        return (
          <div className="space-y-6">
            <RLHFFeedbackInterface 
              target={mockTarget}
              onSubmitFeedback={(feedback) => console.log('Feedback submitted:', feedback)}
              onImpactPreview={async (feedback) => ({ affectedCases: 47, accuracyImprovement: 1.2, timeToImpact: '24h' })}
            />
          </div>
        );
      
      case 'quality-config':
        return (
          <div className="space-y-6">
            <QualityConfigurationWizard 
              onComplete={(config) => console.log('Configuration completed:', config)}
              onCancel={() => console.log('Configuration cancelled')}
            />
          </div>
        );
      
      case 'quality-themes':
        return (
          <div className="space-y-6">
            <QualityThemesDemo />
          </div>
        );

      case 'quality-overview':
        return (
          <div className="space-y-6">
            <QualityIntelligenceOverview />
          </div>
        );

      case 'workflow-builder':
        return <WorkflowCanvasProvider />;

      default:
        return null;
    }
  };

  const getSidebarWidth = () => {
    // When hovering over collapsed/minimal sidebar, expand it
    if ((sidebarMode === 'collapsed' || sidebarMode === 'minimal') && sidebarVisible) {
      return 'w-60'; // Reduced from w-80 (320px) to w-60 (240px)
    }
    
    switch (sidebarMode) {
      case 'expanded': return 'w-60'; // Also reduced expanded mode
      case 'collapsed': return 'w-16';
      case 'minimal': return 'w-12';
      case 'hidden': return 'w-0';
      default: return 'w-16';
    }
  };

  const getHeaderHeight = () => {
    switch (headerMode) {
      case 'full': return 'h-20';
      case 'compact': return 'h-12';
      case 'minimal': return 'h-8';
      case 'hidden': return 'h-0';
      default: return 'h-12';
    }
  };

  const getContentPadding = () => {
    switch (layoutMode) {
      case 'focus': return 'p-2';
      case 'compact': return 'p-4';
      case 'standard': return 'p-6';
      default: return 'p-4';
    }
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Sidebar */}
      <div 
        className={`${getSidebarWidth()} transition-all duration-300 ease-ui border-r bg-sidebar border-border flex flex-col shadow-lg relative z-50 ${
          sidebarMode === 'hidden' ? 'translate-x-0' : ''
        } ${
          (sidebarMode === 'collapsed' || sidebarMode === 'minimal') && sidebarVisible ? 'shadow-2xl' : ''
        }`}
        onMouseEnter={() => {
          if (sidebarMode === 'collapsed' || sidebarMode === 'minimal') {
            setSidebarVisible(true);
          }
        }}
        onMouseLeave={() => {
          if (sidebarMode === 'collapsed' || sidebarMode === 'minimal') {
            setSidebarVisible(false);
          }
        }}
      >
        {sidebarMode !== 'hidden' && (
          <>
            {/* Sidebar Header - Ultra Compact */}
            <div className="p-3 border-b border-border flex-shrink-0">
              <div className="flex items-center justify-between">
                {(sidebarMode === 'expanded' || sidebarVisible) ? (
                  <div>
                    <h1 className="text-sm font-medium text-sidebar-foreground">
                      Intelligence Platform
                    </h1>
                    <p className="text-xs text-sidebar-foreground/60">
                      Enterprise Analytics v2.0
                    </p>
                  </div>
                ) : (
                  <Brain className="w-6 h-6 text-sidebar-primary" />
                )}
                
                {/* Layout Mode Controls */}
                <div className="flex items-center gap-1">
                  {(sidebarMode === 'expanded' || sidebarVisible) && (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSidebarMode(sidebarMode === 'expanded' ? 'collapsed' : 'expanded')}
                        className="w-6 h-6 p-0"
                      >
                        {sidebarMode === 'expanded' ? 
                          <ChevronLeft className="w-4 h-4" /> : 
                          <ChevronRight className="w-4 h-4" />
                        }
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setLayoutMode(layoutMode === 'focus' ? 'standard' : 'focus')}
                        className="w-6 h-6 p-0"
                        title={layoutMode === 'focus' ? 'Exit Focus Mode' : 'Enter Focus Mode'}
                      >
                        {layoutMode === 'focus' ? 
                          <Minimize2 className="w-3 h-3" /> : 
                          <Maximize2 className="w-3 h-3" />
                        }
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation - FIXED SCROLLING */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-2 space-y-2">
                {(sidebarMode === 'expanded' || sidebarVisible) ? (
                  // Expanded navigation
                  componentGroups.map((group) => (
                    <div key={group.title} className="space-y-1">
                      <div className="px-2 py-1">
                        <h3 className="text-xs font-medium text-sidebar-foreground/60 uppercase tracking-wider">
                          {group.title}
                        </h3>
                      </div>
                      {group.items.map((item) => (
                        <Button
                          key={item.id}
                          variant={activeComponent === item.id ? "secondary" : "ghost"}
                          className="w-full justify-start text-xs h-8 px-2"
                          onClick={() => handleComponentSelect(item.id)}
                        >
                          <item.icon className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span className="truncate">{item.name}</span>
                          {item.status === 'live' && (
                            <div className="w-2 h-2 bg-success rounded-full ml-auto flex-shrink-0" />
                          )}
                        </Button>
                      ))}
                      {group !== componentGroups[componentGroups.length - 1] && (
                        <Separator className="my-2" />
                      )}
                    </div>
                  ))
                ) : (
                  // Collapsed navigation - just icons
                  <div className="space-y-1">
                    {componentGroups.flatMap(group => group.items).map((item) => (
                      <Button
                        key={item.id}
                        variant={activeComponent === item.id ? "secondary" : "ghost"}
                        className="w-full h-10 p-0 justify-center"
                        onClick={() => handleComponentSelect(item.id)}
                        title={item.name}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.status === 'live' && (
                          <div className="absolute top-1 right-1 w-2 h-2 bg-success rounded-full" />
                        )}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Main Content - FIXED SCROLLING */}
      <div className={`flex-1 overflow-auto ${getContentPadding()}`}>
        {renderComponent()}
      </div>

      {/* Layout Mode Indicator */}
      <div className="fixed bottom-4 right-4 z-50">
        <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
          {layoutMode.charAt(0).toUpperCase() + layoutMode.slice(1)} Mode
        </Badge>
      </div>
    </div>
  );
}