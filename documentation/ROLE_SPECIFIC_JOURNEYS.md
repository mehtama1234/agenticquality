# 👥 Role-Specific Journey Pages

## **Step 4: Results & ROI Dashboard**

### **Universal Results Page Structure**
```tsx
<div className="min-h-screen bg-background">
  {/* Progress Header */}
  <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-40">
    {/* Completed progress breadcrumbs */}
  </header>

  <div className="container mx-auto px-6 py-8">
    <div className="space-y-8">
      
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold">Workflow Complete!</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Your AI-powered annotation system is ready. Here's what you can expect from your new workflow.
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-chart-1 mb-2">70%</div>
          <div className="text-sm text-muted-foreground">Time Reduction</div>
          <div className="text-xs text-muted-foreground mt-1">15 min → 4 min per task</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-chart-2 mb-2">$180K</div>
          <div className="text-sm text-muted-foreground">Annual Savings</div>
          <div className="text-xs text-muted-foreground mt-1">Based on 1000 docs/month</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-chart-3 mb-2">94.5%</div>
          <div className="text-sm text-muted-foreground">Accuracy Maintained</div>
          <div className="text-xs text-muted-foreground mt-1">Human-quality results</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-3xl font-bold text-chart-4 mb-2">5x</div>
          <div className="text-sm text-muted-foreground">Scale Capacity</div>
          <div className="text-xs text-muted-foreground mt-1">Same team, 5x output</div>
        </Card>
      </div>

      {/* Role-Specific Content Sections */}
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Left Column: Interactive ROI Calculator */}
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
                <Input type="number" defaultValue="1000" className="w-full" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Cost per Document</label>
                <Input type="number" defaultValue="0.45" step="0.01" className="w-full" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Team Size (FTE)</label>
                <Input type="number" defaultValue="3" className="w-full" />
              </div>
            </div>

            <Separator />

            {/* Calculated Results */}
            <div className="space-y-4">
              <h4 className="font-semibold">Your Results</h4>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <div className="text-muted-foreground">Current Monthly Cost</div>
                  <div className="text-2xl font-bold">$450</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground">With AI Agents</div>
                  <div className="text-2xl font-bold text-green-600">$120</div>
                </div>
                
                <div className="space-y-1">
                  <div className="text-muted-foreground">Monthly Savings</div>
                  <div className="text-xl font-bold text-chart-2">$330</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground">Annual ROI</div>
                  <div className="text-xl font-bold text-chart-3">275%</div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="text-sm font-medium text-green-800 mb-1">Break-even Point</div>
                <div className="text-lg font-bold text-green-900">2.3 months</div>
                <div className="text-xs text-green-700">Based on implementation costs</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Implementation Timeline */}
        <Card className="p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl flex items-center">
              <Clock className="h-5 w-5 mr-2 text-chart-2" />
              Implementation Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Timeline Steps */}
            <div className="space-y-4">
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-chart-1 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">1</div>
                <div className="flex-1">
                  <div className="font-medium">Setup & Integration</div>
                  <div className="text-sm text-muted-foreground">Connect your data sources and configure agents</div>
                  <div className="text-xs text-chart-1 font-medium mt-1">Week 1-2</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-chart-2 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">2</div>
                <div className="flex-1">
                  <div className="font-medium">Training & Calibration</div>
                  <div className="text-sm text-muted-foreground">Fine-tune agents with your specific data</div>
                  <div className="text-xs text-chart-2 font-medium mt-1">Week 3-4</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-chart-3 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">3</div>
                <div className="flex-1">
                  <div className="font-medium">Team Training</div>
                  <div className="text-sm text-muted-foreground">Onboard your team to new workflows</div>
                  <div className="text-xs text-chart-3 font-medium mt-1">Week 5-6</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">✓</div>
                <div className="flex-1">
                  <div className="font-medium">Full Production</div>
                  <div className="text-sm text-muted-foreground">70% time savings achieved</div>
                  <div className="text-xs text-green-600 font-medium mt-1">Week 7+</div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Support Options */}
            <div className="space-y-3">
              <h4 className="font-semibold">Implementation Support</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Dedicated Success Manager</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>24/7 Technical Support</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>Custom Training Sessions</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>Performance Monitoring</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Call to Action Section */}
      <Card className="p-8 bg-gradient-to-r from-primary/5 to-chart-1/5 border-primary/20">
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your annotation workflow today and start seeing results in weeks, not months.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Start Free Trial
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="px-8">
              Schedule Demo Call
            </Button>
            <Button variant="ghost" size="lg" className="px-8">
              Download Report
              <Download className="h-4 w-4 ml-2" />
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground">
            No credit card required • 30-day free trial • Setup in under 1 hour
          </p>
        </div>
      </Card>
    </div>
  </div>
</div>
```

---

## **Role-Specific Journey Variations**

### **Business Leader Journey**
*Focused on ROI, business impact, and strategic value*

**Key Differences:**
- **Hero Section**: Emphasizes cost savings and competitive advantage
- **Demo Flow**: Shows business metrics at each step
- **Results Page**: ROI calculator, business case builder, executive summary

