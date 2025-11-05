import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../ui/utils';

interface SimpleLoadingProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
  variant?: 'spinner' | 'dots' | 'pulse';
  fullPage?: boolean;
}

export function SimpleLoading({ 
  size = 'md', 
  message, 
  className,
  variant = 'spinner',
  fullPage = false
}: SimpleLoadingProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6', 
    lg: 'h-8 w-8'
  };

  const containerClasses = fullPage 
    ? 'flex-1 flex items-center justify-center min-h-[400px]'
    : 'flex items-center justify-center';

  const LoadingSpinner = () => (
    <div className={cn(containerClasses, className)}>
      <div className="flex flex-col items-center gap-3">
        <Loader2 className={cn('animate-spin text-[#0066CC]', sizeClasses[size])} />
        {message && (
          <p className="text-sm text-[#6B7280] text-center max-w-xs">{message}</p>
        )}
      </div>
    </div>
  );

  const LoadingDots = () => (
    <div className={cn(containerClasses, className)}>
      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-1">
          <div className={cn('bg-[#0066CC] rounded-full animate-pulse', 
            size === 'sm' ? 'h-2 w-2' : size === 'lg' ? 'h-4 w-4' : 'h-3 w-3'
          )} style={{ animationDelay: '0ms' }} />
          <div className={cn('bg-[#0066CC] rounded-full animate-pulse',
            size === 'sm' ? 'h-2 w-2' : size === 'lg' ? 'h-4 w-4' : 'h-3 w-3'
          )} style={{ animationDelay: '150ms' }} />
          <div className={cn('bg-[#0066CC] rounded-full animate-pulse',
            size === 'sm' ? 'h-2 w-2' : size === 'lg' ? 'h-4 w-4' : 'h-3 w-3'
          )} style={{ animationDelay: '300ms' }} />
        </div>
        {message && (
          <p className="text-sm text-[#6B7280] text-center max-w-xs">{message}</p>
        )}
      </div>
    </div>
  );

  const LoadingPulse = () => (
    <div className={cn(containerClasses, className)}>
      <div className="flex flex-col items-center gap-3">
        <div className={cn(
          'bg-[#0066CC] rounded-full animate-pulse',
          sizeClasses[size]
        )} />
        {message && (
          <p className="text-sm text-[#6B7280] text-center max-w-xs">{message}</p>
        )}
      </div>
    </div>
  );

  switch (variant) {
    case 'dots':
      return <LoadingDots />;
    case 'pulse':
      return <LoadingPulse />;
    default:
      return <LoadingSpinner />;
  }
}

// Specialized loading components
export function PageLoading({ message = 'Loading...' }: { message?: string }) {
  return <SimpleLoading size="lg" message={message} fullPage />;
}

export function ButtonLoading({ message }: { message?: string }) {
  return <SimpleLoading size="sm" message={message} className="py-1" />;
}

export function CardLoading({ message }: { message?: string }) {
  return <SimpleLoading size="md" message={message} className="py-8" />;
}

export function InlineLoading({ message }: { message?: string }) {
  return <SimpleLoading size="sm" message={message} variant="dots" className="py-2" />;
}