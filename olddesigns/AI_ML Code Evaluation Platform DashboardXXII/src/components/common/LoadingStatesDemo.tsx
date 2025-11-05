import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Play, 
  Pause, 
  RefreshCw, 
  Search,
  BarChart3,
  Download,
  GitCompare,
  Timer,
  Loader2
} from 'lucide-react';
import {
  EnhancedSkeleton,
  MultiStepProgress,
  StaggeredLoader,
  DashboardCardSkeleton,
  ChartSkeleton,
  SearchResultsSkeleton,
  ModelComparisonSkeleton,
  ExportProgress,
  AnalysisProgress,
  InlineChartLoading,
  InlineRefreshIcon,
  ProgressiveLoading
} from './EnhancedLoadingStates';

export function LoadingStatesDemo() {
  const [isLoading, setIsLoading] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentExportStage, setCurrentExportStage] = useState('preparing');
  const [exportProgress, setExportProgress] = useState(0);

  const handleStartDemo = (type: string) => {
    switch (type) {
      case 'dashboard':
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 3000);
        break;
      case 'analysis':
        setShowAnalysis(true);
        setTimeout(() => setShowAnalysis(false), 15000);
        break;
      case 'export':
        setShowExport(true);
        simulateExport();
        break;
      case 'search':
        setSearchLoading(true);
        setTimeout(() => setSearchLoading(false), 2000);
        break;
      case 'refresh':
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
        break;
    }
  };

  const simulateExport = () => {
    const stages = ['preparing', 'processing', 'generating', 'finalizing'];
    let currentStageIndex = 0;
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        setExportProgress(progress);
        setTimeout(() => {
          setShowExport(false);
          setExportProgress(0);
          setCurrentExportStage('preparing');
        }, 1000);
        clearInterval(interval);
        return;
      }

      if (progress > (currentStageIndex + 1) * 25 && currentStageIndex < stages.length - 1) {
        currentStageIndex++;
        setCurrentExportStage(stages[currentStageIndex]);
      }

      setExportProgress(progress);
    }, 400);
  };

  const dashboardCards = [
    <DashboardCardSkeleton key="1" />,
    <DashboardCardSkeleton key="2" />,
    <DashboardCardSkeleton key="3" />,
    <DashboardCardSkeleton key="4" />
  ];

  const mockProgressSteps = [
    { id: 'init', label: 'Initializing analysis', status: 'completed' as const, estimatedTime: '30s' },
    { id: 'scan', label: 'Scanning code patterns', status: 'active' as const, estimatedTime: '2m' },
    { id: 'security', label: 'Security vulnerability assessment', status: 'pending' as const, estimatedTime: '1m 30s' },
    { id: 'performance', label: 'Performance analysis', status: 'pending' as const, estimatedTime: '1m' },
    { id: 'recommendations', label: 'Generating recommendations', status: 'pending' as const, estimatedTime: '45s' }
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Enhanced Loading States Demo</h1>
        <p className="text-muted-foreground">
          Showcasing advanced loading patterns with skeleton screens, progress indicators, and smooth animations.
        </p>
      </div>

      <Tabs defaultValue="skeletons" className="space-y-6">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="skeletons">Skeleton Screens</TabsTrigger>
          <TabsTrigger value="progress">Progress Indicators</TabsTrigger>
          <TabsTrigger value="staggered">Staggered Animation</TabsTrigger>
          <TabsTrigger value="inline">Inline Loading</TabsTrigger>
          <TabsTrigger value="analysis">Analysis Flow</TabsTrigger>
        </TabsList>

        <TabsContent value="skeletons" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Skeleton Screens with Shimmer Effects
              </CardTitle>
              <CardDescription>
                Realistic placeholder content that matches the final layout exactly
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <Button onClick={() => handleStartDemo('dashboard')}>
                  <Play className="h-4 w-4 mr-2" />
                  Dashboard Loading
                </Button>
                <Button variant="outline" onClick={() => handleStartDemo('search')}>
                  <Search className="h-4 w-4 mr-2" />
                  Search Loading
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Dashboard Cards</h4>
                <ProgressiveLoading
                  isLoading={isLoading}
                  skeleton={() => (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {dashboardCards}
                    </div>
                  )}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Card key={i} className="p-6">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Metric {i + 1}</span>
                            <Badge variant="secondary">Live</Badge>
                          </div>
                          <div className="text-2xl font-bold">
                            {Math.floor(Math.random() * 100)}%
                          </div>
                          <div className="text-xs text-muted-foreground">
                            +{Math.floor(Math.random() * 10)}% from last week
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ProgressiveLoading>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Chart Skeleton</h4>
                <ChartSkeleton height={250} />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Search Results</h4>
                {searchLoading ? (
                  <SearchResultsSkeleton count={4} />
                ) : (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Card key={i} className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <Search className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">Search Result {i + 1}</h4>
                            <p className="text-sm text-muted-foreground">
                              This is a sample search result with relevant content...
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Badge variant="secondary">Tag 1</Badge>
                              <Badge variant="secondary">Tag 2</Badge>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Model Comparison</h4>
                <ModelComparisonSkeleton />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Timer className="h-5 w-5" />
                Multi-Step Progress Indicators
              </CardTitle>
              <CardDescription>
                Show current step, estimated time, and progress through complex processes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <Button onClick={() => handleStartDemo('export')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Progress
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Multi-Step Progress</h4>
                <MultiStepProgress
                  steps={mockProgressSteps}
                  currentStep="scan"
                  showEstimatedTime={true}
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Export Progress</h4>
                {showExport ? (
                  <ExportProgress
                    stage={currentExportStage}
                    progress={exportProgress}
                    filename="dashboard_report.pdf"
                  />
                ) : (
                  <Card className="p-6 max-w-md mx-auto">
                    <div className="text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="rounded-full bg-muted p-3">
                          <Download className="h-6 w-6 text-muted-foreground" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-medium">Ready to Export</h3>
                        <p className="text-sm text-muted-foreground">
                          Click the button above to start the export process
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staggered" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Staggered Animations
              </CardTitle>
              <CardDescription>
                Content appears sequentially with smooth animations for better perceived performance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <Button onClick={() => window.location.reload()}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reload Page (See Stagger Effect)
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Staggered Card Animation</h4>
                <StaggeredLoader isLoading={false}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-medium">
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="font-medium">Card {i + 1}</h4>
                          <p className="text-sm text-muted-foreground">
                            This card appears with animation delay {(i + 1) * 100}ms
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </StaggeredLoader>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inline" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Loader2 className="h-5 w-5" />
                Inline Loading States
              </CardTitle>
              <CardDescription>
                Subtle loading indicators for specific actions and updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <Button onClick={() => handleStartDemo('refresh')}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Test Refresh
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Chart with Inline Loading</h4>
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium">Performance Metrics</h4>
                    <div className="flex items-center gap-2">
                      {isRefreshing && <InlineChartLoading />}
                      <Button variant="ghost" size="sm">
                        <InlineRefreshIcon isRefreshing={isRefreshing} />
                      </Button>
                    </div>
                  </div>
                  <div className="h-64 bg-muted rounded flex items-center justify-center">
                    <span className="text-muted-foreground">Chart Content</span>
                  </div>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitCompare className="h-5 w-5" />
                Analysis Progress Flow
              </CardTitle>
              <CardDescription>
                Complete analysis workflow with realistic timing and progress updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <Button onClick={() => handleStartDemo('analysis')}>
                  <Play className="h-4 w-4 mr-2" />
                  Start Analysis
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">AI Code Analysis Progress</h4>
                {showAnalysis ? (
                  <AnalysisProgress />
                ) : (
                  <Card className="p-6 max-w-lg mx-auto">
                    <div className="text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="rounded-full bg-muted p-3">
                          <GitCompare className="h-6 w-6 text-muted-foreground" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-medium">Ready to Analyze</h3>
                        <p className="text-sm text-muted-foreground">
                          Click the button above to start a realistic analysis simulation
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}