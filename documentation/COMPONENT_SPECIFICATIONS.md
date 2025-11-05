# 🧱 Detailed Component Specifications

## **Universal Design System** (Using Figma Aesthetic)

### **Color System**
```css
:root {
  /* Base Colors */
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --card: #ffffff;
  --primary: #030213;
  --secondary: oklch(0.95 0.0058 264.53);
  --muted: #ececf0;
  --border: rgba(0, 0, 0, 0.1);
  
  /* Chart Colors */
  --chart-1: oklch(0.646 0.222 41.116); /* Orange/Red */
  --chart-2: oklch(0.6 0.118 184.704);   /* Blue/Teal */
  --chart-3: oklch(0.398 0.07 227.392);  /* Dark Blue */
  --chart-4: oklch(0.828 0.189 84.429);  /* Yellow/Green */
  
  /* Spacing */
  --radius: 0.625rem; /* 10px */
}
```

### **Typography Scale**
```css
.text-hero { font-size: 3.75rem; line-height: 1; } /* 60px */
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; } /* 36px */
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; } /* 30px */
.text-xl { font-size: 1.25rem; line-height: 1.75rem; } /* 20px */
.text-lg { font-size: 1.125rem; line-height: 1.75rem; } /* 18px */
.text-base { font-size: 1rem; line-height: 1.5rem; } /* 16px */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; } /* 14px */
.text-xs { font-size: 0.75rem; line-height: 1rem; } /* 12px */
```

---

## **Core Component Library**

### **1. Hero Value Proposition Component**
```tsx
interface HeroValuePropProps {
  headline: string;
  subheadline: string;
  metrics: Array<{
    value: string;
    label: string;
    description?: string;
  }>;
  ctaText: string;
  secondaryCta?: string;
  socialProof?: {
    logos: string[];
    testimonial?: string;
  };
}

export function HeroValueProp({ 
  headline, 
  subheadline, 
  metrics, 
  ctaText, 
  secondaryCta,
  socialProof 
}: HeroValuePropProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background to-secondary/20 py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Value Proposition Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-xs font-medium">
                🚀 Now with Meta-Agentic AI
              </Badge>
              
              <h1 className="text-4xl lg:text-hero font-bold tracking-tight">
                {headline.split(' ').map((word, i) => {
                  const isHighlight = word.includes('%') || word.includes('$') || !isNaN(Number(word.replace(/[^\d]/g, '')));
                  return isHighlight ? (
                    <span key={i} className="bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
                      {word}{' '}
                    </span>
                  ) : (
                    <span key={i}>{word} </span>
                  );
                })}
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                {subheadline}
              </p>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-3 gap-6">
              {metrics.map((metric, i) => (
                <div key={i} className="text-center">
                  <div className={`text-2xl font-bold text-chart-${i + 1}`}>
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metric.label}
                  </div>
                  {metric.description && (
                    <div className="text-xs text-muted-foreground/70 mt-1">
                      {metric.description}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="px-8">
                {ctaText}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              {secondaryCta && (
                <Button variant="outline" size="lg" className="px-8">
                  {secondaryCta}
                </Button>
              )}
            </div>

            {/* Social Proof */}
            {socialProof && (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Trusted by industry leaders</p>
                <div className="flex items-center space-x-8 opacity-70">
                  {socialProof.logos.map((logo, i) => (
                    <img key={i} src={logo} alt={`Company ${i + 1}`} className="h-8 grayscale" />
                  ))}
                </div>
                {socialProof.testimonial && (
                  <blockquote className="text-sm italic text-muted-foreground border-l-4 border-primary/20 pl-4">
                    {socialProof.testimonial}
                  </blockquote>
                )}
              </div>
            )}
          </div>

          {/* Interactive Demo Preview - Component passed as children */}
          <div className="relative">
            {/* This would contain the LiveDemoPreview component */}
          </div>
        </div>
      </div>
    </section>
  );
}
```

