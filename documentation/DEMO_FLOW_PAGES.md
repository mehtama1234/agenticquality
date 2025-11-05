# 🤖 Demo Flow Pages: AI Agent Creation & Workflow Builder

## **Step 2: AI Agent Creation Theater**

### **Live Agent Creation Experience**
```tsx
<div className="min-h-screen bg-background">
  {/* Progress Header - same as previous */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    {/* Progress breadcrumbs with Step 2 active */}
  </header>

  <div className="container mx-auto px-6 py-8">
    <div className="grid lg:grid-cols-3 gap-8">
      
      {/* Main Theater Area */}
      <div className="lg:col-span-2 space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Watch AI Create Your Agents</h1>
          <p className="text-lg text-muted-foreground">
            Our AI analyzes your requirements and creates specialized agents in real-time. 
            Each agent is custom-built for your specific needs.
          </p>
        </div>

        {/* Live Creation Theater */}
        <div className="space-y-6">
          
          {/* Document Analysis Results */}
          <Card className="p-6">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-chart-1" />
                  Document Analysis Complete
                </CardTitle>
                <Badge variant="outline" className="text-xs text-green-600">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  127 requirements extracted
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-chart-1/5 rounded-lg">
                  <div className="text-2xl font-bold text-chart-1">23</div>
                  <div className="text-sm text-muted-foreground">Functional Requirements</div>
                </div>
                <div className="text-center p-4 bg-chart-2/5 rounded-lg">
                  <div className="text-2xl font-bold text-chart-2">15</div>
                  <div className="text-sm text-muted-foreground">Performance Criteria</div>
                </div>
                <div className="text-center p-4 bg-chart-3/5 rounded-lg">
                  <div className="text-2xl font-bold text-chart-3">8</div>
                  <div className="text-sm text-muted-foreground">Integration Points</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Agent Creation Progress */}
          <Card className="p-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center">
                <Bot className="h-5 w-5 mr-2 text-primary" />
                Creating Specialized Agents
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Agent 1: Image Analysis Agent */}
              <div className="border rounded-lg p-4 bg-muted/20">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-chart-1/10 rounded-lg flex items-center justify-center">
                      <Eye className="h-5 w-5 text-chart-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Medical Image Analysis Agent</h3>
                      <p className="text-sm text-muted-foreground">Specialized for pneumonia detection in chest X-rays</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    Creating...
                  </Badge>
                </div>
                
                {/* Live Code Generation */}
                <div className="bg-gray-900 rounded-lg p-4 text-sm font-mono">
                  <div className="text-green-400 mb-2"># Generating medical image analysis agent...</div>
                  <div className="text-white">
                    <TypewriterText 
                      text="class MedicalImageAgent:
    def __init__(self):
        self.model = load_pretrained_model('pneumonia_detection_v2')
        self.confidence_threshold = 0.94
        
    def analyze_xray(self, image_path):
        # Load and preprocess image
        image = preprocess_medical_image(image_path)
        
        # Run inference
        prediction = self.model.predict(image)
        confidence = prediction.confidence
        
        return {
            'finding': prediction.class_name,
            'confidence': confidence,
            'explanation': self.generate_explanation(prediction)
        }"
                      speed={30}
                    />
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>Accuracy: <span className="font-medium text-foreground">94.5%</span></span>
                    <span>Speed: <span className="font-medium text-foreground">312ms</span></span>
                    <span>Confidence: <span className="font-medium text-foreground">High</span></span>
                  </div>
                  <Button size="sm" variant="outline">View Details</Button>
                </div>
              </div>

              {/* Agent 2: Requirements Extractor */}
              <div className="border rounded-lg p-4 bg-muted/20">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                      <FileSearch className="h-5 w-5 text-chart-2" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Requirements Extraction Agent</h3>
                      <p className="text-sm text-muted-foreground">Extracts and structures requirements from documents</p>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Ready</Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>Training Progress</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="font-medium">91.2%</div>
                      <div className="text-muted-foreground">Precision</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">88.7%</div>
                      <div className="text-muted-foreground">Recall</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">89.9%</div>
                      <div className="text-muted-foreground">F1 Score</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agent 3: Quality Validator (In Queue) */}
              <div className="border rounded-lg p-4 opacity-60">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Shield className="h-5 w-5 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-600">Quality Validation Agent</h3>
                      <p className="text-sm text-muted-foreground">Ensures annotation quality and consistency</p>
                    </div>
                  </div>
                  <Badge variant="secondary">In Queue</Badge>
                </div>
              </div>
            </CardContent>
            
            {/* Overall Progress */}
            <CardFooter className="pt-6">
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Agent Creation Progress</span>
                  <span>2 of 5 agents ready</span>
                </div>
                <Progress value={40} className="h-2" />
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm">Pause Creation</Button>
                  <span className="text-xs text-muted-foreground">Estimated time: 2m 30s remaining</span>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Context Panel */}
      <div className="space-y-6">
        <Card className="p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Agent Capabilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Multi-modal Processing</span>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <span>Real-time Inference</span>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <span>Confidence Scoring</span>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <span>Human-in-the-loop</span>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <span>Auto-scaling</span>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Performance Targets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Accuracy Target</span>
                  <span className="font-medium">95%</span>
                </div>
                <Progress value={94.5} className="h-2" />
                <div className="text-xs text-muted-foreground">Current: 94.5%</div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Response Time</span>
                  <span className="font-medium">&lt;500ms</span>
                </div>
                <Progress value={62} className="h-2" />
                <div className="text-xs text-muted-foreground">Current: 312ms</div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Throughput</span>
                  <span className="font-medium">10k/hour</span>
                </div>
                <Progress value={85} className="h-2" />
                <div className="text-xs text-muted-foreground">Current: 8.5k/hour</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="p-6 bg-chart-1/5">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center text-chart-1">
              <Zap className="h-5 w-5 mr-2" />
              Speed Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Button variant="outline" size="sm" className="w-full">
                <FastForward className="h-4 w-4 mr-2" />
                Skip Animation
              </Button>
              <div className="space-y-2">
                <label className="text-sm font-medium">Playback Speed</label>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">1x</Button>
                  <Button size="sm" variant="default">2x</Button>
                  <Button size="sm" variant="outline">4x</Button>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Pause className="h-4 w-4 mr-2" />
                Pause Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>

    {/* Bottom Navigation */}
    <div className="mt-8 flex items-center justify-between">
      <Button variant="outline">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Upload
      </Button>
      
      <div className="flex items-center space-x-4">
        <span className="text-sm text-muted-foreground">
          Creating agents... 2m 30s remaining
        </span>
        <Button>
          Continue to Workflow Builder
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  </div>
</div>
```

