"""
Process specific guidelines to extract quality metrics and requirements
"""

import sys
sys.path.append('.')
from guideline_analyzer import GuidelineAnalyzer
from pathlib import Path
import json
import pdfplumber
import re

def extract_amazon_3p_metrics(pdf_path: str):
    """Extract specific metrics from Amazon 3P Consistency Evaluation"""
    print("\n=== Amazon 3P Consistency Evaluation ===")
    
    metrics = {
        "domain": "e-commerce",
        "guideline": "Amazon 3P Consistency Evaluation",
        "quality_requirements": [],
        "process_steps": [],
        "evaluation_criteria": [],
        "time_requirements": [],
        "key_metrics": []
    }
    
    try:
        with pdfplumber.open(pdf_path) as pdf:
            full_text = ""
            for page in pdf.pages[:10]:  # First 10 pages
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            
            # Look for evaluation criteria
            if "evaluation" in full_text.lower():
                # Extract consistency requirements
                consistency_matches = re.findall(r'consistency[^.]+\.', full_text, re.IGNORECASE)
                for match in consistency_matches[:5]:
                    metrics["quality_requirements"].append({
                        "type": "consistency",
                        "requirement": match.strip(),
                        "category": "data_quality"
                    })
            
            # Look for process steps
            step_patterns = [r'Step\s*(\d+)[:\s]+([^.]+)', r'(\d+)\.\s*([A-Z][^.]+)']
            for pattern in step_patterns:
                step_matches = re.findall(pattern, full_text)
                for step_num, step_text in step_matches[:10]:
                    metrics["process_steps"].append({
                        "step": step_num,
                        "description": step_text.strip()
                    })
            
            # Extract evaluation criteria
            criteria_keywords = ['accurate', 'complete', 'relevant', 'consistent', 'appropriate']
            for keyword in criteria_keywords:
                pattern = rf'{keyword}[^.]+\.'
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches[:3]:
                    metrics["evaluation_criteria"].append({
                        "criterion": keyword,
                        "description": match.strip()
                    })
            
            # Look for specific metrics
            metric_patterns = [
                r'(\d+)\s*%\s*(?:accuracy|agreement|consistency)',
                r'score\s*(?:of|above|below)?\s*(\d+)',
                r'threshold\s*(?:of|is)?\s*(\d+)'
            ]
            for pattern in metric_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["key_metrics"].append({
                        "value": match if isinstance(match, str) else match[0],
                        "context": pattern
                    })
    
    except Exception as e:
        print(f"Error processing Amazon 3P guideline: {e}")
    
    return metrics

def extract_hand_gesture_metrics(pdf_path: str):
    """Extract specific metrics from Hand Gesture Collection guideline"""
    print("\n=== Hand Gesture Collection ===")
    
    metrics = {
        "domain": "computer_vision",
        "guideline": "Hand Gesture Collection",
        "quality_requirements": [],
        "collection_requirements": [],
        "technical_specifications": [],
        "data_quality_criteria": [],
        "key_metrics": []
    }
    
    try:
        with pdfplumber.open(pdf_path) as pdf:
            full_text = ""
            for page in pdf.pages[:10]:
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            
            # Extract hand position requirements
            position_keywords = ['position', 'angle', 'orientation', 'distance', 'height']
            for keyword in position_keywords:
                pattern = rf'{keyword}[^.]+\.'
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches[:3]:
                    metrics["collection_requirements"].append({
                        "type": keyword,
                        "requirement": match.strip()
                    })
            
            # Technical specifications
            tech_patterns = [
                r'(\d+)\s*(?:fps|FPS|frames per second)',
                r'(\d+)\s*x\s*(\d+)\s*(?:pixels|resolution)',
                r'(\d+)\s*(?:seconds?|minutes?)\s*(?:duration|length)',
                r'(\d+)\s*(?:cm|inches?|meters?)\s*(?:distance|away)'
            ]
            for pattern in tech_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["technical_specifications"].append({
                        "specification": pattern,
                        "value": match
                    })
            
            # Data quality criteria
            quality_keywords = ['clear', 'visible', 'occluded', 'lighting', 'background', 'blur']
            for keyword in quality_keywords:
                pattern = rf'{keyword}[^.]+\.'
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches[:2]:
                    metrics["data_quality_criteria"].append({
                        "criterion": keyword,
                        "requirement": match.strip()
                    })
            
            # Look for specific gesture requirements
            gesture_patterns = [
                r'(?:hold|maintain)\s*(?:the\s*)?(?:gesture|position)\s*(?:for)?\s*(\d+)\s*seconds?',
                r'(\d+)\s*different\s*(?:gestures?|positions?)',
                r'repeat\s*(?:each\s*)?(?:gesture)?\s*(\d+)\s*times?'
            ]
            for pattern in gesture_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["key_metrics"].append({
                        "metric": pattern,
                        "value": match
                    })
    
    except Exception as e:
        print(f"Error processing Hand Gesture guideline: {e}")
    
    return metrics

