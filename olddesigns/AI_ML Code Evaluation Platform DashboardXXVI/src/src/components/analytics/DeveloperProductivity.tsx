import React, { useState } from 'react';
import { useProductivityMetrics } from '../../data/hooks/useMetrics';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TrendingUp, TrendingDown, Clock, Target, Zap, Users, Calendar, Award, RefreshCw } from 'lucide-react';

interface DeveloperProductivityProps {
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
        trend === 'up' ? 'text-[#059669]' : 
        trend === 'down' ? 'text-[#DC2626]' : 
        'text-[#6B7280]'
      }`}>
        {trend === 'up' ? <TrendingUp className="h-3 w-3 text-[#059669]" /> : 
         trend === 'down' ? <TrendingDown className="h-3 w-3 text-[#DC2626]" /> : 
         <div className="w-3 h-0.5 bg-[#6B7280] rounded" />}
        <span>{improvement > 0 ? '+' : ''}{improvement}%</span>
      </div>
    </div>
    <div className="space-y-1">
      <div className="text-lg font-medium text-[#1A1A1A]">{value}</div>
      <div className="text-xs text-[#6B7280]">{baseline}</div>
    </div>
  </div>
);

export function DeveloperProductivity({
  timeframe = 'week',
  onTimeframeChange,
  onExport
}: DeveloperProductivityProps) {
  const [selectedView, setSelectedView] = useState<'overview' | 'detailed' | 'trends'>('overview');
  
  const { metrics, loading, error, averageImprovement } = useProductivityMetrics();

  if (loading) {
    return (
      <Card className="border-[#E5E7EB] p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-[#E5E7EB] p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">{error}</p>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  // Calculate aggregate data from metrics
  const speedMetric = metrics.find(m => m.category === 'speed');
  const qualityMetrics = metrics.filter(m => m.category === 'quality');
  const efficiencyMetrics = metrics.filter(m => m.category === 'efficiency');
  
  const avgQualityScore = qualityMetrics.length > 0 
    ? qualityMetrics.reduce((sum, m) => sum + m.improvement, 0) / qualityMetrics.length 
    : 85;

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
            {metrics.map((metric, index) => (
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

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between p-3 bg-[#059669]/5 border border-[#059669]/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#059669]/20 rounded-full flex items-center justify-center">
                  <Zap className="h-4 w-4 text-[#059669]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Speed Boost</div>
                  <div className="text-xs text-[#6B7280]">Average improvement</div>
                </div>
              </div>
              <div className="text-lg font-medium text-[#059669]">
                {speedMetric ? speedMetric.improvement : 150}%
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

            <div className="flex items-center justify-between p-3 bg-[#D97706]/5 border border-[#D97706]/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#D97706]/20 rounded-full flex items-center justify-center">
                  <Clock className="h-4 w-4 text-[#D97706]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Time Saved</div>
                  <div className="text-xs text-[#6B7280]">This {timeframe}</div>
                </div>
              </div>
              <div className="text-lg font-medium text-[#D97706]">
                32.4h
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
                    <div className="text-xs text-[#059669]">+58% increase</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Features Delivered/Sprint</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">3.2 → 5.8</div>
                    <div className="text-xs text-[#059669]">+81% increase</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Code Coverage</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">67% → 84%</div>
                    <div className="text-xs text-[#059669]">+17% improvement</div>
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
                    <div className="text-xs text-[#059669]">-42% reduction</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Security Vulnerabilities</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">8 → 2</div>
                    <div className="text-xs text-[#059669]">-75% reduction</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Code Complexity Score</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-[#1A1A1A]">6.2 → 4.1</div>
                    <div className="text-xs text-[#059669]">-34% improvement</div>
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
                <div className="w-12 h-12 bg-[#059669]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="h-6 w-6 text-[#059669]" />
                </div>
                <div className="text-lg font-medium text-[#1A1A1A]">8 developers</div>
                <div className="text-sm text-[#6B7280]">Using AI assistance</div>
                <div className="text-xs text-[#059669] mt-1">100% adoption</div>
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
                <div className="w-12 h-12 bg-[#D97706]/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="h-6 w-6 text-[#D97706]" />
                </div>
                <div className="text-lg font-medium text-[#1A1A1A]">94%</div>
                <div className="text-sm text-[#6B7280]">Developer satisfaction</div>
                <div className="text-xs text-[#D97706] mt-1">+15% increase</div>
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
                            className="h-full bg-[#0066CC] rounded-full"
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
                            className="h-full bg-[#22C55E] rounded-full"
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
              <div className="flex items-start gap-3 p-4 bg-[#059669]/5 border border-[#059669]/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-[#059669] mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Consistent Improvement</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    Productivity has increased 8% each week since AI adoption
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
                <Target className="h-5 w-5 text-[#0066CC] mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Quality Acceleration</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    Code quality improvements accelerating as team gains experience
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-[#D97706]/5 border border-[#D97706]/20 rounded-lg">
                <Clock className="h-5 w-5 text-[#D97706] mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Time Savings Compound</div>
                  <div className="text-xs text-[#6B7280] mt-1">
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