import React from 'react';
import { Monitor, Settings, FileText, Users, Globe } from 'lucide-react';
import { JobStage } from '../types';

interface DiscoverValueScreenProps {
  onStageChange: (stage: JobStage) => void;
}

export const DiscoverValueScreen: React.FC<DiscoverValueScreenProps> = ({ onStageChange }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-medium mb-4">Real Solutions Delivering Results</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
              <Monitor className="h-4 w-4 text-blue-600" />
            </div>
            <h4 className="font-medium mb-2">Makes Medical Scans Crystal Clear</h4>
            <p className="text-sm text-gray-600 mb-3">Instantly spots life-threatening conditions in emergency room scans</p>
            <div className="text-sm font-medium text-green-600">Saves 2-3 hours per case</div>
            <div className="text-xs text-gray-500 mt-1">Mercy Hospital Network</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-3">
              <Settings className="h-4 w-4 text-green-600" />
            </div>
            <h4 className="font-medium mb-2">Catches Defects Before Shipping</h4>
            <p className="text-sm text-gray-600 mb-3">Automated quality control for manufacturing lines</p>
            <div className="text-sm font-medium text-green-600">Reduces defects by 87%</div>
            <div className="text-xs text-gray-500 mt-1">Tesla Manufacturing</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
              <FileText className="h-4 w-4 text-purple-600" />
            </div>
            <h4 className="font-medium mb-2">Processes Forms Instantly</h4>
            <p className="text-sm text-gray-600 mb-3">Extract and validate data from insurance claims</p>
            <div className="text-sm font-medium text-green-600">10x faster processing</div>
            <div className="text-xs text-gray-500 mt-1">State Farm Insurance</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <Users className="h-4 w-4 text-orange-600" />
            </div>
            <h4 className="font-medium mb-2">Keeps Content Safe at Scale</h4>
            <p className="text-sm text-gray-600 mb-3">Smart content moderation for social platforms</p>
            <div className="text-sm font-medium text-green-600">99.8% accuracy rate</div>
            <div className="text-xs text-gray-500 mt-1">Meta Platforms</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mb-3">
              <Globe className="h-4 w-4 text-amber-600" />
            </div>
            <h4 className="font-medium mb-2">Preserves Indigenous Languages</h4>
            <p className="text-sm text-gray-600 mb-3">AI translation with community validation for low-resource languages</p>
            <div className="text-sm font-medium text-green-600">23 languages supported</div>
            <div className="text-xs text-gray-500 mt-1">First Nations Education Council</div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <button 
            onClick={() => onStageChange('build')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium"
          >
            Build My Solution
          </button>
        </div>
      </div>
    </div>
  );
};