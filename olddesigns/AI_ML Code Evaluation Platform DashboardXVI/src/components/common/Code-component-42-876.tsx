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
  RefreshCw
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
    <Card className={cn('p-8 text-center', className)}>
      <div className="flex flex-col items-center space-y-4">
        <div className="rounded-full bg-muted p-4">
          <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">{description}</p>
        </div>
        {(action || secondaryAction) && (
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {action && (
              <Button onClick={action.onClick} variant={action.variant || 'default'}>
                <Plus className="h-4 w-4 mr-2" />
                {action.label}
              </Button>
            )}
            {secondaryAction && (
              <Button onClick={secondaryAction.onClick} variant="outline">
                {secondaryAction.label}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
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
        onClick: () => window.open('https://docs.example.com/evaluations', '_blank')
      }}
    />
  );
}

export function NoModels({ onAddModel }: { onAddModel: () => void }) {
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
        label: 'View Supported Models',
        onClick: () => window.open('https://docs.example.com/models', '_blank')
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
  return (
    <EmptyState
      icon={Settings}
      title="No API keys configured"
      description="Add API keys for LLM providers to enable model evaluation and analysis features."
      action={{
        label: 'Add API Key',
        onClick: onAddApiKey
      }}
      secondaryAction={{
        label: 'Security Guide',
        onClick: () => window.open('https://docs.example.com/security', '_blank')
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
            <h3 className="font-semibold">You're offline</h3>
            <p className="text-muted-foreground">
              Check your internet connection and try again.
            </p>
          </div>
          <Button onClick={onRetry} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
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
        label: 'Retry',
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
            <h2 className="text-lg font-semibold">Under Maintenance</h2>
            <p className="text-muted-foreground">
              We're performing scheduled maintenance to improve your experience. 
              We'll be back shortly.
            </p>
          </div>
          <Button onClick={() => window.location.reload()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Check Again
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