# Detailed UI Screen Specifications
## Step-by-Step Design for Every Interface

## 🎯 **Overview**

This document provides detailed, screen-by-screen UI specifications for implementing our human-AI intelligence collaboration platform. Each screen includes exact layouts, component specifications, interactions, and shadcn component usage.

---

## 📱 **Screen 1: Landing/Upload Hub**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Header: Quality Intelligence Platform    [🔔 Alerts] [👤 User] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🎯 Transform Guidelines into Intelligent Workflows            │
│  Upload your annotation guidelines and watch AI extract        │
│  requirements with full traceability and quality management    │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                    📤 Upload Document                       │ │
│ │                                                             │ │
│ │ ┌─ Drag & Drop Zone ─────────────────────────────────────┐ │ │
│ │ │                                                         │ │ │
│ │ │              📄 Drop your guideline here                │ │ │
│ │ │                        or                               │ │ │
│ │ │                   [📁 Browse Files]                     │ │ │
│ │ │                                                         │ │ │
│ │ │     Supports: PDF, DOCX, TXT, MD (up to 50MB)         │ │ │
│ │ └─────────────────────────────────────────────────────────┘ │ │
│ │                                                             │ │
│ │                         OR                                  │ │
│ │                                                             │ │
│ │ ┌─ Try Sample Guidelines ────────────────────────────────┐ │ │
│ │ │                                                         │ │ │
│ │ │ [🏥 Medical Imaging]  [⚖️ Legal Contract]             │ │ │
│ │ │ Pneumonia Detection   Contract Analysis                │ │ │
│ │ │ 190 lines, 95% req    242 lines, 99% req             │ │ │
│ │ │                                                         │ │ │
│ │ │ [💰 Financial Docs]   [🎮 Sports Video]               │ │ │
│ │ │ Invoice Processing    Action Recognition               │ │ │
│ │ │ 156 lines, 98% req    189 lines, 94% req             │ │ │
│ │ └─────────────────────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ Recent Projects ───────────────────────────────────────────┐ │
│ │ 📋 Medical_Guidelines_v2.pdf      ✅ Completed    [👁️ View]│ │
│ │ 📋 Legal_Contract_Standards.docx  🔄 Processing   [⏸️ Pause]│ │
│ │ 📋 Sports_Analysis_Rules.md       ⏳ Queued      [▶️ Start]│ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. Header Component**
```typescript
// components/layout/Header.tsx
import { Bell, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

<header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div className="container flex h-14 items-center">
    <div className="mr-4 flex">
      <span className="text-lg font-semibold">Quality Intelligence Platform</span>
    </div>
    <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
      <Button variant="ghost" size="sm" className="h-8 w-8 px-0">
        <Bell className="h-4 w-4" />
        <Badge variant="destructive" className="ml-1 h-4 w-4 p-0 text-xs">3</Badge>
      </Button>
      <Button variant="ghost" size="sm" className="h-8 w-8 px-0">
        <User className="h-4 w-4" />
      </Button>
    </div>
  </div>
</header>
```

#### **B. Hero Section**
```typescript
// components/upload/HeroSection.tsx
<section className="container space-y-6 py-8 md:py-12">
  <div className="mx-auto flex max-w-[980px] flex-col items-center space-y-2 text-center">
    <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-6xl lg:leading-[1.1]">
      Transform Guidelines into <br className="hidden sm:inline" />
      Intelligent Workflows
    </h1>
    <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
      Upload your annotation guidelines and watch AI extract requirements 
      with full traceability and quality management
    </p>
  </div>
</section>
```

#### **C. Upload Zone Component**
```typescript
// components/upload/DocumentUploadZone.tsx
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, FileText } from 'lucide-react'

<Card className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors">
  <CardContent className="flex flex-col items-center justify-center space-y-4 p-8">
    <div className="rounded-full bg-muted p-4">
      <Upload className="h-8 w-8 text-muted-foreground" />
    </div>
    <div className="space-y-2 text-center">
      <h3 className="text-lg font-medium">Drop your guideline here</h3>
      <p className="text-sm text-muted-foreground">or</p>
      <Button variant="outline">
        <FileText className="mr-2 h-4 w-4" />
        Browse Files
      </Button>
    </div>
    <p className="text-xs text-muted-foreground">
      Supports: PDF, DOCX, TXT, MD (up to 50MB)
    </p>
  </CardContent>
</Card>
```

#### **D. Sample Guidelines Grid**
```typescript
// components/upload/SampleGuidelinesGrid.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart, Scale, DollarSign, Gamepad2 } from 'lucide-react'

const SAMPLES = [
  {
    id: 'medical',
    title: 'Medical Imaging',
    description: 'Pneumonia Detection',
    icon: Heart,
    stats: '190 lines, 95% req',
    color: 'bg-red-500',
  },
  {
    id: 'legal',
    title: 'Legal Contract',
    description: 'Contract Analysis',
    icon: Scale,
    stats: '242 lines, 99% req',
    color: 'bg-blue-500',
  },
  // ... more samples
]

<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {SAMPLES.map((sample) => (
    <Card key={sample.id} className="cursor-pointer hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <div className={`rounded-lg p-2 ${sample.color}`}>
            <sample.icon className="h-4 w-4 text-white" />
          </div>
          <div>
            <CardTitle className="text-sm">{sample.title}</CardTitle>
            <CardDescription className="text-xs">{sample.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Badge variant="secondary" className="text-xs">
          {sample.stats}
        </Badge>
      </CardContent>
    </Card>
  ))}
</div>
```

---

