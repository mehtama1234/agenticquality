import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { GuidelineExtractionReviewInterfaceV2 } from './GuidelineExtractionReviewInterfaceV2';
import { 
  Beaker, 
  Gauge, 
  AlertTriangle, 
  Target, 
  TrendingUp,
  Eye,
  Settings,
  CheckCircle2,
  Info,
  Sparkles,
  MessageCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface ExperimentalSettings {
  qualityScoring: boolean;
  conflictDetection: boolean;
  completenessAnalysis: boolean;
  confidenceWorkflow: boolean;
  smartClustering: boolean;
  contextualExpansion: boolean;
}

const GuidelineReviewWithExperiments: React.FC = () => {
  const [experimentalSettings, setExperimentalSettings] = useState<ExperimentalSettings>({
    qualityScoring: true,      // ✅ Default ON
    conflictDetection: true,   // ✅ Default ON
    completenessAnalysis: true, // ✅ Default ON
    confidenceWorkflow: true,   // ✅ Default ON
    smartClustering: true,      // ✅ Default ON
    contextualExpansion: false  // Off by default (still experimental)
  });

  const [activeTab, setActiveTab] = useState<string>('interface');
  const [controlsCollapsed, setControlsCollapsed] = useState(true);

  const toggleExperiment = (key: keyof ExperimentalSettings) => {
    setExperimentalSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const experimentalFeatures = [
    {
      key: 'qualityScoring' as keyof ExperimentalSettings,
      title: 'Smart Quality Scoring',
      description: 'Real-time AI analysis of guideline quality with visual indicators',
      status: 'Ready',
      impact: 'High',
      icon: <Gauge className="w-4 h-4" />,
      color: 'text-success border-success'
    },
    {
      key: 'conflictDetection' as keyof ExperimentalSettings,
      title: 'Conflict Detection',
      description: 'Automatically detect contradictory guidelines across categories',
      status: 'Ready',
      impact: 'High',
      icon: <AlertTriangle className="w-4 h-4" />,
      color: 'text-success border-success'
    },
    {
      key: 'completenessAnalysis' as keyof ExperimentalSettings,
      title: 'Completeness Analysis',
      description: 'Show which categories need more guidelines with AI recommendations',
      status: 'Ready',
      impact: 'High',
      icon: <Target className="w-4 h-4" />,
      color: 'text-success border-success'
    },
    {
      key: 'confidenceWorkflow' as keyof ExperimentalSettings,
      title: 'Confidence-Based Review',
      description: 'Prioritize review of low-confidence extractions first',
      status: 'Ready',
      impact: 'Medium',
      icon: <TrendingUp className="w-4 h-4" />,
      color: 'text-info border-info'
    },
    {
      key: 'smartClustering' as keyof ExperimentalSettings,
      title: 'Smart Clustering',
      description: 'Auto-group related guidelines with similarity scoring',
      status: 'Prototype',
      impact: 'Medium',
      icon: <Sparkles className="w-4 h-4" />,
      color: 'text-warning border-warning'
    },
    {
      key: 'contextualExpansion' as keyof ExperimentalSettings,
      title: 'Contextual Expansion',
      description: 'Click guidelines to see context, examples, and cross-references',
      status: 'Concept',
      impact: 'Medium',
      icon: <Eye className="w-4 h-4" />,
      color: 'text-muted-foreground border-muted-foreground'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready': return 'bg-success text-success-foreground';
      case 'Prototype': return 'bg-warning text-warning-foreground';
      case 'Concept': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const enabledCount = Object.values(experimentalSettings).filter(Boolean).length;
  const readyFeatures = experimentalFeatures.filter(f => f.status === 'Ready');

  return (
    <div className="h-full flex flex-col density-tight">
      {/* Ultra-Compact Header - Collapsible */}
      <div className="flex-shrink-0 border-b border-border bg-background">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-3">
            <Beaker className="w-4 h-4 text-primary" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Feature Lab</span>
              {enabledCount > 0 && (
                <Badge variant="secondary" className="h-5 text-xs px-2">
                  {enabledCount} active
                </Badge>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setExperimentalSettings(prev => ({
                  ...prev,
                  qualityScoring: true,
                  conflictDetection: true,
                  completenessAnalysis: true
                }));
              }}
              className="h-7 px-3 text-xs"
            >
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Quick Enable
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setControlsCollapsed(!controlsCollapsed)}
              className="h-7 px-2"
            >
              {controlsCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Collapsible Controls */}
        {!controlsCollapsed && (
          <div className="px-4 pb-3 border-t border-border bg-muted/30">
            <div className="flex flex-wrap items-center gap-2 pt-3">
              {experimentalFeatures.slice(0, 3).map((feature) => (
                <div key={feature.key} className="flex items-center gap-2 bg-background rounded px-2 py-1 text-xs">
                  <span className="flex-shrink-0">{feature.icon}</span>
                  <span className="truncate max-w-24">{feature.title}</span>
                  <Switch
                    checked={experimentalSettings[feature.key]}
                    onCheckedChange={() => toggleExperiment(feature.key)}
                    className="scale-75 focus-visible-only"
                  />
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveTab('controls')}
                className="h-7 px-3 text-xs ml-auto"
              >
                <Settings className="w-3 h-3 mr-1" />
                All Controls
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Main Working Area - Full Height */}
      <div className="flex-1 min-h-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          {/* Compact Tab Navigation */}
          <div className="flex-shrink-0 px-4 py-2 border-b border-border">
            <TabsList className="h-8 grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="interface" className="text-xs h-6">Work Area</TabsTrigger>
              <TabsTrigger value="controls" className="text-xs h-6">Controls</TabsTrigger>
              <TabsTrigger value="results" className="text-xs h-6">Results</TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content - Maximum Height */}
          <div className="flex-1 min-h-0">
            <TabsContent value="controls" className="h-full m-0 p-4 space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Experimental Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {experimentalFeatures.map((feature) => (
                    <div key={feature.key} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="p-1.5 bg-primary/10 rounded flex-shrink-0">
                          {feature.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-medium truncate">{feature.title}</h4>
                            <Badge variant="outline" className={`${getStatusColor(feature.status)} text-xs h-5`}>
                              {feature.status}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground leading-tight">{feature.description}</p>
                        </div>
                      </div>
                      <Switch
                        checked={experimentalSettings[feature.key]}
                        onCheckedChange={() => toggleExperiment(feature.key)}
                        disabled={feature.status === 'Concept'}
                        className="focus-visible-only ml-3"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="interface" className="h-full m-0 p-0">
              {/* Status Banner - Only if features enabled */}
              {enabledCount > 0 && (
                <div className="mx-4 mt-2 mb-3">
                  <div className="flex items-center gap-2 p-2 bg-success-subtle border-success border rounded text-xs">
                    <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-success">
                      {enabledCount} experimental feature{enabledCount !== 1 ? 's' : ''} active
                    </span>
                  </div>
                </div>
              )}

              {/* WORKING AREA - Maximum Space */}
              <div className="h-full">
                <div className="h-full relative">
                  {enabledCount === 0 && (
                    <div className="absolute inset-0 bg-muted/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                      <div className="text-center p-6 bg-background rounded-lg border max-w-sm">
                        <Beaker className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                        <h3 className="text-sm font-medium mb-2">Enable Features to Start</h3>
                        <p className="text-xs text-muted-foreground mb-3">
                          Use Quick Enable or Controls tab to activate experimental features
                        </p>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setControlsCollapsed(false)}
                          className="text-xs h-7"
                        >
                          Show Controls
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {/* NEW WORKING TRACEABILITY INTERFACE */}
                  <GuidelineExtractionReviewInterfaceV2 
                    experimentalFeatures={experimentalSettings}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="results" className="h-full m-0 p-4">
              <Card className="h-full">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Testing Results</CardTitle>
                  <CardDescription className="text-xs">
                    Track experimental feature usage and provide feedback
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Active Features</h4>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {Object.entries(experimentalSettings)
                          .filter(([_, enabled]) => enabled)
                          .map(([key, _]) => {
                            const feature = experimentalFeatures.find(f => f.key === key);
                            return feature ? (
                              <div key={key} className="flex items-center gap-2 text-xs p-2 bg-muted/30 rounded">
                                <span className="flex-shrink-0">{feature.icon}</span>
                                <span className="truncate flex-1">{feature.title}</span>
                                <Badge variant="outline" className="text-xs h-4 px-1">Testing</Badge>
                              </div>
                            ) : null;
                          })}
                        {enabledCount === 0 && (
                          <p className="text-xs text-muted-foreground italic">No features active</p>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Session Stats</h4>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center p-2 bg-muted/30 rounded">
                          <span>Features Active:</span>
                          <span className="font-medium">{enabledCount}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-muted/30 rounded">
                          <span>Session Time:</span>
                          <span className="font-medium">--</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Feedback</h4>
                    <Button variant="outline" disabled className="text-xs h-7">
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Submit Feedback (Coming Soon)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default GuidelineReviewWithExperiments;