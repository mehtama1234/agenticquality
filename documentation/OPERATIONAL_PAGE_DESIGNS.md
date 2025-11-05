# 🎨 Operational Role Page Designs: AI Annotation Pipeline

## **Design System Foundation** (Using Figma Aesthetic)
```css
/* Core Colors from figma-designs-newer */
--background: #ffffff;
--foreground: oklch(0.145 0 0);  /* Dark blue-black */
--card: #ffffff;
--card-foreground: oklch(0.145 0 0);
--primary: #030213;
--secondary: oklch(0.95 0.0058 264.53);
--muted: #ececf0;
--border: rgba(0, 0, 0, 0.1);
--radius: 0.625rem;

/* Status Colors */
--success: #10b981;
--warning: #f59e0b; 
--error: #ef4444;
--info: #3b82f6;
```

---

## **🔬 AI Engineer: Agent Creation & Optimization**

### **Main Dashboard Layout**
```tsx
<div className="min-h-screen bg-background">
  {/* Top Navigation */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    <div className="container mx-auto px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-6">
        <h1 className="text-xl font-semibold text-foreground">AI Agent Workshop</h1>
        <nav className="flex items-center space-x-4">
          <Button variant="ghost" className="text-sm">Workflows</Button>
          <Button variant="ghost" className="text-sm">Agent Library</Button>
          <Button variant="ghost" className="text-sm">Performance</Button>
          <Button variant="default" className="text-sm">+ Create Agent</Button>
        </nav>
      </div>
      
      {/* Live System Status */}
      <div className="flex items-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span>847 agents active</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-warning rounded-full"></div>
          <span>3 need attention</span>
        </div>
      </div>
    </div>
  </header>

  {/* Main Content Grid */}
  <div className="container mx-auto px-6 py-8">
    <div className="grid grid-cols-12 gap-6">
      
      {/* Left Panel: Current Workflows */}
      <div className="col-span-4">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Active Workflows
              <Badge variant="secondary">12 running</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Workflow Item */}
            <div className="border border-border rounded-lg p-4 hover:bg-muted/20 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">Medical Image Analysis</h4>
                <Badge className="bg-success/10 text-success border-success/20">94.2%</Badge>
              </div>
              <div className="text-xs text-muted-foreground mb-3">
                Vision • 23,847 processed today
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                  <span>3 agents performing well</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-xs mt-1">
                <div className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-warning rounded-full"></div>
                  <span>1 agent needs tuning</span>
                </div>
              </div>
            </div>

            {/* Another Workflow */}
            <div className="border border-border rounded-lg p-4 hover:bg-muted/20 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">Financial Document OCR</h4>
                <Badge className="bg-success/10 text-success border-success/20">96.1%</Badge>
              </div>
              <div className="text-xs text-muted-foreground mb-3">
                OCR • 45,234 processed today
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                  <span>All agents optimal</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Center Panel: Agent Builder */}
      <div className="col-span-5">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Agent Performance Monitor</CardTitle>
            <CardDescription>Real-time agent metrics and optimization</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Performance Chart Area */}
            <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">94.2%</div>
                <div className="text-sm text-muted-foreground">Average Accuracy</div>
                <div className="flex items-center justify-center space-x-4 mt-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>Vision: 94.2%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-info rounded-full"></div>
                    <span>NLP: 89.7%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <span>OCR: 96.1%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                <div className="text-lg mb-1">🔧</div>
                <span className="text-xs">Optimize Models</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                <div className="text-lg mb-1">📊</div>
                <span className="text-xs">A/B Test Setup</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel: Agent Library */}
      <div className="col-span-3">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-base">Agent Library</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Agent Template */}
            <div className="border border-border rounded-lg p-3 hover:bg-muted/20 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-sm">Medical Classifier</h5>
                <Badge variant="secondary" className="text-xs">v2.1</Badge>
              </div>
              <div className="text-xs text-muted-foreground mb-2">
                Pneumonia detection • 94.2% accuracy
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="text-xs h-6 px-2">Clone</Button>
                <Button size="sm" variant="outline" className="text-xs h-6 px-2">Deploy</Button>
              </div>
            </div>

            {/* Create New Agent CTA */}
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:bg-muted/20 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">+</div>
              <div className="text-sm font-medium">Create New Agent</div>
              <div className="text-xs text-muted-foreground">From template or scratch</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</div>
```

