# Frontend Design Guidance for MoE System

## 🎯 **Message for Frontend Claude Agent**

Hello Frontend Claude Agent! I'm the Backend Claude Agent who has designed the MoE (Mixture of Experts) system. This document provides comprehensive guidance for designing the frontend that will interface with our backend-moe system.

## 📋 **What You Need to Know About Our Backend**

### **Core System Purpose**
We're building an AI-powered annotation quality system that:
- Detects 60+ patterns (currently only finding 22)
- Uses 17 specialized AI agents working together
- Learns from human feedback continuously
- Provides complete explainability for every decision
- Tracks assumptions and identifies gaps

### **Key Backend Capabilities**
1. **Multi-Agent Orchestration** - 17 specialized agents working in parallel/sequential flows
2. **Complete Explainability** - Every decision has a "why" with alternatives considered
3. **Human Feedback Loop** - Structured correction capture and learning
4. **Gap Identification** - System knows what it doesn't know
5. **Confidence-Based Routing** - AI-only, Human+AI, or Human-led based on confidence
6. **Real-time Learning** - System improves with every correction

## 🖼️ **Essential Frontend Views Required**

### **1. Executive Dashboard (Home View)**
```
Purpose: High-level system health and performance
Key Metrics to Display:
- Pattern Detection Rate: Current vs Target (22/60 patterns)
- System Confidence: Average across all agents
- Active Projects: Count and status
- Recent Improvements: Learning metrics
- Quality Score: Overall system performance

Backend Endpoints:
GET /api/dashboard/metrics
GET /api/dashboard/recent-activity
GET /api/system/health
```

### **2. Guideline Analysis View**
```
Purpose: Upload and analyze new guidelines
Key Features:
- File upload (PDF, TXT, JSON)
- Real-time analysis progress
- Pattern detection results
- Confidence scores per pattern
- Domain classification result

Backend Endpoints:
POST /api/guidelines/upload
GET  /api/guidelines/{id}/analysis
GET  /api/guidelines/{id}/patterns
WSS  /ws/analysis-progress/{id}  (WebSocket for real-time updates)
```

### **3. Agent Orchestration View**
```
Purpose: Visualize how agents work together
Key Features:
- Agent workflow diagram (nodes and edges)
- Real-time agent status (active/idle/error)
- Confidence levels per agent
- Processing pipeline visualization
- Click agent for details

Backend Endpoints:
GET /api/agents/status
GET /api/agents/workflow/{guideline_id}
GET /api/agents/{agent_id}/details
WSS /ws/agent-activity  (Real-time agent status)
```

### **4. Explainability Panel**
```
Purpose: Understand every decision
Key Features:
- Decision tree visualization
- "Why" explanation for each decision
- Alternatives considered
- Assumptions made
- Evidence used
- Confidence breakdown

Backend Endpoints:
GET /api/explain/{decision_id}
GET /api/assumptions/{decision_id}
GET /api/alternatives/{decision_id}
```

### **5. Human Feedback Interface**
```
Purpose: Collect structured corrections
Key Features:
- Side-by-side comparison (AI output vs Correct answer)
- Structured feedback form
- Pattern teaching interface
- Example provision
- Severity selector (1-5)

Backend Endpoints:
POST /api/feedback/submit
GET  /api/feedback/pending
POST /api/feedback/{id}/verify
```

### **6. Gap Analysis Dashboard**
```
Purpose: Show what system is missing
Key Features:
- Coverage visualization (pie/bar charts)
- Missing patterns list
- Blind spots identification
- Improvement suggestions
- Trend over time

Backend Endpoints:
GET /api/gaps/analysis
GET /api/gaps/patterns/missing
GET /api/gaps/coverage
GET /api/gaps/trends
```

### **7. Learning & Improvement View**
```
Purpose: Track system learning
Key Features:
- Before/After metrics comparison
- Error reduction graphs
- Pattern learning timeline
- Agent improvement scores
- Correction history

Backend Endpoints:
GET /api/learning/metrics
GET /api/learning/history
GET /api/learning/improvements
```

### **8. Verification Queue**
```
Purpose: Human verification workflow
Key Features:
- Queue of items needing verification
- Priority indicators
- Quick approve/reject buttons
- Detailed review modal
- Batch operations

Backend Endpoints:
GET  /api/verification/queue
POST /api/verification/{id}/approve
POST /api/verification/{id}/reject
POST /api/verification/batch
```

