import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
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
  SplitSquareHorizontal
} from "lucide-react";

type ComponentType = 'header' | 'agents' | 'quality' | 'design' | 'knowledge-graph' | 'query-interface' | 'guideline-extraction' | 'split-screen-extraction' | 'all';

export function ComponentPlayground() {
  const [activeComponent, setActiveComponent] = useState<ComponentType>('all');

  // Using sophisticated OKLCH Analytics Platform colors
  const platformTheme = {
    primary: "var(--primary)",
    primaryHover: "var(--primary-hover)",
    primarySubtle: "var(--primary-subtle)",
    success: "var(--success)",
    warning: "var(--warning)",
    insight: "var(--insight)"
  };

  const components = [
    {
      id: 'header' as const,
      name: 'Enterprise Header',
      description: 'Navigation, branding, and user controls',
      icon: Layout,
      status: 'ready'
    },
    {
      id: 'agents' as const,
      name: 'AI Agent Performance',
      description: 'Live agent monitoring with OKLCH styling',
      icon: Brain,
      status: 'ready'
    },
    {
      id: 'quality' as const,
      name: 'Quality Metrics',
      description: 'Business KPIs and quality assurance',
      icon: Shield,
      status: 'ready'
    },
    {
      id: 'design' as const,
      name: 'Design Refinement',
      description: 'Typography and style explorer',
      icon: Palette,
      status: 'ready'
    },
    {
      id: 'knowledge-graph' as const,
      name: 'Knowledge Graph Showcase',
      description: '2.4M node visualization designs',
      icon: Network,
      status: 'ready'
    },
    {
      id: 'query-interface' as const,
      name: 'Graph Query Interface',
      description: 'Advanced Cypher/GraphQL querying',
      icon: Database,
      status: 'ready'
    },
    {
      id: 'guideline-extraction' as const,
      name: 'Guideline Extraction',
      description: 'PDF to structured requirements',
      icon: FileText,
      status: 'new'
    },
    {
      id: 'split-screen-extraction' as const,
      name: 'Split-Screen Extraction',
      description: 'Live PDF analysis interface',
      icon: SplitSquareHorizontal,
      status: 'new'
    },
    {
      id: 'all' as const,
      name: 'Full Dashboard',
      description: 'Complete enterprise interface',
      icon: Settings,
      status: 'ready'
    }
  ];

  const renderComponent = () => {
    switch (activeComponent) {
      case 'header':
        return (
          <div className="space-y-6">
            <EnterpriseHeader />
            <div className="p-6 border rounded-lg bg-muted/30">
              <h3 className="font-medium mb-2">Header Component Testing</h3>
              <p className="text-sm text-muted-foreground">
                Test navigation interactions, branding, status badges, and user controls. 
                Check how the Purple Intelligence theme and enterprise typography work together.
              </p>
            </div>
          </div>
        );
      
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
              <h2 className="text-heading-section" style={{ color: 'var(--primary)' }}>
                AI Agent Performance Grid
              </h2>
              <p className="text-muted-foreground">
                Live monitoring with sophisticated OKLCH styling, glass morphism, and real-time status indicators
              </p>
            </div>
            <AgentPerformanceGrid 
              agents={mockAgents}
              onAgentClick={(agent) => console.log('Clicked agent:', agent.id)}
              onConfigureAgent={(agentId) => console.log('Configure agent:', agentId)}
            />
            
            <div className="mt-8">
              <h3 className="text-heading-subsection mb-4" style={{ color: 'var(--insight)' }}>
                Pattern Alert Example
              </h3>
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
      
      case 'split-screen-extraction':
        return <SplitScreenExtractionInterface />;
      
      case 'all':
        return (
          <div className="space-y-8">
            <EnterpriseHeader />
            <div className="px-6 space-y-8">
              {/* Enhanced Dashboard Header */}
              <div className="bg-subtle-neutral p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-heading-section" style={{ color: 'var(--primary)' }}>
                      Intelligence Infrastructure Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                      Real-time monitoring of <span className="decisions-highlight">2.4M</span> knowledge nodes • <span className="metric-primary">487</span> decisions processed today
                    </p>
                  </div>
                  <div className="status-automated">
                    <Activity className="h-4 w-4" />
                    <span>Live Monitoring</span>
                  </div>
                </div>
                
                {/* Key Stats */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="metric-success">98.7%</div>
                    <div className="text-sm text-muted-foreground">System Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="metric-primary">8</div>
                    <div className="text-sm text-muted-foreground">Active Agents</div>
                  </div>
                  <div className="text-center">
                    <div className="metric-insight">47</div>
                    <div className="text-sm text-muted-foreground">Pattern Alerts</div>
                  </div>
                  <div className="text-center">
                    <div className="metric-warning">174</div>
                    <div className="text-sm text-muted-foreground">Cases Analyzed</div>
                  </div>
                </div>
              </div>
              
              <QualityMetricsDashboard />
              <AIAgentPanel />
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Component Selector */}
      <div 
        className="border-b sticky top-0 z-50"
        style={{
          background: 'var(--surface-glass-strong)',
          backdropFilter: 'blur(24px)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-glass)'
        }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-heading-section" style={{ color: platformTheme.primary }}>
                Intelligence Infrastructure Platform
              </h1>
              <p className="text-muted-foreground">
                Enterprise Analytics • OKLCH Color Science • Glass Morphism Design System
              </p>
            </div>
            
            <Badge 
              className="flex items-center gap-2"
              style={{ 
                background: 'var(--primary-subtle)',
                color: 'var(--primary)',
                border: '1px solid var(--primary)',
                backdropFilter: 'blur(16px)',
                boxShadow: 'var(--shadow-sm)',
                borderRadius: 'var(--radius-xl)'
              }}
            >
              Analytics Platform v2.0
            </Badge>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {components.map((component) => {
              const Icon = component.icon;
              const isActive = activeComponent === component.id;
              
              return (
                <Button
                  key={component.id}
                  variant={isActive ? "default" : "outline"}
                  onClick={() => setActiveComponent(component.id)}
                  className="flex items-center gap-2"
                  style={isActive ? {
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)',
                    color: 'var(--primary-foreground)',
                    borderColor: 'var(--primary)',
                    boxShadow: 'var(--shadow-md)',
                    transform: 'translateY(-1px)'
                  } : {
                    background: 'var(--surface-glass)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid var(--border-subtle)'
                  }}
                  className={`hover:shadow-lg transition-all duration-300 ${isActive ? '' : 'hover:bg-accent'}`}
                >
                  <Icon className="w-4 h-4" />
                  {component.name}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Component Display */}
      <div className="p-6">
        {renderComponent()}
      </div>


    </div>
  );
}