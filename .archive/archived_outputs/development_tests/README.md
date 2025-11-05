# Development & Test Output Files Archive

## 📅 **Archive Date**
October 2, 2025

## 🎯 **Purpose**
These JSON files contain development tests, experiments, and intermediate results from the guideline analysis pipeline development process. They have been archived to keep the production output directory clean.

## 📦 **Archived Files**

### **Comparison & Analysis Tests**
- `three_way_extraction_comparison.json` - Comparison between different extraction methods
- `llm_vs_regex_comparison.json` - LLM vs regex extraction performance analysis

### **Pipeline Development Tests**
- `complete_pipeline_test_results.json` - Full pipeline testing results
- `first_guideline_analysis_results.json` - Initial guideline analysis test
- `guideline_test_results_28746.json` - Guideline test iteration
- `guideline_test_results_28766.json` - Guideline test iteration

### **Feature Development Tests**
- `simple_client_anonymization_test.json` - Client anonymization feature test
- `dspy_client_privacy_integration_demo.json` - DSPy privacy integration demo
- `client_guideline_privacy_demo.json` - Privacy protection demonstration
- `privacy_enhanced_pipeline_test.json` - Privacy enhancement testing

### **DSPy & Explainability Tests**
- `dspy_optimization_demonstration.json` - DSPy optimization feature demo
- `multi_stage_explainability_test.json` - Explainability system testing

## ✅ **Current Production Output**

**Active File**: `data/output/unified_pipeline_results.json`
- Contains complete unified analysis (expert + explainability + evidence)
- Single source of truth for all guideline analysis
- Replaces all functionality from archived test files

## 🧹 **Archive Benefits**

**Clean Production Environment:**
- Only production-ready output in `/data/output/`
- No confusion about which file to use
- Clear separation of development vs production

**Preserved Development History:**
- Complete test and development history maintained
- Reference available for troubleshooting or analysis
- Demonstrates evolution of pipeline capabilities

---

**Note**: These files are for reference only. Use `unified_pipeline_results.json` for all production needs.