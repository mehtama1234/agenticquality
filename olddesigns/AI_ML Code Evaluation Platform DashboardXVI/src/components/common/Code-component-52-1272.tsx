import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

export type ExperienceMode = 'simple' | 'advanced';

interface ExperienceModeContextType {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  isSimpleMode: boolean;
  isAdvancedMode: boolean;
  toggleMode: () => void;
}

const ExperienceModeContext = createContext<ExperienceModeContextType | undefined>(undefined);

export function ExperienceModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ExperienceMode>('simple');

  useEffect(() => {
    // Load saved preference from localStorage
    const savedMode = localStorage.getItem('experienceMode') as ExperienceMode;
    if (savedMode && (savedMode === 'simple' || savedMode === 'advanced')) {
      setModeState(savedMode);
    }
  }, []);

  const setMode = (newMode: ExperienceMode) => {
    setModeState(newMode);
    localStorage.setItem('experienceMode', newMode);
  };

  const toggleMode = () => {
    const newMode = mode === 'simple' ? 'advanced' : 'simple';
    setMode(newMode);
  };

  const value = {
    mode,
    setMode,
    isSimpleMode: mode === 'simple',
    isAdvancedMode: mode === 'advanced',
    toggleMode,
  };

  return (
    <ExperienceModeContext.Provider value={value}>
      {children}
    </ExperienceModeContext.Provider>
  );
}

export function useExperienceMode() {
  const context = useContext(ExperienceModeContext);
  if (context === undefined) {
    throw new Error('useExperienceMode must be used within an ExperienceModeProvider');
  }
  return context;
}

// Helper component for conditional rendering
export function SimpleMode({ children }: { children: ReactNode }) {
  const { isSimpleMode } = useExperienceMode();
  return isSimpleMode ? <>{children}</> : null;
}

export function AdvancedMode({ children }: { children: ReactNode }) {
  const { isAdvancedMode } = useExperienceMode();
  return isAdvancedMode ? <>{children}</> : null;
}

// Helper component for showing different content based on mode
export function ModeAware({ 
  simple, 
  advanced 
}: { 
  simple: ReactNode; 
  advanced: ReactNode; 
}) {
  const { isSimpleMode } = useExperienceMode();
  return <>{isSimpleMode ? simple : advanced}</>;
}