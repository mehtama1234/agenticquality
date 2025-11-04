# Claude AI Assistant - Agentic Quality Project Guide

## 🚀 Project Overview

This is an AI-powered annotation platform that transforms client guidelines into intelligent workflows, achieving **70-75% time reduction** while maintaining quality standards.

## 📁 Project Structure

```
/agenticquality
├── backend-main/          # NEW Python/FastAPI backend (active development)
│   ├── app/              # Application code
│   ├── tests/            # Test suite
│   └── CLAUDE.md         # Detailed backend development plan
├── backend-app-clean/     # TypeScript backend (reference only)
│   ├── src/              # Source code with pipeline logic to migrate
│   └── frontend/         # React frontend
├── src/                   # Main React frontend
│   ├── components/       # UI components
│   └── styles/          # Global styles
├── guideline_analysis_pipeline.py  # Core pipeline logic
├── create_comprehensive_excel_files.py  # Business intelligence
└── annotation_intelligence/  # Analysis modules
```

## 🎯 Current Development Focus: Backend-Main

We are migrating from TypeScript to Python/FastAPI. See `/backend-main/CLAUDE.md` for the comprehensive development plan.

### Quick Start for Backend-Main Development

```bash
# Navigate to new backend
cd backend-main

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run tests (TDD approach)
pytest tests/ --cov=app --cov-report=term-missing

# Start development server
uvicorn app.main:app --reload --port 8000
```

### Key Migration Items

1. **Guideline Analysis Pipeline** - Rich extraction logic with LLM personas
2. **Workflow Generation** - Automated workflow creation from requirements
3. **Agent Orchestration** - 6 adaptive agents replacing 26 specialized ones
4. **Quality Management** - Rubric extraction and monitoring
5. **Active Learning** - Continuous improvement from feedback

## 🔧 Frontend Development

### Starting Frontend
```bash
npm run dev
```
- Runs at: http://localhost:5173
- Vite development server
- Hot module replacement enabled

### Design System
- Font: Inter (loaded in index.html)
- Styles: `/src/styles/globals.css`
- Components: `/src/components/ui/`

## 📊 Key Pipeline Insights

From analyzing 89 guidelines across 14 domains:
- Identified 107 AI agents needed
- Discovered 5 universal patterns
- Validated $45M annual savings
- 70-75% time reduction confirmed

## 🧪 Development Standards

### Test-Driven Development (TDD)
- Write tests first (Red)
- Implement minimal code (Green)
- Refactor for quality (Blue)
- Maintain 90%+ coverage

### Git Workflow
```bash
# Feature development
git checkout develop
git checkout -b feature/your-feature
# Make changes with TDD
git add . && git commit -m "feat(scope): description"
git push origin feature/your-feature
```

### Commit Convention
- feat: New feature
- fix: Bug fix
- test: Adding tests
- docs: Documentation
- refactor: Code refactoring
- chore: Maintenance

## 📝 Important Files

### Backend Development
- `/backend-main/CLAUDE.md` - Comprehensive backend development plan
- `/backend-main/app/main.py` - FastAPI entry point
- `/backend-main/tests/` - Test suite

### Pipeline Intelligence
- `guideline_analysis_pipeline.py` - Core extraction logic
- `annotation_intelligence/` - Analysis modules
- Excel outputs with business intelligence

### Frontend
- `/src/components/quality/UnifiedQualityDashboard.tsx` - Main dashboard
- `/src/components/showcase/` - Demo components

## 🚨 Current Status

**Active Development**: Migrating backend from TypeScript to Python/FastAPI with TDD approach. See `/backend-main/CLAUDE.md` for detailed 4-week plan.

**Next Steps**:
1. Set up backend-main repository
2. Implement core pipeline migration
3. Add LLM persona system
4. Build API endpoints
5. Connect frontend to new backend

---

# Ultra-Specific Naming Convention (MANDATORY)

Every class, method, and variable must clearly express:
1. **What** it does (action/purpose)
2. **To/from what** (subject/content)
3. **In what context** (domain/system)
4. **For whom** (beneficiary/outcome)

Example:
```python
class GuidelineRequirementsExtractorForAnnotationTeams:
    async def extractQualityRequirementsFromPDFGuidelineForAnnotationAccuracy(
        self,
        pdfGuidelineDocumentFromClient: PDFDocument
    ) -> QualityRequirementsForAnnotation:
        pass
```

---

Last Updated: [Current Date]
For detailed backend development plan, see `/backend-main/CLAUDE.md`