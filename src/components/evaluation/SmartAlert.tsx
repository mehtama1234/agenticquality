import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, TrendingDown, DollarSign, Zap, X, Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SmartAlertProps {
  severity: 'critical' | 'warning' | 'info';
  title: string;
  metric: {
    current: number;
    target: number;
    unit?: string;
  };
  rootCause: string;
  impact: {
    revenue?: string;
    customers?: number;
    completion?: string;
  };
  solution: {
    description: string;
    expectedImpact: string;
    autoFixAvailable: boolean;
    confidence: number;
  };
  onAutoFix?: () => void;
  onDismiss?: () => void;
  onSnooze?: (hours: number) => void;
}

export function SmartAlert({
  severity,
  title,
  metric,
  rootCause,
  impact,
  solution,
  onAutoFix,
  onDismiss,
  onSnooze
}: SmartAlertProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDeploying, setIsDeploying] = useState(false);

  const getSeverityStyles = () => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 border-red-300';
      case 'warning':
        return 'bg-yellow-50 border-yellow-300';
      default:
        return 'bg-blue-50 border-blue-300';
    }
  };

  const getSeverityIcon = () => {
    switch (severity) {
      case 'critical':
        return '🔴';
      case 'warning':
        return '🟡';
      default:
        return '🔵';
    }
  };

  const handleAutoFix = async () => {
    setIsDeploying(true);
    // Simulate deployment
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsDeploying(false);
    if (onAutoFix) onAutoFix();
  };

  const gap = metric.current - metric.target;
  const gapPercentage = ((gap / metric.target) * 100).toFixed(1);

  return (
    <div className={cn(
      "rounded-lg border-2 p-4 shadow-lg transition-all",
      getSeverityStyles(),
      !isExpanded && "cursor-pointer"
    )}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div 
          className="flex items-start space-x-3 flex-1 cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="text-2xl mt-1">{getSeverityIcon()}</span>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{title}</h3>
            <div className="flex items-center gap-4 mt-1">
              <span className="text-sm">
                Current: <span className="font-bold">{metric.current}{metric.unit || '%'}</span>
              </span>
              <span className="text-sm text-gray-600">|</span>
              <span className="text-sm">
                Target: <span className="font-bold">{metric.target}{metric.unit || '%'}</span>
              </span>
              <span className="text-sm text-red-600 font-medium">
                Gap: {gapPercentage}%
              </span>
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center space-x-2">
          {onSnooze && (
            <button
              onClick={() => onSnooze(24)}
              className="p-2 hover:bg-white rounded transition-colors"
              title="Snooze for 24 hours"
            >
              <Clock className="w-4 h-4 text-gray-600" />
            </button>
          )}
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="p-2 hover:bg-white rounded transition-colors"
              title="Dismiss"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 space-y-4">
          {/* Root Cause */}
          <div className="bg-white bg-opacity-60 rounded p-3">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-4 h-4 text-orange-600 mr-2" />
              <span className="text-sm font-medium">Root Cause</span>
            </div>
            <p className="text-sm text-gray-700">{rootCause}</p>
          </div>

          {/* Impact */}
          <div className="bg-white bg-opacity-60 rounded p-3">
            <div className="flex items-center mb-2">
              <TrendingDown className="w-4 h-4 text-red-600 mr-2" />
              <span className="text-sm font-medium">Business Impact</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {impact.revenue && (
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 text-gray-500 mr-1" />
                  <span className="text-sm font-medium">{impact.revenue}</span>
                </div>
              )}
              {impact.customers && (
                <div className="flex items-center">
                  <span className="text-sm">👥</span>
                  <span className="text-sm font-medium ml-1">{impact.customers} customers</span>
                </div>
              )}
              {impact.completion && (
                <div className="flex items-center">
                  <span className="text-sm">📉</span>
                  <span className="text-sm font-medium ml-1">{impact.completion} completion</span>
                </div>
              )}
            </div>
          </div>

          {/* Solution */}
          <div className="bg-green-50 border border-green-200 rounded p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span className="text-sm font-medium">Recommended Solution</span>
                  {solution.confidence && (
                    <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                      {solution.confidence}% confidence
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-700 mb-2">{solution.description}</p>
                <div className="flex items-center text-xs text-gray-600">
                  <Zap className="w-3 h-3 mr-1" />
                  Expected Impact: 
                  <span className="font-medium text-green-700 ml-1">
                    {solution.expectedImpact}
                  </span>
                </div>
              </div>
              
              {solution.autoFixAvailable && (
                <button
                  onClick={handleAutoFix}
                  disabled={isDeploying}
                  className={cn(
                    "ml-4 px-4 py-2 font-medium text-sm rounded transition-all",
                    isDeploying 
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : "bg-green-600 text-white hover:bg-green-700"
                  )}
                >
                  {isDeploying ? (
                    <span className="flex items-center">
                      <span className="animate-spin mr-2">⚡</span>
                      Deploying...
                    </span>
                  ) : (
                    'Auto-Fix'
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex space-x-2">
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View Details →
              </button>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Compare Solutions →
              </button>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                See Similar Issues →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}