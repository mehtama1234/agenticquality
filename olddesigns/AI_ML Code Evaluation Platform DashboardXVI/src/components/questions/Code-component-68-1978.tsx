import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Checkbox } from '../ui/checkbox';
import { Slider } from '../ui/slider';
import { ScrollArea } from '../ui/scroll-area';
import { 
  Search, 
  Filter, 
  StackOverflow, 
  Github, 
  BookOpen, 
  MessageSquare,
  User,
  UserCheck,
  Shield,
  Zap,
  Bug,
  TrendingUp,
  Clock,
  Brain,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Target,
  BarChart3,
  Users,
  Code,
  Database,
  Globe,
  Layers
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

// Mock data for real developer questions
const mockQuestions = [
  {
    id: 1,
    title: "React useEffect dependency array causing infinite re-renders",
    description: "I'm struggling with a React component that keeps re-rendering infinitely. The useEffect hook seems to be the culprit, but I can't figure out what's wrong with my dependency array...",
    source: "stackoverflow",
    sourceIcon: StackOverflow,
    url: "https://stackoverflow.com/questions/...",
    tags: ["React", "JavaScript", "Hooks"],
    difficulty: 6,
    persona: ["Junior Dev", "Frontend Dev"],
    category: "Bug Fixing",
    language: "JavaScript",
    framework: "React",
    votes: 23,
    answers: 5,
    views: 1245,
    posted: "2 hours ago",
    dimensions: {
      complexity: 7,
      debugging: 9,
      performance: 6,
      security: 3,
      architecture: 5,
      testing: 4
    },
    estimatedTime: "15-20 minutes",
    recommendedModels: ["Claude 3.5 Sonnet", "GPT-4"],
    fullContent: "I have a React component that fetches user data from an API. The problem is that it keeps making API calls infinitely. Here's my code:\n\nconst UserProfile = ({ userId }) => {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    const fetchUser = async () => {\n      setLoading(true);\n      const response = await fetch(`/api/users/${userId}`);\n      const userData = await response.json();\n      setUser(userData);\n      setLoading(false);\n    };\n    fetchUser();\n  }, [userId, fetchUser]);\n\n  if (loading) return <div>Loading...</div>;\n  return <div>{user?.name}</div>;\n};\n\nI think the issue is with the dependency array, but I'm not sure how to fix it."
  },
  {
    id: 2,
    title: "Optimizing SQL query performance with millions of records",
    description: "Our production database query is taking 45+ seconds to execute on a table with 50M records. We've tried indexing but still seeing poor performance...",
    source: "github",
    sourceIcon: Github,
    url: "https://github.com/company/repo/issues/...",
    tags: ["SQL", "PostgreSQL", "Performance"],
    difficulty: 8,
    persona: ["Senior Engineer", "DevOps"],
    category: "Performance",
    language: "SQL",
    framework: "PostgreSQL",
    votes: 18,
    answers: 3,
    views: 892,
    posted: "1 day ago",
    dimensions: {
      complexity: 8,
      debugging: 6,
      performance: 10,
      security: 5,
      architecture: 7,
      testing: 6
    },
    estimatedTime: "30-45 minutes",
    recommendedModels: ["Claude 3.5 Sonnet", "GPT-4 Turbo"],
    fullContent: "We have a PostgreSQL query that's becoming a bottleneck in our application:\n\nSELECT u.*, p.*, COUNT(o.id) as order_count\nFROM users u\nJOIN profiles p ON u.id = p.user_id\nLEFT JOIN orders o ON u.id = o.user_id\nWHERE u.created_at >= '2023-01-01'\nAND p.status = 'active'\nGROUP BY u.id, p.id\nORDER BY order_count DESC\nLIMIT 1000;\n\nThe users table has 50M records, profiles has 45M, and orders has 200M. We've added indexes on all foreign keys and the WHERE clause columns, but it's still slow."
  },
  {
    id: 3,
    title: "Docker container security vulnerabilities in production",
    description: "Security scan revealed multiple HIGH and CRITICAL vulnerabilities in our Docker images. Need guidance on secure container practices...",
    source: "docs",
    sourceIcon: BookOpen,
    url: "https://docs.docker.com/security/...",
    tags: ["Docker", "Security", "DevOps"],
    difficulty: 7,
    persona: ["DevOps", "Security Engineer"],
    category: "Security",
    language: "Dockerfile",
    framework: "Docker",
    votes: 31,
    answers: 8,
    views: 2156,
    posted: "3 hours ago",
    dimensions: {
      complexity: 7,
      debugging: 5,
      performance: 4,
      security: 10,
      architecture: 8,
      testing: 7
    },
    estimatedTime: "45-60 minutes",
    recommendedModels: ["Claude 3.5 Sonnet", "GPT-4"],
    fullContent: "Our security team ran a vulnerability scan on our production Docker images and found several issues:\n\n1. Base image contains outdated packages with known CVEs\n2. Running containers as root user\n3. Secrets being stored in environment variables\n4. No resource limits set\n5. Privileged containers in some cases\n\nWe need to implement a secure Docker strategy that doesn't break our CI/CD pipeline. What are the best practices for container security?"
  },
  {
    id: 4,
    title: "Microservices communication patterns and error handling",
    description: "Implementing resilient communication between 12 microservices. Looking for patterns to handle service failures gracefully...",
    source: "forum",
    sourceIcon: MessageSquare,
    url: "https://forum.example.com/...",
    tags: ["Microservices", "Architecture", "Node.js"],
    difficulty: 9,
    persona: ["Senior Engineer", "Architect"],
    category: "Architecture",
    language: "JavaScript",
    framework: "Node.js",
    votes: 42,
    answers: 12,
    views: 3421,
    posted: "5 hours ago",
    dimensions: {
      complexity: 9,
      debugging: 7,
      performance: 8,
      security: 6,
      architecture: 10,
      testing: 8
    },
    estimatedTime: "60+ minutes",
    recommendedModels: ["Claude 3.5 Sonnet", "GPT-4 Turbo"],
    fullContent: "We're building a microservices architecture with 12 services. Currently facing challenges with:\n\n1. Service discovery and load balancing\n2. Circuit breaker patterns for fault tolerance\n3. Distributed tracing and monitoring\n4. Data consistency across services\n5. API versioning and backwards compatibility\n\nWhat patterns and tools would you recommend for building a resilient microservices system?"
  },
  {
    id: 5,
    title: "Python async/await performance optimization",
    description: "AsyncIO application not scaling as expected. CPU utilization low but throughput poor with concurrent requests...",
    source: "stackoverflow",
    sourceIcon: StackOverflow,
    url: "https://stackoverflow.com/questions/...",
    tags: ["Python", "AsyncIO", "Performance"],
    difficulty: 7,
    persona: ["Backend Dev", "Senior Engineer"],
    category: "Performance",
    language: "Python",
    framework: "FastAPI",
    votes: 19,
    answers: 4,
    views: 1834,
    posted: "6 hours ago",
    dimensions: {
      complexity: 7,
      debugging: 8,
      performance: 9,
      security: 4,
      architecture: 6,
      testing: 5
    },
    estimatedTime: "25-35 minutes",
    recommendedModels: ["Claude 3.5 Sonnet", "GPT-4"],
    fullContent: "I have a FastAPI application using async/await for database operations, but it's not scaling well:\n\nasync def get_user_data(user_id: int):\n    async with database.transaction():\n        user = await User.get(user_id)\n        orders = await Order.filter(user_id=user_id)\n        preferences = await UserPreference.filter(user_id=user_id)\n        return {\"user\": user, \"orders\": orders, \"preferences\": preferences}\n\nWith 100 concurrent requests, response time degrades significantly. CPU usage is only 30%. What could be the bottleneck?"
  },
  {
    id: 6,
    title: "Kubernetes pod scheduling and resource management",
    description: "Pods not being scheduled optimally across nodes. Some nodes overloaded while others idle...",
    source: "github",
    sourceIcon: Github,
    url: "https://github.com/kubernetes/kubernetes/issues/...",
    tags: ["Kubernetes", "DevOps", "Resource Management"],
    difficulty: 8,
    persona: ["DevOps", "Platform Engineer"],
    category: "Infrastructure",
    language: "YAML",
    framework: "Kubernetes",
    votes: 27,
    answers: 6,
    views: 1567,
    posted: "1 day ago",
    dimensions: {
      complexity: 8,
      debugging: 7,
      performance: 8,
      security: 5,
      architecture: 9,
      testing: 6
    },
    estimatedTime: "40-50 minutes",
    recommendedModels: ["Claude 3.5 Sonnet", "GPT-4"],
    fullContent: "Our Kubernetes cluster has uneven pod distribution. Some nodes are running at 90% CPU while others are at 20%. Our pod specifications:\n\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-app\nspec:\n  replicas: 20\n  template:\n    spec:\n      containers:\n      - name: app\n        image: web-app:latest\n        resources:\n          requests:\n            memory: \"512Mi\"\n            cpu: \"250m\"\n          limits:\n            memory: \"1Gi\"\n            cpu: \"500m\"\n\nHow can we improve pod scheduling and resource utilization?"
  }
];

const personas = [
  { id: "junior", label: "Junior Dev", icon: User },
  { id: "senior", label: "Senior Engineer", icon: UserCheck },
  { id: "frontend", label: "Frontend Dev", icon: Globe },
  { id: "backend", label: "Backend Dev", icon: Database },
  { id: "fullstack", label: "Full Stack Dev", icon: Layers },
  { id: "devops", label: "DevOps", icon: Zap },
  { id: "security", label: "Security Engineer", icon: Shield },
  { id: "architect", label: "Architect", icon: Target }
];

const categories = [
  { id: "bug-fixing", label: "Bug Fixing", icon: Bug },
  { id: "performance", label: "Performance", icon: TrendingUp },
  { id: "security", label: "Security", icon: Shield },
  { id: "architecture", label: "Architecture", icon: Target },
  { id: "infrastructure", label: "Infrastructure", icon: Zap },
  { id: "testing", label: "Testing", icon: BarChart3 }
];

const sources = [
  { id: "stackoverflow", label: "Stack Overflow", icon: StackOverflow, color: "text-orange-500" },
  { id: "github", label: "GitHub Issues", icon: Github, color: "text-gray-800 dark:text-gray-200" },
  { id: "docs", label: "Documentation", icon: BookOpen, color: "text-blue-500" },
  { id: "forum", label: "Forums", icon: MessageSquare, color: "text-green-500" }
];

export default function RealWorldQuestionExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPersonas, setSelectedPersonas] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>(["stackoverflow", "github", "docs", "forum"]);
  const [difficultyRange, setDifficultyRange] = useState([1, 10]);
  const [selectedQuestion, setSelectedQuestion] = useState<typeof mockQuestions[0] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Filter questions based on current filters
  const filteredQuestions = mockQuestions.filter(question => {
    const matchesSearch = question.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         question.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         question.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesPersona = selectedPersonas.length === 0 || 
                          selectedPersonas.some(p => question.persona.includes(personas.find(persona => persona.id === p)?.label || ''));
    
    const matchesCategory = selectedCategories.length === 0 ||
                           selectedCategories.some(c => question.category === categories.find(cat => cat.id === c)?.label);
    
    const matchesSource = selectedSources.includes(question.source);
    
    const matchesDifficulty = question.difficulty >= difficultyRange[0] && question.difficulty <= difficultyRange[1];
    
    return matchesSearch && matchesPersona && matchesCategory && matchesSource && matchesDifficulty;
  });

  const handleGenerateSimilar = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  const getSourceIcon = (source: string) => {
    const sourceConfig = sources.find(s => s.id === source);
    const IconComponent = sourceConfig?.icon || MessageSquare;
    return <IconComponent className={`h-4 w-4 ${sourceConfig?.color || 'text-gray-500'}`} />;
  };

  const getDimensionalData = (dimensions: any) => [
    { subject: 'Complexity', value: dimensions.complexity, fullMark: 10 },
    { subject: 'Debugging', value: dimensions.debugging, fullMark: 10 },
    { subject: 'Performance', value: dimensions.performance, fullMark: 10 },
    { subject: 'Security', value: dimensions.security, fullMark: 10 },
    { subject: 'Architecture', value: dimensions.architecture, fullMark: 10 },
    { subject: 'Testing', value: dimensions.testing, fullMark: 10 }
  ];

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Left Sidebar - Filters */}
      <Card className="w-80 h-full">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Question Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <ScrollArea className="h-full">
            {/* Persona Filter */}
            <div className="space-y-3">
              <h3 className="font-medium text-sm">Developer Persona</h3>
              <div className="space-y-2">
                {personas.map(persona => {
                  const IconComponent = persona.icon;
                  return (
                    <div key={persona.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={persona.id}
                        checked={selectedPersonas.includes(persona.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedPersonas([...selectedPersonas, persona.id]);
                          } else {
                            setSelectedPersonas(selectedPersonas.filter(p => p !== persona.id));
                          }
                        }}
                      />
                      <label htmlFor={persona.id} className="text-sm flex items-center gap-2 cursor-pointer">
                        <IconComponent className="h-4 w-4" />
                        {persona.label}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator className="my-4" />

            {/* Category Filter */}
            <div className="space-y-3">
              <h3 className="font-medium text-sm">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => {
                  const IconComponent = category.icon;
                  return (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedCategories([...selectedCategories, category.id]);
                          } else {
                            setSelectedCategories(selectedCategories.filter(c => c !== category.id));
                          }
                        }}
                      />
                      <label htmlFor={category.id} className="text-sm flex items-center gap-2 cursor-pointer">
                        <IconComponent className="h-4 w-4" />
                        {category.label}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator className="my-4" />

            {/* Source Filter */}
            <div className="space-y-3">
              <h3 className="font-medium text-sm">Sources</h3>
              <div className="space-y-2">
                {sources.map(source => {
                  const IconComponent = source.icon;
                  return (
                    <div key={source.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={source.id}
                        checked={selectedSources.includes(source.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedSources([...selectedSources, source.id]);
                          } else {
                            setSelectedSources(selectedSources.filter(s => s !== source.id));
                          }
                        }}
                      />
                      <label htmlFor={source.id} className="text-sm flex items-center gap-2 cursor-pointer">
                        <IconComponent className={`h-4 w-4 ${source.color}`} />
                        {source.label}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator className="my-4" />

            {/* Difficulty Range */}
            <div className="space-y-3">
              <h3 className="font-medium text-sm">Difficulty Level</h3>
              <div className="px-2">
                <Slider
                  value={difficultyRange}
                  onValueChange={setDifficultyRange}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>{difficultyRange[0]}</span>
                  <span>{difficultyRange[1]}</span>
                </div>
              </div>
            </div>

            <Separator className="my-4" />

            {/* Generate Similar */}
            <Button 
              onClick={handleGenerateSimilar}
              disabled={isGenerating}
              className="w-full gap-2"
              variant="outline"
            >
              <Sparkles className="h-4 w-4" />
              {isGenerating ? "Generating..." : "Generate Similar Questions"}
            </Button>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Main Content - Questions Grid */}
      <div className="flex-1 space-y-6">
        {/* Header with Search */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Explore Real Developer Questions</h1>
            <Badge variant="secondary" className="text-sm">
              {filteredQuestions.length} questions found
            </Badge>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search questions, technologies, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </div>

        {/* Questions Grid */}
        <ScrollArea className="h-full">
          <div className="grid gap-4 pb-6">
            {filteredQuestions.map((question) => (
              <Card 
                key={question.id} 
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  selectedQuestion?.id === question.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedQuestion(question)}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getSourceIcon(question.source)}
                          <h3 className="font-medium line-clamp-2">{question.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {question.description}
                        </p>
                      </div>
                      <div className="text-right text-xs text-muted-foreground">
                        <div className="flex items-center gap-1 mb-1">
                          <Clock className="h-3 w-3" />
                          {question.posted}
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {question.votes} votes
                        </div>
                      </div>
                    </div>

                    {/* Tags and Difficulty */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {question.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        <Badge 
                          variant={question.difficulty >= 7 ? "destructive" : question.difficulty >= 4 ? "default" : "secondary"}
                          className="text-xs"
                        >
                          Level {question.difficulty}
                        </Badge>
                      </div>
                    </div>

                    {/* Mini Radar Chart and Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={getDimensionalData(question.dimensions)}>
                              <PolarGrid />
                              <PolarAngleAxis dataKey="subject" tick={false} />
                              <PolarRadiusAxis domain={[0, 10]} tick={false} />
                              <Radar
                                dataKey="value"
                                stroke="#0066CC"
                                fill="#0066CC"
                                fillOpacity={0.1}
                                strokeWidth={1}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {question.estimatedTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Brain className="h-3 w-3" />
                            {question.recommendedModels[0]}
                          </div>
                        </div>
                      </div>
                      <Button size="sm" className="gap-2">
                        <Target className="h-4 w-4" />
                        Evaluate This
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel - Question Details */}
      {selectedQuestion && (
        <Card className="w-96 h-full">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {getSourceIcon(selectedQuestion.source)}
                <CardTitle className="text-lg">Question Details</CardTitle>
              </div>
              <Button size="sm" variant="ghost" onClick={() => setSelectedQuestion(null)}>
                ✕
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <ScrollArea className="h-full">
              {/* Question Title */}
              <div className="space-y-2">
                <h3 className="font-medium">{selectedQuestion.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ExternalLink className="h-3 w-3" />
                  <a href={selectedQuestion.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    View original question
                  </a>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Full Question Content */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Full Question</h4>
                <div className="text-sm text-muted-foreground whitespace-pre-wrap bg-muted/30 p-3 rounded border">
                  {selectedQuestion.fullContent}
                </div>
              </div>

              <Separator className="my-4" />

              {/* 6D Dimensional Analysis */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  6D Dimensional Mapping
                </h4>
                <div className="w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={getDimensionalData(selectedQuestion.dimensions)}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" className="text-xs" />
                      <PolarRadiusAxis domain={[0, 10]} className="text-xs" />
                      <Radar
                        dataKey="value"
                        stroke="#0066CC"
                        fill="#0066CC"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(selectedQuestion.dimensions).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize">{key}:</span>
                      <span className="font-medium">{value}/10</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-4" />

              {/* Evaluation Details */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium">Evaluation Planning</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Time:</span>
                    <span className="font-medium">{selectedQuestion.estimatedTime}</span>
                  </div>
                  <div className="space-y-2">
                    <span className="text-sm text-muted-foreground">Recommended AI Models:</span>
                    <div className="space-y-1">
                      {selectedQuestion.recommendedModels.map(model => (
                        <Badge key={model} variant="outline" className="text-xs w-full justify-start">
                          <Brain className="h-3 w-3 mr-1" />
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Actions */}
              <div className="space-y-2">
                <Button className="w-full gap-2">
                  <Target className="h-4 w-4" />
                  Create Evaluation Plan
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Code className="h-4 w-4" />
                  Quick Test with AI
                </Button>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}