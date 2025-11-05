import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ProblemFixBottomSheet } from '../ui/bottom-sheet';
import { toast } from 'sonner';
import {
  ShieldAlert,
  AlertTriangle,
  Shield,
  CheckCircle2,
  Info,
  XCircle,
  ExternalLink,
  Play,
  Eye,
  Download,
  Filter,
  RefreshCw,
  Settings,
  HelpCircle,
  Share2,
  Trash2,
  X,
  CheckSquare
} from 'lucide-react';
import ProblemCard from '../common/ProblemCard';

interface Issue {
  id: string;
  type: 'security' | 'error';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  file: string;
  line: number;
  model: string;
  risk: string;
  borderColor: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}

interface IssueSummary {
  type: string;
  count: number;
  color: string;
}

interface ModelIssues {
  model: string;
  count: number;
  maxCount: number;
}

export default function ErrorAnalysisPage() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'security' | 'error'>('all');
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<'severity' | 'file' | 'model'>('severity');

  // Handler functions for missing onClick events
  const runErrorAnalysis = async () => {
    setLoading(true);
    try {
      // Simulate API call to run error analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Error analysis completed successfully');
      // Update state with new analysis data
    } catch (error) {
      console.error('Error analysis failed:', error);
      toast.error('Failed to run error analysis');
    } finally {
      setLoading(false);
    }
  };

  const openErrorDetails = (issueId?: string) => {
    const issue = issueId ? issues.find(i => i.id === issueId) : issues[0];
    if (issue) {
      toast.info(`Opening details for: ${issue.title}`);
    } else {
      toast.info('Opening error details panel');
    }
  };

  const exportErrorReport = () => {
    try {
      const reportData = {
        summary: {
          totalIssues: issues.length,
          securityIssues: securityIssuesCount,
          errorIssues: errorIssuesCount
        },
        issues: filteredIssues,
        issueSummary,
        modelIssues,
        timestamp: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(reportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `error-analysis-report-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      
      toast.success('Error report exported successfully');
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export error report');
    }
  };

  const openErrorFilters = () => {
    toast.info('Opening advanced filter options');
  };

  const refreshErrorData = async () => {
    setLoading(true);
    try {
      // Simulate API call to refresh error data
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Error data refreshed');
    } catch (error) {
      console.error('Refresh failed:', error);
      toast.error('Failed to refresh error data');
    } finally {
      setLoading(false);
    }
  };

  const shareErrorAnalysis = () => {
    try {
      const shareData = {
        title: 'AI Code Error Analysis Report',
        text: `Found ${issues.length} issues in AI-generated code`,
        url: window.location.href
      };
      
      if (navigator.share) {
        navigator.share(shareData);
      } else {
        // Fallback: copy link to clipboard
        navigator.clipboard.writeText(window.location.href);
        toast.success('Analysis link copied to clipboard');
      }
    } catch (error) {
      console.error('Share failed:', error);
      toast.error('Failed to share error analysis');
    }
  };

  const openErrorSettings = () => {
    toast.info('Opening error analysis settings');
  };

  const openErrorHelp = () => {
    toast.info('Opening error analysis help documentation');
  };

  const clearAllFilters = () => {
    setSelectedFilter('all');
    setSelectedIssues([]);
    setSortOrder('severity');
    toast.success('All filters cleared');
  };

  const toggleSelectAll = () => {
    if (selectedIssues.length === filteredIssues.length) {
      setSelectedIssues([]);
      toast.info('All issues deselected');
    } else {
      setSelectedIssues(filteredIssues.map(issue => issue.id));
      toast.info(`${filteredIssues.length} issues selected`);
    }
  };

  const downloadErrorLogs = () => {
    try {
      const logData = filteredIssues.map(issue => 
        `[${issue.severity.toUpperCase()}] ${issue.file}:${issue.line} - ${issue.title} (${issue.model})`
      ).join('\n');
      
      const dataBlob = new Blob([logData], { type: 'text/plain' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `error-logs-${new Date().toISOString().split('T')[0]}.txt`;
      link.click();
      URL.revokeObjectURL(url);
      
      toast.success('Error logs downloaded');
    } catch (error) {
      console.error('Download failed:', error);
      toast.error('Failed to download error logs');
    }
  };

  const fixAllSecurityIssues = async () => {
    setLoading(true);
    try {
      const securityIssues = issues.filter(i => i.type === 'security');
      // Simulate fixing security issues
      await new Promise(resolve => setTimeout(resolve, 3000));
      toast.success(`Fixed ${securityIssues.length} security issues`);
    } catch (error) {
      console.error('Fix failed:', error);
      toast.error('Failed to fix security issues');
    } finally {
      setLoading(false);
    }
  };

  const reviewAllChanges = () => {
    toast.info('Opening change review panel for all issues');
  };

  const setupPrevention = () => {
    toast.info('Opening prevention setup wizard');
  };

  // Mock data for issues
  const issues: Issue[] = [
    {
      id: '1',
      type: 'security',
      severity: 'high',
      title: 'Password visible in error messages',
      description: 'User passwords exposed in logs',
      file: 'login.js',
      line: 45,
      model: 'Claude-3',
      risk: 'User passwords exposed in logs',
      borderColor: '#DC2626',
      icon: ShieldAlert,
      iconColor: '#DC2626'
    },
    {
      id: '2',
      type: 'security',
      severity: 'high',
      title: 'SQL injection vulnerability',
      description: 'Unescaped user input in database query',
      file: 'users.js',
      line: 23,
      model: 'GPT-3.5',
      risk: 'Database compromise possible',
      borderColor: '#DC2626',
      icon: ShieldAlert,
      iconColor: '#DC2626'
    },
    {
      id: '3',
      type: 'security',
      severity: 'medium',
      title: 'Hardcoded API key',
      description: 'API key visible in source code',
      file: 'config.js',
      line: 12,
      model: 'Claude-3',
      risk: 'API key exposure in repository',
      borderColor: '#DC2626',
      icon: ShieldAlert,
      iconColor: '#DC2626'
    },
    {
      id: '4',
      type: 'error',
      severity: 'medium',
      title: 'Undefined variable reference',
      description: 'Variable used before declaration',
      file: 'dashboard.js',
      line: 78,
      model: 'Codex',
      risk: 'Runtime error in production',
      borderColor: '#D97706',
      icon: AlertTriangle,
      iconColor: '#D97706'
    },
    {
      id: '5',
      type: 'error',
      severity: 'low',
      title: 'Missing error handling',
      description: 'No try-catch block for async operation',
      file: 'api.js',
      line: 156,
      model: 'Claude-3',
      risk: 'Unhandled promise rejection',
      borderColor: '#D97706',
      icon: AlertTriangle,
      iconColor: '#D97706'
    }
  ];

  // Issue summary data
  const issueSummary: IssueSummary[] = [
    { type: 'Security', count: 3, color: '#DC2626' },
    { type: 'Errors', count: 2, color: '#D97706' }
  ];

  // Model issues data
  const modelIssues: ModelIssues[] = [
    { model: 'Claude-3', count: 3, maxCount: 3 },
    { model: 'GPT-3.5', count: 1, maxCount: 3 },
    { model: 'Codex', count: 1, maxCount: 3 }
  ];

  const filteredIssues = selectedFilter === 'all' 
    ? issues 
    : issues.filter(issue => issue.type === selectedFilter);

  const securityIssuesCount = issues.filter(i => i.type === 'security').length;
  const errorIssuesCount = issues.filter(i => i.type === 'error').length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-xl font-medium text-foreground">
            {issues.length} problems found in today's AI-generated code
          </h1>
          <p className="text-sm text-muted-foreground">
            {securityIssuesCount} security issues • {errorIssuesCount} code errors
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button 
            onClick={runErrorAnalysis}
            disabled={loading}
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            Run Error Analysis
          </Button>
          <Button 
            onClick={openErrorDetails}
            variant="outline"
            className="gap-2"
          >
            <Eye className="h-4 w-4" />
            View Details
          </Button>
          <Button 
            onClick={exportErrorReport}
            variant="outline"
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button 
            onClick={openErrorFilters}
            variant="outline"
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button 
            onClick={clearAllFilters}
            variant="ghost"
            className="gap-2"
          >
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
          <Button 
            onClick={refreshErrorData}
            variant="ghost"
            size="icon"
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
          <Button 
            onClick={shareErrorAnalysis}
            variant="ghost"
            size="icon"
          >
            <Share2 className="h-4 w-4" />
          </Button>
          <Button 
            onClick={openErrorSettings}
            variant="ghost"
            size="icon"
          >
            <Settings className="h-4 w-4" />
          </Button>
          <Button 
            onClick={openErrorHelp}
            variant="ghost"
            size="icon"
          >
            <HelpCircle className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Selection and Sort Controls */}
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-3">
            <Button
              onClick={toggleSelectAll}
              variant="ghost"
              size="sm"
              className="gap-2"
            >
              <CheckSquare className="h-4 w-4" />
              {selectedIssues.length === filteredIssues.length ? 'Deselect All' : 'Select All'}
            </Button>
            <span className="text-sm text-muted-foreground">
              {selectedIssues.length} of {filteredIssues.length} selected
            </span>
          </div>
          <div className="flex items-center gap-3">
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value as 'severity' | 'file' | 'model')}
              className="text-sm border rounded px-2 py-1 bg-background"
            >
              <option value="severity">Sort by Severity</option>
              <option value="file">Sort by File</option>
              <option value="model">Sort by Model</option>
            </select>
            <Button
              onClick={downloadErrorLogs}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Download Logs
            </Button>
          </div>
        </div>
      </div>

      {/* SECTION 1: Priority Issues */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-medium text-[#1A1A1A]">Priority Issues</h2>
          <div className="flex gap-2">
            <Button
              variant={selectedFilter === 'all' ? 'secondary' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('all')}
              className={selectedFilter === 'all' ? 'bg-[#0066CC] text-white' : 'border-[#E5E7EB] text-[#1A1A1A]'}
            >
              All
            </Button>
            <Button
              variant={selectedFilter === 'security' ? 'secondary' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('security')}
              className={selectedFilter === 'security' ? 'bg-[#DC2626] text-white' : 'border-[#E5E7EB] text-[#1A1A1A]'}
            >
              Security
            </Button>
            <Button
              variant={selectedFilter === 'error' ? 'secondary' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('error')}
              className={selectedFilter === 'error' ? 'bg-[#D97706] text-white' : 'border-[#E5E7EB] text-[#1A1A1A]'}
            >
              Errors
            </Button>
          </div>
        </div>
        
        <div className="space-y-4">
          {filteredIssues.map((issue) => (
            <ProblemCard
              key={issue.id}
              id={parseInt(issue.id)}
              title={issue.title}
              risk={issue.risk}
              file={`${issue.file} line ${issue.line}`}
              ai={issue.model}
              type={issue.type}
              onFix={() => console.log('Fix', issue.id)}
              onViewDetails={() => console.log('Details', issue.id)}
            />
          ))}
        </div>
      </div>

      {/* SECTION 2: Issue Summary */}
      <div className="space-y-4">
        <h2 className="text-xl font-medium text-[#1A1A1A]">Issue Summary</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Issues by Type - Simple donut chart representation */}
          <Card className="bg-white border border-[#E5E7EB] shadow-none">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium text-[#1A1A1A] mb-4">Issues by Type</h3>
              <div className="space-y-3">
                {issueSummary.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-[#1A1A1A]">{item.type}</span>
                    </div>
                    <span className="text-sm font-medium text-[#1A1A1A]">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Issues by Model - Horizontal bars */}
          <Card className="bg-white border border-[#E5E7EB] shadow-none">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium text-[#1A1A1A] mb-4">Issues by Model</h3>
              <div className="space-y-3">
                {modelIssues.map((model, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#1A1A1A]">{model.model}</span>
                      <span className="text-sm font-medium text-[#1A1A1A]">{model.count}</span>
                    </div>
                    <div className="w-full bg-[#E5E7EB] rounded h-2">
                      <div 
                        className="h-full bg-[#0066CC] rounded"
                        style={{ width: `${(model.count / model.maxCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* SECTION 3: Batch Actions */}
      <div className="space-y-4">
        <h2 className="text-xl font-medium text-[#1A1A1A]">Batch Actions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-white border border-[#E5E7EB] shadow-none">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div className="space-y-2 flex-1">
                    <h3 className="font-medium text-[#1A1A1A]">Fix all security issues</h3>
                    <p className="text-sm text-[#6B7280]">
                      Automatically apply security patches to 3 files
                    </p>
                    <p className="text-sm text-[#6B7280]">Estimated time: 30 seconds</p>
                  </div>
                </div>
                <Button 
                  className="w-full bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                  onClick={fixAllSecurityIssues}
                  disabled={loading}
                >
                  {loading ? 'Fixing...' : 'Fix Issues'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-[#E5E7EB] shadow-none">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                  <div className="space-y-2 flex-1">
                    <h3 className="font-medium text-[#1A1A1A]">Fix all issues</h3>
                    <p className="text-sm text-[#6B7280]">
                      Fix all 5 problems in one go
                    </p>
                    <p className="text-sm text-[#6B7280]">Review changes before applying</p>
                  </div>
                </div>
                <Button 
                  className="w-full bg-[#0066CC] text-white hover:bg-[#0052A3]"
                  onClick={reviewAllChanges}
                >
                  Review Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* SECTION 4: Prevention Tips */}
      <div className="space-y-4">
        <h2 className="text-xl font-medium text-[#1A1A1A]">Prevention Tips</h2>
        
        <div className="bg-[#FAFAFA] rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Info className="h-4 w-4 text-[#0066CC] flex-shrink-0 mt-0.5" />
            <div className="space-y-3 flex-1">
              <h3 className="font-medium text-[#1A1A1A]">Prevent these issues</h3>
              <p className="text-sm text-[#6B7280]">Based on today's errors:</p>
              <ul className="space-y-2 text-sm text-[#1A1A1A]">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Use GPT-4 for security-sensitive code (0 security errors this week)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Enable pre-commit security checks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Set up real-time error alerts</span>
                </li>
              </ul>
              <Button 
                variant="outline"
                className="border-[#E5E7EB] text-[#0066CC] hover:bg-white"
                onClick={setupPrevention}
              >
                Setup Prevention
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}