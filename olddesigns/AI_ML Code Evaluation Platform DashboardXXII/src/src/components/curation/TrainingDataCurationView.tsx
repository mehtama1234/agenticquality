import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Checkbox } from '../../../components/ui/checkbox';
import { Label } from '../../../components/ui/label';
import { Progress } from '../../../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Slider } from '../../../components/ui/slider';
import { CurationPipelineStatus } from './CurationPipelineStatus';
import { QualityThresholdConfigurator } from './QualityThresholdConfigurator';
import { CuratedDataPreview } from './CuratedDataPreview';
import { 
  Database,
  Filter,
  Star,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Download,
  Upload,
  Search,
  Tag,
  CheckCircle2,
  XCircle,
  Clock,
  Brain,
  Target,
  Award,
  TrendingUp,
  BarChart3,
  FileText,
  Code,
  Play,
  Pause,
  Settings,
  Zap
} from 'lucide-react';

interface CodeSample {
  id: string;
  code: string;
  language: string;
  type: string;
  aiModel: string;
  qualityScore: number;
  complexity: 'low' | 'medium' | 'high';
  issues: number;
  tags: string[];
  status: 'pending' | 'approved' | 'rejected' | 'needs_review';
  votes: { up: number; down: number };
  dateAdded: string;
}

const mockCodeSamples: CodeSample[] = [
  {
    id: '1',
    code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
    language: 'javascript',
    type: 'algorithm',
    aiModel: 'GPT-4',
    qualityScore: 94,
    complexity: 'medium',
    issues: 0,
    tags: ['recursion', 'math', 'clean'],
    status: 'approved',
    votes: { up: 12, down: 1 },
    dateAdded: '2024-06-10'
  },
  {
    id: '2',
    code: `const UserProfile = ({ user }) => (
  <div className="profile">
    <img src={user.avatar} alt="Avatar" />
    <h2>{user.name}</h2>
    <p>{user.bio}</p>
  </div>
);`,
    language: 'jsx',
    type: 'component',
    aiModel: 'Claude 3',
    qualityScore: 87,
    complexity: 'low',
    issues: 2,
    tags: ['react', 'functional', 'simple'],
    status: 'needs_review',
    votes: { up: 8, down: 3 },
    dateAdded: '2024-06-09'
  },
  {
    id: '3',
    code: `class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  
  insert(value) {
    this.root = this._insertRec(this.root, value);
  }
  
  _insertRec(node, value) {
    if (!node) return { value, left: null, right: null };
    
    if (value < node.value) {
      node.left = this._insertRec(node.left, value);
    } else {
      node.right = this._insertRec(node.right, value);
    }
    return node;
  }
}`,
    language: 'javascript',
    type: 'data-structure',
    aiModel: 'Gemini Pro',
    qualityScore: 91,
    complexity: 'high',
    issues: 1,
    tags: ['tree', 'algorithm', 'class'],
    status: 'pending',
    votes: { up: 5, down: 0 },
    dateAdded: '2024-06-08'
  }
];

