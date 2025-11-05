import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import {
  FileCode,
  Bug,
  CheckSquare,
  FileText,
  TrendingUp,
  Calendar,
  Brain,
  Target,
  Lightbulb
} from 'lucide-react';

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
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');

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
      <div className="space-y-2">
        <h1 className="text-2xl font-normal text-[#1A1A1A]">
          You spent $156.32 on AI code generation this week
        </h1>
        <p className="text-sm font-normal text-[#6B7280]">
          That's $22.33 per day • Similar to last week
        </p>
      </div>

      {/* SECTION 1: Spending Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Spending Breakdown</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-4">
              {spendingData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <Icon className="h-4 w-4 text-[#6B7280]" />
                      <span className="text-sm font-normal text-[#1A1A1A]">{item.label}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex-1 max-w-xs">
                        <div 
                          className="h-4 rounded"
                          style={{ 
                            background: '#0066CC',
                            width: `${item.percentage}%`,
                            minWidth: '8px'
                          }}
                        />
                      </div>
                      <div className="text-right min-w-[100px]">
                        <span className="text-sm font-medium text-[#1A1A1A]">
                          ${item.amount.toFixed(2)} ({item.percentage}%)
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 2: Spending Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Spending Trend</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="h-[200px] relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-[#6B7280] w-8">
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
                
                {/* Average line */}
                <div 
                  className="absolute w-full border-t border-dashed border-[#6B7280]"
                  style={{ top: `${100 - (averageDaily / maxAmount) * 100}%` }}
                />
                
                {/* Data points and line */}
                <svg className="absolute inset-0 w-full h-full">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#0066CC', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#0066CC', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  
                  {/* Line path */}
                  <path
                    d={`M ${trendData.map((d, i) => 
                      `${(i / (trendData.length - 1)) * 100}% ${100 - (d.amount / maxAmount) * 100}%`
                    ).join(' L ')}`}
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                  />
                  
                  {/* Data points */}
                  {trendData.map((d, i) => (
                    <circle
                      key={i}
                      cx={`${(i / (trendData.length - 1)) * 100}%`}
                      cy={`${100 - (d.amount / maxAmount) * 100}%`}
                      r="3"
                      fill="#0066CC"
                      className="hover:r-4 transition-all cursor-pointer"
                      title={`${d.label}: $${d.amount.toFixed(2)}`}
                    />
                  ))}
                </svg>
                
                {/* X-axis labels */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-[#6B7280] translate-y-6">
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
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Optimization Opportunities</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {optimizationOpportunities.map((opportunity, index) => (
            <Card key={index} className="bg-white border border-[#E5E7EB] shadow-none">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h3 className="font-medium text-[#1A1A1A]">{opportunity.title}</h3>
                      <p className="text-sm text-[#6B7280]">{opportunity.description}</p>
                      <p className="text-sm font-medium text-[#1A1A1A]">
                        Potential savings: {opportunity.savings}
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full border-[#E5E7EB] text-[#0066CC] hover:bg-[#F9FAFB]"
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
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Budget Tracking</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[#1A1A1A]">Daily Budget Overview</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">Budget:</span>
                  <span className="text-[#1A1A1A]">${budget.daily.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">Spent:</span>
                  <span className="text-[#1A1A1A]">${budget.spent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">Remaining:</span>
                  <span className="text-[#1A1A1A]">${budget.remaining.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Custom progress indicator */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-[#E5E7EB] rounded">
                    <div 
                      className="h-full bg-[#0066CC] rounded"
                      style={{ width: `${budget.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#6B7280]">↑ {budget.percentage}% used</span>
                </div>
              </div>
              
              <div className="flex gap-4 pt-2">
                <Button 
                  variant="outline"
                  size="sm"
                  className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F9FAFB]"
                >
                  Edit budget
                </Button>
                <Button 
                  variant="link"
                  size="sm"
                  className="text-[#0066CC] p-0 h-auto font-normal"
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
        transition={{ duration: 0.3, delay: 0.4 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Quick Stats</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-white border border-[#E5E7EB] shadow-none">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#6B7280]" />
                      <span className="text-sm text-[#6B7280]">{stat.label}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-[#1A1A1A]">{stat.value}</p>
                      <p className="text-xs text-[#6B7280]">{stat.change}</p>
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