import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/components/ui/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Users,
  Palette,
  Eye,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Edit3,
  Lightbulb,
  ChevronRight,
  Sparkles,
  Target,
  Layers,
  Zap,
  FileText,
  Upload,
  Brain,
  CheckCircle,
  XCircle,
  Info,
  RefreshCw,
  Settings,
  BarChart3,
  Grid3X3,
  Monitor,
  Smartphone,
  Tablet,
  Send,
  Clock,
  Star,
  GitBranch,
  Code2,
  Figma
} from 'lucide-react';

// UX Team Members
const uxTeam = [
  {
    id: 'sarah',
    name: 'Sarah Chen',
    role: 'UX Orchestrator',
    avatar: '👩‍💼',
    status: 'presenting'
  },
  {
    id: 'marcus',
    name: 'Dr. Marcus Webb',
    role: 'User Researcher',
    avatar: '👨‍🔬',
    status: 'supporting'
  },
  {
    id: 'alex',
    name: 'Alex Rivera',
    role: 'UI Designer',
    avatar: '👨‍🎨',
    status: 'active'
  },
  {
    id: 'isabella',
    name: 'Isabella Romano',
    role: 'Theme Designer',
    avatar: '👩‍🎨',
    status: 'active'
  },
  {
    id: 'yuki',
    name: 'Yuki Tanaka',
    role: 'Motion Designer',
    avatar: '🎭',
    status: 'supporting'
  }
];

// Design elements to review
const designElements = [
  {
    id: 'upload-interface',
    category: 'Core Flows',
    title: 'Guideline Upload Interface',
    description: 'The primary interface for uploading annotation guidelines',
    currentDesign: {
      strengths: ['Clear drag-and-drop area', 'Progress indicators', 'File type validation'],
      weaknesses: ['No batch upload', 'Limited file preview', 'No version control']
    },
    proposedImprovements: [
      'Add multi-file upload with queue management',
      'Include inline PDF/Word preview',
      'Add guideline versioning system',
      'Include template library for common guidelines'
    ],
    mockupUrl: '/mockups/upload-interface.png'
  },
  {
    id: 'extraction-viz',
    category: 'Data Visualization',
    title: 'Extraction Progress Visualization',
    description: 'Shows AI extracting requirements from guidelines in real-time',
    currentDesign: {
      strengths: ['Real-time updates', 'Clear categorization', 'Confidence scores shown'],
      weaknesses: ['Too technical for non-experts', 'No pause/resume', 'Limited filtering']
    },
    proposedImprovements: [
      'Add plain English explanations',
      'Include extraction control buttons',
      'Add smart filtering by importance',
      'Show extraction rationale on hover'
    ],
    mockupUrl: '/mockups/extraction-viz.png'
  },
  {
    id: 'human-review',
    category: 'Human-in-Loop',
    title: 'Human Review & Validation Interface',
    description: 'Where stakeholders validate and correct AI extractions',
    currentDesign: {
      strengths: ['Side-by-side comparison', 'Easy accept/reject', 'Comment system'],
      weaknesses: ['No bulk actions', 'Limited context', 'No learning feedback shown']
    },
    proposedImprovements: [
      'Add bulk approval workflows',
      'Include original guideline context',
      'Show how feedback improves AI',
      'Add keyboard shortcuts for power users'
    ],
    mockupUrl: '/mockups/human-review.png'
  },
  {
    id: 'workflow-builder',
    category: 'Visual Builders',
    title: 'Workflow Builder Canvas',
    description: 'Visual interface for creating annotation workflows from requirements',
    currentDesign: {
      strengths: ['Intuitive drag-drop', 'Node-based design', 'Real-time validation'],
      weaknesses: ['Complex for beginners', 'No templates', 'Limited mobile view']
    },
    proposedImprovements: [
      'Add workflow templates library',
      'Include guided workflow creation wizard',
      'Add collaborative editing features',
      'Implement auto-layout algorithms'
    ],
    mockupUrl: '/mockups/workflow-builder.png'
  },
  {
    id: 'agent-cards',
    category: 'Component Design',
    title: 'AI Agent Cards',
    description: 'Visual representation of AI agents created from guidelines',
    currentDesign: {
      strengths: ['Clear capabilities shown', 'Performance metrics', 'Status indicators'],
      weaknesses: ['Too much information', 'No personality', 'Static design']
    },
    proposedImprovements: [
      'Add agent personality/avatars',
      'Include micro-animations',
      'Show agent relationships',
      'Add quick action buttons'
    ],
    mockupUrl: '/mockups/agent-cards.png'
  }
];

interface ReviewFeedback {
  elementId: string;
  rating: 'love' | 'like' | 'needs-work';
  specificFeedback: string;
  priorityChanges: string[];
  additionalIdeas: string;
}