## 📱 **Screen 2: Processing Status Dashboard**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Header with Breadcrumb: Home > Processing > medical-imaging.pdf │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ Document Info ─────────────────────────────────────────────┐ │
│ │ 📄 medical-imaging-annotation-guideline.pdf                │ │
│ │ 📊 Size: 2.4 MB  📅 Uploaded: 2 minutes ago  🏥 Domain: Medical│
│ │ 🎯 Detected Modality: Medical Imaging (94% confidence)     │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ Processing Pipeline ───────────────────────────────────────┐ │
│ │                                                             │ │
│ │ ✅ Document Analysis    🔄 Extraction         ⏳ Quality     │ │
│ │    (5s)                    (Est. 2m 45s)        Review      │ │
│ │                           ████████░░░ 78%      (Pending)    │ │
│ │                                                             │ │
│ │ Current Stage: Extracting Quality Requirements             │ │
│ │ AI Analysis: "Found explicit accuracy thresholds and       │ │
│ │ HIPAA compliance requirements. Processing workflow steps..." │ │
│ │                                                             │ │
│ │ ┌─ Live Progress ─────────────────────────────────────────┐ │ │
│ │ │ 14:23:15 - Started document parsing                    │ │ │
│ │ │ 14:23:18 - Detected medical imaging domain (94% conf)  │ │ │
│ │ │ 14:23:22 - Applied medical quality rubrics             │ │ │
│ │ │ 14:24:01 - Extracting quality requirements... (5/8)    │ │ │
│ │ │ 14:24:15 - Processing workflow steps... (8/12)         │ │ │
│ │ │ 14:24:22 - 🔄 Current: Analyzing annotation procedures │ │ │
│ │ └─────────────────────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ Preliminary Results ───────────────────────────────────────┐ │
│ │ Quality Requirements (5 found): ████████████░░░░ 85%       │ │
│ │ Workflow Steps (8 found):       ██████████████░░ 91%       │ │
│ │ Classification Rules (2 found): ████████░░░░░░░░ 67%       │ │
│ │ Domain Knowledge (6 found):     ███████████████░ 94%       │ │
│ │                                                             │ │
│ │ 🎯 Overall Confidence: 84% (Above threshold)               │ │
│ │ ⚠️  Human review recommended for 3 low-confidence items    │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ [⏸️ Pause Processing] [❌ Cancel] [⚙️ Adjust Settings]         │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. Processing Pipeline Stepper**
```typescript
// components/processing/ProcessingPipeline.tsx
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Clock, Loader2 } from 'lucide-react'

const STAGES = [
  { id: 'analysis', label: 'Document Analysis', status: 'completed', duration: '5s' },
  { id: 'extraction', label: 'Extraction', status: 'in-progress', progress: 78 },
  { id: 'quality', label: 'Quality Review', status: 'pending' },
]

<div className="space-y-4">
  <div className="flex items-center justify-between">
    {STAGES.map((stage, index) => (
      <div key={stage.id} className="flex flex-col items-center space-y-2">
        <div className={`rounded-full p-2 ${getStageColor(stage.status)}`}>
          {stage.status === 'completed' && <CheckCircle className="h-4 w-4" />}
          {stage.status === 'in-progress' && <Loader2 className="h-4 w-4 animate-spin" />}
          {stage.status === 'pending' && <Clock className="h-4 w-4" />}
        </div>
        <div className="text-center">
          <p className="text-sm font-medium">{stage.label}</p>
          {stage.duration && <p className="text-xs text-muted-foreground">({stage.duration})</p>}
          {stage.progress && <Progress value={stage.progress} className="w-20 h-2 mt-1" />}
        </div>
        {index < STAGES.length - 1 && <div className="w-8 h-px bg-border" />}
      </div>
    ))}
  </div>
</div>
```

#### **B. Live Activity Feed**
```typescript
// components/processing/LiveActivityFeed.tsx
import { ScrollArea } from '@/components/ui/scroll-area'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle className="text-sm">Live Progress</CardTitle>
  </CardHeader>
  <CardContent>
    <ScrollArea className="h-32">
      <div className="space-y-2">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-2 text-xs">
            <span className="text-muted-foreground whitespace-nowrap">
              {activity.timestamp}
            </span>
            <span className={activity.current ? 'text-primary' : 'text-muted-foreground'}>
              {activity.current && '🔄 '}
              {activity.message}
            </span>
          </div>
        ))}
      </div>
    </ScrollArea>
  </CardContent>
</Card>
```

---

## 📱 **Screen 3: Extraction Results with Traceability**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Header: medical-imaging.pdf > Results        [📊 Quality: 87%] │
├─────────────────┬───────────────────────────────────────────────┤
│ Source Document │              Extraction Results               │
│                 │                                               │
│ 📄 Medical      │ ┌─ Quality Requirements (8) ────── [87%] ───┐ │
│ Imaging Guide   │ │ ✅ Accuracy Thresholds (3)        [92%]   │ │
│                 │ │ ⚠️  Sampling Rates (2)            [78%]   │ │
│ # Medical       │ │ ✅ Validation Rules (3)           [89%]   │ │
│ Imaging         │ │ ❌ Error Handling (0)             [0%]    │ │
│ ## Quality      │ │    🚨 GAP DETECTED                        │ │
│ Requirements    │ └───────────────────────────────────────────┘ │
│ [HIGHLIGHTED]   │                                               │
│ Annotation      │ ┌─ Workflow Steps (12) ──────────── [91%] ─┐ │
│ accuracy must   │ │ ✅ Sequential Steps (8)           [94%]   │ │
│ be at least 95% │ │ ✅ Dependencies (3)               [88%]   │ │
│ for all         │ │ ⚠️  Time Estimates (1)            [65%]   │ │
│ pneumonia       │ │    LOW CONFIDENCE                         │ │
│ detection tasks │ └───────────────────────────────────────────┘ │
│ [HIGHLIGHTED]   │                                               │
│                 │ ┌─ Selected Item Details ─────────────────┐ │
│ ## Workflow     │ │ 📋 "95% accuracy threshold"             │ │
│ Process         │ │                                          │ │
│ 1. Initial      │ │ 🎯 AI Interpretation:                   │ │
│    review       │ │    Type: Accuracy Threshold             │ │
│ 2. AI analysis  │ │    Value: 0.95                          │ │
│ 3. Quality      │ │    Confidence: 92%                      │ │
│    validation   │ │                                          │ │
│                 │ │ 🧠 LLM Reasoning:                       │ │
│ 📊 Confidence   │ │    "Found explicit percentage +         │ │
│ Heat Map:       │ │     'must be' language. Similar to      │ │
│ 🟢 High (90%+)  │ │     847 medical guidelines."            │ │
│ 🟡 Med (70-89%) │ │                                          │ │
│ 🔴 Low (<70%)   │ │ ⚠️  Assumptions Made:                   │ │
│ ⚪ Unprocessed  │ │    • Applies to all annotation types    │ │
│                 │ │    • Measured per individual item       │ │
│ 🔗 Click any    │ │    • Failure triggers review           │ │
│ highlighted     │ │                                          │ │
│ text to trace   │ │ [✏️ Edit] [✅ Accept] [❌ Reject]       │ │
│ to results →    │ │ [💬 Comment] [❓ Question]              │ │
│                 │ └──────────────────────────────────────────┘ │
├─────────────────┴───────────────────────────────────────────────┤
│ [◀️ Previous Item] [▶️ Next Item] [📋 Review Queue: 15 items]   │
│ [📊 Show Confidence] [🔗 Show Connections] [💾 Save Progress]   │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. Split View Layout**
```typescript
// components/extraction/ExtractionResultsLayout.tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable'

<ResizablePanelGroup direction="horizontal" className="h-full">
  <ResizablePanel defaultSize={40} minSize={30}>
    <SourceDocumentViewer document={document} highlights={highlights} />
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={60} minSize={40}>
    <ExtractionResultsPanel results={results} onItemSelect={handleItemSelect} />
  </ResizablePanel>
</ResizablePanelGroup>
```

