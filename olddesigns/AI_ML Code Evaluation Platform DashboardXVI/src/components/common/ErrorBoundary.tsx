import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw, Home, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { theme, getTextClass, getColorClass } from '../../src/lib/theme';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  level?: 'page' | 'component' | 'critical';
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo
    });

    // In production, you'd send this to your error tracking service
    if (process.env.NODE_ENV === 'production') {
      // Example: Sentry.captureException(error, { contexts: { react: errorInfo } });
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  private handleReportIssue = () => {
    const subject = encodeURIComponent('Bug Report: Application Error');
    const body = encodeURIComponent(`
Error: ${this.state.error?.message}
Stack: ${this.state.error?.stack}
Component Stack: ${this.state.errorInfo?.componentStack}
User Agent: ${navigator.userAgent}
Timestamp: ${new Date().toISOString()}
    `);
    
    window.open(`mailto:support@example.com?subject=${subject}&body=${body}`);
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { level = 'component' } = this.props;

      // Critical errors take over the entire screen
      if (level === 'critical') {
        return (
          <div className={`min-h-screen ${getColorClass('background', 'bg')} flex items-center justify-center p-4`}>
            <Card className={`w-full max-w-md border-2 border-[${theme.colors.destructive}]`}>
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <AlertTriangle className={`h-12 w-12 ${getColorClass('destructive', 'text')}`} />
                </div>
                <h2 className={`${getTextClass('lg', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {this.props.fallbackTitle || 'Application Error'}
                </h2>
                <p className={`${getTextClass('base')} ${getColorClass('textSecondary', 'text')}`}>
                  {this.props.fallbackMessage || 'Something went wrong. Please try refreshing the page or contact support if the problem persists.'}
                </p>
                <div className="space-y-2">
                  <Button 
                    onClick={() => window.location.reload()} 
                    className={`w-full ${getColorClass('primary', 'bg')} hover:${getColorClass('primaryHover', 'bg')} ${getColorClass('background', 'text')}`}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Page
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={this.handleReportIssue} 
                    className="w-full"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Report Issue
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      }

      // Page-level errors
      if (level === 'page') {
        return (
          <div className="flex-1 flex items-center justify-center p-6">
            <Card className={`w-full max-w-lg border-2 border-[${theme.colors.warning}]`}>
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <AlertTriangle className={`h-10 w-10 ${getColorClass('warning', 'text')}`} />
                </div>
                <h3 className={`${getTextClass('lg', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {this.props.fallbackTitle || 'Page Error'}
                </h3>
                <p className={`${getTextClass('base')} ${getColorClass('textSecondary', 'text')}`}>
                  {this.props.fallbackMessage || 'This page encountered an error. Try going back or refreshing.'}
                </p>
                <div className="flex gap-2 justify-center">
                  <Button onClick={this.handleRetry} variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Try Again
                  </Button>
                  <Button 
                    onClick={this.handleGoHome}
                    className={`${getColorClass('primary', 'bg')} hover:${getColorClass('primaryHover', 'bg')} ${getColorClass('background', 'text')}`}
                  >
                    <Home className="h-4 w-4 mr-2" />
                    Go Home
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      }

      // Component-level errors (inline) - matches requirement specification
      return (
        <Card className={`border-2 border-[${theme.colors.warning}] ${getColorClass('background', 'bg')}`}>
          <CardContent className="p-6 text-center space-y-4">
            <div className="flex justify-center">
              <AlertTriangle className={`h-8 w-8 ${getColorClass('warning', 'text')}`} />
            </div>
            
            <h3 className={`${getTextClass('lg', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
              {this.props.fallbackTitle || 'Something went wrong'}
            </h3>
            
            <p className={`${getTextClass('base')} ${getColorClass('textSecondary', 'text')}`}>
              {this.props.fallbackMessage || 'This section failed to load. You can try refreshing or continue using other parts of the app.'}
            </p>
            
            <Button
              onClick={() => window.location.reload()}
              className={`${getColorClass('primary', 'bg')} hover:${getColorClass('primaryHover', 'bg')} ${getColorClass('background', 'text')}`}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh page
            </Button>
          </CardContent>
        </Card>
      );
    }

    return this.props.children;
  }
}

// Higher-order component for easy wrapping
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<Props, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;
  return WrappedComponent;
}