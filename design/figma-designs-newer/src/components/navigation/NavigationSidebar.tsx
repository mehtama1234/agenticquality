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
  Network
} from 'lucide-react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { UserRole, ActiveRoute } from '../../App';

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

const navItems: NavItem[] = [
  {
    route: 'discover',
    label: 'Problem Discovery',
    icon: MessageSquare,
    roles: ['NAIVE_USER', 'ADMIN'],
    description: 'Describe your business challenge'
  },
  {
    route: 'workflow',
    label: 'Workflow Design',
    icon: GitBranch,
    roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Visual workflow builder'
  },
  {
    route: 'generate',
    label: 'Agent Generation',
    icon: Bot,
    roles: ['NAIVE_USER', 'ADMIN'],
    description: 'AI agent creation process'
  },
  {
    route: 'review',
    label: 'Technical Review',
    icon: Shield,
    badge: '3',
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Code quality & security review'
  },
  {
    route: 'control',
    label: 'Human Control',
    icon: MonitorSpeaker,
    badge: '!',
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Agent monitoring & intervention'
  },
  {
    route: 'test',
    label: 'Testing',
    icon: FlaskConical,
    roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Agent testing & validation'
  },
  {
    route: 'knowledge-graphs',
    label: 'Knowledge Graphs',
    icon: Database,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Manage knowledge graphs and ontologies'
  },
  {
    route: 'annotation-projects',
    label: 'Multi-Modal Annotation',
    icon: Tag,
    roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Annotate text, image, audio, and video'
  },
  {
    route: 'rlhf-feedback',
    label: 'RLHF Feedback',
    icon: Brain,
    badge: 'AI',
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Human feedback for model improvement'
  },
  {
    route: 'quality-dashboard',
    label: 'Quality Dashboard',
    icon: BarChart3,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Quality metrics and analysis'
  },
  {
    route: 'chain-of-thought',
    label: 'Chain-of-Thought',
    icon: Network,
    roles: ['TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Reasoning process visualization'
  },
  {
    route: 'collab-demo',
    label: 'Collaboration Demo',
    icon: Users,
    badge: 'DEMO',
    roles: ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'],
    description: 'Real-time collaboration features'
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
          {navItems
            .filter(item => item.roles.includes(userRole))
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
    <div className="w-80 bg-sidebar/95 border-r border-sidebar-border backdrop-blur-xl">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Cpu className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-sidebar-foreground">AI Agent Factory</h1>
              <p className="text-xs text-sidebar-foreground/60">Transform ideas into agents</p>
            </div>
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
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sidebar-foreground truncate">Alex Johnson</p>
            <Badge 
              variant="secondary" 
              className={`text-xs ${roleColors[userRole]}`}
            >
              {roleLabels[userRole]}
            </Badge>
          </div>
        </div>
        
        {/* Role Switcher (for demo purposes) */}
        <div className="mt-3 grid grid-cols-3 gap-1">
          {(['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'] as UserRole[]).map((role) => (
            <Button
              key={role}
              variant={userRole === role ? "default" : "ghost"}
              size="sm"
              onClick={() => onRoleChange(role)}
              className="text-xs h-7"
            >
              {role === 'NAIVE_USER' ? 'User' : role === 'TECHNICAL_REVIEWER' ? 'Tech' : 'Admin'}
            </Button>
          ))}
        </div>
      </div>

      {/* Navigation Items */}
      <div className="p-4 space-y-2">
        <h2 className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider mb-3">
          Navigation
        </h2>
        
        {navItems
          .filter(item => item.roles.includes(userRole))
          .map((item) => (
            <Button
              key={item.route}
              variant={currentRoute === item.route ? "default" : "ghost"}
              onClick={() => onRouteChange(item.route)}
              className="w-full justify-start h-auto p-3 relative group"
            >
              <div className="flex items-center gap-3 w-full">
                <item.icon className="h-4 w-4 shrink-0" />
                <div className="flex-1 text-left">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-60 group-hover:opacity-80">
                    {item.description}
                  </div>
                </div>
                {item.badge && (
                  <Badge 
                    variant={item.badge === '!' ? "destructive" : "secondary"}
                    className="ml-auto h-5 px-1.5 text-xs"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
            </Button>
          ))}
      </div>

      <Separator className="mx-4" />

      {/* Quick Actions */}
      <div className="p-4 space-y-2">
        <h2 className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider mb-3">
          Quick Actions
        </h2>
        
        <Button variant="ghost" className="w-full justify-start" size="sm">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </Button>
      </div>

      {/* System Status */}
      <div className="mt-auto p-4 border-t border-sidebar-border">
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-700 dark:text-green-300">System Online</span>
          </div>
          <p className="text-xs text-green-600/80 dark:text-green-400/80 mt-1">
            All services operational
          </p>
        </div>
      </div>
    </div>
  );
}