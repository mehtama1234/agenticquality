import { useState, useEffect, Suspense, lazy } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { theme, getTextClass, getColorClass, getButtonClasses } from './src/lib/theme';
import { 
  PageLoading, 
  OfflineState, 
  MaintenanceMode,
  StaggeredLoader,
  DashboardCardSkeleton
} from './components/common/LoadingStates';
import { SkipLink, ScreenReaderOnly, LiveRegion } from './components/common/AccessibilityHelpers';
import { usePerformanceMonitor, useDebounce } from './components/common/PerformanceOptimizations';
import { PerformantSuspense, RouteSuspense } from './components/common/PerformantSuspense';
import { OptimizedImage } from './components/common/OptimizedImage';
import { 
  performanceTracker, 
  loadCriticalResources,
  registerServiceWorker 
} from './src/lib/performance';
import { initializeBundleMonitoring } from './src/lib/bundle-analyzer';
import { routes, routePreloader, initializeRoutePreloading } from './src/lib/routes';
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
import { MoonIcon, SunIcon, MenuIcon, Search, WifiOff, Star, ArrowRight, XCircle } from 'lucide-react';

// Performance tracking for components
const trackComponentLoad = (componentName: string) => {
  const start = performance.now();
  return {
    end: () => {
      const loadTime = performance.now() - start;
      if (process.env.NODE_ENV === 'development') {
        console.log(`📦 Loaded ${componentName}: ${loadTime.toFixed(2)}ms`);
      }
      try {
        performanceTracker.startTracking(`component-${componentName}`).end();
      } catch (trackingError) {
        console.warn('Performance tracking error:', trackingError);
      }
    }
  };
};

// Fallback component for missing pages
const FallbackComponent = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center space-y-3">
      <h2 className="text-lg font-medium text-[#1A1A1A]">{name}</h2>
      <p className="text-sm text-[#6B7280]">This feature is coming soon!</p>
    </div>
  </div>
);

// Core components that definitely work
const Dashboard = lazy(() => import('./components/dashboard/Dashboard'));
const StyleGuide = lazy(() => import('./src/pages/StyleGuide'));

// Key analysis components that we know exist and work
const TaskSelector = lazy(() => import('./components/analysis/TaskSelector'));
const DeepCodeShowcase = lazy(() => import('./components/analysis/DeepCodeShowcase'));
const FailureAnalysisSystem = lazy(() => import('./components/analysis/FailureAnalysisSystem'));

// Working analyzer components from src
const AnalyzerDashboard = lazy(() => import('./src/components/analyzers/AnalyzerDashboard'));
const PatternDashboard = lazy(() => import('./src/components/patterns/PatternDashboard'));

// Additional working components
const DeveloperProductivity = lazy(() => import('./src/components/analytics/DeveloperProductivity'));
const CurationPipeline = lazy(() => import('./src/components/curation/CurationPipeline'));
const PredictiveQuality = lazy(() => import('./src/components/analytics/PredictiveQuality'));
const BenchmarkSuite = lazy(() => import('./src/components/benchmarks/BenchmarkSuite'));

// Analysis components that exist and work
const SixDDeepDive = lazy(() => import('./components/analysis/SixDDeepDive'));
const CostAnalysisPage = lazy(() => import('./components/analysis/CostAnalysisPage'));
const ErrorAnalysisPage = lazy(() => import('./components/analysis/ErrorAnalysisPage'));

// Model and performance components  
const PerformanceMonitorPage = lazy(() => import('./components/monitoring/PerformanceMonitorPage'));

// Working components that were previously using safe fallbacks  
const ModelManagement = lazy(() => import('./components/models/ModelManagement'));
const CostOptimizationHub = lazy(() => import('./components/dashboard/CostOptimizationHub'));
const PatternExplorer = lazy(() => import('./components/patterns/PatternExplorer'));

// Create safe fallback components for remaining views that don't have implementations
const SafeComponent = ({ name }: { name: string }) => <FallbackComponent name={name} />;

// Working components that need proper lazy imports
const RealWorldQuestionExplorer = lazy(() => import('./components/questions/RealWorldQuestionExplorer'));
const IntelligentPipelineShowcase = lazy(() => import('./components/pipeline/IntelligentPipelineShowcase'));
const ModelGPSNavigation = lazy(() => import('./components/navigation/ModelGPSNavigation'));
const PerformanceObservatory = lazy(() => import('./components/monitoring/PerformanceObservatory'));
const RealityCheckDetails = lazy(() => import('./components/reality/RealityCheckDetails'));

