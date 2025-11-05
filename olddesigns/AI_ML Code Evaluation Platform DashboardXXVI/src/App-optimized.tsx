import { useState, useEffect, Suspense, lazy, useCallback, useMemo } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { 
  OfflineState, 
  MaintenanceMode
} from './components/common/LoadingStates';
import { SkipLink, ScreenReaderOnly, LiveRegion } from './components/common/AccessibilityHelpers';
import { useDebounce } from './components/common/PerformanceOptimizations';
import { usePerformanceMonitor } from './src/lib/performance';
import { useMemoryMonitor, useAggressiveCleanup } from './components/common/MemoryManager';
import { ExperienceModeProvider } from './components/common/useExperienceMode';
import { ModeToggle } from './components/common/ModeToggle';
import { AppSidebar } from './components/navigation/AppSidebar';
import { NotificationProvider } from './components/notifications/NotificationContext';
import NotificationBanner from './components/notifications/NotificationBanner';
import NotificationCenter from './components/notifications/NotificationCenter';
import { CommandPalette } from './components/common/CommandPalette';
import { OnboardingFlow, useOnboarding } from './components/onboarding/OnboardingFlow';
import { QuickStartGuide } from './components/onboarding/QuickStartGuide';
import { MobileNavigation, MobileHeader } from './components/navigation/MobileNavigation';
import { Button } from './components/ui/button';
import { TooltipProvider } from './components/ui/tooltip';
import { MoonIcon, SunIcon, MenuIcon, Search, WifiOff, Star, ArrowRight } from 'lucide-react';

// Core components - only load the essential ones
const Dashboard = lazy(() => import('./components/dashboard/Dashboard'));
const TaskSelector = lazy(() => import('./components/analysis/TaskSelector'));
const StyleGuide = lazy(() => import('./src/pages/StyleGuide'));

// Performance Dashboard for monitoring memory
const PerformanceDashboard = lazy(() => import('./components/common/PerformanceDashboard'));

// Fallback component for missing pages
const FallbackComponent = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center space-y-4">
      <h2 className="text-lg font-medium text-foreground">{name}</h2>
      <p className="text-sm text-muted-foreground">This feature is coming soon!</p>
    </div>
  </div>
);

// Dynamic component loader to prevent loading all components at once
const DynamicComponentLoader = ({ viewName }: { viewName: string }) => {
  const [Component, setComponent] = useState<React.ComponentType<any> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadComponent = async () => {
      try {
        setLoading(true);
        setError(null);

        let componentPromise;
        
        // Only load the component when actually needed
        switch (viewName) {
          case 'unified-dashboard':
            componentPromise = import('./components/dashboard/UnifiedDashboard');
            break;
          case 'deep-code-showcase':
            componentPromise = import('./components/analysis/DeepCodeShowcase');
            break;
          case 'failure-analysis':
            componentPromise = import('./components/analysis/FailureAnalysisSystem');
            break;
          case 'analyzer-dashboard':
            componentPromise = import('./src/components/analyzers/AnalyzerDashboard');
            break;
          case 'pattern-dashboard':
            componentPromise = import('./src/components/patterns/PatternDashboard');
            break;
          case 'code-analysis-panel':
            componentPromise = import('./src/components/analyzers/CodeAnalysisPanel');
            break;
          case 'error-boundary-demo':
            componentPromise = import('./components/common/ErrorBoundaryDemo');
            break;
          case 'cost-analysis':
            componentPromise = import('./components/analysis/CostAnalysisPage');
            break;
          case 'error-analysis':
            componentPromise = import('./components/analysis/ErrorAnalysisPage');
            break;
          case 'benchmark-suite':
            componentPromise = import('./src/components/benchmarks/BenchmarkSuite');
            break;
          default:
            if (!cancelled) {
              setComponent(() => () => <FallbackComponent name={viewName} />);
              setLoading(false);
            }
            return;
        }

        const module = await componentPromise;
        if (!cancelled) {
          setComponent(() => module.default);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load component');
          setLoading(false);
        }
      }
    };

    loadComponent();

    return () => {
      cancelled = true;
    };
  }, [viewName]);

  if (loading) {
    return <div className="text-center p-6">Loading {viewName}...</div>;
  }

  if (error) {
    return (
      <div className="text-center p-6">
        <p className="text-destructive mb-2">Failed to load component</p>
        <p className="text-sm text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (!Component) {
    return <FallbackComponent name={viewName} />;
  }

  return <Component />;
};

