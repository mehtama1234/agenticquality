import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Progress } from '../../../components/ui/progress';
import { 
  CheckCircle2,
  Clock,
  AlertCircle,
  Zap,
  Database,
  Filter,
  Brain,
  Target,
  Award,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

interface CurationStageMetrics {
  [key: string]: any;
}

interface CurationStageProps {
  stage: string;
  status: 'pending' | 'running' | 'complete' | 'error';
  description: string;
  metrics: CurationStageMetrics;
  progress?: number;
  duration?: string;
  onStart?: () => void;
  onPause?: () => void;
  onRetry?: () => void;
}

export function CurationStage({ 
  stage, 
  status, 
  description, 
  metrics, 
  progress = 0,
  duration,
  onStart,
  onPause,
  onRetry
}: CurationStageProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'complete':
        return <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />;
      case 'running':
        return <Clock className="h-5 w-5 text-[#0066CC] animate-pulse" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-[#DC2626]" />;
      default:
        return <Clock className="h-5 w-5 text-[#71717A]" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'complete':
        return 'text-[#22C55E] bg-green-50 border-green-200';
      case 'running':
        return 'text-[#0066CC] bg-blue-50 border-blue-200';
      case 'error':
        return 'text-[#DC2626] bg-red-50 border-red-200';
      default:
        return 'text-[#71717A] bg-gray-50 border-gray-200';
    }
  };

  const getStageIcon = () => {
    if (stage.includes('Collection')) return <Database className="h-6 w-6" />;
    if (stage.includes('Filtering')) return <Filter className="h-6 w-6" />;
    if (stage.includes('Analysis')) return <Brain className="h-6 w-6" />;
    if (stage.includes('Pattern')) return <Target className="h-6 w-6" />;
    if (stage.includes('Curation')) return <Award className="h-6 w-6" />;
    return <Zap className="h-6 w-6" />;
  };

  return (
    <div className="flex items-center gap-4 p-4 border rounded-lg bg-white">
      {/* Stage Icon */}
      <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
        status === 'complete' ? 'bg-green-100 text-[#22C55E]' :
        status === 'running' ? 'bg-blue-100 text-[#0066CC]' :
        status === 'error' ? 'bg-red-100 text-[#DC2626]' :
        'bg-gray-100 text-[#71717A]'
      }`}>
        {getStageIcon()}
      </div>

      {/* Stage Details */}
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-base font-medium text-[#1A1A1A]">{stage}</h3>
          <Badge className={`text-xs ${getStatusColor()}`}>
            {getStatusIcon()}
            <span className="ml-1 capitalize">{status}</span>
          </Badge>
          {duration && (
            <span className="text-xs text-[#71717A]">{duration}</span>
          )}
        </div>
        
        <p className="text-sm text-[#71717A] mb-3">{description}</p>

        {/* Progress Bar for Running State */}
        {status === 'running' && (
          <div className="mb-3">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-[#71717A] mt-1">
              <span>Progress: {progress}%</span>
              <span>ETA: {Math.round((100 - progress) * 0.3)} min</span>
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(metrics).map(([key, value]) => (
            <div key={key} className="text-center p-2 bg-[#F9FAFB] rounded">
              <div className="text-sm font-medium text-[#1A1A1A]">
                {Array.isArray(value) ? value.length : value.toLocaleString?.() || value}
              </div>
              <div className="text-xs text-[#71717A] capitalize">
                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stage Actions */}
      <div className="flex-shrink-0 flex flex-col gap-2">
        {status === 'pending' && onStart && (
          <Button variant="outline" size="sm" onClick={onStart} className="gap-1">
            <Play className="h-3 w-3" />
            Start
          </Button>
        )}
        
        {status === 'running' && onPause && (
          <Button variant="outline" size="sm" onClick={onPause} className="gap-1">
            <Pause className="h-3 w-3" />
            Pause
          </Button>
        )}
        
        {status === 'error' && onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="gap-1">
            <RotateCcw className="h-3 w-3" />
            Retry
          </Button>
        )}
      </div>
    </div>
  );
}

export function CurationPipelineStatus() {
  const [currentStage, setCurrentStage] = useState(2); // Currently on stage 2 (filtering)
  const [isRunning, setIsRunning] = useState(true);

  const stages = [
    {
      id: 1,
      stage: '1. Collection',
      status: 'complete' as const,
      description: 'Gathering code samples from top repositories and AI-generated sources',
      metrics: {
        repositories: 1234,
        files: 45678,
        languages: 12,
        size: '2.4 GB'
      },
      duration: '12m 34s'
    },
    {
      id: 2,
      stage: '2. Initial Filtering',
      status: 'running' as const,
      description: 'Removing low-quality and problematic code using basic heuristics',
      metrics: {
        processed: 32145,
        filtered: 12345,
        remaining: 33333,
        duplicates: 5432
      },
      progress: 65,
      duration: '8m 12s'
    },
    {
      id: 3,
      stage: '3. Quality Analysis',
      status: 'pending' as const,
      description: 'Running all 22 analyzers for comprehensive quality assessment',
      metrics: {
        analyzersRun: 0,
        issuesFound: 0,
        qualityScore: 0,
        flagged: 0
      }
    },
    {
      id: 4,
      stage: '4. Pattern Extraction',
      status: 'pending' as const,
      description: 'Identifying best practices, patterns, and anti-patterns',
      metrics: {
        patterns: 0,
        bestPractices: 0,
        antiPatterns: 0,
        complexity: 0
      }
    },
    {
      id: 5,
      stage: '5. Final Curation',
      status: 'pending' as const,
      description: 'Selecting highest quality samples for LLM training datasets',
      metrics: {
        selected: 0,
        qualityThreshold: 85,
        diversity: 0,
        coverage: 0
      }
    }
  ];

  const handleStageAction = (stageId: number, action: string) => {
    console.log(`${action} stage ${stageId}`);
    if (action === 'start' && stageId === currentStage + 1) {
      setCurrentStage(stageId);
    }
  };

  const overallProgress = ((currentStage - 1) / stages.length) * 100 + 
    (stages[currentStage - 1]?.status === 'running' ? 
      ((stages[currentStage - 1] as any)?.progress || 0) / stages.length : 0);

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Training Data Curation Pipeline
            </CardTitle>
            <CardDescription>
              Automated pipeline for curating high-quality LLM training data
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-lg font-medium text-[#1A1A1A]">{Math.round(overallProgress)}%</div>
              <div className="text-xs text-[#71717A]">Complete</div>
            </div>
            <Button 
              variant={isRunning ? "outline" : "default"}
              size="sm"
              onClick={() => setIsRunning(!isRunning)}
              className="gap-2"
            >
              {isRunning ? (
                <>
                  <Pause className="h-3 w-3" />
                  Pause Pipeline
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  Resume Pipeline
                </>
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Overall Progress */}
          <div className="mb-6">
            <Progress value={overallProgress} className="h-3" />
            <div className="flex justify-between text-xs text-[#71717A] mt-2">
              <span>Stage {currentStage} of {stages.length}</span>
              <span>ETA: {Math.round((100 - overallProgress) * 0.5)} minutes</span>
            </div>
          </div>

          {/* Pipeline Stages */}
          <div className="space-y-4">
            {stages.map((stage) => (
              <CurationStage
                key={stage.id}
                stage={stage.stage}
                status={stage.status}
                description={stage.description}
                metrics={stage.metrics}
                progress={(stage as any).progress}
                duration={stage.duration}
                onStart={() => handleStageAction(stage.id, 'start')}
                onPause={() => handleStageAction(stage.id, 'pause')}
                onRetry={() => handleStageAction(stage.id, 'retry')}
              />
            ))}
          </div>

          {/* Pipeline Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#E5E7EB]">
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#1A1A1A]">45,678</div>
              <div className="text-xs text-[#71717A]">Total Files</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#22C55E]">33,333</div>
              <div className="text-xs text-[#71717A]">Passed Filtering</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#0066CC]">2.4 GB</div>
              <div className="text-xs text-[#71717A]">Data Size</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#F59E0B]">12</div>
              <div className="text-xs text-[#71717A]">Languages</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}