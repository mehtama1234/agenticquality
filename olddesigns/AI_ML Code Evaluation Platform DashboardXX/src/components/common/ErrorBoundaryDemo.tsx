import React, { useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { AlertCircle, Zap, Bug } from 'lucide-react';

// Component that throws an error for testing
function ErrorThrower({ errorType }: { errorType: string }) {
  switch (errorType) {
    case 'render':
      throw new Error('This is a test render error for demonstration purposes');
    case 'async':
      setTimeout(() => {
        throw new Error('This is an async error (will not be caught by error boundary)');
      }, 1000);
      return <div>This will throw an async error in 1 second...</div>;
    case 'network':
      throw new Error('Network request failed: 500 Internal Server Error');
    case 'permission':
      throw new Error('Access denied: Insufficient permissions to view this resource');
    default:
      return <div>No error to throw</div>;
  }
}

// Dashboard component that might fail
function DashboardSection({ shouldFail }: { shouldFail: boolean }) {
  if (shouldFail) {
    throw new Error('Dashboard section failed to load data from API');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Dashboard Section</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">
          This section loaded successfully! No errors here.
        </p>
        <div className="mt-2 space-y-1">
          <div className="h-2 bg-primary/20 rounded"></div>
          <div className="h-2 bg-accent/20 rounded"></div>
        </div>
      </CardContent>
    </Card>
  );
}

// Chart component that might fail
function ChartVisualization({ shouldFail }: { shouldFail: boolean }) {
  if (shouldFail) {
    throw new Error('Chart failed to render: Invalid data format');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Chart Component</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground mb-2">Chart rendered successfully</p>
        <div className="flex gap-1 items-end">
          {[4, 7, 3, 8, 5, 6, 2].map((height, i) => (
            <div 
              key={i} 
              className="bg-primary/60 w-4 rounded-sm" 
              style={{ height: `${height * 4}px` }}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ErrorBoundaryDemo() {
  const [dashboardFail, setDashboardFail] = useState(false);
  const [chartFail, setChartFail] = useState(false);
  const [criticalFail, setCriticalFail] = useState(false);

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-medium text-foreground">Error Boundary Demo</h1>
          <p className="text-sm text-muted-foreground">
            Test error boundaries at different levels: component, page, and critical.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => setDashboardFail(!dashboardFail)}
            variant={dashboardFail ? "destructive" : "outline"}
            size="sm"
          >
            <Bug className="h-3 w-3 mr-1" />
            Toggle Dashboard Error
          </Button>
          <Button
            onClick={() => setChartFail(!chartFail)}
            variant={chartFail ? "destructive" : "outline"}
            size="sm"
          >
            <Zap className="h-3 w-3 mr-1" />
            Toggle Chart Error
          </Button>
          <Button
            onClick={() => setCriticalFail(true)}
            variant="destructive"
            size="sm"
          >
            <AlertCircle className="h-3 w-3 mr-1" />
            Trigger Critical Error
          </Button>
        </div>
      </div>

      <Separator />

      {/* Critical Error Test */}
      <ErrorBoundary level="critical">
        {criticalFail && <ErrorThrower errorType="render" />}
        
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-medium text-foreground mb-2">Component-Level Error Boundaries</h2>
            <p className="text-sm text-muted-foreground mb-4">
              These components are individually wrapped with error boundaries. If one fails, the others continue to work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Dashboard Section with Error Boundary */}
            <ErrorBoundary 
              level="component"
              fallbackTitle="Dashboard Error"
              fallbackMessage="The dashboard section failed to load. Other parts of the app are still working."
            >
              <DashboardSection shouldFail={dashboardFail} />
            </ErrorBoundary>

            {/* Chart with Error Boundary */}
            <ErrorBoundary 
              level="component"
              fallbackTitle="Chart Error"
              fallbackMessage="The chart couldn't be rendered. This might be due to invalid data or a rendering issue."
            >
              <ChartVisualization shouldFail={chartFail} />
            </ErrorBoundary>
          </div>

          {/* Working components to show isolation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ErrorBoundary level="component">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    Working Component 1
                    <Badge variant="outline" className="text-xs">OK</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    This component is working fine, even if others fail.
                  </p>
                </CardContent>
              </Card>
            </ErrorBoundary>

            <ErrorBoundary level="component">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    Working Component 2
                    <Badge variant="outline" className="text-xs">OK</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Error boundaries isolate failures effectively.
                  </p>
                </CardContent>
              </Card>
            </ErrorBoundary>

            <ErrorBoundary level="component">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    Working Component 3
                    <Badge variant="outline" className="text-xs">OK</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    The rest of the application remains functional.
                  </p>
                </CardContent>
              </Card>
            </ErrorBoundary>
          </div>
        </div>
      </ErrorBoundary>

      <Separator />

      {/* Example of Page-Level Error Boundary */}
      <div>
        <h2 className="text-lg font-medium text-foreground mb-2">Page-Level Error Test</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Click the button below to see how a page-level error boundary works.
        </p>
        
        <ErrorBoundary 
          level="page"
          fallbackTitle="Page Loading Error"
          fallbackMessage="This page failed to load completely. You can try again or navigate to another page."
        >
          <Button 
            onClick={() => { throw new Error('Page-level component error for testing'); }}
            variant="outline"
            size="sm"
          >
            Trigger Page Error
          </Button>
        </ErrorBoundary>
      </div>

      <Separator />

      {/* Error Boundary Features */}
      <div>
        <h2 className="text-lg font-medium text-foreground mb-2">Error Boundary Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">✅ Features Implemented</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-xs space-y-1">
                <p>• Friendly error messages</p>
                <p>• "Report Issue" button with email integration</p>
                <p>• "Reload Page" action</p>
                <p>• Collapsible error details section</p>
                <p>• Three error levels: component, page, critical</p>
                <p>• Retry functionality without full reload</p>
                <p>• Copy error details to clipboard</p>
                <p>• Error tracking integration ready</p>
                <p>• Graceful degradation</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">🛡️ Error Isolation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-xs space-y-1">
                <p>• Errors don't crash the entire app</p>
                <p>• Components fail independently</p>
                <p>• User can continue using working features</p>
                <p>• Detailed error information for debugging</p>
                <p>• Multiple recovery options</p>
                <p>• Contextual error messages</p>
                <p>• Error reporting for tracking</p>
                <p>• Development vs production modes</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}