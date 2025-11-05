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
import { MoonIcon, SunIcon, MenuIcon, Search, WifiOff, Star, ArrowRight, RefreshCw, DollarSign, Activity } from 'lucide-react';
import { EnhancedErrorState, EnhancedEmptyState, ProgressiveLoading } from './components/common/EnhancedErrorStates';
import { VIEW_TITLES, ACTION_LABELS, ContextualHelp } from './components/common/ClearTextHelpers';
import { isDevelopment } from './lib/env';

// Enhanced loading fallback with progressive states
const LoadingFallback = ({ message, stage = 'loading' }: { message: string; stage?: 'connecting' | 'loading' | 'processing' | 'finalizing' }) => (
  <div className="flex items-center justify-center min-h-[400px] p-6">
    <ProgressiveLoading 
      stage={stage}
      message={message}
      estimatedTime="30 seconds"
    />
  </div>
);

// Enhanced error fallback
const ErrorFallback = ({ error, onRetry }: { error: Error; onRetry: () => void }) => {
  return (
    <div className="flex items-center justify-center min-h-[400px] p-6">
      <EnhancedErrorState
        type="api"
        title="Analysis Service Error"
        message="We're having trouble loading this analysis. This usually resolves quickly."
        onRetry={onRetry}
        onHelp={() => console.log('Help requested')}
        showDetails={isDevelopment()}
        details={error.message}
      />
    </div>
  );
};

// Enhanced fallback component with clear messaging
const FallbackComponent = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center min-h-[400px] p-6">
    <EnhancedEmptyState
      type="firstTime"
      title={`Welcome to ${name}`}
      message="This feature is currently being prepared for you. Check back soon for new capabilities."
      actionLabel="Learn More"
      onAction={() => console.log('Learn more clicked')}
    />
  </div>
);

