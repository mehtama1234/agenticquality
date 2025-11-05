import React, { useState } from 'react';
import { ArrowLeft, FileText, MapPin, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';

interface Issue {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  file: string;
  line: number;
  description: string;
  suggestion: string;
  effort: 'low' | 'medium' | 'high';
  status: 'open' | 'fixed' | 'ignored';
}

interface AnalyzerData {
  id: string;
  name: string;
  description: string;
  category: string;
  score: number;
  criticalIssues: number;
  highIssues: number;
  mediumIssues: number;
  lowIssues: number;
  totalIssues: number;
  filesScanned: number;
  lastRun: string;
  issues: Issue[];
}

interface AnalyzerDetailViewProps {
  analyzer?: AnalyzerData;
  onBack?: () => void;
  onFixIssue?: (issueId: string) => void;
  onIgnoreIssue?: (issueId: string) => void;
  onExport?: () => void;
  onFixAll?: () => void;
}

export function AnalyzerDetailView({
  analyzer,
  onBack,
  onFixIssue,
  onIgnoreIssue,
  onExport,
  onFixAll
}: AnalyzerDetailViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  
  // Sample analyzer data if none provided
  const defaultAnalyzer: AnalyzerData = {
    id: '1',
    name: 'Security Analyzer',
    description: 'Comprehensive security vulnerability detection including SQL injection, XSS, and hardcoded secrets',
    category: 'Security & Risk',
    score: 85,
    criticalIssues: 3,
    highIssues: 12,
    mediumIssues: 25,
    lowIssues: 8,
    totalIssues: 48,
    filesScanned: 156,
    lastRun: '2 minutes ago',
    issues: [
      {
        id: '1',
        title: 'SQL Injection vulnerability in user query',
        severity: 'critical',
        file: 'src/api/users.ts',
        line: 45,
        description: 'User input is directly concatenated into SQL query without sanitization',
        suggestion: 'Use parameterized queries or prepared statements to prevent SQL injection',
        effort: 'medium',
        status: 'open'
      },
      {
        id: '2',
        title: 'Hardcoded API key detected',
        severity: 'critical',
        file: 'src/config/api.ts',
        line: 12,
        description: 'API key is hardcoded in source code, exposing sensitive credentials',
        suggestion: 'Move API key to environment variables and use proper secret management',
        effort: 'low',
        status: 'open'
      },
      {
        id: '3',
        title: 'Missing CSRF protection',
        severity: 'high',
        file: 'src/middleware/auth.ts',
        line: 28,
        description: 'Form submissions lack CSRF token validation',
        suggestion: 'Implement CSRF token validation middleware for state-changing operations',
        effort: 'high',
        status: 'open'
      },
      {
        id: '4',
        title: 'XSS vulnerability in user content',
        severity: 'high',
        file: 'src/components/UserProfile.tsx',
        line: 67,
        description: 'User-generated content is rendered without proper sanitization',
        suggestion: 'Use DOMPurify or similar library to sanitize HTML content before rendering',
        effort: 'medium',
        status: 'fixed'
      },
      {
        id: '5',
        title: 'Weak password validation',
        severity: 'medium',
        file: 'src/utils/validation.ts',
        line: 89,
        description: 'Password requirements are insufficient for security standards',
        suggestion: 'Implement stronger password requirements including special characters and length',
        effort: 'low',
        status: 'open'
      }
    ]
  };

  const displayAnalyzer = analyzer || defaultAnalyzer;
  
  // Filter issues based on selected filter
  const filteredIssues = selectedFilter === 'all' 
    ? displayAnalyzer.issues 
    : displayAnalyzer.issues.filter(issue => issue.severity === selectedFilter);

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
            {displayAnalyzer.name}
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">{displayAnalyzer.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-[#6B7280]">
            <span className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {displayAnalyzer.filesScanned} files scanned
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Last run {displayAnalyzer.lastRun}
            </span>
          </div>
        </div>
      </div>
      
      {/* Score and Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#0066CC]/10 flex items-center justify-center">
              <span className="text-lg font-medium text-[#0066CC]">{displayAnalyzer.score}</span>
            </div>
            <div>
              <div className="text-sm font-medium text-[#1A1A1A]">Overall Score</div>
              <div className="text-xs text-[#6B7280]">{displayAnalyzer.category}</div>
            </div>
          </div>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <div className="space-y-2">
            <div className="text-sm font-medium text-[#6B7280]">Issues Found</div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[#DC2626]">Critical</span>
                <span className="font-medium text-[#1A1A1A]">{displayAnalyzer.criticalIssues}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#F59E0B]">High</span>
                <span className="font-medium text-[#1A1A1A]">{displayAnalyzer.highIssues}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#0066CC]">Medium</span>
                <span className="font-medium text-[#1A1A1A]">{displayAnalyzer.mediumIssues}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#22C55E]">Low</span>
                <span className="font-medium text-[#1A1A1A]">{displayAnalyzer.lowIssues}</span>
              </div>
            </div>
          </div>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-lg font-medium text-[#1A1A1A] mb-1">{displayAnalyzer.totalIssues}</div>
          <div className="text-sm text-[#6B7280] mb-2">Total Issues</div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={onExport}>
              Export
            </Button>
            <Button 
              size="sm"
              className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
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
                ({filter === 'critical' ? displayAnalyzer.criticalIssues :
                  filter === 'high' ? displayAnalyzer.highIssues :
                  filter === 'medium' ? displayAnalyzer.mediumIssues :
                  displayAnalyzer.lowIssues})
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
            <CheckCircle className="h-12 w-12 text-[#22C55E] mx-auto mb-3" />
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
              <Card key={issue.id} className="border-[#E5E7EB] p-4 hover:shadow-md transition-shadow">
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
                          <Badge className="bg-[#22C55E] text-white text-xs">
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
                        className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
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