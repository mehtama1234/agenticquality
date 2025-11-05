import { useState, useRef, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { ExportModal } from '../common/ExportModal';
import {
  Box,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Info,
  Download,
  Layers,
  Globe,
  GitBranch,
  Target,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  ArrowDown,
  Zap,
  Brain,
  Settings,
  Eye,
  EyeOff,
  RefreshCw,
  Save,
  Share2,
  Filter,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import data hooks
import { useMetrics, useAIModelPerformance } from '../../src/data/hooks/useMetrics';
import { LoadingStates } from '../common/LoadingStates';

// Component for 3D Model Visualization (Canvas-based)
function ModelEvaluation3D({ 
  data, 
  selectedModel, 
  onModelSelect, 
  viewMode, 
  showAxes,
  rotationSpeed 
}: {
  data: any[];
  selectedModel: string | null;
  onModelSelect: (modelId: string | null) => void;
  viewMode: '2d' | '3d';
  showAxes: boolean;
  rotationSpeed: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    let currentRotation = rotation;
    let frameCount = 0;

    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (viewMode === '3d') {
        draw3DView(ctx, rect.width, rect.height, currentRotation);
      } else {
        draw2DView(ctx, rect.width, rect.height, currentRotation);
      }

      if (isAnimating) {
        currentRotation = {
          x: currentRotation.x,
          y: currentRotation.y + rotationSpeed * 0.01,
          z: currentRotation.z
        };
        // Only update state every 5 frames to reduce re-renders
        frameCount++;
        if (frameCount % 5 === 0) {
          setRotation({ ...currentRotation });
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [viewMode, zoom, selectedModel, showAxes, isAnimating, rotationSpeed]);

  const draw3DView = (ctx: CanvasRenderingContext2D, width: number, height: number, currentRotation: typeof rotation) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const baseRadius = Math.min(width, height) * 0.3 * zoom;

    // Draw axes if enabled
    if (showAxes) {
      drawAxes(ctx, centerX, centerY, baseRadius);
    }

    // Draw 3D evaluation space
    data.forEach((model, index) => {
      // Convert metrics to position coordinates
      const x = (model.score || model.accuracy || 50) / 100;
      const y = (model.reliability || model.issues ? (100 - model.issues/10) : 50) / 100;
      const z = (model.totalAnalyzed || 500) / 1000;
      
      // Simple 3D to 2D projection
      const rotatedX = x * Math.cos(currentRotation.y) - z * Math.sin(currentRotation.y);
      const rotatedZ = x * Math.sin(currentRotation.y) + z * Math.cos(currentRotation.y);
      const rotatedY = y * Math.cos(currentRotation.x) - rotatedZ * Math.sin(currentRotation.x);
      
      const screenX = centerX + rotatedX * baseRadius;
      const screenY = centerY - rotatedY * baseRadius;
      const depth = rotatedZ;
      
      // Calculate size based on depth and score
      const baseSize = 8 + ((model.score || 50) / 100) * 12;
      const size = baseSize * (1 + depth * 0.3) * zoom;
      
      // Draw model point
      ctx.beginPath();
      ctx.arc(screenX, screenY, size, 0, 2 * Math.PI);
      ctx.fillStyle = selectedModel === model.model ? (model.color || '#0066CC') : (model.color || '#0066CC') + '80';
      ctx.fill();
      
      if (selectedModel === model.model) {
        ctx.strokeStyle = model.color || '#0066CC';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      
      // Draw model label
      ctx.fillStyle = selectedModel === model.model ? '#000' : '#666';
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(model.model || model.name || 'Model', screenX, screenY - size - 10);
      
      // Draw score
      ctx.font = '10px Inter';
      ctx.fillText(`${model.score || 0}%`, screenX, screenY + size + 15);
    });
  };

  const draw2DView = (ctx: CanvasRenderingContext2D, width: number, height: number, currentRotation: typeof rotation) => {
    const margin = 60;
    const plotWidth = width - 2 * margin;
    const plotHeight = height - 2 * margin;

    // Draw axes
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(margin, height - margin);
    ctx.lineTo(width - margin, height - margin);
    ctx.stroke();

    // Draw grid
    for (let i = 1; i < 10; i++) {
      const x = margin + (plotWidth / 10) * i;
      const y = margin + (plotHeight / 10) * i;
      
      ctx.strokeStyle = '#f3f4f6';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x, margin);
      ctx.lineTo(x, height - margin);
      ctx.moveTo(margin, y);
      ctx.lineTo(width - margin, y);
      ctx.stroke();
    }

    // Plot models (using score vs reliability)
    data.forEach(model => {
      const x = margin + ((model.score || 50) / 100) * plotWidth;
      const y = height - margin - ((model.reliability || model.accuracy || 50) / 100) * plotHeight;
      const size = 8 + ((model.score || 50) / 100) * 8;

      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fillStyle = selectedModel === model.model ? (model.color || '#0066CC') : (model.color || '#0066CC') + '80';
      ctx.fill();
      
      if (selectedModel === model.model) {
        ctx.strokeStyle = model.color || '#0066CC';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Label
      ctx.fillStyle = '#374151';
      ctx.font = '11px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(model.model || model.name || 'Model', x, y - size - 8);
    });

    // Draw axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Model Score', width / 2, height - 20);
    
    ctx.save();
    ctx.translate(20, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Reliability Score', 0, 0);
    ctx.restore();
  };

  const drawAxes = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number) => {
    const axes = [
      { name: 'Score', angle: 0, color: '#3B82F6' },
      { name: 'Reliability', angle: Math.PI / 3, color: '#8B5CF6' },
      { name: 'Accuracy', angle: 2 * Math.PI / 3, color: '#10B981' },
      { name: 'Speed', angle: Math.PI, color: '#F59E0B' },
      { name: 'Issues', angle: 4 * Math.PI / 3, color: '#EF4444' },
      { name: 'Usage', angle: 5 * Math.PI / 3, color: '#06B6D4' }
    ];

    axes.forEach(axis => {
      const endX = centerX + Math.cos(axis.angle) * radius;
      const endY = centerY + Math.sin(axis.angle) * radius;

      // Draw axis line
      ctx.strokeStyle = axis.color + '40';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Draw axis label
      const labelX = centerX + Math.cos(axis.angle) * (radius + 20);
      const labelY = centerY + Math.sin(axis.angle) * (radius + 20);
      
      ctx.fillStyle = axis.color;
      ctx.font = '11px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(axis.name, labelX, labelY);
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsAnimating(false);
    setLastMouse({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastMouse.x;
    const deltaY = e.clientY - lastMouse.y;

    setRotation(prev => ({
      x: prev.x + deltaY * 0.01,
      y: prev.y + deltaX * 0.01,
      z: prev.z
    }));

    setLastMouse({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (isDragging) return;
    // For simplicity, just select the first model on click
    if (data.length > 0) {
      onModelSelect(selectedModel ? null : data[0].model);
    }
  };

  return (
    <div className="relative w-full h-[500px] border rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleCanvasClick}
      />
      
      {/* Controls overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setZoom(prev => Math.min(prev + 0.2, 3))}
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.5))}
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setRotation({ x: 0, y: 0, z: 0 });
            setZoom(1);
          }}
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIsAnimating(!isAnimating)}
        >
          {isAnimating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
      </div>

      {/* Model info overlay */}
      {selectedModel && (() => {
        const model = data.find(m => m.model === selectedModel);
        if (!model) return null;
        
        return (
          <div className="absolute bottom-4 left-4 bg-card border rounded-lg p-4 max-w-xs">
            <h4 className="font-medium">{model.model}</h4>
            <div className="space-y-1 text-xs mt-2">
              <div className="flex justify-between">
                <span>Score:</span>
                <span className="font-medium">{model.score || 0}%</span>
              </div>
              <div className="flex justify-between">
                <span>Issues:</span>
                <span>{model.issues || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>Analyzed:</span>
                <span>{model.totalAnalyzed || 0}</span>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export function AdvancedVisualizations() {
  // State management
  const [activeTab, setActiveTab] = useState('3d-space');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [showAxes, setShowAxes] = useState(true);
  const [showAnimations, setShowAnimations] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [showGuide, setShowGuide] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Data hooks
  const { 
    aiModels, 
    timeSeriesData, 
    loading, 
    error, 
    refetch 
  } = useMetrics();

  const {
    models: performanceModels,
    topPerformer,
    averageScore
  } = useAIModelPerformance('score');

  // Button handlers
  const handleRefreshData = () => {
    console.log('Refreshing visualization data...');
    refetch();
  };

  const handleExportChart = () => {
    console.log('Exporting chart data...');
    setShowExportModal(true);
  };

  const handleToggleView = (viewType: '2d' | '3d') => {
    console.log('Switching to view:', viewType);
    setViewMode(viewType);
  };

  const handleTimeRangeChange = (range: string) => {
    console.log('Changing time range to:', range);
    // TODO: Implement time filtering
  };

  const handleToggleAxes = () => {
    console.log('Toggling axes display');
    setShowAxes(!showAxes);
  };

  const handleToggleAnimations = () => {
    console.log('Toggling animations');
    setShowAnimations(!showAnimations);
  };

  const handleSpeedChange = (speed: number) => {
    console.log('Changing rotation speed to:', speed);
    setRotationSpeed(speed);
  };

  const handleShowGuide = () => {
    console.log('Opening visualization guide');
    setShowGuide(true);
  };

  const handleToggleFullscreen = () => {
    console.log('Toggling fullscreen mode');
    setIsFullscreen(!isFullscreen);
  };

  const handleFilterData = () => {
    console.log('Opening data filters');
    // TODO: Implement data filtering
  };

  const handleSaveView = () => {
    console.log('Saving current view configuration');
    // TODO: Implement view saving
  };

  const handleShareVisualization = () => {
    console.log('Sharing visualization');
    // TODO: Implement sharing functionality
  };

  // Loading and error states
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl">Advanced Visualizations</h1>
            <p className="text-sm text-muted-foreground">Loading visualization data...</p>
          </div>
        </div>
        <LoadingStates />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl">Advanced Visualizations</h1>
            <p className="text-sm text-destructive">{error}</p>
          </div>
          <Button onClick={handleRefreshData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl">Advanced Visualizations</h1>
          <p className="text-sm text-muted-foreground">
            3D evaluation spaces and performance analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefreshData}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShowGuide}
          >
            <Info className="h-4 w-4 mr-2" />
            How to Read
          </Button>
          <Button
            variant="outline" 
            size="sm"
            onClick={handleToggleFullscreen}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportChart}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-background p-6' : ''}`}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="3d-space" className="flex items-center gap-2">
              <Box className="h-4 w-4" />
              3D Model Space
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Performance Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="3d-space" className="space-y-6">
            {/* Controls */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-medium">Visualization Controls</h3>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleFilterData}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filter Data
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSaveView}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleShareVisualization}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm">View Mode</label>
                  <div className="flex gap-2">
                    <Button
                      variant={viewMode === '3d' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleToggleView('3d')}
                    >
                      3D View
                    </Button>
                    <Button
                      variant={viewMode === '2d' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleToggleView('2d')}
                    >
                      2D View
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Display Options</label>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={showAxes}
                        onCheckedChange={handleToggleAxes}
                      />
                      <span className="text-sm">Show Axes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={showAnimations}
                        onCheckedChange={handleToggleAnimations}
                      />
                      <span className="text-sm">Enable Animations</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Animation Speed</label>
                  <div className="flex gap-2">
                    <Button
                      variant={rotationSpeed === 0.5 ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleSpeedChange(0.5)}
                    >
                      Slow
                    </Button>
                    <Button
                      variant={rotationSpeed === 1 ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleSpeedChange(1)}
                    >
                      Normal
                    </Button>
                    <Button
                      variant={rotationSpeed === 2 ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleSpeedChange(2)}
                    >
                      Fast
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* 3D Visualization */}
            <Card className="p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  AI Model Performance Space
                </CardTitle>
                <CardDescription>
                  Interactive 3D visualization of model performance across multiple dimensions
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <ModelEvaluation3D
                  data={aiModels}
                  selectedModel={selectedModel}
                  onModelSelect={setSelectedModel}
                  viewMode={viewMode}
                  showAxes={showAxes}
                  rotationSpeed={showAnimations ? rotationSpeed : 0}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Performance Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium">Top Performer</span>
                </div>
                <p className="text-lg font-semibold">{topPerformer?.model || 'Loading...'}</p>
                <p className="text-sm text-muted-foreground">
                  {topPerformer?.score || 0}% score
                </p>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">Average Score</span>
                </div>
                <p className="text-lg font-semibold">{averageScore?.toFixed(1) || 0}%</p>
                <p className="text-sm text-muted-foreground">
                  Across {aiModels.length} models
                </p>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-500" />
                  <span className="text-sm font-medium">Total Analyzed</span>
                </div>
                <p className="text-lg font-semibold">
                  {aiModels.reduce((sum, m) => sum + (m.totalAnalyzed || 0), 0).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  Code samples
                </p>
              </Card>
            </div>

            {/* Time Range Controls */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-medium">Time Range Analysis</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTimeRangeChange('week')}
                  >
                    Last Week
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTimeRangeChange('month')}
                  >
                    Last Month
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTimeRangeChange('quarter')}
                  >
                    Last Quarter
                  </Button>
                </div>
              </div>
              
              <div className="h-64 border rounded-lg flex items-center justify-center bg-muted/20">
                <p className="text-muted-foreground">Time series chart will be rendered here</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          data={aiModels}
          filename="visualization-data"
        />
      )}

      {/* Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                How to Read Visualizations
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowGuide(false)}
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">3D Model Space</h4>
                  <p className="text-sm text-muted-foreground">
                    Each point represents an AI model positioned based on performance metrics. 
                    Larger points indicate higher scores. Click and drag to rotate the view.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Performance Analytics</h4>
                  <p className="text-sm text-muted-foreground">
                    Time-based analysis showing trends and patterns in model performance over time.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Controls</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Use zoom buttons to get closer to the data</li>
                    <li>• Toggle axes to better understand dimensions</li>
                    <li>• Adjust animation speed for better visualization</li>
                    <li>• Switch between 2D and 3D views for different perspectives</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}