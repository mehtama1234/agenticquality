import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TrendingUp, TrendingDown, Clock, Target, Zap, Users, Calendar, Award } from 'lucide-react';

interface ProductivityMetric {
  label: string;
  value: string;
  baseline: string;
  trend: 'up' | 'down' | 'stable';
  improvement: number;
  period: string;
}

interface ProductivityData {
  day: string;
  manual: number;
  aiAssisted: number;
  qualityScore: number;
  timeToDelivery: number;
}

interface DeveloperProductivityProps {
  metrics?: ProductivityMetric[];
  productivityData?: ProductivityData[];
  timeframe?: 'week' | 'month' | 'quarter';
  onTimeframeChange?: (timeframe: 'week' | 'month' | 'quarter') => void;
  onExport?: () => void;
}

const MetricDisplay = ({ 
  label, 
  value, 
  baseline, 
  trend, 
  improvement 
}: {
  label: string;
  value: string;
  baseline: string;
  trend: 'up' | 'down' | 'stable';
  improvement: number;
}) => (
  <div className="p-4 border border-[#E5E7EB] rounded-lg">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-sm font-medium text-[#6B7280]">{label}</h3>
      <div className={`flex items-center gap-1 text-xs ${
        trend === 'up' ? 'text-[#22C55E]' : 
        trend === 'down' ? 'text-[#DC2626]' : 
        'text-[#71717A]'
      }`}>
        {trend === 'up' ? <TrendingUp className="h-3 w-3" /> : 
         trend === 'down' ? <TrendingDown className="h-3 w-3" /> : 
         <div className="w-3 h-0.5 bg-[#71717A] rounded" />}
        <span>{improvement > 0 ? '+' : ''}{improvement}%</span>
      </div>
    </div>
    <div className="space-y-1">
      <div className="text-lg font-medium text-[#1A1A1A]">{value}</div>
      <div className="text-xs text-[#6B7280]">{baseline}</div>
    </div>
  </div>
);

const ProductivityChart = ({ data }: { data: ProductivityData[] }) => {
  const maxValue = Math.max(...data.map(d => Math.max(d.manual, d.aiAssisted)));
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-[#1A1A1A]">Development Speed Comparison</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#71717A] rounded" />
            <span className="text-[#6B7280]">Manual Coding</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#0066CC] rounded" />
            <span className="text-[#6B7280]">AI-Assisted</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#6B7280]">{item.day}</span>
              <span className="text-[#1A1A1A] font-medium">
                {((item.aiAssisted / item.manual) * 100).toFixed(0)}% faster
              </span>
            </div>
            <div className="space-y-1">
              {/* Manual Coding Bar */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#6B7280] w-16">Manual</span>
                <div className="flex-1 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#71717A] rounded-full transition-all duration-500"
                    style={{ width: `${(item.manual / maxValue) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-[#1A1A1A] w-12">{item.manual}h</span>
              </div>
              
              {/* AI-Assisted Bar */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#6B7280] w-16">AI-Assisted</span>
                <div className="flex-1 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#0066CC] rounded-full transition-all duration-500"
                    style={{ width: `${(item.aiAssisted / maxValue) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-[#1A1A1A] w-12">{item.aiAssisted}h</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export function DeveloperProductivity({
  metrics,
  productivityData,
  timeframe = 'week',
  onTimeframeChange,
  onExport
}: DeveloperProductivityProps) {
  const [selectedView, setSelectedView] = useState<'overview' | 'detailed' | 'trends'>('overview');

  // Sample metrics data
  const defaultMetrics: ProductivityMetric[] = [
    {
      label: 'Code Quality Improvement',
      value: '+32%',
      baseline: 'vs manual coding',
      trend: 'up',
      improvement: 32,
      period: 'Last 30 days'
    },
    {
      label: 'Development Speed',
      value: '2.5x',
      baseline: 'faster delivery',
      trend: 'up',
      improvement: 150,
      period: 'Average boost'
    },
    {
      label: 'Bug Reduction',
      value: '-45%',
      baseline: 'fewer issues',
      trend: 'up',
      improvement: 45,
      period: 'Post-deployment'
    },
    {
      label: 'Code Review Time',
      value: '-38%',
      baseline: 'faster reviews',
      trend: 'up',
      improvement: 38,
      period: 'Per PR review'
    }
  ];

  // Sample productivity data
  const defaultProductivityData: ProductivityData[] = [
    { day: 'Mon', manual: 8, aiAssisted: 3.2, qualityScore: 78, timeToDelivery: 5 },
    { day: 'Tue', manual: 7.5, aiAssisted: 3.1, qualityScore: 82, timeToDelivery: 4 },
    { day: 'Wed', manual: 8.2, aiAssisted: 3.3, qualityScore: 85, timeToDelivery: 3.5 },
    { day: 'Thu', manual: 7.8, aiAssisted: 3.0, qualityScore: 88, timeToDelivery: 3 },
    { day: 'Fri', manual: 8.1, aiAssisted: 3.2, qualityScore: 91, timeToDelivery: 2.5 }
  ];

  const displayMetrics = metrics || defaultMetrics;
  const displayData = productivityData || defaultProductivityData;

  // Calculate aggregate improvements
  const avgSpeedImprovement = displayData.reduce((sum, d) => 
    sum + ((d.manual - d.aiAssisted) / d.manual), 0) / displayData.length * 100;
  
  const avgQualityScore = displayData.reduce((sum, d) => sum + d.qualityScore, 0) / displayData.length;
  
  const totalTimeSaved = displayData.reduce((sum, d) => sum + (d.manual - d.aiAssisted), 0);

  return (
    <Card className="border-[#E5E7EB] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-medium text-[#1A1A1A] mb-1">
            AI-Assisted Development Impact
          </h2>
          <p className="text-sm text-[#6B7280]">
            Measuring productivity gains from AI-powered development tools
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['week', 'month', 'quarter'] as const).map((period) => (
            <Button
              key={period}
              size="sm"
              variant={timeframe === period ? 'default' : 'outline'}
              onClick={() => onTimeframeChange?.(period)}
              className={timeframe === period ? 'bg-[#0066CC] text-white' : ''}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </Button>
          ))}
          <Button size="sm" variant="outline" onClick={onExport}>
            Export
          </Button>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex items-center gap-2 mb-6">
        {(['overview', 'detailed', 'trends'] as const).map((view) => (
          <Button
            key={view}
            size="sm"
            variant={selectedView === view ? 'default' : 'ghost'}
            onClick={() => setSelectedView(view)}
            className={selectedView === view ? 'bg-[#0066CC] text-white' : ''}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </Button>
        ))}
      </div>

      {selectedView === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayMetrics.map((metric, index) => (
              <MetricDisplay
                key={index}
                label={metric.label}
                value={metric.value}
                baseline={metric.baseline}
                trend={metric.trend}
                improvement={metric.improvement}
              />
            ))}
          </div>

          {/* Main Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Speed Comparison Chart */}
            <div className="space-y-4">
              <ProductivityChart data={displayData} />
            </div>

            {/* Summary Stats */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-[#1A1A1A]">Impact Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#22C55E]/20 rounded-full flex items-center justify-center">
                      <Zap className="h-4 w-4 text-[#22C55E]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">Speed Boost</div>
                      <div className="text-xs text-[#6B7280]">Average improvement</div>
                    </div>
                  </div>
                  <div className="text-lg font-medium text-[#22C55E]">
                    {avgSpeedImprovement.toFixed(1)}%
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#0066CC]/20 rounded-full flex items-center justify-center">
                      <Target className="h-4 w-4 text-[#0066CC]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">Quality Score</div>
                      <div className="text-xs text-[#6B7280]">Average rating</div>
                    </div>
                  </div>
                  <div className="text-lg font-medium text-[#0066CC]">
                    {avgQualityScore.toFixed(1)}%
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#F59E0B]/20 rounded-full flex items-center justify-center">
                      <Clock className="h-4 w-4 text-[#F59E0B]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">Time Saved</div>
                      <div className="text-xs text-[#6B7280]">This {timeframe}</div>
                    </div>
                  </div>
                  <div className="text-lg font-medium text-[#F59E0B]">
                    {totalTimeSaved.toFixed(1)}h
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedView === 'detailed' && (
        <div className="space-y-6">
          {/* Detailed Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB] p-4">
              <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Development Efficiency</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Lines of Code/Hour</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">245 → 387</div>
                    <div className="text-xs text-[#22C55E]">+58% increase</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Features Delivered/Sprint</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">3.2 → 5.8</div>
                    <div className="text-xs text-[#22C55E]">+81% increase</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Code Coverage</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">67% → 84%</div>
                    <div className="text-xs text-[#22C55E]">+17% improvement</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Time to First Review</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">2.3h → 1.4h</div>
                    <div className="text-xs text-[#22C55E]">-39% reduction</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border-[#E5E7EB] p-4">
              <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Improvements</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Bugs in Production</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">12 → 7</div>
                    <div className="text-xs text-[#22C55E]">-42% reduction</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Security Vulnerabilities</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">8 → 2</div>
                    <div className="text-xs text-[#22C55E]">-75% reduction</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Code Complexity Score</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">6.2 → 4.1</div>
                    <div className="text-xs text-[#22C55E]">-34% improvement</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Documentation Coverage</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">45% → 78%</div>
                    <div className="text-xs text-[#22C55E]">+33% improvement</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Team Impact */}
          <Card className="border-[#E5E7EB] p-4">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Team Impact</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#22C55E]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="h-6 w-6 text-[#22C55E]" />
                </div>
                <div className="text-lg font-medium text-[#1A1A1A]">8 developers</div>
                <div className="text-sm text-[#6B7280]">Using AI assistance</div>
                <div className="text-xs text-[#22C55E] mt-1">100% adoption</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#0066CC]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Calendar className="h-6 w-6 text-[#0066CC]" />
                </div>
                <div className="text-lg font-medium text-[#1A1A1A]">2.3 weeks</div>
                <div className="text-sm text-[#6B7280]">Faster sprint delivery</div>
                <div className="text-xs text-[#0066CC] mt-1">28% improvement</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#F59E0B]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="h-6 w-6 text-[#F59E0B]" />
                </div>
                <div className="text-lg font-medium text-[#1A1A1A]">94%</div>
                <div className="text-sm text-[#6B7280]">Developer satisfaction</div>
                <div className="text-xs text-[#F59E0B] mt-1">+15% increase</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedView === 'trends' && (
        <div className="space-y-6">
          {/* Trend Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB] p-4">
              <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Productivity Trends</h3>
              <div className="space-y-3">
                {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, index) => {
                  const efficiency = 65 + (index * 8);
                  return (
                    <div key={week} className="flex items-center justify-between">
                      <span className="text-sm text-[#6B7280]">{week}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#0066CC] rounded-full transition-all duration-500"
                            style={{ width: `${efficiency}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-[#1A1A1A] w-12">
                          {efficiency}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="border-[#E5E7EB] p-4">
              <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Quality Trends</h3>
              <div className="space-y-3">
                {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, index) => {
                  const quality = 72 + (index * 5);
                  return (
                    <div key={week} className="flex items-center justify-between">
                      <span className="text-sm text-[#6B7280]">{week}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#22C55E] rounded-full transition-all duration-500"
                            style={{ width: `${quality}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-[#1A1A1A] w-12">
                          {quality}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Insights */}
          <Card className="border-[#E5E7EB] p-4">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-4">Key Insights</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-[#22C55E] mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Consistent Improvement</div>
                  <div className="text-xs text-[#6B7280]">
                    Productivity has increased 8% each week since AI adoption
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
                <Target className="h-5 w-5 text-[#0066CC] mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Quality Acceleration</div>
                  <div className="text-xs text-[#6B7280]">
                    Code quality improvements accelerating as team gains experience
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-lg">
                <Clock className="h-5 w-5 text-[#F59E0B] mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Time Savings Compound</div>
                  <div className="text-xs text-[#6B7280]">
                    Each saved hour allows for more feature development and testing
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </Card>
  );
}

export default DeveloperProductivity;