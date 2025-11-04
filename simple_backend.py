#!/usr/bin/env python3
"""Simple backend API for Assessment Quiz and Annotation Interface components."""

from flask import Flask, jsonify
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Assessment Quiz Data
ASSESSMENT_QUIZ_DATA = {
    "quiz": {
        "title": "Medical Chart Annotation Quality Assessment",
        "description": "Assessment tailored to your uploaded guidelines and requirements",
        "guidelines": {
            "name": "Medical Chart Processing Guidelines v2.3",
            "domain": "Healthcare",
            "lastUpdated": "2024-03-15"
        },
        "questions": [
            {
                "id": 1,
                "type": "multiple-choice",
                "question": "Which of the following is required for patient identifier annotation?",
                "options": [
                    "Full name and DOB only",
                    "Full name, DOB, and MRN",
                    "MRN only",
                    "Any two identifiers"
                ],
                "correctAnswer": 1,
                "explanation": "According to Section 3.2, all three identifiers must be present for complete patient identification."
            },
            {
                "id": 2,
                "type": "multiple-choice",
                "question": "What is the minimum confidence threshold for medical condition annotations?",
                "options": [
                    "85%",
                    "90%",
                    "95%",
                    "98%"
                ],
                "correctAnswer": 2,
                "explanation": "Medical conditions require 95% confidence to ensure accuracy in patient care decisions."
            },
            {
                "id": 3,
                "type": "scenario",
                "question": "A chart contains 'Patient reports chest pain, likely angina.' How should this be annotated?",
                "options": [
                    "Confirmed diagnosis: Angina",
                    "Suspected condition: Angina",
                    "Symptom: Chest pain only",
                    "No annotation needed"
                ],
                "correctAnswer": 1,
                "explanation": "The word 'likely' indicates this is a suspected rather than confirmed diagnosis."
            }
        ],
        "passingScore": 80,
        "timeLimit": 15
    }
}

# Annotation Interface Data
ANNOTATION_INTERFACE_DATA = {
    "interface": {
        "title": "Medical Chart Annotation Interface",
        "description": "Smart annotation interface adapted from your guidelines",
        "guidelines": {
            "name": "Medical Chart Processing Guidelines v2.3",
            "categories": ["Patient Identity", "Medical Conditions", "Medications", "Procedures"],
            "totalRules": 47
        },
        "smartFeatures": [
            {
                "id": "auto-suggest",
                "name": "Auto-suggestion",
                "description": "AI-powered suggestions based on context",
                "status": "enabled",
                "accuracy": "94%"
            },
            {
                "id": "validation",
                "name": "Real-time Validation",
                "description": "Instant feedback on annotation quality",
                "status": "enabled",
                "accuracy": "98%"
            },
            {
                "id": "consistency",
                "name": "Consistency Checking",
                "description": "Cross-reference with similar annotations",
                "status": "enabled",
                "accuracy": "96%"
            }
        ],
        "annotationTypes": [
            {
                "type": "PATIENT_ID",
                "label": "Patient Identifier",
                "color": "#FF6B6B",
                "confidence": 0.95,
                "count": 1247
            },
            {
                "type": "CONDITION",
                "label": "Medical Condition",
                "color": "#4ECDC4",
                "confidence": 0.92,
                "count": 3451
            },
            {
                "type": "MEDICATION",
                "label": "Medication",
                "color": "#45B7D1",
                "confidence": 0.89,
                "count": 2156
            },
            {
                "type": "PROCEDURE",
                "label": "Medical Procedure",
                "color": "#96CEB4",
                "confidence": 0.91,
                "count": 876
            }
        ],
        "qualityMetrics": {
            "averageAccuracy": 0.93,
            "completionRate": 0.87,
            "averageTime": "3.2 minutes",
            "flaggedForReview": 156
        }
    }
}

@app.route('/', methods=['GET'])
def root():
    """Root endpoint."""
    return jsonify({
        "service": "Simple Backend API",
        "version": "1.0.0",
        "status": "operational",
        "endpoints": [
            "/api/assessment-quiz",
            "/api/annotation-interface",
            "/health"
        ]
    })

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "healthy",
        "timestamp": "2024-03-15T10:30:00Z"
    })

@app.route('/api/assessment-quiz', methods=['GET'])
def get_assessment_quiz():
    """Get assessment quiz data."""
    return jsonify(ASSESSMENT_QUIZ_DATA)

@app.route('/api/annotation-interface', methods=['GET'])
def get_annotation_interface():
    """Get annotation interface data."""
    return jsonify(ANNOTATION_INTERFACE_DATA)

@app.route('/api/demo-data', methods=['GET'])
def get_demo_data():
    """Get general demo data for components."""
    return jsonify({
        "assessment": ASSESSMENT_QUIZ_DATA,
        "interface": ANNOTATION_INTERFACE_DATA,
        "timestamp": "2024-03-15T10:30:00Z"
    })

if __name__ == '__main__':
    print("🚀 Starting Simple Backend API on port 8000...")
    app.run(host='0.0.0.0', port=8000, debug=True)