import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { 
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell
} from 'recharts';
import { 
  AlertTriangle,
  Shield,
  TrendingDown,
  TrendingUp,
  Database,
  Code,
  Server,
  Zap,
  Bug,
  Lock,
  Clock,
  DollarSign,
  Target,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  GitBranch,
  Settings,
  Eye,
  Download,
  Share,
  Gauge,
  Activity,
  Layers,
  BarChart3,
  PieChart
} from 'lucide-react';
import { useIsMobile } from '../ui/use-mobile';

// Business risk categories with real failure data
const riskCategories = [
  {
    category: 'Security Vulnerabilities',
    icon: Lock,
    riskLevel: 'Critical',
    failureRate: 8.2,
    businessImpact: 'Data breaches, compliance violations',
    color: '#EF4444',
    description: 'AI models generate unsafe code patterns that expose security vulnerabilities'
  },
  {
    category: 'Performance Issues',
    icon: Zap,
    riskLevel: 'High',
    failureRate: 15.6,
    businessImpact: 'User experience degradation, server costs',
    color: '#F59E0B',
    description: 'Models struggle with async patterns and resource optimization'
  },
  {
    category: 'Framework Compatibility',
    icon: Layers,
    riskLevel: 'Medium',
    failureRate: 22.1,
    businessImpact: 'Development delays, migration failures',
    color: '#F59E0B',
    description: 'Model outputs fail during framework updates and migrations'
  },
  {
    category: 'Type Safety',
    icon: Bug,
    riskLevel: 'Medium',
    failureRate: 12.4,
    businessImpact: 'Runtime errors, debugging overhead',
    color: '#F59E0B',
    description: 'TypeScript and type annotation errors in generated code'
  },
  {
    category: 'API Integration',
    icon: Database,
    riskLevel: 'Low',
    failureRate: 6.8,
    businessImpact: 'Service downtime, data inconsistency',
    color: '#22C55E',
    description: 'Incorrect API usage patterns and error handling'
  }
];

// Tech stack specific risks
const techStackRisks = [
  {
    stack: 'Django + PostgreSQL',
    riskScore: 78,
    criticalIssues: 12,
    commonFailures: [
      'SQL injection in ORM queries (GPT-4: 5% failure rate)',
      'Improper Django middleware ordering',
      'Memory leaks in template rendering'
    ],
    mitigations: ['Use parameterized queries', 'Follow Django security guidelines', 'Implement proper caching'],
    repos: ['django/django', 'encode/django-rest-framework'],
    trend: 'improving'
  },
  {
    stack: 'React + TypeScript',
    riskScore: 65,
    criticalIssues: 8,
    commonFailures: [
      'Type assertion bypassing safety (Claude: 12% failure rate)',
      'Incorrect useEffect dependencies',
      'Memory leaks in component lifecycle'
    ],
    mitigations: ['Strict TypeScript config', 'ESLint React hooks rules', 'React DevTools profiling'],
    repos: ['facebook/react', 'microsoft/TypeScript'],
    trend: 'stable'
  },
  {
    stack: 'Kubernetes + Docker',
    riskScore: 82,
    criticalIssues: 15,
    commonFailures: [
      'Insecure container configurations (GPT-4: 18% failure rate)',
      'Resource limit misconfigurations',
      'Network policy gaps'
    ],
    mitigations: ['Security scanning', 'Resource quotas', 'Network policies'],
    repos: ['kubernetes/kubernetes', 'docker/docker-ce'],
    trend: 'declining'
  },
  {
    stack: 'Node.js + Express',
    riskScore: 71,
    criticalIssues: 9,
    commonFailures: [
      'Async/await pattern errors (Claude: 15% failure rate)',
      'Middleware execution order issues',
      'Unhandled promise rejections'
    ],
    mitigations: ['Promise error handling', 'Middleware validation', 'Process monitoring'],
    repos: ['nodejs/node', 'expressjs/express'],
    trend: 'improving'
  },
  {
    stack: 'Python + Pandas',
    riskScore: 58,
    criticalIssues: 6,
    commonFailures: [
      'Memory inefficient operations (Gemini: 20% failure rate)',
      'Incorrect data type conversions',
      'Index alignment errors'
    ],
    mitigations: ['Chunked processing', 'Explicit dtypes', 'Index validation'],
    repos: ['pandas-dev/pandas', 'numpy/numpy'],
    trend: 'stable'
  }
];