// Essential view types only
type View = 'overview' | 'task-selector' | 'cost-analysis' | 'analyzer-dashboard' | 'quality-health' | 'style-guide' | 'model-selection' | 'performance-observatory' | 'cost-dashboard' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'unified-dashboard' | 'error-analysis' | 'pattern-intelligence' | 'benchmarks' | 'curation' | 'assessment' | 'code-intelligence' | 'feedback-loop' | 'model-selection-page' | '6d-analysis' | 'code-analysis-panel' | 'pattern-dashboard' | 'benchmark-suite' | 'deep-code-showcase' | 'system-architecture' | 'data-flow' | 'error-boundary-demo' | 'cost-optimization' | 'settings' | 'help';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [liveMessage, setLiveMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showHelpModal, setShowHelpModal] = useState(false);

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

  // Enhanced navigation handlers with clear messaging
  const navigateHome = () => {
    setCurrentView('overview');
    setLiveMessage('Navigated to Dashboard - Your code quality overview');
  };

  const navigateAnalyzers = () => {
    setCurrentView('analyzer-dashboard');
    setLiveMessage('Navigated to Analysis Tools - Manage your code analyzers');
  };

  const createProject = () => {
    setCurrentView('task-selector');
    setLiveMessage('Starting new analysis - Choose what to analyze');
  };

  // Additional navigation handlers with clear descriptions
  const navigateBenchmarks = () => {
    setCurrentView('benchmarks');
    setLiveMessage('Navigated to Benchmarks - Compare your code performance');
  };

  const navigateCuration = () => {
    setCurrentView('curation');
    setLiveMessage('Navigated to Code Curation - Quality code selection');
  };

  const navigateAssessment = () => {
    setCurrentView('assessment');
    setLiveMessage('Navigated to Code Assessment - Comprehensive evaluation');
  };

  const navigateCodeIntelligence = () => {
    setCurrentView('code-intelligence');
    setLiveMessage('Navigated to Code Intelligence - AI-powered insights');
  };

  const navigateFeedbackLoop = () => {
    setCurrentView('feedback-loop');
    setLiveMessage('Navigated to Feedback Loop - Track continuous improvement');
  };

  // Settings and help handlers
  const navigateSettings = () => {
    setCurrentView('settings');
    setLiveMessage('Opened Settings - Configure your preferences');
  };

  const openHelp = () => {
    setCurrentView('help');
    setLiveMessage('Opened Help & Documentation');
  };

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setLiveMessage(`Searching for: ${query}`);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setLiveMessage('Search cleared');
  };

  // Quick action handlers
  const refreshData = () => {
    setLiveMessage('Refreshing all analysis data...');
    // Simulate refresh
    setTimeout(() => {
      setLiveMessage('Analysis data refreshed successfully');
    }, 1000);
  };

  const exportData = () => {
    setLiveMessage('Exporting analysis report...');
    // Simulate export
    setTimeout(() => {
      setLiveMessage('Analysis report exported successfully');
    }, 1500);
  };

  const openNotifications = () => {
    setLiveMessage('Opening notification center');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
    setLiveMessage(sidebarOpen ? 'Sidebar collapsed' : 'Sidebar expanded');
  };

  // View-specific quick actions
  const quickActions = {
    runAnalysis: () => {
      setLiveMessage('Starting code analysis...');
      // Navigate to task selector
      setCurrentView('task-selector');
    },
    viewCosts: () => {
      setCurrentView('cost-analysis');
      setLiveMessage('Loading cost analysis dashboard');
    },
    openBenchmarks: () => {
      setCurrentView('benchmarks');
      setLiveMessage('Loading performance benchmarks');
    },
    openQualityHealth: () => {
      setCurrentView('quality-health');
      setLiveMessage('Loading code health metrics');
    },
    openModelSelection: () => {
      setCurrentView('model-selection');
      setLiveMessage('Opening AI model selection');
    }
  };

  // Mobile menu handlers
  const handleMobileMenuOpen = () => {
    setLiveMessage('Mobile menu opened');
  };

  const handleMobileBack = () => {
    // Navigate back to overview if not already there
    if (currentView !== 'overview') {
      navigateHome();
    }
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
            <Suspense fallback={<LoadingFallback message="Loading your code quality dashboard - preparing metrics and insights..." stage="loading" />}>
              {React.createElement(lazy(() => import('./components/dashboard/Dashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'task-selector':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading analysis options - preparing tools for your code review..." stage="loading" />}>
              {React.createElement(lazy(() => import('./components/analysis/TaskSelector')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'cost-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading cost analysis - calculating your usage and spending..." stage="processing" />}>
              {React.createElement(lazy(() => import('./components/analysis/CostAnalysisPage')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'analyzer-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading analysis tools - checking status of your code analyzers..." stage="connecting" />}>
              {React.createElement(lazy(() => import('./components/analyzers/AnalyzerDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'quality-health':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading code health metrics - analyzing overall quality indicators..." stage="processing" />}>
              {React.createElement(lazy(() => import('./components/quality/QualityHealthDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'style-guide':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Style Guide..." />}>
              {React.createElement(lazy(() => import('./components/analysis/StyleGuide')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'model-selection':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Model Selection..." />}>
              {React.createElement(lazy(() => import('./components/analysis/ModelSelection')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'performance-observatory':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Performance Observatory..." />}>
              {React.createElement(lazy(() => import('./components/analysis/PerformanceObservatory')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'cost-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Cost Dashboard..." />}>
              {React.createElement(lazy(() => import('./components/analysis/CostDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'reality-check':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Reality Check..." />}>
              {React.createElement(lazy(() => import('./components/analysis/RealityCheck')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'advanced-viz':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Advanced Visualization..." />}>
              {React.createElement(lazy(() => import('./components/analysis/AdvancedVisualization')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'question-explorer':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Question Explorer..." />}>
              {React.createElement(lazy(() => import('./components/analysis/QuestionExplorer')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'unified-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Unified Dashboard..." />}>
              {React.createElement(lazy(() => import('./components/dashboard/UnifiedDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'error-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Error Analysis..." />}>
              {React.createElement(lazy(() => import('./components/analysis/ErrorAnalysis')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'pattern-intelligence':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Pattern Intelligence..." />}>
              {React.createElement(lazy(() => import('./components/analysis/PatternIntelligence')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'benchmarks':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Benchmarks..." />}>
              {React.createElement(lazy(() => import('./components/analysis/Benchmarks')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'curation':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Curation..." />}>
              {React.createElement(lazy(() => import('./components/analysis/Curation')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'assessment':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Assessment..." />}>
              {React.createElement(lazy(() => import('./components/analysis/Assessment')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'code-intelligence':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Code Intelligence..." />}>
              {React.createElement(lazy(() => import('./components/analysis/CodeIntelligence')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'feedback-loop':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Feedback Loop..." />}>
              {React.createElement(lazy(() => import('./components/analysis/FeedbackLoop')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'model-selection-page':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Model Selection Page..." />}>
              {React.createElement(lazy(() => import('./components/analysis/ModelSelectionPage')))}
            </Suspense>
          </ErrorBoundary>
        );
      case '6d-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading 6D Analysis..." />}>
              {React.createElement(lazy(() => import('./components/analysis/6DAnalysis')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'code-analysis-panel':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Code Analysis Panel..." />}>
              {React.createElement(lazy(() => import('./components/analysis/CodeAnalysisPanel')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'pattern-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Pattern Dashboard..." />}>
              {React.createElement(lazy(() => import('./components/analysis/PatternDashboard')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'benchmark-suite':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Benchmark Suite..." />}>
              {React.createElement(lazy(() => import('./components/analysis/BenchmarkSuite')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'deep-code-showcase':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Deep Code Showcase..." />}>
              {React.createElement(lazy(() => import('./components/analysis/DeepCodeShowcase')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'system-architecture':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading System Architecture..." />}>
              {React.createElement(lazy(() => import('./components/analysis/SystemArchitecture')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'data-flow':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Data Flow..." />}>
              {React.createElement(lazy(() => import('./components/analysis/DataFlow')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'error-boundary-demo':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Error Boundary Demo..." />}>
              {React.createElement(lazy(() => import('./components/analysis/ErrorBoundaryDemo')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'cost-optimization':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Cost Optimization..." />}>
              {React.createElement(lazy(() => import('./components/analysis/CostOptimization')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'settings':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Settings..." />}>
              {React.createElement(lazy(() => import('./components/analysis/Settings')))}
            </Suspense>
          </ErrorBoundary>
        );
      case 'help':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<LoadingFallback message="Loading Help..." />}>
              {React.createElement(lazy(() => import('./components/analysis/Help')))}
            </Suspense>
          </ErrorBoundary>
        );
      default:
        return <FallbackComponent name="Dashboard" />;
    }
  };

  // Show enhanced offline state
  if (!isOnline) {
    return (
      <TooltipProvider>
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
          <EnhancedErrorState
            type="network"
            title="Connection Lost"
            message="You're currently offline. Check your internet connection and try again."
            onRetry={() => window.location.reload()}
            onHelp={() => console.log('Help requested for offline state')}
          />
        </div>
        {liveMessage && <LiveRegion message={liveMessage} />}
      </TooltipProvider>
    );
  }

  // Enhanced maintenance check
  if (typeof window !== 'undefined' && window.localStorage?.getItem('maintenance_mode') === 'true') {
    return (
      <TooltipProvider>
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
          <EnhancedErrorState
            type="maintenance"
            title="Scheduled Maintenance"
            message="We're improving the platform with scheduled updates. Service will resume shortly."
            onHelp={() => console.log('Help requested for maintenance')}
          />
        </div>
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
                      onToggleCollapse={toggleSidebar}
                      onNavigateHome={navigateHome}
                      onNavigateAnalyzers={navigateAnalyzers}
                      onNavigateBenchmarks={navigateBenchmarks}
                      onNavigateSettings={navigateSettings}
                    />
                  </ErrorBoundary>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                  {/* Mobile Header */}
                  <MobileHeader 
                    title={VIEW_TITLES[currentView as keyof typeof VIEW_TITLES]?.title || 'Dashboard'}
                    onNavigateHome={navigateHome}
                    onRefreshData={refreshData}
                    showBack={currentView !== 'overview'}
                    onBack={handleMobileBack}
                    onMenuClick={handleMobileMenuOpen}
                  />
                  
                  {/* Desktop Header */}
                  <header className="hidden md:block border-b bg-card p-6" role="banner">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={toggleSidebar}
                          className="h-10 w-10"
                        >
                          <MenuIcon className="h-4 w-4" />
                        </Button>
                        <h1 className="text-lg font-medium">
                          {VIEW_TITLES[currentView as keyof typeof VIEW_TITLES]?.title || 'Dashboard'}
                        </h1>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={refreshData}
                          className="gap-2"
                        >
                          <RefreshCw className="h-4 w-4" />
                          Refresh Data
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={exportData}
                          className="gap-2"
                        >
                          <ArrowRight className="h-4 w-4" />
                          Export Report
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

                  {/* Action Section with Enhanced Clarity */}
                  <div className="p-6 border-b bg-gradient-to-r from-primary/5 to-accent/5">
                    <div className="max-w-4xl mx-auto space-y-4">
                      {/* Clear main heading with context */}
                      <div className="text-center space-y-2">
                        <h2 className="text-lg font-medium text-foreground">Code Quality Analysis Platform</h2>
                        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                          Automated tools to scan your code for bugs, security issues, and quality problems. 
                          Get instant feedback and AI-powered suggestions to improve your codebase.
                        </p>
                      </div>
                      
                      {/* Contextual help for new users */}
                      {currentView === 'overview' && (
                        <ContextualHelp
                          title="Getting Started with Code Analysis"
                          description="New to code analysis? Start by clicking 'Analyze My Code' below to scan your first repository."
                          tips={[
                            "Choose the analysis type that matches your goals (bug detection, security scan, performance review)",
                            "Review the automated findings and apply suggested fixes",
                            "Set up continuous monitoring to catch issues early"
                          ]}
                        />
                      )}
                      
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                          onClick={createProject}
                          className="gap-2 bg-gradient-to-r from-primary to-accent text-background h-12 p-4"
                        >
                          <Star className="h-4 w-4" />
                          {ACTION_LABELS['start-project'].label}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                        <Button 
                          onClick={quickActions.viewCosts}
                          variant="outline"
                          className="gap-2 h-12 p-4"
                        >
                          <DollarSign className="h-4 w-4" />
                          View Costs
                        </Button>
                        <Button 
                          onClick={quickActions.openBenchmarks}
                          variant="outline"
                          className="gap-2 h-12 p-4"
                        >
                          <Activity className="h-4 w-4" />
                          Run Benchmarks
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
                onMenuOpen={handleMobileMenuOpen}
              />
            </div>
          </TooltipProvider>
        </NotificationProvider>
      </ExperienceModeProvider>
    </ErrorBoundary>
  );
}