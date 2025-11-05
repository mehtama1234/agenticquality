import React from 'react';
import { 
  Search, 
  FileText, 
  BarChart3, 
  Settings, 
  Zap, 
  Brain, 
  Database,
  Wifi,
  WifiOff,
  AlertCircle,
  Plus,
  ArrowRight,
  RefreshCw,
  Rocket,
  Lightbulb,
  Filter,
  Scale,
  Sparkles,
  Target,
  PlayCircle,
  Download
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { cn } from '../ui/utils';

interface EmptyStateProps {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'secondary';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ 
  icon: Icon = FileText, 
  title, 
  description, 
  action, 
  secondaryAction,
  className 
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center min-h-[400px] p-8 text-center', className)}>
      <div className="flex flex-col items-center space-y-6 max-w-md">
        {/* Friendly illustration */}
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-6">
            <Icon className="h-12 w-12 text-blue-600 dark:text-blue-400" aria-label="Empty state icon" />
          </div>
          <div className="absolute -top-1 -right-1 rounded-full bg-blue-100 dark:bg-blue-900/40 p-1">
            <Sparkles className="h-4 w-4 text-blue-500" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-foreground" aria-label={`Empty state: ${title}`}>{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
        
        {(action || secondaryAction) && (
          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
            {action && (
              <Button 
                onClick={action.onClick} 
                variant={action.variant || 'default'}
                className="flex-1 sm:flex-none"
              >
                <Plus className="h-4 w-4 mr-2" />
                {action.label}
              </Button>
            )}
            {secondaryAction && (
              <Button 
                onClick={secondaryAction.onClick} 
                variant="outline"
                className="flex-1 sm:flex-none"
              >
                {secondaryAction.label}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Enhanced empty states with engaging illustrations and helpful actions

export function WelcomeToDashboard({ onStartAnalysis, onLoadExamples }: { 
  onStartAnalysis: () => void;
  onLoadExamples: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] p-8 text-center">
      <div className="flex flex-col items-center space-y-6 max-w-lg">
        {/* Rocket + Lightbulb illustration */}
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-8">
            <div className="relative">
              <Rocket className="h-16 w-16 text-blue-600 dark:text-blue-400" />
              <div className="absolute -top-2 -right-2 rounded-full bg-yellow-100 dark:bg-yellow-900/40 p-2">
                <Lightbulb className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </div>
          <div className="absolute -top-2 -right-2 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/40 dark:to-purple-900/40 p-2 animate-pulse">
            <Sparkles className="h-5 w-5 text-purple-500" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-xl font-medium text-foreground">Welcome to 6D Intelligence</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Start your first AI analysis to see comprehensive insights about your code quality, 
            security, performance, and get intelligent model recommendations.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 pt-6 w-full max-w-sm">
          <Button 
            onClick={onStartAnalysis}
            className="flex-1 text-sm"
          >
            <Zap className="h-4 w-4 mr-2" />
            Start Analysis
          </Button>
          <Button 
            onClick={onLoadExamples}
            variant="outline"
            className="flex-1 text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Load Examples
          </Button>
        </div>
      </div>
    </div>
  );
}

export function NoPatternMatches({ 
  onClearFilters, 
  onBrowseAll,
  onLoadExamples 
}: { 
  onClearFilters: () => void;
  onBrowseAll: () => void;
  onLoadExamples: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <div className="flex flex-col items-center space-y-6 max-w-md">
        {/* Magnifying glass with patterns illustration */}
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-orange-50 to-pink-50 dark:from-orange-950/20 dark:to-pink-950/20 p-6">
            <div className="relative">
              <Search className="h-12 w-12 text-orange-600 dark:text-orange-400" />
              <div className="absolute -bottom-1 -right-1 rounded-full bg-pink-100 dark:bg-pink-900/40 p-1">
                <Filter className="h-4 w-4 text-pink-600 dark:text-pink-400" />
              </div>
            </div>
          </div>
          <div className="absolute -top-1 -right-1 rounded-full bg-orange-100 dark:bg-orange-900/40 p-1">
            <Target className="h-4 w-4 text-orange-500" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-foreground" aria-label="No patterns found">No patterns found</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We couldn't find any patterns matching your current filters or search terms. 
            Try adjusting your criteria or explore all available patterns.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
          <Button 
            onClick={onClearFilters}
            variant="default"
            className="flex-1 sm:flex-none text-sm"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
          <Button 
            onClick={onBrowseAll}
            variant="outline"
            className="flex-1 sm:flex-none text-sm"
          >
            Browse Patterns
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
        
        <Button 
          onClick={onLoadExamples}
          variant="ghost"
          size="sm"
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="h-3 w-3 mr-2" />
          Load Examples
        </Button>
      </div>
    </div>
  );
}

export function NoRealityCheckData({ 
  onStartAnalysis,
  onLoadExamples 
}: { 
  onStartAnalysis: () => void;
  onLoadExamples: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <div className="flex flex-col items-center space-y-6 max-w-md">
        {/* Balance scale illustration */}
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/20 dark:to-teal-950/20 p-6">
            <Scale className="h-12 w-12 text-green-600 dark:text-green-400" />
          </div>
          <div className="absolute -top-1 -right-1 rounded-full bg-teal-100 dark:bg-teal-900/40 p-1 animate-pulse">
            <Sparkles className="h-4 w-4 text-teal-500" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-foreground" aria-label="No reality checks yet">No reality checks yet</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Complete an AI analysis to see honest, real-world performance metrics and 
            understand how your models actually perform beyond theoretical benchmarks.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
          <Button 
            onClick={onStartAnalysis}
            className="flex-1 sm:flex-none text-sm"
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            Start Analysis
          </Button>
          <Button 
            onClick={onLoadExamples}
            variant="outline"
            className="flex-1 sm:flex-none text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Load Examples
          </Button>
        </div>
      </div>
    </div>
  );
}

export function NoAdvancedVisualizationsData({ 
  onStartAnalysis,
  onLoadExamples 
}: { 
  onStartAnalysis: () => void;
  onLoadExamples: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <div className="flex flex-col items-center space-y-6 max-w-md">
        {/* 3D Chart illustration */}
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 p-6">
            <div className="relative">
              <BarChart3 className="h-12 w-12 text-purple-600 dark:text-purple-400" />
              <div className="absolute -top-1 -right-1 rounded-full bg-pink-100 dark:bg-pink-900/40 p-1">
                <Sparkles className="h-4 w-4 text-pink-600 dark:text-pink-400" />
              </div>
            </div>
          </div>
          <div className="absolute -bottom-1 -left-1 rounded-full bg-purple-100 dark:bg-purple-900/40 p-1 animate-pulse">
            <Target className="h-4 w-4 text-purple-500" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-foreground" aria-label="No visualization data">No visualization data</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Complete some AI analyses to unlock advanced 3D visualizations, 
            interactive charts, and deep dive analytics for your model performance.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
          <Button 
            onClick={onStartAnalysis}
            className="flex-1 sm:flex-none text-sm"
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            Start Analysis
          </Button>
          <Button 
            onClick={onLoadExamples}
            variant="outline"
            className="flex-1 sm:flex-none text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Load Examples
          </Button>
        </div>
      </div>
    </div>
  );
}

export function No6DAnalysisData({ 
  onStartAnalysis,
  onLoadExamples 
}: { 
  onStartAnalysis: () => void;
  onLoadExamples: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <div className="flex flex-col items-center space-y-6 max-w-md">
        {/* Hexagon illustration */}
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/20 dark:to-cyan-950/20 p-6">
            <div className="relative transform rotate-12">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-medium text-lg">6D</span>
              </div>
            </div>
          </div>
          <div className="absolute -top-1 -right-1 rounded-full bg-cyan-100 dark:bg-cyan-900/40 p-1 animate-pulse">
            <Sparkles className="h-4 w-4 text-cyan-500" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-foreground" aria-label="No 6D analysis data">No 6D analysis data</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Perform your first AI evaluation to unlock 6-dimensional analysis covering 
            performance, cost, security, reliability, usability, and scalability.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
          <Button 
            onClick={onStartAnalysis}
            className="flex-1 sm:flex-none text-sm"
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            Start Analysis
          </Button>
          <Button 
            onClick={onLoadExamples}
            variant="outline"
            className="flex-1 sm:flex-none text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Load Examples
          </Button>
        </div>
      </div>
    </div>
  );
}

// Specific empty states for different views
export function NoSearchResults({ 
  query, 
  onClearSearch 
}: { 
  query: string; 
  onClearSearch: () => void; 
}) {
  return (
    <EmptyState
      icon={Search}
      title="No results found"
      description={`We couldn't find anything matching "${query}". Try adjusting your search terms.`}
      action={{
        label: 'Clear Search',
        onClick: onClearSearch,
        variant: 'outline'
      }}
    />
  );
}

export function NoEvaluations({ onCreateEvaluation }: { onCreateEvaluation: () => void }) {
  // Dispatch navigation event for better integration
  const handleLearnMore = () => {
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'help' }));
  };

  return (
    <EmptyState
      icon={BarChart3}
      title="No evaluations yet"
      description="Create your first evaluation to start analyzing LLM performance across different benchmarks and metrics."
      action={{
        label: 'Create Evaluation',
        onClick: onCreateEvaluation
      }}
      secondaryAction={{
        label: 'Learn More',
        onClick: handleLearnMore
      }}
    />
  );
}

export function NoModels({ onAddModel }: { onAddModel: () => void }) {
  // Dispatch navigation event for better integration
  const handleViewModels = () => {
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'model-intelligence' }));
  };

  return (
    <EmptyState
      icon={Brain}
      title="No models configured"
      description="Add LLM models from different providers to start running evaluations and comparisons."
      action={{
        label: 'Add Model',
        onClick: onAddModel
      }}
      secondaryAction={{
        label: 'View Models',
        onClick: handleViewModels
      }}
    />
  );
}

