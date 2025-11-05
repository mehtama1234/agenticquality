import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Target, 
  Shield, 
  Eye, 
  Compass, 
  MessageSquare, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  CheckCircle2, 
  Brain,
  Zap,
  Database,
  Lock,
  DollarSign,
  TrendingUp,
  Search,
  BarChart3,
  Settings,
  Users,
  Lightbulb
} from 'lucide-react';

interface OnboardingFlowProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const onboardingSteps = [
  {
    id: 1,
    title: "Welcome to 6D AI Intelligence Platform",
    subtitle: "Your comprehensive AI code evaluation companion",
    description: "We help you understand AI model performance with honest, multi-dimensional analysis. Let's take a quick tour to get you started.",
    icon: Sparkles,
    content: (
      <div className="space-y-4">
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Ready to discover AI intelligence?</h3>
          <p className="text-sm text-muted-foreground">
            Our platform evaluates AI models across six critical dimensions to give you the full picture.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-3 bg-card border rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span className="text-sm">Honest assessments</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-card border rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span className="text-sm">Multi-dimensional</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-card border rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span className="text-sm">Pattern detection</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-card border rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span className="text-sm">Real-world insights</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "The 6 Dimensions of Intelligence",
    subtitle: "We evaluate AI across six critical areas",
    description: "Unlike simple accuracy scores, we analyze the complete picture of AI performance.",
    icon: Target,
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 border-l-4 border-l-blue-500">
            <div className="flex items-center gap-3 mb-2">
              <Brain className="h-5 w-5 text-blue-500" />
              <h4 className="font-medium">Correctness</h4>
            </div>
            <p className="text-sm text-muted-foreground">Accuracy and logical reasoning</p>
          </Card>
          
          <Card className="p-4 border-l-4 border-l-red-500">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="h-5 w-5 text-red-500" />
              <h4 className="font-medium">Security</h4>
            </div>
            <p className="text-sm text-muted-foreground">Vulnerability detection and safety</p>
          </Card>
          
          <Card className="p-4 border-l-4 border-l-green-500">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="h-5 w-5 text-green-500" />
              <h4 className="font-medium">Performance</h4>
            </div>
            <p className="text-sm text-muted-foreground">Speed and efficiency</p>
          </Card>
          
          <Card className="p-4 border-l-4 border-l-purple-500">
            <div className="flex items-center gap-3 mb-2">
              <Database className="h-5 w-5 text-purple-500" />
              <h4 className="font-medium">Maintainability</h4>
            </div>
            <p className="text-sm text-muted-foreground">Code quality and structure</p>
          </Card>
          
          <Card className="p-4 border-l-4 border-l-orange-500">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="h-5 w-5 text-orange-500" />
              <h4 className="font-medium">Cost</h4>
            </div>
            <p className="text-sm text-muted-foreground">Resource usage and efficiency</p>
          </Card>
          
          <Card className="p-4 border-l-4 border-l-cyan-500">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-cyan-500" />
              <h4 className="font-medium">Scalability</h4>
            </div>
            <p className="text-sm text-muted-foreground">Growth and adaptation capability</p>
          </Card>
        </div>
        
        <div className="bg-muted/50 p-4 rounded-lg">
          <p className="text-sm text-center text-muted-foreground">
            <strong>Why 6D?</strong> Each dimension reveals different aspects of AI intelligence, 
            giving you a complete understanding beyond simple accuracy scores.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "Reality Check Philosophy",
    subtitle: "We show honest assessments, not inflated claims",
    description: "Our Reality Check feature reveals the gap between marketing claims and actual performance.",
    icon: Eye,
    content: (
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-orange-600" />
              <span className="font-medium">Reality Check</span>
            </div>
            <p className="text-sm text-muted-foreground">Actual benchmark coverage</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-orange-600">32%</div>
            <div className="text-xs text-muted-foreground">vs. 94% claimed</div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-green-600">What we do</h4>
            <ul className="space-y-1 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-green-600" />
                Real-world testing
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-green-600" />
                Honest metrics
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-green-600" />
                Gap analysis
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-green-600" />
                Context-aware evaluation
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-red-600">What others show</h4>
            <ul className="space-y-1 text-sm">
              <li className="flex items-center gap-2">
                <X className="h-3 w-3 text-red-600" />
                Cherry-picked results
              </li>
              <li className="flex items-center gap-2">
                <X className="h-3 w-3 text-red-600" />
                Narrow benchmarks
              </li>
              <li className="flex items-center gap-2">
                <X className="h-3 w-3 text-red-600" />
                Marketing-focused metrics
              </li>
              <li className="flex items-center gap-2">
                <X className="h-3 w-3 text-red-600" />
                Overfitted performance
              </li>
            </ul>
          </div>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Our commitment:</strong> We believe in transparency over marketing. 
            You deserve to know how AI really performs in your specific use cases.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Quick Tour of Key Features",
    subtitle: "Discover what you can do with our platform",
    description: "From analysis to collaboration, here are the main areas you'll be working with.",
    icon: Compass,
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border border-primary/20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950/50 rounded-lg flex items-center justify-center">
                <Search className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">Ask AI Anything</h4>
                <p className="text-sm text-muted-foreground">Query your codebase with natural language</p>
              </div>
              <Badge variant="outline" className="pulse-animation">Try it</Badge>
            </div>
          </Card>
          
          <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-950/50 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">6D Deep Dive</h4>
                <p className="text-sm text-muted-foreground">Complete multi-dimensional analysis</p>
              </div>
              <Badge variant="outline">Analyze</Badge>
            </div>
          </Card>
          
          <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-950/50 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">Pattern Intelligence</h4>
                <p className="text-sm text-muted-foreground">Discover recurring issues and insights</p>
              </div>
              <Badge variant="outline">Explore</Badge>
            </div>
          </Card>
          
          <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-950/50 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">Team Collaboration</h4>
                <p className="text-sm text-muted-foreground">Share insights and discuss findings</p>
              </div>
              <Badge variant="outline">Share</Badge>
            </div>
          </Card>
        </div>
        
        <Separator />
        
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            <strong>Pro tip:</strong> Use <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded">⌘K</kbd> to quickly navigate anywhere
          </p>
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: "Ready for Your First Analysis?",
    subtitle: "Let's start with a simple question",
    description: "Try asking something about your code, and we'll show you the 6D intelligence at work.",
    icon: MessageSquare,
    content: (
      <div className="space-y-4">
        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Lightbulb className="h-4 w-4 text-white" />
            </div>
            <h4 className="font-medium text-green-800 dark:text-green-200">Suggested First Questions</h4>
          </div>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start text-left h-auto p-3" size="sm">
              <div className="text-left">
                <div className="font-medium">How secure is my authentication code?</div>
                <div className="text-xs text-muted-foreground">Security-focused analysis</div>
              </div>
            </Button>
            <Button variant="outline" className="w-full justify-start text-left h-auto p-3" size="sm">
              <div className="text-left">
                <div className="font-medium">Can you optimize my database queries?</div>
                <div className="text-xs text-muted-foreground">Performance optimization</div>
              </div>
            </Button>
            <Button variant="outline" className="w-full justify-start text-left h-auto p-3" size="sm">
              <div className="text-left">
                <div className="font-medium">What patterns do you see in my codebase?</div>
                <div className="text-xs text-muted-foreground">Pattern discovery</div>
              </div>
            </Button>
          </div>
        </div>
        
        <div className="text-center space-y-2">
          <p className="text-sm font-medium">What happens next?</p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>1. AI analyzes your code</span>
            <ArrowRight className="h-3 w-3" />
            <span>2. 6D evaluation</span>
            <ArrowRight className="h-3 w-3" />
            <span>3. Actionable insights</span>
          </div>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg text-center">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Ready to explore?</strong> After this tour, try the global search bar at the top of any page!
          </p>
        </div>
      </div>
    )
  }
];

export function OnboardingFlow({ isOpen, onClose, onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const step = onboardingSteps.find(s => s.id === currentStep);
  const progress = (currentStep / onboardingSteps.length) * 100;

  const handleNext = () => {
    if (currentStep < onboardingSteps.length) {
      setDirection('forward');
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setDirection('backward');
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    localStorage.setItem('hasCompletedOnboarding', 'true');
    onComplete();
    onClose();
  };

  const handleSkip = () => {
    localStorage.setItem('hasCompletedOnboarding', 'true');
    onClose();
  };

  if (!step) return null;

  const StepIcon = step.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <StepIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-left">{step.title}</DialogTitle>
                <DialogDescription className="text-left">{step.subtitle}</DialogDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSkip}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Step {currentStep} of {onboardingSteps.length}</span>
            <span className="text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <div className="py-4">
          <p className="text-muted-foreground mb-6">{step.description}</p>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ 
                opacity: 0, 
                x: direction === 'forward' ? 20 : -20 
              }}
              animate={{ 
                opacity: 1, 
                x: 0 
              }}
              exit={{ 
                opacity: 0, 
                x: direction === 'forward' ? -20 : 20 
              }}
              transition={{ 
                duration: 0.3,
                ease: "easeInOut"
              }}
            >
              {step.content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2 py-4">
          {onboardingSteps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index + 1)}
              className={`w-2 h-2 rounded-full transition-all ${
                index + 1 === currentStep 
                  ? 'bg-primary w-6' 
                  : index + 1 < currentStep 
                    ? 'bg-primary/60' 
                    : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Button>
          
          <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
            Skip tour
          </Button>
          
          <Button onClick={handleNext} className="gap-2">
            {currentStep === onboardingSteps.length ? 'Get Started' : 'Next'}
            {currentStep !== onboardingSteps.length && <ArrowRight className="h-4 w-4" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Hook to check if user has completed onboarding
export function useOnboarding() {
  const [hasCompleted, setHasCompleted] = useState(true); // Default to true to prevent flash
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const completed = localStorage.getItem('hasCompletedOnboarding') === 'true';
    setHasCompleted(completed);
    setIsLoading(false);
  }, []);

  const resetOnboarding = () => {
    localStorage.removeItem('hasCompletedOnboarding');
    setHasCompleted(false);
  };

  return {
    hasCompleted,
    isLoading,
    resetOnboarding
  };
}