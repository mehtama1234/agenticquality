import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Beaker, 
  Zap, 
  Target, 
  Layers, 
  GitBranch, 
  Brain,
  Eye,
  Gauge,
  Network,
  CheckCircle2,
  AlertTriangle,
  Info,
  Sparkles,
  TrendingUp,
  Link,
  Search,
  Filter
} from 'lucide-react';

interface ExperimentalFeature {
  id: string;
  title: string;
  description: string;
  rationale: string;
  impact: 'High' | 'Medium' | 'Low';
  effort: 'Low' | 'Medium' | 'High';
  status: 'Prototype' | 'Ready' | 'Concept';
  category: 'Intelligence' | 'UX' | 'Workflow' | 'Visual';
  icon: React.ReactNode;
}

const experimentalFeatures: ExperimentalFeature[] = [
  {
    id: 'smart-quality-scoring',
    title: 'Smart Guideline Quality Scoring',
    description: 'Real-time AI analysis of guideline completeness, specificity, and actionability with visual heat mapping',
    rationale: 'Users struggle to identify which extracted guidelines are high-quality vs vague. This provides instant feedback on guideline usefulness.',
    impact: 'High',
    effort: 'Medium',
    status: 'Prototype',
    category: 'Intelligence',
    icon: <Gauge className="w-4 h-4" />
  },
  {
    id: 'dependency-mapping',
    title: 'Guideline Dependency Visualization',
    description: 'Interactive relationship mapping showing which guidelines depend on others with visual connector lines',
    rationale: 'Guidelines often have hierarchical relationships that are invisible in flat lists. Visual connections reveal implementation order.',
    impact: 'High',
    effort: 'High',
    status: 'Concept',
    category: 'Visual',
    icon: <Network className="w-4 h-4" />
  },
  {
    id: 'conflict-detection',
    title: 'Intelligent Conflict Detection',
    description: 'AI-powered detection of contradictory guidelines across categories with resolution suggestions',
    rationale: 'Contradictory guidelines cause implementation failures. Early detection prevents downstream issues.',
    impact: 'High',
    effort: 'Medium',
    status: 'Ready',
    category: 'Intelligence',
    icon: <AlertTriangle className="w-4 h-4" />
  },
  {
    id: 'smart-clustering',
    title: 'Dynamic Content Clustering',
    description: 'Auto-group related guidelines with expandable visual containers and similarity scoring',
    rationale: 'Related guidelines scattered across categories are hard to see as a cohesive unit. Clustering improves comprehension.',
    impact: 'Medium',
    effort: 'Medium',
    status: 'Prototype',
    category: 'UX',
    icon: <Layers className="w-4 h-4" />
  },
  {
    id: 'completeness-analysis',
    title: 'Category Completeness Intelligence',
    description: 'AI analysis showing which categories lack sufficient guidelines with targeted recommendations',
    rationale: 'Users can\'t easily see which areas need more guidelines. This guides focused extraction efforts.',
    impact: 'High',
    effort: 'Low',
    status: 'Ready',
    category: 'Intelligence',
    icon: <Target className="w-4 h-4" />
  },
  {
    id: 'confidence-workflow',
    title: 'Confidence-Based Review Queue',
    description: 'Prioritized review workflow starting with low-confidence extractions and smart validation shortcuts',
    rationale: 'Reviewing all extractions equally wastes time. Focus on uncertain items first for maximum efficiency.',
    impact: 'Medium',
    effort: 'Low',
    status: 'Ready',
    category: 'Workflow',
    icon: <TrendingUp className="w-4 h-4" />
  },
  {
    id: 'contextual-expansion',
    title: 'Contextual Guideline Expansion',
    description: 'Click any guideline to see related context, implementation examples, and cross-references',
    rationale: 'Guidelines without context are hard to implement. Rich context improves practical application.',
    impact: 'Medium',
    effort: 'Medium',
    status: 'Concept',
    category: 'UX',
    icon: <Eye className="w-4 h-4" />
  },
  {
    id: 'smart-merging',
    title: 'Intelligent Guideline Consolidation',
    description: 'Detect similar/overlapping guidelines and offer one-click merging with preserved traceability',
    rationale: 'Duplicate or overlapping guidelines create confusion. Smart consolidation maintains clarity.',
    impact: 'Medium',
    effort: 'High',
    status: 'Concept',
    category: 'Intelligence',
    icon: <GitBranch className="w-4 h-4" />
  }
];

