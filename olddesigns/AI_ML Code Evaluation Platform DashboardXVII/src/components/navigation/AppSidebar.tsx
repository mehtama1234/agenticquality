import { 
  BarChart3, 
  Settings, 
  Home,
  Target,
  Hexagon,
  Grid3X3,
  Cpu,
  ShieldCheck,
  Box,
  Shield,
  DollarSign,
  Search,
  Workflow,
  Code2,
  AlertTriangle,
  Navigation,
  Activity,
  PieChart,
  AlertCircle,
  Monitor,
  HelpCircle,
  Bell,
  Layers,
  Brain,
  TrendingUp,
  Database,
  BarChart,
  Award,
  Code,
  RefreshCw
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';
import { useExperienceMode } from '../common/useExperienceMode';

type View = 'overview' | 'task-selector' | '6d-analysis' | 'pattern-intelligence' | 'model-intelligence' | 'model-selection-hub' | 'model-selection-page' | 'cost-analysis' | 'error-analysis' | 'performance-monitor' | 'cost-optimization' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'pipeline-showcase' | 'deep-code-showcase' | 'failure-analysis' | 'model-gps' | 'performance-observatory' | 'settings' | 'settings-page' | 'help' | 'notification-demo' | 'analyzer-dashboard' | 'pattern-dashboard' | 'developer-productivity' | 'curation-pipeline' | 'predictive-quality' | 'benchmark-suite' | 'code-intelligence' | 'pattern-learning' | 'feedback-loop' | 'system-architecture' | 'analyzer-categories' | 'data-flow';

interface AppSidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobile?: boolean;
}

const navigationItems = [
  { id: 'overview' as View, icon: Home, label: 'Overview' },
  { id: 'task-selector' as View, icon: Target, label: 'Tasks' },
  { id: 'model-selection-page' as View, icon: Shield, label: 'Models' },
  { id: 'cost-analysis' as View, icon: PieChart, label: 'Costs' },
  { id: 'error-analysis' as View, icon: AlertCircle, label: 'Errors' },
  { id: 'performance-monitor' as View, icon: Monitor, label: 'Performance' },
  { id: 'cost-optimization' as View, icon: DollarSign, label: 'Optimize' },
  
  // Analysis & Intelligence Section
  { id: '6d-analysis' as View, icon: Hexagon, label: '6D Analysis' },
  { id: 'analyzer-dashboard' as View, icon: Layers, label: 'Analyzers' },
  { id: 'pattern-dashboard' as View, icon: Grid3X3, label: 'Patterns' },
  { id: 'pattern-intelligence' as View, icon: Brain, label: 'Intelligence' },
  { id: 'model-intelligence' as View, icon: Cpu, label: 'Models' },
  { id: 'code-intelligence' as View, icon: Code, label: 'Code Intel' },
  { id: 'pattern-learning' as View, icon: Brain, label: 'ML Patterns' },
  { id: 'feedback-loop' as View, icon: RefreshCw, label: 'Feedback Loop' },
  
  // Advanced Analysis
  { id: 'deep-code-showcase' as View, icon: Code2, label: 'Code Analysis' },
  { id: 'failure-analysis' as View, icon: AlertTriangle, label: 'Failures' },
  { id: 'developer-productivity' as View, icon: TrendingUp, label: 'Productivity' },
  { id: 'predictive-quality' as View, icon: Brain, label: 'Predictions' },
  { id: 'benchmark-suite' as View, icon: Award, label: 'Benchmarks' },
  
  // Data & Pipeline
  { id: 'curation-pipeline' as View, icon: Database, label: 'Curation' },
  { id: 'pipeline-showcase' as View, icon: Workflow, label: 'Pipeline' },
  { id: 'question-explorer' as View, icon: Search, label: 'Questions' },
  
  // Monitoring & Navigation
  { id: 'model-gps' as View, icon: Navigation, label: 'GPS' },
  { id: 'performance-observatory' as View, icon: Activity, label: 'Observatory' },
  { id: 'reality-check' as View, icon: ShieldCheck, label: 'Reality Check' },
  { id: 'advanced-viz' as View, icon: Box, label: 'Visualizations' },
  
  // Visual Architecture & Flow
  { id: 'system-architecture' as View, icon: Layers, label: 'Architecture' },
  { id: 'analyzer-categories' as View, icon: Grid3X3, label: 'Categories' },
  { id: 'data-flow' as View, icon: Activity, label: 'Data Flow' },
  
  // Settings & Support
  { id: 'notification-demo' as View, icon: Bell, label: 'Notifications' },
  { id: 'settings-page' as View, icon: Settings, label: 'Settings' },
  { id: 'help' as View, icon: HelpCircle, label: 'Help' },
];

export function AppSidebar({ 
  currentView, 
  onViewChange, 
  isCollapsed, 
  onToggleCollapse,
  isMobile = false
}: AppSidebarProps) {
  const { isSimpleMode } = useExperienceMode();
  
  // Filter navigation items based on experience mode
  const filteredNavigationItems = navigationItems.filter(item => {
    if (isSimpleMode && item.id === 'advanced-viz') {
      return false; // Hide Advanced Visualizations in simple mode
    }
    return true;
  });
  return (
    <div className={cn(
      "bg-card border-r flex flex-col",
      isMobile ? "h-full" : "h-screen"
    )}>
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-4 h-4 text-primary-foreground" />
          </div>
          {(!isCollapsed || isMobile) && (
            <div>
              <h2 className="font-medium">AI Benchmark</h2>
              <p className="text-xs text-muted-foreground">Evaluation Platform</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          {filteredNavigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isMobile ? "h-11 px-3" : "h-10",
                  isCollapsed && !isMobile ? "px-2" : "px-3",
                  isActive && "bg-primary/10 text-primary hover:bg-primary/20"
                )}
                onClick={() => onViewChange(item.id)}
              >
                <Icon className={cn("h-4 w-4", (isCollapsed && !isMobile) ? "" : "mr-3")} />
                {(!isCollapsed || isMobile) && <span>{item.label}</span>}
              </Button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}