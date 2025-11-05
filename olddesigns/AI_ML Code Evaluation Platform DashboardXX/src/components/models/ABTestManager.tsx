import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Slider } from '../ui/slider';
import { Checkbox } from '../ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Plus,
  Play,
  Pause,
  Square,
  Trash2,
  Edit,
  Eye,
  BarChart3,
  Target,
  Shield,
  Zap,
  Wrench,
  DollarSign,
  Activity,
  Timer,
  GitCompare
} from 'lucide-react';
import { useABTesting, ABTest, ABTestConfig } from './hooks/useABTesting';

// A/B Test dimensions
const testDimensions = [
  { key: 'correctness', label: 'Correctness', color: '#0066CC', icon: Target },
  { key: 'security', label: 'Security', color: '#DC2626', icon: Shield },
  { key: 'performance', label: 'Performance', color: '#059669', icon: Zap },
  { key: 'maintainability', label: 'Maintainability', color: '#0066CC', icon: Wrench },
  { key: 'cost', label: 'Cost Efficiency', color: '#D97706', icon: DollarSign },
  { key: 'scalability', label: 'Scalability', color: '#0066CC', icon: Activity },
];

interface ABTestManagerProps {
  availableModels: Array<{ id: string; name: string }>;
}

export function ABTestManager({ availableModels }: ABTestManagerProps) {
  const {
    abTests,
    abTestConfig,
    setAbTestConfig,
    createTest,
    pauseTest,
    resumeTest,
    stopTest,
    deleteTest
  } = useABTesting();

  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleCreateTest = () => {
    if (abTestConfig.name && abTestConfig.modelA && abTestConfig.modelB) {
      createTest(abTestConfig);
      setShowCreateForm(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running':
        return <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">Running</Badge>;
      case 'paused':
        return <Badge className="bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20">Paused</Badge>;
      case 'completed':
        return <Badge className="bg-[#0066CC]/10 text-[#0066CC] border-[#0066CC]/20">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getDimensionIcon = (key: string) => {
    const dimension = testDimensions.find(d => d.key === key);
    if (!dimension) return null;
    const IconComponent = dimension.icon;
    return <IconComponent className="h-3 w-3" style={{ color: dimension.color }} />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#1A1A1A]">A/B Testing Hub</h2>
          <p className="text-sm text-[#6B7280]">Compare models across multiple dimensions</p>
        </div>
        <Button 
          onClick={() => setShowCreateForm(true)}
          className="bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
        >
          <Plus className="h-4 w-4 mr-2" />
          New A/B Test
        </Button>
      </div>

      {/* Create Test Form */}
      {showCreateForm && (
        <Card className="border-[#E5E7EB]">
          <CardHeader>
            <CardTitle className="text-lg text-[#1A1A1A]">Create New A/B Test</CardTitle>
            <CardDescription className="text-[#6B7280]">
              Compare two models across selected evaluation dimensions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Test Name */}
            <div className="space-y-2">
              <Label htmlFor="test-name" className="text-[#1A1A1A]">Test Name</Label>
              <Input
                id="test-name"
                placeholder="e.g., GPT-4 vs Claude-3 Security Analysis"
                value={abTestConfig.name}
                onChange={(e) => setAbTestConfig({ ...abTestConfig, name: e.target.value })}
                className="border-[#E5E7EB]"
              />
            </div>

            {/* Model Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#1A1A1A]">Model A</Label>
                <Select 
                  value={abTestConfig.modelA} 
                  onValueChange={(value) => setAbTestConfig({ ...abTestConfig, modelA: value })}
                >
                  <SelectTrigger className="border-[#E5E7EB]">
                    <SelectValue placeholder="Select first model" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableModels.map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        {model.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[#1A1A1A]">Model B</Label>
                <Select 
                  value={abTestConfig.modelB} 
                  onValueChange={(value) => setAbTestConfig({ ...abTestConfig, modelB: value })}
                >
                  <SelectTrigger className="border-[#E5E7EB]">
                    <SelectValue placeholder="Select second model" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableModels.filter(m => m.id !== abTestConfig.modelA).map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        {model.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Evaluation Dimensions */}
            <div className="space-y-3">
              <Label className="text-[#1A1A1A]">Evaluation Dimensions</Label>
              <div className="grid grid-cols-2 gap-3">
                {testDimensions.map((dimension) => (
                  <div key={dimension.key} className="flex items-center space-x-2">
                    <Checkbox
                      id={dimension.key}
                      checked={abTestConfig.selectedDimensions.includes(dimension.key)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setAbTestConfig({
                            ...abTestConfig,
                            selectedDimensions: [...abTestConfig.selectedDimensions, dimension.key]
                          });
                        } else {
                          setAbTestConfig({
                            ...abTestConfig,
                            selectedDimensions: abTestConfig.selectedDimensions.filter(d => d !== dimension.key)
                          });
                        }
                      }}
                    />
                    <Label htmlFor={dimension.key} className="flex items-center gap-2 text-sm text-[#1A1A1A]">
                      <dimension.icon className="h-4 w-4" style={{ color: dimension.color }} />
                      {dimension.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Size */}
            <div className="space-y-3">
              <Label className="text-[#1A1A1A]">Sample Size: {abTestConfig.sampleSize}</Label>
              <Slider
                value={[abTestConfig.sampleSize]}
                onValueChange={(value) => setAbTestConfig({ ...abTestConfig, sampleSize: value[0] })}
                max={1000}
                min={50}
                step={25}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-[#6B7280]">
                <span>50</span>
                <span>1000</span>
              </div>
            </div>

            {/* Budget Limit */}
            <div className="space-y-3">
              <Label className="text-[#1A1A1A]">Budget Limit: ${abTestConfig.budgetLimit}</Label>
              <Slider
                value={[abTestConfig.budgetLimit]}
                onValueChange={(value) => setAbTestConfig({ ...abTestConfig, budgetLimit: value[0] })}
                max={200}
                min={10}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-[#6B7280]">
                <span>$10</span>
                <span>$200</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                onClick={handleCreateTest}
                disabled={!abTestConfig.name || !abTestConfig.modelA || !abTestConfig.modelB}
                className="bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
              >
                Create Test
              </Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Tests */}
      <div className="grid gap-4">
        {abTests.map((test) => (
          <Card key={test.id} className="border-[#E5E7EB]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base text-[#1A1A1A]">{test.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2 text-[#6B7280]">
                    <GitCompare className="h-4 w-4" />
                    {test.modelA.name} vs {test.modelB.name}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(test.status)}
                  <div className="flex gap-1">
                    {test.status === 'running' && (
                      <Button size="sm" variant="outline" onClick={() => pauseTest(test.id)}>
                        <Pause className="h-3 w-3" />
                      </Button>
                    )}
                    {test.status === 'paused' && (
                      <Button size="sm" variant="outline" onClick={() => resumeTest(test.id)}>
                        <Play className="h-3 w-3" />
                      </Button>
                    )}
                    {test.status !== 'completed' && (
                      <Button size="sm" variant="outline" onClick={() => stopTest(test.id)}>
                        <Square className="h-3 w-3" />
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => deleteTest(test.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">Progress</span>
                  <span className="text-[#1A1A1A] font-medium">{test.progress}%</span>
                </div>
                <Progress value={test.progress} className="w-full" />
                <div className="flex justify-between text-xs text-[#6B7280]">
                  <span>{test.completedSamples} / {test.sampleSize} samples</span>
                  <span>Est. completion: {test.estimatedCompletion}</span>
                </div>
              </div>

              {/* Dimensions */}
              <div className="flex flex-wrap gap-2">
                {test.dimensions.map((dim) => (
                  <Badge key={dim} variant="outline" className="flex items-center gap-1">
                    {getDimensionIcon(dim)}
                    <span className="capitalize">{dim}</span>
                  </Badge>
                ))}
              </div>

              {/* Budget */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#6B7280]">Budget</span>
                <span className="text-[#1A1A1A]">
                  ${test.spentBudget.toFixed(2)} / ${test.budget.toFixed(2)}
                </span>
              </div>

              {/* Results Preview */}
              {test.interimResults && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-[#1A1A1A]">Interim Results</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="font-medium text-sm text-[#1A1A1A]">{test.modelA.name}</div>
                        <div className="text-2xl font-bold text-[#0066CC]">
                          {test.interimResults.modelA.overallScore.toFixed(1)}%
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="font-medium text-sm text-[#1A1A1A]">{test.modelB.name}</div>
                        <div className="text-2xl font-bold text-[#059669]">
                          {test.interimResults.modelB.overallScore.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-[#6B7280]">
                      Confidence: {test.interimResults.confidenceInterval.toFixed(1)}%
                    </div>
                  </div>
                </>
              )}

              {/* Final Results */}
              {test.finalResults && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm text-[#1A1A1A]">Final Results</h4>
                      {test.finalResults.statisticalSignificance && (
                        <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">
                          Statistically Significant
                        </Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="font-medium text-sm text-[#1A1A1A]">{test.modelA.name}</div>
                        <div className={`text-2xl font-bold ${
                          test.finalResults.winner === 'modelA' ? 'text-[#059669]' : 'text-[#6B7280]'
                        }`}>
                          {test.finalResults.modelA.overallScore.toFixed(1)}%
                        </div>
                        {test.finalResults.winner === 'modelA' && (
                          <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">Winner</Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="text-lg font-bold text-[#6B7280]">VS</div>
                      </div>
                      <div className="space-y-2">
                        <div className="font-medium text-sm text-[#1A1A1A]">{test.modelB.name}</div>
                        <div className={`text-2xl font-bold ${
                          test.finalResults.winner === 'modelB' ? 'text-[#059669]' : 'text-[#6B7280]'
                        }`}>
                          {test.finalResults.modelB.overallScore.toFixed(1)}%
                        </div>
                        {test.finalResults.winner === 'modelB' && (
                          <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">Winner</Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-xs text-[#6B7280]">
                      Confidence: {test.finalResults.confidenceInterval.toFixed(1)}%
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {abTests.length === 0 && !showCreateForm && (
        <Card className="border-[#E5E7EB] border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BarChart3 className="h-12 w-12 text-[#6B7280] mb-4" />
            <h3 className="font-medium text-[#1A1A1A] mb-2">No A/B Tests Yet</h3>
            <p className="text-sm text-[#6B7280] text-center mb-4">
              Create your first A/B test to compare models across multiple evaluation dimensions
            </p>
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create A/B Test
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}