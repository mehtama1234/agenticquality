import React from 'react';
import { Loader2 } from 'lucide-react';

interface SimpleLoadingProps {
  message: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6', 
  lg: 'h-8 w-8'
};

export function SimpleLoading({ message, size = 'md' }: SimpleLoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-[#0066CC]`} />
      <p className="text-base text-[#71717A]">{message}</p>
    </div>
  );
}

