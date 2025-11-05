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
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Mock data for model evaluation points in 3D space
const modelEvaluationData = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    dimensions: {
      correctness: 94,
      security: 89,
      performance: 85,
      maintainability: 78,
      cost: 60,
      scalability: 88
    },
    overallScore: 82.3,
    evaluations: 247,
    successRate: 96.8,
    position: { x: 0.8, y: 0.9, z: 0.7 },
    color: '#00D9FF'
  },
  {
    id: 'claude-3',
    name: 'Claude-3-Sonnet',
    provider: 'Anthropic',
    dimensions: {
      correctness: 92,
      security: 91,
      performance: 88,
      maintainability: 82,
      cost: 70,
      scalability: 85
    },
    overallScore: 84.7,
    evaluations: 198,
    successRate: 94.2,
    position: { x: 0.7, y: 0.8, z: 0.9 },
    color: '#8B5CF6'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    dimensions: {
      correctness: 89,
      security: 85,
      performance: 92,
      maintainability: 75,
      cost: 80,
      scalability: 90
    },
    overallScore: 85.2,
    evaluations: 156,
    successRate: 91.7,
    position: { x: 0.9, y: 0.7, z: 0.8 },
    color: '#10B981'
  },
  {
    id: 'gpt-3.5',
    name: 'GPT-3.5-Turbo',
    provider: 'OpenAI',
    dimensions: {
      correctness: 87,
      security: 82,
      performance: 95,
      maintainability: 71,
      cost: 90,
      scalability: 83
    },
    overallScore: 84.7,
    evaluations: 312,
    successRate: 89.4,
    position: { x: 0.6, y: 0.8, z: 0.6 },
    color: '#F59E0B'
  },
  {
    id: 'llama-2',
    name: 'Llama-2-70B',
    provider: 'Meta',
    dimensions: {
      correctness: 85,
      security: 79,
      performance: 78,
      maintainability: 73,
      cost: 85,
      scalability: 77
    },
    overallScore: 79.5,
    evaluations: 89,
    successRate: 87.3,
    position: { x: 0.5, y: 0.6, z: 0.5 },
    color: '#EF4444'
  }
];

// Question routing flow data
const routingFlowData = {
  stages: [
    {
      id: 'input',
      title: 'Question Input',
      description: 'User submits code analysis question',
      position: { x: 50, y: 50 },
      type: 'input',
      metrics: { processed: 1247, success: 100 }
    },
    {
      id: 'analysis',
      title: 'Question Analysis',
      description: 'AI analyzes question complexity and requirements',
      position: { x: 200, y: 50 },
      type: 'process',
      metrics: { processed: 1247, success: 98.4 }
    },
    {
      id: 'routing',
      title: 'Smart Routing',
      description: 'Route to optimal model based on question type',
      position: { x: 350, y: 50 },
      type: 'decision',
      metrics: { processed: 1227, success: 94.2 }
    },
    {
      id: 'gpt4',
      title: 'GPT-4 Analysis',
      description: 'Complex reasoning and detailed analysis',
      position: { x: 500, y: 20 },
      type: 'model',
      metrics: { processed: 412, success: 96.8 }
    },
    {
      id: 'claude',
      title: 'Claude-3 Analysis',
      description: 'Security-focused and safety analysis',
      position: { x: 500, y: 80 },
      type: 'model',
      metrics: { processed: 387, success: 94.2 }
    },
    {
      id: 'gemini',
      title: 'Gemini Pro Analysis',
      description: 'Performance optimization insights',
      position: { x: 500, y: 140 },
      type: 'model',
      metrics: { processed: 428, success: 91.7 }
    },
    {
      id: 'synthesis',
      title: 'Result Synthesis',
      description: 'Combine and rank insights from multiple models',
      position: { x: 650, y: 80 },
      type: 'process',
      metrics: { processed: 1156, success: 97.8 }
    },
    {
      id: 'output',
      title: 'Final Output',
      description: 'Deliver comprehensive analysis to user',
      position: { x: 800, y: 80 },
      type: 'output',
      metrics: { processed: 1131, success: 99.1 }
    }
  ],
  connections: [
    { from: 'input', to: 'analysis', animated: true },
    { from: 'analysis', to: 'routing', animated: true },
    { from: 'routing', to: 'gpt4', animated: true, condition: 'Complex Logic' },
    { from: 'routing', to: 'claude', animated: true, condition: 'Security Focus' },
    { from: 'routing', to: 'gemini', animated: true, condition: 'Performance' },
    { from: 'gpt4', to: 'synthesis', animated: true },
    { from: 'claude', to: 'synthesis', animated: true },
    { from: 'gemini', to: 'synthesis', animated: true },
    { from: 'synthesis', to: 'output', animated: true }
  ]
};