function CodeSampleCard({ sample, onApprove, onReject, onNeedsReview }: {
  sample: CodeSample;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onNeedsReview: (id: string) => void;
}) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-[#22C55E] bg-green-50 border-green-200';
      case 'rejected': return 'text-[#DC2626] bg-red-50 border-red-200';
      case 'needs_review': return 'text-[#F59E0B] bg-yellow-50 border-yellow-200';
      default: return 'text-[#6B7280] bg-gray-50 border-gray-200';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low': return 'text-[#22C55E] bg-green-50';
      case 'medium': return 'text-[#F59E0B] bg-yellow-50';
      case 'high': return 'text-[#DC2626] bg-red-50';
      default: return 'text-[#6B7280] bg-gray-50';
    }
  };

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-xs">{sample.aiModel}</Badge>
            <Badge variant="outline" className="text-xs">{sample.type}</Badge>
            <Badge className={`text-xs ${getComplexityColor(sample.complexity)}`}>
              {sample.complexity} complexity
            </Badge>
          </div>
          <Badge className={`text-xs ${getStatusColor(sample.status)}`}>
            {sample.status.replace('_', ' ')}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Code Preview */}
        <div className="bg-[#F9FAFB] rounded-lg p-4 border">
          <pre className="text-xs font-mono text-[#1A1A1A] overflow-x-auto">
            <code>{sample.code}</code>
          </pre>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 py-3 border-t border-[#E5E7EB]">
          <div className="text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">{sample.qualityScore}%</div>
            <div className="text-xs text-[#6B7280]">Quality Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">{sample.issues}</div>
            <div className="text-xs text-[#6B7280]">Issues</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">
              {sample.votes.up - sample.votes.down}
            </div>
            <div className="text-xs text-[#6B7280]">Net Votes</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {sample.tags.map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB]">
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-1"
              onClick={() => onApprove(sample.id)}
            >
              <CheckCircle2 className="h-3 w-3" />
              Approve
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-1"
              onClick={() => onNeedsReview(sample.id)}
            >
              <Eye className="h-3 w-3" />
              Review
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-1"
              onClick={() => onReject(sample.id)}
            >
              <XCircle className="h-3 w-3" />
              Reject
            </Button>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <ThumbsUp className="h-3 w-3" />
            <span>{sample.votes.up}</span>
            <ThumbsDown className="h-3 w-3" />
            <span>{sample.votes.down}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function TrainingDataCurationView() {
  const [codeSamples, setCodeSamples] = useState<CodeSample[]>(mockCodeSamples);
  const [filters, setFilters] = useState({
    status: 'all',
    aiModel: 'all',
    complexity: 'all',
    type: 'all'
  });
  const [selectedTab, setSelectedTab] = useState('pipeline');

  // Mock quality thresholds
  const qualityThresholds = {
    security: { value: 85, enabled: true },
    performance: { value: 80, enabled: true },
    codeQuality: { value: 75, enabled: true },
    documentation: { value: 70, enabled: true }
  };

  const handleApprove = (id: string) => {
    setCodeSamples(prev => 
      prev.map(sample => 
        sample.id === id ? { ...sample, status: 'approved' as const } : sample
      )
    );
  };

  const handleReject = (id: string) => {
    setCodeSamples(prev => 
      prev.map(sample => 
        sample.id === id ? { ...sample, status: 'rejected' as const } : sample
      )
    );
  };

  const handleNeedsReview = (id: string) => {
    setCodeSamples(prev => 
      prev.map(sample => 
        sample.id === id ? { ...sample, status: 'needs_review' as const } : sample
      )
    );
  };

  const filteredSamples = codeSamples.filter(sample => {
    if (filters.status !== 'all' && sample.status !== filters.status) return false;
    if (filters.aiModel !== 'all' && sample.aiModel !== filters.aiModel) return false;
    if (filters.complexity !== 'all' && sample.complexity !== filters.complexity) return false;
    if (filters.type !== 'all' && sample.type !== filters.type) return false;
    return true;
  });

  const stats = {
    total: codeSamples.length,
    approved: codeSamples.filter(s => s.status === 'approved').length,
    pending: codeSamples.filter(s => s.status === 'pending').length,
    needsReview: codeSamples.filter(s => s.status === 'needs_review').length,
    rejected: codeSamples.filter(s => s.status === 'rejected').length
  };

  return (
    <div className="space-y-6">
      {/* Curation Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">{stats.total}</div>
            <div className="text-xs text-[#6B7280]">Total Samples</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#22C55E]">{stats.approved}</div>
            <div className="text-xs text-[#6B7280]">Approved</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#6B7280]">{stats.pending}</div>
            <div className="text-xs text-[#6B7280]">Pending</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#F59E0B]">{stats.needsReview}</div>
            <div className="text-xs text-[#6B7280]">Needs Review</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#DC2626]">{stats.rejected}</div>
            <div className="text-xs text-[#6B7280]">Rejected</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Code Samples
          </CardTitle>
          <CardDescription>
            Refine the curation queue based on your criteria
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <Label className="text-sm font-medium text-[#1A1A1A]">Status</Label>
              <Select value={filters.status} onValueChange={(value) => setFilters(prev => ({ ...prev, status: value }))}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="needs_review">Needs Review</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-[#1A1A1A]">AI Model</Label>
              <Select value={filters.aiModel} onValueChange={(value) => setFilters(prev => ({ ...prev, aiModel: value }))}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Models</SelectItem>
                  <SelectItem value="GPT-4">GPT-4</SelectItem>
                  <SelectItem value="Claude 3">Claude 3</SelectItem>
                  <SelectItem value="Gemini Pro">Gemini Pro</SelectItem>
                  <SelectItem value="Llama 3">Llama 3</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-[#1A1A1A]">Complexity</Label>
              <Select value={filters.complexity} onValueChange={(value) => setFilters(prev => ({ ...prev, complexity: value }))}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-[#1A1A1A]">Code Type</Label>
              <Select value={filters.type} onValueChange={(value) => setFilters(prev => ({ ...prev, type: value }))}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="algorithm">Algorithm</SelectItem>
                  <SelectItem value="component">Component</SelectItem>
                  <SelectItem value="data-structure">Data Structure</SelectItem>
                  <SelectItem value="api">API</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Curation Interface */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pipeline">Curation Pipeline</TabsTrigger>
          <TabsTrigger value="approved">Approved Samples</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="pipeline" className="space-y-6">
          {/* Curation Pipeline Status */}
          <CurationPipelineStatus />
          
          {/* Quality Thresholds */}
          <QualityThresholdConfigurator thresholds={qualityThresholds} />
          
          {/* Curated Data Preview */}
          <CuratedDataPreview />
          
          {/* Manual Curation Queue */}
          {filteredSamples.length === 0 ? (
            <Card className="border-[#E5E7EB]">
              <CardContent className="p-12 text-center">
                <Database className="h-12 w-12 text-[#6B7280] mx-auto mb-4" />
                <h3 className="text-lg font-medium text-[#1A1A1A] mb-2">No samples to review</h3>
                <p className="text-sm text-[#6B7280]">Adjust your filters or check back later for new submissions</p>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Manual Review Queue
                </CardTitle>
                <CardDescription>
                  Samples requiring human review and approval
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {filteredSamples.slice(0, 3).map((sample) => (
                    <CodeSampleCard
                      key={sample.id}
                      sample={sample}
                      onApprove={handleApprove}
                      onReject={handleReject}
                      onNeedsReview={handleNeedsReview}
                    />
                  ))}
                </div>
                {filteredSamples.length > 3 && (
                  <div className="text-center mt-6">
                    <Button variant="outline" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View All {filteredSamples.length - 3} Remaining
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-6">
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                High-Quality Training Data
              </CardTitle>
              <CardDescription>
                Approved code samples ready for model training
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7280]">Total approved samples</span>
                  <span className="font-medium text-sm text-[#1A1A1A]">{stats.approved}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7280]">Average quality score</span>
                  <span className="font-medium text-sm text-[#1A1A1A]">92.3%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7280]">Dataset size</span>
                  <span className="font-medium text-sm text-[#1A1A1A]">2.4 MB</span>
                </div>
                <div className="pt-4">
                  <Button className="w-full gap-2 bg-[#0066CC] text-white">
                    <Download className="h-4 w-4" />
                    Export Training Dataset
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Curation Efficiency
                </CardTitle>
                <CardDescription>
                  How quickly samples are being processed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Average review time</span>
                    <span className="font-medium text-sm text-[#1A1A1A]">3.2 minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Approval rate</span>
                    <span className="font-medium text-sm text-[#1A1A1A]">73%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Samples per day</span>
                    <span className="font-medium text-sm text-[#1A1A1A]">156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">Quality improvement</span>
                    <span className="font-medium text-sm text-[#22C55E]">+12.4%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI Model Performance
                </CardTitle>
                <CardDescription>
                  Which models produce the best training data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { model: 'Claude 3', score: 94, samples: 45 },
                    { model: 'GPT-4', score: 91, samples: 67 },
                    { model: 'Gemini Pro', score: 88, samples: 34 },
                    { model: 'Llama 3', score: 85, samples: 23 }
                  ].map((item, index) => (
                    <div key={item.model} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium text-sm text-[#1A1A1A]">{item.model}</div>
                        <div className="text-xs text-[#6B7280]">{item.samples} samples</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-sm text-[#1A1A1A]">{item.score}%</div>
                        <div className="text-xs text-[#6B7280]">avg quality</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Bulk Actions */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Bulk Curation Actions
          </CardTitle>
          <CardDescription>
            Efficiently manage multiple code samples at once
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Bulk Import
            </Button>
            <Button variant="outline" className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Approve All High Quality
            </Button>
            <Button variant="outline" className="gap-2">
              <XCircle className="h-4 w-4" />
              Reject Low Quality
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Decisions
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export as default for lazy loading
export default TrainingDataCurationView;