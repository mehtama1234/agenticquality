import { useState, useCallback, useRef } from 'react';
import { useGuidelines } from '../../contexts/GuidelinesContext';
import {
  getClientProjects,
  getClientProject,
  toLegacySampleGuideline,
  generateExtractedSections,
  DEFAULT_PROJECT_ID,
  ClientProject
} from '../../data/clientDemoData';
import {
  FileText,
  Upload,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Brain,
  Shield,
  Zap,
  Target,
  Scan,
  Eye,
  Settings,
  Clock,
  BookOpen,
  Users,
  Database,
  Layers,
  BarChart3,
  MapPin,
  Tag,
  Filter,
  Search,
  Download,
  RefreshCw,
  Check,
  X,
  ChevronDown,
  Plus,
  Minus,
  Edit3,
  Save,
  Copy,
  ExternalLink,
  Info,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Slider } from '../ui/slider';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';

interface SampleGuideline {
  id: string;
  title: string;
  description: string;
  industry: string;
  complexity: 'Simple' | 'Medium' | 'Complex';
  expectedAgents: number;
  expectedSteps: number;
  estimatedTime: string;
  accuracy: string;
  isRealProject?: boolean;
  businessMetrics?: {
    timeReduction: string;
    costSavings: string;
    accuracyTarget: string;
    throughputIncrease: string;
    automationLevel: string;
  };
}

interface ExtractedSection {
  id: string;
  type: 'workflow' | 'quality' | 'agent' | 'requirement';
  title: string;
  content: string;
  sourcePage: number;
  confidence: number;
  validated: boolean;
  guidelineQuote?: string;
  rationale?: string;
}

interface ExtractionProgress {
  stage: 'upload' | 'parsing' | 'analyzing' | 'extracting' | 'validating' | 'complete';
  progress: number;
  currentStep: string;
  timeElapsed: number;
}

// Load sample guidelines from centralized data container
const sampleGuidelines: SampleGuideline[] = getClientProjects().map(toLegacySampleGuideline);

