import React from 'react';
import { Button } from './ui/button';
import { Activity, Network, Brain, ArrowLeft } from 'lucide-react';
import { JobScreen, JobStage } from '../types';

interface DemoNavigationProps {
  currentScreen: JobScreen;
  onScreenChange: (screen: JobScreen) => void;
  onStageChange: (stage: JobStage) => void;
}

export const DemoNavigation: React.FC<DemoNavigationProps> = ({
  currentScreen,
  onScreenChange,
  onStageChange
}) => {
  return (
    <div className="absolute top-6 left-6 z-50 flex space-x-3">
      <Button
        variant={currentScreen === 'demo-workflow-intelligence' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onScreenChange('demo-workflow-intelligence')}
        className="bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 font-medium"
      >
        <Activity className="h-4 w-4 mr-2" />
        Workflow Intelligence
      </Button>
      <Button
        variant={currentScreen === 'demo-workflow-canvas' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onScreenChange('demo-workflow-canvas')}
        className="bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 font-medium"
      >
        <Network className="h-4 w-4 mr-2" />
        Workflow Canvas
      </Button>
      <Button
        variant={currentScreen === 'demo-agent-creation' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onScreenChange('demo-agent-creation')}
        className="bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 font-medium"
      >
        <Brain className="h-4 w-4 mr-2" />
        AI Agent Creation
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => onStageChange('run')}
        className="bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 font-medium"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Exit Demo
      </Button>
    </div>
  );
};