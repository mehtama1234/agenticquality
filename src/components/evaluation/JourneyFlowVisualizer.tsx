import React, { useState } from 'react';
import { AlertCircle, CheckCircle, ArrowRight, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StageData {
  name: string;
  completionRate: number;
  dropRate: number;
  ragContribution?: number;
  issues?: string[];
  fixes?: {
    description: string;
    impact: string;
    autoFixAvailable: boolean;
  };
}

interface JourneyFlowVisualizerProps {
  stages: StageData[];
  className?: string;
}

export function JourneyFlowVisualizer({ stages, className }: JourneyFlowVisualizerProps) {
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  const getStageColor = (rate: number) => {
    if (rate >= 90) return 'bg-green-100 border-green-300 text-green-800';
    if (rate >= 75) return 'bg-yellow-100 border-yellow-300 text-yellow-800';
    if (rate >= 60) return 'bg-orange-100 border-orange-300 text-orange-800';
    return 'bg-red-100 border-red-300 text-red-800';
  };

  const getHealthIcon = (rate: number) => {
    if (rate >= 75) return '🟢';
    if (rate >= 60) return '🟡';
    return '🔴';
  };

  return (
    <div className={cn("bg-white rounded-xl p-6 shadow-lg border", className)}>
      <h3 className="text-xl font-semibold mb-6">Customer Journey Flow</h3>
      
      {/* Flow Visualization */}
      <div className="relative">
        {/* Flow Chart */}
        <div className="flex items-start space-x-2 overflow-x-auto pb-4">
          {stages.map((stage, index) => {
            const nextStage = stages[index + 1];
            const flowWidth = nextStage 
              ? (stage.completionRate - stage.dropRate) 
              : stage.completionRate;

            return (
              <div key={index} className="flex items-center">
                {/* Stage Box */}
                <div 
                  className={cn(
                    "relative cursor-pointer transition-all hover:scale-105",
                    "min-w-[140px] p-4 rounded-lg border-2",
                    getStageColor(stage.completionRate),
                    selectedStage === index && "ring-2 ring-blue-500"
                  )}
                  onClick={() => setSelectedStage(index === selectedStage ? null : index)}
                >
                  <div className="font-medium text-sm mb-1">{stage.name}</div>
                  <div className="text-2xl font-bold">
                    {stage.completionRate}%
                  </div>
                  <div className="text-xs mt-1 opacity-75">
                    {getHealthIcon(stage.completionRate)} Health
                  </div>
                  
                  {/* Drop indicator */}
                  {stage.dropRate > 5 && (
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                      <div className="flex items-center text-red-600 text-xs">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        -{stage.dropRate}%
                      </div>
                    </div>
                  )}
                </div>

                {/* Flow Arrow */}
                {index < stages.length - 1 && (
                  <div className="relative mx-2">
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div 
                      className="absolute top-1/2 left-0 h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded"
                      style={{
                        width: `${flowWidth}px`,
                        transform: 'translateY(-50%)',
                        opacity: flowWidth / 100
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stage Details Panel */}
        {selectedStage !== null && stages[selectedStage] && (
          <div className="mt-8 p-6 bg-gray-50 rounded-lg border animate-in slide-in-from-top">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-semibold">{stages[selectedStage].name} Analysis</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Completion: {stages[selectedStage].completionRate}% | 
                  Drop Rate: {stages[selectedStage].dropRate}%
                </p>
              </div>
              <button
                onClick={() => setSelectedStage(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {/* RAG Contribution */}
            {stages[selectedStage].ragContribution && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <AlertCircle className="w-4 h-4 text-yellow-600 mr-2" />
                    <span className="text-sm font-medium">RAG Impact</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-700">
                    {stages[selectedStage].ragContribution}% of failures
                  </span>
                </div>
              </div>
            )}

            {/* Issues */}
            {stages[selectedStage].issues && stages[selectedStage].issues!.length > 0 && (
              <div className="mb-4">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Key Issues</h5>
                <ul className="space-y-1">
                  {stages[selectedStage].issues!.map((issue, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-600">
                      <span className="text-red-500 mr-2">•</span>
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommended Fix */}
            {stages[selectedStage].fixes && (
              <div className="p-4 bg-green-50 border border-green-200 rounded">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-sm font-medium">Recommended Fix</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">
                      {stages[selectedStage].fixes!.description}
                    </p>
                    <p className="text-xs text-gray-600">
                      Expected Impact: <span className="font-medium text-green-700">
                        {stages[selectedStage].fixes!.impact}
                      </span>
                    </p>
                  </div>
                  {stages[selectedStage].fixes!.autoFixAvailable && (
                    <button className="ml-4 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 transition-colors">
                      Auto-Fix
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            {stages[stages.length - 1].completionRate}%
          </div>
          <div className="text-xs text-gray-600">End-to-End Success</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-red-600">
            {stages.reduce((sum, s) => sum + s.dropRate, 0).toFixed(0)}%
          </div>
          <div className="text-xs text-gray-600">Total Dropout</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {stages.length}
          </div>
          <div className="text-xs text-gray-600">Journey Stages</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-600">
            {stages.filter(s => s.completionRate < 75).length}
          </div>
          <div className="text-xs text-gray-600">Stages Need Attention</div>
        </div>
      </div>
    </div>
  );
}