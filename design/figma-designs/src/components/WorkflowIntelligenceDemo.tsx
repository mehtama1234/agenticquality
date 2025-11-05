import React from 'react';
import { 
  Activity, 
  Database, 
  Brain, 
  ArrowLeft, 
  AlertTriangle, 
  CheckCircle 
} from 'lucide-react';
import { JobScreen, JobStage } from '../types';

interface WorkflowIntelligenceDemoProps {
  onScreenChange: (screen: JobScreen) => void;
  onStageChange: (stage: JobStage) => void;
}

export const WorkflowIntelligenceDemo: React.FC<WorkflowIntelligenceDemoProps> = ({
  onScreenChange,
  onStageChange
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-medium text-gray-900">Mission Control Center</h1>
                <p className="text-gray-600">Real-time AI + Human coordination</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => onScreenChange('demo-workflow-canvas')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
              >
                <Database className="h-4 w-4 mr-2" />
                Workflow Canvas
              </button>
              <button
                onClick={() => onScreenChange('demo-agent-creation')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
              >
                <Brain className="h-4 w-4 mr-2" />
                AI Agent Creation
              </button>
              <button
                onClick={() => onStageChange('run')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Exit Demo
              </button>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
                <div>
                  <div className="font-medium text-orange-900">Workflow Issue Detected</div>
                  <div className="text-orange-700">Emergency radiology workflow needs attention - analysis component blocked</div>
                </div>
              </div>
              <button 
                onClick={() => onScreenChange('demo-agent-creation')}
                className="bg-orange-600 hover:bg-orange-700 text-white font-medium px-4 py-2 rounded-md"
              >
                Create AI Helper
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-emerald-300 bg-emerald-50 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <CheckCircle className="h-8 w-8 text-emerald-500" />
                <div>
                  <h3 className="font-medium text-gray-900">Emergency Medical Scans</h3>
                  <p className="text-gray-600">Healthcare</p>
                </div>
              </div>
              <span className="bg-emerald-500 text-white px-3 py-1 rounded text-sm font-medium">THRIVING</span>
            </div>
          </div>

          <div className="bg-white border-2 border-orange-300 bg-orange-50 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <AlertTriangle className="h-8 w-8 text-orange-500" />
                <div>
                  <h3 className="font-medium text-gray-900">Tesla Autonomous Vision</h3>
                  <p className="text-gray-600">Automotive</p>
                </div>
              </div>
              <span className="bg-orange-500 text-white px-3 py-1 rounded text-sm font-medium">NEEDS ATTENTION</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};