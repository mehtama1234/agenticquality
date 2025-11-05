import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Progress } from '../../../components/ui/progress';
import { 
  Shield,
  Target,
  Zap,
  Globe,
  Code,
  FileText,
  Activity,
  Eye,
  Play,
  Pause,
  RotateCcw,
  Settings,
  BarChart3
} from 'lucide-react';

interface Analyzer {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'error';
  priority: 'high' | 'medium' | 'low';
  lastRun?: string;
  issues?: number;
}

interface AnalyzerCategory {
  id: string;
  name: string;
  count: number;
  color: string;
  bgColor: string;
  icon: React.ElementType;
  description: string;
  analyzers: Analyzer[];
  activeCount: number;
}

const analyzerCategories: AnalyzerCategory[] = [
  {
    id: 'security',
    name: 'Security & Risk',
    count: 5,
    color: '#DC2626',
    bgColor: 'bg-red-50 border-red-200',
    icon: Shield,
    description: 'Security vulnerabilities and risk assessment',
    activeCount: 4,
    analyzers: [
      { id: 'sec-1', name: 'Security Analyzer', status: 'active', priority: 'high', lastRun: '2min ago', issues: 3 },
      { id: 'sec-2', name: 'Memory Leak Detector', status: 'idle', priority: 'medium', lastRun: '15min ago', issues: 0 },
      { id: 'sec-3', name: 'Error Handling', status: 'active', priority: 'high', lastRun: '1min ago', issues: 7 },
      { id: 'sec-4', name: 'Dependency Security', status: 'active', priority: 'high', lastRun: '3min ago', issues: 2 },
      { id: 'sec-5', name: 'Type Safety', status: 'active', priority: 'medium', lastRun: '5min ago', issues: 1 }
    ]
  },
  {
    id: 'quality',
    name: 'Code Quality',
    count: 6,
    color: '#0066CC',
    bgColor: 'bg-blue-50 border-blue-200',
    icon: Target,
    description: 'Code maintainability and best practices',
    activeCount: 5,
    analyzers: [
      { id: 'qual-1', name: 'Complexity Analyzer', status: 'active', priority: 'high', lastRun: '1min ago', issues: 12 },
      { id: 'qual-2', name: 'Dead Code Detector', status: 'active', priority: 'medium', lastRun: '4min ago', issues: 5 },
      { id: 'qual-3', name: 'Code Duplication', status: 'idle', priority: 'low', lastRun: '20min ago', issues: 8 },
      { id: 'qual-4', name: 'Naming Convention', status: 'active', priority: 'medium', lastRun: '2min ago', issues: 15 },
      { id: 'qual-5', name: 'Documentation', status: 'active', priority: 'low', lastRun: '10min ago', issues: 23 },
      { id: 'qual-6', name: 'Logging Standards', status: 'active', priority: 'medium', lastRun: '6min ago', issues: 4 }
    ]
  },
  {
    id: 'performance',
    name: 'Performance',
    count: 4,
    color: '#F59E0B',
    bgColor: 'bg-yellow-50 border-yellow-200',
    icon: Zap,
    description: 'Runtime performance and optimization',
    activeCount: 3,
    analyzers: [
      { id: 'perf-1', name: 'Performance Analyzer', status: 'active', priority: 'high', lastRun: '30sec ago', issues: 6 },
      { id: 'perf-2', name: 'Bundle Size', status: 'idle', priority: 'medium', lastRun: '12min ago', issues: 2 },
      { id: 'perf-3', name: 'Database Optimizer', status: 'active', priority: 'high', lastRun: '2min ago', issues: 4 },
      { id: 'perf-4', name: 'CSS Optimization', status: 'active', priority: 'low', lastRun: '8min ago', issues: 1 }
    ]
  },
  {
    id: 'standards',
    name: 'Web Standards',
    count: 4,
    color: '#22C55E',
    bgColor: 'bg-green-50 border-green-200',
    icon: Globe,
    description: 'Web standards and accessibility compliance',
    activeCount: 2,
    analyzers: [
      { id: 'std-1', name: 'React Best Practices', status: 'active', priority: 'high', lastRun: '1min ago', issues: 9 },
      { id: 'std-2', name: 'Accessibility', status: 'active', priority: 'high', lastRun: '3min ago', issues: 14 },
      { id: 'std-3', name: 'SEO Analyzer', status: 'idle', priority: 'low', lastRun: '25min ago', issues: 3 },
      { id: 'std-4', name: 'i18n Analyzer', status: 'idle', priority: 'low', lastRun: '18min ago', issues: 0 }
    ]
  },
  {
    id: 'documentation',
    name: 'Documentation',
    count: 3,
    color: '#8B5CF6',
    bgColor: 'bg-purple-50 border-purple-200',
    icon: FileText,
    description: 'Code documentation and comments',
    activeCount: 2,
    analyzers: [
      { id: 'doc-1', name: 'Comment Quality', status: 'active', priority: 'medium', lastRun: '5min ago', issues: 18 },
      { id: 'doc-2', name: 'API Documentation', status: 'idle', priority: 'low', lastRun: '22min ago', issues: 7 },
      { id: 'doc-3', name: 'README Analyzer', status: 'active', priority: 'low', lastRun: '11min ago', issues: 2 }
    ]
  }
];

function AnalyzerChip({ 
  analyzer, 
  onAnalyzerClick 
}: { 
  analyzer: Analyzer;
  onAnalyzerClick: (analyzer: Analyzer) => void;
}) {
  const getStatusColor = () => {
    switch (analyzer.status) {
      case 'active':
        return 'text-[#22C55E] bg-green-100';
      case 'error':
        return 'text-[#DC2626] bg-red-100';
      default:
        return 'text-[#71717A] bg-gray-100';
    }
  };

  const getPriorityColor = () => {
    switch (analyzer.priority) {
      case 'high':
        return 'border-l-[#DC2626]';
      case 'medium':
        return 'border-l-[#F59E0B]';
      default:
        return 'border-l-[#71717A]';
    }
  };

  return (
    <div 
      className={`p-2 border rounded cursor-pointer hover:shadow-md transition-all border-l-4 ${getPriorityColor()}`}
      onClick={() => onAnalyzerClick(analyzer)}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-[#1A1A1A]">
          {analyzer.name}
        </span>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${
            analyzer.status === 'active' ? 'bg-[#22C55E] animate-pulse' :
            analyzer.status === 'error' ? 'bg-[#DC2626]' :
            'bg-[#71717A]'
          }`} />
          {analyzer.issues !== undefined && analyzer.issues > 0 && (
            <Badge variant="outline" className="text-xs px-1 py-0 h-4">
              {analyzer.issues}
            </Badge>
          )}
        </div>
      </div>
      
      {analyzer.lastRun && (
        <div className="text-xs text-[#71717A]">
          {analyzer.lastRun}
        </div>
      )}
    </div>
  );
}

function CategoryCard({ 
  category, 
  onCategoryClick,
  onAnalyzerClick 
}: { 
  category: AnalyzerCategory;
  onCategoryClick: (category: AnalyzerCategory) => void;
  onAnalyzerClick: (analyzer: Analyzer) => void;
}) {
  const Icon = category.icon;
  const activePercentage = (category.activeCount / category.count) * 100;

  return (
    <div className={`relative p-4 rounded-lg border-2 ${category.bgColor} cursor-pointer hover:shadow-lg transition-all`}>
      {/* Category Header */}
      <div 
        className="absolute -top-3 left-4 bg-white px-2"
        onClick={() => onCategoryClick(category)}
      >
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4" style={{ color: category.color }} />
          <span className="text-sm font-medium" style={{ color: category.color }}>
            {category.name} ({category.count})
          </span>
        </div>
      </div>

      {/* Activity Bar */}
      <div className="mb-3 mt-2">
        <div className="flex items-center justify-between text-xs text-[#71717A] mb-1">
          <span>{category.activeCount}/{category.count} active</span>
          <span>{Math.round(activePercentage)}%</span>
        </div>
        <Progress value={activePercentage} className="h-1" />
      </div>

      {/* Analyzers List */}
      <div className="space-y-2">
        {category.analyzers.map((analyzer) => (
          <AnalyzerChip
            key={analyzer.id}
            analyzer={analyzer}
            onAnalyzerClick={onAnalyzerClick}
          />
        ))}
      </div>

      {/* Category Actions */}
      <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          className="text-xs gap-1"
          onClick={() => onCategoryClick(category)}
        >
          <Eye className="h-3 w-3" />
          View All
        </Button>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <Play className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <Settings className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function AnalyzerCategoryMap() {
  const [selectedCategory, setSelectedCategory] = useState<AnalyzerCategory | null>(null);
  const [selectedAnalyzer, setSelectedAnalyzer] = useState<Analyzer | null>(null);

  const handleCategoryClick = (category: AnalyzerCategory) => {
    setSelectedCategory(category);
    setSelectedAnalyzer(null);
  };

  const handleAnalyzerClick = (analyzer: Analyzer) => {
    setSelectedAnalyzer(analyzer);
  };

  const totalAnalyzers = analyzerCategories.reduce((sum, cat) => sum + cat.count, 0);
  const totalActive = analyzerCategories.reduce((sum, cat) => sum + cat.activeCount, 0);
  const totalIssues = analyzerCategories.reduce((sum, cat) => 
    sum + cat.analyzers.reduce((catSum, analyzer) => catSum + (analyzer.issues || 0), 0), 0
  );

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              22 Analyzers by Category
            </CardTitle>
            <CardDescription>
              Real-time status and organization of all code analyzers
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2">
              <Play className="h-4 w-4" />
              Run All
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Restart
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="h-4 w-4" />
              Configure
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Overall Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#1A1A1A]">{totalAnalyzers}</div>
              <div className="text-xs text-[#71717A]">Total Analyzers</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#22C55E]">{totalActive}</div>
              <div className="text-xs text-[#71717A]">Currently Active</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#DC2626]">{totalIssues}</div>
              <div className="text-xs text-[#71717A]">Issues Found</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#0066CC]">{Math.round((totalActive / totalAnalyzers) * 100)}%</div>
              <div className="text-xs text-[#71717A]">Utilization</div>
            </div>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analyzerCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onCategoryClick={handleCategoryClick}
                onAnalyzerClick={handleAnalyzerClick}
              />
            ))}
          </div>

          {/* Status Summary */}
          <div className="flex items-center justify-center gap-6 p-4 bg-[#F9FAFB] rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
              <span className="text-sm text-[#6B7280]">Active ({totalActive})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#71717A] rounded-full" />
              <span className="text-sm text-[#6B7280]">Idle ({totalAnalyzers - totalActive})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#DC2626] rounded-full" />
              <span className="text-sm text-[#6B7280]">High Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#F59E0B] rounded-full" />
              <span className="text-sm text-[#6B7280]">Medium Priority</span>
            </div>
          </div>

          {/* Selected Category Details */}
          {selectedCategory && (
            <div className="p-4 border rounded-lg bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <selectedCategory.icon 
                    className="h-5 w-5" 
                    style={{ color: selectedCategory.color }} 
                  />
                  <h3 className="text-base font-medium text-[#1A1A1A]">
                    {selectedCategory.name}
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    {selectedCategory.activeCount}/{selectedCategory.count} active
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                >
                  ×
                </Button>
              </div>
              
              <p className="text-sm text-[#71717A] mb-4">
                {selectedCategory.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedCategory.analyzers.map((analyzer) => (
                  <div 
                    key={analyzer.id}
                    className="p-3 border rounded cursor-pointer hover:bg-[#F9FAFB]"
                    onClick={() => setSelectedAnalyzer(analyzer)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-[#1A1A1A]">
                        {analyzer.name}
                      </span>
                      <Badge 
                        className={`text-xs ${
                          analyzer.status === 'active' ? 'text-[#22C55E] bg-green-50' :
                          analyzer.status === 'error' ? 'text-[#DC2626] bg-red-50' :
                          'text-[#71717A] bg-gray-50'
                        }`}
                      >
                        {analyzer.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-[#71717A]">
                      <span>Last run: {analyzer.lastRun || 'Never'}</span>
                      {analyzer.issues !== undefined && (
                        <span>{analyzer.issues} issues</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Selected Analyzer Details */}
          {selectedAnalyzer && (
            <div className="p-4 border rounded-lg bg-blue-50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-medium text-[#1A1A1A]">
                  {selectedAnalyzer.name}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedAnalyzer(null)}
                >
                  ×
                </Button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center p-2 bg-white rounded">
                  <div className="text-sm font-medium text-[#1A1A1A]">
                    {selectedAnalyzer.status}
                  </div>
                  <div className="text-xs text-[#71717A]">Status</div>
                </div>
                <div className="text-center p-2 bg-white rounded">
                  <div className="text-sm font-medium text-[#1A1A1A]">
                    {selectedAnalyzer.priority}
                  </div>
                  <div className="text-xs text-[#71717A]">Priority</div>
                </div>
                <div className="text-center p-2 bg-white rounded">
                  <div className="text-sm font-medium text-[#1A1A1A]">
                    {selectedAnalyzer.lastRun || 'Never'}
                  </div>
                  <div className="text-xs text-[#71717A]">Last Run</div>
                </div>
                <div className="text-center p-2 bg-white rounded">
                  <div className="text-sm font-medium text-[#DC2626]">
                    {selectedAnalyzer.issues || 0}
                  </div>
                  <div className="text-xs text-[#71717A]">Issues</div>
                </div>
              </div>
              
              <div className="mt-3 flex items-center gap-2">
                <Button size="sm" className="gap-1">
                  <Play className="h-3 w-3" />
                  Run Now
                </Button>
                <Button variant="outline" size="sm" className="gap-1">
                  <Eye className="h-3 w-3" />
                  View Details
                </Button>
                <Button variant="outline" size="sm" className="gap-1">
                  <Settings className="h-3 w-3" />
                  Configure
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Export as default for lazy loading
export default AnalyzerCategoryMap;