import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { RadioGroup, RadioGroupItem } from '../../../components/ui/radio-group';
import { Label } from '../../../components/ui/label';
import { Checkbox } from '../../../components/ui/checkbox';
import { Textarea } from '../../../components/ui/textarea';
import { Progress } from '../../../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { 
  Play,
  Pause,
  RotateCcw,
  Upload,
  Code,
  Brain,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  Target,
  TrendingUp,
  FileText,
  Settings,
  BarChart3,
  Activity
} from 'lucide-react';

interface ModelCheckboxProps {
  model: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ModelCheckbox({ model, checked, onChange }: ModelCheckboxProps) {
  return (
    <div className="flex items-center space-x-2 p-3 border rounded-lg">
      <Checkbox 
        id={model}
        checked={checked}
        onCheckedChange={onChange}
      />
      <Label htmlFor={model} className="text-sm font-medium text-[#1A1A1A]">
        {model}
      </Label>
    </div>
  );
}

interface RadioItemProps {
  value: string;
  label: string;
  description?: string;
}

function RadioItem({ value, label, description }: RadioItemProps) {
  return (
    <div className="flex items-center space-x-2">
      <RadioGroupItem value={value} id={value} />
      <div className="flex-1">
        <Label htmlFor={value} className="text-sm font-medium text-[#1A1A1A]">
          {label}
        </Label>
        {description && (
          <p className="text-xs text-[#6B7280] mt-1">{description}</p>
        )}
      </div>
    </div>
  );
}

interface AssessmentResult {
  analyzer: string;
  status: 'running' | 'completed' | 'failed';
  score: number;
  issues: number;
  category: string;
  duration: number;
}

function AssessmentResults({ results, isRunning }: { results: AssessmentResult[], isRunning: boolean }) {
  const completedResults = results.filter(r => r.status === 'completed');
  const avgScore = completedResults.length > 0 
    ? Math.round(completedResults.reduce((sum, r) => sum + r.score, 0) / completedResults.length)
    : 0;
  const totalIssues = completedResults.reduce((sum, r) => sum + r.issues, 0);

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Assessment Results
            </CardTitle>
            <CardDescription>
              Real-time analysis of AI-generated code quality
            </CardDescription>
          </div>
          {isRunning && (
            <Badge variant="secondary" className="gap-1">
              <Clock className="h-3 w-3" />
              Running
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {results.length === 0 ? (
          <div className="text-center py-8">
            <Code className="h-12 w-12 text-[#6B7280] mx-auto mb-4" />
            <p className="text-sm text-[#6B7280]">Start an assessment to see results here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
                <div className="text-lg font-medium text-[#1A1A1A]">{avgScore}%</div>
                <div className="text-xs text-[#6B7280]">Average Score</div>
              </div>
              <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
                <div className="text-lg font-medium text-[#1A1A1A]">{totalIssues}</div>
                <div className="text-xs text-[#6B7280]">Issues Found</div>
              </div>
              <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
                <div className="text-lg font-medium text-[#1A1A1A]">{completedResults.length}</div>
                <div className="text-xs text-[#6B7280]">Completed</div>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="space-y-3">
              {results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-medium text-sm text-[#1A1A1A]">{result.analyzer}</span>
                      <Badge variant="outline" className="text-xs">{result.category}</Badge>
                      {result.status === 'running' && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-[#0066CC] rounded-full animate-pulse" />
                          <span className="text-xs text-[#6B7280]">Analyzing...</span>
                        </div>
                      )}
                    </div>
                    {result.status === 'completed' && (
                      <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                        <span>Score: {result.score}%</span>
                        <span>Issues: {result.issues}</span>
                        <span>Duration: {result.duration}s</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {result.status === 'completed' && (
                      <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                    )}
                    {result.status === 'failed' && (
                      <AlertTriangle className="h-4 w-4 text-[#DC2626]" />
                    )}
                    {result.status === 'running' && (
                      <div className="w-4 h-4 border-2 border-[#0066CC] border-t-transparent rounded-full animate-spin" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function AICodeAssessmentView() {
  const [selectedModels, setSelectedModels] = useState({
    'GPT-4': true,
    'Claude 3': true,
    'Gemini Pro': true,
    'Llama 3': false,
    'Mixtral': false,
    'DeepSeek': false,
    'Qwen': false,
    'Custom': false
  });

  const [codeType, setCodeType] = useState('');
  const [analysisDepth, setAnalysisDepth] = useState('comprehensive');
  const [codeInput, setCodeInput] = useState('');
  const [isAssessing, setIsAssessing] = useState(false);
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>([]);

  const startAssessment = () => {
    setIsAssessing(true);
    setAssessmentResults([]);

    // Mock assessment process
    const analyzers = [
      { name: 'Security Scanner', category: 'Security' },
      { name: 'Performance Analyzer', category: 'Performance' },
      { name: 'Code Quality', category: 'Quality' },
      { name: 'Best Practices', category: 'Standards' },
      { name: 'TypeScript Rules', category: 'Type Safety' },
      { name: 'Accessibility', category: 'A11y' },
      { name: 'Error Handling', category: 'Reliability' },
      { name: 'Code Complexity', category: 'Maintainability' }
    ];

    // Simulate progressive analysis
    analyzers.forEach((analyzer, index) => {
      setTimeout(() => {
        const result: AssessmentResult = {
          analyzer: analyzer.name,
          status: 'running',
          score: 0,
          issues: 0,
          category: analyzer.category,
          duration: 0
        };

        setAssessmentResults(prev => [...prev, result]);

        // Complete after a delay
        setTimeout(() => {
          const score = Math.floor(Math.random() * 30) + 70; // 70-100
          const issues = Math.floor(Math.random() * 5);
          const duration = Math.floor(Math.random() * 3) + 1;

          setAssessmentResults(prev => 
            prev.map(r => 
              r.analyzer === analyzer.name 
                ? { ...r, status: 'completed', score, issues, duration }
                : r
            )
          );

          if (index === analyzers.length - 1) {
            setIsAssessing(false);
          }
        }, 2000 + Math.random() * 2000);
      }, index * 500);
    });
  };

  const pauseAssessment = () => {
    setIsAssessing(false);
  };

  const resetAssessment = () => {
    setIsAssessing(false);
    setAssessmentResults([]);
  };

  return (
    <div className="space-y-6">
      {/* AI Model Selection */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Select AI Models to Assess
          </CardTitle>
          <CardDescription>
            Choose which AI models generated the code you want to evaluate
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(selectedModels).map(([model, checked]) => (
              <ModelCheckbox
                key={model}
                model={model}
                checked={checked}
                onChange={(newChecked) => 
                  setSelectedModels(prev => ({ ...prev, [model]: newChecked }))
                }
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assessment Configuration */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Configure Assessment
          </CardTitle>
          <CardDescription>
            Set up your code analysis parameters
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-[#1A1A1A]">
                  Code Type
                </Label>
                <Select value={codeType} onValueChange={setCodeType}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select code type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="api">REST API Endpoint</SelectItem>
                    <SelectItem value="component">React Component</SelectItem>
                    <SelectItem value="service">Backend Service</SelectItem>
                    <SelectItem value="algorithm">Algorithm Implementation</SelectItem>
                    <SelectItem value="database">Database Schema</SelectItem>
                    <SelectItem value="utility">Utility Function</SelectItem>
                    <SelectItem value="test">Test Suite</SelectItem>
                    <SelectItem value="config">Configuration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="text-sm font-medium text-[#1A1A1A] mb-3 block">
                  Analysis Depth
                </Label>
                <RadioGroup value={analysisDepth} onValueChange={setAnalysisDepth}>
                  <RadioItem 
                    value="quick" 
                    label="Quick Analysis (5 analyzers)" 
                    description="Fast scan for critical issues"
                  />
                  <RadioItem 
                    value="standard" 
                    label="Standard Analysis (15 analyzers)" 
                    description="Comprehensive code review"
                  />
                  <RadioItem 
                    value="comprehensive" 
                    label="Deep Analysis (All 22 analyzers)" 
                    description="Complete quality assessment"
                  />
                </RadioGroup>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-[#1A1A1A]">
                Code to Assess
              </Label>
              <Textarea
                placeholder="Paste your AI-generated code here..."
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                className="mt-2 min-h-[200px] font-mono text-sm"
              />
              <div className="flex items-center gap-2 mt-2">
                <Button variant="outline" size="sm" className="gap-1">
                  <Upload className="h-3 w-3" />
                  Upload File
                </Button>
                <span className="text-xs text-[#6B7280]">
                  Supports .js, .ts, .tsx, .py, .java, .go files
                </span>
              </div>
            </div>
          </div>
          
          {/* Assessment Controls */}
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E7EB]">
            <Button 
              onClick={startAssessment}
              disabled={isAssessing || !codeInput.trim() || !codeType}
              className="gap-2 bg-[#0066CC] text-white"
            >
              <Play className="h-4 w-4" />
              Start Assessment
            </Button>
            
            {isAssessing && (
              <Button variant="outline" onClick={pauseAssessment} className="gap-2">
                <Pause className="h-4 w-4" />
                Pause
              </Button>
            )}
            
            <Button variant="outline" onClick={resetAssessment} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>

            {isAssessing && (
              <div className="flex items-center gap-2 ml-auto">
                <div className="w-2 h-2 bg-[#0066CC] rounded-full animate-pulse" />
                <span className="text-sm text-[#6B7280]">Analyzing code...</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Assessment Results */}
      <AssessmentResults results={assessmentResults} isRunning={isAssessing} />

      {/* Quick Assessment Templates */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Quick Assessment Templates
          </CardTitle>
          <CardDescription>
            Common code patterns for quick testing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => {
                setCodeType('component');
                setCodeInput(`function UserCard({ user }) {
  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}`);
              }}
            >
              <Code className="h-6 w-6 text-[#0066CC]" />
              <div className="text-center">
                <div className="font-medium text-sm">React Component</div>
                <div className="text-xs text-[#6B7280]">Basic functional component</div>
              </div>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => {
                setCodeType('api');
                setCodeInput(`app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});`);
              }}
            >
              <Zap className="h-6 w-6 text-[#22C55E]" />
              <div className="text-center">
                <div className="font-medium text-sm">API Endpoint</div>
                <div className="text-xs text-[#6B7280]">Express.js route handler</div>
              </div>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-auto p-4 flex-col gap-2"
              onClick={() => {
                setCodeType('algorithm');
                setCodeInput(`function quickSort(arr) {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  
  return [...quickSort(left), ...middle, ...quickSort(right)];
}`);
              }}
            >
              <Target className="h-6 w-6 text-[#F59E0B]" />
              <div className="text-center">
                <div className="font-medium text-sm">Algorithm</div>
                <div className="text-xs text-[#6B7280]">Quicksort implementation</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export as default for lazy loading
export default AICodeAssessmentView;