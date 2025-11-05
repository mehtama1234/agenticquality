import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Progress } from '../../../components/ui/progress';
import { 
  Activity,
  Zap,
  Database,
  BarChart3,
  Code,
  Brain,
  Play,
  Pause,
  RotateCcw,
  Settings,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowRight
} from 'lucide-react';

interface CodePacket {
  id: string;
  type: string;
  language: string;
  size: number;
  priority: 'high' | 'medium' | 'low';
}

interface FlowLine {
  id: string;
  path: string;
  color: string;
  animated: boolean;
}

interface MetricData {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  change?: string;
}

const codePackets: CodePacket[] = [
  { id: '1', type: 'React', language: 'typescript', size: 245, priority: 'high' },
  { id: '2', type: 'Vue', language: 'javascript', size: 189, priority: 'medium' },
  { id: '3', type: 'API', language: 'python', size: 156, priority: 'high' },
  { id: '4', type: 'SQL', language: 'sql', size: 98, priority: 'low' },
  { id: '5', type: 'CSS', language: 'css', size: 67, priority: 'medium' }
];

const flowLines: FlowLine[] = [
  {
    id: 'input-to-hub',
    path: 'M 200 200 Q 300 150 400 200',
    color: '#0066CC',
    animated: true
  },
  {
    id: 'hub-to-assessment',
    path: 'M 600 180 Q 700 120 800 160',
    color: '#22C55E',
    animated: true
  },
  {
    id: 'hub-to-curation',
    path: 'M 600 220 Q 700 280 800 240',
    color: '#F59E0B',
    animated: true
  }
];

