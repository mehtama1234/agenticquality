import { useEffect } from 'react';

interface UseAppEffectsProps {
  setPulseActive: (active: boolean) => void;
}

export function useAppEffects({ setPulseActive }: UseAppEffectsProps) {
  // Pulse effect for visual elements
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseActive(prev => !prev);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [setPulseActive]);
}