// Failure rate trends over time
const failureTrends = [
  { month: 'Jan', gpt4: 8.5, claude: 12.1, gemini: 15.2, overall: 11.9 },
  { month: 'Feb', gpt4: 7.8, claude: 11.8, gemini: 14.9, overall: 11.5 },
  { month: 'Mar', gpt4: 7.2, claude: 11.2, gemini: 14.1, overall: 10.8 },
  { month: 'Apr', gpt4: 6.9, claude: 10.8, gemini: 13.6, overall: 10.4 },
  { month: 'May', gpt4: 6.5, claude: 10.3, gemini: 13.2, overall: 10.0 },
  { month: 'Jun', gpt4: 6.1, claude: 9.9, gemini: 12.8, overall: 9.6 }
];

// High-risk patterns with real examples
const highRiskPatterns = [
  {
    id: 1,
    title: 'SQL Injection in Generated Queries',
    model: 'GPT-4',
    failureRate: 5.2,
    severity: 'Critical',
    businessImpact: 'Data breaches, regulatory fines up to $50M',
    description: 'GPT-4 generates unsafe SQL concatenation 5.2% of the time when asked for database queries',
    example: {
      vulnerable: `# AI Generated - VULNERABLE
query = f"SELECT * FROM users WHERE id = {user_id}"
cursor.execute(query)`,
      secure: `# Secure Alternative
query = "SELECT * FROM users WHERE id = %s"
cursor.execute(query, (user_id,))`
    },
    realRepos: ['django/django', 'sqlalchemy/sqlalchemy'],
    mitigation: 'Always use parameterized queries and validate AI-generated database code',
    affectedFrameworks: ['Django ORM', 'SQLAlchemy', 'Prisma'],
    detectionRate: 89,
    instances: 1247
  },
  {
    id: 2,
    title: 'Async/Await Pattern Failures',
    model: 'Claude-3',
    failureRate: 15.3,
    severity: 'High',
    businessImpact: 'Application freezes, poor user experience',
    description: 'Claude struggles with complex async patterns, especially in error handling scenarios',
    example: {
      vulnerable: `# AI Generated - PROBLEMATIC
async def process_data(items):
    for item in items:
        result = await api_call(item)  # No error handling
        process_result(result)`,
      secure: `# Improved Version
async def process_data(items):
    for item in items:
        try:
            result = await api_call(item)
            process_result(result)
        except Exception as e:
            logger.error(f"Failed to process {item}: {e}")
            continue`
    },
    realRepos: ['microsoft/vscode', 'electron/electron'],
    mitigation: 'Add comprehensive error handling and timeout management to async code',
    affectedFrameworks: ['Node.js', 'FastAPI', 'Asyncio'],
    detectionRate: 76,
    instances: 892
  }
];

const getRiskColor = (level: string) => {
  switch (level.toLowerCase()) {
    case 'critical': return 'text-[#EF4444] bg-[#EF4444]/10';
    case 'high': return 'text-[#F59E0B] bg-[#F59E0B]/10';
    case 'medium': return 'text-[#F59E0B] bg-[#F59E0B]/10';
    case 'low': return 'text-[#22C55E] bg-[#22C55E]/10';
    default: return 'text-[#71717A] bg-[#71717A]/10';
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'improving': return <TrendingUp className="h-4 w-4 text-[#22C55E]" />;
    case 'declining': return <TrendingDown className="h-4 w-4 text-[#EF4444]" />;
    case 'stable': return <Target className="h-4 w-4 text-[#0066CC]" />;
    default: return <Target className="h-4 w-4 text-[#71717A]" />;
  }
};

