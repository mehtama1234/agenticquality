# Main App Changes - Implementation Plan

## 🎯 Overview
Transform the main app to incorporate showcase features and add critical missing components.

---

## 📁 File Changes Required

### 1. **App.tsx** - Add new routes and context
```typescript
// Current routes (keep these):
'discover' | 'workflow' | 'generate' | 'review' | 'control' | 'test' | 
'collab-demo' | 'knowledge-graphs' | 'annotation-projects' | 
'rlhf-feedback' | 'quality-dashboard' | 'chain-of-thought' | 
'agent-creation' | 'live-development'

// ADD these new routes:
| 'guidelines'        // Guidelines Intelligence (NEW!)
| 'upload-extract'    // From showcase
| 'workflow-builder'  // Enhanced from showcase
| 'results'          // From showcase
| 'agent-factory'    // Live development story
| 'demo-mode'        // Toggle for demo vs production

// ADD user context:
interface AppState {
  currentRoute: ActiveRoute;
  userRole: UserRole;
  sidebarOpen: boolean;
  mode: 'demo' | 'production';  // NEW!
  projectId?: string;            // NEW!
  guidelineId?: string;          // NEW!
}
```

### 2. **NavigationSidebar.tsx** - Reorganize navigation
```typescript
// REORGANIZED menu structure:
const navSections = [
  {
    title: 'DISCOVER',
    items: [
      { route: 'discover', label: 'Platform Overview', icon: Compass },
      { route: 'demo-mode', label: 'Interactive Demo', icon: PlayCircle, badge: 'NEW' }
    ]
  },
  {
    title: 'BUILD',
    items: [
      { route: 'guidelines', label: 'Guidelines Intelligence', icon: FileText, badge: 'START HERE' },
      { route: 'upload-extract', label: 'Upload & Extract', icon: Upload },
      { route: 'generate', label: 'Create AI Agents', icon: Bot },
      { route: 'workflow', label: 'Design Workflow', icon: GitBranch },
      { route: 'agent-factory', label: 'Agent Factory', icon: Sparkles, badge: 'LIVE' },
      { route: 'test', label: 'Test & Validate', icon: FlaskConical }
    ]
  },
  {
    title: 'OPERATE',
    items: [
      { route: 'annotation-projects', label: 'Annotation Queue', icon: Tag },
      { route: 'control', label: 'Human Control', icon: MonitorSpeaker, badge: '3' },
      { route: 'review', label: 'Quality Review', icon: Shield },
      { route: 'collab-demo', label: 'Collaboration', icon: Users }
    ]
  },
  {
    title: 'ANALYZE',
    items: [
      { route: 'results', label: 'Results Dashboard', icon: BarChart3 },
      { route: 'quality-dashboard', label: 'Quality Metrics', icon: TrendingUp },
      { route: 'chain-of-thought', label: 'Decision Insights', icon: Brain }
    ]
  },
  {
    title: 'ADVANCED',
    items: [
      { route: 'knowledge-graphs', label: 'Knowledge Graphs', icon: Database },
      { route: 'rlhf-feedback', label: 'RLHF Training', icon: Network },
      { route: 'agent-creation', label: 'Meta-Agents', icon: Cpu }
    ]
  }
];
```

### 3. **Create New Component: GuidelinesIntelligence.tsx**
```typescript
// Location: src/components/agentic-qm/GuidelinesIntelligence.tsx

export function GuidelinesIntelligence() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [validationMode, setValidationMode] = useState('workflow');
  
  return (
    <div className="h-full flex">
      {/* Left Panel: Upload & Status */}
      <div className="w-1/3 border-r p-6">
        <FileUpload onUpload={handleUpload} />
        <ExtractionProgress status={extractionStatus} />
      </div>
      
      {/* Center Panel: Extracted Content */}
      <div className="flex-1 p-6">
        <Tabs value={validationMode}>
          <TabsList>
            <TabsTrigger value="workflow">Workflow Steps</TabsTrigger>
            <TabsTrigger value="quality">Quality Requirements</TabsTrigger>
            <TabsTrigger value="rules">Business Rules</TabsTrigger>
            <TabsTrigger value="agents">Agent Requirements</TabsTrigger>
          </TabsList>
          
          <TabsContent value="workflow">
            <WorkflowValidation steps={extractedData?.workflow} />
          </TabsContent>
          
          <TabsContent value="quality">
            <QualityRequirements requirements={extractedData?.quality} />
          </TabsContent>
          
          <TabsContent value="rules">
            <BusinessRules rules={extractedData?.rules} />
          </TabsContent>
          
          <TabsContent value="agents">
            <AgentRequirements agents={extractedData?.agents} />
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Right Panel: Actions & Summary */}
      <div className="w-1/3 border-l p-6">
        <ValidationSummary data={extractedData} />
        <Button onClick={proceedToAgentCreation}>
          Create Agents →
        </Button>
      </div>
    </div>
  );
}
```

