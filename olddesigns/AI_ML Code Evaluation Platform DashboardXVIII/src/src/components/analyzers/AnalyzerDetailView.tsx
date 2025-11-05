import React, { useState } from 'react';
import { useAnalyzerDetail } from '../../data/hooks/useAnalyzers';
import { ArrowLeft, FileText, MapPin, Clock, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';

interface AnalyzerDetailViewProps {
  analyzerId?: string;
  onBack?: () => void;
  onFixIssue?: (issueId: string) => void;
  onIgnoreIssue?: (issueId: string) => void;
  onExport?: () => void;
  onFixAll?: () => void;
}

export function AnalyzerDetailView({
  analyzerId,
  onBack,
  onFixIssue,
  onIgnoreIssue,
  onExport,
  onFixAll
}: AnalyzerDetailViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  
  const { 
    analyzer, 
    issues, 
    loading, 
    error 
  } = useAnalyzerDetail(analyzerId || '1');

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-8 w-8 bg-gray-200 rounded"></div>
            <div className="flex-1">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !analyzer) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">{error || 'Analyzer not found'}</p>
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }
  
  // Filter issues based on selected filter
  const filteredIssues = selectedFilter === 'all' 
    ? issues 
    : issues.filter(issue => issue.severity === selectedFilter);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#DC2626';
      case 'high': return '#F59E0B';
      case 'medium': return '#0066CC';
      case 'low': return '#22C55E';
      default: return '#71717A';
    }
  };

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'low': return '#22C55E';
      case 'medium': return '#F59E0B';
      case 'high': return '#DC2626';
      default: return '#71717A';
    }
  };

  const handleFixIssue = (issueId: string) => {
    onFixIssue?.(issueId);
  };

  const handleIgnoreIssue = (issueId: string) => {
    onIgnoreIssue?.(issueId);
  };

  // Calculate issue counts by severity
  const criticalIssues = issues.filter(i => i.severity === 'critical').length;
  const highIssues = issues.filter(i => i.severity === 'high').length;
  const mediumIssues = issues.filter(i => i.severity === 'medium').length;
  const lowIssues = issues.filter(i => i.severity === 'low').length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onBack}
          className="h-8 w-8 p-0"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-medium text-[#1A1A1A]">
            {analyzer.name}
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">{analyzer.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-[#6B7280]">
            <span className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {analyzer.filesScanned} files scanned
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Last run {analyzer.lastRun}
            </span>
          </div>
        </div>
      </div>
      
      {/* Score and Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#0066CC]/10 flex items-center justify-center">
              <span className="text-lg font-medium text-[#0066CC]">{analyzer.score}</span>
            </div>
            <div>
              <div className="text-sm font-medium text-[#1A1A1A]">Overall Score</div>
              <div className="text-xs text-[#6B7280]">{analyzer.category}</div>
            </div>
          </div>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <div className="space-y-2">
            <div className="text-sm font-medium text-[#6B7280]">Issues Found</div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[#DC2626]">Critical</span>
                <span className="font-medium text-[#1A1A1A]">{criticalIssues}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#D97706]">High</span>
                <span className="font-medium text-[#1A1A1A]">{highIssues}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#0066CC]">Medium</span>
                <span className="font-medium text-[#1A1A1A]">{mediumIssues}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#059669]">Low</span>
                <span className="font-medium text-[#1A1A1A]">{lowIssues}</span>
              </div>
            </div>
          </div>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-lg font-medium text-[#1A1A1A] mb-1">{issues.length}</div>
          <div className="text-sm text-[#6B7280] mb-2">Total Issues</div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={onExport}>
              Export
            </Button>
            <Button 
              size="sm"
              className="bg-[#0066CC] hover:bg-[#0066CC] text-white"
              onClick={onFixAll}
            >
              Fix All
            </Button>
          </div>
        </Card>
      </div>

      {/* Issue Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm font-medium text-[#1A1A1A]">Filter:</span>
        {(['all', 'critical', 'high', 'medium', 'low'] as const).map((filter) => (
          <Button
            key={filter}
            size="sm"
            variant={selectedFilter === filter ? 'default' : 'outline'}
            onClick={() => setSelectedFilter(filter)}
            className={selectedFilter === filter ? 'bg-[#0066CC] text-white' : ''}
          >
            {filter === 'all' ? 'All Issues' : `${filter.charAt(0).toUpperCase() + filter.slice(1)}`}
            {filter !== 'all' && (
              <span className="ml-1 text-xs">
                ({filter === 'critical' ? criticalIssues :
                  filter === 'high' ? highIssues :
                  filter === 'medium' ? mediumIssues :
                  lowIssues})
              </span>
            )}
          </Button>
        ))}
      </div>
      
      {/* Issues List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-[#1A1A1A]">
            Issues Found ({filteredIssues.length})
          </h2>
          {filteredIssues.length > 0 && (
            <div className="text-sm text-[#6B7280]">
              {filteredIssues.filter(i => i.status === 'open').length} open • 
              {filteredIssues.filter(i => i.status === 'fixed').length} fixed
            </div>
          )}
        </div>
        
        {filteredIssues.length === 0 ? (
          <Card className="border-[#E5E7EB] p-8 text-center">
            <CheckCircle className="h-12 w-12 text-[#059669] mx-auto mb-3" />
            <h3 className="text-base font-medium text-[#1A1A1A] mb-1">No Issues Found</h3>
            <p className="text-sm text-[#6B7280]">
              {selectedFilter === 'all' 
                ? 'Great! This analyzer found no issues in your code.'
                : `No ${selectedFilter} severity issues found.`
              }
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredIssues.map((issue) => (
              <Card key={issue.id} className="border-[#E5E7EB] p-4">
                <div className="space-y-3">
                  {/* Issue Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-medium text-[#1A1A1A]">{issue.title}</h3>
                        <Badge 
                          style={{ 
                            backgroundColor: getSeverityColor(issue.severity),
                            color: 'white' 
                          }}
                          className="text-xs"
                        >
                          {issue.severity}
                        </Badge>
                        <Badge 
                          style={{ 
                            backgroundColor: getEffortColor(issue.effort) + '20',
                            color: getEffortColor(issue.effort),
                            border: `1px solid ${getEffortColor(issue.effort)}30`
                          }}
                          className="text-xs"
                        >
                          {issue.effort} effort
                        </Badge>
                        {issue.status === 'fixed' && (
                          <Badge className="bg-[#059669] text-white text-xs">
                            Fixed
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-2">
                        <MapPin className="h-3 w-3" />
                        <span>{issue.file}:{issue.line}</span>
                      </div>
                      <p className="text-sm text-[#6B7280] mb-2">{issue.description}</p>
                      <div className="bg-[#F3F4F6] rounded-md p-3">
                        <div className="text-xs font-medium text-[#1A1A1A] mb-1">Suggested Fix:</div>
                        <p className="text-xs text-[#6B7280]">{issue.suggestion}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Issue Actions */}
                  {issue.status === 'open' && (
                    <div className="flex items-center gap-2 pt-2 border-t border-[#E5E7EB]">
                      <Button 
                        size="sm" 
                        className="bg-[#0066CC] hover:bg-[#0066CC] text-white"
                        onClick={() => handleFixIssue(issue.id)}
                      >
                        Fix Issue
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleIgnoreIssue(issue.id)}
                      >
                        Ignore
                      </Button>
                      <div className="ml-auto text-xs text-[#6B7280]">
                        Estimated fix time: {issue.effort === 'low' ? '5-15 min' : issue.effort === 'medium' ? '30-60 min' : '2-4 hours'}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalyzerDetailView;