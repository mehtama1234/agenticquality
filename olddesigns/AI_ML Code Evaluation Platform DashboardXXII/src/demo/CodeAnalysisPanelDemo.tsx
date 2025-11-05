/**
 * Demo component to showcase the CodeAnalysisPanel functionality
 * This demonstrates all 22 analyzers grouped by 6 categories with severity color coding
 */

import React, { useState } from 'react';
import CodeAnalysisPanel from '../src/components/analyzers/CodeAnalysisPanel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Play, RefreshCw, CheckCircle2 } from 'lucide-react';

const CodeAnalysisPanelDemo: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastRunResults, setLastRunResults] = useState<{
    selectedCount: number;
    timestamp: string;
  } | null>(null);

  const handleRunAnalysis = async (selectedAnalyzers: string[]) => {
    console.log('Running analysis with selected analyzers:', selectedAnalyzers);
    setIsAnalyzing(true);
    
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setLastRunResults({
      selectedCount: selectedAnalyzers.length,
      timestamp: new Date().toLocaleString()
    });
    
    setIsAnalyzing(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Demo Header */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-lg text-foreground flex items-center gap-2">
            <Play className="h-5 w-5 text-primary" />
            CodeLens Analyzer Demo
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Interactive demonstration of the polished CodeAnalysisPanel with all 22 analyzers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg text-primary">22</div>
              <div className="text-sm text-muted-foreground">Total Analyzers</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-success">6</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-warning">
                {isAnalyzing ? 'Running...' : 'Ready'}
              </div>
              <div className="text-sm text-muted-foreground">Status</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Last Run Results */}
      {lastRunResults && (
        <Card className="border-success/20 bg-success/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <h3 className="text-base text-foreground">Last Analysis Completed</h3>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{lastRunResults.selectedCount} analyzers executed</span>
              <span>•</span>
              <span>{lastRunResults.timestamp}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Feature Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Key Features Demonstrated</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">UI Polish</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Consistent p-4/p-6 spacing throughout</li>
                <li>• Line-style lucide-react icons</li>
                <li>• Approved color palette usage</li>
                <li>• No unnecessary animations</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">Functionality</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• All 22 analyzers grouped by 6 categories</li>
                <li>• Severity color coding (critical, warning, info)</li>
                <li>• Prominent overall score display</li>
                <li>• Persistent analyzer selection state</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Main CodeAnalysisPanel Component */}
      <CodeAnalysisPanel
        onRunAnalysis={handleRunAnalysis}
        isAnalyzing={isAnalyzing}
      />

      {/* Technical Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Technical Implementation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Category Distribution</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                <Badge variant="outline">Security & Risk: 5</Badge>
                <Badge variant="outline">Code Quality: 6</Badge>
                <Badge variant="outline">Performance: 4</Badge>
                <Badge variant="outline">Architecture: 2</Badge>
                <Badge variant="outline">Testing: 1</Badge>
                <Badge variant="outline">Web Standards: 4</Badge>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Severity Color Coding</h4>
              <div className="flex flex-wrap gap-2">
                <Badge className="text-destructive bg-destructive/10">Critical Issues</Badge>
                <Badge className="text-warning bg-warning/10">High Priority</Badge>
                <Badge className="text-warning bg-warning/10">Medium Priority</Badge>
                <Badge className="text-primary bg-primary/10">Info Level</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CodeAnalysisPanelDemo;