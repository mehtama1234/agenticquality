import React, { useState } from 'react';
import { useCurationPipeline } from '../../data/hooks/useMetrics';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { CheckCircle, Clock, Play, Pause, AlertCircle, Database, Filter, Star, FileText, Target, RefreshCw } from 'lucide-react';

interface CurationPipelineProps {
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
  stage: any; 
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
    <Card className={`border-2 ${statusColors.border} ${statusColors.bg} p-4`}>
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
                 className={`h-full rounded-full ${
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
              <div key={key} className="text-center p-4 bg-white/50 rounded border border-white/20">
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
            {stage.details.map((detail: string, index: number) => (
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
  isRunning = false,
  onStart,
  onPause,
  onResume,
  onViewStage
}: CurationPipelineProps) {
  const [selectedView, setSelectedView] = useState<'pipeline' | 'analytics' | 'quality'>('pipeline');

  const { 
    stages, 
    loading, 
    error, 
    progress, 
    completed, 
    running, 
    errors, 
    isComplete 
  } = useCurationPipeline();

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">{error}</p>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const totalRepos = stages[0]?.stats?.repos || 0;
  const totalFiles = stages[0]?.stats?.files || 0;
  const analyzedFiles = stages[1]?.stats?.analyzed || 0;
  const qualityPassedFiles = stages[1]?.stats?.passed || 0;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-[#1A1A1A]">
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
          <h2 className="text-lg font-medium text-[#1A1A1A]">Pipeline Status</h2>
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
            <div className="text-lg font-medium text-[#1A1A1A]">{progress.toFixed(0)}%</div>
            <div className="text-sm text-[#6B7280]">Complete</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#22C55E]">{completed}</div>
            <div className="text-sm text-[#6B7280]">Stages Done</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#0066CC]">{running}</div>
            <div className="text-sm text-[#6B7280]">Running</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#DC2626]">{errors}</div>
            <div className="text-sm text-[#6B7280]">Errors</div>
          </div>
        </div>

        <div className="w-full h-3 bg-[#E5E7EB] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#0066CC] rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Card>

      {selectedView === 'pipeline' && (
        <div className="space-y-4">
          {/* Pipeline Stages */}
          {stages.map((stage) => (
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
                <h3 className="text-lg font-medium text-[#1A1A1A] mb-2">
                  High-Quality Training Dataset
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Curated dataset ready for AI model training with verified quality standards
                </p>
              </div>
              <Button 
                className="bg-[#0066CC] text-white"
                disabled={!isComplete}
                onClick={onStart}
              >
                {!isComplete ? (
                  <>
                    <Clock className="h-4 w-4 mr-2" />
                    Waiting for Pipeline
                  </>
                ) : (
                  <>
                    <Star className="h-4 w-4 mr-2" />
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
                    {analyzedFiles > 0 ? ((qualityPassedFiles / analyzedFiles) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Quality Metrics */}
          <Card className="border-[#E5E7EB] p-4">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Breakdown</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                <div className="text-lg font-medium text-[#22C55E]">78%</div>
                <div className="text-sm text-[#6B7280]">Security</div>
              </div>
              <div className="text-center p-4 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
                <div className="text-lg font-medium text-[#0066CC]">85%</div>
                <div className="text-sm text-[#6B7280]">Performance</div>
              </div>
              <div className="text-center p-4 bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-lg">
                <div className="text-lg font-medium text-[#F59E0B]">72%</div>
                <div className="text-sm text-[#6B7280]">Maintainability</div>
              </div>
              <div className="text-center p-4 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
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
              <div className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Minimum Quality Score</div>
                  <div className="text-xs text-[#6B7280]">Overall code quality threshold</div>
                </div>
                <div className="text-base font-medium text-[#22C55E]">≥ 75%</div>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Security Issues</div>
                  <div className="text-xs text-[#6B7280]">Critical security violations</div>
                </div>
                <div className="text-base font-medium text-[#DC2626]">0 critical</div>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Test Coverage</div>
                  <div className="text-xs text-[#6B7280]">Minimum test coverage required</div>
                </div>
                <div className="text-base font-medium text-[#0066CC]">≥ 60%</div>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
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
                      className="h-full rounded-full"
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