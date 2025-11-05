import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { AnalyzerGrid } from '../analyzer/AnalyzerGrid';

interface Analyzer {
  id: string;
  name: string;
  description: string;
  score: string | number;
  category: string;
  status: 'active' | 'processing' | 'idle';
}

interface AnalyzerDashboardProps {
  analyzers?: Analyzer[];
  onRunAnalysis?: () => void;
  isAnalyzing?: boolean;
}

export function AnalyzerDashboard({ 
  analyzers, 
  onRunAnalysis,
  isAnalyzing = false 
}: AnalyzerDashboardProps) {
  // Sample analyzer data representing the 22 CodeLens analyzers
  const defaultAnalyzers: Analyzer[] = [
    // Security & Risk (5 analyzers)
    { id: '1', name: 'Security Analyzer', description: 'SQL injection, XSS, hardcoded secrets', score: '85', category: 'security', status: 'active' },
    { id: '2', name: 'Memory Leak Detector', description: 'Resource management issues', score: '92', category: 'security', status: 'active' },
    { id: '3', name: 'Error Handling Analyzer', description: 'Exception handling quality', score: '78', category: 'security', status: 'processing' },
    { id: '4', name: 'Dependency Security', description: 'Vulnerable packages detection', score: '88', category: 'security', status: 'active' },
    { id: '5', name: 'Type Safety Analyzer', description: 'Type annotation coverage', score: '94', category: 'security', status: 'active' },
    
    // Code Quality (6 analyzers)
    { id: '6', name: 'Complexity Analyzer', description: 'Cyclomatic/cognitive complexity', score: '76', category: 'quality', status: 'processing' },
    { id: '7', name: 'Dead Code Detector', description: 'Unused code identification', score: '89', category: 'quality', status: 'active' },
    { id: '8', name: 'Code Duplication', description: 'Copy-paste pattern detection', score: '82', category: 'quality', status: 'active' },
    { id: '9', name: 'Naming Convention', description: 'Naming standards compliance', score: '91', category: 'quality', status: 'active' },
    { id: '10', name: 'Documentation Analyzer', description: 'Doc coverage & quality', score: '73', category: 'quality', status: 'processing' },
    { id: '11', name: 'Logging Standards', description: 'Logging best practices', score: '87', category: 'quality', status: 'active' },
    
    // Performance (4 analyzers)
    { id: '12', name: 'Performance Analyzer', description: 'Bottlenecks & inefficiencies', score: '84', category: 'performance', status: 'active' },
    { id: '13', name: 'Bundle Size Analyzer', description: 'JavaScript optimization', score: '79', category: 'performance', status: 'processing' },
    { id: '14', name: 'Database Query Optimizer', description: 'N+1 queries, SQL issues', score: '86', category: 'performance', status: 'active' },
    { id: '15', name: 'CSS Optimization', description: 'Unused CSS detection', score: '90', category: 'performance', status: 'active' },
    
    // Architecture (2 analyzers)
    { id: '16', name: 'API Design Analyzer', description: 'RESTful best practices', score: '88', category: 'architecture', status: 'idle' },
    { id: '17', name: 'Async Pattern Analyzer', description: 'Async/await patterns', score: '92', category: 'architecture', status: 'idle' },
    
    // Testing (1 analyzer)
    { id: '18', name: 'Test Coverage Analyzer', description: 'Test completeness analysis', score: '75', category: 'testing', status: 'processing' },
    
    // Web Standards (4 analyzers)
    { id: '19', name: 'React Best Practices', description: 'React pattern compliance', score: '89', category: 'standards', status: 'active' },
    { id: '20', name: 'Accessibility Analyzer', description: 'WCAG compliance checker', score: '81', category: 'standards', status: 'active' },
    { id: '21', name: 'SEO Analyzer', description: 'Meta tags & structured data', score: '93', category: 'standards', status: 'idle' },
    { id: '22', name: 'i18n Analyzer', description: 'Internationalization issues', score: '87', category: 'standards', status: 'idle' }
  ];

  const displayAnalyzers = analyzers || defaultAnalyzers;
  
  // Calculate stats
  const totalAnalyzers = displayAnalyzers.length;
  const activeAnalyzers = displayAnalyzers.filter(a => a.status === 'active').length;
  const processingAnalyzers = displayAnalyzers.filter(a => a.status === 'processing').length;
  const idleAnalyzers = displayAnalyzers.filter(a => a.status === 'idle').length;

  const handleRunAnalysis = () => {
    onRunAnalysis?.();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-medium text-[#1A1A1A]">
          Code Quality Analyzers
        </h1>
        <Button 
          className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
          onClick={handleRunAnalysis}
          disabled={isAnalyzing}
        >
          <Play className="h-4 w-4 mr-2" />
          {isAnalyzing ? 'Running...' : 'Run Analysis'}
        </Button>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-xl font-medium text-[#0066CC]">{totalAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Total Analyzers</div>
        </Card>
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-xl font-medium text-[#22C55E]">{activeAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Active</div>
        </Card>
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-xl font-medium text-[#F59E0B]">{processingAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Processing</div>
        </Card>
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-xl font-medium text-[#71717A]">{idleAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Idle</div>
        </Card>
      </div>
      
      {/* Analysis Status */}
      {isAnalyzing && (
        <div className="bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-[#0066CC] border-t-transparent rounded-full animate-spin" />
            <div>
              <h3 className="text-sm font-medium text-[#1A1A1A]">Analysis Running</h3>
              <p className="text-xs text-[#6B7280]">
                Processing {totalAnalyzers} analyzers across your codebase...
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Analyzer Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-[#1A1A1A]">All Analyzers</h2>
          <div className="text-sm text-[#6B7280]">
            {activeAnalyzers} active • {processingAnalyzers} processing • {idleAnalyzers} idle
          </div>
        </div>
        <AnalyzerGrid analyzers={displayAnalyzers} />
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Security & Risk</h3>
          <div className="text-lg font-medium text-[#DC2626]">5 analyzers</div>
          <p className="text-xs text-[#6B7280] mt-1">
            {displayAnalyzers.filter(a => a.category === 'security').filter(a => a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Code Quality</h3>
          <div className="text-lg font-medium text-[#0066CC]">6 analyzers</div>
          <p className="text-xs text-[#6B7280] mt-1">
            {displayAnalyzers.filter(a => a.category === 'quality').filter(a => a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Performance</h3>
          <div className="text-lg font-medium text-[#F59E0B]">4 analyzers</div>
          <p className="text-xs text-[#6B7280] mt-1">
            {displayAnalyzers.filter(a => a.category === 'performance').filter(a => a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Architecture</h3>
          <div className="text-lg font-medium text-[#22C55E]">2 analyzers</div>
          <p className="text-xs text-[#6B7280] mt-1">
            {displayAnalyzers.filter(a => a.category === 'architecture').filter(a => a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Testing</h3>
          <div className="text-lg font-medium text-[#71717A]">1 analyzer</div>
          <p className="text-xs text-[#6B7280] mt-1">
            {displayAnalyzers.filter(a => a.category === 'testing').filter(a => a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Web Standards</h3>
          <div className="text-lg font-medium text-[#0066CC]">4 analyzers</div>
          <p className="text-xs text-[#6B7280] mt-1">
            {displayAnalyzers.filter(a => a.category === 'standards').filter(a => a.status === 'active').length} active
          </p>
        </Card>
      </div>
    </div>
  );
}

export default AnalyzerDashboard;