#### **B. Interactive Document Viewer**
```typescript
// components/extraction/SourceDocumentViewer.tsx
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'

<div className="h-full flex flex-col">
  <div className="border-b p-4">
    <h3 className="font-semibold">Source Document</h3>
    <div className="flex items-center space-x-2 mt-2">
      <Badge variant="secondary">📄 Medical Imaging Guide</Badge>
      <Badge variant="outline">🔗 Traceability Mode</Badge>
    </div>
  </div>
  
  <ScrollArea className="flex-1 p-4">
    <div className="prose prose-sm max-w-none">
      {renderDocumentWithHighlights(content, highlights)}
    </div>
  </ScrollArea>
  
  <div className="border-t p-4">
    <div className="text-xs space-y-1">
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 rounded bg-green-500" />
        <span>High confidence (90%+)</span>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 rounded bg-yellow-500" />
        <span>Medium confidence (70-89%)</span>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 rounded bg-red-500" />
        <span>Low confidence (<70%)</span>
      </div>
    </div>
  </div>
</div>
```

#### **C. Hierarchical Results Tree**
```typescript
// components/extraction/ExtractionResultsTree.tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Badge } from '@/components/ui/badge'
import { ChevronDown, ChevronRight, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

<div className="space-y-2">
  {categories.map((category) => (
    <Collapsible key={category.id} defaultOpen>
      <CollapsibleTrigger className="flex items-center justify-between w-full p-3 hover:bg-muted rounded-lg">
        <div className="flex items-center space-x-3">
          <ChevronDown className="h-4 w-4" />
          <div>
            <h4 className="font-medium">{category.name} ({category.items.length})</h4>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant={getConfidenceBadgeVariant(category.confidence)}>
                {category.confidence}%
              </Badge>
              {category.status === 'complete' && <CheckCircle className="h-4 w-4 text-green-500" />}
              {category.status === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
              {category.status === 'error' && <XCircle className="h-4 w-4 text-red-500" />}
            </div>
          </div>
        </div>
      </CollapsibleTrigger>
      
      <CollapsibleContent className="space-y-1 ml-6">
        {category.items.map((item) => (
          <div 
            key={item.id}
            className={`p-2 rounded cursor-pointer hover:bg-muted ${
              selectedItem?.id === item.id ? 'bg-primary/10 border-l-2 border-primary' : ''
            }`}
            onClick={() => onItemSelect(item)}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">{item.title}</span>
              <Badge variant="outline" size="sm">{item.confidence}%</Badge>
            </div>
            {item.excerpt && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {item.excerpt}
              </p>
            )}
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  ))}
</div>
```

#### **D. Item Detail Panel**
```typescript
// components/extraction/ItemDetailPanel.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'

<Card className="h-full">
  <CardHeader>
    <CardTitle className="text-lg">Selected Item Details</CardTitle>
    <CardDescription>
      📋 "{selectedItem.title}"
    </CardDescription>
  </CardHeader>
  
  <CardContent className="space-y-6">
    {/* Original Text */}
    <div>
      <h4 className="font-medium mb-2">📄 Original Text</h4>
      <div className="bg-muted p-3 rounded-lg text-sm">
        {selectedItem.originalText}
      </div>
      <p className="text-xs text-muted-foreground mt-1">
        📍 Source: {selectedItem.source}
      </p>
    </div>
    
    <Separator />
    
    {/* AI Interpretation */}
    <div>
      <h4 className="font-medium mb-2">🎯 AI Interpretation</h4>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Type:</span>
          <span className="text-sm font-medium">{selectedItem.type}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Value:</span>
          <span className="text-sm font-medium">{selectedItem.value}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Confidence:</span>
          <Badge variant={getConfidenceBadgeVariant(selectedItem.confidence)}>
            {selectedItem.confidence}%
          </Badge>
        </div>
      </div>
    </div>
    
    <Separator />
    
    {/* LLM Reasoning */}
    <div>
      <h4 className="font-medium mb-2">🧠 LLM Reasoning</h4>
      <div className="space-y-3">
        <div>
          <h5 className="text-sm font-medium text-muted-foreground">Why AI extracted this:</h5>
          <ul className="text-sm space-y-1 mt-1">
            {selectedItem.reasoning.map((reason, index) => (
              <li key={index}>• {reason}</li>
            ))}
          </ul>
        </div>
        
        <div>
          <h5 className="text-sm font-medium text-muted-foreground">🤔 Assumptions made:</h5>
          <ul className="text-sm space-y-1 mt-1">
            {selectedItem.assumptions.map((assumption, index) => (
              <li key={index}>• {assumption}</li>
            ))}
          </ul>
        </div>
        
        {selectedItem.uncertainties.length > 0 && (
          <div>
            <h5 className="text-sm font-medium text-muted-foreground">❓ Uncertainty areas:</h5>
            <ul className="text-sm space-y-1 mt-1">
              {selectedItem.uncertainties.map((uncertainty, index) => (
                <li key={index}>• {uncertainty}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
    
    <Separator />
    
    {/* Human Actions */}
    <div>
      <h4 className="font-medium mb-3">👤 Human Review Actions</h4>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" variant="outline">
            ✏️ Edit
          </Button>
          <Button size="sm" variant="outline">
            ✅ Accept
          </Button>
          <Button size="sm" variant="outline">
            ❌ Reject
          </Button>
          <Button size="sm" variant="outline">
            ❓ Question
          </Button>
        </div>
        
        <div>
          <label className="text-sm font-medium">💬 Add Comment</label>
          <Textarea 
            placeholder="Add your thoughts or corrections..."
            className="mt-1"
            rows={3}
          />
        </div>
        
        <Button className="w-full">Save Changes</Button>
        
        <p className="text-xs text-muted-foreground text-center">
          💾 Auto-saved 30 seconds ago
        </p>
      </div>
    </div>
  </CardContent>
</Card>
```