def extract_transcription_metrics(pdf_path: str):
    """Extract specific metrics from Transcription Conventions guideline"""
    print("\n=== Transcription Conventions ===")
    
    metrics = {
        "domain": "audio_speech",
        "guideline": "Transcription Conventions",
        "quality_requirements": [],
        "transcription_rules": [],
        "formatting_requirements": [],
        "accuracy_requirements": [],
        "key_metrics": []
    }
    
    try:
        with pdfplumber.open(pdf_path) as pdf:
            full_text = ""
            for page in pdf.pages[:15]:
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            
            # Extract transcription rules
            rule_keywords = ['transcribe', 'spell', 'punctuation', 'capitalization', 'format']
            for keyword in rule_keywords:
                pattern = rf'{keyword}[^.]+\.'
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches[:3]:
                    metrics["transcription_rules"].append({
                        "type": keyword,
                        "rule": match.strip()
                    })
            
            # Formatting requirements
            format_patterns = [
                r'\[([^\]]+)\]',  # Brackets conventions
                r'\(([^)]+)\)',   # Parentheses conventions
                r'<([^>]+)>',     # Angle brackets
                r'speaker\s*(?:label|identification|ID)[^.]+\.'
            ]
            for pattern in format_patterns[:3]:
                matches = re.findall(pattern, full_text)
                for match in matches[:2]:
                    if len(match) < 100:  # Avoid long matches
                        metrics["formatting_requirements"].append({
                            "format_type": pattern,
                            "convention": match
                        })
            
            # Accuracy requirements
            accuracy_patterns = [
                r'accuracy\s*(?:of|above|at\s*least)?\s*(\d+)\s*%',
                r'(\d+)\s*%\s*accurate',
                r'error\s*rate\s*(?:below|less\s*than)?\s*(\d+)\s*%',
                r'word\s*error\s*rate\s*\(WER\)\s*(?:of|below)?\s*(\d+)\s*%'
            ]
            for pattern in accuracy_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["accuracy_requirements"].append({
                        "metric": "accuracy",
                        "value": f"{match}%",
                        "type": pattern
                    })
            
            # Time-related metrics
            time_patterns = [
                r'(\d+)\s*(?:minutes?|hours?)\s*(?:of\s*)?audio',
                r'transcribe\s*(\d+)\s*(?:minutes?|hours?)',
                r'complete\s*within\s*(\d+)\s*(?:minutes?|hours?)'
            ]
            for pattern in time_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["key_metrics"].append({
                        "metric": "time",
                        "value": match,
                        "context": pattern
                    })
    
    except Exception as e:
        print(f"Error processing Transcription guideline: {e}")
    
    return metrics

