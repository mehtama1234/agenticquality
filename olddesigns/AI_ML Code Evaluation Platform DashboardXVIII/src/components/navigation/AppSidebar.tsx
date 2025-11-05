import { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  ChevronRight,
  Home,
  Code,
  BarChart,
  Shield,
  DollarSign,
  Settings,
  HelpCircle,
  Target,
  Search,
  Hexagon,
  Grid3X3,
  Code2,
  Brain,
  TrendingUp,
  Activity,
  AlertTriangle,
  AlertCircle,
  Database,
  RefreshCw,
  Award,
  Layers,
  Workflow,
  Cpu,
  Navigation,
  Monitor,
  BarChart3
} from 'lucide-react';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { cn } from '../ui/utils';
import { useExperienceMode } from '../common/useExperienceMode';

type View = 'overview' | 'task-selector' | '6d-analysis' | 'pattern-intelligence' | 'model-intelligence' | 'model-selection-hub' | 'model-selection-page' | 'cost-analysis' | 'error-analysis' | 'performance-monitor' | 'cost-optimization' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'pipeline-showcase' | 'deep-code-showcase' | 'failure-analysis' | 'model-gps' | 'performance-observatory' | 'settings' | 'settings-page' | 'help' | 'notification-demo' | 'analyzer-dashboard' | 'pattern-dashboard' | 'developer-productivity' | 'curation-pipeline' | 'predictive-quality' | 'benchmark-suite' | 'code-intelligence' | 'pattern-learning' | 'feedback-loop' | 'system-architecture' | 'analyzer-categories' | 'data-flow';

interface AppSidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobile?: boolean;
  onNavigateHome?: () => void;
  onNavigateAnalyzers?: () => void;
  onNavigateBenchmarks?: () => void;
  onNavigateSettings?: () => void;
}

interface NavItem {
  id: View;
  label: string;
  icon: any;
  badge?: string;
}

interface NavGroup {
  id: string;
  label: string;
  icon: any;
  items: NavItem[];
}

const navigationGroups: NavGroup[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
    items: [
      { id: 'overview', label: 'Dashboard', icon: Home },
      { id: 'task-selector', label: 'Quick Start', icon: Target }
    ]
  },
  {
    id: 'analysis',
    label: 'Analysis',
    icon: Code,
    items: [
      { id: 'question-explorer', label: 'Ask Questions', icon: Search },
      { id: '6d-analysis', label: '6D Analysis', icon: Hexagon },
      { id: 'analyzer-dashboard', label: 'Analyzers', icon: Code2, badge: '22' },
      { id: 'pattern-dashboard', label: 'Patterns', icon: Grid3X3 },
      { id: 'benchmark-suite', label: 'Benchmarks', icon: Activity }
    ]
  },
  {
    id: 'intelligence',
    label: 'AI & Models',
    icon: Brain,
    items: [
      { id: 'model-selection-page', label: 'Model Selection', icon: Shield },
      { id: 'model-intelligence', label: 'Model Performance', icon: TrendingUp },
      { id: 'pattern-intelligence', label: 'Pattern Learning', icon: Brain },
      { id: 'predictive-quality', label: 'Quality Prediction', icon: Award }
    ]
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: BarChart,
    items: [
      { id: 'performance-monitor', label: 'Performance', icon: Activity },
      { id: 'error-analysis', label: 'Error Tracking', icon: AlertTriangle },
      { id: 'developer-productivity', label: 'Productivity', icon: TrendingUp },
      { id: 'reality-check', label: 'Reality Check', icon: AlertCircle }
    ]
  },
  {
    id: 'optimization',
    label: 'Optimization',
    icon: DollarSign,
    items: [
      { id: 'cost-analysis', label: 'Cost Analysis', icon: DollarSign },
      { id: 'cost-optimization', label: 'Cost Optimizer', icon: TrendingUp },
      { id: 'curation-pipeline', label: 'Data Curation', icon: Database },
      { id: 'feedback-loop', label: 'Feedback Loop', icon: RefreshCw }
    ]
  },
  {
    id: 'advanced',
    label: 'Advanced',
    icon: Layers,
    items: [
      { id: 'deep-code-showcase', label: 'Deep Analysis', icon: Code },
      { id: 'advanced-viz', label: 'Visualizations', icon: BarChart },
      { id: 'system-architecture', label: 'Architecture', icon: Layers },
      { id: 'data-flow', label: 'Data Flow', icon: Workflow }
    ]
  }
];

