# Original UI Data Requirements Analysis

## Data Structure Required by Original RunOperationsScreen

### 1. **Project Object Structure:**
```javascript
{
  id: string,                    // Unique identifier
  title: string,                 // Project name
  industry: string,              // Domain/industry
  description: string,           // Project description
  statusColor: string,           // CSS class for status
  qualityScore: string,          // Overall quality percentage
  processingSpeed: string,       // Average processing time
  roi: string,                   // Return on investment
  
  // Pipeline visualization data
  pipeline: {
    stages: [                    // Array of workflow stages
      {
        id: string,              // Stage identifier
        name: string,            // Stage display name
        status: 'completed' | 'active' | 'pending' | 'blocked',
        icon: string,            // Icon component name
        description: string      // Stage description
      }
    ],
    currentStage: string,        // ID of currently active stage
    completionRate: number,      // Progress as decimal (0-1)
    issue?: string              // Optional issue description
  },
  
  // Active AI agents
  agents: [
    {
      id: string,                // Agent identifier
      name: string,              // Agent display name
      type: string,              // Agent type
      status: 'active' | 'paused' | 'error',
      accuracy: string,          // Accuracy percentage
      throughput: string         // Processing throughput
    }
  ],
  
  // Suggested new agents
  neededAgents: [
    {
      id: string,                // Suggested agent ID
      name: string,              // Agent name
      reason: string,            // Why it's needed
      priority: 'critical' | 'high' | 'medium' | 'low',
      description: string,       // Detailed description
      suggestedFor: string       // Which stage it's for
    }
  ],
  
  // Performance metrics
  metrics: {
    totalProcessed: number,      // Total items processed
    avgProcessingTime: string,   // Average time per item
    qualityScore: number,        // Quality score (0-100)
    errorRate: string,           // Error percentage
    lastUpdated: string         // Last update timestamp
  }
}
```

## 2. **What We Currently Have from Guidelines:**

From our guideline analysis, we have:
```javascript
// From server.js /api/projects
{
  id: "project-medical",
  name: "Medical Imaging QA", 
  description: "Quality assurance for...",
  status: "active",
  workflows: [...],
  agentCount: 3,
  metrics: {
    accuracy: 97.66,
    completeness: 95.58,
    consistency: 94.11
  }
}
```

## 3. **Data Mapping Required:**

### Summary Cards (Top Row):
- ✅ **Active Projects**: `projects.length`
- ✅ **Average Quality**: `avg(projects[].metrics.accuracy)`
- ✅ **Annual Savings**: MISSING - need to calculate
- ✅ **AI Helpers Active**: `agents.length`

### Project Cards Need:
- ✅ **title**: Map from `name`
- ❌ **industry**: MISSING - need to extract from domain
- ✅ **description**: Available
- ❌ **statusColor**: MISSING - need to map from status
- ❌ **qualityScore**: MISSING - need to format metrics.accuracy
- ❌ **processingSpeed**: MISSING - need to calculate from workflows
- ❌ **roi**: MISSING - need to calculate

### Pipeline Visualization Needs:
- ❌ **pipeline.stages**: MISSING - need to convert workflow.steps
- ❌ **pipeline.currentStage**: MISSING - need to simulate
- ❌ **pipeline.completionRate**: MISSING - need to calculate
- ❌ **pipeline.issue**: MISSING - need to generate from analysis

### Agent Data Needs:
- ✅ **agents[].id**: Available 
- ✅ **agents[].name**: Available
- ✅ **agents[].type**: Available
- ❌ **agents[].status**: MISSING - need to simulate
- ❌ **agents[].accuracy**: MISSING - need to calculate
- ❌ **agents[].throughput**: MISSING - need to simulate

### Needed Agents:
- ❌ **neededAgents**: MISSING - need to generate from guideline analysis

### Metrics:
- ❌ **totalProcessed**: MISSING - need to simulate
- ❌ **avgProcessingTime**: MISSING - need to calculate
- ❌ **errorRate**: MISSING - need to calculate
- ❌ **lastUpdated**: MISSING - need to add timestamps

## 4. **Action Plan:**

1. ✅ Keep current guideline data as foundation
2. ❌ Enhance backend to generate ALL missing fields
3. ❌ Create data transformation layer
4. ❌ Map workflow steps → pipeline stages
5. ❌ Generate realistic metrics and suggestions
6. ❌ Connect original UI to enhanced backend data