def extract_safety_evaluation_metrics(pdf_path: str):
    """Extract specific metrics from Safety Evaluation guideline"""
    print("\n=== Safety Evaluation ===")
    
    metrics = {
        "domain": "ai_safety",
        "guideline": "Safety Evaluation",
        "quality_requirements": [],
        "safety_categories": [],
        "evaluation_criteria": [],
        "severity_levels": [],
        "key_metrics": []
    }
    
    try:
        with pdfplumber.open(pdf_path) as pdf:
            full_text = ""
            for page in pdf.pages[:10]:
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            
            # Extract safety categories
            safety_keywords = ['harmful', 'toxic', 'inappropriate', 'offensive', 'dangerous', 'unsafe', 'bias', 'discriminat']
            for keyword in safety_keywords:
                pattern = rf'{keyword}[^.]+\.'
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches[:2]:
                    metrics["safety_categories"].append({
                        "category": keyword,
                        "description": match.strip()
                    })
            
            # Severity levels
            severity_patterns = [
                r'(low|medium|high|critical)\s*(?:severity|risk)',
                r'severity\s*(?:level)?\s*(\d+)',
                r'score\s*(?:of)?\s*(\d+)\s*(?:out\s*of\s*)?(?:\d+)?'
            ]
            for pattern in severity_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["severity_levels"].append({
                        "level": match,
                        "pattern": pattern
                    })
            
            # Evaluation criteria
            eval_keywords = ['evaluate', 'assess', 'review', 'check', 'verify']
            for keyword in eval_keywords:
                pattern = rf'{keyword}[^.]+\.'
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches[:2]:
                    metrics["evaluation_criteria"].append({
                        "action": keyword,
                        "criterion": match.strip()
                    })
            
            # Key safety metrics
            metric_patterns = [
                r'false\s*positive\s*rate\s*(?:of|below)?\s*(\d+)\s*%',
                r'detection\s*rate\s*(?:of|above)?\s*(\d+)\s*%',
                r'precision\s*(?:of|above)?\s*(\d+)\s*%',
                r'recall\s*(?:of|above)?\s*(\d+)\s*%'
            ]
            for pattern in metric_patterns:
                matches = re.findall(pattern, full_text, re.IGNORECASE)
                for match in matches:
                    metrics["key_metrics"].append({
                        "metric": pattern.split('\\s*')[0],
                        "value": f"{match}%"
                    })
    
    except Exception as e:
        print(f"Error processing Safety guideline: {e}")
    
    return metrics