// Component for 3D Model Visualization (Canvas-based)
function ModelEvaluation3D({ 
  data, 
  selectedModel, 
  onModelSelect, 
  viewMode, 
  showAxes,
  rotationSpeed 
}: {
  data: typeof modelEvaluationData;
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
      const { x, y, z } = model.position;
      
      // Simple 3D to 2D projection
      const rotatedX = x * Math.cos(currentRotation.y) - z * Math.sin(currentRotation.y);
      const rotatedZ = x * Math.sin(currentRotation.y) + z * Math.cos(currentRotation.y);
      const rotatedY = y * Math.cos(currentRotation.x) - rotatedZ * Math.sin(currentRotation.x);
      
      const screenX = centerX + rotatedX * baseRadius;
      const screenY = centerY - rotatedY * baseRadius;
      const depth = rotatedZ;
      
      // Calculate size based on depth and overall score
      const baseSize = 8 + (model.overallScore / 100) * 12;
      const size = baseSize * (1 + depth * 0.3) * zoom;
      
      // Draw model point
      ctx.beginPath();
      ctx.arc(screenX, screenY, size, 0, 2 * Math.PI);
      ctx.fillStyle = selectedModel === model.id ? model.color : model.color + '80';
      ctx.fill();
      
      if (selectedModel === model.id) {
        ctx.strokeStyle = model.color;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      
      // Draw model label
      ctx.fillStyle = selectedModel === model.id ? '#000' : '#666';
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(model.name, screenX, screenY - size - 10);
      
      // Draw score
      ctx.font = '10px Inter';
      ctx.fillText(`${model.overallScore}%`, screenX, screenY + size + 15);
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

    // Plot models (using correctness vs performance)
    data.forEach(model => {
      const x = margin + (model.dimensions.correctness / 100) * plotWidth;
      const y = height - margin - (model.dimensions.performance / 100) * plotHeight;
      const size = 8 + (model.overallScore / 100) * 8;

      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fillStyle = selectedModel === model.id ? model.color : model.color + '80';
      ctx.fill();
      
      if (selectedModel === model.id) {
        ctx.strokeStyle = model.color;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Label
      ctx.fillStyle = '#374151';
      ctx.font = '11px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(model.name, x, y - size - 8);
    });

    // Draw axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Correctness Score', width / 2, height - 20);
    
    ctx.save();
    ctx.translate(20, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Performance Score', 0, 0);
    ctx.restore();
  };

  const drawAxes = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number) => {
    const axes = [
      { name: 'Correctness', angle: 0, color: '#3B82F6' },
      { name: 'Security', angle: Math.PI / 3, color: '#8B5CF6' },
      { name: 'Performance', angle: 2 * Math.PI / 3, color: '#10B981' },
      { name: 'Maintainability', angle: Math.PI, color: '#F59E0B' },
      { name: 'Cost', angle: 4 * Math.PI / 3, color: '#EF4444' },
      { name: 'Scalability', angle: 5 * Math.PI / 3, color: '#06B6D4' }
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

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Simple hit detection for model points
    // In a real implementation, you'd need proper 3D hit testing
    let clickedModel = null;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const baseRadius = Math.min(rect.width, rect.height) * 0.3 * zoom;

    for (const model of data) {
      const rotatedX = model.position.x * Math.cos(rotation.y) - model.position.z * Math.sin(rotation.y);
      const rotatedY = model.position.y * Math.cos(rotation.x) - (model.position.x * Math.sin(rotation.y) + model.position.z * Math.cos(rotation.y)) * Math.sin(rotation.x);
      
      const screenX = centerX + rotatedX * baseRadius;
      const screenY = centerY - rotatedY * baseRadius;
      const size = 8 + (model.overallScore / 100) * 12;

      const distance = Math.sqrt((x - screenX) ** 2 + (y - screenY) ** 2);
      if (distance <= size) {
        clickedModel = model.id;
        break;
      }
    }

    onModelSelect(clickedModel === selectedModel ? null : clickedModel);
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
      {selectedModel && (
        <div className="absolute bottom-4 left-4 bg-card border rounded-lg p-4 max-w-xs">
          {(() => {
            const model = data.find(m => m.id === selectedModel);
            if (!model) return null;
            
            return (
              <div>
                <h4 className="font-medium">{model.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">{model.provider}</p>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>Overall Score:</span>
                    <span className="font-medium">{model.overallScore}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Evaluations:</span>
                    <span>{model.evaluations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span>{model.successRate}%</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}

// Component for Question Routing Flow
function QuestionRoutingFlow({ 
  data, 
  isAnimated, 
  selectedStage, 
  onStageSelect 
}: {
  data: typeof routingFlowData;
  isAnimated: boolean;
  selectedStage: string | null;
  onStageSelect: (stageId: string | null) => void;
}) {
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    if (!isAnimated) return;

    const interval = setInterval(() => {
      setAnimationProgress(prev => (prev + 1) % 100);
    }, 100);

    return () => clearInterval(interval);
  }, [isAnimated]);

  const getStageIcon = (type: string) => {
    switch (type) {
      case 'input': return <Target className="h-4 w-4" />;
      case 'process': return <Brain className="h-4 w-4" />;
      case 'decision': return <GitBranch className="h-4 w-4" />;
      case 'model': return <Zap className="h-4 w-4" />;
      case 'output': return <CheckCircle2 className="h-4 w-4" />;
      default: return <Settings className="h-4 w-4" />;
    }
  };

  const getStageColor = (type: string) => {
    switch (type) {
      case 'input': return 'bg-blue-500';
      case 'process': return 'bg-purple-500';
      case 'decision': return 'bg-yellow-500';
      case 'model': return 'bg-green-500';
      case 'output': return 'bg-indigo-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="relative w-full h-[600px] border rounded-lg p-6 overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <svg className="absolute inset-0 w-full h-full">
        {/* Draw connections */}
        {data.connections.map((connection, index) => {
          const fromStage = data.stages.find(s => s.id === connection.from);
          const toStage = data.stages.find(s => s.id === connection.to);
          
          if (!fromStage || !toStage) return null;

          const fromX = fromStage.position.x;
          const fromY = fromStage.position.y + 20;
          const toX = toStage.position.x;
          const toY = toStage.position.y + 20;

          return (
            <g key={`${connection.from}-${connection.to}`}>
              {/* Connection line */}
              <line
                x1={fromX}
                y1={fromY}
                x2={toX}
                y2={toY}
                stroke="#94a3b8"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              
              {/* Animated flow */}
              {connection.animated && isAnimated && (
                <circle
                  r="4"
                  fill="#3b82f6"
                  opacity="0.8"
                >
                  <animateMotion
                    dur="3s"
                    repeatCount="indefinite"
                    begin={`${index * 0.5}s`}
                  >
                    <mpath href={`#path-${index}`} />
                  </animateMotion>
                </circle>
              )}
              
              {/* Hidden path for animation */}
              <path
                id={`path-${index}`}
                d={`M ${fromX} ${fromY} L ${toX} ${toY}`}
                fill="none"
                stroke="none"
              />
              
              {/* Condition label */}
              {connection.condition && (
                <text
                  x={(fromX + toX) / 2}
                  y={(fromY + toY) / 2 - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#6b7280"
                  className="select-none"
                >
                  {connection.condition}
                </text>
              )}
            </g>
          );
        })}
        
        {/* Arrow marker definition */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#94a3b8"
            />
          </marker>
        </defs>
      </svg>

      {/* Stage nodes */}
      {data.stages.map((stage) => (
        <motion.div
          key={stage.id}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${
            selectedStage === stage.id ? 'z-10' : 'z-0'
          }`}
          style={{
            left: stage.position.x,
            top: stage.position.y
          }}
          onClick={() => onStageSelect(selectedStage === stage.id ? null : stage.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg
            ${getStageColor(stage.type)}
            ${selectedStage === stage.id ? 'ring-4 ring-blue-300' : ''}
          `}>
            {getStageIcon(stage.type)}
          </div>
          
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center min-w-max">
            <div className="font-medium text-sm">{stage.title}</div>
            <div className="text-xs text-muted-foreground max-w-32 leading-tight">
              {stage.description}
            </div>
            
            {/* Metrics */}
            <div className="text-xs mt-1 space-y-1">
              <div className="flex items-center justify-center gap-1">
                <span className="text-muted-foreground">Processed:</span>
                <span className="font-medium">{stage.metrics.processed}</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                <span className="text-muted-foreground">Success:</span>
                <span className="font-medium text-green-600">{stage.metrics.success}%</span>
              </div>
            </div>
          </div>
          
          {/* Success indicator */}
          <div className="absolute -top-1 -right-1">
            {stage.metrics.success > 95 ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : stage.metrics.success > 90 ? (
              <AlertCircle className="h-4 w-4 text-yellow-500" />
            ) : (
              <XCircle className="h-4 w-4 text-red-500" />
            )}
          </div>
        </motion.div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card border rounded-lg p-3">
        <h4 className="font-medium text-sm mb-2">Stage Types</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Input</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span>Process</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Decision</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Model</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
            <span>Output</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdvancedVisualizations() {
  const [activeTab, setActiveTab] = useState('3d-space');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [showAxes, setShowAxes] = useState(true);
  const [showAnimations, setShowAnimations] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [showGuide, setShowGuide] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Advanced Visualizations</h1>
          <p className="text-muted-foreground">
            3D evaluation spaces and intelligent routing visualizations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowGuide(true)}
          >
            <Info className="h-4 w-4 mr-2" />
            How to Read
          </Button>
          <Button
            variant="outline" 
            size="sm"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowExportModal(true)}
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
              3D Evaluation Space
            </TabsTrigger>
            <TabsTrigger value="routing-flow" className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              Question Routing Flow
            </TabsTrigger>
          </TabsList>

          <TabsContent value="3d-space" className="space-y-6">
            {/* Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Visualization Controls</CardTitle>
                <CardDescription>
                  Customize your 3D evaluation space view
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">View Mode</label>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={viewMode === '2d' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('2d')}
                      >
                        2D
                      </Button>
                      <Button
                        variant={viewMode === '3d' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('3d')}
                      >
                        3D
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Show Axes</label>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={showAxes}
                        onCheckedChange={setShowAxes}
                      />
                      {showAxes ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Animation</label>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={showAnimations}
                        onCheckedChange={setShowAnimations}
                      />
                      {showAnimations ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Rotation Speed</label>
                    <div className="space-y-1">
                      <input
                        type="range"
                        min="0"
                        max="3"
                        step="0.5"
                        value={rotationSpeed}
                        onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-xs text-muted-foreground text-center">
                        {rotationSpeed}x
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3D Visualization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-blue-600" />
                  Model Performance Space
                </CardTitle>
                <CardDescription>
                  Interactive {viewMode.toUpperCase()} visualization of model performance across 6 dimensions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ModelEvaluation3D
                  data={modelEvaluationData}
                  selectedModel={selectedModel}
                  onModelSelect={setSelectedModel}
                  viewMode={viewMode}
                  showAxes={showAxes}
                  rotationSpeed={showAnimations ? rotationSpeed : 0}
                />
              </CardContent>
            </Card>

            {/* Model Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Model Rankings</CardTitle>
                  <CardDescription>
                    Performance leaderboard by overall score
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {modelEvaluationData
                      .sort((a, b) => b.overallScore - a.overallScore)
                      .map((model, index) => (
                        <div
                          key={model.id}
                          className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                            selectedModel === model.id ? 'bg-accent border-primary' : 'hover:bg-accent/50'
                          }`}
                          onClick={() => setSelectedModel(selectedModel === model.id ? null : model.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium`} style={{ backgroundColor: model.color }}>
                              {index + 1}
                            </div>
                            <div>
                              <div className="font-medium">{model.name}</div>
                              <div className="text-sm text-muted-foreground">{model.provider}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{model.overallScore}%</div>
                            <div className="text-sm text-muted-foreground">{model.evaluations} evals</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Dimension Breakdown</CardTitle>
                  <CardDescription>
                    {selectedModel ? 
                      `Detailed scores for ${modelEvaluationData.find(m => m.id === selectedModel)?.name}` :
                      'Select a model to view detailed dimension scores'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedModel ? (
                    <div className="space-y-3">
                      {(() => {
                        const model = modelEvaluationData.find(m => m.id === selectedModel);
                        if (!model) return null;
                        
                        return Object.entries(model.dimensions).map(([dimension, score]) => (
                          <div key={dimension} className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="capitalize font-medium">{dimension}</span>
                              <span>{score}%</span>
                            </div>
                            <Progress value={score} className="h-2" />
                          </div>
                        ));
                      })()}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      Click on a model in the 3D space or rankings to view details
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="routing-flow" className="space-y-6">
            {/* Flow Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Flow Visualization Controls</CardTitle>
                <CardDescription>
                  Control the question routing flow animation and details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Animated Flow</label>
                    <Switch
                      checked={showAnimations}
                      onCheckedChange={setShowAnimations}
                    />
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedStage(null)}
                    disabled={!selectedStage}
                  >
                    Clear Selection
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Flow Diagram */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5 text-purple-600" />
                  Question Analysis & Routing Flow
                </CardTitle>
                <CardDescription>
                  Interactive flow showing how questions are analyzed and routed to optimal models
                </CardDescription>
              </CardHeader>
              <CardContent>
                <QuestionRoutingFlow
                  data={routingFlowData}
                  isAnimated={showAnimations}
                  selectedStage={selectedStage}
                  onStageSelect={setSelectedStage}
                />
              </CardContent>
            </Card>

            {/* Stage Details */}
            {selectedStage && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Stage Details</CardTitle>
                  <CardDescription>
                    Detailed information about the selected processing stage
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const stage = routingFlowData.stages.find(s => s.id === selectedStage);
                    if (!stage) return null;

                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">{stage.title}</h4>
                            <p className="text-sm text-muted-foreground">{stage.description}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <h5 className="font-medium">Performance Metrics</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm">Requests Processed:</span>
                                <Badge variant="outline">{stage.metrics.processed.toLocaleString()}</Badge>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm">Success Rate:</span>
                                <Badge 
                                  variant={stage.metrics.success > 95 ? "default" : stage.metrics.success > 90 ? "secondary" : "destructive"}
                                >
                                  {stage.metrics.success}%
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium mb-2">Stage Type</h5>
                            <Badge variant="outline" className="capitalize">
                              {stage.type}
                            </Badge>
                          </div>
                          
                          {stage.type === 'model' && (
                            <div>
                              <h5 className="font-medium mb-2">Specialization</h5>
                              <p className="text-sm text-muted-foreground">
                                {stage.id === 'gpt4' && 'Optimized for complex reasoning, mathematical problems, and detailed code analysis.'}
                                {stage.id === 'claude' && 'Specialized in security analysis, code safety, and ethical considerations.'}
                                {stage.id === 'gemini' && 'Focused on performance optimization, scalability insights, and efficiency improvements.'}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            )}

            {/* Flow Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                      <Target className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Questions</p>
                      <p className="text-2xl font-bold">1,247</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Success Rate</p>
                      <p className="text-2xl font-bold">94.7%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                      <Zap className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Response Time</p>
                      <p className="text-2xl font-bold">2.4s</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* How to Read Guide Modal */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-card border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">How to Read These Visualizations</h2>
                  <Button variant="ghost" size="sm" onClick={() => setShowGuide(false)}>
                    ×
                  </Button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-2">3D Evaluation Space</h3>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                      <li>Each sphere represents a different AI model</li>
                      <li>Sphere size indicates overall performance score</li>
                      <li>Position in 3D space represents performance across 6 dimensions</li>
                      <li>Colors distinguish different models and providers</li>
                      <li>Click and drag to rotate the view, scroll to zoom</li>
                      <li>Click on spheres to see detailed information</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Question Routing Flow</h3>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                      <li>Circles represent different processing stages</li>
                      <li>Colors indicate stage types (input, processing, models, output)</li>
                      <li>Animated dots show the flow of questions through the system</li>
                      <li>Success indicators show performance at each stage</li>
                      <li>Click on stages to see detailed metrics and information</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Performance Indicators</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span>Excellent (95%+)</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                          <span>Good (90-95%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <XCircle className="h-4 w-4 text-red-500" />
                          <span>Needs Attention (&lt;90%)</span>
                        </div>
                      </div>
                      <div className="text-muted-foreground">
                        Success rates are calculated based on successful completion of tasks without errors or significant issues.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        exportType="visualizations"
        title="Export Advanced Visualizations"
        description="Export 3D evaluation data and routing flow analytics"
      />
    </div>
  );
}

// Export as default for lazy loading
export default AdvancedVisualizations;