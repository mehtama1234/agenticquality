import React from 'react';
import { UserPersona, JobStage } from '../types';
import { personas } from '../constants/personas';
import { AppSidebar } from './AppSidebar';
import { AppRouter } from './AppRouter';

interface AppLayoutProps {
  currentPersona: UserPersona;
  currentStage: JobStage;
  isDemoMode: boolean;
  jobStages: Record<string, any>;
  handleStageChange: (stage: JobStage) => void;
  routerProps: any; // All the props that need to be passed to AppRouter
}

export function AppLayout({
  currentPersona,
  currentStage,
  isDemoMode,
  jobStages,
  handleStageChange,
  routerProps
}: AppLayoutProps) {
  // For special demo screens that need full width (like workflow canvas demos)
  const isFullScreenDemo = currentStage === 'demo' && (
    routerProps.currentScreen === 'workflow-canvas-demo' || 
    routerProps.currentScreen === 'ai-creation-theater' ||
    routerProps.currentScreen === 'workflow-intelligence-demo'
  );

  if (isFullScreenDemo) {
    return (
      <div className="relative">
        <div className="min-h-screen">
          <AppRouter {...routerProps} />
        </div>
      </div>
    );
  }

  // Regular Mode - Always show sidebar for normal operation
  return (
    <div className="w-full flex h-screen">
      {/* Left Sidebar - Job-focused navigation */}
      <AppSidebar
        currentPersona={currentPersona}
        currentStage={currentStage}
        jobStages={jobStages}
        handleStageChange={handleStageChange}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        {/* Stage Header */}
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <div className="flex items-center space-x-3 mb-2">
            {jobStages[currentStage] && React.createElement(jobStages[currentStage].icon, { 
              className: "h-6 w-6 text-blue-600" 
            })}
            <h2 className="text-xl font-medium">{jobStages[currentStage]?.title || 'Platform'}</h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              Step {Object.keys(jobStages).indexOf(currentStage) + 1} of {Object.keys(jobStages).length}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${personas[currentPersona].color} text-white`}>
              {personas[currentPersona].title} View
            </span>
          </div>
          <p className="text-base text-gray-600">
            {jobStages[currentStage]?.description || 'Navigate through your data quality journey'}
          </p>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6">
            <AppRouter {...routerProps} />
          </div>
        </div>
      </div>
    </div>
  );
}