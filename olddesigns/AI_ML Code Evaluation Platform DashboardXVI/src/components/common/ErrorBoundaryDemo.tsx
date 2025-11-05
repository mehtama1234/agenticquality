/**
 * Error Boundary Demonstration Component
 * 
 * This component demonstrates the error boundary implementation and provides
 * tools for testing error handling in different scenarios.
 */

import React, { useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Bug, 
  Zap, 
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import { theme, getTextClass, getColorClass } from '../../src/lib/theme';

// Component that intentionally throws errors for testing
function ErrorThrowingComponent({ shouldError, errorType, message }: { 
  shouldError: boolean; 
  errorType: 'render' | 'async' | 'network';
  message?: string;
}) {
  if (shouldError && errorType === 'render') {
    throw new Error(message || 'Intentional render error for testing');
  }

  if (shouldError && errorType === 'async') {
    React.useEffect(() => {
      setTimeout(() => {
        throw new Error(message || 'Intentional async error for testing');
      }, 100);
    }, []);
  }

  if (shouldError && errorType === 'network') {
    throw new Error(message || 'Network request failed - simulated error');
  }

  return (
    <div className={`p-4 rounded-lg border-2 border-[${theme.colors.success}] ${getColorClass('success', 'bg')}/10`}>
      <div className="flex items-center gap-2 mb-2">
        <CheckCircle className={`h-5 w-5 ${getColorClass('success', 'text')}`} />
        <span className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')}`}>
          Component loaded successfully
        </span>
      </div>
      <p className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
        This component is working normally. Toggle the error switches to test error boundaries.
      </p>
    </div>
  );
}

// Mock problematic components for testing
function ProblematicDashboardSection({ shouldError }: { shouldError: boolean }) {
  if (shouldError) {
    throw new Error('Dashboard metrics service unavailable');
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className={getTextClass('lg', 'medium')}>Dashboard Metrics</CardTitle>
        <CardDescription>Real-time performance data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('primary', 'text')}`}>95%</div>
            <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>Success Rate</div>
          </div>
          <div className="text-center">
            <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('success', 'text')}`}>$23.50</div>
            <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>Daily Cost</div>
          </div>
          <div className="text-center">
            <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('warning', 'text')}`}>2.1s</div>
            <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>Avg Response</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProblematicModelSelector({ shouldError }: { shouldError: boolean }) {
  if (shouldError) {
    throw new Error('Model API endpoint unreachable');
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className={getTextClass('lg', 'medium')}>AI Model Selection</CardTitle>
        <CardDescription>Choose the best model for your task</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <span className={getTextClass('sm', 'medium')}>GPT-4</span>
            <Badge variant="default">Recommended</Badge>
          </div>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <span className={getTextClass('sm')}>Claude-3</span>
            <Badge variant="secondary">Good</Badge>
          </div>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <span className={getTextClass('sm')}>GPT-3.5</span>
            <Badge variant="outline">Basic</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ErrorBoundaryDemo() {
  const [componentError, setComponentError] = useState(false);
  const [dashboardError, setDashboardError] = useState(false);
  const [modelSelectorError, setModelSelectorError] = useState(false);
  const [errorType, setErrorType] = useState<'render' | 'async' | 'network'>('render');

  const errorScenarios = [
    {
      id: 'component',
      name: 'Component Level',
      description: 'Test individual component failure',
      isActive: componentError,
      toggle: () => setComponentError(!componentError),
      level: 'component' as const
    },
    {
      id: 'dashboard',
      name: 'Dashboard Section',
      description: 'Test dashboard metrics failure',
      isActive: dashboardError,
      toggle: () => setDashboardError(!dashboardError),
      level: 'component' as const
    },
    {
      id: 'modelSelector',
      name: 'Model Selector',
      description: 'Test model selection failure',
      isActive: modelSelectorError,
      toggle: () => setModelSelectorError(!modelSelectorError),
      level: 'component' as const
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className={`${getTextClass('xl', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
          Error Boundary Implementation
        </h1>
        <p className={`${getTextClass('base')} ${getColorClass('textSecondary', 'text')}`}>
          This demonstrates how error boundaries protect the application from component failures,
          ensuring a resilient user experience even when individual sections break.
        </p>
      </div>

      {/* Error Boundary Features */}
      <Card>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${getTextClass('lg', 'medium')}`}>
            <ShieldCheck className={`h-5 w-5 ${getColorClass('success', 'text')}`} />
            Error Boundary Features
          </CardTitle>
          <CardDescription>
            Comprehensive error handling with graceful degradation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
                Protection Levels:
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
                  <span className={getTextClass('sm')}>Critical (full app)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
                  <span className={getTextClass('sm')}>Page level sections</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
                  <span className={getTextClass('sm')}>Individual components</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
                Features:
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
                  <span className={getTextClass('sm')}>Custom fallback messages</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
                  <span className={getTextClass('sm')}>Retry functionality</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
                  <span className={getTextClass('sm')}>Error reporting integration</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Testing Controls */}
      <Card>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${getTextClass('lg', 'medium')}`}>
            <Bug className={`h-5 w-5 ${getColorClass('warning', 'text')}`} />
            Error Testing Controls
          </CardTitle>
          <CardDescription>
            Toggle these switches to simulate component failures and test error boundaries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {errorScenarios.map((scenario) => (
              <div key={scenario.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={scenario.id} className={`${getTextClass('sm', 'medium')} cursor-pointer`}>
                      {scenario.name}
                    </Label>
                    <Badge variant={scenario.isActive ? 'destructive' : 'outline'}>
                      {scenario.isActive ? 'Error Active' : 'Normal'}
                    </Badge>
                  </div>
                  <p className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                    {scenario.description}
                  </p>
                </div>
                <Switch
                  id={scenario.id}
                  checked={scenario.isActive}
                  onCheckedChange={scenario.toggle}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Test Components */}
      <div className="space-y-6">
        <h2 className={`${getTextClass('lg', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
          Test Components
        </h2>

        {/* Basic Component Test */}
        <ErrorBoundary 
          fallbackTitle="Basic component error" 
          fallbackMessage="This test component failed to load. Try toggling the error switch above."
        >
          <Card>
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${getTextClass('base', 'medium')}`}>
                <Zap className="h-4 w-4" />
                Basic Component Test
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ErrorThrowingComponent 
                shouldError={componentError} 
                errorType={errorType}
                message="Test component intentionally failed"
              />
            </CardContent>
          </Card>
        </ErrorBoundary>

        {/* Dashboard Section Test */}
        <ErrorBoundary 
          fallbackTitle="Dashboard section error" 
          fallbackMessage="The dashboard metrics couldn't load. Other sections remain functional."
        >
          <ProblematicDashboardSection shouldError={dashboardError} />
        </ErrorBoundary>

        {/* Model Selector Test */}
        <ErrorBoundary 
          fallbackTitle="Model selection error" 
          fallbackMessage="Couldn't load AI models. Try refreshing or check network connection."
        >
          <ProblematicModelSelector shouldError={modelSelectorError} />
        </ErrorBoundary>
      </div>

      {/* Implementation Coverage */}
      <Card>
        <CardHeader>
          <CardTitle className={`${getTextClass('lg', 'medium')}`}>
            Current Implementation Coverage
          </CardTitle>
          <CardDescription>
            Error boundaries are implemented across major application sections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')}`}>
                  ✅ Protected Sections:
                </h4>
                <ul className="space-y-1">
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • App-level critical boundary
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Dashboard main sections
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Model selection components
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Navigation sidebar
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Command palette
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Onboarding flows
                  </li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('primary', 'text')}`}>
                  🔧 Error Boundary Features:
                </h4>
                <ul className="space-y-1">
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Custom fallback messages
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Theme system integration
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Retry functionality
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Error reporting hooks
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • Graceful degradation
                  </li>
                  <li className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                    • HOC wrapper utility
                  </li>
                </ul>
              </div>
            </div>
            
            <div className={`mt-6 p-4 rounded-lg border-2 border-[${theme.colors.success}] ${getColorClass('success', 'bg')}/10`}>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className={`h-5 w-5 ${getColorClass('success', 'text')}`} />
                <span className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')}`}>
                  Implementation Complete
                </span>
              </div>
              <p className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                All major page sections are now wrapped in ErrorBoundary components with appropriate 
                fallback messages. The application will remain functional even when individual 
                components fail.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ErrorBoundaryDemo;