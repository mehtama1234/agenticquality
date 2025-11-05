/**
 * CodeAnalysisPanel - Comprehensive CodeLens analyzer interface
 * Integrates the new modular CodeLens components with existing analyzer data
 */

import React, { useState, useEffect, Suspense } from 'react';
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { useAnalyzers } from '../../data/hooks/useAnalyzers';
import { 
  Shield,
  Zap,
  Code,
  TestTube,
  Building,
  Globe,
  RefreshCw,
  AlertTriangle,
  Activity,
  Target,
  Settings,
  BarChart3,
  Play
} from 'lucide-react';

// Import the new CodeLens components
import CodeLensAnalyzer, { ANALYZER_CATEGORIES } from '../codelens/CodeLensAnalyzer';

interface CodeAnalysisPanelProps {
  onRunAnalysis?: (selectedAnalyzers: string[]) => void;
  isAnalyzing?: boolean;
  codeContent?: string;
  language?: string;
}

const CodeAnalysisPanel: React.FC<CodeAnalysisPanelProps> = ({
  onRunAnalysis,
  isAnalyzing = false,
  codeContent = '',
  language = 'javascript'
}) => {
  const { data: analyzers, stats, loading, error, refetch } = useAnalyzers();
  const [activeTab, setActiveTab] = useState('codelens');

  // Calculate overall score from existing analyzer data
  const overallScore = React.useMemo(() => {
    if (!analyzers.length) return 0;
    return Math.round(analyzers.reduce((sum, analyzer) => sum + analyzer.score, 0) / analyzers.length);
  }, [analyzers]);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-sm text-muted-foreground">Loading analyzer configuration...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <AlertTriangle className="h-8 w-8 mx-auto mb-4 text-destructive" />
          <p className="text-sm text-destructive mb-4">{error}</p>
          <Button variant="outline" size="sm" onClick={refetch} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-xl text-foreground">CodeLens Analyzer Suite</h1>
        <p className="text-sm text-muted-foreground">
          Comprehensive code analysis with 22 specialized analyzers across 6 categories
        </p>
      </div>

      {/* Overall Score Summary */}
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="p-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-4 rounded-full bg-primary text-primary-foreground">
              <Target className="h-8 w-8" />
            </div>
            <div>
              <div className="text-2xl text-primary">{overallScore}%</div>
              <div className="text-sm text-muted-foreground">Overall Quality Score</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-lg text-foreground">{stats.totalAnalyzers}</div>
              <div className="text-muted-foreground">Total Analyzers</div>
            </div>
            <div>
              <div className="text-lg text-success">{stats.activeAnalyzers}</div>
              <div className="text-muted-foreground">Active</div>
            </div>
            <div>
              <div className="text-lg text-warning">{stats.totalIssues}</div>
              <div className="text-muted-foreground">Issues Found</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="codelens" className="gap-2">
            <Activity className="h-4 w-4" />
            CodeLens Interface
          </TabsTrigger>
          <TabsTrigger value="legacy" className="gap-2">
            <Settings className="h-4 w-4" />
            Legacy Panel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="codelens" className="space-y-6">
          <Suspense 
            fallback={
              <Card>
                <CardContent className="p-8 text-center">
                  <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
                  <p className="text-sm text-muted-foreground">Loading CodeLens interface...</p>
                </CardContent>
              </Card>
            }
          >
            <CodeLensAnalyzer
              code={codeContent}
              language={language}
              onAnalysisComplete={(results) => {
                console.log('Analysis completed:', results);
                // Integrate with existing onRunAnalysis if needed
              }}
              onIssueSelect={(issue) => {
                console.log('Issue selected:', issue);
              }}
            />
          </Suspense>
        </TabsContent>

        <TabsContent value="legacy" className="space-y-6">
          {/* Legacy analyzer interface */}
          <LegacyAnalyzerInterface 
            analyzers={analyzers}
            stats={stats}
            onRunAnalysis={onRunAnalysis}
            isAnalyzing={isAnalyzing}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Legacy interface component for backward compatibility
const LegacyAnalyzerInterface: React.FC<{
  analyzers: any[];
  stats: any;
  onRunAnalysis?: (selectedAnalyzers: string[]) => void;
  isAnalyzing: boolean;
}> = ({ analyzers, stats, onRunAnalysis, isAnalyzing }) => {
  const [selectedAnalyzers, setSelectedAnalyzers] = useState<string[]>([]);

  const categories = [
    { 
      id: 'security', 
      name: 'Security & Risk', 
      icon: Shield, 
      description: 'Vulnerability detection and security analysis',
      color: 'text-destructive'
    },
    { 
      id: 'quality', 
      name: 'Code Quality', 
      icon: Code, 
      description: 'Code maintainability and best practices',
      color: 'text-primary'
    },
    { 
      id: 'performance', 
      name: 'Performance', 
      icon: Zap, 
      description: 'Runtime efficiency and optimization',
      color: 'text-warning'
    },
    { 
      id: 'architecture', 
      name: 'Architecture', 
      icon: Building, 
      description: 'Design patterns and structure',
      color: 'text-success'
    },
    { 
      id: 'testing', 
      name: 'Testing', 
      icon: TestTube, 
      description: 'Test coverage and quality',
      color: 'text-accent'
    },
    { 
      id: 'standards', 
      name: 'Web Standards', 
      icon: Globe, 
      description: 'Compliance and accessibility',
      color: 'text-primary'
    }
  ];

  const handleRunAnalysis = () => {
    if (selectedAnalyzers.length > 0) {
      onRunAnalysis?.(selectedAnalyzers);
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Action */}
      <Card>
        <CardContent className="p-6 text-center">
          <h3 className="text-lg text-foreground mb-2">Legacy Analyzer Interface</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Original analyzer panel with {analyzers.length} available analyzers
          </p>
          <Button 
            onClick={handleRunAnalysis}
            disabled={selectedAnalyzers.length === 0 || isAnalyzing}
            className="gap-2"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Running Analysis...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Selected ({selectedAnalyzers.length})
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const categoryAnalyzers = analyzers.filter(a => a.category === category.id);
          const CategoryIcon = category.icon;
          
          return (
            <Card key={category.id} className="hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-muted/50">
                    <CategoryIcon className={`h-5 w-5 ${category.color}`} />
                  </div>
                  <div>
                    <h4 className="text-base text-foreground">{category.name}</h4>
                    <p className="text-xs text-muted-foreground">{category.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Available:</span>
                    <Badge variant="outline">{categoryAnalyzers.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Active:</span>
                    <Badge variant="secondary">
                      {categoryAnalyzers.filter(a => a.status === 'active').length}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Stats */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg text-primary">{stats.totalAnalyzers}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
            <div>
              <div className="text-lg text-success">{stats.activeAnalyzers}</div>
              <div className="text-sm text-muted-foreground">Active</div>
            </div>
            <div>
              <div className="text-lg text-warning">{stats.processingAnalyzers}</div>
              <div className="text-sm text-muted-foreground">Processing</div>
            </div>
            <div>
              <div className="text-lg text-muted-foreground">{stats.idleAnalyzers}</div>
              <div className="text-sm text-muted-foreground">Idle</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CodeAnalysisPanel;