export function UXMoEDesignReview() {
  const { toast } = useToast();
  const [currentElement, setCurrentElement] = useState(0);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [currentReview, setCurrentReview] = useState<Partial<ReviewFeedback>>({});
  const [reviewHistory, setReviewHistory] = useState<ReviewFeedback[]>([]);
  const [teamResponse, setTeamResponse] = useState<string>('');
  const [isTeamResponding, setIsTeamResponding] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Simulate team presenting
  useEffect(() => {
    if (currentElement === 0 && reviewHistory.length === 0) {
      setTimeout(() => {
        setTeamResponse(
          "Hi! I'm Sarah from the UX team. We've designed the interfaces for the guideline extraction system based on our research. We'd love your feedback on each element so we can iterate and improve. Let's start with the upload interface - this is where users first interact with the system."
        );
      }, 1000);
    }
  }, [currentElement, reviewHistory]);

  const handleReviewSubmit = () => {
    if (!currentReview.rating || !currentReview.specificFeedback) {
      toast({
        title: "Please provide rating and feedback",
        description: "We need your input to improve the designs",
        variant: "destructive"
      });
      return;
    }

    const feedback: ReviewFeedback = {
      elementId: designElements[currentElement].id,
      rating: currentReview.rating as 'love' | 'like' | 'needs-work',
      specificFeedback: currentReview.specificFeedback,
      priorityChanges: currentReview.priorityChanges || [],
      additionalIdeas: currentReview.additionalIdeas || ''
    };

    setReviewHistory([...reviewHistory, feedback]);
    setShowReviewDialog(false);
    setCurrentReview({});
    
    // Simulate team processing feedback
    setIsTeamResponding(true);
    setTimeout(() => {
      const responses = {
        'love': "Fantastic! We're glad this resonates with you. Alex is already working on enhancing these aspects further.",
        'like': "Great feedback! Marcus is analyzing how we can address your suggestions while maintaining the strengths.",
        'needs-work': "Thank you for the honest feedback. This is exactly what we need. Isabella and Yuki are already sketching improvements based on your input."
      };
      
      setTeamResponse(responses[feedback.rating] + " Here's our plan based on your feedback...");
      setIsTeamResponding(false);
      
      // Auto-advance after feedback
      if (currentElement < designElements.length - 1) {
        setTimeout(() => {
          setCurrentElement(currentElement + 1);
          setTeamResponse(`Now let's look at the ${designElements[currentElement + 1].title}. This component ${designElements[currentElement + 1].description.toLowerCase()}.`);
        }, 3000);
      }
    }, 2000);
  };

  const element = designElements[currentElement];

  return (
    <div className="h-full flex bg-background">
      {/* Left Panel - UX Team */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5" />
            UX MoE Design Team
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Presenting designs for review
          </p>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {uxTeam.map((member) => (
              <Card key={member.id} className={`${member.status === 'presenting' ? 'border-primary' : ''}`}>
                <CardHeader className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{member.avatar}</div>
                    <div className="flex-1">
                      <p className="font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                    <Badge variant={member.status === 'presenting' ? 'default' : 'secondary'} className="text-xs">
                      {member.status}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
          
          <Separator className="my-4" />
          
          {/* Team Communication */}
          <div className="p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Team Communication
            </h3>
            <Card className="bg-muted/50">
              <CardContent className="p-3">
                {isTeamResponding ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-3 w-3 animate-spin" />
                    <span className="text-sm italic">Team is discussing...</span>
                  </div>
                ) : (
                  <p className="text-sm">{teamResponse}</p>
                )}
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>

      {/* Center - Design Showcase */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Design Review Session</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Figma className="h-4 w-4 mr-1" />
                Open in Figma
              </Button>
              <Badge variant="outline">
                {currentElement + 1} of {designElements.length}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={element.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Element Header */}
              <div>
                <Badge className="mb-2">{element.category}</Badge>
                <h2 className="text-3xl font-bold">{element.title}</h2>
                <p className="text-lg text-muted-foreground mt-2">{element.description}</p>
              </div>

              {/* Design Mockup Area */}
              <Card className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Design Mockup</CardTitle>
                    <div className="flex gap-1">
                      <Button
                        variant={selectedDevice === 'desktop' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setSelectedDevice('desktop')}
                      >
                        <Monitor className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={selectedDevice === 'tablet' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setSelectedDevice('tablet')}
                      >
                        <Tablet className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={selectedDevice === 'mobile' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setSelectedDevice('mobile')}
                      >
                        <Smartphone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={`bg-muted rounded-lg flex items-center justify-center transition-all ${
                    selectedDevice === 'desktop' ? 'h-96' : 
                    selectedDevice === 'tablet' ? 'h-80 max-w-md mx-auto' : 
                    'h-96 max-w-xs mx-auto'
                  }`}>
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">🎨</div>
                      <p className="text-muted-foreground">
                        {element.title} Mockup
                        <br />
                        <span className="text-sm">({selectedDevice} view)</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Current Design Analysis */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <ThumbsUp className="h-4 w-4 text-green-500" />
                      Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {element.currentDesign.strengths.map((strength, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                          <span className="text-sm">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Target className="h-4 w-4 text-orange-500" />
                      Areas for Improvement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {element.currentDesign.weaknesses.map((weakness, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-orange-500 mt-0.5" />
                          <span className="text-sm">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Proposed Improvements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Proposed Improvements
                  </CardTitle>
                  <CardDescription>
                    Our team's recommendations based on user research
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-3">
                    {element.proposedImprovements.map((improvement, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Sparkles className="h-4 w-4 text-yellow-500 mt-0.5" />
                        <span className="text-sm">{improvement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentElement(Math.max(0, currentElement - 1))}
                  disabled={currentElement === 0}
                >
                  Previous
                </Button>
                
                <div className="flex gap-2">
                  <Button
                    variant="default"
                    onClick={() => setShowReviewDialog(true)}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Provide Feedback
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => setCurrentElement(Math.min(designElements.length - 1, currentElement + 1))}
                    disabled={currentElement === designElements.length - 1}
                  >
                    Skip
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Panel - Review History */}
      <div className="w-96 border-l flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Your Review History</h3>
          <p className="text-sm text-muted-foreground">
            {reviewHistory.length} elements reviewed
          </p>
        </div>
        
        <ScrollArea className="flex-1 p-4">
          {reviewHistory.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                No reviews yet. Start by reviewing the current design!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviewHistory.map((review, idx) => {
                const reviewedElement = designElements.find(e => e.id === review.elementId);
                return (
                  <Card key={idx}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-sm">{reviewedElement?.title}</p>
                          <Badge 
                            variant={
                              review.rating === 'love' ? 'default' : 
                              review.rating === 'like' ? 'secondary' : 
                              'destructive'
                            }
                            className="mt-1"
                          >
                            {review.rating}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs text-muted-foreground mb-2">Your feedback:</p>
                      <p className="text-sm">{review.specificFeedback}</p>
                      {review.priorityChanges.length > 0 && (
                        <div className="mt-2">
                          <p className="text-xs font-medium mb-1">Priority changes:</p>
                          <ul className="text-xs space-y-1">
                            {review.priorityChanges.map((change, i) => (
                              <li key={i} className="flex items-start gap-1">
                                <span className="text-primary">•</span>
                                <span>{change}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </ScrollArea>

        {/* Summary Stats */}
        {reviewHistory.length > 0 && (
          <div className="p-4 border-t bg-muted/50">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {reviewHistory.filter(r => r.rating === 'love').length}
                </p>
                <p className="text-xs text-muted-foreground">Love it</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">
                  {reviewHistory.filter(r => r.rating === 'like').length}
                </p>
                <p className="text-xs text-muted-foreground">Like it</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">
                  {reviewHistory.filter(r => r.rating === 'needs-work').length}
                </p>
                <p className="text-xs text-muted-foreground">Needs work</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review: {element.title}</DialogTitle>
            <DialogDescription>
              Share your feedback to help the UX team iterate on this design
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Overall Rating */}
            <div className="space-y-3">
              <Label>Overall, how do you feel about this design?</Label>
              <RadioGroup
                value={currentReview.rating}
                onValueChange={(value) => setCurrentReview({...currentReview, rating: value as any})}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="love" id="love" />
                  <Label htmlFor="love" className="font-normal cursor-pointer">
                    😍 Love it - This is exactly what we need!
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="like" id="like" />
                  <Label htmlFor="like" className="font-normal cursor-pointer">
                    👍 Like it - Good direction with some tweaks needed
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="needs-work" id="needs-work" />
                  <Label htmlFor="needs-work" className="font-normal cursor-pointer">
                    🤔 Needs work - Significant changes required
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Specific Feedback */}
            <div className="space-y-2">
              <Label htmlFor="specific-feedback">
                What specifically do you like or want changed?
              </Label>
              <Textarea
                id="specific-feedback"
                placeholder="E.g., 'The upload area is clear, but I'd like to see the extracted requirements appear in real-time as cards rather than a list...'"
                value={currentReview.specificFeedback || ''}
                onChange={(e) => setCurrentReview({...currentReview, specificFeedback: e.target.value})}
                className="min-h-[100px]"
              />
            </div>

            {/* Priority Changes */}
            <div className="space-y-2">
              <Label>Which proposed improvements are most important to you?</Label>
              <div className="space-y-2">
                {element.proposedImprovements.map((improvement, idx) => (
                  <label key={idx} className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={currentReview.priorityChanges?.includes(improvement) || false}
                      onChange={(e) => {
                        const changes = currentReview.priorityChanges || [];
                        if (e.target.checked) {
                          setCurrentReview({
                            ...currentReview,
                            priorityChanges: [...changes, improvement]
                          });
                        } else {
                          setCurrentReview({
                            ...currentReview,
                            priorityChanges: changes.filter(c => c !== improvement)
                          });
                        }
                      }}
                    />
                    <span className="text-sm">{improvement}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Additional Ideas */}
            <div className="space-y-2">
              <Label htmlFor="additional-ideas">
                Any additional ideas or concerns?
              </Label>
              <Textarea
                id="additional-ideas"
                placeholder="Share any other thoughts, use cases we might have missed, or concerns about implementation..."
                value={currentReview.additionalIdeas || ''}
                onChange={(e) => setCurrentReview({...currentReview, additionalIdeas: e.target.value})}
                className="min-h-[80px]"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReviewDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleReviewSubmit}>
              <Send className="h-4 w-4 mr-2" />
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}