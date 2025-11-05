import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { ArrowRight, Clock, Zap, Target, Filter } from 'lucide-react';

interface Issue {
  id: string;
  title: string;
  analyzer: string;
  count: number;
  impact: 'high' | 'medium' | 'low';
  effort: 'low' | 'medium' | 'high';
  severity: 'critical' | 'high' | 'medium' | 'low';
  estimatedTime?: string;
  files?: number;
}

interface IssuePriorityMatrixProps {
  issues?: Issue[];
  onIssueClick?: (issue: Issue) => void;
  onViewAll?: (quadrant: string) => void;
  showFilters?: boolean;
}

export function IssuePriorityMatrix({
  issues,
  onIssueClick,
  onViewAll,
  showFilters = true
}: IssuePriorityMatrixProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');

  // Sample issues data if none provided
  const defaultIssues: Issue[] = [
    // Quick Wins (High Impact, Low Effort)
    {
      id: '1',
      title: 'Remove unused imports',
      analyzer: 'Dead Code Detector',
      count: 23,
      impact: 'high',
      effort: 'low',
      severity: 'medium',
      estimatedTime: '5 min',
      files: 12
    },
    {
      id: '2',
      title: 'Fix console.log statements',
      analyzer: 'Logging Standards',
      count: 18,
      impact: 'high',
      effort: 'low',
      severity: 'high',
      estimatedTime: '10 min',
      files: 8
    },
    {
      id: '3',
      title: 'Add missing alt attributes',
      analyzer: 'Accessibility Analyzer',
      count: 15,
      impact: 'high',
      effort: 'low',
      severity: 'medium',
      estimatedTime: '15 min',
      files: 7
    },

    // Major Projects (High Impact, High Effort)
    {
      id: '4',
      title: 'Implement proper error boundaries',
      analyzer: 'Error Handling Analyzer',
      count: 5,
      impact: 'high',
      effort: 'high',
      severity: 'critical',
      estimatedTime: '2-3 hours',
      files: 25
    },
    {
      id: '5',
      title: 'Refactor complex components',
      analyzer: 'Complexity Analyzer',
      count: 8,
      impact: 'high',
      effort: 'high',
      severity: 'high',
      estimatedTime: '4-6 hours',
      files: 8
    },

    // Fill-ins (Low Impact, Low Effort)
    {
      id: '6',
      title: 'Update outdated comments',
      analyzer: 'Documentation Analyzer',
      count: 32,
      impact: 'low',
      effort: 'low',
      severity: 'low',
      estimatedTime: '30 min',
      files: 20
    },
    {
      id: '7',
      title: 'Standardize variable naming',
      analyzer: 'Naming Convention',
      count: 12,
      impact: 'low',
      effort: 'low',
      severity: 'medium',
      estimatedTime: '20 min',
      files: 12
    },

    // Nice to Have (Low Impact, High Effort)
    {
      id: '8',
      title: 'Implement advanced caching',
      analyzer: 'Performance Analyzer',
      count: 3,
      impact: 'low',
      effort: 'high',
      severity: 'low',
      estimatedTime: '1-2 days',
      files: 15
    },
    {
      id: '9',
      title: 'Add comprehensive i18n',
      analyzer: 'i18n Analyzer',
      count: 45,
      impact: 'low',
      effort: 'high',
      severity: 'medium',
      estimatedTime: '3-5 days',
      files: 40
    }
  ];

  const displayIssues = issues || defaultIssues;

  // Filter issues based on selected filter
  const filteredIssues = selectedFilter === 'all' 
    ? displayIssues 
    : displayIssues.filter(issue => issue.severity === selectedFilter);

  // Categorize issues into quadrants
  const quickWins = filteredIssues.filter(issue => issue.impact === 'high' && issue.effort === 'low');
  const majorProjects = filteredIssues.filter(issue => issue.impact === 'high' && issue.effort === 'high');
  const fillIns = filteredIssues.filter(issue => issue.impact === 'low' && issue.effort === 'low');
  const niceToHave = filteredIssues.filter(issue => issue.impact === 'low' && issue.effort === 'high');
  const mediumPriority = filteredIssues.filter(issue => issue.impact === 'medium' || issue.effort === 'medium');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#DC2626';
      case 'high': return '#F59E0B';
      case 'medium': return '#0066CC';
      case 'low': return '#22C55E';
      default: return '#71717A';
    }
  };

  const getQuadrantColor = (quadrant: string) => {
    switch (quadrant) {
      case 'quick-wins': return { bg: 'bg-[#22C55E]/10', border: 'border-[#22C55E]/20', text: 'text-[#22C55E]' };
      case 'major-projects': return { bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/20', text: 'text-[#F59E0B]' };
      case 'fill-ins': return { bg: 'bg-[#0066CC]/10', border: 'border-[#0066CC]/20', text: 'text-[#0066CC]' };
      case 'nice-to-have': return { bg: 'bg-[#71717A]/10', border: 'border-[#71717A]/20', text: 'text-[#71717A]' };
      default: return { bg: 'bg-[#F3F4F6]', border: 'border-[#E5E7EB]', text: 'text-[#1A1A1A]' };
    }
  };

  const IssueChip = ({ issue }: { issue: Issue }) => (
    <div 
      className="p-2 bg-white border border-[#E5E7EB] rounded-lg hover:shadow-sm transition-shadow cursor-pointer"
      onClick={() => onIssueClick?.(issue)}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <h4 className="text-xs font-medium text-[#1A1A1A] line-clamp-2 flex-1">
          {issue.title}
        </h4>
        <Badge 
          className="text-xs shrink-0"
          style={{ 
            backgroundColor: getSeverityColor(issue.severity),
            color: 'white' 
          }}
        >
          {issue.count}
        </Badge>
      </div>
      <div className="flex items-center justify-between text-xs text-[#6B7280]">
        <span className="truncate">{issue.analyzer}</span>
        {issue.estimatedTime && (
          <div className="flex items-center gap-1 shrink-0">
            <Clock className="h-3 w-3" />
            <span>{issue.estimatedTime}</span>
          </div>
        )}
      </div>
      {issue.files && (
        <div className="text-xs text-[#6B7280] mt-1">
          {issue.files} file{issue.files !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-[#1A1A1A]">
          Issue Priority Matrix
        </h2>
        {showFilters && (
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#6B7280]" />
            {(['all', 'critical', 'high', 'medium'] as const).map((filter) => (
              <Button
                key={filter}
                size="sm"
                variant={selectedFilter === filter ? 'default' : 'outline'}
                onClick={() => setSelectedFilter(filter)}
                className={selectedFilter === filter ? 'bg-[#0066CC] text-white' : ''}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Quick Wins - High Impact, Low Effort */}
        <Card className={`p-4 ${getQuadrantColor('quick-wins').bg} border-2 ${getQuadrantColor('quick-wins').border}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className={`h-5 w-5 ${getQuadrantColor('quick-wins').text}`} />
              <h3 className={`text-sm font-medium ${getQuadrantColor('quick-wins').text}`}>
                Quick Wins
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6B7280]">{quickWins.length} issues</span>
              <Button 
                size="sm" 
                variant="ghost" 
                className="h-6 w-6 p-0"
                onClick={() => onViewAll?.('quick-wins')}
              >
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="text-xs text-[#6B7280] mb-3">
            High Impact • Low Effort • Start Here!
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {quickWins.slice(0, 5).map(issue => (
              <IssueChip key={issue.id} issue={issue} />
            ))}
            {quickWins.length === 0 && (
              <div className="text-center py-4 text-sm text-[#6B7280]">
                No quick wins found
              </div>
            )}
          </div>
        </Card>

        {/* Major Projects - High Impact, High Effort */}
        <Card className={`p-4 ${getQuadrantColor('major-projects').bg} border-2 ${getQuadrantColor('major-projects').border}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Target className={`h-5 w-5 ${getQuadrantColor('major-projects').text}`} />
              <h3 className={`text-sm font-medium ${getQuadrantColor('major-projects').text}`}>
                Major Projects
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6B7280]">{majorProjects.length} issues</span>
              <Button 
                size="sm" 
                variant="ghost" 
                className="h-6 w-6 p-0"
                onClick={() => onViewAll?.('major-projects')}
              >
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="text-xs text-[#6B7280] mb-3">
            High Impact • High Effort • Plan Carefully
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {majorProjects.slice(0, 5).map(issue => (
              <IssueChip key={issue.id} issue={issue} />
            ))}
            {majorProjects.length === 0 && (
              <div className="text-center py-4 text-sm text-[#6B7280]">
                No major projects found
              </div>
            )}
          </div>
        </Card>

        {/* Fill-ins - Low Impact, Low Effort */}
        <Card className={`p-4 ${getQuadrantColor('fill-ins').bg} border-2 ${getQuadrantColor('fill-ins').border}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className={`h-5 w-5 ${getQuadrantColor('fill-ins').text}`} />
              <h3 className={`text-sm font-medium ${getQuadrantColor('fill-ins').text}`}>
                Fill-ins
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6B7280]">{fillIns.length} issues</span>
              <Button 
                size="sm" 
                variant="ghost" 
                className="h-6 w-6 p-0"
                onClick={() => onViewAll?.('fill-ins')}
              >
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="text-xs text-[#6B7280] mb-3">
            Low Impact • Low Effort • Do When Available
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {fillIns.slice(0, 5).map(issue => (
              <IssueChip key={issue.id} issue={issue} />
            ))}
            {fillIns.length === 0 && (
              <div className="text-center py-4 text-sm text-[#6B7280]">
                No fill-in tasks found
              </div>
            )}
          </div>
        </Card>

        {/* Nice to Have - Low Impact, High Effort */}
        <Card className={`p-4 ${getQuadrantColor('nice-to-have').bg} border-2 ${getQuadrantColor('nice-to-have').border}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded border-2 ${getQuadrantColor('nice-to-have').border}`} />
              <h3 className={`text-sm font-medium ${getQuadrantColor('nice-to-have').text}`}>
                Nice to Have
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6B7280]">{niceToHave.length} issues</span>
              <Button 
                size="sm" 
                variant="ghost" 
                className="h-6 w-6 p-0"
                onClick={() => onViewAll?.('nice-to-have')}
              >
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="text-xs text-[#6B7280] mb-3">
            Low Impact • High Effort • Consider Later
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {niceToHave.slice(0, 5).map(issue => (
              <IssueChip key={issue.id} issue={issue} />
            ))}
            {niceToHave.length === 0 && (
              <div className="text-center py-4 text-sm text-[#6B7280]">
                No nice-to-have items found
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Summary Stats */}
      <Card className="border-[#E5E7EB] p-4">
        <h3 className="text-base font-medium text-[#1A1A1A] mb-3">Priority Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-medium text-[#22C55E]">{quickWins.length}</div>
            <div className="text-xs text-[#6B7280]">Quick Wins</div>
            <div className="text-xs text-[#22C55E]">Start with these</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#F59E0B]">{majorProjects.length}</div>
            <div className="text-xs text-[#6B7280]">Major Projects</div>
            <div className="text-xs text-[#F59E0B]">Plan & schedule</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#0066CC]">{fillIns.length}</div>
            <div className="text-xs text-[#6B7280]">Fill-ins</div>
            <div className="text-xs text-[#0066CC]">When available</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#71717A]">{niceToHave.length}</div>
            <div className="text-xs text-[#6B7280]">Nice to Have</div>
            <div className="text-xs text-[#71717A]">Consider later</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default IssuePriorityMatrix;