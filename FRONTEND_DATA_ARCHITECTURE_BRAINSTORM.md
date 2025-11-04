# 🧠 Frontend Data Architecture - Systematic Approach Brainstorm

## 🔴 Current Problems

### 1. **Data Chaos**
- Mock data hardcoded in 20+ components
- No single source of truth
- Different components showing inconsistent data
- No way to switch between use cases/domains
- Mix of synthetic and "real" data without clear separation

### 2. **Components with Hardcoded Data**
```
- GuidelineAnalysisTableView → 8 requirements hardcoded
- ComprehensiveExtractionTables → 107 agents, 115 rubrics hardcoded
- HumanFeedbackDemo → Test data embedded
- AmazonDataShowcase → Trying to load from JSON
- WorkflowTimeline → Mock stages
- QualityAgents → Fake agent data
- And 15+ more components...
```

### 3. **Domain Confusion**
- Medical, Financial, Legal, Social Media data all mixed
- No clear way to show domain-specific workflows
- Can't demonstrate industry-specific value propositions

---

## 🎯 Proposed Solutions - Let's Brainstorm!

### **Option 1: Use-Case Selector Approach** ⭐ RECOMMENDED

```typescript
// Global use-case selector at app level
<UseCaseSelector
  options={['Medical Imaging', 'Financial OCR', 'Legal Contracts', 'Social Media']}
  onChange={setActiveUseCase}
/>

// All components react to the selected use case
<GuidelineAnalysisTableView useCase={activeUseCase} />
<ComprehensiveExtractionTables useCase={activeUseCase} />
```

**Pros:**
- One switch changes entire app context
- Clear demonstration of domain expertise
- Sales-friendly (show relevant use case to prospect)
- Consistent data across all components

**Cons:**
- Requires refactoring all components
- Need to create 4-5 complete data sets

---

### **Option 2: Data Provider Context Pattern**

```typescript
// Centralized data context
const DataContext = React.createContext({
  guidelines: [],
  agents: [],
  rubrics: [],
  workflows: [],
  metrics: {},
  domain: 'medical'
});

// Components consume from context
const { agents, rubrics } = useDataContext();
```

**Pros:**
- Clean React pattern
- Single source of truth
- Easy to test
- Type-safe with TypeScript

**Cons:**
- Large context might cause re-renders
- Need migration strategy

---

### **Option 3: Mock Data Service Layer**

```typescript
// Centralized data service
class DataService {
  static getAgents(domain: Domain): Agent[] {}
  static getRubrics(domain: Domain): Rubric[] {}
  static getWorkflow(domain: Domain): Workflow {}
  static getMetrics(domain: Domain): Metrics {}
}

// Components call service
const agents = DataService.getAgents(currentDomain);
```

**Pros:**
- Could easily swap for real API later
- Separation of concerns
- Cacheable

**Cons:**
- Not reactive
- Components need to manage own state

---

### **Option 4: JSON Data Files + Loader System**

```
/public/data/
  ├── medical/
  │   ├── agents.json
  │   ├── rubrics.json
  │   ├── workflow.json
  │   └── metrics.json
  ├── financial/
  │   └── ...
  └── legal/
      └── ...
```

**Pros:**
- Data separated from code
- Easy for non-devs to update
- Could be generated from backend

**Cons:**
- Async loading complexity
- Build size increases

---

## 🏗️ Recommended Architecture

### **Hybrid Approach: Use-Case Selector + Context + JSON Data**

```typescript
// 1. Use-case selector component
<UseCaseSelector />

// 2. Data provider wraps app
<DataProvider useCase={selectedUseCase}>
  <App />
</DataProvider>

// 3. JSON files for each domain
/data/domains/medical/complete-extraction.json
/data/domains/financial/complete-extraction.json

// 4. Components are data-agnostic
<ComprehensiveExtractionTables /> // Gets data from context
```

---

## 📊 Data Structure Proposal

### **Master Data Schema**

```json
{
  "domain": "medical",
  "metadata": {
    "title": "Medical Imaging Annotation",
    "description": "Radiology and pathology image analysis",
    "icon": "🏥",
    "primaryColor": "#FF6B6B"
  },
  "guidelines": {
    "total": 3,
    "items": [...]
  },
  "extraction": {
    "agents": {
      "total": 107,
      "categories": {
        "ai_agents": 45,
        "quality_agents": 32,
        "hybrid_agents": 30
      },
      "items": [...]
    },
    "rubrics": {
      "total": 115,
      "types": {
        "binary": 18,
        "threshold": 42,
        "multi_criteria": 28
      },
      "items": [...]
    },
    "categories": {
      "total": 21,
      "items": [...]
    }
  },
  "workflow": {
    "stages": [...],
    "gates": [...],
    "timeline": [...]
  },
  "metrics": {
    "accuracy": 95,
    "timeReduction": 75,
    "costSavings": 2400000,
    "automation": 65
  },
  "humanFeedback": {
    "corrections": [...],
    "patterns": [...],
    "improvements": [...]
  }
}
```

---

## 🎨 UI/UX Considerations

### **Use-Case Selector Design**

