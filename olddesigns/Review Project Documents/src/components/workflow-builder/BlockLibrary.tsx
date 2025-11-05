import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { 
  Shield, 
  Brain, 
  FileText, 
  Zap, 
  Database,
  Eye,
  CheckCircle,
  AlertTriangle,
  Target,
  Activity,
  Upload,
  Download,
  BarChart3,
  Settings,
  Search,
  Calculator,
  RefreshCw,
  Layers,
  Network,
  Cpu,
  TrendingUp,
  Image,
  Globe,
  Filter,
  Shuffle,
  FileOutput,
  Star
} from 'lucide-react';

interface Block {
  id: string;
  label: string;
  category: 'quality' | 'ai' | 'input' | 'process' | 'output';
  description: string;
  icon: string;
  confidence?: number;
  accuracy?: number;
  featured?: boolean;
}

const blocks: Block[] = [
  // Quality Assurance Blocks (6 blocks) - FEATURED SECTION
  {
    id: 'quality-gate',
    label: 'Quality Gate',
    category: 'quality',
    description: 'Stop workflow if confidence < threshold',
    icon: 'shield',
    confidence: 95,
    featured: true
  },
  {
    id: 'confidence-checker',
    label: 'Confidence Checker',
    category: 'quality',
    description: 'Verify decision confidence levels',
    icon: 'eye',
    confidence: 92,
    featured: true
  },
  {
    id: 'dual-verification',
    label: 'Dual Verification',
    category: 'quality',
    description: 'Require both AI and human approval',
    icon: 'checkCircle',
    accuracy: 99,
    featured: true
  },
  {
    id: 'accuracy-monitor',
    label: 'Accuracy Monitor',
    category: 'quality',
    description: 'Track and display accuracy metrics',
    icon: 'target',
    accuracy: 97,
    featured: true
  },
  {
    id: 'consistency-validator',
    label: 'Consistency Validator',
    category: 'quality',
    description: 'Compare outputs with guidelines',
    icon: 'activity',
    confidence: 89,
    featured: true
  },
  {
    id: 'error-detector',
    label: 'Error Detector',
    category: 'quality',
    description: 'Identify quality issues in real-time',
    icon: 'alertTriangle',
    confidence: 94,
    featured: true
  },

  // AI Intelligence Blocks (6 blocks) - FEATURED SECTION
  {
    id: 'smart-extractor',
    label: 'Smart Extractor',
    category: 'ai',
    description: 'ML-powered data extraction',
    icon: 'brain',
    accuracy: 96,
    featured: true
  },
  {
    id: 'pattern-recognizer',
    label: 'Pattern Recognizer',
    category: 'ai',
    description: 'Identify patterns in data',
    icon: 'network',
    confidence: 91,
    featured: true
  },
  {
    id: 'anomaly-detector',
    label: 'Anomaly Detector',
    category: 'ai',
    description: 'Flag unusual cases',
    icon: 'zap',
    confidence: 88,
    featured: true
  },
  {
    id: 'auto-improver',
    label: 'Auto-Improver',
    category: 'ai',
    description: 'Self-improving AI block',
    icon: 'trendingUp',
    accuracy: 94,
    featured: true
  },
  {
    id: 'classification-ai',
    label: 'Classification AI',
    category: 'ai',
    description: 'Categorize documents/data',
    icon: 'layers',
    accuracy: 93,
    featured: true
  },
  {
    id: 'prediction-engine',
    label: 'Prediction Engine',
    category: 'ai',
    description: 'Predict outcomes based on patterns',
    icon: 'cpu',
    confidence: 87,
    featured: true
  },

  // Input Blocks (4 blocks)
  {
    id: 'pdf-reader',
    label: 'PDF Reader',
    category: 'input',
    description: 'Import PDF documents',
    icon: 'fileText'
  },
  {
    id: 'image-upload',
    label: 'Image Upload',
    category: 'input',
    description: 'Process image files',
    icon: 'image'
  },
  {
    id: 'api-connector',
    label: 'API Connector',
    category: 'input',
    description: 'Connect to external APIs',
    icon: 'globe'
  },
  {
    id: 'database-query',
    label: 'Database Query',
    category: 'input',
    description: 'Fetch data from databases',
    icon: 'database'
  },

  // Processing Blocks (5 blocks)
  {
    id: 'text-extractor',
    label: 'Text Extractor',
    category: 'process',
    description: 'Extract text from documents',
    icon: 'search'
  },
  {
    id: 'data-transformer',
    label: 'Data Transformer',
    category: 'process',
    description: 'Transform data formats',
    icon: 'shuffle'
  },
  {
    id: 'field-parser',
    label: 'Field Parser',
    category: 'process',
    description: 'Parse specific fields',
    icon: 'filter'
  },
  {
    id: 'value-calculator',
    label: 'Value Calculator',
    category: 'process',
    description: 'Perform calculations',
    icon: 'calculator'
  },
  {
    id: 'format-converter',
    label: 'Format Converter',
    category: 'process',
    description: 'Convert between formats',
    icon: 'refreshCw'
  },

  // Output Blocks (4 blocks)
  {
    id: 'database-writer',
    label: 'Database Writer',
    category: 'output',
    description: 'Save to database',
    icon: 'database'
  },
  {
    id: 'api-publisher',
    label: 'API Publisher',
    category: 'output',
    description: 'Send to external APIs',
    icon: 'upload'
  },
  {
    id: 'report-generator',
    label: 'Report Generator',
    category: 'output',
    description: 'Create reports',
    icon: 'fileOutput'
  },
  {
    id: 'dashboard-connector',
    label: 'Dashboard Connector',
    category: 'output',
    description: 'Send to quality dashboards',
    icon: 'barChart3'
  }
];