// Code Intelligence Dashboard - NEW
const CodeIntelligenceDashboard = lazy(() => import('./src/components/code-intelligence/CodeIntelligenceDashboard'));

// Pattern Learning Dashboard - NEW
const PatternLearningDashboard = lazy(() => import('./src/components/patterns/PatternLearningDashboard'));

// Feedback Loop Dashboard - NEW  
const FeedbackLoopDashboard = lazy(() => import('./src/components/feedback/FeedbackLoopDashboard'));

// Visual Architecture & Flow Diagrams - NEW
const SystemArchitectureDiagram = lazy(() => import('./src/components/architecture/SystemArchitectureDiagram'));
const AnalyzerCategoryMap = lazy(() => import('./src/components/visualizations/AnalyzerCategoryMap'));
const DataFlowAnimation = lazy(() => import('./src/components/visualizations/DataFlowAnimation'));

// Fallback components for views that still need implementations
const Settings = (props: any) => <SafeComponent name="Settings" />;
const SettingsPage = () => <SafeComponent name="Settings" />;
const HelpDocumentationPage = () => <SafeComponent name="Help" />;
const NotificationDemo = () => <SafeComponent name="Notifications" />;
const AdvancedVisualizations = () => <SafeComponent name="Advanced Visualizations" />;

type View = 'overview' | 'task-selector' | '6d-analysis' | 'pattern-intelligence' | 'model-intelligence' | 'cost-analysis' | 'error-analysis' | 'performance-monitor' | 'cost-optimization' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'pipeline-showcase' | 'deep-code-showcase' | 'failure-analysis' | 'model-gps' | 'performance-observatory' | 'settings' | 'settings-page' | 'help' | 'notification-demo' | 'style-guide' | 'analyzer-dashboard' | 'pattern-dashboard' | 'developer-productivity' | 'curation-pipeline' | 'predictive-quality' | 'benchmark-suite' | 'code-intelligence' | 'pattern-learning' | 'feedback-loop' | 'system-architecture' | 'analyzer-categories' | 'data-flow';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showQuickStart, setShowQuickStart] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [liveMessage, setLiveMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [appLoadTime, setAppLoadTime] = useState<number | null>(null);
  
  const { hasCompleted, isLoading } = useOnboarding();
  
  // Performance monitoring with enhanced tracking
  usePerformanceMonitor('App');
  
  // Debounce view changes to prevent rapid switching
  const debouncedView = useDebounce(currentView, 100);

  // Add these handler functions for core navigation
  const handleNavigateHome = () => {
    setCurrentView('overview');
    setLiveMessage('Navigated to Home');
  };

  const handleNavigateAnalyzers = () => {
    setCurrentView('analyzer-dashboard');
    setLiveMessage('Navigated to Analyzers');
  };

  const handleNavigateBenchmarks = () => {
    setCurrentView('benchmark-suite');
    setLiveMessage('Navigated to Benchmarks');
  };

  const handleNavigateSettings = () => {
    setCurrentView('settings-page');
    setLiveMessage('Navigated to Settings');
  };

  const handleUserMenu = () => {
    console.log('Opening user menu...');
    setLiveMessage('User menu opened');
    // TODO: Implement user menu dropdown
  };

  const handleCreateProject = () => {
    console.log('Creating new project...');
    setCurrentView('task-selector');
    setLiveMessage('Starting new project');
  };

  const handleRunAnalysis = () => {
    console.log('Starting analysis...');
    setCurrentView('deep-code-showcase');
    setLiveMessage('Analysis started');
  };

  const handleViewProject = (projectId: string) => {
    console.log('Viewing project:', projectId);
    setCurrentView('overview');
    setLiveMessage(`Viewing project ${projectId}`);
  };

  const handleRefreshData = () => {
    console.log('Refreshing dashboard data...');
    setLiveMessage('Data refreshed');
    // Force re-render of current view
    const currentViewTemp = currentView;
    setCurrentView('overview');
    setTimeout(() => setCurrentView(currentViewTemp), 100);
  };

  // Initialize performance monitoring and optimizations
  useEffect(() => {
    const appStartTime = performance.now();
    
    // Initialize performance systems
    initializeBundleMonitoring();
    loadCriticalResources();
    registerServiceWorker();
    
    // Track app initialization time
    const initTime = performance.now() - appStartTime;
    setAppLoadTime(initTime);
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 App initialized in ${initTime.toFixed(2)}ms`);
    }
  }, []);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Show onboarding for new users
  useEffect(() => {
    if (!isLoading && !hasCompleted) {
      setShowOnboarding(true);
    }
  }, [isLoading, hasCompleted]);

  // Network status monitoring
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setLiveMessage('Connection restored');
      setRetryCount(0);
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      setLiveMessage('Connection lost. Working offline.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Maintenance mode check (safe check for browser environment)
  const isMaintenanceMode = typeof window !== 'undefined' && 
    window.localStorage?.getItem('maintenance_mode') === 'true';

  if (isMaintenanceMode) {
    return <MaintenanceMode />;
  }

  // Handle navigation events from empty states
  useEffect(() => {
    const handleNavigationEvent = (e: CustomEvent) => {
      const targetView = e.detail as View;
      setCurrentView(targetView);
      setLiveMessage(`Navigated to ${targetView.replace('-', ' ')}`);
    };

    window.addEventListener('navigate-to', handleNavigationEvent as EventListener);
    
    return () => {
      window.removeEventListener('navigate-to', handleNavigationEvent as EventListener);
    };
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command Palette: Cmd+K (Mac) or Ctrl+K (Windows/Linux)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
      
      // Quick navigation shortcuts (when command palette is closed)
      if (!commandPaletteOpen && (e.metaKey || e.ctrlKey)) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setCurrentView('overview');
            break;
          case '2':
            e.preventDefault();
            setCurrentView('task-selector');
            break;
          case '3':
            e.preventDefault();
            setCurrentView('model-intelligence');
            break;
          case '4':
            e.preventDefault();
            setCurrentView('cost-analysis');
            break;
          case '5':
            e.preventDefault();
            setCurrentView('6d-analysis');
            break;
          case '6':
            e.preventDefault();
            setCurrentView('pattern-intelligence');
            break;
          case '7':
            e.preventDefault();
            setCurrentView('model-intelligence');
            break;
          case '8':
            e.preventDefault();
            setCurrentView('question-explorer');
            break;
          case '9':
            e.preventDefault();
            setCurrentView('pipeline-showcase');
            break;
          case '0':
            e.preventDefault();
            setCurrentView('deep-code-showcase');
            break;
          case 'F':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('failure-analysis');
            }
            break;
          case 'g':
            e.preventDefault();
            setCurrentView('model-gps');
            break;
          case 'o':
            e.preventDefault();
            setCurrentView('performance-monitor');
            break;
          case 'e':
            e.preventDefault();
            setCurrentView('error-analysis');
            break;
          case '=':
          case '-':
            e.preventDefault();
            setCurrentView('advanced-viz');
            break;
          case ',':
            e.preventDefault();
            setCurrentView('settings-page');
            break;
          case 'h':
            e.preventDefault();
            setCurrentView('help');
            break;
          case 'n':
            e.preventDefault();
            setCurrentView('notification-demo');
            break;
          case 's':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('style-guide');
            }
            break;
          case 'a':
            e.preventDefault();
            setCurrentView('analyzer-dashboard');
            break;
          case 'p':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('pattern-dashboard');
            }
            break;
          case 'd':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('developer-productivity');
            }
            break;
          case 'c':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('curation-pipeline');
            }
            break;
          case 'q':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('predictive-quality');
            }
            break;
          case 'b':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('benchmark-suite');
            }
            break;
          case 'i':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('code-intelligence');
            }
            break;
          case 'l':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('pattern-learning');
            }
            break;
          case 'f':
            if (e.shiftKey) {
              e.preventDefault();
              setCurrentView('feedback-loop');
            }
            break;
          case 't':
            e.preventDefault();
            toggleTheme();
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };



  const handleRestartOnboarding = () => {
    localStorage.removeItem('hasCompletedOnboarding');
    setShowOnboarding(true);
    setLiveMessage('Onboarding restarted');
  };

  const handleStartQuickGuide = () => {
    setShowQuickStart(true);
    setLiveMessage('Quick start guide opened');
  };

  // Simple performance tracking for components
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const tracker = trackComponentLoad(debouncedView);
      const timer = setTimeout(() => tracker.end(), 100);
      return () => clearTimeout(timer);
    }
  }, [debouncedView]);

  // Simple view rendering without complex lazy loading issues
  const renderCurrentView = () => {
    const viewProps = { onRestartOnboarding: handleRestartOnboarding };
    
    // Simple component mapping - all components are now either working lazy imports or safe fallbacks
    switch (debouncedView) {
      case 'overview':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Overview...</div>}>
              <Dashboard />
            </Suspense>
          </ErrorBoundary>
        );
      case 'task-selector':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Task Selector...</div>}>
              <TaskSelector />
            </Suspense>
          </ErrorBoundary>
        );
      case 'deep-code-showcase':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Code Analysis...</div>}>
              <DeepCodeShowcase />
            </Suspense>
          </ErrorBoundary>
        );
      case 'failure-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Failure Analysis...</div>}>
              <FailureAnalysisSystem />
            </Suspense>
          </ErrorBoundary>
        );
      case 'analyzer-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Analyzer Dashboard...</div>}>
              <AnalyzerDashboard />
            </Suspense>
          </ErrorBoundary>
        );
      case 'pattern-dashboard':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Pattern Dashboard...</div>}>
              <PatternDashboard />
            </Suspense>
          </ErrorBoundary>
        );
      case 'style-guide':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Style Guide...</div>}>
              <StyleGuide />
            </Suspense>
          </ErrorBoundary>
        );
      case 'settings':
        return (
          <ErrorBoundary level="component">
            <Settings {...viewProps} />
          </ErrorBoundary>
        );
      case 'cost-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Cost Analysis...</div>}>
              <CostAnalysisPage />
            </Suspense>
          </ErrorBoundary>
        );
      case 'error-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Error Analysis...</div>}>
              <ErrorAnalysisPage />
            </Suspense>
          </ErrorBoundary>
        );
      case 'performance-monitor':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Performance Monitor...</div>}>
              <PerformanceMonitorPage />
            </Suspense>
          </ErrorBoundary>
        );
      case 'cost-optimization':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Cost Optimization...</div>}>
              <CostOptimizationHub />
            </Suspense>
          </ErrorBoundary>
        );
      case '6d-analysis':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading 6D Analysis...</div>}>
              <SixDDeepDive />
            </Suspense>
          </ErrorBoundary>
        );
      case 'pattern-intelligence':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Pattern Intelligence...</div>}>
              <PatternExplorer />
            </Suspense>
          </ErrorBoundary>
        );
      case 'model-intelligence':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Model Intelligence...</div>}>
              <ModelManagement />
            </Suspense>
          </ErrorBoundary>
        );
      case 'question-explorer':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Question Explorer...</div>}>
              <RealWorldQuestionExplorer />
            </Suspense>
          </ErrorBoundary>
        );
      case 'pipeline-showcase':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Pipeline Showcase...</div>}>
              <IntelligentPipelineShowcase />
            </Suspense>
          </ErrorBoundary>
        );
      case 'model-gps':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Model GPS...</div>}>
              <ModelGPSNavigation />
            </Suspense>
          </ErrorBoundary>
        );
      case 'performance-observatory':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Performance Observatory...</div>}>
              <PerformanceObservatory />
            </Suspense>
          </ErrorBoundary>
        );
      case 'reality-check':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Reality Check...</div>}>
              <RealityCheckDetails />
            </Suspense>
          </ErrorBoundary>
        );
      case 'advanced-viz':
        return <AdvancedVisualizations />;
      case 'settings-page':
        return <SettingsPage />;
      case 'help':
        return <HelpDocumentationPage />;
      case 'notification-demo':
        return <NotificationDemo />;
      case 'developer-productivity':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Developer Productivity...</div>}>
              <DeveloperProductivity />
            </Suspense>
          </ErrorBoundary>
        );
      case 'curation-pipeline':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Curation Pipeline...</div>}>
              <CurationPipeline />
            </Suspense>
          </ErrorBoundary>
        );
      case 'predictive-quality':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Predictive Quality...</div>}>
              <PredictiveQuality />
            </Suspense>
          </ErrorBoundary>
        );
      case 'benchmark-suite':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Benchmark Suite...</div>}>
              <BenchmarkSuite />
            </Suspense>
          </ErrorBoundary>
        );
      case 'code-intelligence':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Code Intelligence Dashboard...</div>}>
              <CodeIntelligenceDashboard />
            </Suspense>
          </ErrorBoundary>
        );
      case 'pattern-learning':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Pattern Learning Dashboard...</div>}>
              <PatternLearningDashboard />
            </Suspense>
          </ErrorBoundary>
        );
      case 'feedback-loop':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Feedback Loop Dashboard...</div>}>
              <FeedbackLoopDashboard />
            </Suspense>
          </ErrorBoundary>
        );
      case 'system-architecture':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading System Architecture...</div>}>
              <SystemArchitectureDiagram />
            </Suspense>
          </ErrorBoundary>
        );
      case 'analyzer-categories':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Analyzer Categories...</div>}>
              <AnalyzerCategoryMap />
            </Suspense>
          </ErrorBoundary>
        );
      case 'data-flow':
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Data Flow Animation...</div>}>
              <DataFlowAnimation />
            </Suspense>
          </ErrorBoundary>
        );
      default:
        return (
          <ErrorBoundary level="component">
            <Suspense fallback={<div className="text-center p-8">Loading Dashboard...</div>}>
              <Dashboard />
            </Suspense>
          </ErrorBoundary>
        );
    }
  };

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
            {/* Notification Banner */}
            <NotificationBanner />
          {/* Skip links for accessibility */}
          <SkipLink href="#main-content">Skip to main content</SkipLink>
          <SkipLink href="#sidebar-nav">Skip to navigation</SkipLink>
          
          {/* Live region for announcements */}
          {liveMessage && <LiveRegion message={liveMessage} />}
          
          {/* Network status indicator */}
          {!isOnline && (
            <div className={`${getColorClass('destructive', 'bg')} ${getColorClass('background', 'text')} px-4 py-2 text-center ${getTextClass('sm')}`}>
              <WifiOff className="h-4 w-4 inline mr-2" />
              You're offline. Some features may not work.
            </div>
          )}
          
          <div className="flex">
        {/* Desktop Sidebar */}
        <aside 
          id="sidebar-nav"
          className={`hidden md:block ${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 ease-in-out`}
          aria-label="Main navigation"
        >
          <ErrorBoundary level="component">
            <AppSidebar 
              currentView={currentView}
              onViewChange={(view) => {
                setCurrentView(view);
                setLiveMessage(`Navigated to ${view.replace('-', ' ')}`);
              }}
              isCollapsed={!sidebarOpen}
              onToggleCollapse={() => setSidebarOpen(!sidebarOpen)}
              onNavigateHome={handleNavigateHome}
              onNavigateAnalyzers={handleNavigateAnalyzers}
              onNavigateBenchmarks={handleNavigateBenchmarks}
              onNavigateSettings={handleNavigateSettings}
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
              currentView === 'model-intelligence' ? 'Compare Models' :
              currentView === 'cost-analysis' ? 'Cost Analysis' :
              currentView === 'error-analysis' ? 'Error Analysis' :
              currentView === 'performance-monitor' ? 'Performance Monitor' :
              currentView === 'cost-optimization' ? 'Save Money' :
              currentView === '6d-analysis' ? 'Code Quality' :
              currentView === 'pattern-intelligence' ? 'Common Mistakes' :
              currentView === 'model-intelligence' ? 'Compare Models' :
              currentView === 'question-explorer' ? 'Questions' :
              currentView === 'pipeline-showcase' ? 'Pipeline' :
              currentView === 'deep-code-showcase' ? 'Code Analysis' :
              currentView === 'failure-analysis' ? 'Failure Analysis' :
              currentView === 'model-gps' ? 'Model GPS' :
              currentView === 'performance-observatory' ? 'Performance Monitor' :
              currentView === 'reality-check' ? 'Reality Check' :
              currentView === 'advanced-viz' ? 'Charts' :
              currentView === 'settings-page' ? 'Settings' :
              currentView === 'help' ? 'Help' :
              currentView === 'notification-demo' ? 'Notifications' :
              currentView === 'style-guide' ? 'Style Guide' :
              currentView === 'analyzer-dashboard' ? 'Analyzers' :
              currentView === 'pattern-dashboard' ? 'Patterns' :
              currentView === 'developer-productivity' ? 'Productivity' :
              currentView === 'curation-pipeline' ? 'Curation' :
              currentView === 'predictive-quality' ? 'Predictions' :
              currentView === 'benchmark-suite' ? 'Benchmarks' :
              currentView === 'code-intelligence' ? 'Code Intelligence' :
              currentView === 'pattern-learning' ? 'Pattern Learning' :
              currentView === 'feedback-loop' ? 'Feedback Loop' :
              currentView === 'system-architecture' ? 'Architecture' :
              currentView === 'analyzer-categories' ? 'Categories' :
              currentView === 'data-flow' ? 'Data Flow Animation' :
              'App'
            }
            onNavigateHome={handleNavigateHome}
            onRefreshData={handleRefreshData}
          />
          
          {/* Desktop Header */}
          <header className="hidden md:block border-b bg-card px-6 py-4" role="banner">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="h-9 w-9"
                  aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                  aria-expanded={sidebarOpen}
                >
                  <MenuIcon className="h-4 w-4" />
                </Button>
                <h1 id="page-title" className={`${getTextClass('lg', 'medium')}`}>
                  {currentView === 'overview' && 'Overview'}
                  {currentView === 'task-selector' && 'Task Selector'}
                  {currentView === 'model-intelligence' && 'Compare Models'}
                  {currentView === 'cost-analysis' && 'Cost Analysis'}
                  {currentView === 'error-analysis' && 'Error Analysis'}
                  {currentView === 'performance-monitor' && 'Performance Monitor'}
                  {currentView === 'cost-optimization' && 'Save Money'}
                  {currentView === '6d-analysis' && 'Code Quality'}
                  {currentView === 'pattern-intelligence' && 'Common Mistakes'}
                  {currentView === 'model-intelligence' && 'Compare Models'}
                  {currentView === 'question-explorer' && 'Questions'}
                  {currentView === 'pipeline-showcase' && 'Pipeline'}
                  {currentView === 'deep-code-showcase' && 'Code Analysis'}
                  {currentView === 'failure-analysis' && 'Failure Analysis'}
                  {currentView === 'model-gps' && 'Model GPS'}
                  {currentView === 'performance-observatory' && 'Performance Monitor'}
                  {currentView === 'reality-check' && 'Reality Check'}
                  {currentView === 'advanced-viz' && 'Charts'}
                  {currentView === 'settings' && 'Settings'}
                  {currentView === 'settings-page' && 'Settings'}
                  {currentView === 'help' && 'Help'}
                  {currentView === 'notification-demo' && 'Notifications'}
                  {currentView === 'style-guide' && 'Style Guide'}
                  {currentView === 'analyzer-dashboard' && 'Code Analyzers'}
                  {currentView === 'pattern-dashboard' && 'Code Patterns'}
                  {currentView === 'developer-productivity' && 'Developer Productivity'}
                  {currentView === 'curation-pipeline' && 'Data Curation'}
                  {currentView === 'predictive-quality' && 'Quality Predictions'}
                  {currentView === 'benchmark-suite' && 'Industry Benchmarks'}
                  {currentView === 'code-intelligence' && 'Code Intelligence'}
                  {currentView === 'pattern-learning' && 'Pattern Learning'}
                  {currentView === 'feedback-loop' && 'Feedback Loop'}
                  {currentView === 'system-architecture' && 'System Architecture'}
                  {currentView === 'analyzer-categories' && 'Analyzer Categories'}
                  {currentView === 'data-flow' && 'Data Flow Animation'}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => setCommandPaletteOpen(true)}
                  className={`h-9 px-3 justify-start ${getColorClass('textSecondary', 'text')} hover:${getColorClass('foreground', 'text')}`}
                  aria-label="Open command palette"
                >
                  <Search className="h-4 w-4 mr-2" aria-hidden="true" />
                  <span className="hidden sm:inline">Find Commands</span>
                  <span className="sm:hidden">Find</span>
                  <kbd className={`pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono ${getTextClass('xs', 'medium')} ${getColorClass('textSecondary', 'text')} ml-auto`}>
                    <span className={getTextClass('xs')}>⌘</span>K
                  </kbd>
                </Button>
                <NotificationCenter />
                <ModeToggle />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="h-9 w-9"
                  aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {isDarkMode ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
                  <ScreenReaderOnly>
                    {isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                  </ScreenReaderOnly>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleUserMenu}
                  className="h-9 w-9"
                  aria-label="User menu"
                >
                  <MenuIcon className="h-4 w-4" />
                  <ScreenReaderOnly>User menu</ScreenReaderOnly>
                </Button>
              </div>
            </div>
          </header>

          {/* PRIMARY ACTION: Global Question Input - Enhanced */}
            <div className={`px-4 md:px-6 py-6 border-b bg-gradient-to-r from-[${theme.colors.primary}]/5 to-[${theme.colors.accent}]/5 dark:from-[${theme.colors.primary}]/10 dark:to-[${theme.colors.accent}]/10 ${!hasCompleted ? 'onboarding-highlight' : ''} shadow-sm`}>
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-4">
                <h2 className={`${getTextClass('lg', 'semibold')} ${getColorClass('foreground', 'text')} mb-1`}>AI-Powered Development</h2>
                <p className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                  Choose your task type to get personalized AI model recommendations and start building
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button 
                  onClick={handleCreateProject}
                  className={`gap-2 bg-gradient-to-r from-[${theme.colors.primary}] to-[${theme.colors.accent}] hover:from-[${theme.colors.primaryHover}] hover:to-[${theme.colors.primaryHover}] ${getColorClass('background', 'text')} shadow-lg micro-button-press interactive-button h-11 touch-target`}
                >
                  <Star className="h-4 w-4" />
                  Start Project
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={handleStartQuickGuide}
                  className={`h-11 touch-target border-[${theme.colors.muted}] ${getColorClass('primary', 'text')} hover:bg-[${theme.colors.primary}]/5`}
                >
                  Take Tour
                </Button>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <main 
            id="main-content" 
            className="flex-1 p-4 md:p-6 pb-20 md:pb-6 mobile-container"
            role="main"
            aria-labelledby="page-title"
          >
            <ErrorBoundary level="page">
              {renderCurrentView()}
              
              {/* Performance debugging info in development */}
              {process.env.NODE_ENV === 'development' && appLoadTime && (
                <div className="fixed bottom-4 right-4 p-2 bg-black/80 text-white text-xs rounded-md font-mono">
                  App: {appLoadTime.toFixed(2)}ms
                  <div className="text-blue-400">View: {debouncedView}</div>
                </div>
              )}
            </ErrorBoundary>
          </main>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <MobileNavigation
        currentView={currentView}
        onViewChange={(view) => {
          setCurrentView(view);
          setLiveMessage(`Navigated to ${view.replace('-', ' ')}`);
        }}
      />

      {/* Command Palette */}
      <ErrorBoundary level="component">
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          onNavigate={(view: string) => {
            setCurrentView(view as View);
            setLiveMessage(`Navigated to ${view.replace('-', ' ')}`);
          }}
          onToggleTheme={toggleTheme}
          isDarkMode={isDarkMode}
          onNavigateHome={handleNavigateHome}
          onNavigateAnalyzers={handleNavigateAnalyzers}
          onNavigateBenchmarks={handleNavigateBenchmarks}
          onNavigateSettings={handleNavigateSettings}
          onCreateProject={handleCreateProject}
          onRunAnalysis={handleRunAnalysis}
          onRefreshData={handleRefreshData}
        />
      </ErrorBoundary>

      {/* Onboarding Flow */}
      <ErrorBoundary level="component">
        <OnboardingFlow
          isOpen={showOnboarding}
          onClose={() => setShowOnboarding(false)}
          onComplete={() => {
            setShowOnboarding(false);
            setLiveMessage('Onboarding completed! Welcome to the platform.');
            // Navigate to Task Selector to encourage first interaction
            setCurrentView('task-selector');
          }}
        />
      </ErrorBoundary>

      {/* Quick Start Guide */}
      <ErrorBoundary level="component">
        <QuickStartGuide
          isOpen={showQuickStart}
          onClose={() => setShowQuickStart(false)}
          onComplete={() => {
            setShowQuickStart(false);
            setLiveMessage('Quick start guide completed!');
            setCurrentView('task-selector');
          }}
        />
      </ErrorBoundary>
      </div>
          </TooltipProvider>
        </NotificationProvider>
      </ExperienceModeProvider>
    </ErrorBoundary>
  );
}