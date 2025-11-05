# 🎨 Detailed Page Designs: State-of-the-Art Frontend

## Design System Reference (from figma-designs-newer)

**Color Palette:**
- Background: `#ffffff` (light) / `oklch(0.145 0 0)` (dark)
- Primary: `#030213` (dark blue-black)
- Secondary: `oklch(0.95 0.0058 264.53)` (light purple-gray)
- Muted: `#ececf0` (light gray)
- Border: `rgba(0, 0, 0, 0.1)` (subtle)
- Radius: `0.625rem` (10px)

**Visual Language:**
- Clean, minimal with subtle shadows
- Progress indicators and status badges
- Card-based layouts with proper spacing
- Professional typography with Inter font
- Smooth animations and transitions

---

## 🏠 **Page 1: Hero/Landing Page**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────┐
│                    Navigation                        │
├─────────────────────────────────────────────────────┤
│                                                     │
│    Hero Section                                     │
│    ┌─────────────┐  ┌───────────────────────────┐  │
│    │             │  │                           │  │
│    │   Value     │  │     Live Demo Preview     │  │
│    │   Prop      │  │   (Interactive Element)   │  │
│    │             │  │                           │  │
│    └─────────────┘  └───────────────────────────┘  │
│                                                     │
│    Social Proof + Trust Signals                    │
│                                                     │
├─────────────────────────────────────────────────────┤
│               Role Selection CTA                    │
└─────────────────────────────────────────────────────┘
```

### **Detailed Component Specifications**

#### **Navigation Bar**
```tsx
<header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div className="container mx-auto flex h-16 items-center justify-between px-6">
    <div className="flex items-center space-x-2">
      <Logo className="h-8 w-8" />
      <span className="text-xl font-semibold">Agentic Quality</span>
    </div>
    
    <nav className="hidden md:flex items-center space-x-8">
      <a href="#platform" className="text-sm font-medium transition-colors hover:text-primary">Platform</a>
      <a href="#solutions" className="text-sm font-medium transition-colors hover:text-primary">Solutions</a>
      <a href="#pricing" className="text-sm font-medium transition-colors hover:text-primary">Pricing</a>
    </nav>
    
    <div className="flex items-center space-x-4">
      <Button variant="ghost" size="sm">Sign In</Button>
      <Button size="sm" className="bg-primary text-primary-foreground">Start Trial</Button>
    </div>
  </div>