const categoryColors = {
  quality: {
    color: 'var(--confidence-high)',
    bg: 'var(--confidence-high-subtle)',
    name: '🛡️ Quality Assurance'
  },
  ai: {
    color: 'var(--primary)',
    bg: 'var(--primary-subtle)',
    name: '🤖 AI Intelligence'
  },
  input: {
    color: 'var(--info)',
    bg: 'var(--info-subtle)',
    name: '📥 Input'
  },
  process: {
    color: 'var(--secondary)',
    bg: 'var(--background-elevated)',
    name: '🔄 Processing'
  },
  output: {
    color: 'var(--success)',
    bg: 'var(--success-subtle)',
    name: '📤 Output'
  }
};

interface BlockLibraryProps {
  onDragStart: (event: React.DragEvent, block: Block) => void;
}

export function BlockLibrary({ onDragStart }: BlockLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredBlocks = blocks.filter(block => {
    const matchesSearch = block.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         block.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || block.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredBlocks = filteredBlocks.filter(block => block.featured);
  const otherBlocks = filteredBlocks.filter(block => !block.featured);

  const groupedBlocks = Object.entries(
    otherBlocks.reduce((acc, block) => {
      if (!acc[block.category]) acc[block.category] = [];
      acc[block.category].push(block);
      return acc;
    }, {} as Record<string, Block[]>)
  );

  return (
    <Card className="h-full glass-morphism-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-heading-subsection text-primary">Block Library</CardTitle>
        <p className="text-caption">
          Drag blocks to the canvas to build your workflow
        </p>
        
        {/* Search */}
        <div className="space-y-3">
          <Input
            placeholder="Search blocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-9"
          />
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-1">
            <Button
              size="sm"
              variant={selectedCategory === 'all' ? 'default' : 'ghost'}
              onClick={() => setSelectedCategory('all')}
              className="h-7 text-2xs"
            >
              All
            </Button>
            {Object.entries(categoryColors).map(([category, style]) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? 'default' : 'ghost'}
                onClick={() => setSelectedCategory(category)}
                className="h-7 text-2xs"
                style={selectedCategory === category ? {
                  background: style.bg,
                  color: style.color,
                  border: `1px solid ${style.color}`
                } : {}}
              >
                {style.name.split(' ')[1]}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-0">
        <ScrollArea className="h-[calc(100vh-280px)]">
          <div className="space-y-6">
            {/* Featured Blocks */}
            {featuredBlocks.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-warning" />
                  <h4 className="text-label">Featured Blocks</h4>
                </div>
                <div className="space-y-2">
                  {featuredBlocks.map((block) => (
                    <BlockItem key={block.id} block={block} onDragStart={onDragStart} />
                  ))}
                </div>
              </div>
            )}

            {/* Grouped Blocks */}
            {groupedBlocks.map(([category, categoryBlocks]) => (
              <div key={category}>
                <h4 className="text-label mb-3" style={{ color: categoryColors[category as keyof typeof categoryColors].color }}>
                  {categoryColors[category as keyof typeof categoryColors].name}
                </h4>
                <div className="space-y-2">
                  {categoryBlocks.map((block) => (
                    <BlockItem key={block.id} block={block} onDragStart={onDragStart} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function BlockItem({ block, onDragStart }: { block: Block; onDragStart: (event: React.DragEvent, block: Block) => void }) {
  const style = categoryColors[block.category];
  
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, block)}
      className="glass-morphism-subtle hover-sophisticated cursor-grab active:cursor-grabbing p-3 rounded-lg border transition-all duration-200"
      style={{
        borderColor: style.color,
        borderLeft: `4px solid ${style.color}`
      }}
    >
      <div className="flex items-start gap-3">
        <div 
          className="icon-container icon-container-sm flex-shrink-0"
          style={{
            background: style.bg,
            color: style.color,
            border: `1px solid ${style.color}`
          }}
        >
          <BlockIcon icon={block.icon} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-label truncate">{block.label}</span>
            {block.featured && (
              <Star className="w-3 h-3 text-warning flex-shrink-0" />
            )}
          </div>
          <p className="text-2xs text-muted-foreground line-clamp-2">
            {block.description}
          </p>
          
          {/* Metrics */}
          {(block.confidence || block.accuracy) && (
            <div className="flex gap-3 mt-2">
              {block.confidence && (
                <div className="text-2xs">
                  <span className="text-muted-foreground">Conf:</span>
                  <span className="ml-1 font-weight-medium">{block.confidence}%</span>
                </div>
              )}
              {block.accuracy && (
                <div className="text-2xs">
                  <span className="text-muted-foreground">Acc:</span>
                  <span className="ml-1 font-weight-medium">{block.accuracy}%</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BlockIcon({ icon }: { icon: string }) {
  const iconMap = {
    shield: Shield,
    brain: Brain,
    fileText: FileText,
    zap: Zap,
    database: Database,
    eye: Eye,
    checkCircle: CheckCircle,
    alertTriangle: AlertTriangle,
    target: Target,
    activity: Activity,
    upload: Upload,
    download: Download,
    barChart3: BarChart3,
    settings: Settings,
    search: Search,
    calculator: Calculator,
    refreshCw: RefreshCw,
    layers: Layers,
    network: Network,
    cpu: Cpu,
    trendingUp: TrendingUp,
    image: Image,
    globe: Globe,
    filter: Filter,
    shuffle: Shuffle,
    fileOutput: FileOutput
  };

  const IconComponent = iconMap[icon as keyof typeof iconMap] || Shield;
  return <IconComponent className="w-4 h-4" />;
}