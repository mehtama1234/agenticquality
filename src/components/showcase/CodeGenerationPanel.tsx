import React, { useState, useEffect } from 'react';
import { CpuChipIcon } from '@heroicons/react/24/outline';

interface CodeGenerationPanelProps {
  stage: string;
  isVisible: boolean;
  onToggle: () => void;
}

const codeSnippets = {
  upload: `# Intelligent Document Processing Pipeline
from ai_workflow import DocumentProcessor, WorkflowExtractor
import asyncio

class GuidelineProcessor:
    def __init__(self):
        self.extractor = WorkflowExtractor()
        self.analyzer = DocumentProcessor()
    
    async def process_guidelines(self, document):
        # Extract workflow steps
        workflow_steps = await self.extractor.extract_steps(document)
        
        # Identify quality requirements  
        quality_reqs = await self.analyzer.extract_requirements(document)
        
        # Match with existing agents
        agent_matches = await self.find_agent_matches(workflow_steps)
        
        return {
            'workflow': workflow_steps,
            'quality': quality_reqs, 
            'agents': agent_matches
        }`,

  analyzing: `# Real-time Guideline Analysis
import numpy as np
from transformers import pipeline
from medical_ai import PneumoniaClassifier

def analyze_medical_guidelines(text):
    # Extract key medical terms
    medical_entities = extract_medical_entities(text)
    
    # Identify workflow requirements
    requirements = [
        'Pneumonia detection accuracy: 95%+',
        'Processing time: < 4 minutes',
        'Human review for confidence < 85%'
    ]
    
    # Generate workflow configuration
    config = {
        'input_validation': {
            'formats': ['DICOM', 'PNG', 'JPEG'],
            'max_size': '50MB'
        },
        'processing_steps': [
            {
                'agent': 'Medical Vision Agent',
                'confidence_threshold': 0.85,
                'timeout': 30
            }
        ]
    }
    
    return config`,

  parallel_extraction: `# Parallel Extraction Pipeline
import asyncio
from concurrent.futures import ThreadPoolExecutor

class ParallelExtractor:
    def __init__(self):
        self.workflow_extractor = WorkflowExtractor()
        self.quality_extractor = QualityExtractor() 
        self.agent_matcher = AgentMatcher()
        self.compliance_mapper = ComplianceMapper()
    
    async def extract_all_parallel(self, guidelines_text):
        # Create tasks for parallel execution
        tasks = [
            self.extract_workflow_steps(guidelines_text),
            self.extract_quality_requirements(guidelines_text), 
            self.match_ai_agents(guidelines_text),
            self.map_compliance_rules(guidelines_text)
        ]
        
        # Execute all extractions simultaneously
        results = await asyncio.gather(*tasks)
        
        return {
            'workflow_steps': results[0],
            'quality_requirements': results[1], 
            'recommended_agents': results[2],
            'compliance_mapping': results[3]
        }
    
    async def extract_workflow_steps(self, text):
        # Extract workflow logic from guidelines
        steps = []
        
        # Identify decision points
        if 'pneumonia' in text.lower():
            steps.append({
                'name': 'Medical Vision Analysis',
                'agent': 'AG-001',
                'type': 'ai_powered'
            })
        
        if 'confidence' in text.lower():
            steps.append({
                'name': 'Human Review Routing', 
                'agent': 'AG-025',
                'type': 'human_expert'
            })
            
        return steps`,

  complete: `# Generated Medical Workflow Implementation
from typing import Dict, List, Optional
import asyncio
import logging

class MedicalImagingWorkflow:
    def __init__(self):
        self.agents = self.initialize_agents()
        self.quality_thresholds = {
            'accuracy': 0.95,
            'sensitivity': 0.95,
            'processing_time': 240  # 4 minutes max
        }
        
    def initialize_agents(self):
        return {
            'AG-001': MedicalVisionAgent(
                model_path='models/pneumonia-detection-v3.onnx',
                confidence_threshold=0.85
            ),
            'AG-015': QualityValidator(
                accuracy_target=0.95
            ),
            'AG-025': HumanRoutingAgent(
                reviewers=['radiologist', 'attending']
            )
        }
    
    async def process_medical_case(self, image_data: bytes) -> Dict:
        """Process a medical imaging case through the workflow"""
        
        # Step 1: AI Vision Analysis
        vision_result = await self.agents['AG-001'].analyze(image_data)
        
        # Step 2: Confidence-based routing
        if vision_result.confidence < 0.85:
            # Route to human expert
            expert_result = await self.agents['AG-025'].route_to_human(
                vision_result, priority='normal'
            )
            final_result = expert_result
        else:
            # Auto-approve with quality validation
            quality_result = await self.agents['AG-015'].validate(
                vision_result
            )
            final_result = quality_result
            
        # Step 3: Generate report
        report = {
            'case_id': vision_result.case_id,
            'diagnosis': final_result.diagnosis,
            'confidence': final_result.confidence,
            'processing_time': final_result.processing_time,
            'human_reviewed': final_result.human_reviewed,
            'quality_score': final_result.quality_score
        }
        
        return report
    
    async def batch_process(self, cases: List[bytes]) -> List[Dict]:
        """Process multiple cases concurrently"""
        tasks = [self.process_medical_case(case) for case in cases]
        results = await asyncio.gather(*tasks)
        return results

# Example Usage
workflow = MedicalImagingWorkflow()
result = await workflow.process_medical_case(chest_xray_data)

# Metrics show 73% time reduction: 15min -> 4min per case
# Quality maintained at 96.5% accuracy
# 85% cases auto-processed, 15% human review`,

  workflow_execution: `# Live Medical Workflow Execution Engine
import asyncio
import logging
from datetime import datetime
from typing import Dict, List, Optional

class LiveWorkflowEngine:
    def __init__(self):
        self.active_cases = {}
        self.agents = {
            'AG-001': MedicalVisionAgent(),
            'AG-015': QualityValidator(), 
            'AG-025': HumanRoutingAgent()
        }
        self.metrics = WorkflowMetrics()
        
    async def process_case_stream(self, case_data):
        """Process medical cases in real-time stream"""
        case_id = case_data['case_id']
        
        # Step 1: Medical Vision Analysis
        start_time = datetime.now()
        
        vision_result = await self.agents['AG-001'].analyze(
            case_data['image_data'],
            timeout=30
        )
        
        self.log_step_completion(case_id, 'vision_analysis', vision_result)
        
        # Step 2: Confidence-based routing
        if vision_result.confidence < 0.85:
            # Route to human expert
            routing_result = await self.agents['AG-025'].route_to_human(
                case_data=vision_result,
                priority='normal',
                reviewer='Dr. Smith'
            )
            
            # Wait for human review (simulated 3-6 minutes)
            review_result = await self.wait_for_human_review(
                case_id, routing_result
            )
            
            final_result = review_result
            
        else:
            # Auto-approve with quality validation
            quality_result = await self.agents['AG-015'].validate(
                vision_result,
                thresholds={'accuracy': 0.95, 'sensitivity': 0.95}
            )
            
            final_result = quality_result
            
        # Step 3: Generate final report and metrics
        processing_time = (datetime.now() - start_time).total_seconds()
        
        report = {
            'case_id': case_id,
            'diagnosis': final_result.diagnosis,
            'confidence': final_result.confidence,
            'processing_time': processing_time,
            'human_reviewed': final_result.human_reviewed,
            'time_saved': max(0, 900 - processing_time)  # vs 15 min baseline
        }
        
        # Update live metrics
        self.metrics.update_case_metrics(report)
        
        return report
        
    async def wait_for_human_review(self, case_id, routing_data):
        """Simulate human review process"""
        review_time = random.uniform(180, 360)  # 3-6 minutes
        
        # Simulate review progress
        for progress in range(0, 101, 10):
            await asyncio.sleep(review_time * 0.01)
            self.broadcast_review_progress(case_id, progress)
            
        return {
            'diagnosis': 'Confirmed: No pneumonia detected',
            'confidence': 0.98,
            'human_reviewed': True,
            'reviewer': 'Dr. Smith (Radiologist)',
            'review_time': review_time
        }
        
    def log_step_completion(self, case_id, step, result):
        """Log workflow step completion for live updates"""
        logging.info(f"Case {case_id}: {step} completed with confidence {result.confidence}")
        
        # Broadcast to live UI
        self.broadcast_step_update(case_id, step, result)
        
class WorkflowMetrics:
    def __init__(self):
        self.total_cases = 0
        self.completed_cases = 0
        self.total_time_saved = 0
        self.human_review_cases = 0
        
    def update_case_metrics(self, report):
        self.completed_cases += 1
        self.total_time_saved += report['time_saved']
        
        if report['human_reviewed']:
            self.human_review_cases += 1
            
        # Real-time metrics for dashboard
        self.broadcast_metrics_update({
            'completed_cases': self.completed_cases,
            'time_saved_minutes': self.total_time_saved // 60,
            'human_review_rate': (self.human_review_cases / self.completed_cases) * 100
        })

# Live execution example
engine = LiveWorkflowEngine()

# Process incoming medical cases
async def main():
    while True:
        case_batch = await get_pending_cases()
        
        # Process cases concurrently
        tasks = [engine.process_case_stream(case) for case in case_batch]
        results = await asyncio.gather(*tasks)
        
        print(f"Processed {len(results)} cases")
        print(f"Average processing time: {sum(r['processing_time'] for r in results) / len(results):.1f}s")
        
# Current live metrics:
# - 73% time reduction achieved
# - 15% of cases require human review
# - 96.5% accuracy maintained
# - 2.3 minutes average processing time`
};