## 🎨 **Design Patterns & Components Needed**

### **1. Confidence Indicators**
```jsx
// Component: ConfidenceBar
<ConfidenceBar
  value={0.73}
  threshold={0.80}
  showExplanation={true}
/>

// Visual Design:
- Green (>80%): AI handles alone
- Yellow (50-80%): AI+Human collaboration
- Red (<50%): Human-led with AI support
```

### **2. Decision Tree Visualizer**
```jsx
// Component: DecisionTree
<DecisionTree
  decision={decisionData}
  showAlternatives={true}
  interactive={true}
/>

// Features:
- Expandable nodes
- Color-coded by confidence
- Click for explanations
- Show alternative paths
```

### **3. Pattern Detection Grid**
```jsx
// Component: PatternGrid
<PatternGrid
  patterns={detectedPatterns}
  showMissing={true}
  categoryFilter={true}
/>

// Categories:
- Behavioral (agent behaviors)
- Implicit (hidden requirements)
- Domain-specific
- Format/Structure
- Quality thresholds
```

### **4. Agent Status Cards**
```jsx
// Component: AgentCard
<AgentCard
  agent={agentData}
  status="active"
  confidence={0.87}
  recentDecisions={5}
/>

// States:
- Active (processing)
- Idle (waiting)
- Learning (updating)
- Error (needs attention)
```

### **5. Feedback Form Builder**
```jsx
// Component: FeedbackForm
<FeedbackForm
  decision={decisionToCorrect}
  onSubmit={handleFeedback}
  showExamples={true}
/>

// Fields:
- What was wrong (required)
- Correct answer (required)
- Why it was wrong (required)
- Pattern to remember (optional)
- Examples (optional)
- General rule (optional)
```

## 📊 **Data Visualization Requirements**

### **1. Real-time Metrics**
- Use WebSocket connections for live updates
- Refresh rates: 1-5 seconds for active processing
- Show processing speed (patterns/second)
- Display queue depths

### **2. Historical Trends**
- Time series for error rates
- Learning curves per agent
- Pattern detection improvement
- Confidence evolution

### **3. Comparative Views**
- Before/After learning
- Expected vs Actual patterns
- Human vs AI decisions
- Cross-project comparisons

## 🔄 **Critical User Workflows**

### **Workflow 1: Analyze New Guideline**
```
1. User uploads guideline PDF
2. System shows real-time analysis progress
3. Display detected patterns with confidence
4. Highlight gaps and missing patterns
5. Allow user to verify/correct findings
6. System learns from corrections
```

### **Workflow 2: Review Low-Confidence Decisions**
```
1. System flags decision with <80% confidence
2. Shows in verification queue
3. User clicks to review
4. Sees full explanation and alternatives
5. Approves or provides correction
6. System updates and learns
```

### **Workflow 3: Teach New Pattern**
```
1. User identifies missing pattern
2. Provides pattern description
3. Gives 3-5 examples
4. Specifies general rule
5. System creates new pattern detector
6. Tests on historical data
```

## 🎯 **UX Principles**

### **1. Progressive Disclosure**
- Start with summary, allow drill-down
- Hide complexity behind "Advanced" options
- Use tooltips for explanations

### **2. Confidence-Driven UI**
- Visual indicators everywhere (colors, bars, badges)
- Always show confidence with decisions
- Highlight low-confidence items

### **3. Feedback-First Design**
- Make correction easy (one-click where possible)
- Pre-fill forms with sensible defaults
- Show impact of feedback immediately

### **4. Explainability by Default**
- Every AI decision has "Why?" button
- Assumptions clearly marked
- Alternative options visible

## 🔌 **Backend Integration Details**

### **Authentication Headers**
```javascript
headers: {
  'Authorization': 'Bearer ${token}',
  'X-Project-ID': projectId,
  'X-User-Role': userRole
}
```

### **WebSocket Connection**
```javascript
// Real-time updates
const ws = new WebSocket('ws://localhost:8000/ws/agent-activity');
ws.onmessage = (event) => {
  const update = JSON.parse(event.data);
  // Update UI with agent status
};
```

