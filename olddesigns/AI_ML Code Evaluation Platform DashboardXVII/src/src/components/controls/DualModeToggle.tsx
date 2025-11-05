import React from 'react';

type Mode = 'assess' | 'curate';

interface DualModeToggleProps {
  mode: Mode;
  setMode: (mode: Mode) => void;
  disabled?: boolean;
}

export function DualModeToggle({ mode, setMode, disabled = false }: DualModeToggleProps) {
  return (
    <div className="inline-flex p-1 bg-[#F3F4F6] rounded-lg">
      <button
        className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
          mode === 'assess' 
            ? 'bg-white text-[#1A1A1A] shadow-sm' 
            : 'text-[#6B7280] hover:text-[#1A1A1A]'
        }`}
        onClick={() => setMode('assess')}
        disabled={disabled}
        aria-pressed={mode === 'assess'}
        type="button"
      >
        Assess Code
      </button>
      <button
        className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
          mode === 'curate' 
            ? 'bg-white text-[#1A1A1A] shadow-sm' 
            : 'text-[#6B7280] hover:text-[#1A1A1A]'
        }`}
        onClick={() => setMode('curate')}
        disabled={disabled}
        aria-pressed={mode === 'curate'}
        type="button"
      >
        Curate Data
      </button>
    </div>
  );
}

export default DualModeToggle;