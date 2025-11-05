import React, { useState } from 'react';
import { useAnalyzers } from '../../data/hooks/useAnalyzers';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { AnalyzerGrid } from '../analyzer/AnalyzerGrid';
import { Play, RefreshCw } from 'lucide-react';

interface AnalyzerDashboardProps {
  onRunAnalysis?: () => void;
  isAnalyzing?: boolean;
}

export function AnalyzerDashboard({ 
  onRunAnalysis,
  isAnalyzing = false 
}: AnalyzerDashboardProps) {
  const { data: analyzers, stats, loading, error, refetch } = useAnalyzers();

  const handleRunAnalysis = () => {
    onRunAnalysis?.();
  };

  const handleRefresh = () => {
    refetch();
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">{error}</p>
          <Button onClick={handleRefresh} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium text-[#1A1A1A]">
          Code Quality Analyzers
        </h1>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={loading}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button 
            className="bg-[#0066CC] hover:bg-[#0066CC] text-white"
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
          >
            <Play className="h-4 w-4 mr-2" />
            {isAnalyzing ? 'Running...' : 'Run Analysis'}
          </Button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-lg font-medium text-[#0066CC]">{stats.totalAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Total Analyzers</div>
        </Card>
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-lg font-medium text-[#059669]">{stats.activeAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Active</div>
        </Card>
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-lg font-medium text-[#D97706]">{stats.processingAnalyzers}</div>
          <div className="text-sm text-[#6B7280]">Processing</div>
        </Card>
        <Card className="border-[#E5E7EB] p-4">
          <div className="text-lg font-medium text-[#6B7280]">{stats.idleAnalyzers}</div>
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
                Processing {stats.totalAnalyzers} analyzers across your codebase...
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
            {stats.activeAnalyzers} active • {stats.processingAnalyzers} processing • {stats.idleAnalyzers} idle
          </div>
        </div>
        <AnalyzerGrid analyzers={analyzers} />
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Security & Risk</h3>
          <div className="text-lg font-medium text-[#DC2626]">
            {analyzers.filter(a => a.category === 'security').length} analyzers
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            {analyzers.filter(a => a.category === 'security' && a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Code Quality</h3>
          <div className="text-lg font-medium text-[#0066CC]">
            {analyzers.filter(a => a.category === 'quality').length} analyzers
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            {analyzers.filter(a => a.category === 'quality' && a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Performance</h3>
          <div className="text-lg font-medium text-[#D97706]">
            {analyzers.filter(a => a.category === 'performance').length} analyzers
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            {analyzers.filter(a => a.category === 'performance' && a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Architecture</h3>
          <div className="text-lg font-medium text-[#059669]">
            {analyzers.filter(a => a.category === 'architecture').length} analyzers
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            {analyzers.filter(a => a.category === 'architecture' && a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Testing</h3>
          <div className="text-lg font-medium text-[#6B7280]">
            {analyzers.filter(a => a.category === 'testing').length} analyzer
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            {analyzers.filter(a => a.category === 'testing' && a.status === 'active').length} active
          </p>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-2">Web Standards</h3>
          <div className="text-lg font-medium text-[#0066CC]">
            {analyzers.filter(a => a.category === 'standards').length} analyzers
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            {analyzers.filter(a => a.category === 'standards' && a.status === 'active').length} active
          </p>
        </Card>
      </div>
    </div>
  );
}

export default AnalyzerDashboard;