## **Step 3: Workflow Builder**

### **Interactive Drag-and-Drop Canvas**
```tsx
<div className="min-h-screen bg-background">
  {/* Progress Header */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    {/* Progress breadcrumbs with Step 3 active */}
  </header>

  <div className="h-[calc(100vh-80px)] flex">
    
    {/* Agent Library Sidebar */}
    <div className="w-80 border-r border-border bg-card/30 p-4 space-y-6">
      <div className="space-y-2">
        <h2 className="font-semibold text-lg">Agent Library</h2>
        <p className="text-sm text-muted-foreground">Drag agents to build your workflow</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search agents..."
          className="pl-10"
        />
      </div>

      {/* Agent Categories */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Your Agents</h3>
          <div className="space-y-2">
            
            {/* Draggable Agent Cards */}
            <div 
              className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-grab hover:shadow-sm transition-shadow bg-background"
              draggable
            >
              <div className="w-8 h-8 bg-chart-1/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Eye className="h-4 w-4 text-chart-1" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">Medical Image Agent</div>
                <div className="text-xs text-muted-foreground truncate">Pneumonia detection</div>
              </div>
            </div>

            <div 
              className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-grab hover:shadow-sm transition-shadow bg-background"
              draggable
            >
              <div className="w-8 h-8 bg-chart-2/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileSearch className="h-4 w-4 text-chart-2" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">Requirements Agent</div>
                <div className="text-xs text-muted-foreground truncate">Document extraction</div>
              </div>
            </div>

            <div 
              className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-grab hover:shadow-sm transition-shadow bg-background"
              draggable
            >
              <div className="w-8 h-8 bg-chart-3/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="h-4 w-4 text-chart-3" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">Quality Validator</div>
                <div className="text-xs text-muted-foreground truncate">Consistency checks</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Pre-built Agents</h3>
          <div className="space-y-2">
            <div 
              className="flex items-center space-x-3 p-3 border border-dashed border-border rounded-lg cursor-grab hover:border-primary/50 transition-colors opacity-75"
              draggable
            >
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Database className="h-4 w-4 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">Data Connector</div>
                <div className="text-xs text-muted-foreground truncate">API integration</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Main Canvas Area */}
    <div className="flex-1 flex flex-col">
      
      {/* Canvas Toolbar */}
      <div className="border-b border-border bg-muted/30 p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="font-semibold text-lg">Workflow Builder</h1>
            <p className="text-sm text-muted-foreground">Connect your agents to create an automated workflow</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button size="sm">
              <Play className="h-4 w-4 mr-2" />
              Test Workflow
            </Button>
          </div>
        </div>
      </div>

      {/* React Flow Canvas */}
      <div className="flex-1 relative bg-dot-pattern">
        {/* Canvas would use React Flow here */}
        <div className="absolute inset-0 p-8">
          
          {/* Workflow Nodes */}
          <div className="space-y-8">
            
            {/* Input Node */}
            <div className="flex justify-center">
              <div className="bg-background border-2 border-primary rounded-lg p-4 w-64 shadow-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Upload className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Document Input</div>
                    <div className="text-sm text-muted-foreground">medical_guidelines.pdf</div>
                  </div>
                </div>
                <div className="w-6 h-6 bg-primary rounded-full absolute -bottom-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Connected Line */}
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-border"></div>
            </div>

            {/* Processing Agents Row */}
            <div className="flex justify-center space-x-12">
              
              {/* Medical Image Agent */}
              <div className="bg-background border-2 border-chart-1 rounded-lg p-4 w-56 shadow-lg relative">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-chart-1/10 rounded-lg flex items-center justify-center">
                    <Eye className="h-5 w-5 text-chart-1" />
                  </div>
                  <div>
                    <div className="font-semibold">Medical Image Agent</div>
                    <div className="text-sm text-muted-foreground">94.5% accuracy</div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Analyzes X-rays for pneumonia detection
                </div>
                
                {/* Connection Points */}
                <div className="w-6 h-6 bg-chart-1 rounded-full absolute -top-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
                <div className="w-6 h-6 bg-chart-1 rounded-full absolute -bottom-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
              </div>

              {/* Requirements Agent */}
              <div className="bg-background border-2 border-chart-2 rounded-lg p-4 w-56 shadow-lg relative">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                    <FileSearch className="h-5 w-5 text-chart-2" />
                  </div>
                  <div>
                    <div className="font-semibold">Requirements Agent</div>
                    <div className="text-sm text-muted-foreground">89.9% F1 score</div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Extracts structured requirements
                </div>
                
                {/* Connection Points */}
                <div className="w-6 h-6 bg-chart-2 rounded-full absolute -top-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
                <div className="w-6 h-6 bg-chart-2 rounded-full absolute -bottom-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Connection Lines */}
            <div className="flex justify-center space-x-12">
              <div className="w-0.5 h-8 bg-border"></div>
              <div className="w-0.5 h-8 bg-border"></div>
            </div>

            {/* Quality Validator */}
            <div className="flex justify-center">
              <div className="bg-background border-2 border-chart-3 rounded-lg p-4 w-64 shadow-lg relative">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-chart-3" />
                  </div>
                  <div>
                    <div className="font-semibold">Quality Validator</div>
                    <div className="text-sm text-muted-foreground">Real-time validation</div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Ensures annotation quality and consistency
                </div>
                
                {/* Connection Points */}
                <div className="w-6 h-6 bg-chart-3 rounded-full absolute -top-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
                <div className="w-6 h-6 bg-chart-3 rounded-full absolute -bottom-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Connection Line */}
            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-border"></div>
            </div>

            {/* Output Node */}
            <div className="flex justify-center">
              <div className="bg-background border-2 border-green-500 rounded-lg p-4 w-64 shadow-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold">Final Output</div>
                    <div className="text-sm text-muted-foreground">Validated annotations</div>
                  </div>
                </div>
                <div className="w-6 h-6 bg-green-500 rounded-full absolute -top-3 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Workflow Validation Overlay */}
          <div className="absolute top-4 right-4">
            <Card className="p-4 bg-green-50 border-green-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-green-800">Workflow Valid</span>
              </div>
              <p className="text-xs text-green-700 mt-1">All connections verified</p>
            </Card>
          </div>
        </div>
      </div>
    </div>

    {/* Properties Panel */}
    <div className="w-80 border-l border-border bg-card/30 p-4 space-y-6">
      <div className="space-y-2">
        <h2 className="font-semibold text-lg">Workflow Properties</h2>
        <p className="text-sm text-muted-foreground">Configure your workflow settings</p>
      </div>

      <Card className="p-4">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Performance Estimate</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Throughput</span>
              <span className="text-sm font-medium">2,400 docs/hour</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Average Processing Time</span>
              <span className="text-sm font-medium">4.2 minutes</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Estimated Accuracy</span>
              <span className="text-sm font-medium">91.8%</span>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <div className="text-sm font-medium">Cost Analysis</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Per document:</span>
                <span>$0.12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">vs. Manual:</span>
                <span className="text-green-600">-73% ($0.45 → $0.12)</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="p-4">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Workflow Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Confidence Threshold</label>
              <div className="px-3 py-2 border border-border rounded-md">
                <input 
                  type="range" 
                  min="0.8" 
                  max="0.99" 
                  step="0.01" 
                  defaultValue="0.94"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>80%</span>
                  <span className="font-medium">94%</span>
                  <span>99%</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Human-in-the-loop</label>
              <input type="checkbox" defaultChecked className="rounded" />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Auto-scaling</label>
              <input type="checkbox" defaultChecked className="rounded" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>

  {/* Bottom Action Bar */}
  <div className="border-t border-border bg-card/50 p-4">
    <div className="container mx-auto flex items-center justify-between">
      <Button variant="outline">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Agent Creation
      </Button>
      
      <div className="flex items-center space-x-4">
        <Button variant="outline">
          <Play className="h-4 w-4 mr-2" />
          Test Workflow
        </Button>
        <Button>
          View Results & ROI
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  </div>
</div>
```

This continues the same polished aesthetic with:

1. **Live Code Generation**: Typewriter effect showing real agent creation
2. **Progress Visualization**: Clear status for each agent being created  
3. **Interactive Canvas**: Drag-and-drop workflow builder with real-time validation
4. **Performance Metrics**: Live feedback on workflow efficiency
5. **Speed Controls**: User can skip, pause, or adjust playback speed

The design maintains the professional polish from your Figma designs while creating an engaging, interactive experience that builds confidence in the platform's capabilities.