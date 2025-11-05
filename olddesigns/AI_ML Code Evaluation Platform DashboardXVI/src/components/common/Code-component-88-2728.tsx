import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ResponsiveTable } from '../ui/mobile-table';
import { CheckCircle2, AlertCircle, XCircle, DollarSign, Zap, Target, Brain } from 'lucide-react';

interface ModelData {
  name: string;
  successRate: number;
  security: 'yes' | 'sometimes' | 'rarely';
  cost: number;
  speed: string;
  bestFor?: string;
  isRecommended?: boolean;
  onSelect?: () => void;
}

interface ModelComparisonTableProps {
  models: ModelData[];
  title?: string;
  showRecommendation?: boolean;
  className?: string;
}

const getSecurityIcon = (security: string) => {
  switch (security) {
    case 'yes':
      return <CheckCircle2 className="h-4 w-4 text-[#059669]" />;
    case 'sometimes':
      return <AlertCircle className="h-4 w-4 text-[#D97706]" />;
    case 'rarely':
      return <XCircle className="h-4 w-4 text-[#DC2626]" />;
    default:
      return null;
  }
};

const getSecurityText = (security: string) => {
  switch (security) {
    case 'yes':
      return 'Yes';
    case 'sometimes':
      return 'Sometimes';
    case 'rarely':
      return 'Rarely';
    default:
      return '-';
  }
};

export function ModelComparisonTable({
  models,
  title = 'Model Comparison',
  showRecommendation = true,
  className = ''
}: ModelComparisonTableProps) {
  const recommendedModel = models.find(m => m.isRecommended) || models[0];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Recommendation Section */}
      {showRecommendation && recommendedModel && (
        <Card className="bg-white border-2 border-[#059669] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-[#059669]" />
                <span className="text-lg font-medium text-[#059669]">Recommended</span>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold text-[#1A1A1A]">{recommendedModel.name}</h2>
                <p className="text-lg text-[#6B7280]">
                  {recommendedModel.bestFor || 'Best for your task type'}
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-[#6B7280]">Success Rate</p>
                  <p className="font-medium text-[#1A1A1A]">{recommendedModel.successRate}%</p>
                </div>
                <div>
                  <p className="text-[#6B7280]">Security</p>
                  <div className="flex items-center gap-1">
                    {getSecurityIcon(recommendedModel.security)}
                    <span className="font-medium text-[#1A1A1A]">
                      {getSecurityText(recommendedModel.security)}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-[#6B7280]">Cost</p>
                  <p className="font-medium text-[#1A1A1A]">${recommendedModel.cost.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[#6B7280]">Speed</p>
                  <p className="font-medium text-[#1A1A1A]">{recommendedModel.speed}</p>
                </div>
              </div>
              
              <div className="flex gap-4 pt-2">
                <Button 
                  className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
                  onClick={recommendedModel.onSelect}
                >
                  Use {recommendedModel.name}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Comparison Table */}
      <Card className="bg-white border border-[#E5E7EB] shadow-none">
        <CardHeader>
          <CardTitle className="text-xl font-medium text-[#1A1A1A]">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E5E7EB]">
                    <th className="text-left p-4 text-sm font-medium text-[#6B7280]">Model</th>
                    <th className="text-left p-4 text-sm font-medium text-[#6B7280]">Success Rate</th>
                    <th className="text-left p-4 text-sm font-medium text-[#6B7280]">Security</th>
                    <th className="text-left p-4 text-sm font-medium text-[#6B7280]">Cost per Request</th>
                    <th className="text-left p-4 text-sm font-medium text-[#6B7280]">Speed</th>
                    <th className="text-left p-4 text-sm font-medium text-[#6B7280]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((model, index) => (
                    <tr key={model.name} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-[#6B7280]" />
                          <span className="font-medium text-[#1A1A1A]">{model.name}</span>
                          {model.isRecommended && (
                            <Badge variant="outline" className="text-xs border-[#059669] text-[#059669]">
                              Recommended
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[#1A1A1A]">{model.successRate}%</span>
                          <div className="w-12 bg-[#E5E7EB] rounded h-2">
                            <div 
                              className="h-full bg-[#0066CC] rounded"
                              style={{ width: `${model.successRate}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getSecurityIcon(model.security)}
                          <span className="text-sm text-[#1A1A1A]">
                            {getSecurityText(model.security)}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3 text-[#6B7280]" />
                          <span className="font-medium text-[#1A1A1A]">{model.cost.toFixed(2)}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-[#6B7280]" />
                          <span className="text-sm text-[#1A1A1A]">{model.speed}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <Button 
                          size="sm"
                          variant="outline"
                          className="border-[#E5E7EB] text-[#0066CC] hover:bg-[#F9FAFB] hover:border-[#0066CC]"
                          onClick={model.onSelect}
                        >
                          Select
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {models.map((model) => (
              <Card key={model.name} className="bg-[#FAFAFA] border border-[#E5E7EB]">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4 text-[#6B7280]" />
                        <span className="font-medium text-[#1A1A1A]">{model.name}</span>
                      </div>
                      {model.isRecommended && (
                        <Badge variant="outline" className="text-xs border-[#059669] text-[#059669]">
                          Recommended
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-[#6B7280]">Success</p>
                        <p className="font-medium text-[#1A1A1A]">{model.successRate}%</p>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">Security</p>
                        <div className="flex items-center gap-1">
                          {getSecurityIcon(model.security)}
                          <span className="font-medium text-[#1A1A1A]">
                            {getSecurityText(model.security)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">Cost</p>
                        <p className="font-medium text-[#1A1A1A]">${model.cost.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-[#6B7280]">Speed</p>
                        <p className="font-medium text-[#1A1A1A]">{model.speed}</p>
                      </div>
                    </div>
                    
                    <Button 
                      size="sm"
                      className="w-full bg-[#0066CC] hover:bg-[#0052A3] text-white"
                      onClick={model.onSelect}
                    >
                      Use {model.name}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}