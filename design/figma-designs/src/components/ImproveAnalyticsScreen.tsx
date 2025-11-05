import React from 'react';

export const ImproveAnalyticsScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-medium mb-4">Performance Insights</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-3">Quality Trends</h4>
            <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center border">
              <div className="text-gray-500">Quality improving 12% monthly</div>
            </div>
          </div>
          <div>
            <h4 className="font-medium mb-3">Throughput Analysis</h4>
            <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center border">
              <div className="text-gray-500">Processing 3.2K items/hour</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};