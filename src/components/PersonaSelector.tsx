import React from 'react';
import { Button } from './ui/button';
import { UserPersona } from '../types';
import { personas } from '../constants/personas';

interface PersonaSelectorProps {
  isOpen: boolean;
  currentPersona: UserPersona;
  onPersonaChange: (persona: UserPersona) => void;
}

export const PersonaSelector: React.FC<PersonaSelectorProps> = ({
  isOpen,
  currentPersona,
  onPersonaChange
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-16 right-6 z-50 bg-card border rounded-lg shadow-xl p-4 w-80">
      <h3 className="font-medium mb-3">Choose Your Role</h3>
      <div className="space-y-2">
        {Object.entries(personas).map(([key, persona]) => {
          const PersonaIcon = persona.icon;
          return (
            <Button
              key={key}
              variant={currentPersona === key ? "default" : "ghost"}
              size="sm"
              onClick={() => onPersonaChange(key as UserPersona)}
              className="w-full justify-start h-auto py-3 font-medium"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${persona.color}`}>
                  <PersonaIcon className="h-4 w-4 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-sm">{persona.title}</div>
                  <div className="text-xs text-muted-foreground">{persona.description}</div>
                </div>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
};