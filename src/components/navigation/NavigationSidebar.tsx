import {
  MessageSquare,
  GitBranch,
  Cpu,
  Shield,
  MonitorSpeaker,
  FlaskConical,
  Settings,
  User,
  ChevronLeft,
  Bot,
  Users,
  Database,
  Tag,
  Brain,
  BarChart3,
  Network,
  Sparkles,
  FileText,
  TrendingUp,
  Play,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Palette,
  Layers,
  Video
} from 'lucide-react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { UserRole, ActiveRoute } from '../../App';
import { useState } from 'react';
import { cn } from '../../lib/utils';

interface NavigationSidebarProps {
  isOpen: boolean;
  currentRoute: ActiveRoute;
  userRole: UserRole;
  onRouteChange: (route: ActiveRoute) => void;
  onRoleChange: (role: UserRole) => void;
  onToggle: () => void;
}

interface NavItem {
  route: ActiveRoute;
  label: string;
  icon: typeof MessageSquare;
  badge?: string;
  roles: UserRole[];
  description: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

// Organized navigation sections
const navSections: NavSection[] = [
  {
    title: 'DISCOVER',
    items: [
      {
        route: 'discover',
        label: 'Platform Overview',
        icon: MessageSquare,
        roles: ['NAIVE_USER', 'ADMIN'],
        description: 'Explore platform capabilities'
      }
    ]
  },
  {
    title: 'BUILD',
    items: [
      {
        route: 'guidelines',
        label: 'Guidelines Intelligence Center',
        icon: FileText,
        badge: 'START',
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Transform guidelines into intelligent quality workflows'
      },
      {
        route: 'generate',
        label: 'Create AI Agents',
        icon: Bot,
        roles: ['NAIVE_USER', 'ADMIN'],
        description: 'Build or select AI agents'
      },
      {
        route: 'workflow',
        label: 'Design Workflow',
        icon: GitBranch,
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Visual workflow builder'
      },
      {
        route: 'agent-creation',
        label: 'Agent Factory',
        icon: Sparkles,
        badge: 'LIVE',
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Live agent development'
      },
      {
        route: 'test',
        label: 'Test & Validate',
        icon: FlaskConical,
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Test agents and workflows'
      },
      {
        route: 'shadcn-mcp',
        label: 'Shadcn MCP Demo',
        icon: Palette,
        badge: 'NEW',
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Live component registry integration'
      },
      {
        route: 'client-data-demo',
        label: 'Client Data Container',
        icon: Layers,
        badge: 'DEMO',
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Centralized demo data management system'
      }
    ]
  },
  {
    title: 'OPERATE',
    items: [
      {
        route: 'annotation-projects',
        label: 'Annotation Queue',
        icon: Tag,
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Process annotation tasks'
      },
      {
        route: 'video-annotation',
        label: 'Video Annotation',
        icon: Video,
        badge: 'NEW',
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Real video annotation with bounding boxes'
      },
      {
        route: 'control',
        label: 'Human Control',
        icon: MonitorSpeaker,
        badge: '3',
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Monitor and intervene'
      },
      {
        route: 'review',
        label: 'Quality Review',
        icon: Shield,
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Review and validate quality'
      },
      {
        route: 'collab-demo',
        label: 'Collaboration',
        icon: Users,
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Team collaboration features'
      }
    ]
  },
  {
    title: 'ANALYZE',
    items: [
      {
        route: 'results',
        label: 'Results Dashboard',
        icon: BarChart3,
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'View results and ROI'
      },
      {
        route: 'quality-dashboard',
        label: 'Quality Metrics',
        icon: TrendingUp,
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Quality metrics and analysis'
      },
      {
        route: 'intuitive-eval',
        label: 'Evaluation Center',
        icon: BarChart3,
        badge: 'NEW',
        roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Intuitive evaluation dashboard'
      },
      {
        route: 'chain-of-thought',
        label: 'Decision Insights',
        icon: Brain,
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'AI reasoning visualization'
      }
    ]
  },
  {
    title: 'ADVANCED',
    items: [
      {
        route: 'knowledge-graphs',
        label: 'Knowledge Graphs',
        icon: Database,
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Manage knowledge graphs'
      },
      {
        route: 'rlhf-feedback',
        label: 'RLHF Training',
        icon: Network,
        badge: 'AI',
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'Human feedback for AI'
      },
      {
        route: 'live-development',
        label: 'Meta-Agents',
        icon: Cpu,
        roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
        description: 'AI creating AI agents'
      }
    ]
  }
];

const roleLabels: Record<UserRole, string> = {
  NAIVE_USER: 'Business User',
  TECHNICAL_REVIEWER: 'Technical Reviewer',
  ADMIN: 'Administrator'
};

const roleColors: Record<UserRole, string> = {
  NAIVE_USER: 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
  TECHNICAL_REVIEWER: 'bg-purple-500/10 text-purple-700 dark:text-purple-300',
  ADMIN: 'bg-red-500/10 text-red-700 dark:text-red-300'
};

export function NavigationSidebar({
  isOpen,
  currentRoute,
  userRole,
  onRouteChange,
  onRoleChange,
  onToggle
}: NavigationSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['BUILD', 'OPERATE']);

