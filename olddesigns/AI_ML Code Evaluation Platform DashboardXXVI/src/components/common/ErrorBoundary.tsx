import React, { Component, ErrorInfo, ReactNode, useState } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw, Home, Send, ChevronDown, ChevronUp, Copy, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { isDevelopment, isProduction } from '../../lib/env';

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
  retryCount: number;
}

// Collapsible Error Details Component
function ErrorDetails({ error, errorInfo }: { error?: Error; errorInfo?: ErrorInfo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const errorDetails = {
    message: error?.message || 'Unknown error',
    stack: error?.stack || 'No stack trace available',
    componentStack: errorInfo?.componentStack || 'No component stack available',
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href
  };

  const handleCopyDetails = async () => {
    const detailsText = `
Error Report:
- Message: ${errorDetails.message}
- Timestamp: ${errorDetails.timestamp}
- URL: ${errorDetails.url}
- User Agent: ${errorDetails.userAgent}

Stack Trace:
${errorDetails.stack}

Component Stack:
${errorDetails.componentStack}
    `.trim();

    try {
      await navigator.clipboard.writeText(detailsText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy error details:', err);
    }
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
      <CollapsibleTrigger asChild>
        <Button 
          variant="ghost" 
          className="w-full justify-between p-2 h-auto text-sm text-muted-foreground hover:text-foreground"
        >
          <span>Technical Details</span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-3 mt-2">
        <Separator />
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">Error ID: {Date.now()}</Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyDetails}
              className="h-8 px-2 text-xs"
            >
              {copied ? (
                <>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 mr-1" />
                  Copy Details
                </>
              )}
            </Button>
          </div>
          
          <div className="bg-muted/50 p-3 rounded-md text-xs space-y-2">
            <div>
              <div className="font-medium text-foreground mb-1">Error Message:</div>
              <div className="text-muted-foreground font-mono break-all">{errorDetails.message}</div>
            </div>
            
            <div>
              <div className="font-medium text-foreground mb-1">Time:</div>
              <div className="text-muted-foreground">{new Date(errorDetails.timestamp).toLocaleString()}</div>
            </div>
            
            <div>
              <div className="font-medium text-foreground mb-1">Component Stack:</div>
              <div className="text-muted-foreground font-mono text-xs max-h-20 overflow-y-auto whitespace-pre-wrap">
                {errorDetails.componentStack}
              </div>
            </div>
            
            {isDevelopment() && (
              <div>
                <div className="font-medium text-foreground mb-1">Stack Trace:</div>
                <div className="text-muted-foreground font-mono text-xs max-h-32 overflow-y-auto whitespace-pre-wrap">
                  {errorDetails.stack}
                </div>
              </div>
            )}
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    retryCount: 0
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, retryCount: 0 };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo
    });

    // Track error for analytics (in production)
    if (isProduction()) {
      // Example: analytics.track('error_boundary_triggered', {
      //   error: error.message,
      //   level: this.props.level,
      //   componentStack: errorInfo.componentStack
      // });
    }
  }

  private handleRetry = () => {
    this.setState(prevState => ({ 
      hasError: false, 
      error: undefined, 
      errorInfo: undefined,
      retryCount: prevState.retryCount + 1
    }));
  };

  private handleReloadPage = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  private handleReportIssue = () => {
    const subject = encodeURIComponent('Bug Report: Application Error');
    const body = encodeURIComponent(`
Error Report:
- Message: ${this.state.error?.message}
- Level: ${this.props.level}
- Retry Count: ${this.state.retryCount}
- Timestamp: ${new Date().toISOString()}
- URL: ${window.location.href}
- User Agent: ${navigator.userAgent}

Component Stack:
${this.state.errorInfo?.componentStack}

Stack Trace:
${this.state.error?.stack}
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
          <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <Card className="w-full max-w-lg border-destructive">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                </div>
                <CardTitle className="text-xl text-foreground">
                  {this.props.fallbackTitle || 'Application Error'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center">
                  {this.props.fallbackMessage || 'Something went wrong and the application needs to be reloaded. Your work may be lost.'}
                </p>
                
                <div className="space-y-2">
                  <Button 
                    onClick={this.handleReloadPage} 
                    className="w-full"
                    size="lg"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reload Page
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

                <ErrorDetails error={this.state.error} errorInfo={this.state.errorInfo} />
              </CardContent>
            </Card>
          </div>
        );
      }

      // Page-level errors
      if (level === 'page') {
        return (
          <div className="flex-1 flex items-center justify-center p-6">
            <Card className="w-full max-w-lg border-warning">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-warning/10 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                  </div>
                </div>
                <CardTitle className="text-lg text-foreground">
                  {this.props.fallbackTitle || 'Page Error'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center">
                  {this.props.fallbackMessage || 'This page encountered an error. You can try again or go back to the dashboard.'}
                </p>
                
                <div className="flex gap-2 justify-center">
                  <Button onClick={this.handleRetry} variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Try Again
                  </Button>
                  <Button onClick={this.handleGoHome}>
                    <Home className="h-4 w-4 mr-2" />
                    Go Home
                  </Button>
                </div>

                <ErrorDetails error={this.state.error} errorInfo={this.state.errorInfo} />
              </CardContent>
            </Card>
          </div>
        );
      }

      // Component-level errors (inline) - Enhanced with all requirements
      return (
        <Card className="border-warning bg-background">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-warning/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="h-4 w-4 text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground">
                  {this.props.fallbackTitle || 'Something went wrong'}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {this.props.fallbackMessage || 'This section failed to load. The rest of the app should work normally.'}
                </p>
              </div>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <Button
                onClick={this.handleRetry}
                variant="outline"
                size="sm"
                className="text-xs"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Try Again
              </Button>
              <Button
                onClick={this.handleReloadPage}
                size="sm"
                className="text-xs"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Reload Page
              </Button>
              <Button
                onClick={this.handleReportIssue}
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground"
              >
                <Send className="h-3 w-3 mr-1" />
                Report Issue
              </Button>
            </div>

            <ErrorDetails error={this.state.error} errorInfo={this.state.errorInfo} />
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