type View = 'overview' | 'unified-dashboard' | 'task-selector' | 'deep-code-showcase' | 'failure-analysis' | 'analyzer-dashboard' | 'pattern-dashboard' | 'style-guide' | 'code-analysis-panel' | 'error-boundary-demo' | 'performance-dashboard' | 'cost-analysis' | 'error-analysis' | 'benchmark-suite';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showQuickStart, setShowQuickStart] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [liveMessage, setLiveMessage] = useState('');
  
  const { hasCompleted, isLoading } = useOnboarding();
  
  // Memory and performance monitoring
  usePerformanceMonitor('App');
  const { forceCleanup } = useMemoryMonitor('App');
  const { registerTimer, registerInterval, registerEventListener } = useAggressiveCleanup();
  
  // Debounce view changes to prevent rapid switching and memory spikes
  const debouncedView = useDebounce(currentView, 200);

  // Memoized handlers to prevent recreation on every render
  const handleNavigateHome = useCallback(() => {
    setCurrentView('overview');
    setLiveMessage('Navigated to Home');
  }, []);

  const handleNavigateAnalyzers = useCallback(() => {
    setCurrentView('analyzer-dashboard');
    setLiveMessage('Navigated to Analyzers');
  }, []);

  const handleNavigateBenchmarks = useCallback(() => {
    setCurrentView('benchmark-suite');
    setLiveMessage('Navigated to Benchmarks');
  }, []);

  const handleNavigateSettings = useCallback(() => {
    setCurrentView('performance-dashboard'); // Show performance instead
    setLiveMessage('Navigated to Performance');
  }, []);

  const handleCreateProject = useCallback(() => {
    setCurrentView('task-selector');
    setLiveMessage('Starting new project');
  }, []);

  const handleRefreshData = useCallback(() => {
    setLiveMessage('Data refreshed');
    forceCleanup(); // Force memory cleanup on refresh
  }, [forceCleanup]);

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newMode;
    });
  }, []);

  // Initialize app with memory monitoring
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    // Show onboarding for new users
    if (!isLoading && !hasCompleted) {
      setShowOnboarding(true);
    }
  }, [isLoading, hasCompleted]);

  // Network status monitoring with proper cleanup
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setLiveMessage('Connection restored');
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      setLiveMessage('Connection lost. Working offline.');
    };

    const removeOnlineListener = registerEventListener(window, 'online', handleOnline);
    const removeOfflineListener = registerEventListener(window, 'offline', handleOffline);

    return () => {
      removeOnlineListener();
      removeOfflineListener();
    };
  }, [registerEventListener]);

  // Simplified keyboard shortcuts with memory optimization
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }
      
      if (commandPaletteOpen) return;
      
      // Only handle essential shortcuts to reduce memory usage
      if ((e.metaKey || e.ctrlKey)) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setCurrentView('overview');
            break;
          case '2':
            e.preventDefault();
            setCurrentView('task-selector');
            break;
          case 'a':
            e.preventDefault();
            setCurrentView('analyzer-dashboard');
            break;
          case 'm':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('performance-dashboard');
            }
            break;
          case 't':
            e.preventDefault();
            toggleTheme();
            break;
        }
      }
    };

    const removeKeyboardListener = registerEventListener(document, 'keydown', handleKeyDown);
    return removeKeyboardListener;
  }, [commandPaletteOpen, toggleTheme, registerEventListener]);

  // Memory cleanup on view changes
  useEffect(() => {
    // Force garbage collection when switching views (if available)
    if (window.gc) {
      const timeoutId = setTimeout(() => {
        window.gc();
      }, 1000);
      
      return () => clearTimeout(timeoutId);
    }
  }, [currentView]);

  // Periodic memory cleanup
  useEffect(() => {
    const cleanup = () => {
      forceCleanup();
      
      // Clear unused DOM nodes
      const unusedNodes = document.querySelectorAll('.cleanup-candidate');
      unusedNodes.forEach(node => node.remove());
    };

    const intervalId = setInterval(cleanup, 30000); // Every 30 seconds
    registerInterval(intervalId);

    return () => clearInterval(intervalId);
  }, [forceCleanup, registerInterval]);

  // Maintenance mode check
  const isMaintenanceMode = typeof window !== 'undefined' && 
    window.localStorage?.getItem('maintenance_mode') === 'true';

  if (isMaintenanceMode) {
    return <MaintenanceMode />;
  }

  // Memoized view renderer to prevent unnecessary re-renders
  const renderCurrentView = useMemo(() => {
    return () => {
      switch (debouncedView) {
        case 'overview':
          return (
            <ErrorBoundary level="component">
              <Suspense fallback={<div className="text-center p-6">Loading Overview...</div>}>
                <Dashboard />
              </Suspense>
            </ErrorBoundary>
          );
        case 'task-selector':
          return (
            <ErrorBoundary level="component">
              <Suspense fallback={<div className="text-center p-6">Loading Task Selector...</div>}>
                <TaskSelector />
              </Suspense>
            </ErrorBoundary>
          );
        case 'style-guide':
          return (
            <ErrorBoundary level="component">
              <Suspense fallback={<div className="text-center p-6">Loading Style Guide...</div>}>
                <StyleGuide />
              </Suspense>
            </ErrorBoundary>
          );
        case 'performance-dashboard':
          return (
            <ErrorBoundary level="component">
              <Suspense fallback={<div className="text-center p-6">Loading Performance...</div>}>
                <PerformanceDashboard />
              </Suspense>
            </ErrorBoundary>
          );
        default:
          return (
            <ErrorBoundary level="component">
              <Suspense fallback={<div className="text-center p-6">Loading...</div>}>
                <DynamicComponentLoader viewName={debouncedView} />
              </Suspense>
            </ErrorBoundary>
          );
      }
    };
  }, [debouncedView]);

  // Show offline state if not connected
  if (!isOnline) {
    return (
      <TooltipProvider>
        <OfflineState onRetry={() => window.location.reload()} />
        {liveMessage && <LiveRegion message={liveMessage} />}
      </TooltipProvider>
    );
  }

  return (
    <ErrorBoundary level="critical">
      <ExperienceModeProvider>
        <NotificationProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-background">
              <NotificationBanner />
              <SkipLink href="#main-content">Skip to main content</SkipLink>
              <SkipLink href="#sidebar-nav">Skip to navigation</SkipLink>
              
              {liveMessage && <LiveRegion message={liveMessage} />}
              
              {!isOnline && (
                <div className="bg-destructive text-background p-4 text-center text-sm">
                  <WifiOff className="h-4 w-4 inline mr-2" />
                  You're offline. Some features may not work.
                </div>
              )}
              
              <div className="flex">
                <aside 
                  id="sidebar-nav"
                  className={`hidden md:block ${sidebarOpen ? 'w-64' : 'w-16'}`}
                  aria-label="Main navigation"
                >
                  <ErrorBoundary level="component">
                    <AppSidebar 
                      currentView={currentView}
                      onViewChange={setCurrentView}
                      isCollapsed={!sidebarOpen}
                      onToggleCollapse={() => setSidebarOpen(!sidebarOpen)}
                      onNavigateHome={handleNavigateHome}
                      onNavigateAnalyzers={handleNavigateAnalyzers}
                      onNavigateBenchmarks={handleNavigateBenchmarks}
                      onNavigateSettings={handleNavigateSettings}
                    />
                  </ErrorBoundary>
                </aside>

                <div className="flex-1 flex flex-col">
                  <MobileHeader 
                    title={
                      currentView === 'overview' ? 'Dashboard' :
                      currentView === 'task-selector' ? 'Task Selector' :
                      currentView === 'style-guide' ? 'Style Guide' :
                      currentView === 'performance-dashboard' ? 'Performance' :
                      'Loading...'
                    }
                    onNavigateHome={handleNavigateHome}
                    onRefreshData={handleRefreshData}
                  />
                  
                  <header className="hidden md:block border-b bg-card p-6" role="banner">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setSidebarOpen(!sidebarOpen)}
                          className="h-10 w-10"
                        >
                          <MenuIcon className="h-4 w-4" />
                        </Button>
                        <h1 className="text-lg font-medium">
                          {currentView === 'overview' && 'Overview'}
                          {currentView === 'task-selector' && 'Task Selector'}
                          {currentView === 'style-guide' && 'Style Guide'}
                          {currentView === 'performance-dashboard' && 'Performance'}
                        </h1>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="outline"
                          onClick={() => setCommandPaletteOpen(true)}
                          className="h-10 p-4 justify-start text-muted-foreground"
                        >
                          <Search className="h-4 w-4 mr-2" />
                          <span className="hidden sm:inline">Find Commands</span>
                          <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted p-2 font-mono text-xs font-medium text-muted-foreground ml-auto">
                            ⌘K
                          </kbd>
                        </Button>
                        <NotificationCenter />
                        <ModeToggle />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={toggleTheme}
                          className="h-10 w-10"
                        >
                          {isDarkMode ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </header>

                  <div className="p-6 border-b bg-gradient-to-r from-primary/5 to-accent/5">
                    <div className="max-w-4xl mx-auto text-center">
                      <div className="mb-4">
                        <h2 className="text-lg font-medium text-foreground mb-2">AI-Powered Development</h2>
                        <p className="text-sm text-muted-foreground">
                          Optimized for performance and low memory usage
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                          onClick={handleCreateProject}
                          className="gap-2 bg-gradient-to-r from-primary to-accent text-background h-12 p-4"
                        >
                          <Star className="h-4 w-4" />
                          Start Project
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setCurrentView('performance-dashboard')}
                          className="h-12 p-4 border-muted text-primary"
                        >
                          Monitor Performance
                        </Button>
                      </div>
                    </div>
                  </div>

                  <main 
                    id="main-content" 
                    className="flex-1 p-6 pb-20 md:pb-6"
                    role="main"
                  >
                    <ErrorBoundary level="page">
                      {renderCurrentView()}
                    </ErrorBoundary>
                  </main>
                </div>
              </div>
              
              <MobileNavigation
                currentView={currentView}
                onViewChange={setCurrentView}
              />

              <ErrorBoundary level="component">
                <CommandPalette
                  isOpen={commandPaletteOpen}
                  onClose={() => setCommandPaletteOpen(false)}
                  onNavigate={(view: string) => setCurrentView(view as View)}
                  onToggleTheme={toggleTheme}
                  isDarkMode={isDarkMode}
                  onNavigateHome={handleNavigateHome}
                  onNavigateAnalyzers={handleNavigateAnalyzers}
                  onNavigateBenchmarks={handleNavigateBenchmarks}
                  onNavigateSettings={handleNavigateSettings}
                  onCreateProject={handleCreateProject}
                  onRunAnalysis={() => setCurrentView('deep-code-showcase')}
                  onRefreshData={handleRefreshData}
                />
              </ErrorBoundary>

              {showOnboarding && (
                <ErrorBoundary level="component">
                  <OnboardingFlow
                    isOpen={showOnboarding}
                    onClose={() => setShowOnboarding(false)}
                    onComplete={() => {
                      setShowOnboarding(false);
                      setCurrentView('task-selector');
                    }}
                  />
                </ErrorBoundary>
              )}

              {showQuickStart && (
                <ErrorBoundary level="component">
                  <QuickStartGuide
                    isOpen={showQuickStart}
                    onClose={() => setShowQuickStart(false)}
                    onComplete={() => {
                      setShowQuickStart(false);
                      setCurrentView('task-selector');
                    }}
                  />
                </ErrorBoundary>
              )}
            </div>
          </TooltipProvider>
        </NotificationProvider>
      </ExperienceModeProvider>
    </ErrorBoundary>
  );
}