import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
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

// Quality Themes Demo Component
function QualityThemesDemo() {
  const [selectedThemes, setSelectedThemes] = useState<string[]>(['measurement-accuracy', 'consistency-agreement']);
  
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-heading-section text-primary">10 Quality Themes Framework</h2>
        <p className="text-caption mt-2">
          Comprehensive quality metrics across 4 tiers with business impact assessment.
        </p>
      </div>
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
  Upload,
  Search,
  Download,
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
  Play
} from "lucide-react";

type ComponentType = 'header' | 'agents' | 'quality' | 'design' | 'knowledge-graph' | 'query-interface' | 'guideline-extraction' | 'split-screen-extraction' | 'comprehensive-pdf' | 'dashboard' | 'quality-executive' | 'quality-operational' | 'quality-practitioner' | 'chain-of-thought' | 'rlhf-feedback' | 'quality-config' | 'quality-themes' | 'quality-overview' | 'workflow-builder' | 'enhanced-agent-monitoring' | 'ai-correction-system' | 'workflow-error-demo' | 'operations-guideline-workflow' | 'guideline-review' | 'guideline-experimental-trials' | 'guideline-feature-lab';

export function SidebarLayout() {
  const [activeComponent, setActiveComponent] = useState<ComponentType>('guideline-feature-lab');
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const componentGroups = [
    {
      title: "Core Interfaces",
      items: [
        {
          id: 'dashboard' as const,
          name: 'Full Dashboard',
          description: 'Complete enterprise interface',
          icon: BarChart3,
          status: 'ready'
        },
        {
          id: 'comprehensive-pdf' as const,
          name: 'Complete PDF Platform Ver I',
          description: 'Full enterprise PDF analysis with traceability',
          icon: FileText,
          status: 'ready'
        },
        {
          id: 'split-screen-extraction' as const,
          name: 'Split-Screen Extraction',
          description: 'Live PDF analysis interface',
          icon: SplitSquareHorizontal,
          status: 'active'
        },
        {
          id: 'knowledge-graph' as const,
          name: 'Knowledge Graph',
          description: '2.4M node visualization',
          icon: Network,
          status: 'ready'
        },
        {
          id: 'query-interface' as const,
          name: 'Graph Query Interface',
          description: 'Advanced Cypher/GraphQL',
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
          description: 'Live agent monitoring',
          icon: Brain,
          status: 'ready'
        },
        {
          id: 'enhanced-agent-monitoring' as const,
          name: 'Enhanced Agent Status',
          description: 'Detailed debugging & troubleshooting',
          icon: AlertTriangle,
          status: 'new'
        },
        {
          id: 'ai-correction-system' as const,
          name: 'AI Learning System',
          description: 'Teach AI from human corrections',
          icon: MessageSquare,
          status: 'new'
        },
        {
          id: 'quality' as const,
          name: 'Quality Metrics',
          description: 'Business KPIs & QA',
          icon: Shield,
          status: 'ready'
        },
        {
          id: 'guideline-extraction' as const,
          name: 'Guideline Extraction',
          description: 'PDF to structured data',
          icon: FileText,
          status: 'new'
        },
        {
          id: 'guideline-review' as const,
          name: 'Guideline Review',
          description: 'Extract, review & export guideline requirements',
          icon: FileText,
          status: 'new'
        },
        {
          id: 'guideline-feature-lab' as const,
          name: 'Guideline Feature Lab',
          description: 'Test experimental features in live interface',
          icon: Play,
          status: 'live'
        },
        {
          id: 'guideline-experimental-trials' as const,
          name: 'Experimental Trials Hub',
          description: 'Explore & prototype new features',
          icon: Beaker,
          status: 'experimental'
        },
        {
          id: 'workflow-builder' as const,
          name: 'Visual Workflow Builder',
          description: 'AI-powered quality workflows',
          icon: Workflow,
          status: 'new'
        },
      ]
    },
    // Executive View - Weekly Strategic Sessions (4-min)
    {
      title: "Executive View",
      items: [
        {
          id: 'quality-executive' as const,
          name: 'Executive Dashboard',
          description: "CQO Sarah's strategic overview",
          icon: Briefcase,
          status: 'new'
        },
        {
          id: 'quality-themes' as const,
          name: '10 Quality Themes',
          description: 'Business impact assessment',
          icon: Target,
          status: 'new'
        }
      ]
    },
    // Operational View - Daily Workflow (10-min sessions - OPTIMIZED FOR MARCUS)
    {
      title: "Operational View",
      items: [
        {
          id: 'quality-operational' as const,
          name: 'Operations Central',
          description: "Marcus's daily team metrics (PRIMARY)",
          icon: Users,
          status: 'active'
        },
        {
          id: 'operations-guideline-workflow' as const,
          name: 'Guideline Review Workflow',
          description: 'Operations manager workflow interface',
          icon: BookOpen,
          status: 'new'
        },
        {
          id: 'quality-overview' as const,
          name: 'Complete Overview',
          description: 'All systems status in one view',
          icon: BarChart3,
          status: 'new'
        },
        {
          id: 'rlhf-feedback' as const,
          name: 'Quick Feedback',
          description: 'Rapid quality corrections',
          icon: MessageSquare,
          status: 'new'
        }
      ]
    },
    // Practitioner View - Deep Analysis Sessions
    {
      title: "Practitioner View",
      items: [
        {
          id: 'quality-practitioner' as const,
          name: 'Practitioner Workspace',
          description: "Dr. Chen's detailed analysis",
          icon: User,
          status: 'new'
        },
        {
          id: 'chain-of-thought' as const,
          name: 'Reasoning Analysis',
          description: 'Deep AI decision inspection',
          icon: Brain,
          status: 'new'
        },
        {
          id: 'quality-config' as const,
          name: 'Advanced Configuration',
          description: 'System tuning & setup',
          icon: Settings,
          status: 'new'
        },
        {
          id: 'workflow-error-demo' as const,
          name: 'Workflow Error Debugging',
          description: 'Visual error handling & debugging',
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
          description: 'Navigation & branding',
          icon: Layout,
          status: 'ready'
        },
        {
          id: 'design' as const,
          name: 'Design Refinement',
          description: 'Typography & style explorer',
          icon: Palette,
          status: 'ready'
        },
      ]
    }
  ];

  const renderComponent = () => {
    switch (activeComponent) {
      case 'guideline-feature-lab':
        return <GuidelineReviewWithExperiments />;
        
      case 'guideline-experimental-trials':
        return <GuidelineExperimentalTrials />;
      
      case 'header':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Enterprise Header Component</h2>
              <p className="text-caption mt-2">
                Test navigation interactions, branding, status badges, and user controls with Purple Intelligence theme.
              </p>
            </div>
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
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Operations Guideline Workflow</h2>
              <p className="text-caption mt-2">
                Streamlined operations manager interface for reviewing, categorizing, and validating extracted guideline elements
              </p>
            </div>
            <OperationsGuidelineWorkflow />
          </div>
        );
      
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
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">AI Agent Performance Grid</h2>
              <p className="text-caption mt-2">
                Live monitoring with sophisticated OKLCH styling, glass morphism, and real-time status indicators
              </p>
            </div>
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
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Quality Metrics Dashboard</h2>
              <p className="text-caption mt-2">
                Business KPIs, quality assurance metrics, and performance analytics
              </p>
            </div>
            <QualityMetricsDashboard />
          </div>
        );
      
      case 'design':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Design Refinement Explorer</h2>
              <p className="text-caption mt-2">
                Typography system, color palette, and design system documentation
              </p>
            </div>
            <DesignRefinementExplorer />
          </div>
        );
      
      case 'knowledge-graph':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Knowledge Graph Showcase</h2>
              <p className="text-caption mt-2">
                2.4M node visualization designs with multiple interactive approaches
              </p>
            </div>
            <KnowledgeGraphShowcase />
          </div>
        );
      
      case 'query-interface':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Graph Query Interface</h2>
              <p className="text-caption mt-2">
                Advanced Cypher and GraphQL query interface for knowledge graph exploration
              </p>
            </div>
            <KnowledgeGraphQueryInterface />
          </div>
        );
      
      case 'guideline-extraction':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Guideline Extraction Demo</h2>
              <p className="text-caption mt-2">
                Transform PDF documents into structured, traceable requirements using AI
              </p>
            </div>
            <GuidelineExtractionDemo />
          </div>
        );
      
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
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Executive Quality Dashboard</h2>
              <p className="text-caption mt-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-confidence-high" />
                Strategic weekly review • CQO Sarah's 4-minute business overview
              </p>
            </div>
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
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Practitioner Workspace</h2>
              <p className="text-caption mt-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-confidence-high" />
                Deep analysis sessions • Dr. Chen's detailed personal metrics
              </p>
            </div>
            <QualityDashboardPractitioner />
          </div>
        );
      
      case 'chain-of-thought':
        const mockData = generateMockChainOfThoughtData();
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Chain-of-Thought Reasoning</h2>
              <p className="text-caption mt-2">
                Progressive disclosure AI reasoning with interactive correction capabilities.
              </p>
            </div>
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
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Quick Feedback Interface</h2>
              <p className="text-caption mt-2">
                Rapid quality corrections for operational workflow efficiency.
              </p>
            </div>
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
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">Advanced Configuration</h2>
              <p className="text-caption mt-2">
                Domain-specific quality setup with philosophy-based configuration.
              </p>
            </div>
            <QualityConfigurationWizard 
              onComplete={(config) => console.log('Configuration completed:', config)}
              onCancel={() => console.log('Configuration cancelled')}
            />
          </div>
        );
      
      case 'quality-themes':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-heading-section text-primary">10 Quality Themes Framework</h2>
              <p className="text-caption mt-2">
                Business impact assessment across all quality dimensions.
              </p>
            </div>
            <QualityThemesDemo />
          </div>
        );

      case 'quality-overview':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-heading-section text-primary">Complete Systems Overview</h2>
                <Badge className="status-automated">
                  <BarChart3 className="w-3 h-3" />
                  ALL SYSTEMS
                </Badge>
              </div>
              <p className="text-caption mt-2">
                Comprehensive view of all 7 quality intelligence dashboards in one integrated interface.
              </p>
            </div>
            <QualityIntelligenceOverview />
          </div>
        );

      case 'workflow-builder':
        return <WorkflowCanvasProvider />;

      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Hover Trigger Zone */}
      <div 
        className="fixed left-0 top-0 w-4 h-full z-40 bg-transparent"
        onMouseEnter={() => setSidebarVisible(true)}
      />
      
      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-0 h-full z-50 transition-all duration-300 ease-ui ${
          sidebarVisible ? 'w-80 translate-x-0' : 'w-80 -translate-x-full'
        } border-r bg-sidebar border-border flex flex-col shadow-2xl`}
        onMouseEnter={() => setSidebarVisible(true)}
        onMouseLeave={() => setSidebarVisible(false)}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-label text-sidebar-foreground">
                Intelligence Platform
              </h1>
              <p className="text-2xs text-sidebar-foreground/60 mt-1">
                Enterprise Analytics v2.0
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarVisible(false)}
              className="hover:bg-sidebar-accent text-sidebar-foreground"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-hidden px-4">
          <ScrollArea className="h-full">
            <div className="py-4 space-y-6">
              {componentGroups.map((group, groupIndex) => (
                <div key={group.title}>
                  <h4 className="text-2xs font-medium text-sidebar-foreground/60 uppercase tracking-wide mb-3">
                    {group.title}
                  </h4>
                  
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeComponent === item.id;
                      
                      return (
                        <Button
                          key={item.id}
                          variant="ghost"
                          onClick={() => {
                            setActiveComponent(item.id);
                            setSidebarVisible(false);
                          }}
                          className={`w-full justify-start transition-all duration-200 px-3 py-2 h-auto ${
                            isActive 
                              ? 'bg-sidebar-accent text-sidebar-accent-foreground border border-sidebar-ring shadow-sm' 
                              : 'hover:bg-sidebar-accent/50 text-sidebar-foreground'
                          }`}
                        >
                          <Icon className="w-4 h-4 mr-3 flex-shrink-0" />
                          <div className="flex-1 text-left min-w-0">
                            <div className="text-label truncate">{item.name}</div>
                            <div className="text-2xs text-sidebar-foreground/60 truncate">
                              {item.description}
                            </div>
                          </div>
                          {item.status === 'live' && (
                            <Badge className="ml-2 bg-success text-success-foreground text-2xs">
                              LIVE
                            </Badge>
                          )}
                          {item.status === 'experimental' && (
                            <Badge className="ml-2 bg-primary text-primary-foreground text-2xs">
                              EXP
                            </Badge>
                          )}
                          {item.status === 'new' && (
                            <Badge className="ml-2 bg-confidence-high text-white text-2xs">
                              NEW
                            </Badge>
                          )}
                          {item.status === 'active' && (
                            <div className="ml-2 w-2 h-2 bg-confidence-high rounded-full animate-pulse" />
                          )}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="icon-container icon-container-sm icon-confidence-high">
              <Zap className="w-3 h-3" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-2xs font-medium text-sidebar-foreground">System Status</div>
              <div className="text-2xs text-confidence-high">All systems operational</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-background-elevated border-b border-border p-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onMouseEnter={() => setSidebarVisible(true)}
                className="flex items-center gap-2"
              >
                <Menu className="w-4 h-4" />
                Menu
              </Button>
              <div className="flex items-center gap-2 text-muted-foreground text-caption">
                <span>Intelligence Platform</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-foreground">
                  {componentGroups
                    .flatMap(g => g.items)
                    .find(item => item.id === activeComponent)?.name || 'Dashboard'}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-2xs">
                <Users className="w-3 h-3 mr-1" />
                4 users online
              </Badge>
              <Badge className="status-automated">
                <Activity className="w-3 h-3 mr-1" />
                Live
              </Badge>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              {renderComponent()}
            </div>
          </ScrollArea>
        </div>
      </div>
      
      {/* Sidebar Overlay Background */}
      {sidebarVisible && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setSidebarVisible(false)}
        />
      )}
    </div>
  );
}