```
┌─────────────────────────────────────────┐
│ 🎯 Select Industry Use Case:           │
│                                         │
│ [🏥 Medical] [🏦 Financial] [⚖️ Legal] │
│ [📱 Social] [🏭 Manufacturing] [All]   │
└─────────────────────────────────────────┘
```

**Features:**
- Persistent selection (localStorage)
- Visual indicator of current domain
- Domain-specific color themes
- Quick switch for demos

---

## 🚀 Implementation Plan

### **Phase 1: Data Audit (Day 1)**
1. List all components with hardcoded data
2. Document data dependencies
3. Identify common data structures
4. Map component → data relationships

### **Phase 2: Create Domain Data Sets (Day 2-3)**
1. Medical domain complete data
2. Financial domain complete data
3. Legal domain complete data
4. Social media domain complete data

### **Phase 3: Build Infrastructure (Day 4-5)**
1. UseCaseSelector component
2. DataProvider context
3. Data loading service
4. Type definitions

### **Phase 4: Migrate Components (Day 6-10)**
1. Start with simple components
2. Update complex dashboards
3. Test domain switching
4. Ensure consistency

---

## 💡 Key Decisions Needed

### **1. Data Source Priority**
- **Option A:** Start with hardcoded TypeScript objects (faster)
- **Option B:** JSON files from day 1 (more flexible)
- **Option C:** Mock API server (most realistic)

### **2. Domain Coverage**
- **Minimum:** Medical + Financial (2 domains)
- **Target:** Medical + Financial + Legal + Social (4 domains)
- **Stretch:** All 14 domains from analysis

### **3. Data Fidelity**
- **Demo Quality:** Synthetic but realistic data
- **Production Quality:** Actual extracted data from guidelines
- **Hybrid:** Real structure with synthetic values

### **4. Switching Mechanism**
- **Global:** One selector affects entire app
- **Per-Component:** Each component can override
- **Hybrid:** Global default with local overrides

---

## 🔄 Migration Strategy

### **Step 1: Create Parallel System**
- Don't break existing components
- Build new data system alongside
- Test with one component first

### **Step 2: Gradual Migration**
```typescript
// Old way (temporary)
const oldData = getHardcodedData();

// New way (permanent)
const newData = useDataContext();

// Use new if available, fall back to old
const data = newData || oldData;
```

### **Step 3: Deprecate Old System**
- Remove hardcoded data
- Delete old mock functions
- Clean up unused imports

---

## 📈 Benefits of Systematic Approach

### **For Development**
- Single source of truth
- Easier testing
- Faster feature development
- Better TypeScript support

### **For Sales/Demos**
- Switch domains instantly
- Show relevant use cases
- Consistent story across app
- Professional presentation

### **For Future**
- Ready for real backend
- Easy to add new domains
- Scalable architecture
- Maintainable codebase

---

## 🤔 Questions to Answer

1. **Should we show mixed domain data or pure single domain?**
   - Mixed: Shows platform versatility
   - Pure: Clearer value proposition

2. **How much data is enough for convincing demo?**
   - Minimum viable: 10-20 items per category
   - Comprehensive: 100+ items (current)
   - Balanced: 30-50 items

3. **Should domain switch reload page or update in place?**
   - Reload: Cleaner, simpler
   - In-place: Smoother, more professional

4. **Do we need data persistence?**
   - LocalStorage for selections
   - IndexedDB for large datasets
   - None - fresh each time

5. **How to handle data relationships?**
   - Normalized (like database)
   - Denormalized (repeated data)
   - Hybrid approach

---

## 🎯 Recommended Next Steps

1. **Immediate (Today):**
   - Audit all components for data usage
   - Create data dependency map
   - Choose primary approach

2. **Short-term (This Week):**
   - Build use-case selector
   - Create 2 domain datasets (Medical + Financial)
   - Implement DataProvider

3. **Medium-term (Next Week):**
   - Migrate 5 key components
   - Add remaining domains
   - Test domain switching

4. **Long-term (Month):**
   - Complete migration
   - Add data management UI
   - Connect to real backend

---

## 🎨 Visual Mock-up

```
┌──────────────────────────────────────────────┐
│ Agentic Quality Platform                     │
│ ┌──────────────────────────────────────┐    │
│ │ Industry: [🏥 Medical Imaging ▼]      │    │
│ └──────────────────────────────────────┘    │
│                                              │
│ ┌─────────────┬──────────────────────────┐  │
│ │ Sidebar     │ Main Content              │  │
│ │             │                           │  │
│ │ ✓ Dashboard │ 📊 Medical Imaging Data   │  │
│ │ ✓ Guidelines│                           │  │
│ │ ✓ Agents    │ • 45 Radiology Agents    │  │
│ │ ✓ Rubrics   │ • 95% Accuracy Required  │  │
│ │             │ • HIPAA Compliance        │  │
│ └─────────────┴──────────────────────────┘  │
└──────────────────────────────────────────────┘
```

---

## 💭 Final Thoughts

The key is to make the data layer **invisible to users** but **powerful for developers**. Users should just see relevant, consistent information that tells a compelling story. Developers should have a clean, maintainable system that's easy to extend.

**The use-case selector approach with context-based data provision seems most promising** because it:
- Gives immediate demo value
- Scales to production
- Maintains clean architecture
- Supports future backend integration

What do you think? Should we start with the use-case selector approach?