const PatternIntelligenceCenter = () => {
  const [selectedRisk, setSelectedRisk] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedStack, setSelectedStack] = useState<string | null>(null);
  const isMobile = useIsMobile();

  // Calculate overall tech stack risk score
  const overallRiskScore = Math.round(
    techStackRisks.reduce((acc, stack) => acc + stack.riskScore, 0) / techStackRisks.length
  );

  const handleViewDetails = (riskId: number) => {
    setSelectedRisk(riskId);
  };

  const handleStackSelect = (stackName: string) => {
    setSelectedStack(selectedStack === stackName ? null : stackName);
  };

  return (
    <div className={`space-y-8 ${isMobile ? 'px-2' : ''}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-lg text-[#030213]">Where AI Models Break on Real Code</h1>
        <p className="text-sm text-[#71717A] max-w-4xl mx-auto">
          Analyze failure patterns from 50,000+ production deployments. Understand where AI-generated code 
          creates business risks and learn proven mitigation strategies.
        </p>
      </div>

      {/* Tech Stack Risk Score */}
      <Card className="border-2 border-[#EF4444]/20 bg-[#EF4444]/5">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-[#EF4444] text-[#ffffff]">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <div>
              <CardTitle className="text-lg text-[#030213]">Your Tech Stack Risk Score</CardTitle>
              <CardDescription className="text-sm text-[#71717A]">Based on AI model failure patterns in production environments</CardDescription>
            </div>
          </div>
          <div className="space-y-4">
            <div className="text-xl text-[#EF4444]">
              {overallRiskScore}
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-[#71717A]">
              <TrendingDown className="h-4 w-4 text-[#EF4444]" />
              <span>Higher risk indicates more frequent AI model failures</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg text-[#EF4444]">156</div>
                <div className="text-sm text-[#71717A]">Critical Issues Found</div>
              </div>
              <div>
                <div className="text-lg text-[#F59E0B]">12.4%</div>
                <div className="text-sm text-[#71717A]">Avg Failure Rate</div>
              </div>
              <div>
                <div className="text-lg text-[#0066CC]">2.3M</div>
                <div className="text-sm text-[#71717A]">Code Patterns Analyzed</div>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Risk Overview</TabsTrigger>
          <TabsTrigger value="patterns">High-Risk Patterns</TabsTrigger>
          <TabsTrigger value="mitigation">Mitigation Strategies</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Business Risk Categories */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#EF4444]" />
                <CardTitle className="text-lg text-[#030213]">Business Risk Categories</CardTitle>
                <Badge variant="secondary">Production Data</Badge>
              </div>
              <CardDescription className="text-sm text-[#71717A]">
                Risk assessment based on real failure patterns from production AI-generated code
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {riskCategories.map((category, index) => (
                  <div
                    key={category.category}
                    className="p-4 border border-[#71717A]/20 rounded-lg hover:bg-[#71717A]/5 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md" style={{ backgroundColor: `${category.color}20` }}>
                          <category.icon className="h-5 w-5" style={{ color: category.color }} />
                        </div>
                        <div>
                          <h3 className="text-base text-[#030213]">{category.category}</h3>
                          <p className="text-sm text-[#71717A]">{category.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getRiskColor(category.riskLevel)}>
                          {category.riskLevel}
                        </Badge>
                        <div className="text-sm text-[#71717A] mt-1">
                          {category.failureRate}% failure rate
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Failure Rate</span>
                        <span>{category.failureRate}%</span>
                      </div>
                      <Progress value={category.failureRate} className="h-2" />
                    </div>
                    
                    <div className="text-sm">
                      <span className="text-sm text-[#030213]">Business Impact:</span> {category.businessImpact}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Failure Rate Trends */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#0066CC]" />
                <CardTitle className="text-lg text-[#030213]">Failure Rate Trends</CardTitle>
                <Badge variant="secondary">6 Month Trend</Badge>
              </div>
              <CardDescription className="text-sm text-[#71717A]">
                AI model failure rates over time across different model families
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={failureTrends}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis label={{ value: 'Failure Rate (%)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #71717A',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="gpt4" 
                      stroke="#0066CC" 
                      name="GPT-4"
                      strokeWidth={2}
                      dot={{ fill: '#0066CC', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="claude" 
                      stroke="#22C55E" 
                      name="Claude-3"
                      strokeWidth={2}
                      dot={{ fill: '#22C55E', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="gemini" 
                      stroke="#F59E0B" 
                      name="Gemini Pro"
                      strokeWidth={2}
                      dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="overall" 
                      stroke="#71717A" 
                      name="Overall Average"
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      dot={{ fill: '#71717A', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack Analysis */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#0066CC]" />
                <CardTitle className="text-lg text-[#030213]">Tech Stack Risk Analysis</CardTitle>
                <Badge variant="secondary">Framework Specific</Badge>
              </div>
              <CardDescription className="text-sm text-[#71717A]">
                Detailed risk assessment for popular technology stacks and frameworks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {techStackRisks.map((stack) => (
                  <div 
                    key={stack.stack}
                    className={`p-4 border border-[#71717A]/20 rounded-lg cursor-pointer transition-all ${
                      selectedStack === stack.stack 
                        ? 'border-[#0066CC] bg-[#0066CC]/5' 
                        : 'hover:bg-[#71717A]/5'
                    }`}
                    onClick={() => handleStackSelect(stack.stack)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-[#0066CC]/10">
                          <Server className="h-5 w-5 text-[#0066CC]" />
                        </div>
                        <div>
                          <h3 className="text-base text-[#030213]">{stack.stack}</h3>
                          <div className="flex items-center gap-2 text-sm text-[#71717A]">
                            {getTrendIcon(stack.trend)}
                            <span>Risk trend: {stack.trend}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg text-[#EF4444]">{stack.riskScore}</div>
                        <div className="text-sm text-[#71717A]">Risk Score</div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <Progress value={stack.riskScore} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span>{stack.criticalIssues} critical issues</span>
                      <div className="flex gap-1">
                        {stack.repos.map((repo) => (
                          <Badge key={repo} variant="outline" className="text-xs">
                            {repo}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {selectedStack === stack.stack && (
                      <div className="mt-4 pt-4 border-t border-[#71717A]/20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-sm text-[#EF4444] mb-2">Common Failures</h4>
                            <ul className="space-y-1">
                              {stack.commonFailures.map((failure, idx) => (
                                <li key={idx} className="text-sm flex items-start gap-2">
                                  <XCircle className="h-3 w-3 text-[#EF4444] mt-0.5 flex-shrink-0" />
                                  {failure}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm text-[#22C55E] mb-2">Mitigations</h4>
                            <ul className="space-y-1">
                              {stack.mitigations.map((mitigation, idx) => (
                                <li key={idx} className="text-sm flex items-start gap-2">
                                  <CheckCircle2 className="h-3 w-3 text-[#22C55E] mt-0.5 flex-shrink-0" />
                                  {mitigation}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <div className="grid gap-6">
            {highRiskPatterns.map((pattern, index) => (
              <Card key={pattern.id} className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-lg text-[#030213]">{pattern.title}</h2>
                      <Badge className={getRiskColor(pattern.severity)}>
                        {pattern.severity}
                      </Badge>
                      <Badge variant="outline">
                        {pattern.model}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#71717A] mb-3">{pattern.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4 text-[#EF4444]" />
                        <span className="text-sm text-[#030213]">{pattern.failureRate}% failure rate</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bug className="h-4 w-4 text-[#F59E0B]" />
                        <span>{pattern.instances} instances found</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4 text-[#0066CC]" />
                        <span>{pattern.detectionRate}% detection rate</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={() => handleViewDetails(pattern.id)}
                    variant="outline"
                    className="gap-2"
                  >
                    <FileText className="h-4 w-4" />
                    View Details
                  </Button>
                </div>
                
                <div className="mb-6">
                  <div className="p-4 bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-lg mb-3">
                    <h4 className="text-sm text-[#EF4444] mb-2">Business Impact</h4>
                    <p className="text-sm">{pattern.businessImpact}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="text-sm text-[#EF4444] mb-2">Vulnerable Code</h4>
                    <pre className="text-xs bg-[#EF4444]/10 p-3 rounded border overflow-x-auto">
                      <code>{pattern.example.vulnerable}</code>
                    </pre>
                  </div>
                  <div>
                    <h4 className="text-sm text-[#22C55E] mb-2">Secure Alternative</h4>
                    <pre className="text-xs bg-[#22C55E]/10 p-3 rounded border overflow-x-auto">
                      <code>{pattern.example.secure}</code>
                    </pre>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm text-[#030213] mb-2">Mitigation Strategy</h4>
                    <p className="text-sm text-[#71717A]">{pattern.mitigation}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-[#71717A]">Affected frameworks:</span>
                    {pattern.affectedFrameworks.map((framework) => (
                      <Badge key={framework} variant="outline" className="text-xs">
                        {framework}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mitigation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#030213]">Mitigation Strategies</CardTitle>
              <CardDescription className="text-sm text-[#71717A]">
                Proven strategies to reduce AI-generated code risks in production environments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 border border-[#22C55E]/20 rounded-lg bg-[#22C55E]/5">
                  <h3 className="text-base text-[#030213] mb-2">Code Review Process</h3>
                  <p className="text-sm text-[#71717A] mb-3">Implement systematic review of all AI-generated code before deployment.</p>
                  <ul className="space-y-1">
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#22C55E] mt-0.5 flex-shrink-0" />
                      Manual security review for critical paths
                    </li>
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#22C55E] mt-0.5 flex-shrink-0" />
                      Automated static analysis tools
                    </li>
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#22C55E] mt-0.5 flex-shrink-0" />
                      Peer review with AI-awareness training
                    </li>
                  </ul>
                </div>

                <div className="p-4 border border-[#0066CC]/20 rounded-lg bg-[#0066CC]/5">
                  <h3 className="text-base text-[#030213] mb-2">Testing Strategy</h3>
                  <p className="text-sm text-[#71717A] mb-3">Comprehensive testing approach for AI-generated code components.</p>
                  <ul className="space-y-1">
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#0066CC] mt-0.5 flex-shrink-0" />
                      Security-focused unit tests
                    </li>
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#0066CC] mt-0.5 flex-shrink-0" />
                      Integration testing with edge cases
                    </li>
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#0066CC] mt-0.5 flex-shrink-0" />
                      Performance benchmarking
                    </li>
                  </ul>
                </div>

                <div className="p-4 border border-[#F59E0B]/20 rounded-lg bg-[#F59E0B]/5">
                  <h3 className="text-base text-[#030213] mb-2">Monitoring & Detection</h3>
                  <p className="text-sm text-[#71717A] mb-3">Real-time monitoring for early detection of AI-generated code issues.</p>
                  <ul className="space-y-1">
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#F59E0B] mt-0.5 flex-shrink-0" />
                      Runtime error tracking
                    </li>
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#F59E0B] mt-0.5 flex-shrink-0" />
                      Performance metric monitoring
                    </li>
                    <li className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-3 w-3 text-[#F59E0B] mt-0.5 flex-shrink-0" />
                      Security anomaly detection
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Export as default for lazy loading
export default PatternIntelligenceCenter;