import { useState, useEffect } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  ArrowLeft,
  ArrowRight,
  SkipForward,
  BarChart3,
  Clock,
  Target,
  Award,
  Brain,
  MessageCircle,
  Edit3,
  HelpCircle,
  TrendingUp,
  CheckCircle,
  X,
  Star,
  Zap
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { Slider } from '../ui/slider';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

export type FeedbackType = 'PREFERENCE' | 'RANKING' | 'CORRECTION' | 'EXPLANATION';

interface ComparisonPair {
  id: string;
  prompt: string;
  responseA: {
    id: string;
    content: string;
    metadata: {
      model: string;
      confidence: number;
      latency: number;
    };
  };
  responseB: {
    id: string;
    content: string;
    metadata: {
      model: string;
      confidence: number;
      latency: number;
    };
  };
  context?: string;
  category: string;
}

interface FeedbackRecord {
  id: string;
  comparisonId: string;
  type: FeedbackType;
  preference?: 'A' | 'B' | 'neither';
  ranking?: string[];
  correction?: string;
  explanation?: string;
  confidence: number;
  reasoning: string;
  timestamp: Date;
}

interface RLHFFeedbackInterfaceProps {
  sessionId: string;
  feedbackType: FeedbackType;
}

export const RLHFFeedbackInterface: React.FC<RLHFFeedbackInterfaceProps> = ({ 
  sessionId, 
  feedbackType 
}) => {
  const [currentComparisons, setCurrentComparisons] = useState<ComparisonPair[]>([]);
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackRecord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confidenceLevel, setConfidenceLevel] = useState(0.8);
  const [selectedPreference, setSelectedPreference] = useState<'A' | 'B' | 'neither' | null>(null);
  const [feedbackReasoning, setFeedbackReasoning] = useState('');
  const [correctionText, setCorrectionText] = useState('');
  const [explanationText, setExplanationText] = useState('');
  const [rankingOrder, setRankingOrder] = useState<string[]>([]);

  // Mock data
  useEffect(() => {
    const mockComparisons: ComparisonPair[] = [
      {
        id: '1',
        prompt: 'Explain the benefits of renewable energy sources',
        responseA: {
          id: 'a1',
          content: 'Renewable energy sources like solar and wind power offer numerous benefits including environmental sustainability, reduced greenhouse gas emissions, and long-term cost savings. They help decrease dependency on fossil fuels and create new job opportunities in the green technology sector.',
          metadata: { model: 'GPT-4', confidence: 0.92, latency: 1200 }
        },
        responseB: {
          id: 'b1',
          content: 'Renewable energy is good for the environment. Solar panels and wind turbines generate clean electricity without pollution. They can save money over time and reduce reliance on oil and gas.',
          metadata: { model: 'Claude-3', confidence: 0.78, latency: 800 }
        },
        context: 'Educational content for middle school students',
        category: 'Environmental Education'
      },
      {
        id: '2',
        prompt: 'How do I reset my password for the application?',
        responseA: {
          id: 'a2',
          content: 'To reset your password, click on "Forgot Password" on the login page, enter your email address, and check your inbox for a reset link. Follow the instructions in the email to create a new password.',
          metadata: { model: 'GPT-4', confidence: 0.95, latency: 900 }
        },
        responseB: {
          id: 'b2',
          content: 'Password reset process: 1) Navigate to login page 2) Select "Forgot Password" option 3) Input registered email address 4) Check email for reset link 5) Click link and follow prompts 6) Enter new password meeting security requirements',
          metadata: { model: 'Claude-3', confidence: 0.89, latency: 1100 }
        },
        context: 'Customer support documentation',
        category: 'Technical Support'
      }
    ];
    setCurrentComparisons(mockComparisons);
  }, [sessionId]);

  const currentComparison = currentComparisons[currentIndex];
  const progressPercentage = currentComparisons.length > 0 
    ? ((feedbackHistory.length / currentComparisons.length) * 100)
    : 0;

  const handlePreferenceFeedback = (preference: 'A' | 'B' | 'neither') => {
    if (!currentComparison) return;

    const feedback: FeedbackRecord = {
      id: Date.now().toString(),
      comparisonId: currentComparison.id,
      type: 'PREFERENCE',
      preference,
      confidence: confidenceLevel,
      reasoning: feedbackReasoning,
      timestamp: new Date()
    };

    setFeedbackHistory([...feedbackHistory, feedback]);
    moveToNextComparison();
  };

  const handleCorrectionFeedback = () => {
    if (!currentComparison || !correctionText.trim()) return;

    const feedback: FeedbackRecord = {
      id: Date.now().toString(),
      comparisonId: currentComparison.id,
      type: 'CORRECTION',
      correction: correctionText,
      confidence: confidenceLevel,
      reasoning: feedbackReasoning,
      timestamp: new Date()
    };

    setFeedbackHistory([...feedbackHistory, feedback]);
    setCorrectionText('');
    moveToNextComparison();
  };

  const handleExplanationFeedback = () => {
    if (!currentComparison || !explanationText.trim()) return;

    const feedback: FeedbackRecord = {
      id: Date.now().toString(),
      comparisonId: currentComparison.id,
      type: 'EXPLANATION',
      explanation: explanationText,
      confidence: confidenceLevel,
      reasoning: feedbackReasoning,
      timestamp: new Date()
    };

    setFeedbackHistory([...feedbackHistory, feedback]);
    setExplanationText('');
    moveToNextComparison();
  };

  const moveToNextComparison = () => {
    setSelectedPreference(null);
    setFeedbackReasoning('');
    setConfidenceLevel(0.8);
    
    if (currentIndex < currentComparisons.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const skipCurrentItem = () => {
    moveToNextComparison();
  };

  const calculateFeedbackQuality = (history: FeedbackRecord[]) => {
    if (history.length === 0) return 0;
    const avgConfidence = history.reduce((sum, f) => sum + f.confidence, 0) / history.length;
    const reasoningQuality = history.filter(f => f.reasoning.length > 10).length / history.length;
    return (avgConfidence + reasoningQuality) / 2;
  };

  if (!currentComparison) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-500" />
          <h2 className="font-semibold mb-2">Feedback Session Complete</h2>
          <p className="text-muted-foreground mb-4">
            Thank you for providing {feedbackHistory.length} feedback responses
          </p>
          <Button onClick={() => window.location.reload()}>
            Start New Session
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3">
              <Brain className="h-6 w-6" />
              Human Feedback Collection
            </h1>
            <p className="text-muted-foreground">
              Help improve AI responses through {feedbackType.toLowerCase()} feedback
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                <span className="font-medium">{feedbackHistory.length}</span>
                <span className="text-muted-foreground">/ {currentComparisons.length} completed</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Award className="h-4 w-4" />
                <span className="text-sm">Quality Score: {(calculateFeedbackQuality(feedbackHistory) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Progress</span>
            <span className="text-sm font-medium">{progressPercentage.toFixed(1)}%</span>
          </div>
          <Progress value={progressPercentage} className="w-full" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Comparison Display */}
        <div className="flex-1 p-6 space-y-6">
          {/* Prompt */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Prompt
                </CardTitle>
                <Badge variant="outline">{currentComparison.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{currentComparison.prompt}</p>
              {currentComparison.context && (
                <div className="mt-3 p-3 bg-muted rounded-md">
                  <div className="text-xs font-medium text-muted-foreground mb-1">Context:</div>
                  <div className="text-sm">{currentComparison.context}</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Feedback Interface */}
          {feedbackType === 'PREFERENCE' && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Response A */}
              <Card className={`transition-all cursor-pointer ${
                selectedPreference === 'A' ? 'ring-2 ring-primary' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      Response A
                      <Badge variant="outline">{currentComparison.responseA.metadata.model}</Badge>
                    </CardTitle>
                    <Button
                      size="sm"
                      variant={selectedPreference === 'A' ? 'default' : 'outline'}
                      onClick={() => setSelectedPreference('A')}
                    >
                      <ThumbsUp className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed mb-4">{currentComparison.responseA.content}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      <span>Confidence: {(currentComparison.responseA.metadata.confidence * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{currentComparison.responseA.metadata.latency}ms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Response B */}
              <Card className={`transition-all cursor-pointer ${
                selectedPreference === 'B' ? 'ring-2 ring-primary' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      Response B
                      <Badge variant="outline">{currentComparison.responseB.metadata.model}</Badge>
                    </CardTitle>
                    <Button
                      size="sm"
                      variant={selectedPreference === 'B' ? 'default' : 'outline'}
                      onClick={() => setSelectedPreference('B')}
                    >
                      <ThumbsUp className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed mb-4">{currentComparison.responseB.content}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      <span>Confidence: {(currentComparison.responseB.metadata.confidence * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{currentComparison.responseB.metadata.latency}ms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {feedbackType === 'CORRECTION' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Original Response</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{currentComparison.responseA.content}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit3 className="h-5 w-5" />
                    Provide Correction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Enter your corrected version of the response..."
                    value={correctionText}
                    onChange={(e) => setCorrectionText(e.target.value)}
                    rows={6}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {feedbackType === 'EXPLANATION' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Response to Evaluate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{currentComparison.responseA.content}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Explain Your Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Explain why this response is good or bad, what could be improved, etc..."
                    value={explanationText}
                    onChange={(e) => setExplanationText(e.target.value)}
                    rows={6}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Neither Option for Preference */}
          {feedbackType === 'PREFERENCE' && (
            <div className="flex justify-center">
              <Button
                variant={selectedPreference === 'neither' ? 'default' : 'outline'}
                onClick={() => setSelectedPreference('neither')}
              >
                <X className="h-4 w-4 mr-2" />
                Neither response is better
              </Button>
            </div>
          )}

          {/* Reasoning Input */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Reasoning (Optional)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Explain your reasoning for this feedback..."
                value={feedbackReasoning}
                onChange={(e) => setFeedbackReasoning(e.target.value)}
                rows={3}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="w-80 border-l border-border bg-card/30 backdrop-blur-sm">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-6">
              {/* Confidence Level */}
              <div>
                <Label className="text-sm font-medium">Confidence Level</Label>
                <div className="mt-2">
                  <Slider
                    value={[confidenceLevel * 100]}
                    onValueChange={(value) => setConfidenceLevel(value[0] / 100)}
                    max={100}
                    step={5}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Low</span>
                    <span>{(confidenceLevel * 100).toFixed(0)}%</span>
                    <span>High</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Session Stats */}
              <div>
                <h3 className="font-medium mb-3">Session Statistics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Completed:</span>
                    <Badge variant="outline">{feedbackHistory.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Remaining:</span>
                    <Badge variant="outline">{currentComparisons.length - feedbackHistory.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg. Confidence:</span>
                    <Badge variant="outline">
                      {feedbackHistory.length > 0 
                        ? `${((feedbackHistory.reduce((sum, f) => sum + f.confidence, 0) / feedbackHistory.length) * 100).toFixed(0)}%`
                        : 'N/A'
                      }
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Recent Feedback */}
              <div>
                <h3 className="font-medium mb-3">Recent Feedback</h3>
                <div className="space-y-2">
                  {feedbackHistory.slice(-3).reverse().map((feedback, index) => (
                    <div key={feedback.id} className="p-2 bg-accent rounded-md">
                      <div className="flex items-center justify-between mb-1">
                        <Badge variant="outline" className="text-xs">
                          {feedback.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {feedback.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      {feedback.preference && (
                        <div className="text-xs">
                          Preferred: Response {feedback.preference.toUpperCase()}
                        </div>
                      )}
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3" />
                        <span className="text-xs">{(feedback.confidence * 100).toFixed(0)}% confidence</span>
                      </div>
                    </div>
                  ))}
                  {feedbackHistory.length === 0 && (
                    <p className="text-xs text-muted-foreground text-center py-4">
                      No feedback recorded yet
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              {/* Reward Model Insights */}
              <div>
                <h3 className="font-medium mb-3">Model Insights</h3>
                <Card className="p-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Learning Progress: Good</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Your feedback is helping improve model performance by 12.5%
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-4 border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              variant="outline"
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            <Button 
              variant="outline"
              onClick={skipCurrentItem}
            >
              <SkipForward className="h-4 w-4 mr-2" />
              Skip
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            {feedbackType === 'PREFERENCE' && (
              <Button 
                onClick={() => selectedPreference && handlePreferenceFeedback(selectedPreference)}
                disabled={!selectedPreference}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Submit Preference
              </Button>
            )}
            
            {feedbackType === 'CORRECTION' && (
              <Button 
                onClick={handleCorrectionFeedback}
                disabled={!correctionText.trim()}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Submit Correction
              </Button>
            )}
            
            {feedbackType === 'EXPLANATION' && (
              <Button 
                onClick={handleExplanationFeedback}
                disabled={!explanationText.trim()}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Submit Explanation
              </Button>
            )}
            
            <Button variant="outline">
              <HelpCircle className="h-4 w-4 mr-2" />
              Help
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};