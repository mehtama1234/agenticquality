import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Checkbox } from '../../components/ui/checkbox';
import { ScrollArea } from '../../components/ui/scroll-area';
import { 
  Shield, 
  Zap, 
  Code, 
  TestTube, 
  Building, 
  Globe,
  Play,
  CheckSquare,
  Square,
  Lightbulb
} from 'lucide-react';

interface Analyzer {
  id: string;
  name: string;
  implemented: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  analyzers: Analyzer[];
}

interface AnalyzerSelectionPanelProps {
  categories: Record<string, Category>;
  selectedAnalyzers: string[];
  onAnalyzerToggle: (analyzerId: string) => void;
  onRunAnalysis: () => void;
  isAnalyzing: boolean;
}

export function AnalyzerSelectionPanel({
  categories,
  selectedAnalyzers,
  onAnalyzerToggle,
  onRunAnalysis,
  isAnalyzing
}: AnalyzerSelectionPanelProps) {
  const handleCategoryToggle = (category: Category) => {
    const implementedAnalyzers = category.analyzers
      .filter(analyzer => analyzer.implemented)
      .map(analyzer => analyzer.id);
    
    const allSelected = implementedAnalyzers.every(id => selectedAnalyzers.includes(id));
    
    if (allSelected) {
      // Deselect all in this category
      implementedAnalyzers.forEach(id => {
        if (selectedAnalyzers.includes(id)) {
          onAnalyzerToggle(id);
        }
      });
    } else {
      // Select all implemented analyzers in this category
      implementedAnalyzers.forEach(id => {
        if (!selectedAnalyzers.includes(id)) {
          onAnalyzerToggle(id);
        }
      });
    }
  };

  const handleSelectAll = () => {
    const allImplemented = Object.values(categories)
      .flatMap(category => category.analyzers)
      .filter(analyzer => analyzer.implemented)
      .map(analyzer => analyzer.id);
    
    const allSelected = allImplemented.every(id => selectedAnalyzers.includes(id));
    
    if (allSelected) {
      // Deselect all
      allImplemented.forEach(id => {
        if (selectedAnalyzers.includes(id)) {
          onAnalyzerToggle(id);
        }
      });
    } else {
      // Select all
      allImplemented.forEach(id => {
        if (!selectedAnalyzers.includes(id)) {
          onAnalyzerToggle(id);
        }
      });
    }
  };

  const totalImplemented = Object.values(categories)
    .flatMap(category => category.analyzers)
    .filter(analyzer => analyzer.implemented).length;

  const selectedImplemented = selectedAnalyzers.filter(id => 
    Object.values(categories)
      .flatMap(category => category.analyzers)
      .find(analyzer => analyzer.id === id && analyzer.implemented)
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg text-foreground">Select Analyzers</h2>
          <p className="text-sm text-muted-foreground">
            Choose which analyzers to run on your code
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={handleSelectAll}
            className="gap-2"
            size="sm"
          >
            {selectedImplemented === totalImplemented ? (
              <>
                <Square className="h-4 w-4" />
                Deselect All
              </>
            ) : (
              <>
                <CheckSquare className="h-4 w-4" />
                Select All
              </>
            )}
          </Button>
          <Button
            onClick={onRunAnalysis}
            disabled={selectedAnalyzers.length === 0 || isAnalyzing}
            className="gap-2"
            size="sm"
          >
            <Play className="h-4 w-4" />
            Run Selected: {selectedAnalyzers.length}
          </Button>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Object.values(categories).map((category) => {
          const CategoryIcon = category.icon;
          const implementedCount = category.analyzers.filter(a => a.implemented).length;
          const selectedCount = category.analyzers.filter(a => 
            a.implemented && selectedAnalyzers.includes(a.id)
          ).length;
          const allCategorySelected = implementedCount > 0 && selectedCount === implementedCount;

          return (
            <Card key={category.id} className="border-2 hover:border-primary/20 transition-colors">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-${category.color}/10`}>
                      <CategoryIcon className={`h-5 w-5 text-${category.color}`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {implementedCount} analyzer{implementedCount !== 1 ? 's' : ''} available
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCategoryToggle(category)}
                    disabled={implementedCount === 0}
                    className="gap-2"
                  >
                    <Zap className="h-3 w-3" />
                    {allCategorySelected ? 'Deselect All' : 'Run All'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {category.analyzers.map((analyzer) => (
                  <div
                    key={analyzer.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      analyzer.implemented 
                        ? 'hover:bg-muted/50 cursor-pointer' 
                        : 'opacity-50 cursor-not-allowed bg-muted/20'
                    }`}
                    onClick={() => analyzer.implemented && onAnalyzerToggle(analyzer.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedAnalyzers.includes(analyzer.id)}
                        disabled={!analyzer.implemented}
                        onChange={() => analyzer.implemented && onAnalyzerToggle(analyzer.id)}
                      />
                      <div>
                        <div className="text-sm text-foreground">{analyzer.name}</div>
                        <div className="flex items-center gap-2 mt-1">
                          {analyzer.implemented ? (
                            <Badge variant="secondary" className="text-xs">
                              Available
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">
                              Coming Soon
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    {analyzer.implemented && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log(`Learn more about ${analyzer.name}`);
                        }}
                      >
                        <Lightbulb className="h-3 w-3" />
                        Learn More
                      </Button>
                    )}
                  </div>
                ))}
                
                {/* Category Summary */}
                <div className="pt-2 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Selected: {selectedCount}/{implementedCount}
                    </span>
                    {selectedCount > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {selectedCount} active
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Selection Summary */}
      {selectedAnalyzers.length > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg text-foreground mb-2">Ready to Analyze</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedAnalyzers.length} analyzer{selectedAnalyzers.length !== 1 ? 's' : ''} selected
                </p>
              </div>
              <Button
                onClick={onRunAnalysis}
                disabled={isAnalyzing}
                className="gap-2"
              >
                <Play className="h-4 w-4" />
                Start Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}