const GuidelineExperimentalTrials: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'bg-destructive text-destructive-foreground';
      case 'Medium': return 'bg-warning text-warning-foreground';
      case 'Low': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready': return 'bg-success text-success-foreground';
      case 'Prototype': return 'bg-info text-info-foreground';
      case 'Concept': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const filteredFeatures = activeCategory === 'all' 
    ? experimentalFeatures 
    : experimentalFeatures.filter(f => f.category.toLowerCase() === activeCategory);

  const renderFeatureDemo = (feature: ExperimentalFeature) => {
    switch (feature.id) {
      case 'smart-quality-scoring':
        return (
          <div className="space-y-4">
            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Extracted Guideline Example</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Quality Score</span>
                  <div className="flex items-center gap-1">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-4/5 h-full bg-success rounded-full"></div>
                    </div>
                    <span className="text-xs font-medium text-success">8.2/10</span>
                  </div>
                </div>
              </div>
              <p className="text-sm">"All data validation must include schema verification and type checking before processing"</p>
              <div className="flex gap-2 text-xs">
                <Badge variant="outline" className="text-success border-success">Specific</Badge>
                <Badge variant="outline" className="text-success border-success">Actionable</Badge>
                <Badge variant="outline" className="text-warning border-warning">Missing Examples</Badge>
              </div>
            </div>
            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Lower Quality Example</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Quality Score</span>
                  <div className="flex items-center gap-1">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-destructive rounded-full"></div>
                    </div>
                    <span className="text-xs font-medium text-destructive">3.1/10</span>
                  </div>
                </div>
              </div>
              <p className="text-sm">"Data should be good quality"</p>
              <div className="flex gap-2 text-xs">
                <Badge variant="outline" className="text-destructive border-destructive">Too Vague</Badge>
                <Badge variant="outline" className="text-destructive border-destructive">No Action Steps</Badge>
                <Badge variant="outline" className="text-destructive border-destructive">Unclear Criteria</Badge>
              </div>
            </div>
          </div>
        );

      case 'conflict-detection':
        return (
          <div className="space-y-4">
            <div className="border-l-4 border-destructive bg-destructive-subtle p-4 rounded-r-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                <div className="space-y-2">
                  <h4 className="font-medium text-destructive">Potential Conflict Detected</h4>
                  <div className="space-y-3 text-sm">
                    <div className="bg-background/50 p-3 rounded">
                      <span className="font-medium">Quality Guidelines:</span>
                      <p>"All uploads must be processed immediately upon receipt"</p>
                    </div>
                    <div className="bg-background/50 p-3 rounded">
                      <span className="font-medium">Workflow Guidelines:</span>
                      <p>"File processing should include 24-hour quality review period"</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="text-destructive border-destructive">
                    Resolve Conflict
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'completeness-analysis':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Quality Guidelines</span>
                  <Badge className="bg-success text-success-foreground">Complete</Badge>
                </div>
                <div className="w-full h-2 bg-muted rounded-full">
                  <div className="w-5/6 h-full bg-success rounded-full"></div>
                </div>
                <span className="text-xs text-muted-foreground">12/15 key areas covered</span>
              </div>
              <div className="border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Security Guidelines</span>
                  <Badge className="bg-warning text-warning-foreground">Sparse</Badge>
                </div>
                <div className="w-full h-2 bg-muted rounded-full">
                  <div className="w-1/3 h-full bg-warning rounded-full"></div>
                </div>
                <span className="text-xs text-muted-foreground">3/15 key areas covered</span>
              </div>
            </div>
            <div className="bg-info-subtle border border-info p-3 rounded-lg">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-info mt-0.5" />
                <div className="text-sm">
                  <span className="font-medium text-info">Suggestion:</span>
                  <p className="text-info">Focus extraction on authentication protocols, data encryption, and access control patterns.</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-8 text-muted-foreground">
            <Sparkles className="w-8 h-8 mx-auto mb-2" />
            <p>Interactive demo coming soon</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Beaker className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Guideline Intelligence Experimental Trials</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore cutting-edge enhancements to the guideline extraction workflow. Each experiment is designed to solve specific user challenges with measurable impact.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center">
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid w-full max-w-2xl grid-cols-5">
            <TabsTrigger value="all">All Trials</TabsTrigger>
            <TabsTrigger value="intelligence">Intelligence</TabsTrigger>
            <TabsTrigger value="ux">UX</TabsTrigger>
            <TabsTrigger value="workflow">Workflow</TabsTrigger>
            <TabsTrigger value="visual">Visual</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Feature List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="font-semibold mb-4">Experimental Features</h2>
          {filteredFeatures.map((feature) => (
            <Card 
              key={feature.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                selectedFeature === feature.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedFeature(feature.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {feature.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base leading-tight">{feature.title}</CardTitle>
                    <div className="flex gap-1 mt-2">
                      <Badge variant="outline" className={getStatusColor(feature.status)}>
                        {feature.status}
                      </Badge>
                      <Badge variant="outline" className={getImpactColor(feature.impact)}>
                        {feature.impact} Impact
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Detail */}
        <div className="lg:col-span-2">
          {selectedFeature ? (
            <Card className="h-fit">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    {experimentalFeatures.find(f => f.id === selectedFeature)?.icon}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl">
                      {experimentalFeatures.find(f => f.id === selectedFeature)?.title}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {experimentalFeatures.find(f => f.id === selectedFeature)?.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Rationale */}
                <div>
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    Why This Matters
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {experimentalFeatures.find(f => f.id === selectedFeature)?.rationale}
                  </p>
                </div>

                <Separator />

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {experimentalFeatures.find(f => f.id === selectedFeature)?.impact}
                    </div>
                    <div className="text-xs text-muted-foreground">Expected Impact</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-muted-foreground">
                      {experimentalFeatures.find(f => f.id === selectedFeature)?.effort}
                    </div>
                    <div className="text-xs text-muted-foreground">Implementation Effort</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">
                      {experimentalFeatures.find(f => f.id === selectedFeature)?.status}
                    </div>
                    <div className="text-xs text-muted-foreground">Current Status</div>
                  </div>
                </div>

                <Separator />

                {/* Interactive Demo */}
                <div>
                  <h3 className="font-medium mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Interactive Preview
                  </h3>
                  {renderFeatureDemo(experimentalFeatures.find(f => f.id === selectedFeature)!)}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button className="flex-1">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Implement This Feature
                  </Button>
                  <Button variant="outline">
                    <Link className="w-4 h-4 mr-2" />
                    See in Context
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center space-y-4">
                <Beaker className="w-16 h-16 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="font-medium text-lg">Select an Experimental Feature</h3>
                  <p className="text-muted-foreground">Choose a trial from the list to see detailed information and interactive demos</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Implementation Queue */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recommended Implementation Order
          </CardTitle>
          <CardDescription>
            Based on impact vs effort analysis, here's the suggested rollout sequence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-success">Quick Wins (Implement First)</h4>
              {experimentalFeatures
                .filter(f => f.impact === 'High' && f.effort === 'Low')
                .map(feature => (
                  <div key={feature.id} className="flex items-center gap-2 text-sm">
                    {feature.icon}
                    <span>{feature.title}</span>
                  </div>
                ))}
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-primary">High Impact Projects</h4>
              {experimentalFeatures
                .filter(f => f.impact === 'High' && f.effort !== 'Low')
                .map(feature => (
                  <div key={feature.id} className="flex items-center gap-2 text-sm">
                    {feature.icon}
                    <span>{feature.title}</span>
                  </div>
                ))}
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-muted-foreground">Future Considerations</h4>
              {experimentalFeatures
                .filter(f => f.impact !== 'High')
                .map(feature => (
                  <div key={feature.id} className="flex items-center gap-2 text-sm">
                    {feature.icon}
                    <span>{feature.title}</span>
                  </div>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuidelineExperimentalTrials;