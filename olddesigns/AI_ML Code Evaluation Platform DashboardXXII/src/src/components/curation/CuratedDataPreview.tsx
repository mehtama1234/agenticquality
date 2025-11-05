import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Progress } from '../../../components/ui/progress';
import { 
  Eye,
  Download,
  Code,
  BarChart3,
  FileText,
  Star,
  Award,
  Target,
  Database,
  Filter,
  Zap,
  Shield,
  Tag,
  ExternalLink
} from 'lucide-react';

interface CuratedSample {
  id: string;
  code: string;
  language: string;
  type: string;
  source: string;
  qualityScore: number;
  metrics: {
    security: number;
    performance: number;
    maintainability: number;
    documentation: number;
  };
  tags: string[];
  patterns: string[];
  lineCount: number;
  complexity: number;
}

interface DatasetStats {
  totalSamples: number;
  avgQualityScore: number;
  languageDistribution: { [key: string]: number };
  typeDistribution: { [key: string]: number };
  sizeGB: number;
  uniquePatterns: number;
}

const mockCuratedSamples: CuratedSample[] = [
  {
    id: '1',
    code: `interface UserProfile {
  readonly id: string;
  name: string;
  email: string;
  preferences: UserPreferences;
}

class UserService {
  constructor(private readonly repository: UserRepository) {}
  
  async updateProfile(
    userId: string, 
    updates: Partial<UserProfile>
  ): Promise<UserProfile> {
    const user = await this.repository.findById(userId);
    if (!user) {
      throw new UserNotFoundError(userId);
    }
    
    return this.repository.update(userId, updates);
  }
}`,
    language: 'typescript',
    type: 'service-class',
    source: 'enterprise-app',
    qualityScore: 94,
    metrics: {
      security: 92,
      performance: 88,
      maintainability: 96,
      documentation: 90
    },
    tags: ['typescript', 'clean-architecture', 'error-handling', 'async'],
    patterns: ['dependency-injection', 'repository-pattern', 'error-handling'],
    lineCount: 18,
    complexity: 3
  },
  {
    id: '2',
    code: `const optimizedSearch = useMemo(() => {
  if (!searchTerm.trim()) return items;
  
  const lowercaseSearch = searchTerm.toLowerCase();
  return items.filter(item => 
    item.name.toLowerCase().includes(lowercaseSearch) ||
    item.tags.some(tag => 
      tag.toLowerCase().includes(lowercaseSearch)
    )
  );
}, [items, searchTerm]);

return (
  <div className="search-results">
    {optimizedSearch.map(item => (
      <SearchResultCard key={item.id} item={item} />
    ))}
  </div>
);`,
    language: 'jsx',
    type: 'react-component',
    source: 'ui-library',
    qualityScore: 89,
    metrics: {
      security: 85,
      performance: 95,
      maintainability: 88,
      documentation: 82
    },
    tags: ['react', 'performance', 'memoization', 'search'],
    patterns: ['memoization', 'array-filtering', 'react-hooks'],
    lineCount: 15,
    complexity: 4
  },
  {
    id: '3',
    code: `export class RateLimiter {
  private readonly requests = new Map<string, number[]>();
  
  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number
  ) {}
  
  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    const userRequests = this.requests.get(identifier) || [];
    const validRequests = userRequests.filter(time => time > windowStart);
    
    if (validRequests.length >= this.maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(identifier, validRequests);
    return true;
  }
}`,
    language: 'typescript',
    type: 'utility-class',
    source: 'security-lib',
    qualityScore: 91,
    metrics: {
      security: 96,
      performance: 90,
      maintainability: 89,
      documentation: 88
    },
    tags: ['security', 'rate-limiting', 'typescript', 'algorithm'],
    patterns: ['sliding-window', 'map-data-structure', 'security-pattern'],
    lineCount: 22,
    complexity: 5
  }
];

const mockDatasetStats: DatasetStats = {
  totalSamples: 12847,
  avgQualityScore: 87.3,
  languageDistribution: {
    'TypeScript': 35,
    'JavaScript': 28,
    'Python': 15,
    'Java': 12,
    'Go': 6,
    'Other': 4
  },
  typeDistribution: {
    'Components': 32,
    'Services': 24,
    'Utilities': 18,
    'Algorithms': 14,
    'Configs': 8,
    'Other': 4
  },
  sizeGB: 1.8,
  uniquePatterns: 347
};

function CodePreviewCard({ sample }: { sample: CuratedSample }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <Card className="border-[#E5E7EB] hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-xs">
              {sample.language}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {sample.type}
            </Badge>
            <span className="text-xs text-[#71717A]">{sample.lineCount} lines</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-sm font-medium text-[#1A1A1A]">{sample.qualityScore}%</div>
              <div className="text-xs text-[#71717A]">Quality</div>
            </div>
            <div className={`w-2 h-8 rounded ${
              sample.qualityScore >= 90 ? 'bg-[#22C55E]' :
              sample.qualityScore >= 80 ? 'bg-[#F59E0B]' :
              'bg-[#DC2626]'
            }`} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Code Preview */}
        <div className="mb-4">
          <div className="bg-[#F9FAFB] rounded-lg p-4 border relative">
            <pre className={`text-xs font-mono text-[#1A1A1A] overflow-x-auto ${
              !isExpanded ? 'max-h-32 overflow-hidden' : ''
            }`}>
              <code>{sample.code}</code>
            </pre>
            {!isExpanded && sample.code.split('\n').length > 8 && (
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F9FAFB] to-transparent" />
            )}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 text-xs"
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </Button>
        </div>

        {/* Quality Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {Object.entries(sample.metrics).map(([metric, score]) => (
            <div key={metric} className="flex items-center justify-between">
              <span className="text-xs text-[#71717A] capitalize">{metric}</span>
              <div className="flex items-center gap-2">
                <Progress value={score} className="w-16 h-1" />
                <span className="text-xs font-medium text-[#1A1A1A] w-8 text-right">
                  {score}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Tags and Patterns */}
        <div className="space-y-3">
          <div>
            <div className="text-xs text-[#71717A] mb-2">Tags</div>
            <div className="flex flex-wrap gap-1">
              {sample.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          
          <div>
            <div className="text-xs text-[#71717A] mb-2">Patterns</div>
            <div className="flex flex-wrap gap-1">
              {sample.patterns.map((pattern, index) => (
                <Badge key={index} className="text-xs bg-blue-50 text-[#0066CC] border-blue-200">
                  {pattern}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E5E7EB]">
          <span className="text-xs text-[#71717A]">
            Source: {sample.source}
          </span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1 text-xs">
              <Eye className="h-3 w-3" />
              View
            </Button>
            <Button variant="outline" size="sm" className="gap-1 text-xs">
              <ExternalLink className="h-3 w-3" />
              Source
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DatasetOverview({ stats }: { stats: DatasetStats }) {
  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">
              {stats.totalSamples.toLocaleString()}
            </div>
            <div className="text-xs text-[#71717A]">Total Samples</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#22C55E]">
              {stats.avgQualityScore}%
            </div>
            <div className="text-xs text-[#71717A]">Avg Quality</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#0066CC]">
              {stats.sizeGB} GB
            </div>
            <div className="text-xs text-[#71717A]">Dataset Size</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#F59E0B]">
              {stats.uniquePatterns}
            </div>
            <div className="text-xs text-[#71717A]">Unique Patterns</div>
          </CardContent>
        </Card>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-[#E5E7EB]">
          <CardHeader>
            <CardTitle className="text-base">Language Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(stats.languageDistribution).map(([language, percentage]) => (
                <div key={language} className="flex items-center justify-between">
                  <span className="text-sm text-[#1A1A1A]">{language}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={percentage} className="w-20 h-2" />
                    <span className="text-xs text-[#71717A] w-8 text-right">
                      {percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#E5E7EB]">
          <CardHeader>
            <CardTitle className="text-base">Code Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(stats.typeDistribution).map(([type, percentage]) => (
                <div key={type} className="flex items-center justify-between">
                  <span className="text-sm text-[#1A1A1A]">{type}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={percentage} className="w-20 h-2" />
                    <span className="text-xs text-[#71717A] w-8 text-right">
                      {percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function CuratedDataPreview({ samples }: { samples?: CuratedSample[] }) {
  const [selectedTab, setSelectedTab] = useState('samples');
  const [currentSamples] = useState(samples || mockCuratedSamples);

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Curated Training Data Preview
            </CardTitle>
            <CardDescription>
              High-quality code samples selected for LLM training
            </CardDescription>
          </div>
          <Button className="gap-2 bg-[#0066CC] text-white">
            <Download className="h-4 w-4" />
            Export Dataset
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="samples">Sample Code</TabsTrigger>
            <TabsTrigger value="overview">Dataset Overview</TabsTrigger>
          </TabsList>

          <TabsContent value="samples" className="space-y-6">
            <div className="grid gap-6">
              {currentSamples.map((sample) => (
                <CodePreviewCard key={sample.id} sample={sample} />
              ))}
            </div>
            
            <div className="text-center py-4">
              <Button variant="outline" className="gap-2">
                <Eye className="h-4 w-4" />
                Load More Samples
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="overview" className="space-y-6">
            <DatasetOverview stats={mockDatasetStats} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}