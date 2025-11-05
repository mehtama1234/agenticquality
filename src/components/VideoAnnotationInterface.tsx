import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Tag,
  Eye,
  EyeOff,
  Plus,
  X,
  Save,
  Download,
  Upload,
  RefreshCw,
  Target,
  Square,
  Circle,
  Polygon,
  Move,
  Trash2,
  Edit2,
  Check,
  Clock,
  User,
  Flag,
  Zap
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

// Types
interface BoundingBox {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
  color: string;
  visible: boolean;
  startTime: number;
  endTime: number;
  tags: string[];
  annotator: string;
  notes?: string;
  verified?: boolean;
}

interface VideoAnnotation {
  id: string;
  videoUrl: string;
  duration: number;
  boundingBoxes: BoundingBox[];
  metadata: {
    fileName: string;
    resolution: string;
    frameRate: number;
    format: string;
  };
}

interface AnnotationTool {
  type: 'rectangle' | 'circle' | 'polygon' | 'move';
  active: boolean;
}

const VideoAnnotationInterface: React.FC = () => {
  // Video refs and state
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Video controls state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  // Annotation state
  const [boundingBoxes, setBoundingBoxes] = useState<BoundingBox[]>([]);
  const [selectedBox, setSelectedBox] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawStart, setDrawStart] = useState({ x: 0, y: 0 });
  const [currentTool, setCurrentTool] = useState<AnnotationTool>({ type: 'rectangle', active: false });

  // UI state
  const [showAllTags, setShowAllTags] = useState(true);
  const [selectedLabel, setSelectedLabel] = useState('');
  const [confidence, setConfidence] = useState(0.8);
  const [notes, setNotes] = useState('');
  const [filterByTime, setFilterByTime] = useState(true);
  const [exportFormat, setExportFormat] = useState('json');

  // Sample video annotation data
  const [videoAnnotation] = useState<VideoAnnotation>({
    id: 'video-1',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 0,
    boundingBoxes: [
      {
        id: 'box-1',
        x: 100,
        y: 80,
        width: 150,
        height: 120,
        label: 'Person',
        confidence: 0.95,
        color: '#FF6B6B',
        visible: true,
        startTime: 2.5,
        endTime: 8.3,
        tags: ['human', 'walking', 'foreground'],
        annotator: 'AI Model',
        notes: 'Person walking across the frame',
        verified: true
      },
      {
        id: 'box-2',
        x: 320,
        y: 150,
        width: 80,
        height: 60,
        label: 'Vehicle',
        confidence: 0.87,
        color: '#4ECDC4',
        visible: true,
        startTime: 5.1,
        endTime: 12.8,
        tags: ['car', 'moving', 'background'],
        annotator: 'John Doe',
        notes: 'Blue sedan in background'
      },
      {
        id: 'box-3',
        x: 200,
        y: 250,
        width: 120,
        height: 90,
        label: 'Animal',
        confidence: 0.78,
        color: '#45B7D1',
        visible: true,
        startTime: 1.2,
        endTime: 15.6,
        tags: ['rabbit', 'main character'],
        annotator: 'AI Model',
        verified: false
      }
    ],
    metadata: {
      fileName: 'sample_video.mp4',
      resolution: '1920x1080',
      frameRate: 30,
      format: 'MP4'
    }
  });

  // Available labels and colors
  const availableLabels = [
    'Person', 'Vehicle', 'Animal', 'Object', 'Building', 'Tree', 'Sign', 'Other'
  ];

  const labelColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#FF9FF3', '#54A0FF', '#5F27CD'
  ];

  // Video event handlers
  const handlePlayPause = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (time: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (newVolume: number) => {
    if (!videoRef.current) return;
    videoRef.current.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.volume = volume;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  // Canvas drawing functions
  const drawBoundingBoxes = useCallback(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Get current visible boxes
    const visibleBoxes = boundingBoxes.filter(box => {
      if (!box.visible) return false;
      if (filterByTime) {
        return currentTime >= box.startTime && currentTime <= box.endTime;
      }
      return true;
    });

    // Draw bounding boxes
    visibleBoxes.forEach(box => {
      if (!box.visible) return;

      ctx.strokeStyle = box.color;
      ctx.fillStyle = box.color + '20'; // Add transparency
      ctx.lineWidth = selectedBox === box.id ? 3 : 2;

      // Draw box
      ctx.strokeRect(box.x, box.y, box.width, box.height);
      ctx.fillRect(box.x, box.y, box.width, box.height);

      // Draw label background
      const labelText = `${box.label} (${(box.confidence * 100).toFixed(0)}%)`;
      const textMetrics = ctx.measureText(labelText);
      const labelHeight = 20;

      ctx.fillStyle = box.color;
      ctx.fillRect(box.x, box.y - labelHeight, textMetrics.width + 10, labelHeight);

      // Draw label text
      ctx.fillStyle = 'white';
      ctx.font = '12px Arial';
      ctx.fillText(labelText, box.x + 5, box.y - 5);

      // Draw tags if enabled
      if (showAllTags && box.tags.length > 0) {
        const tagsText = box.tags.join(', ');
        const tagsY = box.y + box.height + 15;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(box.x, tagsY - 12, ctx.measureText(tagsText).width + 10, 16);

        ctx.fillStyle = 'white';
        ctx.font = '10px Arial';
        ctx.fillText(tagsText, box.x + 5, tagsY);
      }

      // Draw verification indicator
      if (box.verified) {
        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(box.x + box.width - 10, box.y + 10, 5, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = 'white';
        ctx.font = 'bold 8px Arial';
        ctx.fillText('✓', box.x + box.width - 13, box.y + 13);
      }
    });

    // Draw current drawing box
    if (isDrawing && currentTool.active) {
      ctx.strokeStyle = '#FFD93D';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);

      const width = Math.abs(drawStart.x - currentMousePos.x);
      const height = Math.abs(drawStart.y - currentMousePos.y);
      const x = Math.min(drawStart.x, currentMousePos.x);
      const y = Math.min(drawStart.y, currentMousePos.y);

      ctx.strokeRect(x, y, width, height);
      ctx.setLineDash([]);
    }
  }, [boundingBoxes, currentTime, filterByTime, showAllTags, selectedBox, isDrawing, currentTool.active]);

  // Mouse event handlers for drawing
  const [currentMousePos, setCurrentMousePos] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!currentTool.active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setDrawStart({ x, y });
    setIsDrawing(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCurrentMousePos({ x, y });
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentTool.active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const width = Math.abs(x - drawStart.x);
    const height = Math.abs(y - drawStart.y);

    // Only create box if it's large enough
    if (width > 10 && height > 10) {
      const newBox: BoundingBox = {
        id: `box-${Date.now()}`,
        x: Math.min(drawStart.x, x),
        y: Math.min(drawStart.y, y),
        width,
        height,
        label: selectedLabel || 'Object',
        confidence,
        color: labelColors[boundingBoxes.length % labelColors.length],
        visible: true,
        startTime: currentTime,
        endTime: currentTime + 5, // Default 5 second duration
        tags: [],
        annotator: 'Current User',
        notes
      };

      setBoundingBoxes([...boundingBoxes, newBox]);
      setNotes('');
    }

    setIsDrawing(false);
    setCurrentTool({ ...currentTool, active: false });
  };

  // Canvas click handler for selection
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (currentTool.active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Find clicked box
    const clickedBox = boundingBoxes.find(box =>
      box.visible &&
      x >= box.x && x <= box.x + box.width &&
      y >= box.y && y <= box.y + box.height &&
      (filterByTime ? currentTime >= box.startTime && currentTime <= box.endTime : true)
    );

    setSelectedBox(clickedBox ? clickedBox.id : null);
  };

  // Update canvas on time change
  useEffect(() => {
    drawBoundingBoxes();
  }, [drawBoundingBoxes]);

  // Utility functions
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const toggleBoxVisibility = (boxId: string) => {
    setBoundingBoxes(boxes =>
      boxes.map(box =>
        box.id === boxId ? { ...box, visible: !box.visible } : box
      )
    );
  };

  const deleteBox = (boxId: string) => {
    setBoundingBoxes(boxes => boxes.filter(box => box.id !== boxId));
    if (selectedBox === boxId) {
      setSelectedBox(null);
    }
  };

  const exportAnnotations = () => {
    const data = {
      video: videoAnnotation,
      annotations: boundingBoxes,
      exportTime: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `annotations_${videoAnnotation.metadata.fileName.split('.')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentVisibleBoxes = boundingBoxes.filter(box => {
    if (!box.visible) return false;
    if (filterByTime) {
      return currentTime >= box.startTime && currentTime <= box.endTime;
    }
    return true;
  });

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Target className="mr-2 h-6 w-6" />
              Video Annotation Interface
            </h1>
            <p className="text-gray-600">{videoAnnotation.metadata.fileName}</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline">
              {boundingBoxes.length} Annotations
            </Badge>
            <Badge variant="outline">
              {currentVisibleBoxes.length} Visible
            </Badge>
            <Button onClick={exportAnnotations} size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Video Panel */}
        <div className="flex-1 flex flex-col">
          {/* Video Container */}
          <div className="flex-1 bg-black relative" ref={containerRef}>
            <video
              ref={videoRef}
              src={videoAnnotation.videoUrl}
              className="w-full h-full object-contain"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              crossOrigin="anonymous"
            />
            <canvas
              ref={canvasRef}
              className="absolute top-0 left-0 w-full h-full cursor-crosshair"
              width={1920}
              height={1080}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onClick={handleCanvasClick}
            />
          </div>

          {/* Video Controls */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="space-y-4">
              {/* Timeline */}
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 min-w-[40px]">
                  {formatTime(currentTime)}
                </span>
                <div className="flex-1">
                  <Slider
                    value={[currentTime]}
                    onValueChange={(value) => handleSeek(value[0])}
                    max={duration || 100}
                    step={0.1}
                    className="w-full"
                  />
                </div>
                <span className="text-sm text-gray-600 min-w-[40px]">
                  {formatTime(duration)}
                </span>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSeek(Math.max(0, currentTime - 10))}
                  >
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button onClick={handlePlayPause}>
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSeek(Math.min(duration, currentTime + 10))}
                  >
                    <SkipForward className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={toggleMute}
                    >
                      {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    <div className="w-20">
                      <Slider
                        value={[isMuted ? 0 : volume * 100]}
                        onValueChange={(value) => handleVolumeChange(value[0] / 100)}
                        max={100}
                        step={1}
                      />
                    </div>
                  </div>

                  <Select value={playbackRate.toString()} onValueChange={(value) => {
                    const rate = parseFloat(value);
                    setPlaybackRate(rate);
                    if (videoRef.current) {
                      videoRef.current.playbackRate = rate;
                    }
                  }}>
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.5">0.5x</SelectItem>
                      <SelectItem value="1">1x</SelectItem>
                      <SelectItem value="1.5">1.5x</SelectItem>
                      <SelectItem value="2">2x</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Annotation Panel */}
        <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
          <Tabs defaultValue="tools" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3 m-4">
              <TabsTrigger value="tools">Tools</TabsTrigger>
              <TabsTrigger value="annotations">Annotations</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="tools" className="flex-1 p-4 space-y-4">
              {/* Drawing Tools */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Drawing Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={currentTool.type === 'rectangle' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCurrentTool({ type: 'rectangle', active: true })}
                    >
                      <Square className="h-4 w-4 mr-2" />
                      Rectangle
                    </Button>
                    <Button
                      variant={currentTool.type === 'move' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCurrentTool({ type: 'move', active: true })}
                    >
                      <Move className="h-4 w-4 mr-2" />
                      Move
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Annotation Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">New Annotation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label>Label</Label>
                    <Select value={selectedLabel} onValueChange={setSelectedLabel}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select label..." />
                      </SelectTrigger>
                      <SelectContent>
                        {availableLabels.map(label => (
                          <SelectItem key={label} value={label}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Confidence: {(confidence * 100).toFixed(0)}%</Label>
                    <Slider
                      value={[confidence * 100]}
                      onValueChange={(value) => setConfidence(value[0] / 100)}
                      max={100}
                      step={1}
                    />
                  </div>

                  <div>
                    <Label>Notes</Label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add annotation notes..."
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button size="sm" variant="outline" className="w-full">
                    <Zap className="h-4 w-4 mr-2" />
                    AI Auto-Detect
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Clear All
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="annotations" className="flex-1 p-4">
              <ScrollArea className="h-full">
                <div className="space-y-2">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Annotations ({boundingBoxes.length})</h3>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline" onClick={() => setShowAllTags(!showAllTags)}>
                        {showAllTags ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                    </div>
                  </div>

                  {boundingBoxes.map(box => (
                    <Card
                      key={box.id}
                      className={`p-3 cursor-pointer transition-all ${
                        selectedBox === box.id ? 'ring-2 ring-blue-500' : ''
                      } ${
                        filterByTime && (currentTime < box.startTime || currentTime > box.endTime)
                          ? 'opacity-50'
                          : ''
                      }`}
                      onClick={() => setSelectedBox(box.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <div
                              className="w-3 h-3 rounded"
                              style={{ backgroundColor: box.color }}
                            />
                            <span className="font-medium text-sm">{box.label}</span>
                            <Badge variant="outline" className="text-xs">
                              {(box.confidence * 100).toFixed(0)}%
                            </Badge>
                            {box.verified && (
                              <Badge variant="default" className="text-xs bg-green-600">
                                <Check className="h-3 w-3" />
                              </Badge>
                            )}
                          </div>

                          <div className="text-xs text-gray-500 mb-2">
                            <div className="flex items-center space-x-2">
                              <Clock className="h-3 w-3" />
                              <span>{formatTime(box.startTime)} - {formatTime(box.endTime)}</span>
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              <User className="h-3 w-3" />
                              <span>{box.annotator}</span>
                            </div>
                          </div>

                          {box.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-2">
                              {box.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}

                          {box.notes && (
                            <p className="text-xs text-gray-600 italic">{box.notes}</p>
                          )}
                        </div>

                        <div className="flex flex-col space-y-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBoxVisibility(box.id);
                            }}
                          >
                            {box.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteBox(box.id);
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="settings" className="flex-1 p-4 space-y-4">
              {/* Display Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Display Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Show All Tags</Label>
                    <Switch
                      checked={showAllTags}
                      onCheckedChange={setShowAllTags}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Filter by Time</Label>
                    <Switch
                      checked={filterByTime}
                      onCheckedChange={setFilterByTime}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Export Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Export</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label>Format</Label>
                    <Select value={exportFormat} onValueChange={setExportFormat}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="json">JSON</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="xml">XML</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={exportAnnotations} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export Annotations
                  </Button>
                </CardContent>
              </Card>

              {/* Video Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Video Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Resolution:</span>
                    <span>{videoAnnotation.metadata.resolution}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frame Rate:</span>
                    <span>{videoAnnotation.metadata.frameRate} fps</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Format:</span>
                    <span>{videoAnnotation.metadata.format}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default VideoAnnotationInterface;