export function GuidelinesIntelligence() {
  const { setGuidelinesData, setCurrentStep } = useGuidelines();
  const [selectedSample, setSelectedSample] = useState<string>('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [extractionProgress, setExtractionProgress] = useState<ExtractionProgress>({
    stage: 'upload',
    progress: 0,
    currentStep: 'Ready to begin',
    timeElapsed: 0
  });
  const [extractedSections, setExtractedSections] = useState<ExtractedSection[]>([]);
  const [activeTab, setActiveTab] = useState('upload');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedSection, setSelectedSection] = useState<ExtractedSection | null>(null);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState<string>('');
  const [showValidationDialog, setShowValidationDialog] = useState(false);
  const [validationNotes, setValidationNotes] = useState<Record<string, string>>({});
  const [humanCorrections, setHumanCorrections] = useState<Record<string, number>>({});
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [extractionSettings, setExtractionSettings] = useState({
    confidenceThreshold: 0.8,
    includeMetadata: true,
    autoValidate: false,
    deepAnalysis: true
  });

  // Enhanced extraction simulation using centralized data
  const simulateExtraction = useCallback(async (sampleId: string) => {
    const sample = sampleGuidelines.find(g => g.id === sampleId)!;
    const clientProject = getClientProject(sampleId);
    const stages = ['upload', 'parsing', 'analyzing', 'extracting', 'validating', 'complete'] as const;

    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i];
      const progress = ((i + 1) / stages.length) * 100;

      setExtractionProgress({
        stage,
        progress,
        currentStep: getStageDescription(stage, sample),
        timeElapsed: (i + 1) * 2
      });

      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
    }

    // Generate extracted sections using centralized data
    const sections: ExtractedSection[] = clientProject ? generateExtractedSections(sampleId) : [];
    setExtractedSections(sections);

    // Generate final data structure using centralized client data
    const mockData = clientProject ? {
      documentName: clientProject.name,
      projectMetrics: clientProject.businessMetrics,
      workflowSteps: sections.filter(s => s.type === 'workflow').map((s, i) => ({
        id: s.id,
        title: s.title,
        description: s.content,
        sourcePage: s.sourcePage,
        confidence: s.confidence,
        validated: s.validated,
        duration: clientProject.workflow.steps[i]?.duration || 2,
        automationLevel: clientProject.workflow.steps[i]?.automationLevel || 80
      })),
      qualityRequirements: sections.filter(s => s.type === 'quality').map(s => ({
        id: s.id,
        type: 'business_critical' as const,
        requirement: s.title,
        value: s.content,
        priority: 'critical' as const,
        sourcePage: s.sourcePage,
        businessImpact: s.title.includes('Cost') ? clientProject.businessMetrics.costSavings :
                        s.title.includes('Capacity') ? clientProject.businessMetrics.throughputIncrease :
                        'Quality maintained'
      })),
      agentRequirements: sections.filter(s => s.type === 'agent').map(s => ({
        id: s.id,
        purpose: s.title,
        description: s.content,
        dataType: s.title.includes('Human') ? 'human_judgment' as const : 'automated_processing' as const,
        accuracy: s.title.includes('Human') ? '98%' : clientProject.workflow.accuracy,
        suggestedAgents: [s.title],
        customNeeded: s.title.includes('Coordinator'),
        sourcePage: s.sourcePage,
        agentType: s.title.includes('Human') ? 'human' : 'ai',
        specialization: s.title.includes('Electronics') ? 'electronics' :
                       s.title.includes('Compliance') ? 'compliance' :
                       s.title.includes('Quality') ? 'quality' :
                       s.title.includes('Medical') ? 'medical' : 'general'
      })),
      fromGuidelines: true,
      projectType: clientProject.isRealProject ? 'real_enterprise_deployment' : 'demo_project'
    } : {
      documentName: sample.title,
      workflowSteps: [],
      qualityRequirements: [],
      agentRequirements: [],
      fromGuidelines: true
    };

    setExtractedData(mockData);
    setActiveTab('extracted');
  }, []);

  const getStageDescription = (stage: ExtractionProgress['stage'], sample: SampleGuideline): string => {
    switch (stage) {
      case 'upload': return 'Processing document upload...';
      case 'parsing': return 'Parsing document structure and content...';
      case 'analyzing': return `Analyzing ${sample.industry.toLowerCase()} domain requirements...`;
      case 'extracting': return 'Extracting workflow steps and agent requirements...';
      case 'validating': return 'Validating extracted information for consistency...';
      case 'complete': return 'Extraction completed successfully!';
      default: return 'Processing...';
    }
  };

  const handleSampleSelect = (sampleId: string) => {
    setSelectedSample(sampleId);
    setIsExtracting(true);
    setActiveTab('processing');
    simulateExtraction(sampleId).finally(() => setIsExtracting(false));
  };

  const handleFileUpload = useCallback((file: File) => {
    setUploadedFile(file);
    setIsExtracting(true);
    setActiveTab('processing');

    // Simulate file processing with default project
    setTimeout(() => {
      simulateExtraction(DEFAULT_PROJECT_ID).finally(() => setIsExtracting(false));
    }, 1000);
  }, [simulateExtraction]);

  const handleProceedToAgents = () => {
    if (extractedData) {
      setGuidelinesData(extractedData);
      setCurrentStep('agents');
      // Navigate to agent generation page
      window.dispatchEvent(new CustomEvent('navigate', { detail: 'generate' }));
    }
  };

  const filteredSections = extractedSections.filter(section => {
    const matchesSearch = section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         section.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || section.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleSectionEdit = (sectionId: string, newContent: string, notes?: string) => {
    const originalSection = extractedSections.find(s => s.id === sectionId);
    const isHumanEdit = originalSection && originalSection.content !== newContent;

    setExtractedSections(prev => prev.map(section =>
      section.id === sectionId
        ? {
            ...section,
            content: newContent,
            validated: false,
            confidence: isHumanEdit ? Math.min(section.confidence + 0.1, 0.99) : section.confidence
          }
        : section
    ));

    if (notes) {
      setValidationNotes(prev => ({ ...prev, [sectionId]: notes }));
    }

    if (isHumanEdit) {
      setHumanCorrections(prev => ({ ...prev, [sectionId]: (prev[sectionId] || 0) + 1 }));
    }

    setEditingSection(null);
    setEditingContent('');
  };

  const handleSectionValidation = (sectionId: string, validated: boolean, notes?: string) => {
    setExtractedSections(prev => prev.map(section =>
      section.id === sectionId
        ? {
            ...section,
            validated,
            confidence: validated ? Math.min(section.confidence + 0.05, 0.99) : Math.max(section.confidence - 0.1, 0.5)
          }
        : section
    ));

    if (notes) {
      setValidationNotes(prev => ({ ...prev, [sectionId]: notes }));
    }
  };

  const startEditing = (section: ExtractedSection) => {
    setEditingSection(section.id);
    setEditingContent(section.content);
  };

  const cancelEditing = () => {
    setEditingSection(null);
    setEditingContent('');
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-50 to-blue-50/30 dark:from-slate-900 dark:to-blue-950/20">
      {/* Enhanced Header with Status */}
      <div className="p-6 border-b border-border bg-card/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white">
                <Brain className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Guidelines Intelligence
                </h1>
                <p className="text-muted-foreground mt-1">
                  Advanced AI-powered extraction of workflows, requirements, and agent specifications
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                <Zap className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
              {selectedSample && (
                <Badge className={sampleGuidelines.find(g => g.id === selectedSample)?.isRealProject ? "bg-purple-600" : "bg-green-600"}>
                  {sampleGuidelines.find(g => g.id === selectedSample)?.isRealProject ?
                    '🏆 Real Enterprise Project' :
                    `${sampleGuidelines.find(g => g.id === selectedSample)?.industry} Ready`
                  }
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex w-full max-w-7xl mx-auto">

          {/* Left Panel - Upload & Sample Selection */}
          <div className="w-1/3 p-6 border-r border-border bg-card/50">
            <ScrollArea className="h-full">
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Upload className="h-5 w-5" />
                      Document Input
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* File Upload Area */}
                    <div
                      className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-all"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file);
                        }}
                      />
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm font-medium mb-1">Drop files here or click to browse</p>
                      <p className="text-xs text-muted-foreground">PDF, Word, TXT files supported</p>
                    </div>

                    {/* Upload Status */}
                    {uploadedFile && (
                      <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium truncate">{uploadedFile.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {(uploadedFile.size / 1024 / 1024).toFixed(1)}MB
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Sample Guidelines */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Client Projects
                      <Badge variant="secondary" className="ml-auto text-xs">Real Data Available</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {sampleGuidelines.map((sample) => (
                        <Card
                          key={sample.id}
                          className={`cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02] ${
                            selectedSample === sample.id
                              ? sample.isRealProject
                                ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/20 shadow-lg'
                                : 'border-blue-500 bg-blue-50 dark:bg-blue-950/20 shadow-md'
                              : sample.isRealProject
                              ? 'border-purple-200 hover:border-purple-400'
                              : 'hover:border-blue-300'
                          }`}
                          onClick={() => handleSampleSelect(sample.id)}
                        >
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <div className="flex items-start justify-between">
                                <h4 className="font-semibold text-sm leading-tight">
                                  {sample.isRealProject && '🏆 '}
                                  {sample.title}
                                </h4>
                                <div className="flex gap-1">
                                  {sample.isRealProject && (
                                    <Badge className="text-xs bg-purple-600 text-white">
                                      Real Data
                                    </Badge>
                                  )}
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      sample.complexity === 'Complex' ? 'border-red-300 text-red-700' :
                                      sample.complexity === 'Medium' ? 'border-yellow-300 text-yellow-700' :
                                      'border-green-300 text-green-700'
                                    }`}
                                  >
                                    {sample.complexity}
                                  </Badge>
                                </div>
                              </div>

                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {sample.description}
                                {sample.isRealProject && sample.businessMetrics && (
                                  <span className="block mt-1 text-purple-600 font-medium">
                                    • {sample.businessMetrics.automationLevel} • {sample.estimatedTime} workflow • {sample.expectedAgents} agents
                                  </span>
                                )}
                              </p>

                              <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    {sample.expectedAgents}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {sample.estimatedTime}
                                  </span>
                                </div>
                                <div className={`text-xs font-semibold ${
                                  sample.isRealProject ? 'text-purple-600' : 'text-green-600'
                                }`}>
                                  {sample.accuracy}
                                  {sample.isRealProject && ' (Real)'}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Extraction Settings */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      Extraction Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="confidence" className="text-sm">Confidence Threshold</Label>
                        <span className="text-xs text-muted-foreground">{extractionSettings.confidenceThreshold * 100}%</span>
                      </div>
                      <Slider
                        id="confidence"
                        min={0.5}
                        max={1}
                        step={0.05}
                        value={[extractionSettings.confidenceThreshold]}
                        onValueChange={([value]) =>
                          setExtractionSettings(prev => ({ ...prev, confidenceThreshold: value }))
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="metadata" className="text-sm">Include Metadata</Label>
                        <Switch
                          id="metadata"
                          checked={extractionSettings.includeMetadata}
                          onCheckedChange={(checked) =>
                            setExtractionSettings(prev => ({ ...prev, includeMetadata: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="auto-validate" className="text-sm">Auto-validate</Label>
                        <Switch
                          id="auto-validate"
                          checked={extractionSettings.autoValidate}
                          onCheckedChange={(checked) =>
                            setExtractionSettings(prev => ({ ...prev, autoValidate: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="deep-analysis" className="text-sm">Deep Analysis</Label>
                        <Switch
                          id="deep-analysis"
                          checked={extractionSettings.deepAnalysis}
                          onCheckedChange={(checked) =>
                            setExtractionSettings(prev => ({ ...prev, deepAnalysis: checked }))
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>

          {/* Center Panel - Extracted Content with Tabs */}
          <div className="flex-1 flex flex-col">
            <div className="p-6 pb-4 bg-card/30">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-4">
                  <TabsTrigger value="upload" className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Select Project
                  </TabsTrigger>
                  <TabsTrigger value="processing" className="flex items-center gap-2" disabled={!isExtracting && extractedSections.length === 0}>
                    <Scan className="h-4 w-4" />
                    Processing
                  </TabsTrigger>
                  <TabsTrigger value="extracted" className="flex items-center gap-2" disabled={extractedSections.length === 0}>
                    <Eye className="h-4 w-4" />
                    Extracted ({extractedSections.length})
                  </TabsTrigger>
                  <TabsTrigger value="validation" className="flex items-center gap-2" disabled={extractedSections.length === 0}>
                    <CheckCircle className="h-4 w-4" />
                    Validation
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upload" className="flex-1 mt-0">
                  <Card className="h-full border-0 shadow-none bg-transparent">
                    <CardContent className="flex flex-col items-center justify-center h-full p-12 text-center">
                      <div className="p-6 bg-blue-100 dark:bg-blue-900 rounded-full mb-6">
                        <FileText className="h-12 w-12 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">Ready to Extract Intelligence</h3>
                      <p className="text-muted-foreground mb-6 max-w-md">
                        Select a client project or upload your guidelines document to begin AI-powered extraction
                        of workflows, requirements, and agent specifications.
                      </p>
                      <div className="flex gap-3">
                        <Button onClick={() => fileInputRef.current?.click()} className="bg-blue-600 hover:bg-blue-700">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Document
                        </Button>
                        <Button variant="outline" onClick={() => handleSampleSelect(DEFAULT_PROJECT_ID)}>
                          <Lightbulb className="h-4 w-4 mr-2" />
                          Try Real Project
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Rest of tabs remain the same... */}
                <TabsContent value="processing" className="flex-1 mt-0">
                  <Card className="h-full border-0 shadow-none bg-transparent">
                    <CardContent className="p-6 h-full">
                      {isExtracting ? (
                        <div className="flex flex-col items-center justify-center h-full">
                          <div className="w-full max-w-md space-y-6">
                            <div className="text-center">
                              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
                              </div>
                              <h3 className="text-xl font-semibold mb-2">Processing Guidelines</h3>
                              <p className="text-muted-foreground text-sm">{extractionProgress.currentStep}</p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="capitalize font-medium">{extractionProgress.stage}</span>
                                <span>{Math.round(extractionProgress.progress)}%</span>
                              </div>
                              <Progress value={extractionProgress.progress} className="h-2" />
                            </div>

                            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>Elapsed: {extractionProgress.timeElapsed}s</span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 text-xs">
                              {(['parsing', 'analyzing', 'extracting'] as const).map((stage, i) => (
                                <div key={stage} className={`text-center p-2 rounded-lg ${
                                  extractionProgress.stage === stage
                                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600'
                                    : extractionProgress.progress > ((i + 1) / 6) * 100
                                    ? 'bg-green-100 dark:bg-green-900 text-green-600'
                                    : 'bg-muted text-muted-foreground'
                                }`}>
                                  <div className="capitalize font-medium">{stage}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full">
                          <div className="p-6 bg-green-100 dark:bg-green-900 rounded-full mb-4">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                          </div>
                          <h3 className="text-xl font-semibold mb-2">Processing Complete</h3>
                          <p className="text-muted-foreground mb-4">Successfully extracted {extractedSections.length} sections</p>
                          <Button onClick={() => setActiveTab('extracted')}>
                            View Results
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Extracted and Validation tabs content similar to original but simplified... */}
                <TabsContent value="extracted" className="flex-1 mt-0">
                  <div className="h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search extracted content..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9"
                        />
                      </div>
                      <Select value={filterType} onValueChange={setFilterType}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="workflow">Workflow Steps</SelectItem>
                          <SelectItem value="quality">Quality Requirements</SelectItem>
                          <SelectItem value="agent">AI Agents</SelectItem>
                          <SelectItem value="requirement">Business Requirements</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <ScrollArea className="flex-1">
                      <div className="space-y-3">
                        {filteredSections.map((section) => (
                          <Card key={section.id} className="transition-all hover:shadow-md">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs capitalize">
                                    {section.type}
                                  </Badge>
                                  <h4 className="font-medium text-sm">{section.title}</h4>
                                </div>
                                <Badge
                                  variant={section.validated ? "default" : "secondary"}
                                  className="text-xs"
                                >
                                  {section.validated ? (
                                    <><Check className="h-3 w-3 mr-1" />Validated</>
                                  ) : (
                                    <><AlertCircle className="h-3 w-3 mr-1" />Pending</>
                                  )}
                                </Badge>
                              </div>

                              <p className="text-sm text-muted-foreground mb-3">
                                {section.content}
                              </p>

                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <div className="flex items-center gap-3">
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    Page {section.sourcePage}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <BarChart3 className="h-3 w-3" />
                                    {Math.round(section.confidence * 100)}% confidence
                                  </span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </TabsContent>

                <TabsContent value="validation" className="flex-1 mt-0">
                  <div className="h-full flex flex-col">
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-4 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">
                              {extractedSections.filter(s => s.type === 'workflow').length}
                            </div>
                            <div className="text-sm text-muted-foreground">Workflow Steps</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                              {extractedSections.filter(s => s.type === 'quality').length}
                            </div>
                            <div className="text-sm text-muted-foreground">Quality Requirements</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">
                              {extractedSections.filter(s => s.type === 'agent').length}
                            </div>
                            <div className="text-sm text-muted-foreground">AI Agents</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-orange-600">
                              {extractedSections.filter(s => s.type === 'requirement').length}
                            </div>
                            <div className="text-sm text-muted-foreground">Business Requirements</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {extractedData && (
                      <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
                        <CardContent className="p-6 text-center">
                          <div className="flex items-center justify-center mb-4">
                            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                          </div>
                          <h3 className="text-xl font-semibold mb-2">Extraction Complete!</h3>
                          <p className="text-muted-foreground mb-6">
                            Successfully extracted intelligence from {getClientProject(selectedSample)?.name || 'guidelines document'}.
                          </p>
                          <Button
                            onClick={handleProceedToAgents}
                            size="lg"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Brain className="h-5 w-5 mr-2" />
                            Proceed to Create Agents
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Right Panel - Actions & Details */}
          <div className="w-1/3 p-6 border-l border-border bg-card/50">
            <ScrollArea className="h-full">
              <div className="space-y-6">
                {/* Current Project Info */}
                {selectedSample && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Info className="h-5 w-5" />
                        Project Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {(() => {
                        const sample = sampleGuidelines.find(g => g.id === selectedSample);
                        const project = getClientProject(selectedSample);
                        return sample ? (
                          <div className="space-y-3">
                            <div>
                              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                Project Name
                              </Label>
                              <p className="text-sm font-medium">{sample.title}</p>
                              {sample.isRealProject && (
                                <Badge className="text-xs bg-purple-600 text-white mt-1">
                                  Real Enterprise Data
                                </Badge>
                              )}
                            </div>

                            {project?.businessMetrics && (
                              <div className="space-y-2">
                                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                  Business Impact
                                </Label>
                                <div className="text-xs space-y-1">
                                  <div className="flex justify-between">
                                    <span>Cost Savings:</span>
                                    <span className="font-medium text-purple-600">{project.businessMetrics.costSavings}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Time Reduction:</span>
                                    <span className="font-medium text-purple-600">{project.businessMetrics.timeReduction}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Automation:</span>
                                    <span className="font-medium text-purple-600">{project.businessMetrics.automationLevel}</span>
                                  </div>
                                </div>
                              </div>
                            )}

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                  Expected Time
                                </Label>
                                <p className="text-sm font-medium">{sample.estimatedTime}</p>
                              </div>
                              <div>
                                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                  Target Accuracy
                                </Label>
                                <p className="text-sm font-medium">{sample.accuracy}</p>
                              </div>
                            </div>
                          </div>
                        ) : null;
                      })()}
                    </CardContent>
                  </Card>
                )}

                {/* Quick Actions */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleSampleSelect(DEFAULT_PROJECT_ID)}
                      >
                        <Target className="h-4 w-4 mr-2" />
                        Try Real E-commerce Project
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                        disabled={extractedSections.length === 0}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Results
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                      >
                        <HelpCircle className="h-4 w-4 mr-2" />
                        Help & Documentation
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}