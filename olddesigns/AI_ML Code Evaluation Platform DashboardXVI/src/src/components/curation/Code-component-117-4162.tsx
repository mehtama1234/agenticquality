import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { CheckCircle, Clock, Play, Pause, AlertCircle, Database, Filter, Sparkles, FileText, Target } from 'lucide-react';

interface PipelineStage {
  number: string;
  title: string;
  status: 'pending' | 'running' | 'complete' | 'error';
  description: string;
  stats?: Record<string, number>;
  progress?: number;
  estimatedTime?: string;
  details?: string[];
}

interface CurationPipelineProps {
  stages?: PipelineStage[];
  isRunning?: boolean;
  onStart?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onViewStage?: (stageNumber: string) => void;
}

const PipelineStageComponent = ({ 
  stage, 
  onViewDetails 
}: { 
  stage: PipelineStage; 
  onViewDetails?: (stageNumber: string) => void;
}) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="h-5 w-5 text-[#22C55E]" />;
      case 'running':
        return <div className="w-5 h-5 border-2 border-[#0066CC] border-t-transparent rounded-full animate-spin" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-[#DC2626]" />;
      default:
        return <Clock className="h-5 w-5 text-[#71717A]" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete': return { bg: 'bg-[#22C55E]/10', border: 'border-[#22C55E]/20', text: 'text-[#22C55E]' };
      case 'running': return { bg: 'bg-[#0066CC]/10', border: 'border-[#0066CC]/20', text: 'text-[#0066CC]' };
      case 'error': return { bg: 'bg-[#DC2626]/10', border: 'border-[#DC2626]/20', text: 'text-[#DC2626]' };
      default: return { bg: 'bg-[#71717A]/10', border: 'border-[#71717A]/20', text: 'text-[#71717A]' };
    }
  };

  const statusColors = getStatusColor(stage.status);

  return (
    <Card className={`border-2 ${statusColors.border} ${statusColors.bg} p-4 hover:shadow-md transition-all`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 ${statusColors.bg} rounded-full flex items-center justify-center font-medium text-sm ${statusColors.text}`}>
              {stage.number}
            </div>
            <div>
              <h3 className="text-base font-medium text-[#1A1A1A]">{stage.title}</h3>
              <p className="text-sm text-[#6B7280]">{stage.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(stage.status)}
            <Badge 
              className={`${statusColors.text} bg-transparent border-current`}
            >
              {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        {stage.progress !== undefined && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6B7280]">Progress</span>
              <span className="text-[#1A1A1A] font-medium">{stage.progress}%</span>
            </div>
            <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  stage.status === 'complete' ? 'bg-[#22C55E]' :
                  stage.status === 'running' ? 'bg-[#0066CC]' :
                  stage.status === 'error' ? 'bg-[#DC2626]' :
                  'bg-[#71717A]'
                }`}
                style={{ width: `${stage.progress}%` }}
              />
            </div>
            {stage.estimatedTime && stage.status === 'running' && (
              <div className="text-xs text-[#6B7280]">
                Estimated time remaining: {stage.estimatedTime}
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        {stage.stats && (
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(stage.stats).map(([key, value]) => (
              <div key={key} className="text-center p-2 bg-white/50 rounded border border-white/20">
                <div className="text-lg font-medium text-[#1A1A1A]">
                  {typeof value === 'number' ? value.toLocaleString() : value}
                </div>
                <div className="text-xs text-[#6B7280] capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Details */}
        {stage.details && stage.details.length > 0 && (
          <div className="space-y-1">
            {stage.details.map((detail, index) => (
              <div key={index} className="text-xs text-[#6B7280] flex items-start gap-2">
                <div className="w-1 h-1 bg-[#6B7280] rounded-full mt-2 shrink-0" />
                <span>{detail}</span>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-white/30">
          <div className="text-xs text-[#6B7280]">
            {stage.status === 'complete' && 'Completed successfully'}
            {stage.status === 'running' && 'Processing...'}
            {stage.status === 'error' && 'Requires attention'}
            {stage.status === 'pending' && 'Waiting to start'}
          </div>
          {stage.status !== 'pending' && (
            <Button 
              size="sm" 
              variant="ghost"
              onClick={() => onViewDetails?.(stage.number)}
              className="h-7 text-xs"
            >
              View Details
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export function CurationPipeline({
  stages,
  isRunning = false,
  onStart,
  onPause,
  onResume,
  onViewStage
}: CurationPipelineProps) {
  const [selectedView, setSelectedView] = useState<'pipeline' | 'analytics' | 'quality'>('pipeline');

  // Sample pipeline stages
  const defaultStages: PipelineStage[] = [
    {
      number: '1',
      title: 'Source Collection',
      status: 'complete',
      description: 'Gathering code from repositories',
      stats: { 
        repos: 1234, 
        files: 45678,
        totalSize: 2.3,
        languages: 12
      },
      progress: 100,
      details: [
        'GitHub repositories scanned',
        'Open source projects indexed',
        'Internal codebases included',
        'Language detection completed'
      ]
    },
    {
      number: '2',
      title: 'Quality Filtering',
      status: 'running',
      description: 'Running 22 analyzers on collected code',
      stats: { 
        analyzed: 23456, 
        remaining: 22222,
        passed: 15234,
        filtered: 8222
      },
      progress: 52,
      estimatedTime: '2h 15m',
      details: [
        'Security analysis: 78% complete',
        'Code quality check: 65% complete',
        'Performance analysis: 45% complete',
        'Best practices validation: 52% complete'
      ]
    },
    {
      number: '3',
      title: 'Pattern Extraction',
      status: 'pending',
      description: 'Identifying best practices and anti-patterns',
      stats: { 
        patterns: 0, 
        categories: 0,
        examples: 0,
        confidence: 0
      },
      details: [
        'Awaiting quality filtering completion',
        'Pattern recognition models ready',
        'Classification algorithms loaded'
      ]
    },
    {
      number: '4',
      title: 'Dataset Creation',
      status: 'pending',
      description: 'Building final training dataset',
      stats: { 
        samples: 0, 
        validation: 0,
        test: 0,
        metadata: 0
      },
      details: [
        'Dataset split configuration ready',
        'Metadata schema defined',
        'Quality thresholds set'
      ]
    }
  ];

  const displayStages = stages || defaultStages;
  
  // Calculate overall progress
  const completedStages = displayStages.filter(s => s.status === 'complete').length;
  const runningStages = displayStages.filter(s => s.status === 'running').length;
  const errorStages = displayStages.filter(s => s.status === 'error').length;
  const overallProgress = (completedStages / displayStages.length) * 100;

  const totalRepos = displayStages[0]?.stats?.repos || 0;
  const totalFiles = displayStages[0]?.stats?.files || 0;
  const analyzedFiles = displayStages[1]?.stats?.analyzed || 0;
  const qualityPassedFiles = displayStages[1]?.stats?.passed || 0;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-[#1A1A1A]">
            Training Data Curation
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Automated pipeline for high-quality training data preparation
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(['pipeline', 'analytics', 'quality'] as const).map((view) => (
            <Button
              key={view}
              size="sm"
              variant={selectedView === view ? 'default' : 'outline'}
              onClick={() => setSelectedView(view)}
              className={selectedView === view ? 'bg-[#0066CC] text-white' : ''}
            >
              {view.charAt(0).toUpperCase() + view.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Overall Progress */}
      <Card className="border-[#E5E7EB] p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-medium text-[#1A1A1A]">Pipeline Status</h2>
          <div className="flex items-center gap-2">
            {!isRunning ? (
              <Button 
                size="sm"
                className="bg-[#0066CC] text-white"
                onClick={onStart}
              >
                <Play className="h-4 w-4 mr-2" />
                Start Pipeline
              </Button>
            ) : (
              <Button 
                size="sm"
                variant="outline"
                onClick={onPause}
              >
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">{overallProgress.toFixed(0)}%</div>
            <div className="text-sm text-[#6B7280]">Complete</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#22C55E]">{completedStages}</div>
            <div className="text-sm text-[#6B7280]">Stages Done</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#0066CC]">{runningStages}</div>
            <div className="text-sm text-[#6B7280]">Running</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#DC2626]">{errorStages}</div>
            <div className="text-sm text-[#6B7280]">Errors</div>
          </div>
        </div>

        <div className="w-full h-3 bg-[#E5E7EB] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#0066CC] rounded-full transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </Card>

      {selectedView === 'pipeline' && (
        <div className="space-y-4">
          {/* Pipeline Stages */}
          {displayStages.map((stage) => (
            <PipelineStageComponent
              key={stage.number}
              stage={stage}
              onViewDetails={onViewStage}
            />
          ))}

          {/* Final Action */}
          <Card className="border-[#E5E7EB] p-6 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-[#0066CC]/10 rounded-full flex items-center justify-center mx-auto">
                <Database className="h-8 w-8 text-[#0066CC]" />
              </div>
              <div>
                <h3 className="text-base font-medium text-[#1A1A1A] mb-2">
                  High-Quality Training Dataset
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Curated dataset ready for AI model training with verified quality standards
                </p>
              </div>
              <Button 
                className="bg-[#0066CC] text-white"
                disabled={overallProgress < 100}
                onClick={onStart}
              >
                {overallProgress < 100 ? (
                  <>
                    <Clock className="h-4 w-4 mr-2" />
                    Waiting for Pipeline
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Start Training Process
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {selectedView === 'analytics' && (
        <div className="space-y-6">
          {/* Data Flow Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB] p-4">
              <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Data Collection</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Repositories Scanned</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    {totalRepos.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Files Collected</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    {totalFiles.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Total Size</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">2.3 GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Languages</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">12 types</span>
                </div>
              </div>
            </Card>

            <Card className="border-[#E5E7EB] p-4">
              <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Filtering</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Files Analyzed</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    {analyzedFiles.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Quality Passed</span>
                  <span className="text-sm font-medium text-[#22C55E]">
                    {qualityPassedFiles.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Filtered Out</span>
                  <span className="text-sm font-medium text-[#DC2626]">
                    {(analyzedFiles - qualityPassedFiles).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Pass Rate</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    {((qualityPassedFiles / analyzedFiles) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Quality Metrics */}
          <Card className="border-[#E5E7EB] p-4">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Breakdown</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                <div className="text-lg font-medium text-[#22C55E]">78%</div>
                <div className="text-sm text-[#6B7280]">Security</div>
              </div>
              <div className="text-center p-3 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
                <div className="text-lg font-medium text-[#0066CC]">85%</div>
                <div className="text-sm text-[#6B7280]">Performance</div>
              </div>
              <div className="text-center p-3 bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-lg">
                <div className="text-lg font-medium text-[#F59E0B]">72%</div>
                <div className="text-sm text-[#6B7280]">Maintainability</div>
              </div>
              <div className="text-center p-3 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                <div className="text-lg font-medium text-[#22C55E]">91%</div>
                <div className="text-sm text-[#6B7280]">Best Practices</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedView === 'quality' && (
        <div className="space-y-6">
          {/* Quality Thresholds */}
          <Card className="border-[#E5E7EB] p-4">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Thresholds</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Minimum Quality Score</div>
                  <div className="text-xs text-[#6B7280]">Overall code quality threshold</div>
                </div>
                <div className="text-base font-medium text-[#22C55E]">≥ 75%</div>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Security Issues</div>
                  <div className="text-xs text-[#6B7280]">Critical security violations</div>
                </div>
                <div className="text-base font-medium text-[#DC2626]">0 critical</div>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Test Coverage</div>
                  <div className="text-xs text-[#6B7280]">Minimum test coverage required</div>
                </div>
                <div className="text-base font-medium text-[#0066CC]">≥ 60%</div>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Documentation</div>
                  <div className="text-xs text-[#6B7280]">Function and class documentation</div>
                </div>
                <div className="text-base font-medium text-[#F59E0B]">≥ 80%</div>
              </div>
            </div>
          </Card>

          {/* Quality Distribution */}
          <Card className="border-[#E5E7EB] p-4">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Score Distribution</h3>
            <div className="space-y-3">
              {[
                { range: '90-100%', count: 5234, color: '#22C55E' },
                { range: '80-89%', count: 8761, color: '#0066CC' },
                { range: '70-79%', count: 6543, color: '#F59E0B' },
                { range: '60-69%', count: 2167, color: '#71717A' },
                { range: 'Below 60%', count: 851, color: '#DC2626' }
              ].map((item) => (
                <div key={item.range} className="flex items-center gap-3">
                  <div className="w-20 text-sm text-[#6B7280]">{item.range}</div>
                  <div className="flex-1 h-4 bg-[#E5E7EB] rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${(item.count / 23556) * 100}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                  <div className="w-16 text-sm font-medium text-[#1A1A1A] text-right">
                    {item.count.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

export default CurationPipeline;