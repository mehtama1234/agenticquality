import { useState, useEffect, Suspense, lazy } from 'react';
import React from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { OfflineState, MaintenanceMode, CardSkeleton } from './components/common/LoadingStates';
import { SkipLink, ScreenReaderOnly, LiveRegion } from './components/common/AccessibilityHelpers';
import { ExperienceModeProvider } from './components/common/useExperienceMode';
import { ModeToggle } from './components/common/ModeToggle';
import { AppSidebar } from './components/navigation/AppSidebar';
import { NotificationProvider } from './components/notifications/NotificationContext';
import NotificationBanner from './components/notifications/NotificationBanner';
import NotificationCenter from './components/notifications/NotificationCenter';
import { MobileNavigation, MobileHeader } from './components/navigation/MobileNavigation';
import { Button } from './components/ui/button';
import { TooltipProvider } from './components/ui/tooltip';
import { MoonIcon, SunIcon, MenuIcon, Search, WifiOff, Star, ArrowRight } from 'lucide-react';

// Simple fallback component
const FallbackComponent = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center space-y-4">
      <h2 className="text-lg font-medium text-foreground">{name}</h2>
      <p className="text-sm text-muted-foreground">This feature is coming soon!</p>
    </div>
  </div>
);

// Essential view types only
type View = 'overview' | 'task-selector' | 'cost-analysis' | 'analyzer-dashboard' | 'quality-health' | 'style-guide';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [liveMessage, setLiveMessage] = useState('');

  // Simple loading fallback
  const LoadingFallback = ({ message }: { message: string }) => (
    <div className="text-center p-6">
      <CardSkeleton />
      <p className="text-sm text-muted-foreground mt-4">{message}</p>
    </div>
  );

  // Theme toggle
  const toggleTheme = () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    if (newValue) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Navigation handlers
  const navigateHome = () => {
    setCurrentView('overview');
    setLiveMessage('Navigated to Home');
  };

  const navigateAnalyzers = () => {
    setCurrentView('analyzer-dashboard');
    setLiveMessage('Navigated to Analyzers');
  };

  const createProject = () => {
    setCurrentView('task-selector');
    setLiveMessage('Starting new project');
  };

  // Essential initialization only
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Network monitoring
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setLiveMessage('Connection restored');
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      setLiveMessage('Connection lost');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Minimal view rendering
  const renderCurrentView = () => {
    switch (currentView) {
      case 'overview':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Overview..." />}>
              {React.createElement(lazy(() => import('./components/dashboard/Dashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'task-selector':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Task Selector..." />}>
              {React.createElement(lazy(() => import('./components/analysis/TaskSelector')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'cost-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Cost Analysis..." />}>
              {React.createElement(lazy(() => import('./components/analysis/CostAnalysisPage')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'analyzer-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Analyzer Dashboard..." />}>
              {React.createElement(lazy(() => import('./src/components/analyzers/AnalyzerDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'quality-health':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Quality Health..." />}>
              {React.createElement(lazy(() => import('./src/components/quality/QualityHealthDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'style-guide':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Style Guide..." />}>
              {React.createElement(lazy(() => import('./src/pages/StyleGuide')))}
            </Suspense>
          </ErrorBoundary>
        );
      default:
        return <FallbackComponent name="Dashboard" />;
    }
  };

  // Show offline state
  if (!isOnline) {
    return (
      <TooltipProvider>
        <OfflineState onRetry={() => window.location.reload()} />
        {liveMessage && <LiveRegion message={liveMessage} />}
      </TooltipProvider>
    );
  }

  // Maintenance check
  if (typeof window !== 'undefined' && window.localStorage?.getItem('maintenance_mode') === 'true') {
    return <MaintenanceMode />;
  }

  return (
    <ErrorBoundary level="critical">
      <ExperienceModeProvider>
        <NotificationProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-background">
              <NotificationBanner />
              
              {/* Accessibility */}
              <SkipLink href="#main-content">Skip to main content</SkipLink>
              <SkipLink href="#sidebar-nav">Skip to navigation</SkipLink>
              {liveMessage && <LiveRegion message={liveMessage} />}
              
              <div className="flex">
                {/* Desktop Sidebar */}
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
                      onNavigateHome={navigateHome}
                      onNavigateAnalyzers={navigateAnalyzers}
                      onNavigateBenchmarks={() => console.log('Benchmarks')}
                      onNavigateSettings={() => console.log('Settings')}
                    />
                  </ErrorBoundary>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                  {/* Mobile Header */}
                  <MobileHeader 
                    title={
                      currentView === 'overview' ? 'Dashboard' :
                      currentView === 'task-selector' ? 'Task Selector' :
                      currentView === 'cost-analysis' ? 'Cost Analysis' :
                      currentView === 'analyzer-dashboard' ? 'Analyzers' :
                      currentView === 'quality-health' ? 'Quality Health' :
                      currentView === 'style-guide' ? 'Style Guide' :
                      'App'
                    }
                    onNavigateHome={navigateHome}
                    onRefreshData={() => setLiveMessage('Data refreshed')}
                  />
                  
                  {/* Desktop Header */}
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
                          {currentView === 'cost-analysis' && 'Cost Analysis'}
                          {currentView === 'analyzer-dashboard' && 'Analyzers'}
                          {currentView === 'quality-health' && 'Quality Health'}
                          {currentView === 'style-guide' && 'Style Guide'}
                        </h1>
                      </div>
                      <div className="flex items-center gap-4">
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

                  {/* Action Section */}
                  <div className="p-6 border-b bg-gradient-to-r from-primary/5 to-accent/5">
                    <div className="max-w-4xl mx-auto text-center">
                      <div className="mb-4">
                        <h2 className="text-lg font-medium text-foreground mb-2">AI-Powered Development</h2>
                        <p className="text-sm text-muted-foreground">
                          Choose your task type to get AI model recommendations and start building
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                          onClick={createProject}
                          className="gap-2 bg-gradient-to-r from-primary to-accent text-background h-12 p-4"
                        >
                          <Star className="h-4 w-4" />
                          Start Project
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Page Content */}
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
              
              {/* Mobile Navigation */}
              <MobileNavigation
                currentView={currentView}
                onViewChange={setCurrentView}
              />
            </div>
          </TooltipProvider>
        </NotificationProvider>
      </ExperienceModeProvider>
    </ErrorBoundary>
  );
}