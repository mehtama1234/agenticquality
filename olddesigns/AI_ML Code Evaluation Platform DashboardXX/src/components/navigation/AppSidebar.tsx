import { useState, useEffect, useRef } from 'react';
import { 
  ChevronDown, 
  ChevronRight,
  Home,
  Code,
  BarChart,
  Shield,
  DollarSign,
  Cog,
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
  BarChart3,
  FileCheck2,
  Layout,
  X,
  GitCompare
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { cn } from '../ui/utils';
import { useExperienceMode } from '../common/useExperienceMode';

type View = 'overview' | 'unified-dashboard' | 'task-selector' | '6d-analysis' | 'pattern-intelligence' | 'model-intelligence' | 'model-selection-hub' | 'model-selection-page' | 'cost-analysis' | 'error-analysis' | 'performance-monitor' | 'cost-optimization' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'pipeline-showcase' | 'deep-code-showcase' | 'failure-analysis' | 'model-gps' | 'performance-observatory' | 'settings' | 'settings-page' | 'help' | 'notification-demo' | 'analyzer-dashboard' | 'pattern-dashboard' | 'developer-productivity' | 'curation-pipeline' | 'predictive-quality' | 'benchmark-suite' | 'code-intelligence' | 'pattern-learning' | 'feedback-loop' | 'system-architecture' | 'analyzer-categories' | 'data-flow' | 'code-analysis-panel' | 'error-boundary-demo' | 'cost-dashboard' | 'model-selection';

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
  shortcut?: string;
  aliases?: string[]; // Search aliases
  path?: string; // Route path for search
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
      { 
        id: 'overview', 
        label: 'Dashboard', 
        icon: Home, 
        aliases: ['home', 'main', 'dashboard', 'overview'],
        path: '/overview'
      },
      { 
        id: 'unified-dashboard', 
        label: 'Unified View', 
        icon: Layout, 
        badge: 'NEW',
        aliases: ['unified', 'all', 'systems', 'combined'],
        path: '/unified'
      },
      { 
        id: 'task-selector', 
        label: 'Quick Start', 
        icon: Target,
        aliases: ['tasks', 'start', 'begin', 'new', 'create'],
        path: '/tasks'
      }
    ]
  },
  {
    id: 'analysis',
    label: 'Analysis',
    icon: Code,
    items: [
      { 
        id: 'question-explorer', 
        label: 'Ask Questions', 
        icon: Search,
        aliases: ['questions', 'ask', 'query', 'search'],
        path: '/questions'
      },
      { 
        id: '6d-analysis', 
        label: '6D Analysis', 
        icon: Hexagon,
        aliases: ['6d', 'dimensions', 'hexagon', 'quality'],
        path: '/6d'
      },
      { 
        id: 'analyzer-dashboard', 
        label: 'Analyzers', 
        icon: Code2, 
        badge: '22',
        aliases: ['analyzers', 'tools', 'code', 'analysis'],
        path: '/analyzers'
      },
      { 
        id: 'code-analysis-panel', 
        label: 'CodeLens Panel', 
        icon: FileCheck2, 
        badge: 'NEW',
        aliases: ['codelens', 'panel', 'lens', 'inspect'],
        path: '/codelens'
      },
      { 
        id: 'pattern-dashboard', 
        label: 'Patterns', 
        icon: Grid3X3,
        aliases: ['patterns', 'grid', 'templates'],
        path: '/patterns'
      },
      { 
        id: 'benchmark-suite', 
        label: 'Benchmarks', 
        icon: Activity,
        aliases: ['benchmarks', 'tests', 'performance', 'metrics'],
        path: '/benchmarks'
      }
    ]
  },
  {
    id: 'intelligence',
    label: 'AI & Models',
    icon: Brain,
    items: [
      { 
        id: 'model-selection-page', 
        label: 'Model Selection', 
        icon: Shield,
        aliases: ['models', 'selection', 'choose', 'ai'],
        path: '/models'
      },
      { 
        id: 'model-selection', 
        label: 'Model Marketplace', 
        icon: Grid3X3,
        badge: 'NEW',
        shortcut: 'Shift+V',
        aliases: ['marketplace', 'compare', 'select', 'choose models'],
        path: '/model-selection'
      },
      { 
        id: 'model-intelligence', 
        label: 'Model Performance', 
        icon: TrendingUp,
        aliases: ['performance', 'intelligence', 'stats', 'compare'],
        path: '/model-performance'
      },
      { 
        id: 'pattern-intelligence', 
        label: 'Pattern Learning', 
        icon: Brain,
        aliases: ['learning', 'ai patterns', 'smart'],
        path: '/pattern-learning'
      },
      { 
        id: 'predictive-quality', 
        label: 'Quality Prediction', 
        icon: Award,
        aliases: ['prediction', 'quality', 'forecast', 'predict'],
        path: '/quality'
      }
    ]
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: BarChart,
    items: [
      { 
        id: 'performance-monitor', 
        label: 'Performance', 
        icon: Activity,
        aliases: ['monitoring', 'perf', 'speed', 'metrics'],
        path: '/performance'
      },
      { 
        id: 'error-analysis', 
        label: 'Error Tracking', 
        icon: AlertTriangle,
        aliases: ['errors', 'issues', 'bugs', 'problems'],
        path: '/errors'
      },
      { 
        id: 'developer-productivity', 
        label: 'Productivity', 
        icon: TrendingUp,
        aliases: ['productivity', 'dev', 'efficiency', 'developer'],
        path: '/productivity'
      },
      { 
        id: 'reality-check', 
        label: 'Code Reality Check', 
        icon: AlertCircle,
        aliases: ['reality', 'check', 'validation', 'verify', 'code reality'],
        path: '/reality'
      }
    ]
  },
  {
    id: 'optimization',
    label: 'Optimization',
    icon: DollarSign,
    items: [
      { 
        id: 'cost-analysis', 
        label: 'Cost Analysis', 
        icon: DollarSign,
        aliases: ['costs', 'money', 'budget', 'expenses'],
        path: '/costs'
      },
      { 
        id: 'cost-dashboard', 
        label: 'Cost Dashboard', 
        icon: BarChart3,
        badge: 'NEW',
        aliases: ['cost dashboard', 'spending', 'budget dashboard', 'financial'],
        path: '/cost-dashboard'
      },
      { 
        id: 'cost-optimization', 
        label: 'Cost Optimizer', 
        icon: TrendingUp,
        aliases: ['optimizer', 'savings', 'reduce costs'],
        path: '/optimize'
      },
      { 
        id: 'curation-pipeline', 
        label: 'Data Curation', 
        icon: Database,
        aliases: ['curation', 'data', 'pipeline', 'clean'],
        path: '/curation'
      },
      { 
        id: 'feedback-loop', 
        label: 'Feedback Loop', 
        icon: RefreshCw,
        aliases: ['feedback', 'loop', 'cycle', 'improve'],
        path: '/feedback'
      }
    ]
  },
  {
    id: 'advanced',
    label: 'Advanced',
    icon: Layers,
    items: [
      { 
        id: 'deep-code-showcase', 
        label: 'Deep Analysis', 
        icon: Code,
        aliases: ['deep', 'advanced', 'detailed', 'thorough'],
        path: '/deep-analysis'
      },
      { 
        id: 'advanced-viz', 
        label: 'Visualizations', 
        icon: BarChart,
        aliases: ['charts', 'graphs', 'visual', 'viz'],
        path: '/visualizations'
      },
      { 
        id: 'system-architecture', 
        label: 'Architecture', 
        icon: Layers,
        aliases: ['architecture', 'system', 'structure', 'design'],
        path: '/architecture'
      },
      { 
        id: 'data-flow', 
        label: 'Data Flow', 
        icon: Workflow,
        aliases: ['flow', 'workflow', 'process', 'stream'],
        path: '/data-flow'
      },
      { 
        id: 'error-boundary-demo', 
        label: 'Error Boundaries', 
        icon: Shield,
        aliases: ['errors', 'boundaries', 'safety', 'demo', 'testing'],
        path: '/error-demo'
      }
    ]
  }
];

