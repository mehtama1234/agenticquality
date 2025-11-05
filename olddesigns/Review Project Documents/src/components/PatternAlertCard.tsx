import { AlertTriangle, TrendingUp, Clock, Target, Lightbulb, Shield, Bug, Zap, Activity, Microscope, Stethoscope, Scan, HeartHandshake } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface PatternAlertCardProps {
  patternId: string;
  title: string;
  description: string;
  frequency: number;
  timeframe: string;
  impact: string;
  recommendation: string;
  severity: 'high' | 'medium' | 'low';
  type: 'error' | 'escalation' | 'performance';
  affected?: string[];
  onApplyFix?: (patternId: string) => void;
  onInvestigate?: (patternId: string) => void;
  isExpanded?: boolean;
}

export function PatternAlertCard({
  patternId,
  title,
  description,
  frequency,
  timeframe,
  impact,
  recommendation,
  severity,
  type,
  affected = [],
  onApplyFix,
  onInvestigate,
  isExpanded = false
}: PatternAlertCardProps) {
  // OKLCH severity colors per design system
  const getSeverityColor = () => {
    switch (severity) {
      case 'high': return 'text-destructive border-destructive bg-destructive/10';
      case 'medium': return 'text-status-review border-status-review bg-status-review-subtle';
      case 'low': return 'text-insight border-insight bg-insight-subtle';
      default: return 'text-muted-foreground border-border bg-muted';
    }
  };

  // Medical/clinical icons per design system semantic usage
  const getTypeIcon = () => {
    switch (type) {
      case 'error': return <Scan className="h-5 w-5 text-white" />; // Diagnostic error/misread
      case 'escalation': return <Stethoscope className="h-5 w-5 text-white" />; // Clinical escalation
      case 'performance': return <Microscope className="h-5 w-5 text-white" />; // Performance analysis
      default: return <HeartHandshake className="h-5 w-5 text-white" />; // General medical care
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case 'error': return 'text-destructive';
      case 'escalation': return 'text-status-review';
      case 'performance': return 'text-insight';
      default: return 'text-muted-foreground';
    }
  };

  // Clean card styling with accent borders per design system
  const cardClasses = `
    p-6 hover-sophisticated transition-all duration-300 relative
    ${severity === 'high' ? 'glass-accent-error pulse-critical pattern-alert-high' : ''}
    ${severity === 'medium' ? 'glass-accent-warning pattern-alert-medium' : ''}
    ${severity === 'low' ? 'glass-accent-active' : ''}
  `.trim();

  return (
    <div className={cardClasses}>
      {/* Header with Icon Container */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Icon Container - Semantic background per design system */}
          <div className={`
            w-10 h-10 rounded-lg flex items-center justify-center
            ${type === 'error' ? 'bg-destructive text-white' : ''}
            ${type === 'escalation' ? 'bg-status-review text-white' : ''}
            ${type === 'performance' ? 'bg-insight text-white' : ''}
          `}>
            {getTypeIcon()}
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-1">
              {severity === 'high' && (
                <div className="status-high-priority">
                  HIGH PRIORITY
                </div>
              )}
              {severity === 'medium' && (
                <Badge variant="outline" className="text-xs font-medium text-warning border-warning bg-warning-subtle">
                  MEDIUM PRIORITY
                </Badge>
              )}
              {severity === 'low' && (
                <Badge variant="outline" className="text-xs font-medium text-insight border-insight bg-insight-subtle">
                  LOW PRIORITY
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-base mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground font-normal">{description}</p>
          </div>
        </div>

        {/* Critical Warning Indicator */}
        {severity === 'high' && (
          <div className="w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center">
            <AlertTriangle className="h-4 w-4 pulse-critical" />
          </div>
        )}
      </div>

      {/* Pattern Metrics with Enhanced Styling */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-subtle-neutral p-4 text-center">
          <div className={`${severity === 'high' ? 'metric-warning' : severity === 'medium' ? 'metric-insight' : 'metric-large'}`}>
            {frequency}
          </div>
          <div className="text-sm text-muted-foreground font-normal">Failures in {timeframe}</div>
        </div>
        <div className="bg-subtle-neutral p-4 text-center">
          <div className="metric-large">{Math.ceil(frequency * 3.7)}</div>
          <div className="text-sm text-muted-foreground font-normal">Similar cases affected</div>
        </div>
      </div>

      {/* Impact Statement with Enhanced Styling */}
      <div className={`
        p-4 mb-4
        ${severity === 'high' ? 'bg-subtle-warning' : ''}
        ${severity === 'medium' ? 'bg-subtle-warning' : ''}
        ${severity === 'low' ? 'bg-subtle-success' : ''}
      `}>
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-4 w-4 text-destructive" />
          <span className="text-sm font-semibold text-foreground">Impact</span>
        </div>
        <p className="text-sm font-medium text-foreground mb-4">Affecting <span className="metric-primary">234</span> daily decisions</p>
        
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="h-4 w-4 text-insight" />
          <span className="text-sm font-semibold text-foreground">Recommendation</span>
        </div>
        <p className="text-sm text-insight font-medium">{recommendation}</p>
      </div>

      {/* Affected Systems */}
      {affected.length > 0 && (
        <div className="mb-4">
          <div className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Shield className="h-4 w-4 text-muted-foreground" />
            Affected Systems ({affected.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {affected.map((system, idx) => (
              <Badge key={idx} variant="outline" className="text-xs font-medium">
                {system}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Expanded Technical Details */}
      {isExpanded && (
        <div className="border-t border-border pt-4 mb-4">
          <div className="glass-morphism-subtle p-3 rounded-lg space-y-3">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground font-normal">Pattern ID:</span>
                <span className="font-medium">{patternId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-normal">Type:</span>
                <span className={`font-semibold ${getTypeColor()}`}>{type.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-normal">First Detected:</span>
                <span className="font-medium">2 hours ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-normal">Confidence:</span>
                <span className="font-bold text-confidence-high">92%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 mb-4">
        <Button 
          size="sm" 
          variant="outline"
          onClick={() => onInvestigate?.(patternId)}
          className="hover-sophisticated instant-feedback flex-1 font-medium"
        >
          <Activity className="h-3 w-3 mr-1" />
          Investigate
        </Button>
        {(type === 'error' || severity === 'high') && (
          <Button 
            size="sm"
            onClick={() => onApplyFix?.(patternId)}
            className={`
              hover-sophisticated instant-feedback flex-1 font-medium
              ${severity === 'high' ? 'bg-destructive text-white hover:bg-destructive/90' : ''}
            `}
          >
            <Zap className="h-3 w-3 mr-1" />
            Apply Fix
          </Button>
        )}
      </div>

      {/* Footer with Timing */}
      <div className="flex items-center justify-between text-sm pt-3 border-t border-border">
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span className="font-normal">Last detected: 5 min ago</span>
        </span>
        <span className={`font-medium ${getTypeColor()}`}>
          {type.toUpperCase()} • {frequency} failures
        </span>
      </div>

      {/* Real-time Pulse for High Severity */}
      {severity === 'high' && (
        <div className="absolute top-4 right-4">
          <div className="w-2 h-2 rounded-full bg-destructive pulse-critical"></div>
        </div>
      )}
      
      {/* Additional Reasoning Button for Complex Cases */}
      {(severity === 'high' || type === 'performance') && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button 
            variant="outline" 
            className="w-full justify-center gap-2 text-sm font-medium hover-sophisticated"
            onClick={() => console.log('View chain of thought for:', patternId)}
          >
            <Activity className="h-4 w-4" />
            View Chain of Thought Reasoning
          </Button>
        </div>
      )}
    </div>
  );
}