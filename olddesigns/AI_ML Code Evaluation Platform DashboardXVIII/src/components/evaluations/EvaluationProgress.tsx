import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ScrollArea } from '../ui/scroll-area';
import { 
  Play, 
  Pause, 
  Square, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Activity,
  Terminal,
  Wifi,
  WifiOff,
  Download
} from 'lucide-react';

interface EvaluationStatus {
  id: string;
  name: string;
  model: string;
  benchmark: string;
  status: 'waiting' | 'running' | 'completed' | 'failed';
  progress: number;
  currentTask: string;
  timeRemaining: string;
  startTime: string;
}

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
  details?: string;
}

const mockEvaluations: EvaluationStatus[] = [
  {
    id: '1',
    name: 'Python Code Generation Test',
    model: 'GPT-4',
    benchmark: 'HumanEval',
    status: 'completed',
    progress: 100,
    currentTask: 'Evaluation complete',
    timeRemaining: 'Completed',
    startTime: '2 hours ago'
  },
  {
    id: '2',
    name: 'Python Code Generation Test',
    model: 'Claude-3-Sonnet',
    benchmark: 'HumanEval',
    status: 'running',
    progress: 67,
    currentTask: 'Processing task 110/164',
    timeRemaining: '~8 minutes',
    startTime: '45 minutes ago'
  },
  {
    id: '3',
    name: 'Python Code Generation Test',
    model: 'Gemini Pro',
    benchmark: 'HumanEval',
    status: 'waiting',
    progress: 0,
    currentTask: 'Waiting in queue',
    timeRemaining: '~15 minutes',
    startTime: 'Not started'
  },
  {
    id: '4',
    name: 'Math Reasoning Test',
    model: 'GPT-4',
    benchmark: 'GSM8K',
    status: 'running',
    progress: 23,
    currentTask: 'Processing task 304/1319',
    timeRemaining: '~32 minutes',
    startTime: '12 minutes ago'
  },
  {
    id: '5',
    name: 'Math Reasoning Test',
    model: 'Claude-3-Sonnet',
    benchmark: 'GSM8K',
    status: 'failed',
    progress: 15,
    currentTask: 'Error: API timeout',
    timeRemaining: 'Failed',
    startTime: '1 hour ago'
  }
];

const mockLogs: LogEntry[] = [
  {
    timestamp: '14:32:15',
    level: 'info',
    message: 'Started evaluation for GPT-4 on HumanEval benchmark',
    details: 'Configuration: temperature=0.7, max_tokens=2048'
  },
  {
    timestamp: '14:32:18',
    level: 'info',
    message: 'Processing task 1/164: Two Sum',
    details: 'Input tokens: 156, Expected completion time: ~5s'
  },
  {
    timestamp: '14:32:23',
    level: 'success',
    message: 'Task 1/164 completed successfully',
    details: 'Output tokens: 89, Execution time: 4.2s, Result: PASS'
  },
  {
    timestamp: '14:32:26',
    level: 'info',
    message: 'Processing task 2/164: Reverse String',
    details: 'Input tokens: 134, Expected completion time: ~4s'
  },
  {
    timestamp: '14:32:30',
    level: 'success',
    message: 'Task 2/164 completed successfully',
    details: 'Output tokens: 67, Execution time: 3.8s, Result: PASS'
  },
  {
    timestamp: '14:32:33',
    level: 'warning',
    message: 'Rate limit approaching for Claude-3-Sonnet',
    details: 'Current rate: 45 req/min, Limit: 50 req/min'
  },
  {
    timestamp: '14:32:35',
    level: 'info',
    message: 'Processing task 3/164: Palindrome Check',
    details: 'Input tokens: 198, Expected completion time: ~6s'
  },
  {
    timestamp: '14:32:41',
    level: 'error',
    message: 'Task 3/164 failed for Gemini Pro',
    details: 'Error: Connection timeout after 30s, Retrying...'
  },
  {
    timestamp: '14:32:45',
    level: 'info',
    message: 'Retry successful for task 3/164',
    details: 'Output tokens: 123, Execution time: 5.1s, Result: PASS'
  }
];

