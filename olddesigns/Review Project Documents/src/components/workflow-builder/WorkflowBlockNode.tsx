import React, { useState } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { WorkflowErrorPanel, WorkflowError } from './WorkflowErrorPanel';
import { 
  Shield, 
  Brain, 
  FileText, 
  Zap, 
  Database,
  Eye,
  CheckCircle,
  AlertTriangle,
  Target,
  Activity,
  Upload,
  Download,
  BarChart3,
  Settings,
  Search,
  Calculator,
  RefreshCw,
  Layers,
  Network,
  Cpu,
  TrendingUp,
  XCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

interface BlockData {
  label: string;
  category: 'quality' | 'ai' | 'input' | 'process' | 'output';
  description: string;
  icon: string;
  confidence?: number;
  accuracy?: number;
  status?: 'active' | 'idle' | 'processing' | 'error';
  hasErrors?: boolean;
  errorCount?: number;
  errorSeverity?: 'low' | 'medium' | 'high' | 'critical';
  isDownstreamOfError?: boolean;
  errors?: WorkflowError[];
  // Execution-specific properties
  executionStatus?: 'idle' | 'running' | 'completed' | 'error';
  executionProgress?: number;
  executionMetrics?: {
    processed: number;
    confidence: number;
    accuracy: number;
    timeElapsed: number;
  };
  estimatedTime?: string;
  timeRemaining?: string;
}

const iconMap = {
  shield: Shield,
  brain: Brain,
  fileText: FileText,
  zap: Zap,
  database: Database,
  eye: Eye,
  checkCircle: CheckCircle,
  alertTriangle: AlertTriangle,
  target: Target,
  activity: Activity,
  upload: Upload,
  download: Download,
  barChart3: BarChart3,
  settings: Settings,
  search: Search,
  calculator: Calculator,
  refreshCw: RefreshCw,
  layers: Layers,
  network: Network,
  cpu: Cpu,
  trendingUp: TrendingUp,
  xCircle: XCircle,
  clock: Clock,
  alertCircle: AlertCircle
};

const categoryStyles = {
  quality: {
    shape: 'rounded-rectangle',
    color: 'var(--confidence-high)',
    bg: 'var(--confidence-high-subtle)',
    border: 'var(--confidence-high)'
  },
  ai: {
    shape: 'rounded-rectangle',
    color: 'var(--primary)',
    bg: 'var(--primary-subtle)',
    border: 'var(--primary)'
  },
  input: {
    shape: 'pill-left',
    color: 'var(--info)',
    bg: 'var(--info-subtle)',
    border: 'var(--info)'
  },
  process: {
    shape: 'rectangle',
    color: 'var(--secondary)',
    bg: 'var(--background-elevated)',
    border: 'var(--border-strong)'
  },
  output: {
    shape: 'pill-right',
    color: 'var(--success)',
    bg: 'var(--success-subtle)',
    border: 'var(--success)'
  }
};

export function WorkflowBlockNode({ data, selected }: NodeProps<BlockData>) {
  const [errorPanelOpen, setErrorPanelOpen] = useState(false);
  const [selectedError, setSelectedError] = useState<WorkflowError | null>(null);
  
  const IconComponent = iconMap[data.icon as keyof typeof iconMap] || Shield;
  const style = categoryStyles[data.category];
  
  const getErrorSeverityConfig = (severity: string | undefined) => {
    switch (severity) {
      case 'critical':
        return {
          color: 'var(--destructive)',
          bg: 'var(--destructive-subtle)',
          pulseClass: 'pulse-critical'
        };
      case 'high':
        return {
          color: 'var(--confidence-low)',
          bg: 'var(--confidence-low-subtle)',
          pulseClass: 'pulse-warning'
        };
      case 'medium':
        return {
          color: 'var(--warning)',
          bg: 'var(--warning-subtle)',
          pulseClass: 'pulse-warning'
        };
      case 'low':
        return {
          color: 'var(--info)',
          bg: 'var(--info-subtle)',
          pulseClass: ''
        };
      default:
        return {
          color: 'var(--destructive)',
          bg: 'var(--destructive-subtle)',
          pulseClass: ''
        };
    }
  };

  const handleErrorClick = () => {
    if (data.errors && data.errors.length > 0) {
      setSelectedError(data.errors[0]); // Show first error, could be enhanced to show all
      setErrorPanelOpen(true);
    }
  };
  
  const getShapeStyles = () => {
    const hasErrors = data.hasErrors || data.status === 'error';
    const isDownstream = data.isDownstreamOfError;
    const errorConfig = getErrorSeverityConfig(data.errorSeverity);
    
    let borderColor = selected ? style.color : style.border;
    let borderStyle = 'solid';
    let background = style.bg;
    let opacity = 1;
    
    // Error state styling
    if (hasErrors) {
      borderColor = errorConfig.color;
      borderStyle = 'solid';
      background = errorConfig.bg;
    }
    
    // Downstream error state styling
    if (isDownstream && !hasErrors) {
      opacity = 0.6;
      borderStyle = 'dashed';
      borderColor = 'var(--muted-foreground)';
      background = 'var(--muted)';
    }

    const baseStyles = {
      background,
      borderWidth: '2px',
      borderStyle: borderStyle,
      borderColor: borderColor,
      color: hasErrors ? errorConfig.color : style.color,
      opacity,
      transition: 'all 300ms var(--ease-ui)',
      position: 'relative' as const,
      minWidth: '180px',
      minHeight: '80px'
    };

    switch (style.shape) {
      case 'hexagon':
        // Legacy - now using rounded-rectangle instead
        return {
          ...baseStyles,
          borderRadius: 'var(--radius-xl)'
        };
      case 'rounded-rectangle':
        return {
          ...baseStyles,
          borderRadius: 'var(--radius-xl)'
          // Special quality block styling - distinctive without clipping
        };
      case 'pill-left':
        return {
          ...baseStyles,
          borderRadius: '40px 8px 8px 40px'
        };
      case 'pill-right':
        return {
          ...baseStyles,
          borderRadius: '8px 40px 40px 8px'
        };
      case 'rectangle':
        return {
          ...baseStyles,
          borderRadius: 'var(--radius-md)'
        };
      default:
        return {
          ...baseStyles,
          borderRadius: 'var(--radius-xl)'
        };
    }
  };

  const hasErrors = data.hasErrors || data.status === 'error';
  const isDownstream = data.isDownstreamOfError;
  const errorConfig = getErrorSeverityConfig(data.errorSeverity);
  const shapeStyles = getShapeStyles();

  return (
    <>
      <div 
        className={`glass-morphism-card hover-sophisticated ${
          hasErrors && errorConfig.pulseClass ? errorConfig.pulseClass : ''
        }`}
        style={shapeStyles}
      >
        {/* Input Handle */}
        <Handle
          type="target"
          position={Position.Left}
          style={{
            background: hasErrors ? errorConfig.color : style.color,
            border: `2px solid ${hasErrors ? errorConfig.color : style.color}`,
            width: '12px',
            height: '12px',
            left: '-6px'
          }}
        />

        {/* Error Indicator Badge */}
        {hasErrors && data.errorCount && (
          <div 
            className="absolute -top-2 -right-2 z-10 cursor-pointer"
            onClick={handleErrorClick}
          >
            <div 
              className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                errorConfig.pulseClass
              }`}
              style={{ 
                background: errorConfig.color,
                boxShadow: `0 0 0 2px white, 0 0 8px ${errorConfig.color}50`
              }}
            >
              {data.errorCount}
            </div>
          </div>
        )}

        {/* Downstream Impact Indicator */}
        {isDownstream && !hasErrors && (
          <div className="absolute -top-1 -right-1 z-10">
            <AlertTriangle 
              className="w-4 h-4 text-warning" 
              style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
            />
          </div>
        )}

        {/* Node Content */}
        <div className="p-4 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div 
              className="icon-container icon-container-sm"
              style={{
                background: hasErrors ? errorConfig.bg : style.bg,
                color: hasErrors ? errorConfig.color : style.color,
                border: `1px solid ${hasErrors ? errorConfig.color : style.color}`
              }}
            >
              <IconComponent className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-label truncate">{data.label}</div>
              <div className="text-2xs text-muted-foreground truncate">
                {data.description}
              </div>
              
              {/* Execution Progress */}
              {data.executionStatus === 'running' && data.executionProgress !== undefined && (
                <div className="text-2xs mt-1 text-primary">
                  Processing... {Math.round(data.executionProgress)}%
                </div>
              )}
              
              {/* Time Estimates */}
              {data.estimatedTime && data.executionStatus !== 'completed' && (
                <div className="text-2xs mt-1 text-muted-foreground">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {data.timeRemaining || data.estimatedTime}
                </div>
              )}
              
              {/* Completion Status */}
              {data.executionStatus === 'completed' && (
                <div className="text-2xs mt-1 text-confidence-high">
                  <CheckCircle className="w-3 h-3 inline mr-1" />
                  Completed
                </div>
              )}
              
              {/* Error Summary */}
              {hasErrors && (
                <div className="text-2xs mt-1" style={{ color: errorConfig.color }}>
                  {data.errorCount} error{data.errorCount !== 1 ? 's' : ''} • Click for details
                </div>
              )}
              
              {/* Downstream Message */}
              {isDownstream && !hasErrors && (
                <div className="text-2xs text-warning mt-1">
                  Affected by upstream errors
                </div>
              )}
            </div>
          </div>

          {/* Execution Progress Bar */}
          {data.executionStatus === 'running' && data.executionProgress !== undefined && (
            <div className="mt-2">
              <div className="w-full bg-muted rounded-full h-1.5">
                <div 
                  className="h-1.5 rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${data.executionProgress}%`,
                    background: `linear-gradient(90deg, ${style.color}, ${style.border})`
                  }}
                />
              </div>
            </div>
          )}

          {/* Status Indicators */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge 
                className="text-2xs"
                style={{
                  background: hasErrors ? errorConfig.bg : style.bg,
                  color: hasErrors ? errorConfig.color : style.color,
                  border: `1px solid ${hasErrors ? errorConfig.color : style.color}`
                }}
              >
                {data.category.toUpperCase()}
              </Badge>
              
              {/* Error Status Badge */}
              {hasErrors && (
                <Badge 
                  className="text-2xs cursor-pointer"
                  style={{
                    background: errorConfig.color,
                    color: 'white'
                  }}
                  onClick={handleErrorClick}
                >
                  {data.errorSeverity?.toUpperCase()} ERROR
                </Badge>
              )}
            </div>

            {/* Performance Indicators (only if no errors) */}
            {!hasErrors && (data.category === 'quality' || data.category === 'ai') && (
              <div className="flex items-center gap-2">
                {/* Execution Metrics */}
                {data.executionStatus === 'completed' && data.executionMetrics && (
                  <>
                    <div className="text-2xs">
                      <span className="text-muted-foreground">Conf:</span>
                      <span className="ml-1 font-weight-medium">{data.executionMetrics.confidence.toFixed(1)}%</span>
                    </div>
                    <div className="text-2xs">
                      <span className="text-muted-foreground">Acc:</span>
                      <span className="ml-1 font-weight-medium">{data.executionMetrics.accuracy.toFixed(1)}%</span>
                    </div>
                  </>
                )}
                {/* Regular Metrics */}
                {!data.executionMetrics && data.confidence && (
                  <div className="text-2xs">
                    <span className="text-muted-foreground">Conf:</span>
                    <span className="ml-1 font-weight-medium">{data.confidence}%</span>
                  </div>
                )}
                {!data.executionMetrics && data.accuracy && (
                  <div className="text-2xs">
                    <span className="text-muted-foreground">Acc:</span>
                    <span className="ml-1 font-weight-medium">{data.accuracy}%</span>
                  </div>
                )}
                {/* Status Indicators */}
                {data.executionStatus === 'running' && (
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                )}
                {data.executionStatus === 'completed' && (
                  <div className="w-2 h-2 bg-confidence-high rounded-full" />
                )}
                {data.status === 'active' && !data.executionStatus && (
                  <div className="w-2 h-2 bg-confidence-high rounded-full animate-pulse" />
                )}
              </div>
            )}
          </div>
        </div>

        {/* Output Handle */}
        <Handle
          type="source"
          position={Position.Right}
          style={{
            background: hasErrors ? errorConfig.color : style.color,
            border: `2px solid ${hasErrors ? errorConfig.color : style.color}`,
            width: '12px',
            height: '12px',
            right: '-6px'
          }}
        />

        {/* Selection Indicator */}
        {selected && (
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              border: `3px solid ${hasErrors ? errorConfig.color : style.color}`,
              borderRadius: 'inherit',
              boxShadow: `0 0 0 2px ${hasErrors ? errorConfig.color : style.color}20`
            }}
          />
        )}

        {/* Error Details Button */}
        {hasErrors && (
          <Button
            size="sm"
            variant="ghost"
            className="absolute bottom-2 right-2 h-6 px-2 text-2xs"
            style={{ 
              color: errorConfig.color,
              background: `${errorConfig.color}10`
            }}
            onClick={handleErrorClick}
          >
            <AlertTriangle className="w-3 h-3 mr-1" />
            Debug
          </Button>
        )}
      </div>

      {/* Error Detail Panel */}
      <WorkflowErrorPanel
        error={selectedError}
        open={errorPanelOpen}
        onOpenChange={setErrorPanelOpen}
        onApplyFix={(errorId, fixId) => {
          console.log('Apply fix:', errorId, fixId);
          // Handle fix application
        }}
        onRetryNode={(nodeId) => {
          console.log('Retry node:', nodeId);
          // Handle node retry
        }}
        onIgnoreError={(errorId) => {
          console.log('Ignore error:', errorId);
          // Handle error ignoring
        }}
      />
    </>
  );
}