### **2. Progress Breadcrumbs Component**
```tsx
interface Step {
  id: string;
  name: string;
  description?: string;
  status: 'completed' | 'current' | 'upcoming';
  estimatedTime?: string;
}

interface ProgressBreadcrumbsProps {
  steps: Step[];
  allowSkipping?: boolean;
  showEstimatedTime?: boolean;
  onStepClick?: (stepId: string) => void;
}

export function ProgressBreadcrumbs({ 
  steps, 
  allowSkipping = false, 
  showEstimatedTime = false,
  onStepClick 
}: ProgressBreadcrumbsProps) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Back Button */}
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Homepage
          </Button>
          
          {/* Progress Steps */}
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => {
              const isClickable = allowSkipping && onStepClick;
              const stepNumber = index + 1;
              
              return (
                <React.Fragment key={step.id}>
                  <div 
                    className={cn(
                      "flex items-center space-x-2 transition-all",
                      isClickable && "cursor-pointer hover:opacity-80",
                      step.status === 'upcoming' && "opacity-50"
                    )}
                    onClick={() => isClickable && onStepClick(step.id)}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                      step.status === 'completed' && "bg-green-600 text-white",
                      step.status === 'current' && "bg-primary text-primary-foreground",
                      step.status === 'upcoming' && "bg-muted text-muted-foreground"
                    )}>
                      {step.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        stepNumber
                      )}
                    </div>
                    <div className="space-y-0">
                      <span className={cn(
                        "font-medium text-sm",
                        step.status === 'upcoming' && "text-muted-foreground"
                      )}>
                        {step.name}
                      </span>
                      {step.description && (
                        <div className="text-xs text-muted-foreground">
                          {step.description}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Separator */}
                  {index < steps.length - 1 && (
                    <div className="w-px h-4 bg-border"></div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          
          {/* Time Estimate */}
          {showEstimatedTime && (
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                {steps.find(s => s.status === 'current')?.estimatedTime || '3 minutes remaining'}
              </Badge>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
```

### **3. Live Typing Animation Component**
```tsx
interface TypewriterTextProps {
  text: string;
  speed?: number; // Characters per second
  startDelay?: number;
  className?: string;
  onComplete?: () => void;
  highlight?: Array<{ start: number; end: number; className: string }>;
}

export function TypewriterText({ 
  text, 
  speed = 50, 
  startDelay = 0, 
  className = "",
  onComplete,
  highlight = []
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      let currentIndex = 0;
      const interval = setInterval(() => {
        setDisplayText(text.slice(0, currentIndex + 1));
        currentIndex++;
        
        if (currentIndex >= text.length) {
          clearInterval(interval);
          setIsComplete(true);
          onComplete?.();
        }
      }, 1000 / speed);
      
      return () => clearInterval(interval);
    }, startDelay);
    
    return () => clearTimeout(timer);
  }, [text, speed, startDelay, onComplete]);
  
  // Apply highlighting to completed text
  const renderText = () => {
    if (highlight.length === 0) return displayText;
    
    let result = displayText;
    highlight.forEach(({ start, end, className }) => {
      if (displayText.length > start) {
        const beforeHighlight = result.slice(0, start);
        const highlightText = result.slice(start, Math.min(end, displayText.length));
        const afterHighlight = result.slice(Math.min(end, displayText.length));
        
        result = beforeHighlight + 
                 `<span class="${className}">${highlightText}</span>` + 
                 afterHighlight;
      }
    });
    
    return <div dangerouslySetInnerHTML={{ __html: result }} />;
  };
  
  return (
    <div className={className}>
      {renderText()}
      {!isComplete && <span className="animate-pulse">|</span>}
    </div>
  );
}
```

