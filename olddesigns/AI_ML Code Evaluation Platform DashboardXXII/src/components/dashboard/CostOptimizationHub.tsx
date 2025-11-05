import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  DollarSign,
  TrendingDown,
  TrendingUp,
  Zap,
  Target,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Settings,
  Download
} from 'lucide-react';

/**
 * CostOptimizationHub - Central hub for cost optimization features
 * 
 * This component provides comprehensive cost optimization including:
 * - Real-time cost monitoring and alerts
 * - Optimization recommendations
 * - Budget management and forecasting
 * - Cost breakdown and analysis
 */

interface OptimizationRecommendation {
  id: string;
  title: string;
  description: string;
  potentialSavings: number;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  category: string;
}

const mockRecommendations: OptimizationRecommendation[] = [
  {
    id: '1',
    title: 'Switch to smaller model for simple tasks',
    description: 'Use GPT-3.5 instead of GPT-4 for basic code completion',
    potentialSavings: 340,
    effort: 'low',
    impact: 'high',
    category: 'Model Selection'
  },
  {
    id: '2',
    title: 'Implement request batching',
    description: 'Batch multiple API calls to reduce per-request overhead',
    potentialSavings: 180,
    effort: 'medium',
    impact: 'medium',
    category: 'API Optimization'
  },
  {
    id: '3',
    title: 'Enable caching for repetitive queries',
    description: 'Cache common code analysis results for 24 hours',
    potentialSavings: 220,
    effort: 'low',
    impact: 'medium',
    category: 'Caching'
  }
];

