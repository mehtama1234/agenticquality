import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { toast } from 'sonner';
import {
  FileCode,
  Bug,
  CheckSquare,
  FileText,
  TrendingUp,
  Calendar,
  Brain,
  Target,
  Lightbulb,
  Download,
  Filter,
  RefreshCw,
  Settings,
  HelpCircle
} from 'lucide-react';
import { InfoNotification } from '../notifications/InlineNotification';

interface SpendingBreakdownItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  amount: number;
  percentage: number;
  color: string;
}

interface OptimizationOpportunity {
  title: string;
  description: string;
  qualityImpact?: string;
  savings: string;
  actionLabel: string;
}

export default function CostAnalysisPage() {
  const [showCostTip, setShowCostTip] = useState(true);
  const [loading, setLoading] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  
  // Handler functions for missing onClick events
  const runCostAnalysis = async () => {
    setLoading(true);
    try {
      // Simulate API call to run cost analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Cost analysis completed successfully');
      // Update state with new analysis data
    } catch (error) {
      console.error('Cost analysis failed:', error);
      toast.error('Failed to run cost analysis');
    } finally {
      setLoading(false);
    }
  };

  const exportCostReport = () => {
    try {
      const reportData = {
        weeklySpending: '$156.32',
        breakdown: spendingData,
        trends: trendData,
        optimizations: optimizationOpportunities,
        timestamp: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(reportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cost-analysis-report-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      
      toast.success('Cost report exported successfully');
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export cost report');
    }
  };

  const openFilterModal = () => {
    setFilterModalOpen(true);
    toast.info('Filter options coming soon');
  };

  const refreshCostData = async () => {
    setLoading(true);
    try {
      // Simulate API call to refresh data
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Cost data refreshed');
      // Update state with fresh data
    } catch (error) {
      console.error('Refresh failed:', error);
      toast.error('Failed to refresh data');
    } finally {
      setLoading(false);
    }
  };

  const openCostSettings = () => {
    toast.info('Cost settings panel coming soon');
  };

  const openAnalysisHelp = () => {
    toast.info('Opening cost analysis help documentation');
  };

  const handleOptimizationAction = (actionLabel: string, index: number) => {
    toast.success(`${actionLabel} action initiated for optimization ${index + 1}`);
  };

  const editBudget = () => {
    toast.info('Budget editor coming soon');
  };

  const viewBudgetHistory = () => {
    toast.info('Budget history view coming soon');
  };
  
  // Mock data for spending breakdown
  const spendingData: SpendingBreakdownItem[] = [
    {
      icon: FileCode,
      label: 'New features',
      amount: 89.41,
      percentage: 57,
      color: '#0066CC'
    },
    {
      icon: Bug,
      label: 'Bug fixes',
      amount: 34.22,
      percentage: 22,
      color: '#0066CC'
    },
    {
      icon: CheckSquare,
      label: 'Tests',
      amount: 23.18,
      percentage: 15,
      color: '#0066CC'
    },
    {
      icon: FileText,
      label: 'Documentation',
      amount: 9.51,
      percentage: 6,
      color: '#0066CC'
    }
  ];

  const optimizationOpportunities: OptimizationOpportunity[] = [
    {
      title: 'Use GPT-3.5 for documentation',
      description: 'Quality impact: Minimal (90% vs 95%)',
      savings: '$7/week',
      actionLabel: 'Try it'
    },
    {
      title: 'Batch similar requests',
      description: 'Reduce redundant API calls',
      savings: '$19/week',
      actionLabel: 'Learn how'
    },
    {
      title: 'Use cheaper models for tests',
      description: 'Perfect for basic unit tests',
      savings: '$17/week',
      actionLabel: 'Configure'
    }
  ];

  // Mock data for trend (7 days)
  const trendData = [
    { day: 'Mon', amount: 18.50, label: 'Mon' },
    { day: 'Tue', amount: 25.30, label: 'Tue' },
    { day: 'Wed', amount: 19.80, label: 'Wed' },
    { day: 'Thu', amount: 31.20, label: 'Thu' },
    { day: 'Fri', amount: 22.15, label: 'Fri' },
    { day: 'Sat', amount: 16.90, label: 'Sat' },
    { day: 'Today', amount: 22.47, label: 'Today' }
  ];

  const averageDaily = 22.33;
  const maxAmount = Math.max(...trendData.map(d => d.amount));

  // Budget data
  const budget = {
    daily: 30.00,
    spent: 18.50,
    remaining: 11.50,
    percentage: 62
  };

  // Quick stats
  const quickStats = [
    {
      icon: TrendingUp,
      label: 'This Week',
      value: '$156.32',
      change: 'vs last: +$12.10'
    },
    {
      icon: Calendar,
      label: 'Most Expensive Day',
      value: 'Thursday ($31.20)',
      change: 'Feature release'
    },
    {
      icon: Brain,
      label: 'Most Used Model',
      value: 'GPT-4 (72%)',
      change: '1,247 requests'
    },
    {
      icon: Target,
      label: 'Efficiency',
      value: '87% success',
      change: 'vs last: +3%'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-xl font-medium text-foreground leading-normal">
            You spent $156.32 on AI code generation this week
          </h1>
          <p className="text-sm font-normal text-muted-foreground">
            That's $22.33 per day • Similar to last week
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button 
            onClick={runCostAnalysis}
            disabled={loading}
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Brain className="h-4 w-4" />}
            Run Analysis
          </Button>
          <Button 
            onClick={exportCostReport}
            variant="outline"
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button 
            onClick={openFilterModal}
            variant="outline"
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filter Data
          </Button>
          <Button 
            onClick={refreshCostData}
            variant="ghost"
            size="icon"
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
          <Button 
            onClick={openCostSettings}
            variant="ghost"
            size="icon"
          >
            <Settings className="h-4 w-4" />
          </Button>
          <Button 
            onClick={openAnalysisHelp}
            variant="ghost"
            size="icon"
          >
            <HelpCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* SECTION 1: Spending Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-medium text-foreground">Spending Breakdown</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              {spendingData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-4">
                    {/* Icon and Label */}
                    <div className="flex items-center gap-3 w-40">
                      <Icon className="h-4 w-4 text-[#6B7280]" />
                      <span className="text-[14px] font-normal text-[#1A1A1A]">{item.label}</span>
                    </div>
                    
                    {/* Bar Chart */}
                    <div className="flex-1 max-w-sm">
                      <div className="h-6 bg-[#F3F4F6] rounded-sm overflow-hidden">
                        <div 
                          className="h-full bg-[#0066CC] transition-all duration-500 ease-out"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                    
                    {/* Amount */}
                    <div className="text-right min-w-[120px]">
                      <span className="text-[14px] font-medium text-[#1A1A1A]">
                        ${item.amount.toFixed(2)} ({item.percentage}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* INLINE NOTIFICATION */}
      {showCostTip && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <InfoNotification
            title="Tip: Using GPT-3.5 for this task would save $0.05"
            message="Based on your current usage patterns, switching to GPT-3.5 for simple code generation tasks could reduce costs by up to 70%."
            onDismiss={() => setShowCostTip(false)}
            actionLabel="Switch model"
            onAction={() => console.log('Switching to GPT-3.5')}
          />
        </motion.div>
      )}

      {/* SECTION 2: Spending Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-[20px] font-medium text-[#1A1A1A]">Spending Trend</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="h-[200px] relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[12px] text-[#6B7280] w-8">
                <span>$60</span>
                <span>$40</span>
                <span>$20</span>
                <span>$0</span>
              </div>
              
              {/* Chart area */}
              <div className="ml-10 h-full relative">
                {/* Grid lines */}
                <div className="absolute inset-0">
                  {[0, 1, 2, 3].map((line) => (
                    <div 
                      key={line}
                      className="absolute w-full border-t border-[#E5E7EB]"
                      style={{ top: `${line * 25}%` }}
                    />
                  ))}
                </div>
                
                {/* Daily average line - dashed */}
                <div 
                  className="absolute w-full border-t border-dashed border-[#6B7280] opacity-60"
                  style={{ top: `${100 - (averageDaily / maxAmount) * 80 - 10}%` }}
                />
                
                {/* Simple line chart */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Line path */}
                  <polyline
                    points={trendData.map((d, i) => {
                      const x = (i / (trendData.length - 1)) * 100;
                      const y = 100 - ((d.amount / maxAmount) * 80 + 10);
                      return `${x},${y}`;
                    }).join(' ')}
                    stroke="#0066CC"
                    strokeWidth="0.5"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                  />
                  
                  {/* Data points */}
                  {trendData.map((d, i) => {
                    const x = (i / (trendData.length - 1)) * 100;
                    const y = 100 - ((d.amount / maxAmount) * 80 + 10);
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="0.8"
                        fill="#0066CC"
                        className="hover:r-1.5 transition-all cursor-pointer"
                      >
                        <title>{`${d.label}: ${d.amount.toFixed(2)}`}</title>
                      </circle>
                    );
                  })}
                </svg>
                
                {/* X-axis labels */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[12px] text-[#6B7280] translate-y-6">
                  {trendData.map((d, i) => (
                    <span key={i}>{d.label}</span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 3: Optimization Opportunities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-[20px] font-medium text-[#1A1A1A]">Optimization Opportunities</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {optimizationOpportunities.map((opportunity, index) => (
            <Card key={index} className="bg-white border border-[#E5E7EB] shadow-none">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-[#D97706] flex-shrink-0 mt-1" />
                    <div className="space-y-2 flex-1">
                      <h3 className="text-[16px] font-medium text-[#1A1A1A] leading-normal">{opportunity.title}</h3>
                      <p className="text-[14px] font-normal text-[#6B7280]">{opportunity.description}</p>
                      <p className="text-[14px] font-medium text-[#1A1A1A]">
                        Potential savings: {opportunity.savings}
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full border-[#E5E7EB] text-[#0066CC] hover:bg-[#F9FAFB] text-[14px]"
                    onClick={() => handleOptimizationAction(opportunity.actionLabel, index)}
                  >
                    {opportunity.actionLabel}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* SECTION 4: Budget Tracking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="space-y-4"
      >
        <h2 className="text-[20px] font-medium text-[#1A1A1A]">Budget Tracking</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              <h3 className="text-[18px] font-medium text-[#1A1A1A]">Daily Budget Overview</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[14px] font-normal text-[#6B7280]">Budget:</span>
                  <span className="text-[14px] font-normal text-[#1A1A1A]">${budget.daily.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[14px] font-normal text-[#6B7280]">Spent:</span>
                  <span className="text-[14px] font-normal text-[#1A1A1A]">${budget.spent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[14px] font-normal text-[#6B7280]">Remaining:</span>
                  <span className="text-[14px] font-normal text-[#1A1A1A]">${budget.remaining.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Text-based progress indicator */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[14px]">
                  <span className="text-[#6B7280]">[</span>
                  <div className="flex-1 flex">
                    {Array.from({ length: 30 }, (_, i) => (
                      <span 
                        key={i} 
                        className={i < (budget.percentage * 30 / 100) ? 'text-[#0066CC]' : 'text-[#E5E7EB]'}
                      >
                        ─
                      </span>
                    ))}
                  </div>
                  <span className="text-[#6B7280]">]</span>
                </div>
                <div className="flex items-center justify-end">
                  <span className="text-[12px] text-[#6B7280]">↑ {budget.percentage}% used</span>
                </div>
              </div>
              
              <div className="flex gap-4 pt-2">
                <Button 
                  variant="outline"
                  size="sm"
                  className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F9FAFB] text-[14px]"
                  onClick={editBudget}
                >
                  Edit budget
                </Button>
                <Button 
                  variant="link"
                  size="sm"
                  className="text-[#0066CC] p-0 h-auto text-[14px] font-normal"
                  onClick={viewBudgetHistory}
                >
                  View history
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 5: Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="space-y-4"
      >
        <h2 className="text-[20px] font-medium text-[#1A1A1A]">Quick Stats</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-white border border-[#E5E7EB] shadow-none">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#6B7280]" />
                      <span className="text-[14px] font-normal text-[#6B7280]">{stat.label}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[16px] font-medium text-[#1A1A1A]">{stat.value}</p>
                      <p className="text-[12px] font-normal text-[#6B7280]">{stat.change}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}