  const toggleSection = (title: string) => {
    setExpandedSections(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  // Flatten all items for collapsed sidebar
  const allItems = navSections.flatMap(section => section.items);

  if (!isOpen) {
    return (
      <div className="w-16 bg-sidebar border-r border-sidebar-border backdrop-blur-xl">
        <div className="p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="w-8 h-8 p-0"
          >
            <Cpu className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="space-y-2 px-2">
          {allItems
            .filter(item => item.roles.includes(userRole))
            .slice(0, 8) // Show first 8 items in collapsed view
            .map((item) => (
              <Button
                key={item.route}
                variant={currentRoute === item.route ? "default" : "ghost"}
                size="sm"
                onClick={() => onRouteChange(item.route)}
                className="w-full h-10 p-0 relative"
                title={item.label}
              >
                <item.icon className="h-4 w-4" />
                {item.badge && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border backdrop-blur-xl flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-sidebar-primary" />
            <span className="font-semibold">Agentic Quality</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Role Selector */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-muted-foreground">Active Role</div>
          <select 
            value={userRole}
            onChange={(e) => onRoleChange(e.target.value as UserRole)}
            className="w-full px-3 py-1.5 text-sm bg-sidebar-accent rounded-md border border-sidebar-border focus:outline-none focus:ring-2 focus:ring-sidebar-ring"
          >
            {Object.entries(roleLabels).map(([role, label]) => (
              <option key={role} value={role}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {navSections.map((section) => {
            const visibleItems = section.items.filter(item => 
              item.roles.includes(userRole)
            );

            if (visibleItems.length === 0) return null;

            const isExpanded = expandedSections.includes(section.title);

            return (
              <div key={section.title} className="mb-4">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>{section.title}</span>
                  {isExpanded ? (
                    <ChevronDown className="h-3 w-3" />
                  ) : (
                    <ChevronRight className="h-3 w-3" />
                  )}
                </button>

                {/* Section Items */}
                {isExpanded && (
                  <div className="mt-1 space-y-1">
                    {visibleItems.map((item) => (
                      <Button
                        key={item.route}
                        variant={currentRoute === item.route ? "secondary" : "ghost"}
                        size="sm"
                        onClick={() => onRouteChange(item.route)}
                        className={cn(
                          "w-full justify-start px-3 h-9 font-normal",
                          currentRoute === item.route && "bg-sidebar-accent"
                        )}
                      >
                        <item.icon className="mr-2 h-4 w-4 flex-shrink-0" />
                        <span className="flex-1 text-left truncate">{item.label}</span>
                        {item.badge && (
                          <Badge 
                            variant={item.badge === 'START' ? "default" : "secondary"}
                            className="ml-1 h-5 px-1 text-[10px]"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className={roleColors[userRole]}>
              {userRole === 'ADMIN' ? 'A' : userRole === 'TECHNICAL_REVIEWER' ? 'T' : 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">John Doe</div>
            <div className="text-xs text-muted-foreground truncate">
              {roleLabels[userRole]}
            </div>
          </div>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}