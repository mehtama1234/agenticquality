import React from 'react';
import { Brain } from 'lucide-react';

interface AIModelBadgeProps {
  modelName: string;
}

export function AIModelBadge({ modelName }: AIModelBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#F3F4F6] rounded">
      <Brain className="h-3 w-3 text-[#0066CC]" />
      <span className="text-xs font-medium text-[#1A1A1A]">{modelName}</span>
    </div>
  );
}

export default AIModelBadge;