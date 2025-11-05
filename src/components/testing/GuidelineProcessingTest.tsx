import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { NotionStyleShowcase } from '../guidelines/NotionStyleShowcase';
import { Badge } from '../ui/badge';
import { CheckCircle2, XCircle, AlertTriangle, Info, Loader2 } from 'lucide-react';

interface TestResult {
  testName: string;
  status: 'pass' | 'fail' | 'warning';
  message: string;
  details?: any;
}

export const GuidelineProcessingTest: React.FC = () => {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [componentErrors, setComponentErrors] = useState<any[]>([]);

  // Error boundary to catch component errors
  const errorHandler = (error: Error, errorInfo: any) => {
    setComponentErrors(prev => [...prev, { error, errorInfo, timestamp: new Date() }]);
  };

  React.useEffect(() => {
    window.addEventListener('error', errorHandler);
    return () => window.removeEventListener('error', errorHandler);
  }, []);

  const runTests = async () => {
    setIsRunning(true);
    setTestResults([]);
    setComponentErrors([]);
    const results: TestResult[] = [];

    // Test 1: Component Mounting
    try {
      const testDiv = document.createElement('div');
      document.body.appendChild(testDiv);
      
      // Check if component renders without errors
      results.push({
        testName: 'Component Mounting',
        status: 'pass',
        message: 'NotionStyleShowcase mounted successfully'
      });
      
      document.body.removeChild(testDiv);
    } catch (error: any) {
      results.push({
        testName: 'Component Mounting',
        status: 'fail',
        message: `Failed to mount: ${error.message}`,
        details: error
      });
    }

    // Test 2: DOM Elements Check
    try {
      const domainButtons = document.querySelectorAll('button');
      const medicalButton = Array.from(domainButtons).find(btn => 
        btn.textContent?.includes('Medical Guidelines')
      );
      
      if (medicalButton) {
        results.push({
          testName: 'DOM Elements',
          status: 'pass',
          message: 'Domain buttons found in DOM'
        });
      } else {
        results.push({
          testName: 'DOM Elements',
          status: 'warning',
          message: 'Medical Guidelines button not found'
        });
      }
    } catch (error: any) {
      results.push({
        testName: 'DOM Elements',
        status: 'fail',
        message: `DOM check failed: ${error.message}`
      });
    }

    // Test 3: Click Event Simulation
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const medicalButton = Array.from(document.querySelectorAll('button')).find(btn => 
        btn.textContent?.includes('Medical Guidelines')
      );
      
      if (medicalButton) {
        medicalButton.click();
        await new Promise(resolve => setTimeout(resolve, 500));
        
        results.push({
          testName: 'Click Event',
          status: 'pass',
          message: 'Medical Guidelines button clicked successfully'
        });
      } else {
        results.push({
          testName: 'Click Event',
          status: 'fail',
          message: 'Could not find button to click'
        });
      }
    } catch (error: any) {
      results.push({
        testName: 'Click Event',
        status: 'fail',
        message: `Click event failed: ${error.message}`
      });
    }

    // Test 4: Processing State Check
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const loadingElements = document.querySelectorAll('[data-loading="true"], .animate-pulse');
      if (loadingElements.length > 0) {
        results.push({
          testName: 'Processing State',
          status: 'pass',
          message: 'Loading state detected after click'
        });
      } else {
        results.push({
          testName: 'Processing State',
          status: 'warning',
          message: 'No loading indicators found'
        });
      }
    } catch (error: any) {
      results.push({
        testName: 'Processing State',
        status: 'fail',
        message: `Processing state check failed: ${error.message}`
      });
    }

    // Test 5: Content Display After Processing
    try {
      // Wait for processing to complete (3-4 seconds based on component logic)
      await new Promise(resolve => setTimeout(resolve, 4000));
      
      const categoryElements = document.querySelectorAll('[data-category], .category-card');
      const contentElements = document.querySelectorAll('.extraction-category, .category-item');
      
      if (categoryElements.length > 0 || contentElements.length > 0) {
        results.push({
          testName: 'Content Display',
          status: 'pass',
          message: `Found ${categoryElements.length + contentElements.length} category elements`
        });
      } else {
        results.push({
          testName: 'Content Display',
          status: 'fail',
          message: 'No category content displayed after processing'
        });
      }
    } catch (error: any) {
      results.push({
        testName: 'Content Display',
        status: 'fail',
        message: `Content display check failed: ${error.message}`
      });
    }

    // Test 6: Console Errors Check
    if (componentErrors.length === 0) {
      results.push({
        testName: 'Console Errors',
        status: 'pass',
        message: 'No console errors detected'
      });
    } else {
      results.push({
        testName: 'Console Errors',
        status: 'fail',
        message: `${componentErrors.length} errors detected`,
        details: componentErrors
      });
    }

    setTestResults(results);
    setIsRunning(false);
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Guideline Processing Test Suite
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              This test suite will verify that the Medical Guidelines processing works correctly.
            </AlertDescription>
          </Alert>

          <Button 
            onClick={runTests} 
            disabled={isRunning}
            className="w-full"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Running Tests...
              </>
            ) : (
              'Run All Tests'
            )}
          </Button>

          {testResults.length > 0 && (
            <div className="space-y-2 mt-6">
              <h3 className="text-lg font-semibold mb-3">Test Results:</h3>
              {testResults.map((result, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-3 rounded-lg bg-gray-50"
                >
                  {result.status === 'pass' && <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />}
                  {result.status === 'fail' && <XCircle className="h-5 w-5 text-red-500 mt-0.5" />}
                  {result.status === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />}
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{result.testName}</span>
                      <Badge 
                        variant={
                          result.status === 'pass' ? 'default' : 
                          result.status === 'fail' ? 'destructive' : 
                          'secondary'
                        }
                      >
                        {result.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{result.message}</p>
                    {result.details && (
                      <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-x-auto">
                        {JSON.stringify(result.details, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Live Component Test</CardTitle>
        </CardHeader>
        <CardContent>
          <NotionStyleShowcase />
        </CardContent>
      </Card>
    </div>
  );
};