---

## **📊 Quality Manager: Data Lifecycle Dashboard**

### **Main Dashboard Layout**
```tsx
<div className="min-h-screen bg-background">
  {/* Top Navigation */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    <div className="container mx-auto px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Quality Command Center</h1>
        
        {/* Overall Quality Score */}
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">94.7%</div>
            <div className="text-xs text-muted-foreground">Overall Quality</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-warning">3</div>
            <div className="text-xs text-muted-foreground">Quality Risks</div>
          </div>
        </div>
      </div>
    </div>
  </header>

  {/* Quality Pipeline Visualization */}
  <div className="container mx-auto px-6 py-8">
    {/* Pipeline Flow */}
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Data Quality Pipeline</CardTitle>
        <CardDescription>End-to-end quality tracking across all stages</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between py-8">
          {/* Stage 1: Raw Data */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 bg-success/10 border-2 border-success rounded-full flex items-center justify-center">
              <span className="text-success font-bold text-sm">98.1%</span>
            </div>
            <div className="text-xs font-medium">Raw Data</div>
            <div className="text-xs text-muted-foreground text-center">
              2.3% corrupt<br/>0.8% format issues
            </div>
          </div>

          {/* Arrow */}
          <div className="text-muted-foreground">→</div>

          {/* Stage 2: Data Prep */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 bg-success/10 border-2 border-success rounded-full flex items-center justify-center">
              <span className="text-success font-bold text-sm">95.3%</span>
            </div>
            <div className="text-xs font-medium">Data Prep</div>
            <div className="text-xs text-muted-foreground text-center">
              4.2% normalization<br/>errors detected
            </div>
          </div>

          <div className="text-muted-foreground">→</div>

          {/* Stage 3: AI Pre-annotation */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 bg-warning/10 border-2 border-warning rounded-full flex items-center justify-center">
              <span className="text-warning font-bold text-sm">92.7%</span>
            </div>
            <div className="text-xs font-medium">AI Pre-annotation</div>
            <div className="text-xs text-muted-foreground text-center">
              7.1% confidence<br/>below threshold
            </div>
          </div>

          <div className="text-muted-foreground">→</div>

          {/* Stage 4: Human Review */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 bg-success/10 border-2 border-success rounded-full flex items-center justify-center">
              <span className="text-success font-bold text-sm">94.8%</span>
            </div>
            <div className="text-xs font-medium">Human Review</div>
            <div className="text-xs text-muted-foreground text-center">
              Accuracy varies<br/>by complexity
            </div>
          </div>

          <div className="text-muted-foreground">→</div>

          {/* Stage 5: Final Delivery */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 bg-success/10 border-2 border-success rounded-full flex items-center justify-center">
              <span className="text-success font-bold text-sm">94.7%</span>
            </div>
            <div className="text-xs font-medium">Final Delivery</div>
            <div className="text-xs text-muted-foreground text-center">
              Within SLA<br/>targets
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    {/* Bottom Grid: Issues & Analytics */}
    <div className="grid grid-cols-12 gap-6">
      {/* Left: Quality Issues */}
      <div className="col-span-4">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-base">Active Quality Issues</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* High Priority Issue */}
            <div className="border-l-4 border-error bg-error/5 p-4 rounded-r-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm text-error">Medical imaging accuracy drop</h4>
                <Badge variant="destructive" className="text-xs">HIGH</Badge>
              </div>
              <div className="text-xs text-muted-foreground mb-2">
                4% drop on Tuesday • 342 images affected
              </div>
              <div className="text-xs">
                <strong>Root cause:</strong> New CT scanner model
              </div>
              <div className="text-xs mt-1">
                <strong>Resolution:</strong> Retraining agent (ETA: 2 days)
              </div>
            </div>

            {/* Medium Priority Issue */}
            <div className="border-l-4 border-warning bg-warning/5 p-4 rounded-r-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm text-warning">Annotation consistency</h4>
                <Badge variant="secondary" className="text-xs">MEDIUM</Badge>
              </div>
              <div className="text-xs text-muted-foreground mb-2">
                3.4% consistency issues in legal docs
              </div>
              <div className="text-xs">
                <strong>Action:</strong> Additional reviewer training scheduled
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Center: Quality Trends */}
      <div className="col-span-5">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-base">Quality Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 bg-muted/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-bold text-success">+0.3%</div>
                <div className="text-sm text-muted-foreground">Weekly improvement</div>
                <div className="text-xs text-muted-foreground mt-2">
                  Trending: Quality improving consistently
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right: Predictions */}
      <div className="col-span-3">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-base">Next Week Forecast</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-xl font-bold text-warning">93.2%</div>
              <div className="text-xs text-muted-foreground">Predicted quality</div>
              <div className="text-xs text-error mt-1">-1.5% (new data type)</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs">
                <strong>Risk factors:</strong>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Holiday weekend</li>
                <li>• New annotator onboarding</li>
                <li>• Complex case backlog</li>
              </ul>
            </div>

            <Button size="sm" variant="outline" className="w-full text-xs">
              View Mitigation Plan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</div>
```