export function NoAnalysisData({ onRunAnalysis }: { onRunAnalysis: () => void }) {
  return (
    <EmptyState
      icon={Zap}
      title="No analysis data"
      description="Run your first evaluation to see detailed analysis, patterns, and insights about model performance."
      action={{
        label: 'Start Analysis',
        onClick: onRunAnalysis
      }}
    />
  );
}

export function NoPatterns() {
  return (
    <EmptyState
      icon={Brain}
      title="No patterns detected"
      description="As you run more evaluations, our AI will identify patterns in model behavior and performance trends."
    />
  );
}

export function NoExperiments({ onCreateExperiment }: { onCreateExperiment: () => void }) {
  return (
    <EmptyState
      icon={Database}
      title="No experiments running"
      description="Design and run A/B tests to compare different models, prompts, or configurations side by side."
      action={{
        label: 'Create Experiment',
        onClick: onCreateExperiment
      }}
    />
  );
}

export function NoApiKeys({ onAddApiKey }: { onAddApiKey: () => void }) {
  // Dispatch navigation event for better integration
  const handleSecurityGuide = () => {
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'help' }));
  };

  return (
    <EmptyState
      icon={Settings}
      title="No API keys configured"
      description="Add API keys for LLM providers to enable model evaluation and analysis features."
      action={{
        label: 'Add Key',
        onClick: onAddApiKey
      }}
      secondaryAction={{
        label: 'Security Guide',
        onClick: handleSecurityGuide
      }}
    />
  );
}