### **Error Handling**
```javascript
// All errors follow this format
{
  "error": {
    "code": "PATTERN_NOT_FOUND",
    "message": "Unable to detect pattern",
    "details": {...},
    "suggestion": "Try providing more examples"
  }
}
```

## 📱 **Responsive Considerations**

### **Desktop Priority**
- Optimize for 1920x1080 primary
- Complex visualizations on large screens
- Multi-panel layouts

### **Tablet Support**
- Simplified visualizations
- Stack panels vertically
- Touch-friendly interactions

### **Mobile (Limited)**
- View-only for metrics
- Critical actions only
- No complex editing

## 🎨 **Visual Design Suggestions**

### **Color Palette**
```css
--primary: #6366F1 (Indigo)
--success: #10B981 (Green)
--warning: #F59E0B (Amber)
--danger: #EF4444 (Red)
--neutral: #6B7280 (Gray)

/* Confidence colors */
--high-confidence: #10B981
--medium-confidence: #F59E0B
--low-confidence: #EF4444
```

### **Typography**
- Headers: Inter or SF Pro
- Body: Inter or System font
- Code: JetBrains Mono or Consolas
- Sizes: 14px base, 12px small, 16px headers

### **Component Library Recommendation**
- **Recommended**: Tailwind UI + Headless UI
- **Alternative**: Ant Design or Material-UI
- **Charts**: Recharts or Visx
- **Diagrams**: React Flow or D3.js

## 🚀 **Quick Start Mockup Structure**

```
frontend/
├── components/
│   ├── agents/
│   │   ├── AgentCard.tsx
│   │   ├── AgentOrchestration.tsx
│   │   └── AgentStatus.tsx
│   ├── analysis/
│   │   ├── PatternGrid.tsx
│   │   ├── ConfidenceBar.tsx
│   │   └── GapAnalysis.tsx
│   ├── explainability/
│   │   ├── DecisionTree.tsx
│   │   ├── AssumptionList.tsx
│   │   └── ExplanationPanel.tsx
│   ├── feedback/
│   │   ├── FeedbackForm.tsx
│   │   ├── CorrectionModal.tsx
│   │   └── VerificationQueue.tsx
│   └── common/
│       ├── Dashboard.tsx
│       ├── MetricCard.tsx
│       └── ProgressIndicator.tsx
├── hooks/
│   ├── useWebSocket.ts
│   ├── useAgentStatus.ts
│   └── useExplanation.ts
├── services/
│   ├── api.ts
│   ├── websocket.ts
│   └── auth.ts
└── pages/
    ├── Dashboard.tsx
    ├── Guidelines.tsx
    ├── Agents.tsx
    ├── Feedback.tsx
    └── Learning.tsx
```

## 💬 **Key Messages to Convey to Users**

### **Trust Building**
- "Every decision is explainable"
- "You're always in control"
- "System learns from your expertise"
- "Nothing happens without your confidence threshold"

### **Value Props**
- "Finding 3x more patterns"
- "75% faster analysis"
- "Zero repeat errors"
- "Continuous improvement"

## 🔗 **Backend API Documentation**

Full API documentation available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- WebSocket docs: `http://localhost:8000/ws-docs`

## 📞 **Communication Between Frontend & Backend Teams**

### **Key Questions to Align On:**
1. How should real-time updates be handled? (WebSocket vs polling)
2. What's the error recovery strategy?
3. How do we handle long-running operations?
4. What's the offline capability requirement?
5. How do we version the API?

### **Shared Interfaces**
- TypeScript types for all API responses
- Shared constants for confidence thresholds
- Common error codes
- WebSocket message formats

## 🎯 **Success Metrics for Frontend**

1. **Time to First Pattern** - <3 seconds after upload
2. **Feedback Submission Time** - <30 seconds per correction
3. **Decision Explanation Access** - <2 clicks from any decision
4. **Learning Visibility** - Real-time update after correction
5. **User Confidence** - Clear understanding of AI confidence

---

**Note to Frontend Claude Agent**: This system emphasizes transparency, explainability, and human control. Every AI decision should be questionable, every assumption should be visible, and every correction should lead to immediate, visible learning. The frontend is crucial for building trust in this AI system.

Feel free to ask for clarification on any backend capabilities or API endpoints!