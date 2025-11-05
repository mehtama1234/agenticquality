import React from 'react';
import { AlertTriangle, RefreshCw, Wifi, WifiOff, AlertCircle, HelpCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface ErrorStateProps {
  type: 'network' | 'api' | 'timeout' | 'permission' | 'notFound' | 'maintenance' | 'generic';
  title?: string;
  message?: string;
  onRetry?: () => void;
  onHelp?: () => void;
  showDetails?: boolean;
  details?: string;
}

export function EnhancedErrorState({ 
  type, 
  title, 
  message, 
  onRetry, 
  onHelp, 
  showDetails = false, 
  details 
}: ErrorStateProps) {
  const getErrorConfig = () => {
    switch (type) {
      case 'network':
        return {
          icon: <WifiOff className="h-8 w-8 text-muted-foreground" />,
          defaultTitle: 'Connection Problem',
          defaultMessage: 'Unable to connect to our servers. Please check your internet connection and try again.',
          badge: 'Network Error',
          color: 'destructive' as const
        };
      case 'api':
        return {
          icon: <AlertCircle className="h-8 w-8 text-warning" />,
          defaultTitle: 'Service Unavailable',
          defaultMessage: 'Our analysis service is temporarily unavailable. We\'re working to restore it quickly.',
          badge: 'API Error',
          color: 'secondary' as const
        };
      case 'timeout':
        return {
          icon: <RefreshCw className="h-8 w-8 text-muted-foreground" />,
          defaultTitle: 'Request Timed Out',
          defaultMessage: 'The analysis is taking longer than expected. This usually happens with large codebases.',
          badge: 'Timeout',
          color: 'outline' as const
        };
      case 'permission':
        return {
          icon: <AlertTriangle className="h-8 w-8 text-warning" />,
          defaultTitle: 'Access Denied',
          defaultMessage: 'You don\'t have permission to access this feature. Contact your team admin for access.',
          badge: 'Permission Error',
          color: 'outline' as const
        };
      case 'notFound':
        return {
          icon: <HelpCircle className="h-8 w-8 text-muted-foreground" />,
          defaultTitle: 'Content Not Found',
          defaultMessage: 'The requested analysis or project could not be found. It may have been moved or deleted.',
          badge: 'Not Found',
          color: 'secondary' as const
        };
      case 'maintenance':
        return {
          icon: <AlertTriangle className="h-8 w-8 text-warning" />,
          defaultTitle: 'Scheduled Maintenance',
          defaultMessage: 'We\'re performing scheduled maintenance to improve your experience. Please try again in a few minutes.',
          badge: 'Maintenance',
          color: 'outline' as const
        };
      default:
        return {
          icon: <AlertTriangle className="h-8 w-8 text-destructive" />,
          defaultTitle: 'Something Went Wrong',
          defaultMessage: 'An unexpected error occurred. Please try again or contact support if the problem persists.',
          badge: 'Error',
          color: 'destructive' as const
        };
    }
  };

  const config = getErrorConfig();

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center pb-4">
        <div className="flex justify-center mb-3">
          {config.icon}
        </div>
        <div className="flex justify-center mb-2">
          <Badge variant={config.color}>{config.badge}</Badge>
        </div>
        <CardTitle className="text-lg">
          {title || config.defaultTitle}
        </CardTitle>
        <CardDescription className="text-sm">
          {message || config.defaultMessage}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {showDetails && details && (
          <div className="p-3 bg-muted rounded text-xs">
            <p className="font-medium mb-1">Technical Details:</p>
            <p className="text-muted-foreground">{details}</p>
          </div>
        )}
        <div className="flex gap-2 justify-center">
          {onRetry && (
            <Button onClick={onRetry} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          )}
          {onHelp && (
            <Button variant="outline" onClick={onHelp} className="gap-2">
              <HelpCircle className="h-4 w-4" />
              Get Help
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface EmptyStateProps {
  type: 'noData' | 'noResults' | 'firstTime' | 'filtered';
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EnhancedEmptyState({ 
  type, 
  title, 
  message, 
  actionLabel, 
  onAction, 
  icon 
}: EmptyStateProps) {
  const getEmptyConfig = () => {
    switch (type) {
      case 'noData':
        return {
          defaultTitle: 'No Data Available',
          defaultMessage: 'There\'s no analysis data to display yet. Run your first code analysis to get started.',
          defaultActionLabel: 'Start Analysis',
          defaultIcon: <AlertCircle className="h-8 w-8 text-muted-foreground" />
        };
      case 'noResults':
        return {
          defaultTitle: 'No Results Found',
          defaultMessage: 'Your search didn\'t return any results. Try adjusting your filters or search terms.',
          defaultActionLabel: 'Clear Filters',
          defaultIcon: <HelpCircle className="h-8 w-8 text-muted-foreground" />
        };
      case 'firstTime':
        return {
          defaultTitle: 'Welcome to Code Analysis',
          defaultMessage: 'Get started by selecting your code repository and choosing the analysis tools you need.',
          defaultActionLabel: 'Get Started',
          defaultIcon: <RefreshCw className="h-8 w-8 text-primary" />
        };
      case 'filtered':
        return {
          defaultTitle: 'No Items Match Your Filters',
          defaultMessage: 'Try broadening your search criteria or clearing some filters to see more results.',
          defaultActionLabel: 'Reset Filters',
          defaultIcon: <AlertTriangle className="h-8 w-8 text-muted-foreground" />
        };
      default:
        return {
          defaultTitle: 'Nothing Here Yet',
          defaultMessage: 'Content will appear here once you start using this feature.',
          defaultActionLabel: 'Learn More',
          defaultIcon: <HelpCircle className="h-8 w-8 text-muted-foreground" />
        };
    }
  };

  const config = getEmptyConfig();

  return (
    <Card className="max-w-md mx-auto">
      <CardContent className="text-center p-6">
        <div className="flex justify-center mb-4">
          {icon || config.defaultIcon}
        </div>
        <h3 className="text-lg font-medium mb-2">
          {title || config.defaultTitle}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {message || config.defaultMessage}
        </p>
        {onAction && (
          <Button onClick={onAction}>
            {actionLabel || config.defaultActionLabel}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

interface ProgressiveLoadingProps {
  stage: 'connecting' | 'loading' | 'processing' | 'finalizing';
  progress?: number;
  message?: string;
  estimatedTime?: string;
}

export function ProgressiveLoading({ 
  stage, 
  progress, 
  message, 
  estimatedTime 
}: ProgressiveLoadingProps) {
  const getStageConfig = () => {
    switch (stage) {
      case 'connecting':
        return {
          title: 'Connecting to Analysis Service',
          defaultMessage: 'Establishing secure connection to our code analysis servers...',
          icon: <Wifi className="h-5 w-5 text-primary animate-pulse" />
        };
      case 'loading':
        return {
          title: 'Loading Your Code',
          defaultMessage: 'Scanning your repository and preparing files for analysis...',
          icon: <RefreshCw className="h-5 w-5 text-primary animate-spin" />
        };
      case 'processing':
        return {
          title: 'Analyzing Code Quality',
          defaultMessage: 'Running comprehensive analysis across multiple quality dimensions...',
          icon: <AlertCircle className="h-5 w-5 text-primary animate-pulse" />
        };
      case 'finalizing':
        return {
          title: 'Preparing Results',
          defaultMessage: 'Compiling analysis results and generating insights...',
          icon: <RefreshCw className="h-5 w-5 text-primary animate-spin" />
        };
      default:
        return {
          title: 'Processing',
          defaultMessage: 'Please wait while we process your request...',
          icon: <RefreshCw className="h-5 w-5 text-primary animate-spin" />
        };
    }
  };

  const config = getStageConfig();

  return (
    <Card className="max-w-md mx-auto">
      <CardContent className="text-center p-6">
        <div className="flex justify-center mb-4">
          {config.icon}
        </div>
        <h3 className="text-lg font-medium mb-2">
          {config.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {message || config.defaultMessage}
        </p>
        
        {progress !== undefined && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
        
        {estimatedTime && (
          <p className="text-xs text-muted-foreground mt-3">
            Estimated time remaining: {estimatedTime}
          </p>
        )}
      </CardContent>
    </Card>
  );
}