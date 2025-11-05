import React from 'react';
import { CheckCircle, Target } from 'lucide-react';
import { UserPersona, JobStage } from '../types';
import { personas } from '../constants/personas';

interface AppSidebarProps {
  currentPersona: UserPersona;
  currentStage: JobStage;
  jobStages: Record<string, any>;
  handleStageChange: (stage: JobStage) => void;
}

export function AppSidebar({
  currentPersona,
  currentStage,
  jobStages,
  handleStageChange
}: AppSidebarProps) {
  return (
    <div className="w-80 h-full bg-gray-50 border-r border-gray-200 flex-shrink-0 flex flex-col">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-3 mb-3">
          {React.createElement(personas[currentPersona].icon, { 
            className: `h-6 w-6 ${personas[currentPersona].color.replace('bg-', 'text-')}` 
          })}
          <h3 className="font-medium text-gray-900">Navigation</h3>
        </div>
        <p className="text-sm text-gray-600">
          Choose what you want to accomplish
        </p>
      </div>

      {/* Job Stages Navigation */}
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Jobs to be Done</h4>
          {Object.entries(jobStages).map(([stageId, stage]) => {
            const StageIcon = stage.icon;
            const isActive = currentStage === stageId;
            
            return (
              <button
                key={stageId}
                onClick={() => handleStageChange(stageId as JobStage)}
                className={`w-full text-left p-4 rounded-lg font-medium transition-all duration-200 ${
                  stageId === 'demo' 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg' 
                    : isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-200'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mt-0.5 ${
                    isActive && stageId !== 'demo' ? 'bg-white' : 
                    stageId === 'demo' ? 'bg-white/20' : 
                    isActive ? 'bg-white' : stage.color
                  }`}>
                    <StageIcon className={`h-5 w-5 ${
                      isActive && stageId !== 'demo' ? 'text-blue-600' : 
                      stageId === 'demo' ? 'text-white' :
                      isActive ? 'text-blue-600' : 'text-white'
                    }`} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium mb-1">{stage.title}</div>
                    <div className={`text-sm leading-tight ${
                      stageId === 'demo' ? 'text-white/90' : 
                      isActive ? 'text-blue-100' : 'text-gray-600'
                    }`}>
                      {stage.subtitle || stage.description}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Persona Focus Areas */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Your Focus Areas</h4>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="space-y-3">
              {personas[currentPersona].priorities.slice(0, 3).map((priority, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700 leading-tight">{priority}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-6 border-t border-gray-200 bg-white">
        <div className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium ${personas[currentPersona].color} text-white`}>
          {React.createElement(personas[currentPersona].icon, { 
            className: "h-4 w-4 mr-2" 
          })}
          {personas[currentPersona].title}
        </div>
      </div>
    </div>
  );
}