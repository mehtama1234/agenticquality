import { useState, useEffect } from 'react';
import {
  Layers,
  Image,
  FileText,
  Volume2,
  Video,
  Save,
  CheckCircle,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  Tag,
  Target,
  Eye,
  Zap,
  BarChart3,
  Clock,
  Users,
  AlertTriangle,
  Lightbulb,
  ChevronDown,
  Plus,
  X
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { Switch } from '../ui/switch';
import { Slider } from '../ui/slider';

interface AnnotationTask {
  id: string;
  projectId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'review';
  inputData: {
    modalities: Array<{
      type: 'text' | 'image' | 'audio' | 'video';
      content: string;
      metadata?: Record<string, any>;
    }>;
  };
  annotationProject: {
    name: string;
    annotationSchema: AnnotationSchema;
    fusionStrategy: 'early' | 'late' | 'hybrid';
    qualityThresholds: QualityThresholds;
  };
  qualityScore: number;
  annotations?: Record<string, any>;
}

interface AnnotationSchema {
  entities: Array<{
    type: string;
    properties: Array<{
      name: string;
      type: 'string' | 'number' | 'boolean' | 'array';
      required: boolean;
      options?: string[];
    }>;
  }>;
  relationships: Array<{
    type: string;
    sourceTypes: string[];
    targetTypes: string[];
    properties: Array<{
      name: string;
      type: 'string' | 'number' | 'boolean';
    }>;
  }>;
}

interface QualityThresholds {
  minAnnotations: number;
  interAnnotatorAgreement: number;
  confidenceThreshold: number;
}

interface MultiModalAnnotationInterfaceProps {
  projectId: string;
  taskId?: string;
}

export const MultiModalAnnotationInterface: React.FC<MultiModalAnnotationInterfaceProps> = ({
  projectId,
  taskId
}) => {
  const [currentTask, setCurrentTask] = useState<AnnotationTask | null>(null);
  const [annotationState, setAnnotationState] = useState<Record<string, any>>({});
  const [activeModality, setActiveModality] = useState<string>('text');
  const [fusionMode, setFusionMode] = useState<'individual' | 'fused'>('individual');
  const [selectedAnnotationType, setSelectedAnnotationType] = useState('');
  const [currentAnnotation, setCurrentAnnotation] = useState<any>({});
  const [qualityScore, setQualityScore] = useState(0.85);
  const [confidenceLevel, setConfidenceLevel] = useState(0.8);
  const [showReasoningPanel, setShowReasoningPanel] = useState(false);
  const [reasoningSteps, setReasoningSteps] = useState<string[]>([]);

  // Mock data
  useEffect(() => {
    const mockTask: AnnotationTask = {
      id: taskId || '1',
      projectId,
      status: 'in_progress',
      inputData: {
        modalities: [
          {
            type: 'text',
            content: 'Customer expressing frustration about delayed order delivery and requesting immediate refund.',
            metadata: { length: 95, sentiment: 'negative', urgency: 'high' }
          },
          {
            type: 'image',
            content: 'https://via.placeholder.com/400x300?text=Order+Screenshot',
            metadata: { format: 'PNG', size: '400x300', objects: ['screenshot', 'order_details'] }
          },
          {
            type: 'audio',
            content: 'customer_complaint_audio.wav',
            metadata: { duration: 45, volume: 0.7, emotion: 'frustrated' }
          }
        ]
      },
      annotationProject: {
        name: 'Customer Support Multi-Modal Analysis',
        fusionStrategy: 'hybrid',
        annotationSchema: {
          entities: [
            {
              type: 'Customer',
              properties: [
                { name: 'emotion', type: 'string', required: true, options: ['happy', 'neutral', 'frustrated', 'angry'] },
                { name: 'urgency', type: 'string', required: true, options: ['low', 'medium', 'high', 'critical'] },
                { name: 'satisfaction', type: 'number', required: false }
              ]
            },
            {
              type: 'Issue',
              properties: [
                { name: 'category', type: 'string', required: true, options: ['delivery', 'billing', 'product', 'service'] },
                { name: 'severity', type: 'string', required: true, options: ['low', 'medium', 'high', 'critical'] },
                { name: 'resolution_required', type: 'boolean', required: true }
              ]
            }
          ],
          relationships: [
            {
              type: 'REPORTS',
              sourceTypes: ['Customer'],
              targetTypes: ['Issue'],
              properties: [
                { name: 'confidence', type: 'number' },
                { name: 'timestamp', type: 'string' }
              ]
            }
          ]
        },
        qualityThresholds: {
          minAnnotations: 3,
          interAnnotatorAgreement: 0.8,
          confidenceThreshold: 0.75
        }
      },
      qualityScore: 0.92
    };
    setCurrentTask(mockTask);
    
    if (mockTask.inputData.modalities.length > 0) {
      setActiveModality(mockTask.inputData.modalities[0].type);
    }
  }, [projectId, taskId]);

  const getModalityIcon = (type: string) => {
    switch (type) {
      case 'text':
        return FileText;
      case 'image':
        return Image;
      case 'audio':
        return Volume2;
      case 'video':
        return Video;
      default:
        return FileText;
    }
  };

  const getQualityColor = (score: number) => {
    if (score >= 0.8) return 'bg-green-500/10 text-green-700';
    if (score >= 0.6) return 'bg-yellow-500/10 text-yellow-700';
    return 'bg-red-500/10 text-red-700';
  };

  const addAnnotation = (annotation: any) => {
    const modalityAnnotations = annotationState[activeModality] || [];
    setAnnotationState({
      ...annotationState,
      [activeModality]: [...modalityAnnotations, { ...annotation, id: Date.now().toString() }]
    });
    setCurrentAnnotation({});
  };

  const addReasoningStep = (step: string) => {
    setReasoningSteps([...reasoningSteps, step]);
  };

  const hasUnsavedChanges = () => {
    return Object.keys(annotationState).length > 0;
  };

  const isAnnotationComplete = () => {
    return qualityScore >= (currentTask?.annotationProject.qualityThresholds.confidenceThreshold || 0.75) &&
           Object.keys(annotationState).length >= 2;
  };

  if (!currentTask) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading annotation task...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-4 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3">
              <Tag className="h-6 w-6" />
              Multi-Modal Annotation
            </h1>
            <p className="text-muted-foreground">
              {currentTask.annotationProject.name}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Badge className={getQualityColor(currentTask.qualityScore)}>
                Quality: {(currentTask.qualityScore * 100).toFixed(1)}%
              </Badge>
              <Badge variant="outline">
                Task {currentTask.id}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Label htmlFor="fusion-mode">Fusion Mode:</Label>
              <Switch
                id="fusion-mode"
                checked={fusionMode === 'fused'}
                onCheckedChange={(checked) => setFusionMode(checked ? 'fused' : 'individual')}
              />
              <span className="text-sm text-muted-foreground">
                {fusionMode === 'fused' ? 'Fused View' : 'Individual'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-muted-foreground">Progress:</span>
            <span className="text-sm font-medium">
              {Object.keys(annotationState).length}/{currentTask.inputData.modalities.length} modalities annotated
            </span>
          </div>
          <Progress 
            value={(Object.keys(annotationState).length / currentTask.inputData.modalities.length) * 100} 
            className="w-full"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Input Display Area */}
        <div className="flex-1 flex flex-col">
          {/* Modality Tabs */}
          <div className="border-b border-border bg-card/30 backdrop-blur-sm">
            <div className="flex items-center gap-4 px-4 py-2">
              {currentTask.inputData.modalities.map(modality => {
                const IconComponent = getModalityIcon(modality.type);
                return (
                  <button
                    key={modality.type}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                      activeModality === modality.type
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                    onClick={() => setActiveModality(modality.type)}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span className="capitalize">{modality.type}</span>
                    {annotationState[modality.type] && (
                      <Badge variant="secondary" className="h-5 text-xs">
                        {annotationState[modality.type].length}
                      </Badge>
                    )}
                  </button>
                );
              })}
              
              <Separator orientation="vertical" className="h-6" />
              
              <button
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                  fusionMode === 'fused'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
                onClick={() => setFusionMode('fused')}
              >
                <Layers className="h-4 w-4" />
                <span>Fused View</span>
              </button>
            </div>
          </div>

          {/* Content Display */}
          <div className="flex-1 p-6">
            {fusionMode === 'individual' ? (
              <div className="h-full">
                {(() => {
                  const modality = currentTask.inputData.modalities.find(m => m.type === activeModality);
                  if (!modality) return null;

                  return (
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          {(() => {
                            const IconComponent = getModalityIcon(modality.type);
                            return <IconComponent className="h-5 w-5" />;
                          })()}
                          {modality.type.toUpperCase()} Content
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="h-full">
                        {modality.type === 'text' && (
                          <div className="space-y-4">
                            <div className="p-4 bg-muted rounded-lg">
                              <p className="text-sm leading-relaxed">{modality.content}</p>
                            </div>
                            {modality.metadata && (
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Metadata</h4>
                                <div className="flex flex-wrap gap-2">
                                  {Object.entries(modality.metadata).map(([key, value]) => (
                                    <Badge key={key} variant="outline" className="text-xs">
                                      {key}: {String(value)}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {modality.type === 'image' && (
                          <div className="space-y-4">
                            <div className="border rounded-lg overflow-hidden">
                              <img 
                                src={modality.content} 
                                alt="Annotation content"
                                className="w-full h-64 object-contain bg-muted"
                              />
                            </div>
                            {modality.metadata && (
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Image Details</h4>
                                <div className="flex flex-wrap gap-2">
                                  {Object.entries(modality.metadata).map(([key, value]) => (
                                    <Badge key={key} variant="outline" className="text-xs">
                                      {key}: {Array.isArray(value) ? value.join(', ') : String(value)}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {modality.type === 'audio' && (
                          <div className="space-y-4">
                            <div className="p-8 bg-muted rounded-lg text-center">
                              <Volume2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground">Audio file: {modality.content}</p>
                              <Button variant="outline" className="mt-4">
                                <Volume2 className="h-4 w-4 mr-2" />
                                Play Audio
                              </Button>
                            </div>
                            {modality.metadata && (
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Audio Properties</h4>
                                <div className="flex flex-wrap gap-2">
                                  {Object.entries(modality.metadata).map(([key, value]) => (
                                    <Badge key={key} variant="outline" className="text-xs">
                                      {key}: {String(value)}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Existing Annotations */}
                        {annotationState[activeModality] && annotationState[activeModality].length > 0 && (
                          <div className="mt-6 space-y-3">
                            <h4 className="font-medium text-sm">Current Annotations</h4>
                            <div className="space-y-2">
                              {annotationState[activeModality].map((annotation: any) => (
                                <div key={annotation.id} className="flex items-center justify-between p-2 bg-accent rounded-md">
                                  <div className="flex items-center gap-2">
                                    <Badge>{annotation.type}</Badge>
                                    <span className="text-sm">{annotation.label}</span>
                                  </div>
                                  <Button size="sm" variant="ghost">
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })()}
              </div>
            ) : (
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5" />
                    Fused Multi-Modal View
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Layers className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="font-semibold mb-2">Multi-Modal Fusion</h3>
                    <p className="text-muted-foreground mb-4">
                      View and annotate across all modalities simultaneously using {currentTask.annotationProject.fusionStrategy} fusion strategy
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Annotation Tools Panel */}
        <div className="w-80 border-l border-border bg-card/30 backdrop-blur-sm">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-6">
              {/* Annotation Schema */}
              <div>
                <h3 className="font-semibold mb-3">Annotation Schema</h3>
                <div className="space-y-3">
                  {currentTask.annotationProject.annotationSchema.entities.map(entity => (
                    <Card key={entity.type} className="p-3">
                      <div className="font-medium text-sm mb-2">{entity.type}</div>
                      <div className="space-y-1">
                        {entity.properties.map(property => (
                          <div key={property.name} className="text-xs text-muted-foreground">
                            {property.name} ({property.type})
                            {property.required && <span className="text-destructive">*</span>}
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Annotation Form */}
              <div>
                <h3 className="font-semibold mb-3">Add Annotation</h3>
                <div className="space-y-3">
                  <div>
                    <Label>Entity Type</Label>
                    <Select value={selectedAnnotationType} onValueChange={setSelectedAnnotationType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select entity type..." />
                      </SelectTrigger>
                      <SelectContent>
                        {currentTask.annotationProject.annotationSchema.entities.map(entity => (
                          <SelectItem key={entity.type} value={entity.type}>
                            {entity.type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedAnnotationType && (
                    <div className="space-y-3">
                      <div>
                        <Label>Label</Label>
                        <Input
                          value={currentAnnotation.label || ''}
                          onChange={(e) => setCurrentAnnotation({
                            ...currentAnnotation,
                            label: e.target.value
                          })}
                          placeholder="Enter annotation label..."
                        />
                      </div>

                      <div>
                        <Label>Confidence</Label>
                        <div className="px-2">
                          <Slider
                            value={[confidenceLevel * 100]}
                            onValueChange={(value) => setConfidenceLevel(value[0] / 100)}
                            max={100}
                            step={1}
                          />
                          <div className="text-xs text-muted-foreground mt-1">
                            {(confidenceLevel * 100).toFixed(1)}%
                          </div>
                        </div>
                      </div>

                      <Button 
                        onClick={() => addAnnotation({
                          type: selectedAnnotationType,
                          ...currentAnnotation,
                          confidence: confidenceLevel,
                          modality: activeModality
                        })}
                        disabled={!currentAnnotation.label}
                        className="w-full"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Annotation
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Quality Metrics */}
              <div>
                <h3 className="font-semibold mb-3">Quality Metrics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Completeness</span>
                    <Badge className={getQualityColor(0.8)}>80%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Consistency</span>
                    <Badge className={getQualityColor(0.92)}>92%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Inter-Annotator Agreement</span>
                    <Badge className={getQualityColor(0.76)}>76%</Badge>
                  </div>
                </div>
              </div>

              {/* Chain-of-Thought Reasoning */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Reasoning Assistant</h3>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowReasoningPanel(!showReasoningPanel)}
                  >
                    {showReasoningPanel ? <ChevronDown className="h-4 w-4" /> : <Lightbulb className="h-4 w-4" />}
                  </Button>
                </div>
                
                {showReasoningPanel && (
                  <Card className="p-3">
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-muted-foreground">AI Reasoning Steps:</div>
                      {reasoningSteps.map((step, index) => (
                        <div key={index} className="text-xs p-2 bg-muted rounded">
                          {index + 1}. {step}
                        </div>
                      ))}
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => addReasoningStep("Analyzed sentiment patterns across modalities")}
                        className="w-full"
                      >
                        <Zap className="h-3 w-3 mr-2" />
                        Generate Reasoning
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-4 border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous Task
            </Button>
            <Button variant="outline" size="sm">
              <ArrowRight className="h-4 w-4 mr-2" />
              Next Task
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline"
              disabled={!hasUnsavedChanges()}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button 
              disabled={!isAnnotationComplete()}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit for Review
            </Button>
            <Button variant="outline">
              <HelpCircle className="h-4 w-4 mr-2" />
              Request Help
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};