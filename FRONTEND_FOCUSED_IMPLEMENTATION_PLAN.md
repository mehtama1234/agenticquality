# Frontend-Focused Implementation Plan
## Building the UX Specifications with shadcn MCP

## 🎯 **Implementation Focus**

Since we have backend-app-clean already built and running, our focus is purely on creating the frontend that brings our comprehensive UX specifications to life. We'll build a sophisticated frontend that connects to our existing backend APIs.

---

## 🏗️ **Frontend Technology Stack (Simplified)**

### **Core Stack Selection**
```typescript
┌─────────────────────────────────────────────────────────┐
│                Frontend-Only Architecture               │
├─────────────────────────────────────────────────────────┤
│ Framework:     Next.js 15 (App Router)                │
│ UI Library:    shadcn/ui + Radix UI                   │
│ Styling:       Tailwind CSS v4                        │
│ Language:      TypeScript 5.8                         │
│ State:         Zustand + TanStack Query               │
│ Charts:        Recharts (via shadcn chart components) │
│ Flow:          React Flow v11                         │
│ Animation:     Framer Motion v10                      │
│ Icons:         Lucide React                           │
│ Backend:       Existing backend-app-clean (Port 3001) │
└─────────────────────────────────────────────────────────┘
```

### **Why This Stack Works Perfectly**
- **shadcn/ui**: Proven for rapid prototyping and professional UIs
- **Existing Backend**: No backend development needed
- **TypeScript**: Type safety with our existing API interfaces
- **Modern React**: Latest patterns and performance optimizations

---

## 📋 **Component Mapping from UX Specifications**

### **1. Guideline Processing Components**

#### **A. Upload & Analysis Hub**
```typescript
┌─ Required shadcn Components ────────────────────────────┐
│ npx shadcn@latest add button card progress badge       │
│ npx shadcn@latest add dialog sheet tabs                │
│ npx shadcn@latest add input textarea                   │
└─────────────────────────────────────────────────────────┘

Custom Components to Build:
┌─────────────────────────────────────────────────────────┐
│ • DocumentUploadZone - Drag-drop with preview         │
│ • SampleGuidelineCarousel - Sample selection interface │
│ • ProcessingStatusTracker - Multi-stage progress      │
│ • ModalityDetectionDisplay - Real-time modality info  │
└─────────────────────────────────────────────────────────┘

API Integration:
- POST /api/guidelines/process-sample
- WebSocket /ws for real-time updates
- GET /api/guidelines/:id/status
```

#### **B. Extraction Results with Traceability**
```typescript
┌─ Required shadcn Components ────────────────────────────┐
│ npx shadcn@latest add data-table scroll-area           │
│ npx shadcn@latest add accordion collapsible            │
│ npx shadcn@latest add tooltip popover                  │
└─────────────────────────────────────────────────────────┘

Custom Components to Build:
┌─────────────────────────────────────────────────────────┐
│ • InteractiveDocumentViewer - Source with highlighting │
│ • ExtractionResultsTree - Hierarchical category view  │
│ • ConfidenceOverlay - Color-coded confidence mapping   │
│ • TraceabilityConnector - Visual source-to-result links│
└─────────────────────────────────────────────────────────┘

API Integration:
- GET /api/guidelines/:id/results
- PUT /api/guidelines/:id/results (for corrections)
```

#### **C. Human Review & Correction Interface**
```typescript
┌─ Required shadcn Components ────────────────────────────┐
│ npx shadcn@latest add form checkbox radio-group        │
│ npx shadcn@latest add select dropdown-menu             │
│ npx shadcn@latest add alert alert-dialog               │
└─────────────────────────────────────────────────────────┘

Custom Components to Build:
┌─────────────────────────────────────────────────────────┐
│ • ItemReviewCard - Individual item review interface    │
│ • LLMReasoningPanel - AI transparency display          │
│ • CorrectionInterface - Human feedback collection      │
│ • CollaborationComments - Team discussion interface    │
└─────────────────────────────────────────────────────────┘

API Integration:
- POST /api/human-decisions
- GET /api/human-decisions/:id
```

### **2. Quality Management Components**

#### **A. Quality Dashboard Hierarchy**
```typescript
┌─ Required shadcn Components ────────────────────────────┐
│ npx shadcn@latest add dashboard chart                  │
│ npx shadcn@latest add table data-table                 │
│ npx shadcn@latest add navigation-menu                  │
└─────────────────────────────────────────────────────────┘

Custom Components to Build:
┌─────────────────────────────────────────────────────────┐
│ • ExecutiveDashboard - High-level quality overview     │
│ • OperationalDashboard - Real-time signal monitoring   │
│ • TacticalDashboard - Project-level quality analysis   │
│ • QualityMetricsChart - Custom chart components        │
└─────────────────────────────────────────────────────────┘

API Integration:
- GET /api/quality/dashboard
- GET /api/quality/metrics
- WebSocket for real-time quality updates
```