function CodePacketStream({ packets, isActive }: { packets: CodePacket[]; isActive: boolean }) {
  const [visiblePackets, setVisiblePackets] = useState<CodePacket[]>([]);

  useEffect(() => {
    if (!isActive) {
      setVisiblePackets([]);
      return;
    }

    const interval = setInterval(() => {
      const randomPacket = packets[Math.floor(Math.random() * packets.length)];
      const newPacket = { 
        ...randomPacket, 
        id: `${randomPacket.id}-${Date.now()}` 
      };
      
      setVisiblePackets(prev => [...prev.slice(-4), newPacket]);
    }, 1500);

    return () => clearInterval(interval);
  }, [packets, isActive]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#DC2626';
      case 'medium': return '#F59E0B';
      default: return '#71717A';
    }
  };

  return (
    <div className="space-y-2">
      <AnimatePresence>
        {visiblePackets.map((packet, index) => (
          <motion.div
            key={packet.id}
            className="flex items-center justify-center text-white text-xs rounded p-2 min-w-[80px]"
            style={{ backgroundColor: getPriorityColor(packet.priority) }}
            initial={{ x: -100, opacity: 0, scale: 0.8 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 100, opacity: 0, scale: 0.8 }}
            transition={{ 
              duration: 0.5,
              delay: index * 0.1,
              type: "spring",
              stiffness: 260,
              damping: 20
            }}
          >
            <div className="text-center">
              <div className="font-medium">{packet.type}</div>
              <div className="text-xs opacity-80">{packet.size} lines</div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function ProcessingHub({ 
  activeAnalyzers, 
  processingProgress, 
  isActive,
  onHubClick 
}: { 
  activeAnalyzers: number;
  processingProgress: number;
  isActive: boolean;
  onHubClick: () => void;
}) {
  return (
    <div className="relative w-48 h-48 cursor-pointer" onClick={onHubClick}>
      {/* Outer Ring */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: isActive ? 360 : 0 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="96"
          cy="96"
          r="90"
          fill="none"
          stroke="#0066CC"
          strokeWidth="2"
          strokeDasharray="10,5"
          opacity={isActive ? 1 : 0.3}
        />
      </motion.svg>

      {/* Progress Ring */}
      <svg className="absolute inset-0 w-full h-full transform -rotate-90">
        <circle
          cx="96"
          cy="96"
          r="70"
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="8"
        />
        <motion.circle
          cx="96"
          cy="96"
          r="70"
          fill="none"
          stroke="#0066CC"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: processingProgress / 100 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          strokeDasharray="440"
          strokeDashoffset={440 - (440 * processingProgress) / 100}
        />
      </svg>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          className="text-2xl font-medium text-[#0066CC]"
          animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {activeAnalyzers}
        </motion.div>
        <div className="text-sm text-[#6B7280]">
          Analyzers Active
        </div>
        <div className="text-xs text-[#71717A] mt-1">
          {processingProgress}% Complete
        </div>
      </div>
    </div>
  );
}

function OutputStream({ 
  title, 
  count, 
  color, 
  icon: Icon, 
  isActive 
}: { 
  title: string;
  count: number;
  color: string;
  icon: React.ElementType;
  isActive: boolean;
}) {
  return (
    <motion.div
      className="text-white px-4 py-3 rounded-lg min-w-[200px]"
      style={{ backgroundColor: color }}
      animate={{ 
        scale: isActive ? [1, 1.05, 1] : 1,
        opacity: isActive ? 1 : 0.7
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon className="h-5 w-5" />
        <div className="text-sm font-medium">{title}</div>
      </div>
      <div className="text-lg font-medium">
        {count.toLocaleString()}
      </div>
      <div className="text-xs opacity-80">
        {isActive ? 'Processing...' : 'Ready'}
      </div>
    </motion.div>
  );
}

function AnimatedFlowLine({ line, isActive }: { line: FlowLine; isActive: boolean }) {
  return (
    <motion.path
      d={line.path}
      fill="none"
      stroke={line.color}
      strokeWidth="3"
      strokeDasharray="8,4"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0.3 }}
      animate={{ 
        pathLength: isActive ? 1 : 0,
        opacity: isActive ? 1 : 0.3
      }}
      transition={{ 
        duration: 2, 
        repeat: isActive ? Infinity : 0,
        ease: "linear"
      }}
    />
  );
}

function MetricDisplay({ metric }: { metric: MetricData }) {
  const getTrendIcon = () => {
    switch (metric.trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-[#22C55E]" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-[#DC2626]" />;
      default: return <Minus className="h-4 w-4 text-[#71717A]" />;
    }
  };

  const getTrendColor = () => {
    switch (metric.trend) {
      case 'up': return 'text-[#22C55E]';
      case 'down': return 'text-[#DC2626]';
      default: return 'text-[#71717A]';
    }
  };

  return (
    <div className="text-center p-3 bg-white rounded-lg border">
      <div className="flex items-center justify-center gap-1 mb-1">
        <span className={`text-lg font-medium ${getTrendColor()}`}>
          {metric.value}
        </span>
        {getTrendIcon()}
      </div>
      <div className="text-xs text-[#71717A] mb-1">
        {metric.label}
      </div>
      {metric.change && (
        <div className={`text-xs ${getTrendColor()}`}>
          {metric.change}
        </div>
      )}
    </div>
  );
}

export function DataFlowAnimation() {
  const [isActive, setIsActive] = useState(true);
  const [activeAnalyzers, setActiveAnalyzers] = useState(14);
  const [processingProgress, setProcessingProgress] = useState(67);
  const [assessmentCount, setAssessmentCount] = useState(33333);
  const [curationCount, setCurationCount] = useState(12847);

  // Simulate real-time updates
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setActiveAnalyzers(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        return Math.max(8, Math.min(22, prev + change));
      });

      setProcessingProgress(prev => {
        const newProgress = prev + Math.random() * 5 - 2;
        return Math.max(10, Math.min(95, newProgress));
      });

      setAssessmentCount(prev => prev + Math.floor(Math.random() * 50));
      setCurationCount(prev => prev + Math.floor(Math.random() * 10));
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  const handleToggleProcessing = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setActiveAnalyzers(14);
    setProcessingProgress(67);
    setAssessmentCount(33333);
    setCurationCount(12847);
  };

  const handleHubClick = () => {
    console.log('Navigate to Analyzer Dashboard');
  };

  const metrics: MetricData[] = [
    { 
      label: 'Input Rate', 
      value: '234 files/sec', 
      trend: 'up', 
      change: '+12%' 
    },
    { 
      label: 'Processing', 
      value: `${Math.round(processingProgress)}%`, 
      trend: 'stable' 
    },
    { 
      label: 'Output Quality', 
      value: '92.3%', 
      trend: 'up', 
      change: '+2.1%' 
    },
    { 
      label: 'Efficiency', 
      value: '2.5x baseline', 
      trend: 'up', 
      change: '+18%' 
    }
  ];

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Real-Time Data Flow
            </CardTitle>
            <CardDescription>
              Live visualization of code processing through the analysis pipeline
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <Badge 
              variant="outline" 
              className={`${
                isActive ? 'text-[#22C55E] bg-green-50' : 'text-[#71717A] bg-gray-50'
              }`}
            >
              {isActive ? 'Live' : 'Paused'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleToggleProcessing}
              className="gap-2"
            >
              {isActive ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Main Flow Visualization */}
          <div className="bg-[#F9FAFB] rounded-lg p-6 relative overflow-hidden">
            <div className="relative h-96 flex items-center justify-between">
              {/* Code Input Stream */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10">
                <div className="text-center mb-4">
                  <div className="text-sm font-medium text-[#1A1A1A] flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Code Input
                  </div>
                  <div className="text-xs text-[#71717A]">Live Stream</div>
                </div>
                <CodePacketStream packets={codePackets} isActive={isActive} />
              </div>

              {/* Central Processing Hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <ProcessingHub
                  activeAnalyzers={activeAnalyzers}
                  processingProgress={processingProgress}
                  isActive={isActive}
                  onHubClick={handleHubClick}
                />
              </div>

              {/* Output Streams */}
              <div className="absolute right-0 top-1/4 z-10">
                <div className="space-y-4">
                  <OutputStream
                    title="Assessment"
                    count={assessmentCount}
                    color="#22C55E"
                    icon={BarChart3}
                    isActive={isActive}
                  />
                  <OutputStream
                    title="Curation"
                    count={curationCount}
                    color="#F59E0B"
                    icon={Database}
                    isActive={isActive}
                  />
                </div>
              </div>

              {/* Animated Flow Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {flowLines.map((line) => (
                  <AnimatedFlowLine
                    key={line.id}
                    line={line}
                    isActive={isActive}
                  />
                ))}
                
                {/* Input Flow Arrow */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isActive ? 1 : 0.3 }}
                >
                  <ArrowRight 
                    className="h-6 w-6 text-[#0066CC]" 
                    x="320" 
                    y="190"
                  />
                </motion.g>
                
                {/* Output Flow Arrows */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isActive ? 1 : 0.3 }}
                >
                  <ArrowRight 
                    className="h-6 w-6 text-[#22C55E]" 
                    x="720" 
                    y="140"
                  />
                  <ArrowRight 
                    className="h-6 w-6 text-[#F59E0B]" 
                    x="720" 
                    y="230"
                  />
                </motion.g>
              </svg>
            </div>
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MetricDisplay metric={metric} />
              </motion.div>
            ))}
          </div>

          {/* Real-time Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-[#F9FAFB] rounded-lg">
            <div className="text-center">
              <motion.div 
                className="text-lg font-medium text-[#0066CC]"
                animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {activeAnalyzers}/22
              </motion.div>
              <div className="text-xs text-[#71717A]">Active Analyzers</div>
            </div>
            
            <div className="text-center">
              <motion.div 
                className="text-lg font-medium text-[#22C55E]"
                animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                {Math.round(processingProgress)}%
              </motion.div>
              <div className="text-xs text-[#71717A]">Pipeline Progress</div>
            </div>
            
            <div className="text-center">
              <motion.div 
                className="text-lg font-medium text-[#F59E0B]"
                animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                234/sec
              </motion.div>
              <div className="text-xs text-[#71717A]">Throughput</div>
            </div>
            
            <div className="text-center">
              <motion.div 
                className="text-lg font-medium text-[#DC2626]"
                animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              >
                92.3%
              </motion.div>
              <div className="text-xs text-[#71717A]">Quality Score</div>
            </div>
          </div>

          {/* Flow Description */}
          <div className="text-center text-sm text-[#71717A] p-4 bg-blue-50 rounded-lg">
            <Brain className="h-5 w-5 mx-auto mb-2 text-[#0066CC]" />
            <p>
              Code flows through <strong>{activeAnalyzers} active analyzers</strong> for 
              dual-purpose processing: <strong>quality assessment</strong> for AI-generated 
              code and <strong>training data curation</strong> for future model improvements.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Export as default for lazy loading
export default DataFlowAnimation;