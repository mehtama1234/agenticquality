import React, { useState } from 'react';
import { useBenchmarks, useIndustryBenchmarks, useBenchmarkStats } from '../../data/hooks/useBenchmarks';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Checkbox } from '../../../components/ui/checkbox';
import { SimpleLoading } from '../../../components/common/SimpleLoading';
import { TrendingUp, TrendingDown, Target, Award, Building, Users, Globe, ChevronRight, RefreshCw, Play, Square, CheckSquare } from 'lucide-react';

interface BenchmarkSuiteProps {
  industry?: string;
  companySize?: string;
  onCategorySelect?: (category: string) => void;
  onExport?: () => void;
}

const BenchmarkChart = ({ data }: { data: any[] }) => {
  const maxValue = Math.max(...data.map(d => Math.max(d.yourCompany, d.industryAvg, d.topTier)));
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-medium text-[#1A1A1A]">Performance Comparison</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#0066CC] rounded" />
            <span className="text-[#6B7280]">Your Score</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#71717A] rounded" />
            <span className="text-[#6B7280]">Industry Average</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#22C55E] rounded" />
            <span className="text-[#6B7280]">Top Performers</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6B7280] font-medium">{item.category}</span>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-[#0066CC]">{item.yourCompany}%</span>
                <span className="text-[#71717A]">{item.industryAvg}%</span>
                <span className="text-[#22C55E]">{item.topTier}%</span>
              </div>
            </div>
            
            <div className="relative space-y-1">
              {/* Your Company Bar */}
              <div className="flex items-center gap-2">
                <div className="w-20 text-xs text-[#6B7280]">Your Score</div>
                <div className="flex-1 h-3 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#0066CC] rounded-full"
                    style={{ width: `${(item.yourCompany / maxValue) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Industry Average Bar */}
              <div className="flex items-center gap-2">
                <div className="w-20 text-xs text-[#6B7280]">Industry</div>
                <div className="flex-1 h-3 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#71717A] rounded-full"
                    style={{ width: `${(item.industryAvg / maxValue) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Top Performers Bar */}
              <div className="flex items-center gap-2">
                <div className="w-20 text-xs text-[#6B7280]">Top Tier</div>
                <div className="flex-1 h-3 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#22C55E] rounded-full"
                    style={{ width: `${(item.topTier / maxValue) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            
            {/* Performance Gap */}
            <div className="text-xs text-right">
              <span className={`${
                item.yourCompany >= item.industryAvg ? 'text-[#22C55E]' : 'text-[#F59E0B]'
              }`}>
                {item.yourCompany >= item.industryAvg ? 
                  `+${(item.yourCompany - item.industryAvg).toFixed(1)}% above average` :
                  `${(item.yourCompany - item.industryAvg).toFixed(1)}% below average`
                }
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export function BenchmarkSuite({
  industry = 'Technology',
  companySize = 'Mid-size (100-500)',
  onCategorySelect,
  onExport
}: BenchmarkSuiteProps) {
  const [selectedView, setSelectedView] = useState<'overview' | 'detailed' | 'comparison'>('overview');
  const [selectedIndustry, setSelectedIndustry] = useState(industry);
  const [selectedSize, setSelectedSize] = useState(companySize);
  const [selectedBenchmarks, setSelectedBenchmarks] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const { 
    categories, 
    companies, 
    chartData, 
    loading, 
    error,
    runBenchmark 
  } = useIndustryBenchmarks(selectedIndustry, selectedSize);
  
  const { stats } = useBenchmarkStats();

  // Enhanced benchmark control handlers
  const handleRunBenchmarks = async () => {
    if (selectedBenchmarks.length === 0) {
      console.error('Please select benchmarks to run');
      alert('Please select at least one benchmark to run');
      return;
    }
    
    setIsRunning(true);
    console.log('Running benchmarks:', selectedBenchmarks);
    
    try {
      // Simulate benchmark execution
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (runBenchmark) {
        await runBenchmark(selectedBenchmarks);
      }
      
      console.log('Benchmarks completed successfully');
      alert(`Successfully completed ${selectedBenchmarks.length} benchmark(s)!`);
      
      // Clear selection after successful run
      setSelectedBenchmarks([]);
    } catch (error) {
      console.error('Benchmark execution failed:', error);
      alert('Benchmark execution failed. Please try again.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSelectAll = () => {
    const allBenchmarkIds = categories?.map(c => c.name) || [];
    setSelectedBenchmarks(allBenchmarkIds);
    console.log('Selected all benchmarks:', allBenchmarkIds);
  };

  const handleClearSelection = () => {
    setSelectedBenchmarks([]);
    console.log('Cleared benchmark selection');
  };

  const handleBenchmarkToggle = (benchmarkId: string) => {
    setSelectedBenchmarks(prev =>
      prev.includes(benchmarkId)
        ? prev.filter(id => id !== benchmarkId)
        : [...prev, benchmarkId]
    );
    console.log('Toggled benchmark:', benchmarkId);
  };

  const handleRetry = () => {
    console.log('Retrying benchmark data fetch...');
    window.location.reload(); // Simple retry for demo
  };

  const handleExportReport = () => {
    if (!stats || !categories) {
      console.error('No data to export');
      return;
    }
    
    console.log('Exporting benchmark report...');
    
    // Create export data
    const exportData = {
      timestamp: new Date().toISOString(),
      industry: selectedIndustry,
      companySize: selectedSize,
      overallStats: stats,
      categories: categories,
      comparison: companies
    };
    
    // Simulate download
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `benchmark-report-${selectedIndustry.toLowerCase()}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('Benchmark report exported successfully');
    if (onExport) onExport();
  };
  
  const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Manufacturing'];
  const companySizes = ['Startup (1-50)', 'Mid-size (100-500)', 'Large (500+)', 'Enterprise (1000+)'];

  // Loading state
  if (loading) {
    return <SimpleLoading size="lg" message="Loading benchmark data..." fullPage />;
  }

  // Error state
  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">{error}</p>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRetry}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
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
        <div>
          <h1 className="text-2xl font-medium text-[#1A1A1A]">
            Industry Benchmarks
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Compare your code quality against industry standards
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleExportReport}
            className="gap-2"
          >
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#1A1A1A]">Industry:</span>
          <select 
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="text-sm border border-[#E5E7EB] rounded px-2 py-1 bg-white"
          >
            {industries.map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#1A1A1A]">Company Size:</span>
          <select 
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="text-sm border border-[#E5E7EB] rounded px-2 py-1 bg-white"
          >
            {companySizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button 
            onClick={handleRunBenchmarks} 
            disabled={isRunning || selectedBenchmarks.length === 0}
            className="gap-2"
            size="sm"
          >
            {isRunning ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Selected ({selectedBenchmarks.length})
              </>
            )}
          </Button>
          <Button 
            onClick={handleSelectAll} 
            variant="outline"
            size="sm"
            className="gap-2"
            disabled={isRunning}
          >
            <CheckSquare className="h-4 w-4" />
            Select All
          </Button>
          <Button 
            onClick={handleClearSelection} 
            variant="outline"
            size="sm"
            className="gap-2"
            disabled={selectedBenchmarks.length === 0 || isRunning}
          >
            <Square className="h-4 w-4" />
            Clear
          </Button>
          
          {(['overview', 'detailed', 'comparison'] as const).map((view) => (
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

      {selectedView === 'overview' && stats && (
        <div className="space-y-6">
          {/* Overall Scores */}
          <Card className="border-[#E5E7EB] p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0066CC]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="h-8 w-8 text-[#0066CC]" />
                </div>
                <div className="text-2xl font-medium text-[#0066CC] mb-1">{stats.overallScore}%</div>
                <div className="text-sm text-[#6B7280]">Your Score</div>
                <div className="text-xs text-[#0066CC] mt-1">
                  {stats.percentile}th percentile
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#71717A]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building className="h-8 w-8 text-[#71717A]" />
                </div>
                <div className="text-2xl font-medium text-[#71717A] mb-1">{stats.industryAverage}%</div>
                <div className="text-sm text-[#6B7280]">Industry Average</div>
                <div className="text-xs text-[#71717A] mt-1">
                  {selectedIndustry}
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#22C55E]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-8 w-8 text-[#22C55E]" />
                </div>
                <div className="text-2xl font-medium text-[#22C55E] mb-1">{stats.topPerformers}%</div>
                <div className="text-sm text-[#6B7280]">Top Performers</div>
                <div className="text-xs text-[#22C55E] mt-1">
                  95th percentile
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-[#F59E0B]" />
                </div>
                <div className="text-2xl font-medium text-[#F59E0B] mb-1">
                  {stats.gap > 0 ? '+' : ''}{stats.gap}
                </div>
                <div className="text-sm text-[#6B7280]">Gap to Industry</div>
                <div className="text-xs text-[#F59E0B] mt-1">
                  {stats.gap > 0 ? 'Above' : 'Below'} average
                </div>
              </div>
            </div>
          </Card>

          {/* Category Performance */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category, index) => (
              <Card 
                key={index}
                className="border-[#E5E7EB] p-4 cursor-pointer"
                onClick={() => onCategorySelect?.(category.name)}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={selectedBenchmarks.includes(category.name)}
                        onCheckedChange={() => handleBenchmarkToggle(category.name)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <h3 className="text-sm font-medium text-[#1A1A1A]">{category.name}</h3>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#6B7280]" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#6B7280]">Your Score</span>
                      <span className="text-sm font-medium text-[#0066CC]">{category.yourScore}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#6B7280]">Industry Avg</span>
                      <span className="text-sm text-[#71717A]">{category.industryAverage}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#6B7280]">Top Performers</span>
                      <span className="text-sm text-[#22C55E]">{category.topPerformers}%</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-[#0066CC] rounded-full"
                         style={{ width: `${(category.yourScore / category.topPerformers) * 100}%` }}
                       />
                     </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#6B7280]">{category.percentile}th percentile</span>
                      <div className={`flex items-center gap-1 ${
                        category.trend === 'up' ? 'text-[#22C55E]' :
                        category.trend === 'down' ? 'text-[#DC2626]' :
                        'text-[#71717A]'
                      }`}>
                        {category.trend === 'up' ? <TrendingUp className="h-3 w-3" /> :
                         category.trend === 'down' ? <TrendingDown className="h-3 w-3" /> :
                         <div className="w-3 h-0.5 bg-[#71717A] rounded" />}
                        <span>{category.improvement > 0 ? '+' : ''}{category.improvement}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Chart */}
          <Card className="border-[#E5E7EB] p-6">
            <BenchmarkChart data={chartData} />
          </Card>
        </div>
      )}

      {selectedView === 'detailed' && (
        <div className="space-y-6">
          {/* Detailed Analysis */}
          <Card className="border-[#E5E7EB] p-6">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Detailed Performance Analysis</h3>
            <div className="space-y-4">
              {categories.map((category, index) => (
                <div key={index} className="border border-[#E5E7EB] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-[#1A1A1A]">{category.name}</h4>
                    <Badge 
                      className={`${
                        category.percentile >= 75 ? 'bg-[#22C55E] text-white' :
                        category.percentile >= 50 ? 'bg-[#0066CC] text-white' :
                        category.percentile >= 25 ? 'bg-[#F59E0B] text-white' :
                        'bg-[#DC2626] text-white'
                      }`}
                    >
                      {category.percentile >= 75 ? 'Excellent' :
                       category.percentile >= 50 ? 'Good' :
                       category.percentile >= 25 ? 'Fair' : 'Needs Improvement'}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-lg font-medium text-[#0066CC]">{category.yourScore}%</div>
                      <div className="text-xs text-[#6B7280]">Your Score</div>
                    </div>
                    <div>
                      <div className="text-lg font-medium text-[#71717A]">{category.industryAverage}%</div>
                      <div className="text-xs text-[#6B7280]">Industry Average</div>
                    </div>
                    <div>
                      <div className="text-lg font-medium text-[#22C55E]">{category.topPerformers}%</div>
                      <div className="text-xs text-[#6B7280]">Top 5%</div>
                    </div>
                  </div>
                  
                  <div className="mt-3 p-4 bg-[#F3F4F6] rounded-lg">
                    <div className="text-xs font-medium text-[#1A1A1A] mb-1">Improvement Opportunity</div>
                    <div className="text-xs text-[#6B7280]">
                      {category.yourScore < category.industryAverage ? 
                        `Focus on improving this area to reach industry standard. Gap: ${(category.industryAverage - category.yourScore).toFixed(1)} points.` :
                        category.yourScore < category.topPerformers ?
                        `Good performance! To reach top tier, improve by ${(category.topPerformers - category.yourScore).toFixed(1)} points.` :
                        'Excellent performance! You are in the top tier for this category.'
                      }
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {selectedView === 'comparison' && (
        <div className="space-y-6">
          {/* Company Comparison */}
          <Card className="border-[#E5E7EB] p-6">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">
              Company Comparison - {selectedIndustry}, {selectedSize}
            </h3>
            <div className="space-y-3">
              {companies.map((company, index) => (
                <div 
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    !company.isAnonymized ? 'border-[#0066CC] bg-[#0066CC]/5' : 'border-[#E5E7EB]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm ${
                      !company.isAnonymized ? 'bg-[#0066CC] text-white' : 'bg-[#71717A] text-white'
                    }`}>
                      #{company.rank}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">{company.company}</div>
                      <div className="text-xs text-[#6B7280]">{company.industry} • {company.size}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-medium text-[#1A1A1A]">{company.score}%</div>
                    <div className="text-xs text-[#6B7280]">Overall Score</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Global Insights */}
          <Card className="border-[#E5E7EB] p-6">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#0066CC]" />
              Global Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="p-4 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                  <div className="text-sm font-medium text-[#22C55E]">Leading Industries</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    Finance (84.2%) and Healthcare (82.7%) lead in code quality standards
                  </div>
                </div>
                <div className="p-4 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
                  <div className="text-sm font-medium text-[#0066CC]">Company Size Impact</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    Enterprise companies average 7.3% higher quality scores than startups
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-4 bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-lg">
                  <div className="text-sm font-medium text-[#F59E0B]">Emerging Trends</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    AI-assisted development showing 15% quality improvement across all sectors
                  </div>
                </div>
                <div className="p-4 bg-[#DC2626]/5 border border-[#DC2626]/20 rounded-lg">
                  <div className="text-sm font-medium text-[#DC2626]">Common Gaps</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    Security practices and documentation quality lag behind other metrics
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

export default BenchmarkSuite;