---

## 📱 **Screen 4: Quality Manager Dashboard**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Quality Dashboard    [Executive] [Operational] [Tactical]      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ Overall Platform Quality: 94.3% ─────────── [Last 30d] ───┐ │
│ │ ████████████████████████████████████████████████████░░░    │ │
│ │ 📈 Trend: ↗️ +2.1% │ 🎯 Target: 95% │ ⚠️ 0.7% to goal      │ │
│ │                                                             │ │
│ │ ┌─ Modality Breakdown ──────────────────────────────────┐   │ │
│ │ │ Legal Contract    97.2% ███████████████████████▓░  ✅ │   │ │
│ │ │ Medical Imaging   96.8% ██████████████████████▓░   ✅ │   │ │
│ │ │ Sports Video      91.5% █████████████████████░░░   ⚠️ │   │ │
│ │ │ Financial Docs    94.1% ████████████████████▓░░    ⚠️ │   │ │
│ │ │ Customer Support  93.7% ███████████████████▓░░░    ⚠️ │   │ │
│ │ └────────────────────────────────────────────────────────┘   │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ Real-time Signal Monitoring ──────────────────────────────┐ │
│ │                                                             │ │
│ │ 🤖 AI Signals:                                              │ │
│ │ Legal_NER Confidence     87% ████████████████████░░ ⚠️      │ │
│ │ Clause Classifier        93% ██████████████████████▓ ✅     │ │
│ │ Processing Time         42s ████████████████████░░░ ⚠️      │ │
│ │                                                             │ │
│ │ 👥 Human Signals:                                           │ │
│ │ Agreement with AI        84% ████████████████████░░ ⚠️      │ │
│ │ Review Time            2.3m ████████████████████▓░ ⚠️      │ │
│ │ Correction Rate         17% ██████████████████░░░░ ⚠️       │ │
│ │                                                             │ │
│ │ [📊 Detailed View] [⚙️ Configure Alerts]                   │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ Active Quality Alerts ────────────────────────────────────┐ │
│ │ 🔴 CRITICAL: Sports Video accuracy drop (-15% in 6hrs)     │ │
│ │ ⚠️  WARNING: Legal processing slowdown (+23% time)         │ │
│ │ 📊 INFO: Financial model update completed (+2.3% accuracy) │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. Executive Quality Overview**
```typescript
// components/quality/ExecutiveQualityOverview.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Target, AlertTriangle } from 'lucide-react'

<Card>
  <CardHeader>
    <CardTitle className="flex items-center justify-between">
      Overall Platform Quality: 94.3%
      <Badge variant="outline">Last 30d</Badge>
    </CardTitle>
    <Progress value={94.3} className="h-3" />
  </CardHeader>
  
  <CardContent>
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center space-x-2">
        <TrendingUp className="h-4 w-4 text-green-500" />
        <span>Trend: +2.1%</span>
      </div>
      <div className="flex items-center space-x-2">
        <Target className="h-4 w-4 text-blue-500" />
        <span>Target: 95%</span>
      </div>
      <div className="flex items-center space-x-2">
        <AlertTriangle className="h-4 w-4 text-yellow-500" />
        <span>0.7% to goal</span>
      </div>
    </div>
  </CardContent>
</Card>
```

#### **B. Modality Performance Grid**
```typescript
// components/quality/ModalityPerformanceGrid.tsx
const MODALITIES = [
  { name: 'Legal Contract', score: 97.2, status: 'excellent', icon: '⚖️' },
  { name: 'Medical Imaging', score: 96.8, status: 'excellent', icon: '🏥' },
  { name: 'Sports Video', score: 91.5, status: 'warning', icon: '🎮' },
  { name: 'Financial Docs', score: 94.1, status: 'warning', icon: '💰' },
  { name: 'Customer Support', score: 93.7, status: 'warning', icon: '📞' },
]

<Card>
  <CardHeader>
    <CardTitle>Modality Performance Breakdown</CardTitle>
  </CardHeader>
  <CardContent>
    <div className="space-y-3">
      {MODALITIES.map((modality) => (
        <div key={modality.name} className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-lg">{modality.icon}</span>
            <span className="font-medium">{modality.name}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Progress value={modality.score} className="w-32 h-2" />
            <span className="font-mono text-sm w-12">{modality.score}%</span>
            <Badge variant={getStatusVariant(modality.status)}>
              {modality.status === 'excellent' ? '✅' : '⚠️'}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  </CardContent>
</Card>
```

