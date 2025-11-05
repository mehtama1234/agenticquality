import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  ThumbsUp, 
  ThumbsDown, 
  Eye, 
  Clock, 
  Target, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Play,
  Plus,
  Filter,
  Settings,
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  Brain,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Tag,
  BookOpen,
  Activity
} from 'lucide-react';

interface GuidelineItem {
  id: string;
  text: string;
  status: 'extracted' | 'categorized' | 'approved' | 'disputed' | 'needs_review';
  confidence: number;
  page: number;
  category?: string;
  businessImpact: string;
  aiReasoning: string;
  operationsNotes?: string;
  sourceQuote: string;
  extractionContext: string;
}

interface SimulationResult {
  id: string;
  title: string;
  industry: string;
  throughput: string;
  tptReasoning: string;
  consistencyScore: number;
  missingElements: string[];
  additionalConsiderations: string[];
}

export function OperationsGuidelineWorkflow() {
  const [activeTab, setActiveTab] = useState('quick-review');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [customCategory, setCustomCategory] = useState<string>('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [simulationResults, setSimulationResults] = useState<SimulationResult[]>([]);
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);

  // Mock data for guideline items
  const [guidelineItems, setGuidelineItems] = useState<GuidelineItem[]>([
    {
      id: '1',
      text: 'Must achieve 95% accuracy for medical image classification',
      status: 'extracted',
      confidence: 96,
      page: 3,
      category: 'Quality Requirements',
      businessImpact: 'Critical for regulatory compliance and patient safety',
      aiReasoning: 'Explicit accuracy threshold with specific metric (95%) and validation requirement',
      sourceQuote: 'All medical image classification systems must maintain a minimum accuracy rate of 95% as measured by expert radiologist validation against ground truth annotations.',
      extractionContext: 'Found in section 3.2 Quality Standards for Medical Imaging Systems'
    },
    {
      id: '2',
      text: 'Emergency radiology reports must be completed within 2 hours',
      status: 'needs_review',
      confidence: 89,
      page: 7,
      businessImpact: 'Directly impacts patient care timeline and emergency department flow',
      aiReasoning: 'Time-bound requirement with specific metric (2 hours) for emergency cases',
      sourceQuote: 'Emergency radiology reports shall be completed and reviewed within two (2) hours of image acquisition to ensure timely patient care decisions.',
      extractionContext: 'Section 4.1 Emergency Response Time Requirements'
    },
    {
      id: '3',
      text: 'Multi-annotator agreement threshold of 85% required for complex cases',
      status: 'categorized',
      confidence: 92,
      page: 12,
      category: 'Workflow Steps',
      businessImpact: 'Ensures quality control through consensus validation',
      aiReasoning: 'Consensus requirement with specific threshold for quality assurance',
      sourceQuote: 'Complex diagnostic cases requiring multi-annotator review must achieve at least 85% inter-annotator agreement before finalization.',
      extractionContext: 'Section 5.3 Multi-Annotator Consensus Requirements'
    },
    {
      id: '4',
      text: 'Audit trail must be maintained for all annotation changes',
      status: 'approved',
      confidence: 98,
      page: 15,
      category: 'Quality Requirements',
      businessImpact: 'Regulatory compliance and change tracking for quality assurance',
      aiReasoning: 'Compliance requirement for maintaining complete change history',
      operationsNotes: 'Approved - this aligns with our current audit system',
      sourceQuote: 'A complete audit trail documenting all annotation modifications, including timestamp, user identity, and reason for change, must be maintained for regulatory compliance.',
      extractionContext: 'Section 6.1 Audit and Compliance Requirements'
    },
    {
      id: '5',
      text: 'HIPAA-compliant data handling procedures must be followed',
      status: 'disputed',
      confidence: 85,
      page: 18,
      businessImpact: 'Legal compliance and patient privacy protection',
      aiReasoning: 'Regulatory compliance requirement for healthcare data',
      operationsNotes: 'Disputed - need clarification on specific implementation requirements',
      sourceQuote: 'All medical data handling procedures must comply with HIPAA regulations and institutional privacy policies.',
      extractionContext: 'Section 7.2 Data Privacy and Security'
    }
  ]);

  // Statistics for progress cards
  const stats = {
    total: guidelineItems.length,
    needsReview: guidelineItems.filter(item => item.status === 'needs_review').length,
    categorized: guidelineItems.filter(item => item.status === 'categorized').length,
    approved: guidelineItems.filter(item => item.status === 'approved').length,
    disputed: guidelineItems.filter(item => item.status === 'disputed').length
  };

  const quickCategories = [
    'Quality Requirements',
    'Workflow Steps',
    'Time & Throughput Requirements',
    'Edge Cases & Exceptions',
    'Annotation Specifications',
    'Success Metrics'
  ];

  const updateItemStatus = (id: string, status: GuidelineItem['status'], notes?: string) => {
    setGuidelineItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, status, operationsNotes: notes || item.operationsNotes }
          : item
      )
    );
  };

  const updateItemCategory = (id: string, category: string) => {
    setGuidelineItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, category, status: 'categorized' as const }
          : item
      )
    );
  };

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const runSimulation = async () => {
    setIsSimulationRunning(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockResults: SimulationResult[] = [
      {
        id: 'medical-imaging',
        title: 'Medical Imaging - Emergency Radiology',
        industry: 'Healthcare',
        throughput: '450 per day',
        tptReasoning: 'Based on 2-hour SLA and 95% accuracy requirement, estimated 450 scans/day with current staffing',
        consistencyScore: 87,
        missingElements: [
          'After-hours escalation procedures',
          'Quality audit frequency',
          'Pediatric-specific thresholds'
        ],
        additionalConsiderations: [
          'HIPAA compliance verification needed',
          'Integration with PACS system',
          'Backup radiologist availability'
        ]
      },
      {
        id: 'financial-processing',
        title: 'Financial Document Processing',
        industry: 'Finance',
        throughput: '15,000 per day',
        tptReasoning: 'Assuming similar accuracy requirements (95%) and standard invoice processing time (2-3 minutes average)',
        consistencyScore: 73,
        missingElements: [
          'Multi-currency handling',
          'Tax compliance rules',
          'Fraud detection criteria'
        ],
        additionalConsiderations: [
          'SOX compliance requirements',
          'Seasonal volume variations',
          'Integration with ERP systems'
        ]
      }
    ];
    
    setSimulationResults(mockResults);
    setIsSimulationRunning(false);
  };

  const getStatusColor = (status: GuidelineItem['status']) => {
    switch (status) {
      case 'approved': return 'text-success';
      case 'disputed': return 'text-destructive';
      case 'categorized': return 'text-info';
      case 'needs_review': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadgeClass = (status: GuidelineItem['status']) => {
    switch (status) {
      case 'approved': return 'status-completed';
      case 'disputed': return 'status-high-priority';
      case 'categorized': return 'bg-info-subtle text-info border-info';
      case 'needs_review': return 'bg-warning-subtle text-warning border-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-heading-section">Operations Manager: Guideline Review Workflow</h1>
        <p className="text-muted-foreground">
          Streamlined process for reviewing, categorizing, and validating extracted guideline elements
        </p>
      </div>

      {/* Progress Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="glass-morphism-card">
          <CardContent className="p-4 text-center">
            <div className="metric-large text-foreground">{stats.total}</div>
            <div className="text-caption">Total Extracted</div>
          </CardContent>
        </Card>
        
        <Card className="glass-morphism-card border-l-4 border-l-warning">
          <CardContent className="p-4 text-center">
            <div className="metric-large text-warning">{stats.needsReview}</div>
            <div className="text-caption">Needs Review</div>
          </CardContent>
        </Card>
        
        <Card className="glass-morphism-card border-l-4 border-l-info">
          <CardContent className="p-4 text-center">
            <div className="metric-large text-info">{stats.categorized}</div>
            <div className="text-caption">Categorized</div>
          </CardContent>
        </Card>
        
        <Card className="glass-morphism-card border-l-4 border-l-success">
          <CardContent className="p-4 text-center">
            <div className="metric-large text-success">{stats.approved}</div>
            <div className="text-caption">Approved</div>
          </CardContent>
        </Card>
        
        <Card className="glass-morphism-card border-l-4 border-l-destructive">
          <CardContent className="p-4 text-center">
            <div className="metric-large text-destructive">{stats.disputed}</div>
            <div className="text-caption">Disputed</div>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="quick-review" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Quick Review
          </TabsTrigger>
          <TabsTrigger value="categorize" className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Categorize
          </TabsTrigger>
          <TabsTrigger value="traceability" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Traceability
          </TabsTrigger>
          <TabsTrigger value="simulation" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Simulation
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Quick Review */}
        <TabsContent value="quick-review" className="space-y-4">
          <div className="space-y-4">
            {guidelineItems.map((item) => (
              <Card key={item.id} className="glass-morphism-card hover-sophisticated">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className={getStatusBadgeClass(item.status)}>
                        {item.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <Badge variant="outline">Page {item.page}</Badge>
                      <Badge variant="outline">{item.confidence}% confidence</Badge>
                      {item.category && (
                        <Badge className="bg-info-subtle text-info border-info">
                          {item.category}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <p className="font-medium text-lg">{item.text}</p>
                    
                    <div className="bg-info-ghost p-3 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 text-info" />
                        <span className="text-sm font-medium">Business Impact</span>
                      </div>
                      <p className="text-sm">{item.businessImpact}</p>
                    </div>

                    <div className="bg-insight-subtle p-3 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="w-4 h-4 text-insight" />
                        <span className="text-sm font-medium">AI Reasoning</span>
                      </div>
                      <p className="text-sm">{item.aiReasoning}</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-label">Operations Notes</label>
                      <Textarea 
                        placeholder="Add your operations notes here..."
                        defaultValue={item.operationsNotes || ''}
                        onChange={(e) => {
                          // Update notes in real-time
                          setGuidelineItems(items => 
                            items.map(i => 
                              i.id === item.id 
                                ? { ...i, operationsNotes: e.target.value }
                                : i
                            )
                          );
                        }}
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => updateItemStatus(item.id, 'approved', item.operationsNotes)}
                      >
                        <ThumbsUp className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button 
                        className="flex-1" 
                        variant="outline"
                        onClick={() => updateItemStatus(item.id, 'disputed', item.operationsNotes)}
                      >
                        <ThumbsDown className="w-4 h-4 mr-2" />
                        Dispute
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab 2: Categorize */}
        <TabsContent value="categorize" className="space-y-4">
          <div className="space-y-4">
            {guidelineItems.filter(item => !item.category || item.status === 'needs_review').map((item) => (
              <Card key={item.id} className="glass-morphism-card hover-sophisticated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    Uncategorized Item
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="font-medium">{item.text}</p>
                  
                  <div className="bg-muted/30 p-3 rounded-lg">
                    <div className="text-label mb-2">Source Quote</div>
                    <p className="text-sm text-muted-foreground">{item.sourceQuote}</p>
                  </div>

                  <div className="bg-insight-subtle p-3 rounded-lg">
                    <div className="text-label mb-2">AI Suggestion</div>
                    <p className="text-sm">{item.aiReasoning}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="text-label">Quick Categories</div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {quickCategories.map((category) => (
                        <Button
                          key={category}
                          variant="outline"
                          size="sm"
                          onClick={() => updateItemCategory(item.id, category)}
                          className="text-xs"
                        >
                          {category}
                        </Button>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Input
                        placeholder="Custom category..."
                        value={customCategory}
                        onChange={(e) => setCustomCategory(e.target.value)}
                        className="flex-1"
                      />
                      <Button
                        onClick={() => {
                          if (customCategory.trim()) {
                            updateItemCategory(item.id, customCategory.trim());
                            setCustomCategory('');
                          }
                        }}
                        disabled={!customCategory.trim()}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {guidelineItems.filter(item => !item.category || item.status === 'needs_review').length === 0 && (
              <Card className="glass-morphism-card">
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-success" />
                  <h3 className="text-lg font-medium mb-2">All Items Categorized</h3>
                  <p className="text-muted-foreground">Great work! All extracted items have been categorized.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Tab 3: Traceability */}
        <TabsContent value="traceability" className="space-y-4">
          <div className="space-y-4">
            {guidelineItems.map((item) => {
              const isExpanded = expandedItems.has(item.id);
              return (
                <Card key={item.id} className="glass-morphism-card hover-sophisticated">
                  <CardHeader className="cursor-pointer" onClick={() => toggleExpanded(item.id)}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusBadgeClass(item.status)}>
                          {item.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{item.confidence}% confidence</Badge>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                    <CardTitle className="text-lg">{item.text}</CardTitle>
                  </CardHeader>

                  {isExpanded && (
                    <CardContent className="space-y-4">
                      <div className="bg-muted/30 p-4 rounded-lg">
                        <div className="text-label mb-2 flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Source Quote
                        </div>
                        <p className="text-sm font-mono bg-background p-3 rounded border">
                          {item.sourceQuote}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {item.extractionContext}
                        </p>
                      </div>

                      <div className="bg-info-ghost p-4 rounded-lg">
                        <div className="text-label mb-2 flex items-center gap-2">
                          <Target className="w-4 h-4 text-info" />
                          Business Impact
                        </div>
                        <p className="text-sm">{item.businessImpact}</p>
                      </div>

                      <div className="bg-insight-subtle p-4 rounded-lg">
                        <div className="text-label mb-2 flex items-center gap-2">
                          <Brain className="w-4 h-4 text-insight" />
                          AI Reasoning
                        </div>
                        <p className="text-sm">{item.aiReasoning}</p>
                      </div>

                      {item.operationsNotes && (
                        <div className="bg-success-ghost p-4 rounded-lg">
                          <div className="text-label mb-2 flex items-center gap-2">
                            <Settings className="w-4 h-4 text-success" />
                            Operations Notes
                          </div>
                          <p className="text-sm">{item.operationsNotes}</p>
                        </div>
                      )}
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Tab 4: Simulation */}
        <TabsContent value="simulation" className="space-y-6">
          <div className="text-center space-y-4">
            <Button
              size="lg"
              onClick={runSimulation}
              disabled={isSimulationRunning || stats.approved === 0}
              className="button-primary-sophisticated"
            >
              {isSimulationRunning ? (
                <>
                  <div className="animate-spin w-5 h-5 mr-2 border-2 border-current border-t-transparent rounded-full" />
                  Running Simulation...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Run Production Simulation
                </>
              )}
            </Button>
            {stats.approved === 0 && (
              <p className="text-sm text-muted-foreground">
                Approve some items to enable simulation
              </p>
            )}
          </div>

          {simulationResults.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {simulationResults.map((result) => (
                <Card key={result.id} className="glass-morphism-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        {result.title}
                      </CardTitle>
                      <Badge variant="outline">{result.industry}</Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="metric-large text-primary">{result.throughput}</div>
                      <div className="text-caption">Estimated Throughput</div>
                    </div>

                    <div className="bg-muted/30 p-3 rounded-lg">
                      <div className="text-label mb-2">TPT Reasoning</div>
                      <p className="text-sm">{result.tptReasoning}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-label">Consistency Score</span>
                        <span className="font-medium">{result.consistencyScore}%</span>
                      </div>
                      <Progress value={result.consistencyScore} className="h-2" />
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <div>
                        <div className="text-label mb-2 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-warning" />
                          Missing Elements
                        </div>
                        <ul className="space-y-1">
                          {result.missingElements.map((element, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="w-1 h-1 bg-warning rounded-full" />
                              {element}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="text-label mb-2 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-info" />
                          Additional Considerations
                        </div>
                        <ul className="space-y-1">
                          {result.additionalConsiderations.map((consideration, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="w-1 h-1 bg-info rounded-full" />
                              {consideration}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}