#### **B. Modality-Specific Rubric Visualization**
```typescript
┌─ Required shadcn Components ────────────────────────────┐
│ npx shadcn@latest add slider switch                    │
│ npx shadcn@latest add separator                        │
│ npx shadcn@latest add command                          │
└─────────────────────────────────────────────────────────┘

Custom Components to Build:
┌─────────────────────────────────────────────────────────┐
│ • ModalitySelector - Choose between Legal/Sports/etc   │
│ • QualityRubricGrid - Display error types and penalties│
│ • DynamicAdjustmentPanel - Approve/reject adjustments  │
│ • SignalMonitoringCards - AI/Human signal status       │
└─────────────────────────────────────────────────────────┘

API Integration:
- GET /api/quality/configuration
- PUT /api/quality/configuration
```

#### **C. Workflow Generation & Export**
```typescript
┌─ Required shadcn Components ────────────────────────────┐
│ npx shadcn@latest add calendar date-picker             │
│ npx shadcn@latest add avatar                           │
│ npx shadcn@latest add badge                            │
└─────────────────────────────────────────────────────────┘

Custom Components to Build:
┌─────────────────────────────────────────────────────────┐
│ • WorkflowBuilder - React Flow based workflow editor   │
│ • QualityGateNodes - Custom nodes for quality gates    │
│ • TeamAssignmentInterface - Assign people to tasks     │
│ • ExportOptionsPanel - Multiple format exports         │
└─────────────────────────────────────────────────────────┘

API Integration:
- POST /api/guidelines/:id/generate-workflow
- GET /api/workflows/:id/export
```

---

## 🚀 **4-Phase Implementation Plan**

### **Phase 1: Foundation & Upload (Week 1-2)**
```typescript
Sprint 1 Goals:
┌─────────────────────────────────────────────────────────┐
│ 1. Next.js project setup with shadcn/ui               │
│ 2. Backend integration layer (API client)              │
│ 3. Document upload interface                           │
│ 4. Sample guidelines selection                         │
│ 5. Basic processing status display                     │
└─────────────────────────────────────────────────────────┘

Deliverables:
✅ Working upload interface
✅ Backend connectivity
✅ Sample guideline processing
✅ Real-time status updates

Success Criteria:
- Users can upload documents and see processing
- All 3 sample guidelines work correctly
- Real-time updates display properly
```

### **Phase 2: Extraction & Traceability (Week 3-4)**
```typescript
Sprint 2 Goals:
┌─────────────────────────────────────────────────────────┐
│ 1. Extraction results display (11 categories)          │
│ 2. Interactive source document viewer                  │
│ 3. Confidence visualization                            │
│ 4. Basic traceability (click to trace)                 │
│ 5. Modality detection display                          │
└─────────────────────────────────────────────────────────┘

Deliverables:
✅ Complete extraction results interface
✅ Source-to-result traceability
✅ Confidence heat map overlay
✅ Modality-specific highlighting

Success Criteria:
- Users can see all extracted items with confidence
- Click any item to see source text
- Modality detection works visually
```

### **Phase 3: Quality Management (Week 5-6)**
```typescript
Sprint 3 Goals:
┌─────────────────────────────────────────────────────────┐
│ 1. Quality dashboard implementation                     │
│ 2. Modality-specific rubric display                    │
│ 3. Signal monitoring interface                         │
│ 4. Dynamic adjustment visualization                     │
│ 5. Human review interface                              │
└─────────────────────────────────────────────────────────┘

Deliverables:
✅ Executive/Operational/Tactical dashboards
✅ Real-time quality signal monitoring
✅ Rubric application visualization
✅ Human correction interface

Success Criteria:
- Quality managers can monitor all signals
- Rubrics display correctly for each modality
- Human corrections work seamlessly
```

### **Phase 4: Advanced Features & Polish (Week 7-8)**
```typescript
Sprint 4 Goals:
┌─────────────────────────────────────────────────────────┐
│ 1. Gap analysis interface                               │
│ 2. LLM judge transparency                               │
│ 3. Workflow generation with React Flow                 │
│ 4. Advanced animations and polish                      │
│ 5. Export and integration features                     │
└─────────────────────────────────────────────────────────┘

Deliverables:
✅ Complete gap analysis with AI suggestions
✅ Transparent LLM reasoning display
✅ Visual workflow generation
✅ Professional animations and UX polish

Success Criteria:
- Users can identify and fill gaps
- AI reasoning is completely transparent
- Generated workflows are visually compelling
```

