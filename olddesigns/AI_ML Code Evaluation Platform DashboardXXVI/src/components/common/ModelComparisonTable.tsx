import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { CheckCircle2, AlertCircle, XCircle, Brain } from 'lucide-react';

interface ModelData {
  name: string;
  successRate: number;
  security: 'yes' | 'sometimes' | 'rarely';
  cost: number;
  speed: string;
  bestFor: string;
}

interface ModelComparisonTableProps {
  models: ModelData[];
  recommended?: string;
  taskType?: string;
  onModelSelect?: (modelName: string) => void;
  showColumns?: ('successRate' | 'security' | 'cost' | 'speed' | 'bestFor')[];
}

const getSecurityIcon = (security: string) => {
  switch (security) {
    case 'yes': return <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />;
    case 'sometimes': return <AlertCircle className="h-4 w-4 text-[#F59E0B]" />;
    case 'rarely': return <XCircle className="h-4 w-4 text-[#EF4444]" />;
    default: return null;
  }
};

export default function ModelComparisonTable({
  models,
  recommended,
  taskType = "your task",
  onModelSelect,
  showColumns = ['successRate', 'security', 'cost', 'speed']
}: ModelComparisonTableProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl text-[#030213]">
        Pick the best AI for: {taskType}
      </h2>
      
      {/* Recommendation Card */}
      {recommended && (
        <Card className="border-2 border-[#22C55E] bg-[#ffffff]">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="h-6 w-6 text-[#22C55E]" />
              <h3 className="text-lg text-[#030213]">
                We recommend: {recommended}
              </h3>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-[#71717A]/20 bg-[#ffffff]">
          <thead>
            <tr className="border-b border-[#71717A]/20">
              <th className="p-4 text-left text-sm text-[#71717A]">Model</th>
              {showColumns.includes('successRate') && (
                <th className="p-4 text-left text-sm text-[#71717A]">Success Rate</th>
              )}
              {showColumns.includes('security') && (
                <th className="p-4 text-left text-sm text-[#71717A]">Security</th>
              )}
              {showColumns.includes('cost') && (
                <th className="p-4 text-left text-sm text-[#71717A]">Cost</th>
              )}
              {showColumns.includes('speed') && (
                <th className="p-4 text-left text-sm text-[#71717A]">Speed</th>
              )}
              <th className="p-4 text-left text-sm text-[#71717A]">Action</th>
            </tr>
          </thead>
          <tbody>
            {models.map((model, index) => (
              <tr 
                key={model.name}
                className={`border-b border-[#71717A]/20 ${index % 2 === 0 ? '' : 'bg-[#71717A]/5'}`}
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-[#0066CC]" />
                    <span className="text-base text-[#030213]">{model.name}</span>
                    {model.name === recommended && (
                      <Badge className="bg-[#22C55E] text-[#ffffff] text-xs">Recommended</Badge>
                    )}
                  </div>
                </td>
                {showColumns.includes('successRate') && (
                  <td className="p-4 text-base text-[#030213]">{model.successRate}%</td>
                )}
                {showColumns.includes('security') && (
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {getSecurityIcon(model.security)}
                      <span className="text-base text-[#030213] capitalize">{model.security}</span>
                    </div>
                  </td>
                )}
                {showColumns.includes('cost') && (
                  <td className="p-4 text-base text-[#030213]">${model.cost.toFixed(2)}</td>
                )}
                {showColumns.includes('speed') && (
                  <td className="p-4 text-base text-[#030213]">{model.speed}</td>
                )}
                <td className="p-4">
                  <Button
                    size="sm"
                    className="bg-[#0066CC] hover:bg-[#0066CC]/90 text-[#ffffff] text-sm"
                    onClick={() => onModelSelect?.(model.name)}
                  >
                    Use {model.name}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}