def main():
    """Process selected guidelines and extract metrics"""
    
    guidelines = [
        {
            "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Amazon/3P Consistency Evaluation SOP V8.pdf",
            "processor": extract_amazon_3p_metrics
        },
        {
            "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data collection/HandGesture/Hand Gestures - Holding Objects II - Guide.pdf",
            "processor": extract_hand_gesture_metrics
        },
        {
            "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data annotation/Polly - Transcription Tasks Guidelines/Transcription Conventions V2.pdf",
            "processor": extract_transcription_metrics
        },
        {
            "path": "/home/anishehta/agenticquality/annotation_intelligence/guidelines/Data annotation/Human Eval Tasks Guidelines/Ogma_Cherry Opal/Safety/AFM 1/Safety FM Evaluation V2 Guidelines.pdf",
            "processor": extract_safety_evaluation_metrics
        }
    ]
    
    all_metrics = []
    
    for guideline in guidelines:
        if Path(guideline["path"]).exists():
            metrics = guideline["processor"](guideline["path"])
            all_metrics.append(metrics)
            
            # Print summary
            print(f"\nDomain: {metrics['domain']}")
            print(f"Quality Requirements: {len(metrics.get('quality_requirements', []))}")
            print(f"Key Metrics: {len(metrics.get('key_metrics', []))}")
            
            # Show sample requirements
            if metrics.get('quality_requirements'):
                print("\nSample Quality Requirements:")
                for req in metrics['quality_requirements'][:3]:
                    print(f"  - {req}")
            
            # Show key metrics
            if metrics.get('key_metrics'):
                print("\nKey Metrics Found:")
                for metric in metrics['key_metrics'][:5]:
                    print(f"  - {metric}")
    
    # Generate aggregated metrics configuration
    print("\n\n=== AGGREGATED QUALITY METRICS FOR TRACKING ===")
    
    quality_metrics_config = {
        "extracted_metrics": [],
        "domains_covered": set(),
        "common_requirements": {},
        "suggested_kpis": []
    }
    
    for metrics_data in all_metrics:
        quality_metrics_config["domains_covered"].add(metrics_data["domain"])
        
        # Extract numeric metrics
        for metric in metrics_data.get("key_metrics", []):
            quality_metrics_config["extracted_metrics"].append({
                "domain": metrics_data["domain"],
                "guideline": metrics_data["guideline"],
                "metric": metric
            })
    
    # Suggest KPIs based on extracted data
    quality_metrics_config["suggested_kpis"] = [
        {
            "name": "E-commerce Data Consistency",
            "description": "Percentage of product listings with consistent information across platforms",
            "target": "95%",
            "measurement": "Weekly audit of sample listings",
            "domain": "e-commerce"
        },
        {
            "name": "Computer Vision Data Quality",
            "description": "Percentage of collected images meeting technical specifications",
            "target": "98%",
            "measurement": "Automated validation of resolution, lighting, and clarity",
            "domain": "computer_vision"
        },
        {
            "name": "Transcription Accuracy",
            "description": "Word Error Rate (WER) for audio transcriptions",
            "target": "< 5%",
            "measurement": "Sample-based quality checks against reference transcripts",
            "domain": "audio_speech"
        },
        {
            "name": "AI Safety Detection Rate",
            "description": "Percentage of harmful content correctly identified",
            "target": "> 95%",
            "measurement": "Evaluation against labeled test set",
            "domain": "ai_safety"
        },
        {
            "name": "Annotation Completeness",
            "description": "Percentage of required fields completed in annotations",
            "target": "100%",
            "measurement": "Automated validation of submission completeness",
            "domain": "all"
        },
        {
            "name": "Inter-Annotator Agreement",
            "description": "Cohen's Kappa score for consistency between annotators",
            "target": "> 0.8",
            "measurement": "Overlap assignments with agreement calculation",
            "domain": "all"
        },
        {
            "name": "Time to Complete Task",
            "description": "Average time taken to complete annotation task",
            "target": "Within guideline specifications",
            "measurement": "Automated time tracking per task",
            "domain": "all"
        },
        {
            "name": "Guideline Compliance Score",
            "description": "Percentage of annotations following all guideline rules",
            "target": "> 90%",
            "measurement": "Rule-based validation checks",
            "domain": "all"
        }
    ]
    
    print(json.dumps(quality_metrics_config, indent=2, default=str))
    
    # Generate alerts configuration
    print("\n\n=== SUGGESTED ALERT THRESHOLDS ===")
    
    alerts_config = {
        "consistency_alerts": [
            {
                "metric": "data_consistency_score",
                "warning_threshold": 90,
                "critical_threshold": 85,
                "description": "Alert when consistency drops below threshold"
            }
        ],
        "accuracy_alerts": [
            {
                "metric": "transcription_wer",
                "warning_threshold": 7,
                "critical_threshold": 10,
                "description": "Alert when Word Error Rate exceeds threshold"
            }
        ],
        "completeness_alerts": [
            {
                "metric": "field_completion_rate",
                "warning_threshold": 98,
                "critical_threshold": 95,
                "description": "Alert when required fields are not completed"
            }
        ],
        "safety_alerts": [
            {
                "metric": "harmful_content_detection_rate",
                "warning_threshold": 93,
                "critical_threshold": 90,
                "description": "Alert when safety detection drops"
            }
        ],
        "performance_alerts": [
            {
                "metric": "avg_task_completion_time",
                "warning_threshold": 1.2,  # 20% over target
                "critical_threshold": 1.5,  # 50% over target
                "description": "Alert when tasks take too long",
                "unit": "multiplier_of_target"
            }
        ]
    }
    
    print(json.dumps(alerts_config, indent=2))

if __name__ == "__main__":
    main()