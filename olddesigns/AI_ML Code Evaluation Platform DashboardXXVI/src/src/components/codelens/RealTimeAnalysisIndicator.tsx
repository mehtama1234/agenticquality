import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { 
  RotateCcw, 
  Pause, 
  Play, 
  XCircle,
  Clock,
  CheckCircle,
  AlertTriangle,
  Loader
} from 'lucide-react';

interface RealTimeAnalysisIndicatorProps {
  progress: number;
  currentAnalyzer: string;
  totalAnalyzers: number;
  onCancel: () => void;
  onPause?: () => void;
  onResume?: () => void;
  isPaused?: boolean;
  estimatedTimeRemaining?: number;
}

export function RealTimeAnalysisIndicator({
  progress,
  currentAnalyzer,
  totalAnalyzers,
  onCancel,
  onPause,
  onResume,
  isPaused = false,
  estimatedTimeRemaining
}: RealTimeAnalysisIndicatorProps) {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  // Track elapsed time
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Animate progress bar
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 100);

    return () => clearTimeout(timer);
  }, [progress]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const completedAnalyzers = Math.floor((progress / 100) * totalAnalyzers);
  const remainingAnalyzers = totalAnalyzers - completedAnalyzers;

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isPaused ? (
                <Pause className="h-5 w-5 text-warning animate-pulse" />
              ) : (
                <Loader className="h-5 w-5 text-primary animate-spin" />
              )}
              <div>
                <h3 className="text-lg text-foreground">
                  {isPaused ? 'Analysis Paused' : 'Analyzing Code...'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {completedAnalyzers}/{totalAnalyzers} analyzers complete
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {onPause && onResume && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={isPaused ? onResume : onPause}
                  className="gap-2"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3 w-3" />
                      Resume
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" />
                      Pause
                    </>
                  )}
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={onCancel}
                className="gap-2"
              >
                <XCircle className="h-3 w-3" />
                Cancel
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{Math.round(animatedProgress)}%</span>
            </div>
            <Progress 
              value={animatedProgress} 
              className="h-3 transition-all duration-500 ease-out"
            />
          </div>

          {/* Current Status */}
          <div className="flex items-center justify-between p-3 bg-background rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <div>
                <div className="text-sm font-medium">
                  {isPaused ? 'Paused' : 'Current'}
                </div>
                <div className="text-sm text-muted-foreground">
                  {currentAnalyzer.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </div>
              </div>
            </div>
            <Badge variant="secondary" className="gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(elapsedTime)}
            </Badge>
          </div>

          {/* Time Estimates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-background rounded-lg border">
              <div className="text-sm text-muted-foreground">Elapsed</div>
              <div className="text-lg font-medium">{formatTime(elapsedTime)}</div>
            </div>
            <div className="text-center p-3 bg-background rounded-lg border">
              <div className="text-sm text-muted-foreground">Remaining</div>
              <div className="text-lg font-medium">
                {estimatedTimeRemaining 
                  ? formatTime(estimatedTimeRemaining)
                  : `~${Math.max(0, remainingAnalyzers * 2)}s`
                }
              </div>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-muted-foreground">
                  {completedAnalyzers} completed
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">
                  {remainingAnalyzers} remaining
                </span>
              </div>
            </div>
            
            {isPaused && (
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span className="text-warning text-sm">Paused</span>
              </div>
            )}
          </div>

          {/* Quick Actions Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="text-xs text-muted-foreground">
              Analysis will complete automatically
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => console.log('View partial results')}
                className="text-xs"
              >
                View Partial Results
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}