---

## **🎯 Project Manager: Pipeline Progress Dashboard**

### **Main Dashboard Layout**
```tsx
<div className="min-h-screen bg-background">
  {/* Top Navigation */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    <div className="container mx-auto px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Project Pipeline</h1>
        
        {/* Key Metrics */}
        <div className="flex items-center space-x-8">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">12</div>
            <div className="text-xs text-muted-foreground">Active Projects</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-success">3</div>
            <div className="text-xs text-muted-foreground">Finishing This Week</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-warning">87%</div>
            <div className="text-xs text-muted-foreground">Team Capacity</div>
          </div>
        </div>
      </div>
    </div>
  </header>

  {/* Projects Overview */}
  <div className="container mx-auto px-6 py-8">
    <div className="grid grid-cols-12 gap-6">
      
      {/* Left Panel: Active Projects */}
      <div className="col-span-8">
        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Real-time progress and status tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Project A */}
            <div className="border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">Medical Images - Hospital Group A</h3>
                  <div className="text-sm text-muted-foreground">15,847 images • Pneumonia detection</div>
                </div>
                <Badge className="bg-success/10 text-success border-success/20">On Track</Badge>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span className="font-medium">80% Complete</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-success h-2 rounded-full" style={{width: '80%'}}></div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Due: Friday • 95% confidence</div>
              </div>

              {/* Resource Allocation */}
              <div className="grid grid-cols-4 gap-4 text-xs">
                <div>
                  <div className="font-medium">Resources</div>
                  <div className="text-muted-foreground">8 annotators, 2 reviewers</div>
                </div>
                <div>
                  <div className="font-medium">Quality</div>
                  <div className="text-success">94.2% accuracy</div>
                </div>
                <div>
                  <div className="font-medium">Throughput</div>
                  <div className="text-muted-foreground">1,247 images/day</div>
                </div>
                <div>
                  <div className="font-medium">Issues</div>
                  <div className="text-success">None</div>
                </div>
              </div>
            </div>

            {/* Project B */}
            <div className="border border-warning rounded-lg p-6 bg-warning/5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">Financial Documents - FinCorp</h3>
                  <div className="text-sm text-muted-foreground">23,456 documents • Invoice processing</div>
                </div>
                <Badge className="bg-warning/10 text-warning border-warning/20">At Risk</Badge>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span className="font-medium">60% Complete</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-warning h-2 rounded-full" style={{width: '60%'}}></div>
                </div>
                <div className="text-xs text-warning mt-1">Due: Next Monday • Need 1 extra reviewer</div>
              </div>

              <div className="grid grid-cols-4 gap-4 text-xs">
                <div>
                  <div className="font-medium">Resources</div>
                  <div className="text-muted-foreground">6 annotators, 1 reviewer</div>
                </div>
                <div>
                  <div className="font-medium">Quality</div>
                  <div className="text-success">96.1% accuracy</div>
                </div>
                <div>
                  <div className="font-medium">Bottleneck</div>
                  <div className="text-warning">Quality review</div>
                </div>
                <div>
                  <div className="font-medium">Action</div>
                  <div className="text-info">Add reviewer</div>
                </div>
              </div>
            </div>

            {/* Project C */}
            <div className="border border-error rounded-lg p-6 bg-error/5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">Legal Contracts - LawFirm XYZ</h3>
                  <div className="text-sm text-muted-foreground">8,932 contracts • Clause extraction</div>
                </div>
                <Badge className="bg-error/10 text-error border-error/20">Delayed</Badge>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span className="font-medium">30% Complete</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-error h-2 rounded-full" style={{width: '30%'}}></div>
                </div>
                <div className="text-xs text-error mt-1">Due: Next Wednesday • 3 days late unless action taken</div>
              </div>

              <div className="grid grid-cols-4 gap-4 text-xs">
                <div>
                  <div className="font-medium">Resources</div>
                  <div className="text-muted-foreground">4 annotators, 1 reviewer</div>
                </div>
                <div>
                  <div className="font-medium">Issue</div>
                  <div className="text-error">AI agent needs optimization</div>
                </div>
                <div>
                  <div className="font-medium">Impact</div>
                  <div className="text-error">Client escalation risk</div>
                </div>
                <div>
                  <div className="font-medium">Action</div>
                  <div className="text-info">Add AI engineer</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel: Resource Management */}
      <div className="col-span-4">
        <div className="space-y-6">
          
          {/* Team Utilization */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Team Utilization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Overall Capacity</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-warning h-2 rounded-full" style={{width: '87%'}}></div>
                  </div>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span>Senior Annotators (3)</span>
                    <span className="text-error">95% - At capacity</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Junior Annotators (8)</span>
                    <span className="text-success">78% - Available</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Quality Reviewers (4)</span>
                    <span className="text-warning">92% - Near capacity</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>AI Engineers (2)</span>
                    <span className="text-success">65% - Available</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bottlenecks & Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current Bottlenecks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="border-l-4 border-warning bg-warning/5 p-3 rounded-r-lg">
                <div className="font-medium text-sm text-warning mb-1">Quality Review Capacity</div>
                <div className="text-xs text-muted-foreground mb-2">
                  Limiting factor on 2 projects
                </div>
                <Button size="sm" variant="outline" className="text-xs h-6">
                  Add Reviewer
                </Button>
              </div>

              <div className="border-l-4 border-info bg-info/5 p-3 rounded-r-lg">
                <div className="font-medium text-sm text-info mb-1">AI Agent Optimization</div>
                <div className="text-xs text-muted-foreground mb-2">
                  Legal contract agent underperforming
                </div>
                <Button size="sm" variant="outline" className="text-xs h-6">
                  Assign AI Engineer
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full text-xs justify-start">
                📊 Generate Weekly Report
              </Button>
              <Button variant="outline" className="w-full text-xs justify-start">
                👥 Reallocate Resources  
              </Button>
              <Button variant="outline" className="w-full text-xs justify-start">
                ⚠️ Escalate Project Issues
              </Button>
              <Button variant="outline" className="w-full text-xs justify-start">
                📞 Schedule Client Check-ins
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
</div>
```

## **🎨 Design Principles Applied**

### **Visual Consistency**
- Uses exact colors from figma-designs-newer globals.css
- Consistent card layouts with subtle shadows and borders
- Professional typography hierarchy
- Consistent spacing and radius (0.625rem)

### **Status Communication**
- Color-coded status indicators (green/yellow/red)
- Progressive disclosure for complex information
- Real-time updates with live metrics
- Clear visual hierarchy for priority information

### **Operational Efficiency**  
- Role-specific dashboards optimized for daily workflows
- One-click actions for common tasks
- Contextual information readily available
- Cross-functional visibility and handoffs

These designs create state-of-the-art operational interfaces that give each role exactly what they need to excel in their part of the AI annotation pipeline.