// Bottom section - always visible
const bottomItems: NavItem[] = [
  { id: 'settings-page', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help & Docs', icon: HelpCircle }
];

export function AppSidebar({ 
  currentView, 
  onViewChange, 
  isCollapsed, 
  onToggleCollapse,
  isMobile = false,
  onNavigateHome,
  onNavigateAnalyzers,
  onNavigateBenchmarks,
  onNavigateSettings
}: AppSidebarProps) {
  const { isSimpleMode } = useExperienceMode();
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['home', 'analysis']);
  
  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const isItemActive = (itemId: View) => currentView === itemId;
  
  const getGroupOfActiveItem = () => {
    for (const group of navigationGroups) {
      if (group.items.some(item => item.id === currentView)) {
        return group.id;
      }
    }
    return null;
  };

  // Auto-expand group containing active item
  useEffect(() => {
    const activeGroup = getGroupOfActiveItem();
    if (activeGroup && !expandedGroups.includes(activeGroup)) {
      setExpandedGroups(prev => [...prev, activeGroup]);
    }
  }, [currentView, expandedGroups]);

  // Filter navigation groups based on experience mode
  const filteredNavigationGroups = navigationGroups.map(group => ({
    ...group,
    items: group.items.filter(item => {
      if (isSimpleMode && item.id === 'advanced-viz') {
        return false; // Hide Advanced Visualizations in simple mode
      }
      return true;
    })
  })).filter(group => group.items.length > 0);

  if (isCollapsed && !isMobile) {
    return (
      <div className="w-16 bg-card border-r h-full flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex justify-center">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-primary-foreground" />
          </div>
        </div>

        {/* Collapsed view - show only icons */}
        <div className="flex-1 py-4">
          {filteredNavigationGroups.map(group => (
            <Tooltip key={group.id}>
              <TooltipTrigger asChild>
                <button
                  className="w-full p-3 hover:bg-muted flex justify-center"
                  onClick={() => {
                    // Expand sidebar and show group
                    onToggleCollapse();
                    toggleGroup(group.id);
                  }}
                >
                  <group.icon className="h-5 w-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                {group.label}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t py-4">
          {bottomItems.map(item => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <button
                  className={cn(
                    "w-full p-3 hover:bg-muted flex justify-center",
                    isItemActive(item.id) && "bg-muted text-primary"
                  )}
                  onClick={() => onViewChange(item.id)}
                >
                  <item.icon className="h-5 w-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                {item.label}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "w-64 bg-card border-r flex flex-col",
      isMobile ? "h-full" : "h-screen"
    )}>
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-medium text-base">CodeLens</h2>
            <p className="text-xs text-muted-foreground">AI Evaluation Platform</p>
          </div>
        </div>
      </div>

      {/* Scrollable Groups */}
      <div className="flex-1 py-2">
        {filteredNavigationGroups.map(group => {
          const isExpanded = expandedGroups.includes(group.id);
          const hasActiveItem = group.items.some(item => item.id === currentView);
          
          return (
            <div key={group.id} className="mb-1">
              {/* Group Header */}
              <button
                onClick={() => toggleGroup(group.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-4 py-2 hover:bg-muted text-sm font-medium",
                  hasActiveItem && "text-primary"
                )}
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <group.icon className="h-4 w-4" />
                <span className="flex-1 text-left">{group.label}</span>
              </button>

              {/* Group Items */}
              {isExpanded && (
                <div className="ml-6">
                  {group.items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => onViewChange(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted",
                        isItemActive(item.id) && "bg-muted text-primary font-medium"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <span className="text-xs bg-muted px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="border-t py-2">
        {bottomItems.map(item => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted",
              isItemActive(item.id) && "bg-muted text-primary font-medium"
            )}
          >
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}