```tsx
// Business Leader Specific Components
<BusinessLeaderHero>
  <ValueProposition>
    "Cut operational costs by 70% while maintaining quality"
    <CompetitiveAdvantage>
      Scale 5x faster than competitors with AI automation
    </CompetitiveAdvantage>
  </ValueProposition>
  
  <ROIPreview>
    <MetricCard>
      <Value>$180K</Value>
      <Label>Annual Savings</Label>
      <Context>For 1000 docs/month</Context>
    </MetricCard>
  </ROIPreview>
</BusinessLeaderHero>

<BusinessDemoFlow>
  <StepOverlay businessContext={true}>
    // Each demo step shows business impact
    <BusinessMetrics>
      <CostPerDocument before="$0.45" after="$0.12" />
      <TimeToMarket reduction="60%" />
      <TeamEfficiency increase="400%" />
    </BusinessMetrics>
  </StepOverlay>
</BusinessDemoFlow>
```

### **Technical Decision Maker Journey**
*Deep dive into architecture, security, and integration*

**Key Differences:**
- **Hero Section**: Technical credibility, architecture preview
- **Demo Flow**: Code examples, API documentation, security details
- **Results Page**: Technical specifications, scalability metrics, integration guides

```tsx
// Technical Decision Maker Specific Components
<TechnicalHero>
  <ArchitecturePreview>
    <SystemDiagram interactive={true} />
    <TechStack>
      <Stack item="React + TypeScript" />
      <Stack item="Python ML Pipeline" />
      <Stack item="Kubernetes + Docker" />
      <Stack item="REST + GraphQL APIs" />
    </TechStack>
  </ArchitecturePreview>
  
  <SecurityBadges>
    <Badge>SOC 2 Type II</Badge>
    <Badge>ISO 27001</Badge>
    <Badge>GDPR Compliant</Badge>
    <Badge>HIPAA Ready</Badge>
  </SecurityBadges>
</TechnicalHero>

<TechnicalDemoFlow>
  <CodeExamples>
    <APIExample>
      curl -X POST https://api.agenticquality.com/v1/agents \
        -H "Authorization: Bearer YOUR_TOKEN" \
        -d '{"type": "medical_image", "config": {...}}'
    </APIExample>
  </CodeExamples>
  
  <PerformanceMetrics>
    <Latency>95th percentile: 312ms</Latency>
    <Throughput>10,000 requests/second</Throughput>
    <Availability>99.99% SLA</Availability>
  </PerformanceMetrics>
</TechnicalDemoFlow>
```

### **End User Journey**
*Hands-on experience with actual workflows and interfaces*

**Key Differences:**
- **Hero Section**: User experience preview, workflow demonstration
- **Demo Flow**: Interactive elements users can actually try
- **Results Page**: Training requirements, day-in-the-life scenarios, support resources

```tsx
// End User Specific Components
<EndUserHero>
  <WorkflowPreview>
    <InteractiveDemo>
      <UploadInterface enabled={true} />
      <ProgressTracker realTime={true} />
      <ResultsView interactive={true} />
    </InteractiveDemo>
  </WorkflowPreview>
  
  <UserBenefits>
    <Benefit>Reduce repetitive work by 70%</Benefit>
    <Benefit>Focus on high-value decisions</Benefit>
    <Benefit>Built-in quality assurance</Benefit>
  </UserBenefits>
</EndUserHero>

<EndUserDemoFlow>
  <TryItYourself>
    <ActualWorkflow>
      // Users can upload real documents and see results
      <FileUpload allowRealFiles={true} />
      <LiveProcessing showDetails={true} />
      <EditableResults />
    </ActualWorkflow>
  </TryItYourself>
  
  <UserExperienceMetrics>
    <LearningCurve>2 hours to proficiency</LearningCurve>
    <UserSatisfaction>4.8/5 rating</UserSatisfaction>
    <PerformanceIncrease>3x faster completion</PerformanceIncrease>
  </UserExperienceMetrics>
</EndUserDemoFlow>
```

---

## **Adaptive Content System**

### **Smart Role Detection**
```tsx
<AdaptiveJourney>
  <RoleDetection>
    // Detect user behavior patterns
    <BehaviorAnalysis>
      {/* Business users: Focus on ROI, skip technical details */}
      {/* Technical users: Deep dive into architecture */}
      {/* End users: Hands-on interaction, workflow focus */}
    </BehaviorAnalysis>
  </RoleDetection>
  
  <ContentPersonalization>
    <DynamicContent role={detectedRole}>
      <Headlines personalized={true} />
      <Metrics relevant={true} />
      <CallsToAction contextual={true} />
    </DynamicContent>
  </ContentPersonalization>
</AdaptiveJourney>
```

### **Progressive Disclosure by Role**

**Business Leader Path:**
1. Business value (30 seconds)
2. ROI calculator (2 minutes)  
3. Implementation plan (3 minutes)
4. Executive summary download

**Technical Path:**
1. Architecture overview (1 minute)
2. API documentation (5 minutes)
3. Security & compliance (3 minutes)
4. Technical trial access

**End User Path:**
1. Workflow demo (2 minutes)
2. Hands-on trial (10 minutes)
3. Training resources (ongoing)
4. Support channels

---

## **Cross-Journey Integration Points**

### **Unified Progress Tracking**
```tsx
<UnifiedProgress>
  <JourneyMap>
    <Milestone name="Value Recognition" completed={true} />
    <Milestone name="Capability Demo" current={true} />
    <Milestone name="Technical Validation" role="technical" />
    <Milestone name="Business Case" role="business" />
    <Milestone name="Trial Signup" />
  </JourneyMap>
</UnifiedProgress>
```

### **Smart Handoffs**
- Business leader → Technical evaluation
- Technical evaluation → End user trial
- End user trial → Business case closure

This role-specific approach ensures each user type gets exactly the information they need, in the format they prefer, at the pace that works for them, while maintaining the polished aesthetic from your Figma designs.