### 4. **Integrate Showcase Components**
```typescript
// Move these from showcase to main app:

// FROM: src/ShowcaseApp.tsx components
// TO: src/components/agentic-qm/

1. EnhancedUploadAndExtractWithCode → UploadExtractPage.tsx
2. EnhancedAgentCreation → AgentCreationPage.tsx  
3. EnhancedWorkflowBuilder → WorkflowBuilderPage.tsx
4. EnhancedResultsDashboard → ResultsDashboardPage.tsx
5. LiveAgentDevelopmentComplete → AgentFactoryPage.tsx
```

### 5. **Add Mode Switcher to Header**
```typescript
// In AppShell.tsx or Header component:

<div className="flex items-center gap-4">
  {/* Mode Switcher */}
  <ToggleGroup value={appState.mode} onValueChange={setMode}>
    <ToggleGroupItem value="demo">
      <PlayCircle className="w-4 h-4 mr-2" />
      Demo Mode
    </ToggleGroupItem>
    <ToggleGroupItem value="production">
      <Briefcase className="w-4 h-4 mr-2" />
      Production
    </ToggleGroupItem>
  </ToggleGroup>
  
  {/* Existing user role selector */}
  <UserRoleSelector />
</div>
```

### 6. **Update App.tsx Routing**
```typescript
// In renderCurrentPage function:

switch (appState.currentRoute) {
  // NEW ROUTES
  case 'guidelines':
    return <GuidelinesIntelligence />;
  
  case 'upload-extract':
    return <UploadExtractPage mode={appState.mode} />;
  
  case 'workflow-builder':
    return <WorkflowBuilderPage 
      mode={appState.mode}
      guidelineId={appState.guidelineId} 
    />;
  
  case 'results':
    return <ResultsDashboardPage 
      mode={appState.mode}
      projectId={appState.projectId}
    />;
  
  case 'agent-factory':
    return <AgentFactoryPage />;
  
  // MODIFIED EXISTING
  case 'workflow':
    // Use enhanced version from showcase
    return appState.mode === 'demo' 
      ? <WorkflowBuilderPage mode="demo" />
      : <WorkflowDesignerPage />;
  
  case 'generate':
    // Use enhanced agent creation
    return appState.mode === 'demo'
      ? <AgentCreationPage mode="demo" />
      : <AgentGenerationPage />;
  
  // Keep existing routes...
}
```

### 7. **Create Unified Flow Manager**
```typescript
// New file: src/components/FlowManager.tsx

export function FlowManager() {
  const [flowState, setFlowState] = useState({
    stage: 'guidelines',
    guidelineId: null,
    extractedRequirements: null,
    createdAgents: [],
    workflow: null,
    results: null
  });
  
  // Manages the complete flow:
  // Guidelines → Extract → Validate → Create Agents → Build Workflow → Test → Deploy
  
  return (
    <FlowContext.Provider value={{ flowState, setFlowState }}>
      {children}
    </FlowContext.Provider>
  );
}
```

---

## 🔄 Migration Steps

### Phase 1: Structure (Day 1-2)
1. ✅ Update App.tsx with new routes
2. ✅ Reorganize NavigationSidebar.tsx
3. ✅ Add mode switcher to header
4. ✅ Create FlowManager context

### Phase 2: Components (Day 3-4)
1. ✅ Create GuidelinesIntelligence component
2. ✅ Move showcase components to main app
3. ✅ Update import paths
4. ✅ Remove ShowcaseApp.tsx

### Phase 3: Integration (Day 5-6)
1. ✅ Connect components with FlowManager
2. ✅ Add mode-based rendering
3. ✅ Test complete flow
4. ✅ Add transitions between stages

### Phase 4: Polish (Day 7)
1. ✅ Consistent styling
2. ✅ Loading states
3. ✅ Error handling
4. ✅ Documentation

---

## 🎯 Key Benefits After Changes

1. **Single App**: No more confusion between showcase and main
2. **Complete Flow**: Guidelines → Validation → Agents → Workflow → Results
3. **Mode Flexibility**: Demo with sample data OR production with real data
4. **Better UX**: Natural progression through stages
5. **Maintainable**: One codebase, shared components

---

## 🚀 Quick Start Commands

```bash
# 1. Create new components
mkdir -p src/components/agentic-qm/guidelines
touch src/components/agentic-qm/GuidelinesIntelligence.tsx

# 2. Move showcase components
mv src/components/showcase/Enhanced*.tsx src/components/agentic-qm/

# 3. Update imports
# Use VS Code's "Update Imports on Move" feature

# 4. Test the new flow
npm run dev
# Navigate to /guidelines to start
```

---

## ✅ Success Criteria

- [ ] All showcase features accessible in main app
- [ ] Guidelines Intelligence working as first step
- [ ] Mode switcher toggles between demo/production
- [ ] Complete flow from upload to results
- [ ] No duplicate code between showcase and main
- [ ] Clean navigation structure
- [ ] Human validation at each step