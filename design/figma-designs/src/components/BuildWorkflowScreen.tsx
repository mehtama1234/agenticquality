import React from 'react';
import { Plus, Monitor, FileText, Users } from 'lucide-react';
import { JobStage } from '../types';

interface BuildWorkflowScreenProps {
  onStageChange: (stage: JobStage) => void;
}

export const BuildWorkflowScreen: React.FC<BuildWorkflowScreenProps> = ({ onStageChange }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-medium mb-4">Start Building Your Solution</h3>
        <div className="space-y-4">
          <button className="w-full p-4 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">
            <Plus className="h-5 w-5 mx-auto mb-2" />
            Choose a Template to Get Started
          </button>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                <Monitor className="h-4 w-4 text-blue-600" />
              </div>
              <h4 className="font-medium mb-1">Image Analysis</h4>
              <p className="text-xs text-gray-600">Makes pictures crystal clear</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                <FileText className="h-4 w-4 text-green-600" />
              </div>
              <h4 className="font-medium mb-1">Document Processing</h4>
              <p className="text-xs text-gray-600">Extracts data instantly</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
                <Users className="h-4 w-4 text-purple-600" />
              </div>
              <h4 className="font-medium mb-1">Content Moderation</h4>
              <p className="text-xs text-gray-600">Keeps content safe</p>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <button 
            onClick={() => onStageChange('run')}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium"
          >
            Start Building
          </button>
        </div>
      </div>
    </div>
  );
};