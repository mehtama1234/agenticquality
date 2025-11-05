import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { AlertTriangle, RefreshCcw, CheckCircle, X } from 'lucide-react';

/**
 * ErrorBoundaryDemo - Interactive component for demonstrating error boundaries
 * 
 * This component provides safe error testing including:
 * - Controlled error triggering for testing
 * - Error recovery mechanisms
 * - Error boundary behavior demonstration
 * - Safe fallback states
 */

interface ErrorState {
  hasError: boolean;
  errorType: string | null;
  errorMessage: string | null;
}

export function ErrorBoundaryDemo() {
  const [errorState, setErrorState] = useState<ErrorState>({
    hasError: false,
    errorType: null,
    errorMessage: null
  });

  const triggerError = (type: string) => {
    setErrorState({
      hasError: true,
      errorType: type,
      errorMessage: `Simulated ${type} error for testing purposes`
    });
  };

  const resetError = () => {
    setErrorState({
      hasError: false,
      errorType: null,
      errorMessage: null
    });
  };

  if (errorState.hasError) {
    return (
      <Card className="border-[#DC2626]/20 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#DC2626]">
            <AlertTriangle className="h-5 w-5" />
            Error Boundary Activated
          </CardTitle>
          <CardDescription>
            The error boundary has caught and contained an error
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-white border border-[#DC2626]/20 rounded-lg">
            <p className="text-sm text-[#DC2626] font-medium">
              Error Type: {errorState.errorType}
            </p>
            <p className="text-sm text-[#6B7280] mt-2">
              {errorState.errorMessage}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              onClick={resetError}
              className="gap-2 bg-[#22C55E] text-white hover:bg-[#16A34A]"
            >
              <RefreshCcw className="h-4 w-4" />
              Recover from Error
            </Button>
            <Badge variant="outline" className="text-[#22C55E] border-[#22C55E]">
              Error Contained Successfully
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-[#22C55E]" />
            Error Boundary Testing
          </CardTitle>
          <CardDescription>
            Test error boundary functionality with safe, controlled errors
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => triggerError('Component')}
              className="gap-2 border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B]/10"
            >
              <AlertTriangle className="h-4 w-4" />
              Test Component Error
            </Button>
            
            <Button
              variant="outline"
              onClick={() => triggerError('Network')}
              className="gap-2 border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626]/10"
            >
              <X className="h-4 w-4" />
              Test Network Error
            </Button>
          </div>

          <div className="p-4 bg-[#F9FAFB] border rounded-lg">
            <h4 className="text-sm font-medium text-[#1A1A1A] mb-2">
              Error Boundary Features
            </h4>
            <ul className="text-sm text-[#6B7280] space-y-1">
              <li>• Catches JavaScript errors anywhere in the component tree</li>
              <li>• Logs error information for debugging</li>
              <li>• Displays fallback UI instead of crashing</li>
              <li>• Provides recovery mechanisms</li>
              <li>• Maintains application stability</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Error Recovery Strategies</CardTitle>
          <CardDescription>
            Different approaches to handling and recovering from errors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-2">
                Graceful Degradation
              </h4>
              <p className="text-xs text-[#6B7280]">
                Show simplified UI when errors occur, maintaining core functionality
              </p>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-2">
                Retry Mechanisms
              </h4>
              <p className="text-xs text-[#6B7280]">
                Automatically retry failed operations with exponential backoff
              </p>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-2">
                Fallback Content
              </h4>
              <p className="text-xs text-[#6B7280]">
                Display alternative content when primary content fails to load
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}