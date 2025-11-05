import { LayoutDashboard, Brain, Code, DollarSign, Menu, Layout, Home, RefreshCw as Refresh } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { AppSidebar } from './AppSidebar';

type View = 'overview' | 'task-selector' | 'cost-analysis' | 'analyzer-dashboard' | 'quality-health' | 'style-guide' | 'model-selection' | 'performance-observatory' | 'cost-dashboard' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'unified-dashboard' | 'error-analysis' | 'pattern-intelligence' | 'benchmarks' | 'curation' | 'assessment' | 'code-intelligence' | 'feedback-loop' | 'model-selection-page' | '6d-analysis' | 'code-analysis-panel' | 'pattern-dashboard' | 'benchmark-suite' | 'deep-code-showcase' | 'system-architecture' | 'data-flow' | 'error-boundary-demo' | 'cost-optimization' | 'settings' | 'help';

interface MobileNavigationProps {
  currentView: View;
  onViewChange: (view: View) => void;
  onMenuOpen?: () => void;
}

export function MobileNavigation({ currentView, onViewChange, onMenuOpen }: MobileNavigationProps) {
  const bottomTabs = [
    {
      id: 'overview' as View,
      label: 'Overview',
      icon: LayoutDashboard
    },
    {
      id: 'unified-dashboard' as View,
      label: 'Unified',
      icon: Layout
    },
    {
      id: 'task-selector' as View,
      label: 'Tasks',
      icon: Code
    },
    {
      id: 'cost-analysis' as View,
      label: 'Costs',
      icon: DollarSign
    }
  ];

  return (
    <div className="md:hidden">
      {/* Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-40">
        <div className="flex items-center h-14">
          {/* Main tabs */}
          <div className="flex-1 flex">
            {bottomTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentView === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onViewChange(tab.id)}
                  className={`flex-1 flex flex-col items-center justify-center h-14 px-2 transition-colors ${
                    isActive 
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5 mb-0.5" />
                  <span className="text-xs font-medium leading-none">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
          
          {/* More menu */}
          <div className="w-16 flex justify-center">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="flex flex-col items-center justify-center h-14 px-2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={onMenuOpen}
                >
                  <Menu className="h-5 w-5 mb-0.5" />
                  <span className="text-xs font-medium leading-none">
                    More
                  </span>
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <AppSidebar
                  currentView={currentView}
                  onViewChange={onViewChange}
                  isCollapsed={false}
                  onToggleCollapse={() => {}}
                  isMobile={true}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      
      {/* Bottom padding to account for fixed tab bar */}
      <div className="h-14" />
    </div>
  );
}

// Mobile Header Component
interface MobileHeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  onMenuClick?: () => void;
  onNavigateHome?: () => void;
  onRefreshData?: () => void;
}

export function MobileHeader({ title, showBack, onBack, onMenuClick, onNavigateHome, onRefreshData }: MobileHeaderProps) {
  return (
    <div className="md:hidden sticky top-0 bg-background border-b border-border z-30">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-3">
          {showBack && onBack && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="h-8 w-8"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
          )}
          <h1 className="text-base font-medium text-foreground">
            {title}
          </h1>
        </div>
        
        {onMenuClick && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="h-8 w-8"
          >
            <Menu className="h-4 w-4" />
          </Button>
        )}
        
        {onNavigateHome && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onNavigateHome}
            className="h-8 w-8"
          >
            <Home className="h-4 w-4" />
          </Button>
        )}
        
        {onRefreshData && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onRefreshData}
            className="h-8 w-8"
          >
            <Refresh className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}