export function EvaluationProgress() {
  const [evaluations] = useState<EvaluationStatus[]>(mockEvaluations);
  const [logs] = useState<LogEntry[]>(mockLogs);
  const [isConnected, setIsConnected] = useState(true);
  const [selectedEvaluation, setSelectedEvaluation] = useState<string>(evaluations[1].id);

  // Simulate connection status changes
  useEffect(() => {
    const interval = setInterval(() => {
      setIsConnected(prev => Math.random() > 0.1 ? true : prev); // 90% chance to stay connected
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: EvaluationStatus['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'running':
        return <Activity className="h-4 w-4 text-blue-600 animate-pulse" />;
      case 'waiting':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: EvaluationStatus['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'running':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'waiting':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'failed':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return '';
    }
  };

  const getLogIcon = (level: LogEntry['level']) => {
    switch (level) {
      case 'success':
        return <CheckCircle2 className="h-3 w-3 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-3 w-3 text-red-600" />;
      case 'warning':
        return <AlertCircle className="h-3 w-3 text-yellow-600" />;
      default:
        return <Activity className="h-3 w-3 text-blue-600" />;
    }
  };

  const overallProgress = evaluations.reduce((acc, evaluation) => acc + evaluation.progress, 0) / evaluations.length;
  const completedCount = evaluations.filter(e => e.status === 'completed').length;
  const runningCount = evaluations.filter(e => e.status === 'running').length;
  const failedCount = evaluations.filter(e => e.status === 'failed').length;

  return (
    <div className="space-y-6">
      {/* Header with Connection Status */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Live Evaluation Progress</h1>
          <p className="text-muted-foreground">
            Real-time monitoring of your AI model evaluations
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {isConnected ? (
              <>
                <Wifi className="h-4 w-4 text-green-600" />
                <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                  Connected
                </Badge>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-red-600" />
                <Badge variant="destructive">
                  Disconnected
                </Badge>
              </>
            )}
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export Results
          </Button>
        </div>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Overall Progress</CardTitle>
              <CardDescription>
                {completedCount} completed, {runningCount} running, {failedCount} failed
              </CardDescription>
            </div>
            <div className="text-2xl font-bold">
              {Math.round(overallProgress)}%
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={overallProgress} className="h-3 mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>{completedCount} Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
              <span>{runningCount} Running</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>{evaluations.filter(e => e.status === 'waiting').length} Waiting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>{failedCount} Failed</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evaluation Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Evaluation List */}
        <Card>
          <CardHeader>
            <CardTitle>Evaluation Tasks</CardTitle>
            <CardDescription>
              Individual evaluation status and progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {evaluations.map((evaluation) => (
                <div
                  key={evaluation.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                    selectedEvaluation === evaluation.id ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => setSelectedEvaluation(evaluation.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(evaluation.status)}
                      <div>
                        <h4 className="font-medium text-sm">{evaluation.model}</h4>
                        <p className="text-xs text-muted-foreground">{evaluation.benchmark}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(evaluation.status)}>
                      {evaluation.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{evaluation.progress}%</span>
                    </div>
                    <Progress value={evaluation.progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{evaluation.currentTask}</span>
                      <span>{evaluation.timeRemaining}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Live Console */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  Live Console
                </CardTitle>
                <CardDescription>
                  Real-time evaluation logs and system messages
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Pause className="h-3 w-3" />
                </Button>
                <Button variant="outline" size="sm">
                  Clear
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] w-full">
              <div className="space-y-2 font-mono text-xs">
                {logs.map((log, index) => (
                  <div key={index} className="flex items-start gap-2 p-2 rounded hover:bg-muted/50">
                    <span className="text-muted-foreground whitespace-nowrap">
                      {log.timestamp}
                    </span>
                    {getLogIcon(log.level)}
                    <div className="flex-1 min-w-0">
                      <div className={`${
                        log.level === 'error' ? 'text-red-600' :
                        log.level === 'warning' ? 'text-yellow-600' :
                        log.level === 'success' ? 'text-green-600' :
                        'text-foreground'
                      }`}>
                        {log.message}
                      </div>
                      {log.details && (
                        <div className="text-muted-foreground mt-1 text-xs">
                          {log.details}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Evaluation Control</CardTitle>
          <CardDescription>
            Manage running evaluations and system settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="gap-2">
              <Pause className="h-4 w-4" />
              Pause All
            </Button>
            <Button variant="outline" className="gap-2">
              <Play className="h-4 w-4" />
              Resume All
            </Button>
            <Button variant="destructive" className="gap-2">
              <Square className="h-4 w-4" />
              Stop All
            </Button>
            <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
              <Activity className="h-4 w-4" />
              <span>System load: 73%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}