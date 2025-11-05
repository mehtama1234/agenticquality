# Archived Pipeline Files

## 📅 **Archive Date**
October 2, 2025

## 🎯 **Why Archived**
These pipeline files have been **superseded by the unified pipeline** (`run_unified_pipeline.py`) which combines all their functionality into a single, comprehensive system.

## 📦 **Archived Files**

### **1. run_consolidated_dspy_pipeline.py**
- **Purpose**: DSPy expert analysis with 6 domain experts
- **Output**: `consolidated_dspy_pipeline_results.json`
- **Status**: ✅ **Functionality preserved** in unified pipeline's expert analysis section
- **Archive reason**: Superseded by unified approach

### **2. run_explainable_pipeline.py**
- **Purpose**: Evidence tracking and explainability analysis
- **Output**: `complete_explainable_pipeline_results.json`
- **Status**: ✅ **Functionality preserved** in unified pipeline's explainability section
- **Archive reason**: Superseded by unified approach

## 🚀 **Current Active System**

**Production Pipeline**: `run_unified_pipeline.py`
- **Output**: `unified_pipeline_results.json`
- **Features**:
  - ✅ 6 Expert Domain Analysis (from consolidated pipeline)
  - ✅ Evidence Tracking & Explainability (from explainable pipeline)
  - ✅ Business Intelligence Synthesis
  - ✅ Single JSON Output
  - ✅ Complete Traceability

## 🔄 **Migration Benefits**

**Before (Dual System):**
- 2 separate pipelines to run
- 2 different JSON outputs to manage
- Potential inconsistencies between systems
- More complex integration

**After (Unified System):**
- 1 pipeline to run (`run_unified_pipeline.py`)
- 1 JSON output (`unified_pipeline_results.json`)
- Consistent analysis across all features
- Simplified integration and maintenance

## 📋 **Preserved Capabilities**

All functionality from both archived pipelines has been **preserved and enhanced** in the unified system:

- **Expert Analysis**: QA Manager, Domain Expert, Workflow Specialist, Compliance Officer, Agent Architect, Resource Planner
- **Evidence Tracking**: Source text attribution, location references, confidence scoring
- **Explainability**: Reasoning chains, confidence methodology, alternative interpretations
- **Business Intelligence**: Executive summaries, implementation roadmaps, risk assessments

---

**Note**: These files are preserved for reference but should not be used in production. Use `run_unified_pipeline.py` for all guideline analysis needs.