export function CodeGenerationPanel({ stage, isVisible, onToggle }: CodeGenerationPanelProps) {
  const [generatedCode, setGeneratedCode] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const targetCode = codeSnippets[stage as keyof typeof codeSnippets] || codeSnippets.complete;
    let currentIndex = 0;
    setGeneratedCode('');
    setProgress(0);

    const typeInterval = setInterval(() => {
      if (currentIndex < targetCode.length) {
        setGeneratedCode(targetCode.slice(0, currentIndex + 1));
        setProgress((currentIndex / targetCode.length) * 100);
        // Variable typing speed for realism
        currentIndex += Math.random() > 0.8 ? 3 : Math.random() > 0.5 ? 2 : 1;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [stage, isVisible]);

  if (!isVisible) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={onToggle}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg shadow-lg hover:bg-gray-800 transition-all duration-200"
        >
          <CpuChipIcon className="w-5 h-5" />
          <span>Show Code Generation</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-20 right-6 w-96 bg-gray-900 rounded-xl shadow-2xl z-50 max-h-[calc(100vh-120px)] overflow-hidden">
      <div className="bg-gray-800 px-4 py-3 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-gray-300 text-sm font-medium">workflow_generator.py</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-xs text-gray-400">
              {Math.round(progress)}%
            </div>
            <button
              onClick={onToggle}
              className="text-gray-400 hover:text-white text-xl leading-none"
            >
              ×
            </button>
          </div>
        </div>
      </div>
      
      <div className="h-80 overflow-y-auto p-4">
        <pre className="text-sm text-green-400 font-mono whitespace-pre-wrap leading-relaxed">
          {generatedCode}
          <span className="animate-pulse bg-green-400 inline-block w-2 h-5 ml-1"></span>
        </pre>
      </div>
      
      <div className="bg-gray-800 px-4 py-2 border-t border-gray-700">
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Generating {stage.replace('_', ' ')} code...</span>
        </div>
      </div>
    </div>
  );
}