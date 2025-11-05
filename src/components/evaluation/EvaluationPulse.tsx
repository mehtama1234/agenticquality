import React, { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';

interface EvaluationPulseProps {
  health: number; // 0-100
  responseTime: number; // ms
  accuracy: number; // 0-100
  last100Interactions: number[];
  className?: string;
}

export function EvaluationPulse({
  health,
  responseTime,
  accuracy,
  last100Interactions,
  className
}: EvaluationPulseProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 1000);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getHealthColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 75) return 'text-yellow-500';
    if (score >= 60) return 'text-orange-500';
    return 'text-red-500';
  };

  const getHealthGlow = (score: number) => {
    if (score >= 90) return 'shadow-green-500/50';
    if (score >= 75) return 'shadow-yellow-500/50';
    if (score >= 60) return 'shadow-orange-500/50';
    return 'shadow-red-500/50';
  };

  return (
    <div className={cn("relative p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border", className)}>
      {/* Pulse Animation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            "w-32 h-32 rounded-full transition-all duration-1000",
            pulse ? "scale-150 opacity-0" : "scale-100 opacity-30",
            getHealthGlow(health)
          )}
          style={{
            boxShadow: pulse 
              ? `0 0 80px 40px ${health >= 90 ? 'rgb(34 197 94 / 0.3)' : health >= 60 ? 'rgb(251 146 60 / 0.3)' : 'rgb(239 68 68 / 0.3)'}`
              : `0 0 40px 20px ${health >= 90 ? 'rgb(34 197 94 / 0.2)' : health >= 60 ? 'rgb(251 146 60 / 0.2)' : 'rgb(239 68 68 / 0.2)'}`
          }}
        />
      </div>

      {/* Central Health Score */}
      <div className="relative z-10 text-center">
        <div className={cn("text-6xl font-bold mb-2", getHealthColor(health))}>
          {health.toFixed(1)}%
        </div>
        <div className="text-sm text-gray-600">System Health</div>
      </div>

      {/* Heartbeat Line */}
      <div className="mt-8 relative h-16">
        <svg className="absolute inset-0 w-full h-full">
          <polyline
            points={last100Interactions.map((v, i) => `${i * 3},${50 - v * 0.4}`).join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={cn("transition-colors", getHealthColor(health))}
          />
        </svg>
        <div className="absolute bottom-0 left-0 text-xs text-gray-500">Activity</div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="text-center">
          <div className="text-2xl font-semibold">{responseTime}ms</div>
          <div className="text-xs text-gray-600">Response Time</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold">{accuracy}%</div>
          <div className="text-xs text-gray-600">Accuracy</div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="absolute top-4 right-4">
        <div className={cn(
          "w-3 h-3 rounded-full",
          pulse ? "animate-ping" : "",
          health >= 90 ? "bg-green-500" : health >= 60 ? "bg-orange-500" : "bg-red-500"
        )} />
      </div>
    </div>
  );
}