// Network and error states
export function OfflineState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <Card className="p-8 text-center max-w-md">
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-full bg-muted p-4">
            <WifiOff className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-medium">You're offline</h3>
            <p className="text-sm text-muted-foreground">
              Check your internet connection and try again.
            </p>
          </div>
          <Button onClick={onRetry} variant="outline" className="text-sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry Connection
          </Button>
        </div>
      </Card>
    </div>
  );
}

export function ConnectionError({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      icon={AlertCircle}
      title="Connection failed"
      description="Unable to connect to our services. Please check your internet connection and try again."
      action={{
        label: 'Retry Connection',
        onClick: onRetry,
        variant: 'outline'
      }}
    />
  );
}

export function MaintenanceMode() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="p-8 text-center max-w-lg">
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-full bg-muted p-4">
            <Settings className="h-8 w-8 text-muted-foreground animate-spin" />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-medium">Under Maintenance</h2>
            <p className="text-sm text-muted-foreground">
              We're performing scheduled maintenance to improve your experience. 
              We'll be back shortly.
            </p>
          </div>
          <Button onClick={() => window.location.reload()} variant="outline" className="text-sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Check Status
          </Button>
        </div>
      </Card>
    </div>
  );
}

// Contextual empty states with more specific guidance
export function NoRecentActivity() {
  return (
    <div className="text-center py-8 text-muted-foreground">
      <BarChart3 className="h-8 w-8 mx-auto mb-3 opacity-50" />
      <p className="text-sm">No recent activity</p>
      <p className="text-xs mt-1">Activity will appear here as you use the platform</p>
    </div>
  );
}

export function NoNotifications() {
  return (
    <div className="text-center py-8 text-muted-foreground">
      <div className="rounded-full bg-muted p-3 w-fit mx-auto mb-3">
        <Wifi className="h-5 w-5" />
      </div>
      <p className="text-sm">All caught up!</p>
      <p className="text-xs mt-1">No new notifications</p>
    </div>
  );
}