// Bottom section - always visible
const bottomItems: NavItem[] = [
  { 
    id: 'settings-page', 
    label: 'Settings', 
    icon: Cog,
    aliases: ['settings', 'config', 'preferences'],
    path: '/settings'
  },
  { 
    id: 'help', 
    label: 'Help & Docs', 
    icon: HelpCircle,
    aliases: ['help', 'docs', 'documentation', 'support'],
    path: '/help'
  }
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
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  // Filter navigation groups based on experience mode (MOVED UP BEFORE searchItems)
  const filteredNavigationGroups = navigationGroups.map(group => ({
    ...group,
    items: group.items.filter(item => {
      if (isSimpleMode && item.id === 'advanced-viz') {
        return false; // Hide Advanced Visualizations in simple mode
      }
      return true;
    })
  })).filter(group => group.items.length > 0);
  
  // Fuzzy search function
  const fuzzyMatch = (pattern: string, text: string): number => {
    if (!pattern.trim()) return 1;
    
    const cleanPattern = pattern.toLowerCase().trim();
    const cleanText = text.toLowerCase();
    
    // Exact match gets highest score
    if (cleanText.includes(cleanPattern)) {
      return 2;
    }
    
    // Character-by-character fuzzy matching
    let score = 0;
    let patternIndex = 0;
    
    for (let i = 0; i < cleanText.length && patternIndex < cleanPattern.length; i++) {
      if (cleanText[i] === cleanPattern[patternIndex]) {
        score += 1;
        patternIndex++;
        
        // Bonus for consecutive matches
        if (i > 0 && cleanText[i - 1] === cleanPattern[patternIndex - 2]) {
          score += 0.5;
        }
        
        // Bonus for word boundary matches
        if (i === 0 || cleanText[i - 1] === ' ' || cleanText[i - 1] === '-') {
          score += 1;
        }
      }
    }
    
    // Only return score if all pattern characters were found
    return patternIndex === cleanPattern.length ? score / cleanText.length : 0;
  };
  
  // Search items function
  const searchItems = (query: string) => {
    if (!query.trim()) return { groups: filteredNavigationGroups, bottom: bottomItems };
    
    const allItems = [
      ...filteredNavigationGroups.flatMap(group => 
        group.items.map(item => ({ ...item, groupId: group.id, groupLabel: group.label }))
      ),
      ...bottomItems.map(item => ({ ...item, groupId: 'bottom', groupLabel: 'Settings' }))
    ];
    
    const searchResults = allItems
      .map(item => {
        const searchText = [
          item.label,
          item.path || '',
          ...(item.aliases || [])
        ].join(' ');
        
        return {
          ...item,
          score: fuzzyMatch(query, searchText)
        };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score);
    
    // Group results by their original groups
    const groupedResults: Record<string, any[]> = {};
    searchResults.forEach(item => {
      if (!groupedResults[item.groupId]) {
        groupedResults[item.groupId] = [];
      }
      groupedResults[item.groupId].push(item);
    });
    
    // Create filtered groups
    const filteredGroups = filteredNavigationGroups
      .map(group => ({
        ...group,
        items: groupedResults[group.id] || []
      }))
      .filter(group => group.items.length > 0);
    
    const filteredBottomItems = groupedResults['bottom'] || [];
    
    return { groups: filteredGroups, bottom: filteredBottomItems };
  };
  
  // Get search results
  const { groups: searchGroups, bottom: searchBottomItems } = searchItems(searchQuery);
  
  // Auto-expand groups that contain search results
  useEffect(() => {
    if (searchQuery.trim()) {
      const groupsWithResults = searchGroups.map(group => group.id);
      setExpandedGroups(prev => [...new Set([...prev, ...groupsWithResults])]);
    }
  }, [searchQuery, searchGroups]);
  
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

  // Highlight matching text
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-primary/20 text-primary rounded px-0.5">
          {part}
        </mark>
      ) : part
    );
  };
  
  // Global keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle shortcuts when sidebar is expanded and not mobile
      if (isCollapsed || isMobile) return;
      
      // Cmd/Ctrl + K to focus search (only if we're not in the sidebar search already)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k' && !isSearchFocused) {
        // Check if the target is within the sidebar
        const target = e.target as HTMLElement;
        const sidebar = document.querySelector('[aria-label="Main navigation"]');
        if (sidebar && sidebar.contains(target)) {
          e.preventDefault();
          e.stopPropagation();
          searchInputRef.current?.focus();
          setIsSearchFocused(true);
        }
      }
      
      // Escape to clear search (only when search is focused)
      if (e.key === 'Escape' && isSearchFocused) {
        e.stopPropagation();
        setSearchQuery('');
        searchInputRef.current?.blur();
        setIsSearchFocused(false);
      }
    };
    
    document.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => document.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [isCollapsed, isSearchFocused, isMobile]);
  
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

      {/* Search Bar */}
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={searchInputRef}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search navigation..."
            className="w-full pl-10 pr-16 text-sm"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            title="Search navigation items (Click or focus sidebar and press Cmd/Ctrl + K)"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {searchQuery && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    className="h-6 w-6 p-0 hover:bg-muted"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Clear search
                </TooltipContent>
              </Tooltip>
            )}
            {!searchQuery && !isSearchFocused && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground hidden sm:inline-flex">
                    ⌘K
                  </kbd>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  Focus sidebar search
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
        {searchQuery && (
          <div className="mt-2 text-xs text-muted-foreground">
            {searchGroups.reduce((total, group) => total + group.items.length, 0) + searchBottomItems.length} results
          </div>
        )}
      </div>

      {/* Scrollable Groups */}
      <div className="flex-1 py-2">
        {searchQuery && searchGroups.length === 0 && searchBottomItems.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No results found</p>
            <p className="text-xs mt-1">Try different keywords</p>
          </div>
        ) : (
          <>
            {searchGroups.map(group => {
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
                    <span className="flex-1 text-left">{highlightMatch(group.label, searchQuery)}</span>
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
                          <span className="flex-1 text-left">{highlightMatch(item.label, searchQuery)}</span>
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
          </>
        )}
      </div>

      {/* Bottom Section */}
      <div className="border-t py-2">
        {searchBottomItems.map(item => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted",
              isItemActive(item.id) && "bg-muted text-primary font-medium"
            )}
          >
            <item.icon className="h-4 w-4" />
            <span>{highlightMatch(item.label, searchQuery)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}