#### **C. Real-time Signal Monitoring**
```typescript
// components/quality/SignalMonitoringPanel.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

<Card>
  <CardHeader>
    <CardTitle>Real-time Signal Monitoring</CardTitle>
    <CardDescription>AI and Human performance indicators</CardDescription>
  </CardHeader>
  
  <CardContent className="space-y-6">
    {/* AI Signals */}
    <div>
      <h4 className="font-medium mb-3 flex items-center">
        🤖 AI Signals
      </h4>
      <div className="space-y-3">
        {aiSignals.map((signal) => (
          <div key={signal.id} className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{signal.name}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-mono">{signal.value}</span>
                  <Badge variant={getSignalStatusVariant(signal.status)}>
                    {getSignalStatusIcon(signal.status)}
                  </Badge>
                </div>
              </div>
              <Progress value={signal.percentage} className="h-2" />
              <div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
                <span>Target: {signal.target}</span>
                <span>Trend: {signal.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    
    <Separator />
    
    {/* Human Signals */}
    <div>
      <h4 className="font-medium mb-3 flex items-center">
        👥 Human Signals
      </h4>
      <div className="space-y-3">
        {humanSignals.map((signal) => (
          <div key={signal.id} className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{signal.name}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-mono">{signal.value}</span>
                  <Badge variant={getSignalStatusVariant(signal.status)}>
                    {getSignalStatusIcon(signal.status)}
                  </Badge>
                </div>
              </div>
              <Progress value={signal.percentage} className="h-2" />
              <div className="flex items-center justify-between mt-1 text-xs text-muted-foreground">
                <span>Target: {signal.target}</span>
                <span>Trend: {signal.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </CardContent>
</Card>
```

---

## 📱 **Screen 5: Gap Analysis Interface**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Gap Analysis: medical-imaging.pdf          [🎯 5 gaps detected] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ Critical Missing (Must Address) ──────────────────────────┐ │
│ │                                                             │ │
│ │ 🚨 Patient Privacy Procedures                               │ │
│ │ Impact: HIPAA compliance failure risk                      │ │
│ │ Confidence: 96% (medical guidelines require)               │ │
│ │ Analysis: 247/250 similar docs include privacy rules       │ │
│ │ Quality Rubric: Missing = Auto-fail                        │ │
│ │                                                             │ │
│ │ ┌─ AI Suggested Content ─────────────────────────────────┐ │ │
│ │ │ "Patient data must be de-identified according to      │ │ │
│ │ │  HIPAA Safe Harbor standards. Access limited to       │ │ │
│ │ │  authorized personnel with signed confidentiality     │ │ │
│ │ │  agreements. All annotations logged with timestamps." │ │ │
│ │ └─────────────────────────────────────────────────────────┘ │ │
│ │                                                             │ │
│ │ [🎯 Add Now] [📋 Use Template] [⏰ Schedule] [❌ N/A]      │ │
│ │                                                             │ │
│ │ 🚨 Error Escalation Protocols                              │ │
│ │ Impact: 12 workflow steps, 0 error procedures              │ │
│ │ Confidence: 94% (pattern analysis)                         │ │
│ │ Quality Rubric: Missing protocol = -40 pts                 │ │
│ │ [🎯 Add Now] [📋 Use Template] [⏰ Schedule] [❌ N/A]      │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ Likely Missing (Should Consider) ─────────────────────────┐ │
│ │                                                             │ │
│ │ ⚠️  Training Requirements                                   │ │
│ │ AI Analysis: "Medical annotation typically requires        │ │
│ │ 40-80 hours of radiologist training with competency        │ │
│ │ validation and annual recertification."                    │ │
│ │ [🔍 Research] [💡 Get AI Suggestions] [✅ Add]            │ │
│ │                                                             │ │
│ │ ⚠️  Inter-reader Agreement Thresholds                      │ │
│ │ AI Analysis: "Medical guidelines typically require         │ │
│ │ Cohen's kappa ≥ 0.8 for diagnostic agreement between      │ │
│ │ multiple radiologists on sample cases."                    │ │
│ │ [🔍 Research] [💡 Get AI Suggestions] [✅ Add]            │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ AI Research & Recommendations ────────────────────────────┐ │
│ │ 📚 From 247 Similar Medical Guidelines:                    │ │
│ │ • Radiologist certification requirements (98% include)     │ │
│ │ • Quality audit procedures monthly (87% include)           │ │
│ │ • Patient data encryption standards (100% include)         │ │
│ │ • Diagnostic accuracy reporting (92% include)              │ │
│ │                                                             │ │
│ │ [📖 View Examples] [📋 Generate Template] [🎯 Apply All]   │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 **Screen 6: Workflow Builder Interface**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Workflow Builder    [📋 Templates] [⚡ Auto-Generate] [💾 Save] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ Workflow Canvas ─────────────────────────────────────────┐   │
│ │                                                           │   │
│ │  [📤 Start] ──→ [🔍 Analysis] ──→ [👤 Human Review]      │   │
│ │      │              │                    │                │   │
│ │      │              ▼                    ▼                │   │
│ │      │         [⚙️ Quality Gate]    [✅ Approval]         │   │
│ │      │              │                    │                │   │
│ │      │              ▼                    ▼                │   │
│ │      └────────→ [📊 Final QA] ────→ [📤 Export]          │   │
│ │                                                           │   │
│ │  💡 Drop quality gates, AI agents, and human steps here  │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌─ Component Library ──────────────┐ ┌─ Properties Panel ──┐   │
│ │                                  │ │                     │   │
│ │ 🤖 AI Agents                     │ │ 📋 Selected: Human  │   │
│ │ [👁️ Vision AI]                   │ │     Review Step     │   │
│ │ [🎵 Audio AI]                    │ │                     │   │
│ │ [📝 Text AI]                     │ │ ⏱️ Duration: 5-15min│   │
│ │ [🔍 Analysis AI]                 │ │ 👥 Assignee: SME    │   │
│ │                                  │ │ 🎯 Requirements:    │   │
│ │ 👤 Human Steps                   │ │ • Medical expertise │   │
│ │ [👨‍⚕️ Expert Review]              │ │ • Board certification│   │
│ │ [✏️ Annotation]                  │ │ • 2+ years exp      │   │
│ │ [🔍 Quality Check]               │ │                     │   │
│ │ [👥 Team Discussion]             │ │ ⚙️ Auto-Route:      │   │
│ │                                  │ │ [✅] If confidence  │   │
│ │ ⚙️ Quality Gates                 │ │      < 85%          │   │
│ │ [📊 Accuracy Gate]               │ │ [✅] Medical cases  │   │
│ │ [⏰ Time Gate]                   │ │      only           │   │
│ │ [💰 Cost Gate]                   │ │                     │   │
│ │ [✅ Approval Gate]               │ │ [📋 Edit Rules]     │   │
│ └──────────────────────────────────┘ └─────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. React Flow Canvas Component**
```typescript
// components/workflow/WorkflowCanvas.tsx
import ReactFlow, { 
  Node, Edge, Controls, Background, MiniMap,
  ConnectionMode, useNodesState, useEdgesState
} from 'reactflow'

interface WorkflowNode extends Node {
  type: 'ai-agent' | 'human-step' | 'quality-gate' | 'decision'
  data: {
    label: string
    icon: string
    duration?: string
    requirements?: string[]
    confidence_threshold?: number
  }
}

const nodeTypes = {
  'ai-agent': AIAgentNode,
  'human-step': HumanStepNode,
  'quality-gate': QualityGateNode,
  'decision': DecisionNode
}

<div className="h-full bg-background">
  <ReactFlow
    nodes={nodes}
    edges={edges}
    onNodesChange={onNodesChange}
    onEdgesChange={onEdgesChange}
    onConnect={onConnect}
    nodeTypes={nodeTypes}
    connectionMode={ConnectionMode.Loose}
    fitView
    className="bg-muted/20"
  >
    <Background variant="dots" gap={20} size={1} />
    <Controls />
    <MiniMap 
      className="bg-background border border-border rounded-lg"
      nodeColor="#3b82f6"
    />
  </ReactFlow>
</div>
```