---

## 📁 **Project Structure Setup**

### **Recommended Next.js Project Structure**
```typescript
guideline-intelligence-platform/
├── app/                          # Next.js App Router
│   ├── (dashboard)/             # Dashboard routes
│   │   ├── upload/
│   │   ├── analysis/
│   │   ├── quality/
│   │   └── workflow/
│   ├── api/                     # API routes (proxy to backend)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                      # shadcn components
│   ├── guideline/               # Guideline-specific components
│   │   ├── DocumentUploadZone.tsx
│   │   ├── ExtractionResultsTree.tsx
│   │   ├── TraceabilityViewer.tsx
│   │   └── ModalityDetector.tsx
│   ├── quality/                 # Quality management components
│   │   ├── QualityDashboard.tsx
│   │   ├── RubricVisualizer.tsx
│   │   ├── SignalMonitor.tsx
│   │   └── DynamicAdjustments.tsx
│   └── workflow/                # Workflow components
│       ├── WorkflowBuilder.tsx
│       ├── QualityGateNode.tsx
│       └── ExportPanel.tsx
├── lib/
│   ├── api.ts                   # Backend API client
│   ├── websocket.ts             # WebSocket management
│   ├── types.ts                 # TypeScript interfaces
│   └── utils.ts                 # Utility functions
├── hooks/
│   ├── useExtractionResults.ts
│   ├── useQualityMetrics.ts
│   ├── useRealTimeUpdates.ts
│   └── useTraceability.ts
└── stores/
    ├── extractionStore.ts       # Zustand store for extraction
    ├── qualityStore.ts          # Zustand store for quality
    └── uiStore.ts               # UI state management
```

---

## 🔧 **Development Commands & Setup**

### **Initial Setup Commands**
```bash
# 1. Create Next.js project
npx create-next-app@latest guideline-intelligence-platform --typescript --tailwind --app

# 2. Setup shadcn/ui
npx shadcn@latest init

# 3. Install core dependencies
npm install zustand @tanstack/react-query framer-motion recharts react-flow-renderer

# 4. Add all required shadcn components
npx shadcn@latest add dashboard chart data-table card progress badge
npx shadcn@latest add dialog sheet tabs button input textarea
npx shadcn@latest add form checkbox radio-group select dropdown-menu
npx shadcn@latest add alert alert-dialog command tooltip popover
npx shadcn@latest add scroll-area accordion collapsible separator
npx shadcn@latest add navigation-menu slider switch avatar
npx shadcn@latest add calendar date-picker
```

### **API Integration Setup**
```typescript
// lib/api.ts - Backend integration
export const backendAPI = {
  baseURL: 'http://localhost:3001/api',
  
  // Guideline processing
  async processSample(fileName: string, domain: string) {
    return fetch(`${this.baseURL}/guidelines/process-sample`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName, clientId: 'demo', domainContext: domain })
    }).then(res => res.json());
  },
  
  // Quality metrics
  async getQualityMetrics(timeRange?: string) {
    return fetch(`${this.baseURL}/quality/metrics?timeRange=${timeRange || '30d'}`);
  },
  
  // Real-time WebSocket
  createWebSocket() {
    return new WebSocket('ws://localhost:3001/ws');
  }
};
```

---

## 🎯 **Implementation Strategy**

### **Rapid Prototyping Approach**
1. **Start with shadcn components** - Get basic layouts working quickly
2. **Add custom styling** - Use Tailwind for rapid customization
3. **Connect to existing backend** - Leverage all our existing APIs
4. **Iterate based on UX specs** - Build exactly what we specified
5. **Polish progressively** - Add animations and advanced features

### **Success Metrics for Each Phase**
- **Phase 1**: Upload and processing works end-to-end
- **Phase 2**: Complete traceability is functional
- **Phase 3**: Quality management is fully operational
- **Phase 4**: Professional-grade UX with all advanced features

### **Risk Mitigation**
- **Use proven components** (shadcn) to reduce development risk
- **Build incrementally** so we always have a working version
- **Focus on backend integration** since that's our strength
- **Prioritize core features** over advanced animations initially

---

## 🚀 **Ready to Start Implementation**

Since you want to focus on frontend, I recommend we:

1. **Start Phase 1 immediately** - Set up the Next.js project with shadcn
2. **Build the upload interface first** - Get the basic flow working
3. **Connect to our existing backend** - Leverage backend-app-clean APIs
4. **Iterate rapidly** using our comprehensive UX specifications

Should we begin with Phase 1 setup and the document upload interface?