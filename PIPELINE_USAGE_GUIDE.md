# 🚀 Guideline Analysis Pipeline - Usage Guide

## 📋 **Quick Start**

**Single Production Pipeline**: `run_unified_pipeline.py`
**Single Output File**: `data/output/unified_pipeline_results.json`

```bash
# Run analysis on any guideline
python run_unified_pipeline.py
```

## 🎯 **What You Get**

**Complete Analysis in One JSON File:**
- ✅ **6 Expert Domain Analysis**: QA, Domain, Workflow, Compliance, Agent, Resource
- ✅ **Evidence Tracking**: Source text, location, confidence reasoning
- ✅ **Explainability**: Detailed reasoning chains and methodology
- ✅ **Business Intelligence**: Executive summary + implementation roadmap
- ✅ **Privacy Protection**: Client anonymization
- ✅ **Unified Summary**: Key metrics and completeness

## 📊 **Output Structure**

```json
{
  "pipeline_metadata": {...},
  "privacy_protection": {...},
  "expert_analysis": {
    "qa_manager": {"findings": [...]},
    "domain_expert": {"findings": [...]},
    "workflow_specialist": {"findings": [...]},
    "compliance_officer": {"findings": [...]},
    "agent_architect": {"findings": [...]},
    "resource_planner": {"findings": [...]}
  },
  "explainability": {
    "reasoning_chains": [...],
    "confidence_methodology": {...},
    "evidence_quality_metrics": {...}
  },
  "business_intelligence": {
    "executive_summary": {...},
    "implementation_roadmap": {...}
  },
  "unified_summary": {...}
}
```

## 🔧 **Customization**

**For Different Guidelines:**
```python
from run_unified_pipeline import run_unified_pipeline

# Your guideline text
guideline_text = "Your annotation guidelines here..."

# Metadata
metadata = {
    "domain": "Your-Domain",
    "client_name": "Your Client",
    "complexity": "high|medium|low"
}

# Run analysis
results = run_unified_pipeline(guideline_text, metadata)
```

## 📦 **Archived Systems**

**Previous dual-pipeline approach has been archived:**
- `.archive/archived_pipelines/` - Contains superseded pipeline files
- `.archive/archived_outputs/` - Contains obsolete output files

**All functionality preserved and enhanced in unified system.**

## 🎉 **Benefits**

**Simplified:**
- 1 pipeline instead of 2 separate systems
- 1 JSON output instead of multiple files
- Clear single source of truth

**Comprehensive:**
- Expert domain knowledge
- Complete evidence tracking
- Full explainability
- Business intelligence

**Production Ready:**
- DSPy optimization enabled
- Privacy protection included
- Audit trail complete
- Easy integration

---

**Just run `python run_unified_pipeline.py` and get everything in `unified_pipeline_results.json`! 🚀**