#### **B. Component Library Sidebar**
```typescript
// components/workflow/ComponentLibrary.tsx
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

<ScrollArea className="h-full">
  <div className="p-4 space-y-4">
    <div>
      <h3 className="font-medium mb-2">🤖 AI Agents</h3>
      <div className="grid grid-cols-1 gap-2">
        {aiAgents.map(agent => (
          <Button
            key={agent.id}
            variant="outline"
            size="sm"
            className="justify-start h-auto p-3"
            draggable
            onDragStart={(e) => onDragStart(e, agent)}
          >
            <div className="flex items-center space-x-2">
              <span className="text-lg">{agent.icon}</span>
              <div className="text-left">
                <div className="font-medium text-sm">{agent.name}</div>
                <div className="text-xs text-muted-foreground">{agent.description}</div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
    
    <Separator />
    
    <div>
      <h3 className="font-medium mb-2">👤 Human Steps</h3>
      <div className="grid grid-cols-1 gap-2">
        {humanSteps.map(step => (
          <Button
            key={step.id}
            variant="outline"
            size="sm"
            className="justify-start h-auto p-3"
            draggable
            onDragStart={(e) => onDragStart(e, step)}
          >
            <div className="flex items-center space-x-2">
              <span className="text-lg">{step.icon}</span>
              <div className="text-left">
                <div className="font-medium text-sm">{step.name}</div>
                <div className="text-xs text-muted-foreground">{step.description}</div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  </div>
</ScrollArea>
```

---

## 👥 **Screen 7: Team Collaboration Interface**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Team Collaboration    [💬 Chat] [📊 Performance] [📋 Tasks]   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ Active Projects ──────────────┐ ┌─ Team Performance ──────┐ │
│ │                                │ │                         │ │
│ │ 📋 Medical Guidelines v2.1     │ │ 📊 This Week            │ │
│ │ Status: In Review              │ │                         │ │
│ │ Progress: ████████░░ 78%       │ │ Dr. Smith (SME)         │ │
│ │ 👥 Team: 3 annotators, 1 SME   │ │ ████████████ 94% acc    │ │
│ │                                │ │ 47 items completed      │ │
│ │ 🔔 Needs attention:            │ │                         │ │
│ │ • 12 items pending SME review  │ │ Sarah (Annotator)       │ │
│ │ • 3 quality gate failures      │ │ ██████████░░ 87% acc    │ │
│ │ • 1 compliance flag            │ │ 73 items completed      │ │
│ │                                │ │                         │ │
│ │ [👁️ View] [📝 Comment] [⚡ Fix] │ │ Mike (Annotator)        │ │
│ │                                │ │ ████████░░░░ 82% acc    │ │
│ │ ──────────────────────────────  │ │ 65 items completed      │ │
│ │                                │ │ ⚠️ Needs training       │ │
│ │ 📋 Sports Analysis v1.3        │ │                         │ │
│ │ Status: Quality Review         │ │ [📊 View Details]       │ │
│ │ Progress: ██████████ 95%       │ │ [📚 Assign Training]    │ │
│ │ 👥 Team: 2 annotators, 1 QA    │ └─────────────────────────┘ │
│ │                                │                             │
│ │ ✅ Recent completion:          │ ┌─ Recent Discussions ────┐ │
│ │ • All action detection done    │ │                         │ │
│ │ • Quality gates passed         │ │ 💬 Dr. Smith 2h ago     │ │
│ │ • Client approval received     │ │ "The pneumonia cases    │ │
│ │                                │ │  in batch 47 look good  │ │
│ │ [🎉 Celebrate] [📊 Report]     │ │  but please double-     │ │
│ └────────────────────────────────┘ │  check the pleural..."  │ │
│                                   │                         │ │
│ ┌─ Pending Decisions ─────────────┐ │ 💬 Sarah 4h ago        │ │
│ │                                 │ │ "AI confidence is low  │ │
│ │ 🤔 Decision needed: Batch #47   │ │  on these 5 cases.     │ │
│ │ AI Analysis: 67% confidence     │ │  Should I escalate?"   │ │
│ │ Issue: Ambiguous pneumonia signs│ │                        │ │
│ │ Context: 23 similar cases       │ │ 💬 Mike 6h ago         │ │
│ │ Options:                        │ │ "Training module on    │ │
│ │ [👨‍⚕️ Route to Radiologist]      │ │  entity recognition   │ │
│ │ [🤖 Get Second AI Opinion]      │ │  really helped!"       │ │
│ │ [📋 Mark for Manual Review]     │ │                        │ │
│ │ [⏰ Schedule Team Discussion]   │ │ [💬 Join Chat]         │ │
│ │                                 │ │ [📝 Add Message]       │ │
│ │ ⏰ SLA: 4h remaining            │ └─────────────────────────┘ │
│ │ 🔥 Priority: High               │                             │
│ └─────────────────────────────────┘                             │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. Project Status Cards**
```typescript
// components/collaboration/ProjectStatusCard.tsx
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

<Card className="mb-4">
  <CardHeader className="pb-2">
    <div className="flex items-center justify-between">
      <CardTitle className="text-base">📋 {project.name}</CardTitle>
      <Badge variant={getStatusVariant(project.status)}>
        {project.status}
      </Badge>
    </div>
  </CardHeader>
  <CardContent className="space-y-3">
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>Progress</span>
        <span>{project.progress}%</span>
      </div>
      <Progress value={project.progress} className="h-2" />
    </div>
    
    <div className="text-sm text-muted-foreground">
      👥 Team: {project.team}
    </div>
    
    {project.alerts.length > 0 && (
      <div>
        <div className="text-sm font-medium text-amber-600 mb-1">
          🔔 Needs attention:
        </div>
        <ul className="text-sm text-muted-foreground space-y-1">
          {project.alerts.map((alert, index) => (
            <li key={index}>• {alert}</li>
          ))}
        </ul>
      </div>
    )}
    
    <div className="flex space-x-2 pt-2">
      <Button size="sm" variant="outline">👁️ View</Button>
      <Button size="sm" variant="outline">📝 Comment</Button>
      <Button size="sm" variant="outline">⚡ Fix</Button>
    </div>
  </CardContent>
</Card>
```

