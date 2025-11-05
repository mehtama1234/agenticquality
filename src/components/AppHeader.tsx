import React from 'react';
import { 
  Zap, 
  Sparkles, 
  Star, 
  ChevronRight
} from 'lucide-react';
import { UserPersona, JobStage } from '../types';
import { personas } from '../constants/personas';

interface AppHeaderProps {
  currentPersona: UserPersona;
  currentStage: JobStage;
  showPersonaSelector: boolean;
  setShowPersonaSelector: (show: boolean) => void;
  handlePersonaChange: (persona: UserPersona) => void;
}

export function AppHeader({
  currentPersona,
  currentStage,
  showPersonaSelector,
  setShowPersonaSelector,
  handlePersonaChange
}: AppHeaderProps) {
  return (
    <header className="border-b bg-white relative">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Zap className="h-5 w-5 text-blue-600" />
              </div>
              <h1 className="text-base font-medium">Agentic Quality Platform</h1>
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                <Sparkles className="h-3 w-3 mr-1" />
                Persona-Aware Interface
              </div>
              {currentStage === 'demo' && (
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                  <Star className="h-3 w-3 mr-1" />
                  Executive Demo
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowPersonaSelector(!showPersonaSelector)}
              className="inline-flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50 font-medium text-base"
            >
              {React.createElement(personas[currentPersona].icon, { className: "h-4 w-4" })}
              <span>{personas[currentPersona].title}</span>
              <ChevronRight className="h-3 w-3" />
            </button>
            
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">System Healthy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Persona Selector Dropdown */}
      {showPersonaSelector && (
        <div className="absolute top-16 right-6 z-50 bg-white border rounded-lg shadow-xl p-4 w-80">
          <h3 className="font-medium mb-3 text-base">Choose Your Role</h3>
          <div className="space-y-2">
            {Object.entries(personas).map(([key, persona]) => {
              const PersonaIcon = persona.icon;
              return (
                <button
                  key={key}
                  onClick={() => handlePersonaChange(key as UserPersona)}
                  className={`w-full text-left p-3 rounded-md font-medium transition-colors text-base ${
                    currentPersona === key 
                      ? 'bg-blue-600 text-white' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${persona.color}`}>
                      <PersonaIcon className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-sm">{persona.title}</div>
                      <div className={`text-xs ${currentPersona === key ? 'text-blue-100' : 'text-gray-600'}`}>
                        {persona.description}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}