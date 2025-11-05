import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ProblemFixBottomSheet } from '../ui/bottom-sheet';
import {
  ShieldAlert,
  AlertTriangle,
  Shield,
  CheckCircle2,
  Info,
  XCircle,
  ExternalLink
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
      <div className="space-y-2">
        <h1 className="text-2xl font-normal text-[#1A1A1A]">
          {issues.length} problems found in today's AI-generated code
        </h1>
        <p className="text-sm font-normal text-[#6B7280]">
          {securityIssuesCount} security issues • {errorIssuesCount} code errors
        </p>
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
                >
                  Fix Issues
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