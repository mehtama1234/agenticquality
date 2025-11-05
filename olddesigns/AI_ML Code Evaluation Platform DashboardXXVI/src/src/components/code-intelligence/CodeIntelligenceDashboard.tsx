import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { AICodeAssessmentView } from '../assessment/AICodeAssessmentView';
import { TrainingDataCurationView } from '../curation/TrainingDataCurationView';
import { 
  CheckCircle,
  Database,
  Code,
  Star,
  AlertTriangle,
  TrendingUp,
  Layers,
  Shield,
  Zap,
  Target,
  Activity,
  BarChart3,
  Users,
  Clock,
  Award,
  GitBranch
} from 'lucide-react';

interface DualMetricCardProps {
  title: string;
  assessValue: string;
  assessLabel: string;
  curateValue: string;
  curateLabel: string;
  icon: React.ElementType;
  mode: 'assess' | 'curate';
}

function DualMetricCard({ title, assessValue, assessLabel, curateValue, curateLabel, icon: Icon, mode }: DualMetricCardProps) {
  const primaryValue = mode === 'assess' ? assessValue : curateValue;
  const primaryLabel = mode === 'assess' ? assessLabel : curateLabel;
  const secondaryValue = mode === 'assess' ? curateValue : assessValue;
  const secondaryLabel = mode === 'assess' ? curateLabel : assessLabel;
  
  return (
    <Card className="border-[#E5E7EB]">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Icon className="h-8 w-8 text-[#0066CC]" />
          <Badge variant="outline" className="text-xs">
            {mode === 'assess' ? 'Assessment' : 'Curation'}
          </Badge>
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-lg font-medium text-[#1A1A1A]">{primaryValue}</p>
            <p className="text-sm text-[#6B7280]">{primaryLabel}</p>
          </div>
          <div className="pt-2 border-t border-[#E5E7EB]">
            <p className="text-sm font-medium text-[#1A1A1A]">{secondaryValue}</p>
            <p className="text-xs text-[#6B7280]">{secondaryLabel}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function CodeIntelligenceDashboard() {
  const [mode, setMode] = useState<'assess' | 'curate'>('assess');
  const [selectedTab, setSelectedTab] = useState('overview');

  // Mock data for demonstration
  const overviewStats = {
    totalAnalyzed: mode === 'assess' ? '45,678' : '12,345',
    qualityScore: mode === 'assess' ? '78.5%' : '92.3%',
    issuesFound: mode === 'assess' ? '8,234' : '156',
    impact: mode === 'assess' ? '60%' : '15%'
  };

  const recentActivity = [
    {
      type: 'analysis',
      model: 'GPT-4',
      codeType: 'React Component',
      score: 87,
      issues: 3,
      timestamp: '2 minutes ago',
      status: 'completed'
    },
    {
      type: 'curation',
      model: 'Claude 3',
      codeType: 'API Endpoint',
      score: 94,
      issues: 0,
      timestamp: '5 minutes ago',
      status: 'approved'
    },
    {
      type: 'analysis',
      model: 'Gemini Pro',
      codeType: 'Algorithm',
      score: 72,
      issues: 7,
      timestamp: '8 minutes ago',
      status: 'flagged'
    }
  ];

  const topAnalyzers = [
    { name: 'Security Scanner', usage: 94, accuracy: 96 },
    { name: 'Performance Analyzer', usage: 89, accuracy: 92 },
    { name: 'Code Quality', usage: 87, accuracy: 94 },
    { name: 'Best Practices', usage: 82, accuracy: 88 },
    { name: 'TypeScript Rules', usage: 79, accuracy: 91 }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-[#1A1A1A]">
            Code Intelligence Platform
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            {mode === 'assess' 
              ? 'Evaluate AI-generated code quality and identify issues'
              : 'Curate high-quality code samples for training future models'
            }
          </p>
        </div>
        
        {/* Mode Toggle */}
        <div className="flex gap-2 p-1 bg-[#F3F4F6] rounded-lg">
          <Button 
            variant={mode === 'assess' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMode('assess')}
            className="gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            Assess AI Code
          </Button>
          <Button 
            variant={mode === 'curate' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMode('curate')}
            className="gap-2"
          >
            <Database className="h-4 w-4" />
            Curate Training Data
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <DualMetricCard
          title="Code Analyzed"
          assessValue="45,678"
          assessLabel="AI samples tested"
          curateValue="12,345"
          curateLabel="Training candidates"
          icon={Code}
          mode={mode}
        />
        
        <DualMetricCard
          title="Quality Score"
          assessValue="78.5%"
          assessLabel="Average AI quality"
          curateValue="92.3%"
          curateLabel="Curated data quality"
          icon={Star}
          mode={mode}
        />
        
        <DualMetricCard
          title="Issues Found"
          assessValue="8,234"
          assessLabel="In AI code"
          curateValue="156"
          curateLabel="In training data"
          icon={AlertTriangle}
          mode={mode}
        />
        
        <DualMetricCard
          title="Impact"
          assessValue="60%"
          assessLabel="Bugs prevented"
          curateValue="15%"
          curateLabel="Model improvement"
          icon={TrendingUp}
          mode={mode}
        />
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="workspace">
            {mode === 'assess' ? 'Assessment' : 'Curation'} Workspace
          </TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
                <CardDescription>
                  Latest {mode === 'assess' ? 'assessments' : 'curation'} and analysis results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge 
                            variant={activity.type === 'analysis' ? 'secondary' : 'default'}
                            className="text-xs"
                          >
                            {activity.model}
                          </Badge>
                          <span className="text-sm text-[#6B7280]">{activity.codeType}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                          <span>Score: {activity.score}%</span>
                          <span>Issues: {activity.issues}</span>
                          <span>{activity.timestamp}</span>
                        </div>
                      </div>
                      <Badge 
                        variant={
                          activity.status === 'completed' ? 'default' :
                          activity.status === 'approved' ? 'secondary' : 'destructive'
                        }
                        className="text-xs"
                      >
                        {activity.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Analyzers */}
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Top Analyzers
                </CardTitle>
                <CardDescription>
                  Most effective code analysis tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topAnalyzers.map((analyzer, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-sm text-[#1A1A1A]">{analyzer.name}</div>
                        <div className="flex items-center gap-4 text-xs text-[#6B7280] mt-1">
                          <span>Usage: {analyzer.usage}%</span>
                          <span>Accuracy: {analyzer.accuracy}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#0066CC] rounded-full"
                            style={{ width: `${analyzer.accuracy}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-[#1A1A1A] w-8 text-right">
                          #{index + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription>
                Start {mode === 'assess' ? 'assessing AI code' : 'curating training data'} with common workflows
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                  <Layers className="h-6 w-6 text-[#0066CC]" />
                  <div className="text-center">
                    <div className="text-sm font-medium">Batch Analysis</div>
                    <div className="text-xs text-[#6B7280]">
                      {mode === 'assess' ? 'Multiple AI samples' : 'Bulk curation'}
                    </div>
                  </div>
                </Button>
                
                <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                  <Shield className="h-6 w-6 text-[#22C55E]" />
                  <div className="text-center">
                    <div className="text-sm font-medium">Security Scan</div>
                    <div className="text-xs text-[#6B7280]">Deep security analysis</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                  <Target className="h-6 w-6 text-[#F59E0B]" />
                  <div className="text-center">
                    <div className="text-sm font-medium">Quality Check</div>
                    <div className="text-xs text-[#6B7280]">Comprehensive quality review</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                  <GitBranch className="h-6 w-6 text-[#8B5CF6]" />
                  <div className="text-center">
                    <div className="text-sm font-medium">Compare Models</div>
                    <div className="text-xs text-[#6B7280]">Side-by-side analysis</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workspace" className="space-y-6">
          {mode === 'assess' ? (
            <AICodeAssessmentView />
          ) : (
            <TrainingDataCurationView />
          )}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  AI Model Performance
                </CardTitle>
                <CardDescription>
                  Comparative analysis across different AI models
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['GPT-4', 'Claude 3', 'Gemini Pro', 'Llama 3'].map((model, index) => (
                    <div key={model} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium text-sm text-[#1A1A1A]">{model}</div>
                        <div className="text-xs text-[#6B7280]">
                          {mode === 'assess' ? 'Code Quality' : 'Training Value'}: {95 - index * 5}%
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Rank #{index + 1}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Processing Timeline
                </CardTitle>
                <CardDescription>
                  Analysis completion times and efficiency metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Average Processing Time</span>
                    <span className="text-sm font-medium text-[#1A1A1A]">2.3 seconds</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Peak Throughput</span>
                    <span className="text-sm font-medium text-[#1A1A1A]">450 samples/hour</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Success Rate</span>
                    <span className="text-sm font-medium text-[#1A1A1A]">97.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Active Analyzers</span>
                    <span className="text-sm font-medium text-[#1A1A1A]">22/22</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Export as default for lazy loading
export default CodeIntelligenceDashboard;