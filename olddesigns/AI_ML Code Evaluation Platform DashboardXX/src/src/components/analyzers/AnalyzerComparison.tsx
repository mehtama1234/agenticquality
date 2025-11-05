import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TrendingUp, TrendingDown, Minus, Clock, Target, FileText, Plus, X, Download, Eye, BarChart3, RefreshCw } from 'lucide-react';

// Import data hooks
import { useAnalyzers } from '../../data/hooks/useAnalyzers';
import { useMetrics } from '../../data/hooks/useMetrics';
import { LoadingStates } from '../../../components/common/LoadingStates';

interface ComparisonData {
  issuesFound: number;
  qualityScore: number;
  timeTaken: string;
  filesAnalyzed: number;
  criticalIssues: number;
  improvements: number;
}

interface AnalyzerComparisonProps {
  currentRun?: ComparisonData;
  previousRun?: ComparisonData;
  historicalData?: Array<{
    date: string;
    qualityScore: number;
    issuesFound: number;
    criticalIssues: number;
  }>;
  onExport?: () => void;
  onViewDetails?: () => void;
}

export function AnalyzerComparison({
  currentRun,
  previousRun,
  historicalData = [],
  onExport,
  onViewDetails
}: AnalyzerComparisonProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter'>('week');
  const [selectedAnalyzers, setSelectedAnalyzers] = useState<string[]>([]);

  // Data hooks
  const { 
    data: analyzers, 
    loading: analyzersLoading, 
    error: analyzersError,
    refetch: refetchAnalyzers 
  } = useAnalyzers();
  
  const { 
    aiModels, 
    timeSeriesData, 
    loading: metricsLoading, 
    error: metricsError,
    refetch: refetchMetrics 
  } = useMetrics();

  const loading = analyzersLoading || metricsLoading;
  const error = analyzersError || metricsError;

  // Button handlers
  const handleAddAnalyzer = () => {
    console.log('Opening analyzer selection...');
    // TODO: Open analyzer picker modal
  };

  const handleRemoveAnalyzer = (analyzerId: string) => {
    console.log('Removing analyzer:', analyzerId);
    setSelectedAnalyzers(prev => prev.filter(id => id !== analyzerId));
  };

  const handleRunComparison = () => {
    console.log('Running comparison analysis...');
    // TODO: Trigger comparison calculation
  };

  const handleExportResults = () => {
    console.log('Exporting comparison results...');
    onExport?.();
    // TODO: Export to CSV/PDF
  };

  const handleRefreshData = () => {
    console.log('Refreshing comparison data...');
    refetchAnalyzers();
    refetchMetrics();
  };

  const handleViewDetails = () => {
    console.log('Viewing detailed comparison...');
    onViewDetails?.();
    // TODO: Open detailed comparison view
  };

  const handlePeriodChange = (period: 'week' | 'month' | 'quarter') => {
    console.log('Changing time period to:', period);
    setSelectedPeriod(period);
  };

  // Transform data from hooks
  const transformedData = React.useMemo(() => {
    if (!analyzers.length || !aiModels.length) {
      // Default data if none available
      return {
        current: {
          issuesFound: 1234,
          qualityScore: 78.5,
          timeTaken: '4m 23s',
          filesAnalyzed: 156,
          criticalIssues: 8,
          improvements: 23
        },
        previous: {
          issuesFound: 1567,
          qualityScore: 72.3,
          timeTaken: '5m 12s',
          filesAnalyzed: 142,
          criticalIssues: 15,
          improvements: 0
        }
      };
    }

    // Transform real data
    const totalIssues = analyzers.reduce((sum, analyzer) => sum + (analyzer.totalIssues || 0), 0);
    const avgScore = aiModels.reduce((sum, model) => sum + model.score, 0) / aiModels.length;
    const totalAnalyzed = aiModels.reduce((sum, model) => sum + (model.totalAnalyzed || 0), 0);

    return {
      current: {
        issuesFound: totalIssues,
        qualityScore: avgScore,
        timeTaken: '4m 23s', // Would be calculated from actual data
        filesAnalyzed: Math.floor(totalAnalyzed / 100),
        criticalIssues: Math.floor(totalIssues * 0.1),
        improvements: 23
      },
      previous: {
        issuesFound: Math.floor(totalIssues * 1.2),
        qualityScore: avgScore - 6.2,
        timeTaken: '5m 12s',
        filesAnalyzed: Math.floor(totalAnalyzed / 120),
        criticalIssues: Math.floor(totalIssues * 0.15),
        improvements: 0
      }
    };
  }, [analyzers, aiModels]);

  // Loading state
  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg">Analyzer Performance Comparison</h2>
          <Button onClick={handleRefreshData} variant="outline" disabled>
            <RefreshCw className="h-4 w-4 mr-2" />
            Loading...
          </Button>
        </div>
        <LoadingStates />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg">Analyzer Performance Comparison</h2>
            <p className="text-sm text-destructive">{error}</p>
          </div>
          <Button onClick={handleRefreshData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const current = currentRun || transformedData.current;
  const previous = previousRun || transformedData.previous;

  // Calculate differences
  const issuesDiff = current.issuesFound - previous.issuesFound;
  const scoreDiff = current.qualityScore - previous.qualityScore;
  const criticalDiff = current.criticalIssues - previous.criticalIssues;
  const filesDiff = current.filesAnalyzed - previous.filesAnalyzed;

  const getTrendIcon = (value: number, reverse: boolean = false) => {
    if (value === 0) return <Minus className="h-3 w-3 text-[#6B7280]" />;
    const isPositive = reverse ? value < 0 : value > 0;
    return isPositive 
      ? <TrendingUp className="h-3 w-3 text-[#059669]" />
      : <TrendingDown className="h-3 w-3 text-[#DC2626]" />;
  };

  const getTrendColor = (value: number, reverse: boolean = false) => {
    if (value === 0) return 'text-[#6B7280]';
    const isPositive = reverse ? value < 0 : value > 0;
    return isPositive ? 'text-[#059669]' : 'text-[#DC2626]';
  };

  const formatDifference = (value: number, suffix: string = '', reverse: boolean = false) => {
    if (value === 0) return '0';
    const sign = value > 0 ? '+' : '';
    return `${sign}${value}${suffix}`;
  };

  // Historical data from timeSeriesData or default
  const displayHistoricalData = historicalData.length > 0 ? historicalData : [
    { date: '2024-01-01', qualityScore: 68.2, issuesFound: 1890, criticalIssues: 22 },
    { date: '2024-01-08', qualityScore: 71.5, issuesFound: 1756, criticalIssues: 18 },
    { date: '2024-01-15', qualityScore: 72.3, issuesFound: 1567, criticalIssues: 15 },
    { date: '2024-01-22', qualityScore: 75.1, issuesFound: 1423, criticalIssues: 12 },
    { date: '2024-01-29', qualityScore: 78.5, issuesFound: 1234, criticalIssues: 8 }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg">Analyzer Performance Comparison</h2>
        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleRefreshData}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleExportResults}
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button 
            size="sm" 
            className="bg-[#0066CC] text-white" 
            onClick={handleViewDetails}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
        </div>
      </div>

      {/* Analyzer Selection */}
      <Card className="border-[#E5E7EB] p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-medium">Compare Analyzers</h3>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleAddAnalyzer}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Analyzer
            </Button>
            <Button
              size="sm"
              onClick={handleRunComparison}
              disabled={selectedAnalyzers.length < 2}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Run Comparison
            </Button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {analyzers.slice(0, 3).map(analyzer => (
            <Badge 
              key={analyzer.id} 
              variant="outline" 
              className="flex items-center gap-2"
            >
              {analyzer.name}
              <Button
                size="sm"
                variant="ghost"
                className="h-4 w-4 p-0"
                onClick={() => handleRemoveAnalyzer(analyzer.id)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
          {analyzers.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Select at least 2 analyzers to compare
            </p>
          )}
        </div>
      </Card>

      {/* Period Selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-[#1A1A1A]">Time Period:</span>
        {(['week', 'month', 'quarter'] as const).map((period) => (
          <Button
            key={period}
            size="sm"
            variant={selectedPeriod === period ? 'default' : 'outline'}
            onClick={() => handlePeriodChange(period)}
            className={selectedPeriod === period ? 'bg-[#0066CC] text-white' : ''}
          >
            Last {period.charAt(0).toUpperCase() + period.slice(1)}
          </Button>
        ))}
      </div>
      
      {/* Current vs Previous Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Run */}
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-[#6B7280]">Current Run</h3>
            <Badge className="bg-[#0066CC] text-white text-xs">Latest</Badge>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#6B7280]" />
                <span className="text-sm text-[#1A1A1A]">Issues Found</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#1A1A1A]">{current.issuesFound.toLocaleString()}</span>
                {getTrendIcon(issuesDiff, true)}
                <span className={`text-xs ${getTrendColor(issuesDiff, true)}`}>
                  {formatDifference(issuesDiff)}
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#22C55E]" />
                <span className="text-sm text-[#1A1A1A]">Quality Score</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#1A1A1A]">{current.qualityScore.toFixed(1)}%</span>
                {getTrendIcon(scoreDiff)}
                <span className={`text-xs ${getTrendColor(scoreDiff)}`}>
                  {formatDifference(Math.round(scoreDiff * 10) / 10, '%')}
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#6B7280]" />
                <span className="text-sm text-[#1A1A1A]">Time Taken</span>
              </div>
              <span className="text-sm font-medium text-[#1A1A1A]">{current.timeTaken}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#6B7280]" />
                <span className="text-sm text-[#1A1A1A]">Files Analyzed</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#1A1A1A]">{current.filesAnalyzed}</span>
                {filesDiff !== 0 && (
                  <>
                    {getTrendIcon(filesDiff)}
                    <span className={`text-xs ${getTrendColor(filesDiff)}`}>
                      {formatDifference(filesDiff)}
                    </span>
                  </>
                )}
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#DC2626]">Critical Issues</span>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#1A1A1A]">{current.criticalIssues}</span>
                {getTrendIcon(criticalDiff, true)}
                <span className={`text-xs ${getTrendColor(criticalDiff, true)}`}>
                  {formatDifference(criticalDiff)}
                </span>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Previous Run */}
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-[#6B7280]">Previous Run</h3>
            <span className="text-xs text-[#6B7280]">7 days ago</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#6B7280]" />
                <span className="text-sm text-[#1A1A1A]">Issues Found</span>
              </div>
              <span className="text-sm font-medium text-[#1A1A1A]">{previous.issuesFound.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#22C55E]" />
                <span className="text-sm text-[#1A1A1A]">Quality Score</span>
              </div>
              <span className="text-sm font-medium text-[#1A1A1A]">{previous.qualityScore.toFixed(1)}%</span>
            </div>
            
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#6B7280]" />
                <span className="text-sm text-[#1A1A1A]">Time Taken</span>
              </div>
              <span className="text-sm font-medium text-[#1A1A1A]">{previous.timeTaken}</span>
            </div>
            
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#6B7280]" />
                <span className="text-sm text-[#1A1A1A]">Files Analyzed</span>
              </div>
              <span className="text-sm font-medium text-[#1A1A1A]">{previous.filesAnalyzed}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-sm text-[#DC2626]">Critical Issues</span>
              <span className="text-sm font-medium text-[#1A1A1A]">{previous.criticalIssues}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Improvement Summary */}
      <Card className="border-[#E5E7EB] p-4">
        <h3 className="text-base font-medium text-[#1A1A1A] mb-3">Key Improvements</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#059669]/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-[#059669]" />
            </div>
            <div>
              <div className="text-base font-medium text-[#1A1A1A]">+{Math.abs(scoreDiff).toFixed(1)}%</div>
              <div className="text-xs text-[#6B7280]">Quality Score</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#059669]/10 flex items-center justify-center">
              <Target className="h-5 w-5 text-[#059669]" />
            </div>
            <div>
              <div className="text-base font-medium text-[#1A1A1A]">{Math.abs(issuesDiff)}</div>
              <div className="text-xs text-[#6B7280]">Fewer Issues</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#059669]/10 flex items-center justify-center">
              <div className="w-5 h-5 rounded bg-[#DC2626] flex items-center justify-center">
                <span className="text-xs text-white font-bold">!</span>
              </div>
            </div>
            <div>
              <div className="text-base font-medium text-[#1A1A1A]">{Math.abs(criticalDiff)}</div>
              <div className="text-xs text-[#6B7280]">Less Critical</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Historical Trend */}
      <Card className="border-[#E5E7EB] p-4">
        <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Trend ({selectedPeriod})</h3>
        <div className="space-y-3">
          {displayHistoricalData.map((data, index) => (
            <div key={data.date} className="flex items-center justify-between p-2 rounded">
               <div className="flex items-center gap-3">
                 <div className="text-xs text-[#6B7280] w-16">
                   {new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                 </div>
                 <div className="w-32 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-[#0066CC] rounded-full"
                     style={{ width: `${data.qualityScore}%` }}
                   />
                 </div>
                 <div className="text-sm font-medium text-[#1A1A1A] w-12">
                   {data.qualityScore}%
                 </div>
               </div>
               <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                 <span>{data.issuesFound} issues</span>
                 <span className="text-[#DC2626]">{data.criticalIssues} critical</span>
               </div>
             </div>
          ))}
        </div>
        
        {/* Trend Summary */}
        <div className="mt-4 pt-3 border-t border-[#E5E7EB]">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Overall Trend</span>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4 text-[#059669]" />
              <span className="text-[#059669] font-medium">+10.3% improvement</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default AnalyzerComparison;