import React, { useState } from 'react';
import { usePredictiveQuality } from '../../data/hooks/useMetrics';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TrendingUp, TrendingDown, AlertTriangle, Target, Layers, Calendar, ChevronRight, RefreshCw } from 'lucide-react';

interface PredictiveQualityProps {
  onViewDetails?: (prediction: any) => void;
  onExport?: () => void;
}

const PredictionCard = ({ 
  prediction, 
  onViewDetails 
}: { 
  prediction: any;
  onViewDetails?: (prediction: any) => void;
}) => {
  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return '#22C55E';
      case 'medium': return '#F59E0B';
      case 'low': return '#DC2626';
      default: return '#71717A';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return '#22C55E';
      case 'medium': return '#F59E0B';
      case 'high': return '#DC2626';
      default: return '#71717A';
    }
  };

  return (
    <Card className="border-[#E5E7EB] p-4 cursor-pointer" onClick={() => onViewDetails?.(prediction)}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-base font-medium text-[#1A1A1A] mb-1">{prediction.title}</h3>
            <div className="flex items-center gap-2">
              <div className="text-lg font-medium text-[#0066CC]">{prediction.prediction}</div>
              <Badge 
                style={{ 
                  backgroundColor: `${getConfidenceColor(prediction.confidence)}15`,
                  color: getConfidenceColor(prediction.confidence),
                  border: `1px solid ${getConfidenceColor(prediction.confidence)}30`
                }}
                className="text-xs"
              >
                {prediction.confidence} confidence
              </Badge>
              {prediction.riskLevel && (
                <Badge 
                  style={{ 
                    backgroundColor: `${getRiskColor(prediction.riskLevel)}15`,
                    color: getRiskColor(prediction.riskLevel),
                    border: `1px solid ${getRiskColor(prediction.riskLevel)}30`
                  }}
                  className="text-xs"
                >
                  {prediction.riskLevel} risk
                </Badge>
              )}
            </div>
            <div className="text-xs text-[#6B7280] mt-1">{prediction.timeframe}</div>
          </div>
          <ChevronRight className="h-4 w-4 text-[#6B7280]" />
        </div>

        {/* Key Factors */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-[#6B7280]">Key Factors</div>
          <div className="space-y-1">
            {prediction.factors.slice(0, 3).map((factor: any, index: number) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    factor.trend === 'positive' ? 'bg-[#22C55E]' :
                    factor.trend === 'negative' ? 'bg-[#DC2626]' :
                    'bg-[#71717A]'
                  }`} />
                  <span className="text-[#1A1A1A]">{factor.factor}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`${
                    factor.impact > 0 ? 'text-[#22C55E]' : 
                    factor.impact < 0 ? 'text-[#DC2626]' : 
                    'text-[#71717A]'
                  }`}>
                    {factor.impact > 0 ? '+' : ''}{factor.impact.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
            {prediction.factors.length > 3 && (
              <div className="text-xs text-[#6B7280]">
                +{prediction.factors.length - 3} more factors
              </div>
            )}
          </div>
        </div>

        {/* Recommendation */}
        {prediction.recommendation && (
          <div className="p-4 bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg">
            <div className="text-xs font-medium text-[#0066CC] mb-1">Recommendation</div>
            <div className="text-xs text-[#1A1A1A]">{prediction.recommendation}</div>
          </div>
        )}
      </div>
    </Card>
  );
};

const PredictionChart = ({ data }: { data: any[] }) => {
  const maxValue = Math.max(...data.map(d => Math.max(d.predicted, d.actual || 0)));
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-medium text-[#1A1A1A]">Quality Prediction Trend</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#0066CC] rounded" />
            <span className="text-[#6B7280]">Predicted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#22C55E] rounded" />
            <span className="text-[#6B7280]">Actual</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6B7280]">{item.week}</span>
              <div className="flex items-center gap-3">
                <span className="text-[#0066CC]">P: {item.predicted}%</span>
                {item.actual && (
                  <span className="text-[#22C55E]">A: {item.actual}%</span>
                )}
                <span className="text-xs text-[#6B7280]">±{item.confidence}%</span>
              </div>
            </div>
            
            <div className="relative">
              {/* Predicted Bar */}
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-1 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#0066CC] rounded-full"
                    style={{ width: `${(item.predicted / maxValue) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Actual Bar (if available) */}
              {item.actual && (
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#22C55E] rounded-full"
                      style={{ width: `${(item.actual / maxValue) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Accuracy indicator */}
            {item.actual && (
              <div className="text-xs text-right">
                <span className={`${
                  Math.abs(item.predicted - item.actual) <= item.confidence ? 'text-[#22C55E]' : 'text-[#F59E0B]'
                }`}>
                  {Math.abs(item.predicted - item.actual) <= item.confidence ? 'Accurate' : 'Off by ' + Math.abs(item.predicted - item.actual).toFixed(1) + '%'}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export function PredictiveQuality({
  onViewDetails,
  onExport
}: PredictiveQualityProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter'>('week');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'quality' | 'risk' | 'performance'>('all');

  const { 
    predictions, 
    predictionData, 
    loading, 
    error, 
    accuracy, 
    highRiskPredictions 
  } = usePredictiveQuality(selectedTimeframe);

  if (loading) {
    return (
      <Card className="border-[#E5E7EB] p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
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

  // Filter predictions by category
  const filteredPredictions = predictions.filter((pred: any) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'quality') return pred.title.toLowerCase().includes('quality');
    if (selectedCategory === 'risk') return pred.title.toLowerCase().includes('risk') || pred.title.toLowerCase().includes('bug');
    if (selectedCategory === 'performance') return pred.title.toLowerCase().includes('performance');
    return true;
  });

  // Calculate accuracy for completed predictions
  const completedPredictions = predictionData.filter((d: any) => d.actual !== undefined);

  return (
    <Card className="border-[#E5E7EB] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0066CC]/10 rounded-lg flex items-center justify-center">
            <Layers className="h-5 w-5 text-[#0066CC]" />
          </div>
          <div>
            <h2 className="text-lg font-medium text-[#1A1A1A]">
              Quality Predictions
            </h2>
            <p className="text-sm text-[#6B7280]">
              AI-powered predictions for code quality and risks
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={onExport}>
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-sm font-medium text-[#1A1A1A]">Timeframe:</span>
        {(['week', 'month', 'quarter'] as const).map((timeframe) => (
          <Button
            key={timeframe}
            size="sm"
            variant={selectedTimeframe === timeframe ? 'default' : 'outline'}
            onClick={() => setSelectedTimeframe(timeframe)}
            className={selectedTimeframe === timeframe ? 'bg-[#0066CC] text-white' : ''}
          >
            {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
          </Button>
        ))}
        
        <div className="ml-4 flex items-center gap-2">
          <span className="text-sm font-medium text-[#1A1A1A]">Category:</span>
          {(['all', 'quality', 'risk', 'performance'] as const).map((category) => (
            <Button
              key={category}
              size="sm"
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'bg-[#0066CC] text-white' : ''}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Model Accuracy */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <Target className="h-8 w-8 text-[#22C55E]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">{accuracy.toFixed(1)}%</div>
              <div className="text-sm text-[#6B7280]">Prediction Accuracy</div>
            </div>
          </div>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-8 w-8 text-[#0066CC]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">{completedPredictions.length}</div>
              <div className="text-sm text-[#6B7280]">Validated Predictions</div>
            </div>
          </div>
        </Card>
        
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-[#F59E0B]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">
                {highRiskPredictions}
              </div>
              <div className="text-sm text-[#6B7280]">High Risk Predictions</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Predictions Grid */}
      <div className="space-y-4 mb-6">
        <h3 className="text-base font-medium text-[#1A1A1A]">
          Current Predictions ({filteredPredictions.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPredictions.map((prediction: any, index: number) => (
            <PredictionCard
              key={index}
              prediction={prediction}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>

      {/* Prediction Trend Chart */}
      <div className="mt-6">
        <PredictionChart data={predictionData} />
      </div>

      {/* Model Performance Insights */}
      <div className="mt-6 p-4 bg-[#F3F4F6] rounded-lg">
        <h4 className="text-sm font-medium text-[#1A1A1A] mb-3">Model Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#22C55E]" />
              <span className="text-[#22C55E] font-medium">Improving Trends</span>
            </div>
            <ul className="text-[#6B7280] space-y-1 ml-6">
              <li>• Quality predictions accuracy increased 12% this month</li>
              <li>• Risk identification precision improved significantly</li>
              <li>• Team adoption of recommendations up 34%</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
              <span className="text-[#F59E0B] font-medium">Areas for Improvement</span>
            </div>
            <ul className="text-[#6B7280] space-y-1 ml-6">
              <li>• Performance predictions need more historical data</li>
              <li>• Security risk timing estimates vary by ±20%</li>
              <li>• Complex refactoring impact difficult to predict</li>
            </ul>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default PredictiveQuality;