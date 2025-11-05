import React from 'react';

interface ChartDataItem {
  name: string;
  value: number;
  color?: string;
}

interface IssueBarChartProps {
  data: ChartDataItem[];
  maxValue?: number;
  showValues?: boolean;
  className?: string;
}

export function IssueBarChart({ 
  data, 
  maxValue, 
  showValues = true, 
  className = "" 
}: IssueBarChartProps) {
  // Calculate max value if not provided
  const calculatedMaxValue = maxValue || Math.max(...data.map(item => item.value));
  
  // Ensure we don't divide by zero
  const safeMaxValue = calculatedMaxValue > 0 ? calculatedMaxValue : 1;

  return (
    <div className={`space-y-2 ${className}`}>
      {data.map((item, index) => (
        <div key={item.name || index} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-[#1A1A1A] font-medium">{item.name}</span>
            {showValues && (
              <span className="text-[#6B7280]">{item.value}</span>
            )}
          </div>
          <div className="w-full h-4 bg-[#E5E7EB] rounded overflow-hidden">
            <div 
              className="h-full bg-[#0066CC] rounded transition-all duration-500 ease-out"
              style={{ 
                width: `${Math.min((item.value / safeMaxValue) * 100, 100)}%`,
                backgroundColor: item.color || '#0066CC'
              }}
            />
          </div>
        </div>
      ))}
      
      {data.length === 0 && (
        <div className="text-center py-8">
          <p className="text-sm text-[#6B7280]">No data available</p>
        </div>
      )}
    </div>
  );
}

export default IssueBarChart;