</header>
```

#### **Hero Section**
```tsx
<section className="relative overflow-hidden bg-gradient-to-br from-background to-secondary/20 py-24">
  <div className="container mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      
      {/* Value Proposition Side */}
      <div className="space-y-8">
        <div className="space-y-4">
          <Badge variant="secondary" className="text-xs font-medium">
            🚀 Now with Meta-Agentic AI
          </Badge>
          
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
            Cut annotation costs by{" "}
            <span className="bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
              70%
            </span>{" "}
            with AI agents
          </h1>
          
          <p className="text-xl text-muted-foreground leading-relaxed">
            Transform 15-minute manual tasks into 4-minute AI-assisted workflows. 
            Maintain human-quality results while scaling 5x faster.
          </p>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-chart-1">2.3M+</div>
            <div className="text-sm text-muted-foreground">Annotations Processed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-chart-2">70%</div>
            <div className="text-sm text-muted-foreground">Time Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-chart-3">$2.1M</div>
            <div className="text-sm text-muted-foreground">Cost Savings</div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Trusted by industry leaders</p>
          <div className="flex items-center space-x-8 opacity-70">
            <img src="/logos/company1.png" alt="Company 1" className="h-8 grayscale" />
            <img src="/logos/company2.png" alt="Company 2" className="h-8 grayscale" />
            <img src="/logos/company3.png" alt="Company 3" className="h-8 grayscale" />
          </div>
        </div>
      </div>

      {/* Interactive Demo Preview */}
      <div className="relative">
        <Card className="p-6 shadow-xl border-0 bg-card/95 backdrop-blur">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Live Platform Preview</CardTitle>
              <Badge variant="outline" className="text-xs">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Mini Upload Demo */}
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center space-y-2">
              <Paperclip className="h-6 w-6 mx-auto text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Drop your document to see AI extraction</p>
              <Button size="sm" variant="outline">Try Sample Document</Button>
            </div>
            
            {/* Progress Preview */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>AI Processing</span>
                <span>3.2s remaining</span>
              </div>
              <Progress value={67} className="h-2" />
            </div>
            
            {/* Results Preview */}
            <div className="bg-secondary/50 rounded-lg p-3 text-sm">
              <div className="font-medium mb-2">✨ Extracted 127 requirements</div>
              <div className="text-muted-foreground">
                • 23 functional requirements identified<br/>
                • 15 performance criteria found<br/>
                • 8 integration points detected
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Floating elements for visual interest */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-chart-1/10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-chart-2/10 rounded-full blur-xl"></div>
      </div>
    </div>
  </div>
</section>
```

#### **Role Selection CTA**
```tsx
<section className="py-16 bg-muted/30">
  <div className="container mx-auto px-6">
    <div className="text-center space-y-8">
      <h2 className="text-3xl font-bold">Choose Your Journey</h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Get a personalized demo based on your role and needs
      </p>
      
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        
        {/* Business User */}
        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/50">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-chart-1/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-chart-1" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Business Leader</h3>
              <p className="text-sm text-muted-foreground">See ROI, implementation timeline, and business impact</p>
            </div>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Cost reduction calculator</li>
              <li>• Implementation roadmap</li>
              <li>• Industry case studies</li>
            </ul>
            <Button className="w-full">Explore Business Value</Button>
          </div>
        </Card>
        
        {/* Technical User */}
        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/50">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center">
              <Code className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Technical Decision Maker</h3>
              <p className="text-sm text-muted-foreground">Deep dive into architecture, APIs, and integration</p>
            </div>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• System architecture</li>
              <li>• API documentation</li>
              <li>• Security & compliance</li>
            </ul>
            <Button className="w-full">Explore Technical Details</Button>
          </div>
        </Card>
        
        {/* End User */}
        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/50">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-chart-3" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Platform User</h3>
              <p className="text-sm text-muted-foreground">Try actual workflows and see user experience</p>
            </div>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Interactive workflows</li>
              <li>• Performance metrics</li>
              <li>• Training requirements</li>
            </ul>
            <Button className="w-full">Try User Experience</Button>
          </div>
        </Card>
      </div>
    </div>
  </div>
</section>
```

---

## 📋 **Page 2: Interactive Demo Flow**

### **Overall Flow Structure**
```
Progress: [Upload] → [AI Agents] → [Workflow] → [Results]

Each step has:
- Progress breadcrumbs at top
- Main content area (left side)
- Context panel (right side)
- Navigation controls (bottom)
```

### **Step 1: Upload & Extract**
```tsx
<div className="min-h-screen bg-background">
  {/* Progress Header */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    <div className="container mx-auto px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Homepage
          </Button>
        </div>
        
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">1</div>
            <span className="font-medium">Upload & Extract</span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center space-x-2 opacity-50">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm">2</div>
            <span className="text-muted-foreground">AI Agents</span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center space-x-2 opacity-50">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm">3</div>
            <span className="text-muted-foreground">Workflow</span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center space-x-2 opacity-50">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm">4</div>
            <span className="text-muted-foreground">Results</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-xs">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            3 minutes remaining
          </Badge>
        </div>
      </div>
    </div>
  </header>

  <div className="container mx-auto px-6 py-8">
    <div className="grid lg:grid-cols-3 gap-8">
      
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Upload Your Document</h1>
          <p className="text-lg text-muted-foreground">
            Upload a requirements document, specification, or guideline. Our AI will extract key requirements and create relevant agents.
          </p>
        </div>

        {/* Upload Area */}
        <Card className="p-8">
          <div 
            className="border-2 border-dashed border-border rounded-lg p-12 text-center space-y-6 
                       hover:border-primary/50 transition-colors cursor-pointer"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Drop your document here</h3>
              <p className="text-muted-foreground">
                Supports PDF, DOCX, TXT files up to 10MB
              </p>
            </div>
            
            <div className="flex items-center justify-center space-x-4">
              <Button size="lg">Choose File</Button>
              <span className="text-sm text-muted-foreground">or</span>
              <Button variant="outline" size="lg">Try Sample Document</Button>
            </div>
            
            {/* Sample Options */}
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">Quick Start Examples:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Medical Imaging Guidelines
                </Badge>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Financial Document Requirements
                </Badge>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Customer Support Standards
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Context Panel */}
      <div className="space-y-6">
        <Card className="p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">What Happens Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-chart-1/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-chart-1">1</span>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-sm">AI Analysis</p>
                <p className="text-xs text-muted-foreground">Extract requirements and identify patterns</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-chart-2/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-chart-2">2</span>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-sm">Agent Creation</p>
                <p className="text-xs text-muted-foreground">Generate specialized AI agents for each requirement</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-chart-3/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-chart-3">3</span>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-sm">Workflow Assembly</p>
                <p className="text-xs text-muted-foreground">Connect agents into optimized workflows</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="p-6 bg-muted/30">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center">
              <Shield className="h-5 w-5 mr-2 text-green-600" />
              Security & Privacy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>• Your documents are processed securely</p>
            <p>• No data is stored permanently</p>
            <p>• Enterprise-grade encryption</p>
            <p>• GDPR & SOC2 compliant</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</div>
```

This detailed design continues the polished aesthetic from your Figma designs with:

1. **Consistent Visual Language**: Using the exact color variables and styling patterns
2. **Professional Polish**: Subtle shadows, proper spacing, smooth transitions
3. **Progressive Disclosure**: Information revealed as needed without overwhelming
4. **Interactive Elements**: Hover states, loading indicators, clear feedback
5. **Trust Building**: Security badges, progress indicators, clear next steps

Would you like me to continue with the remaining pages (AI Agents Creation, Workflow Builder, and Results Dashboard) using this same detailed approach?