### **4. Interactive ROI Calculator Component**
```tsx
interface ROICalculatorProps {
  defaultValues?: {
    monthlyVolume: number;
    costPerDocument: number;
    teamSize: number;
  };
  onCalculationChange?: (results: ROIResults) => void;
}

interface ROIResults {
  currentMonthlyCost: number;
  aiMonthlyCost: number;
  monthlySavings: number;
  annualROI: number;
  breakEvenMonths: number;
}

export function ROICalculator({ defaultValues, onCalculationChange }: ROICalculatorProps) {
  const [inputs, setInputs] = useState({
    monthlyVolume: defaultValues?.monthlyVolume || 1000,
    costPerDocument: defaultValues?.costPerDocument || 0.45,
    teamSize: defaultValues?.teamSize || 3
  });
  
  const results = useMemo((): ROIResults => {
    const currentMonthlyCost = inputs.monthlyVolume * inputs.costPerDocument;
    const aiCostPerDocument = inputs.costPerDocument * 0.27; // 73% reduction
    const aiMonthlyCost = inputs.monthlyVolume * aiCostPerDocument;
    const monthlySavings = currentMonthlyCost - aiMonthlyCost;
    const implementationCost = 15000; // Base implementation cost
    const annualSavings = monthlySavings * 12;
    const annualROI = ((annualSavings - implementationCost) / implementationCost) * 100;
    const breakEvenMonths = implementationCost / monthlySavings;
    
    return {
      currentMonthlyCost,
      aiMonthlyCost,
      monthlySavings,
      annualROI,
      breakEvenMonths
    };
  }, [inputs]);
  
  useEffect(() => {
    onCalculationChange?.(results);
  }, [results, onCalculationChange]);
  
  return (
    <Card className="p-6">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center">
          <Calculator className="h-5 w-5 mr-2 text-chart-1" />
          Personalized ROI Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Input Parameters */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Monthly Document Volume</label>
            <Input 
              type="number" 
              value={inputs.monthlyVolume}
              onChange={(e) => setInputs(prev => ({ 
                ...prev, 
                monthlyVolume: Number(e.target.value) 
              }))}
              className="w-full" 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Current Cost per Document</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">$</span>
              <Input 
                type="number" 
                value={inputs.costPerDocument}
                onChange={(e) => setInputs(prev => ({ 
                  ...prev, 
                  costPerDocument: Number(e.target.value) 
                }))}
                step="0.01" 
                className="w-full pl-8" 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Team Size (FTE)</label>
            <Input 
              type="number" 
              value={inputs.teamSize}
              onChange={(e) => setInputs(prev => ({ 
                ...prev, 
                teamSize: Number(e.target.value) 
              }))}
              className="w-full" 
            />
          </div>
        </div>

        <Separator />

        {/* Calculated Results */}
        <div className="space-y-4">
          <h4 className="font-semibold">Your Results</h4>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <div className="text-muted-foreground">Current Monthly Cost</div>
              <div className="text-2xl font-bold">
                ${results.currentMonthlyCost.toLocaleString()}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">With AI Agents</div>
              <div className="text-2xl font-bold text-green-600">
                ${results.aiMonthlyCost.toLocaleString()}
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="text-muted-foreground">Monthly Savings</div>
              <div className="text-xl font-bold text-chart-2">
                ${results.monthlySavings.toLocaleString()}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-muted-foreground">Annual ROI</div>
              <div className="text-xl font-bold text-chart-3">
                {results.annualROI.toFixed(0)}%
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-sm font-medium text-green-800 mb-1">
              Break-even Point
            </div>
            <div className="text-lg font-bold text-green-900">
              {results.breakEvenMonths.toFixed(1)} months
            </div>
            <div className="text-xs text-green-700">
              Based on implementation costs
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

### **5. Confidence Score Indicator Component**
```tsx
interface ConfidenceIndicatorProps {
  score: number; // 0-1 range
  explanation?: string;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ConfidenceIndicator({ 
  score, 
  explanation, 
  showDetails = false,
  size = 'md',
  className 
}: ConfidenceIndicatorProps) {
  const percentage = Math.round(score * 100);
  
  const getColorClass = () => {
    if (score >= 0.9) return 'text-green-600 bg-green-100';
    if (score >= 0.75) return 'text-blue-600 bg-blue-100';
    if (score >= 0.6) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };
  
  const getIcon = () => {
    if (score >= 0.9) return '🟢';
    if (score >= 0.75) return '🔵';
    if (score >= 0.6) return '🟡';
    return '🔴';
  };
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2'
  };
  
  return (
    <div className={cn("inline-flex items-center space-x-2", className)}>
      <Badge 
        variant="outline" 
        className={cn(
          sizeClasses[size],
          getColorClass(),
          "font-medium"
        )}
      >
        <span className="mr-1">{getIcon()}</span>
        {percentage}% confident
      </Badge>
      
      {explanation && showDetails && (
        <Tooltip>
          <TooltipTrigger>
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-sm max-w-xs">{explanation}</p>
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}
```

---

## **Animation Specifications**

### **Loading States**
```tsx
// Skeleton loading components
export function AgentCreationSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-3 w-[150px]" />
        </div>
      </div>
      <Skeleton className="h-20 w-full" />
      <div className="flex justify-between">
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-4 w-[80px]" />
      </div>
    </div>
  );
}

// Progress animations
export function ProgressAnimation({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [currentValue, setCurrentValue] = useState(0);
  
  useEffect(() => {
    const increment = value / (duration / 50);
    const timer = setInterval(() => {
      setCurrentValue(prev => {
        const next = prev + increment;
        if (next >= value) {
          clearInterval(timer);
          return value;
        }
        return next;
      });
    }, 50);
    
    return () => clearInterval(timer);
  }, [value, duration]);
  
  return <Progress value={currentValue} className="h-2 transition-all" />;
}
```

### **Interaction Feedback**
```css
/* Smooth hover effects */
.interactive-element {
  transition: all 0.2s ease;
}

.interactive-element:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Button press feedback */
.button-press {
  transition: transform 0.1s ease;
}

.button-press:active {
  transform: scale(0.98);
}

/* Loading pulse */
.pulse-loading {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```

This component library maintains the professional aesthetic from your Figma designs while providing the interactive, engaging experience needed for a state-of-the-art frontend.