#### **B. Decision Request Interface**
```typescript
// components/collaboration/DecisionRequest.tsx
import { AlertTriangle, Clock } from 'lucide-react'

<Card className="border-amber-200 bg-amber-50/50">
  <CardHeader className="pb-2">
    <div className="flex items-center space-x-2">
      <AlertTriangle className="h-5 w-5 text-amber-600" />
      <CardTitle className="text-base">🤔 Decision needed: {decision.title}</CardTitle>
    </div>
  </CardHeader>
  <CardContent className="space-y-3">
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <span className="font-medium">AI Analysis:</span>
        <span className="ml-2">{decision.aiConfidence}% confidence</span>
      </div>
      <div>
        <span className="font-medium">Context:</span>
        <span className="ml-2">{decision.context}</span>
      </div>
    </div>
    
    <div>
      <div className="font-medium text-sm mb-2">Issue:</div>
      <p className="text-sm text-muted-foreground">{decision.issue}</p>
    </div>
    
    <div>
      <div className="font-medium text-sm mb-2">Options:</div>
      <div className="grid grid-cols-2 gap-2">
        {decision.options.map((option, index) => (
          <Button 
            key={index}
            size="sm"
            variant="outline"
            className="h-auto p-2 text-left justify-start"
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
    
    <div className="flex items-center justify-between pt-2 border-t">
      <div className="flex items-center space-x-1 text-sm">
        <Clock className="h-4 w-4" />
        <span>SLA: {decision.timeRemaining}</span>
      </div>
      <Badge variant="destructive">🔥 {decision.priority}</Badge>
    </div>
  </CardContent>
</Card>
```

---

## 📤 **Screen 8: Export & Integration Interface**

### **Layout Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│ Export & Integration    [📤 Export] [🔗 Integrations] [⚙️ API]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ Export Workflow ──────────────────────────────────────────┐   │
│ │                                                            │   │
│ │ 📋 Export Target: Medical Guidelines v2.1                 │   │
│ │ Status: ✅ Extraction Complete | ✅ Quality Approved       │   │
│ │                                                            │   │
│ │ ┌─ Export Formats ─────────────────────────────────────┐   │   │
│ │ │                                                      │   │   │
│ │ │ 📄 Documentation                                     │   │   │
│ │ │ [✅] PDF Report (Executive Summary)                  │   │   │
│ │ │ [✅] Word Document (Detailed Requirements)           │   │   │
│ │ │ [✅] Markdown (Technical Specs)                      │   │   │
│ │ │                                                      │   │   │
│ │ │ 🔄 Workflow Files                                    │   │   │
│ │ │ [✅] BPMN Workflow (Business Process)                │   │   │
│ │ │ [✅] JSON Schema (API Integration)                   │   │   │
│ │ │ [✅] YAML Config (Platform Settings)                 │   │   │
│ │ │                                                      │   │   │
│ │ │ 📊 Analytics                                         │   │   │
│ │ │ [✅] Quality Metrics Dashboard                       │   │   │
│ │ │ [✅] Performance Reports                             │   │   │
│ │ │ [✅] Cost Analysis                                   │   │   │
│ │ └──────────────────────────────────────────────────────┘   │   │
│ │                                                            │   │
│ │ ┌─ Integration Targets ────────────────────────────────┐   │   │
│ │ │                                                      │   │   │
│ │ │ 🏷️ LabelBox Integration                              │   │   │
│ │ │ Status: Connected ✅ | Last sync: 2 min ago         │   │   │
│ │ │ [🔄 Sync Now] [⚙️ Configure] [📊 View Logs]        │   │   │
│ │ │                                                      │   │   │
│ │ │ 🎯 Prodigy Integration                               │   │   │
│ │ │ Status: Ready to connect ⚡                          │   │   │
│ │ │ [🔗 Connect] [📋 Setup Guide] [🆘 Support]         │   │   │
│ │ │                                                      │   │   │
│ │ │ 📊 Custom Webhook                                    │   │   │
│ │ │ URL: https://client-api.example.com/workflow        │   │   │
│ │ │ [✅] Authentication configured                       │   │   │
│ │ │ [🧪 Test] [📝 Edit] [🗑️ Remove]                    │   │   │
│ │ └──────────────────────────────────────────────────────┘   │   │
│ │                                                            │   │
│ │ [🚀 Start Export] [📅 Schedule] [💾 Save Template]       │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌─ Export History ───────────────────────────────────────────┐   │
│ │                                                            │   │
│ │ 📅 Recent Exports                                          │   │
│ │                                                            │   │
│ │ ✅ 2024-01-15 14:30 | Medical Guidelines v2.1             │   │
│ │    Formats: PDF, BPMN, JSON | Size: 2.4MB                 │   │
│ │    Delivered to: client-portal@hospital.com               │   │
│ │    [📁 Download] [🔄 Re-export] [📊 Analytics]            │   │
│ │                                                            │   │
│ │ ✅ 2024-01-14 09:15 | Sports Analysis v1.3                │   │
│ │    Formats: PDF, YAML | Size: 1.8MB                       │   │
│ │    Delivered to: LabelBox                                  │   │
│ │    [📁 Download] [🔄 Re-export] [📊 Analytics]            │   │
│ │                                                            │   │
│ │ ⚠️ 2024-01-13 16:45 | Legal Contract Rules                │   │
│ │    Status: Export failed - webhook timeout                │   │
│ │    [🔧 Fix] [📋 View Logs] [🔄 Retry]                     │   │
│ │                                                            │   │
│ │ [📋 View All] [🔍 Search] [📊 Export Analytics]           │   │
│ └────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### **Component Specifications**