function RecommendationCard({ recommendation }: { recommendation: OptimizationRecommendation }) {
  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'low': return 'text-[#22C55E] bg-green-50 border-green-200';
      case 'medium': return 'text-[#F59E0B] bg-yellow-50 border-yellow-200';
      case 'high': return 'text-[#DC2626] bg-red-50 border-red-200';
      default: return 'text-[#6B7280] bg-gray-50 border-gray-200';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-[#22C55E] bg-green-50 border-green-200';
      case 'medium': return 'text-[#0066CC] bg-blue-50 border-blue-200';
      case 'low': return 'text-[#6B7280] bg-gray-50 border-gray-200';
      default: return 'text-[#6B7280] bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">{recommendation.title}</CardTitle>
            <CardDescription className="mt-1">
              {recommendation.description}
            </CardDescription>
          </div>
          <div className="text-right ml-4">
            <div className="text-lg font-medium text-[#22C55E]">
              ${recommendation.potentialSavings}
            </div>
            <div className="text-xs text-[#6B7280]">monthly savings</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className={`text-xs ${getEffortColor(recommendation.effort)}`}>
              {recommendation.effort} effort
            </Badge>
            <Badge className={`text-xs ${getImpactColor(recommendation.impact)}`}>
              {recommendation.impact} impact
            </Badge>
            <Badge variant="outline" className="text-xs">
              {recommendation.category}
            </Badge>
          </div>
          <Button size="sm" className="bg-[#0066CC] text-white">
            Apply
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function CostOptimizationHub() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [totalSavings] = useState(740);
  const [monthlyBudget] = useState(2500);
  const [currentSpend] = useState(1840);

  const utilizationRate = (currentSpend / monthlyBudget) * 100;

  return (
    <div className="space-y-6">
      {/* Cost Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">
              ${currentSpend.toLocaleString()}
            </div>
            <div className="text-xs text-[#6B7280]">Monthly Spend</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#22C55E]">
              ${totalSavings}
            </div>
            <div className="text-xs text-[#6B7280]">Potential Savings</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#0066CC]">
              {utilizationRate.toFixed(0)}%
            </div>
            <div className="text-xs text-[#6B7280]">Budget Utilization</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#F59E0B]">
              ${monthlyBudget - currentSpend}
            </div>
            <div className="text-xs text-[#6B7280]">Remaining Budget</div>
          </CardContent>
        </Card>
      </div>

      {/* Budget Progress */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Budget Tracking
          </CardTitle>
          <CardDescription>
            Current month budget utilization and forecasting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B7280]">Budget Utilization</span>
              <span className="text-sm font-medium">{utilizationRate.toFixed(1)}%</span>
            </div>
            <Progress value={utilizationRate} className="h-3" />
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-sm font-medium text-[#1A1A1A]">
                  ${currentSpend.toLocaleString()}
                </div>
                <div className="text-xs text-[#6B7280]">Current Spend</div>
              </div>
              <div>
                <div className="text-sm font-medium text-[#1A1A1A]">
                  ${monthlyBudget.toLocaleString()}
                </div>
                <div className="text-xs text-[#6B7280]">Monthly Budget</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optimization Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Quick Actions */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Quick Optimizations
              </CardTitle>
              <CardDescription>
                Apply these optimizations to reduce costs immediately
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="gap-2 h-auto p-4">
                  <TrendingDown className="h-5 w-5 text-[#22C55E]" />
                  <div className="text-left">
                    <div className="font-medium">Auto-scale Models</div>
                    <div className="text-xs text-[#6B7280]">Save ~$200/month</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="gap-2 h-auto p-4">
                  <Settings className="h-5 w-5 text-[#0066CC]" />
                  <div className="text-left">
                    <div className="font-medium">Enable Caching</div>
                    <div className="text-xs text-[#6B7280]">Save ~$150/month</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Cost Trends */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Cost Trends
              </CardTitle>
              <CardDescription>
                Your spending patterns over the last 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { month: 'November', spend: 1840, change: -8.2 },
                  { month: 'October', spend: 2001, change: 12.5 },
                  { month: 'September', spend: 1778, change: -3.1 },
                  { month: 'August', spend: 1834, change: 5.7 },
                  { month: 'July', spend: 1735, change: -2.4 },
                  { month: 'June', spend: 1778, change: 0 }
                ].map((item) => (
                  <div key={item.month} className="flex items-center justify-between">
                    <span className="text-sm text-[#1A1A1A]">{item.month}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">${item.spend.toLocaleString()}</span>
                      <div className="flex items-center gap-1">
                        {item.change > 0 ? (
                          <TrendingUp className="h-3 w-3 text-[#DC2626]" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-[#22C55E]" />
                        )}
                        <span className={`text-xs ${
                          item.change > 0 ? 'text-[#DC2626]' : 'text-[#22C55E]'
                        }`}>
                          {Math.abs(item.change)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <div className="space-y-4">
            {mockRecommendations.map((recommendation) => (
              <RecommendationCard
                key={recommendation.id}
                recommendation={recommendation}
              />
            ))}
          </div>
          
          <Card className="border-[#E5E7EB]">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-[#22C55E] mx-auto mb-4" />
              <h3 className="text-base font-medium text-[#1A1A1A] mb-2">
                All Current Recommendations Applied
              </h3>
              <p className="text-sm text-[#6B7280] mb-4">
                You've implemented all available optimizations. New recommendations will appear as your usage patterns change.
              </p>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export Optimization Report
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle>Cost by Service</CardTitle>
                <CardDescription>
                  Breakdown of costs across different AI services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { service: 'GPT-4', cost: 980, percentage: 53 },
                    { service: 'Claude 3', cost: 420, percentage: 23 },
                    { service: 'Code Analysis', cost: 280, percentage: 15 },
                    { service: 'Embeddings', cost: 160, percentage: 9 }
                  ].map((item) => (
                    <div key={item.service} className="flex items-center justify-between">
                      <span className="text-sm text-[#1A1A1A]">{item.service}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={item.percentage} className="w-20 h-2" />
                        <span className="text-sm font-medium w-16 text-right">
                          ${item.cost}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle>Optimization Impact</CardTitle>
                <CardDescription>
                  Potential savings by optimization category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-lg">
                    <div className="text-2xl font-medium text-[#22C55E]">$740</div>
                    <div className="text-sm text-[#6B7280]">Total Monthly Savings</div>
                  </div>
                  
                  <div className="space-y-2">
                    {[
                      { category: 'Model Selection', savings: 340 },
                      { category: 'Caching', savings: 220 },
                      { category: 'API Optimization', savings: 180 }
                    ].map((item) => (
                      <div key={item.category} className="flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">{item.category}</span>
                        <span className="font-medium text-[#1A1A1A]">${item.savings}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}