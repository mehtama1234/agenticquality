import { Search, Bell, Menu, Users, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { UserRole, ActiveRoute } from '../../App';
import { ProgressTracker } from './ProgressTracker';

interface TopHeaderProps {
  currentRoute: ActiveRoute;
  userRole: UserRole;
  onToggleSidebar: () => void;
}

const routeTitles: Record<ActiveRoute, { title: string; subtitle: string }> = {
  discover: {
    title: 'Problem Discovery',
    subtitle: 'Describe your business challenge and requirements'
  },
  workflow: {
    title: 'Workflow Designer',
    subtitle: 'Design and visualize your AI agent workflow'
  },
  generate: {
    title: 'Agent Generation',
    subtitle: 'Watch your AI agent come to life'
  },
  review: {
    title: 'Technical Review',
    subtitle: 'Ensure quality, security, and performance standards'
  },
  control: {
    title: 'Human Control Dashboard',
    subtitle: 'Monitor and control AI agent operations'
  },
  test: {
    title: 'Agent Testing',
    subtitle: 'Validate agent behavior and performance'
  },
  'collab-demo': {
    title: 'Collaboration Demo',
    subtitle: 'Experience real-time collaboration features'
  }
};

export function TopHeader({ currentRoute, userRole, onToggleSidebar }: TopHeaderProps) {
  const currentPage = routeTitles[currentRoute] || {
    title: 'AI Agent Factory',
    subtitle: 'Building intelligent automation solutions'
  };

  return (
    <header className="h-16 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="h-full px-6 flex items-center gap-4">
        {/* Mobile Menu Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleSidebar}
          className="md:hidden h-8 w-8 p-0"
        >
          <Menu className="h-4 w-4" />
        </Button>

        {/* Page Title */}
        <div className="flex-1">
          <h1 className="font-semibold text-foreground">{currentPage.title}</h1>
          <p className="text-sm text-muted-foreground">{currentPage.subtitle}</p>
        </div>
        
        {/* Progress Tracker */}
        <ProgressTracker />

        {/* Global Search */}
        <div className="hidden md:flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search agents, workflows..."
              className="pl-10 w-64 bg-input-background border-border"
            />
          </div>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Collaboration Indicators */}
        <div className="flex items-center gap-3">
          {/* Active Users */}
          <div className="hidden md:flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-300">
              4 online
            </Badge>
          </div>

          {/* System Performance */}
          <div className="hidden lg:flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-500" />
            <span className="text-sm text-muted-foreground">98% uptime</span>
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative h-8 w-8 p-0">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500">
              3
            </Badge>
          </Button>
        </div>
      </div>
    </header>
  );
}