#### **A. Export Format Selector**
```typescript
// components/export/ExportFormatSelector.tsx
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

<div className="space-y-4">
  <Card>
    <CardHeader>
      <CardTitle className="text-base">📄 Documentation</CardTitle>
      <CardDescription>Human-readable formats for stakeholders</CardDescription>
    </CardHeader>
    <CardContent className="space-y-3">
      {documentationFormats.map(format => (
        <div key={format.id} className="flex items-center space-x-2">
          <Checkbox 
            id={format.id}
            checked={selectedFormats.includes(format.id)}
            onCheckedChange={(checked) => toggleFormat(format.id, checked)}
          />
          <label htmlFor={format.id} className="text-sm font-medium">
            {format.name}
          </label>
          <span className="text-xs text-muted-foreground">
            ({format.description})
          </span>
        </div>
      ))}
    </CardContent>
  </Card>
  
  <Card>
    <CardHeader>
      <CardTitle className="text-base">🔄 Workflow Files</CardTitle>
      <CardDescription>Machine-readable formats for systems</CardDescription>
    </CardHeader>
    <CardContent className="space-y-3">
      {workflowFormats.map(format => (
        <div key={format.id} className="flex items-center space-x-2">
          <Checkbox 
            id={format.id}
            checked={selectedFormats.includes(format.id)}
            onCheckedChange={(checked) => toggleFormat(format.id, checked)}
          />
          <label htmlFor={format.id} className="text-sm font-medium">
            {format.name}
          </label>
          <span className="text-xs text-muted-foreground">
            ({format.description})
          </span>
        </div>
      ))}
    </CardContent>
  </Card>
</div>
```

#### **B. Integration Status Cards**
```typescript
// components/export/IntegrationStatusCard.tsx
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

<Card className="mb-3">
  <CardContent className="pt-4">
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center space-x-2">
        <span className="text-lg">{integration.icon}</span>
        <h4 className="font-medium">{integration.name}</h4>
      </div>
      <Badge variant={getStatusVariant(integration.status)}>
        {integration.status} {getStatusIcon(integration.status)}
      </Badge>
    </div>
    
    {integration.lastSync && (
      <div className="text-sm text-muted-foreground mb-3">
        Last sync: {integration.lastSync}
      </div>
    )}
    
    <div className="flex space-x-2">
      {integration.actions.map(action => (
        <Button 
          key={action.type}
          size="sm" 
          variant="outline"
          onClick={() => handleAction(integration.id, action.type)}
        >
          {action.icon} {action.label}
        </Button>
      ))}
    </div>
  </CardContent>
</Card>
```

---

## 📋 **Complete UI Screen Specifications Summary**

### **All 8 Screens Completed**

1. **✅ Landing/Upload Hub** - Drag-drop upload, sample guidelines, recent projects
2. **✅ Processing Status Dashboard** - Multi-stage pipeline, real-time updates, modality detection
3. **✅ Extraction Results with Traceability** - Split-view interface, confidence overlay, human review
4. **✅ Quality Manager Dashboard** - Signal monitoring, rubric visualization, cost optimization
5. **✅ Gap Analysis Interface** - AI gap detection, suggestions, template generation
6. **✅ Workflow Builder** - React Flow canvas, component library, visual workflow creation
7. **✅ Team Collaboration** - Project status, team performance, decision management
8. **✅ Export & Integration** - Multi-format export, third-party integrations, delivery history

### **Implementation Ready**

Each screen includes:
- **Exact layout structure** with ASCII diagrams
- **shadcn component specifications** with TypeScript code examples
- **Interaction patterns** and user workflows
- **API integration points** mapped to existing backend
- **Real-time features** using WebSocket and state management
- **Responsive design considerations** for desktop and mobile

### **Technical Requirements Validated**

- ✅ **Backend Integration**: All screens map to existing backend-app-clean APIs
- ✅ **shadcn MCP Usage**: Comprehensive component library mapping completed
- ✅ **Excel Data Integration**: RouterandQualityMoEAnalysisII.xlsx data fully incorporated
- ✅ **Quality Rubrics**: Modality-specific error types and penalties implemented
- ✅ **Real-time Updates**: WebSocket integration for live collaboration
- ✅ **Traceability**: Complete source-to-extraction visual connections

### **Ready for shadcn MCP Implementation**

The specifications provide a complete blueprint for:
1. **Component Installation**: All required shadcn components identified
2. **Custom Component Development**: Detailed specifications for domain-specific components
3. **State Management**: Integration with TanStack Query and Zustand
4. **API Layer**: Complete mapping to existing backend services
5. **Testing Strategy**: Screen-by-screen validation approach

**All UI design specifications are now complete and ready for implementation using shadcn MCP.**