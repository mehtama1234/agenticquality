import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  XCircle,
  ExternalLink,
  Wrench,
  EyeOff,
  Clock,
  ChevronDown,
  ChevronRight,
  Copy,
  BookOpen
} from 'lucide-react';

export interface AnalysisIssue {
  id: string;
  line: number;
  column?: number;
  severity: 'critical' | 'warning' | 'info' | 'success';
  category: string;
  analyzer: string;
  title: string;
  message: string;
  suggestions: string[];
  codeExample?: string;
  documentation?: string;
  canAutoFix: boolean;
}

interface InlineResultsWidgetProps {
  issue: AnalysisIssue;
  isSelected: boolean;
  onSelect: () => void;
  onFix: () => void;
  onIgnore: () => void;
}

const severityConfig = {
  critical: {
    icon: XCircle,
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    borderColor: 'border-destructive/20',
    badge: 'destructive'
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-warning',
    bgColor: 'bg-warning/10',
    borderColor: 'border-warning/20',
    badge: 'warning'
  },
  info: {
    icon: Info,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/20',
    badge: 'secondary'
  },
  success: {
    icon: CheckCircle,
    color: 'text-success',
    bgColor: 'bg-success/10',
    borderColor: 'border-success/20',
    badge: 'success'
  }
};

export function InlineResultsWidget({
  issue,
  isSelected,
  onSelect,
  onFix,
  onIgnore
}: InlineResultsWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = severityConfig[issue.severity];
  const SeverityIcon = config.icon;

  const handleCopyCode = () => {
    if (issue.codeExample) {
      navigator.clipboard.writeText(issue.codeExample);
    }
  };

  const handleOpenDocs = () => {
    if (issue.documentation) {
      window.open(issue.documentation, '_blank');
    }
  };

  return (
    <Card 
      className={`transition-all duration-200 cursor-pointer ${
        isSelected ? 'ring-2 ring-primary border-primary' : 'hover:border-primary/30'
      } ${config.borderColor}`}
      onClick={onSelect}
    >
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            <div className={`p-1 rounded ${config.bgColor}`}>
              <SeverityIcon className={`h-4 w-4 ${config.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-sm font-medium text-foreground">{issue.title}</h4>
                <Badge variant={config.badge as any} className="text-xs">
                  {issue.severity}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{issue.message}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Line {issue.line}{issue.column ? `:${issue.column}` : ''}</span>
                <span>{issue.analyzer}</span>
                <span>{issue.category}</span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="gap-1"
          >
            {isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
            Details
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 mb-3">
          {issue.canAutoFix && (
            <Button
              variant="default"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onFix();
              }}
              className="gap-2"
            >
              <Wrench className="h-3 w-3" />
              Fix Now
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onIgnore();
            }}
            className="gap-2"
          >
            <EyeOff className="h-3 w-3" />
            Ignore
          </Button>
          {issue.documentation && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenDocs();
              }}
              className="gap-2"
            >
              <BookOpen className="h-3 w-3" />
              Learn More
            </Button>
          )}
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t border-border">
            {/* Suggestions */}
            {issue.suggestions.length > 0 && (
              <div>
                <h5 className="text-sm font-medium text-foreground mb-2">💡 Suggestions:</h5>
                <ul className="space-y-1">
                  {issue.suggestions.map((suggestion, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Code Example */}
            {issue.codeExample && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-sm font-medium text-foreground">Code Example:</h5>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyCode();
                    }}
                    className="gap-2"
                  >
                    <Copy className="h-3 w-3" />
                    Copy
                  </Button>
                </div>
                <div className="relative">
                  <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto">
                    <code>{issue.codeExample}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Additional Actions */}
            <div className="flex items-center gap-2 pt-2 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Snoozing issue for later');
                }}
                className="gap-2"
              >
                <Clock className="h-3 w-3" />
                Snooze
              </Button>
              {issue.documentation && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenDocs();
                  }}
                  className="gap-2"
                >
                  <ExternalLink className="h-3 w-3" />
                  Documentation
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}