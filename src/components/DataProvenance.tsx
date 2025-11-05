import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, FileText, User, Bot, Clock, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

const provenanceData = {
  dataPoint: {
    id: 'img_2024_08_23_001247',
    originalFile: 'chest_xray_patient_045.dcm',
    uploadedAt: '2024-08-23 09:15:32',
    finalClassification: 'Pneumonia - Right Lower Lobe',
    confidence: 0.94,
    status: 'completed'
  },
  journey: [
    {
      step: 1,
      timestamp: '2024-08-23 09:15:32',
      agent: 'Data Ingestion Pipeline',
      type: 'system',
      action: 'File uploaded and validated',
      details: 'DICOM file processed, metadata extracted, anonymization applied',
      confidence: 1.0,
      duration: '0.8s',
      status: 'success'
    },
    {
      step: 2,
      timestamp: '2024-08-23 09:16:14',
      agent: 'Image Quality Checker',
      type: 'ai-agent',
      action: 'Quality assessment completed',
      details: 'Image quality: Excellent (0.96), No technical issues detected',
      confidence: 0.96,
      duration: '1.2s',
      status: 'success'
    },
    {
      step: 3,
      timestamp: '2024-08-23 09:16:47',
      agent: 'Pathology Detector v2.1.3',
      type: 'ai-agent',
      action: 'Initial pathology detection',
      details: 'Detected opacity patterns in right lower lobe, flagged for human review due to moderate confidence',
      confidence: 0.73,
      duration: '2.1s',
      status: 'review-required'
    },
    {
      step: 4,
      timestamp: '2024-08-23 10:32:18',
      agent: 'Dr. Sarah Kim (Radiologist)',
      type: 'human-expert',
      action: 'Expert review and annotation',
      details: 'Confirmed pneumonia diagnosis, added detailed region annotations, high confidence assessment',
      confidence: 0.95,
      duration: '8.3 min',
      status: 'success'
    },
    {
      step: 5,
      timestamp: '2024-08-23 10:45:22',
      agent: 'Annotation Validator',
      type: 'ai-agent',
      action: 'Final validation and quality check',
      details: 'Annotation quality score: 98%, Consistency check passed, No conflicts detected',
      confidence: 0.98,
      duration: '0.5s',
      status: 'success'
    },
    {
      step: 6,
      timestamp: '2024-08-23 10:45:45',
      agent: 'Knowledge Graph Update',
      type: 'system',
      action: 'Learning integration',
      details: 'Human feedback integrated into knowledge graph, model performance metrics updated',
      confidence: 1.0,
      duration: '0.3s',
      status: 'success'
    }
  ]
};

const relatedDataPoints = [
  {
    id: 'img_2024_08_23_001248',
    file: 'chest_xray_patient_046.dcm',
    similarity: 0.87,
    classification: 'Normal',
    annotator: 'Dr. Sarah Kim'
  },
  {
    id: 'img_2024_08_22_002156',
    file: 'chest_xray_patient_032.dcm',
    similarity: 0.82,
    classification: 'Pneumonia - Right Lower Lobe',
    annotator: 'AI Agent'
  },
  {
    id: 'img_2024_08_21_001893',
    file: 'chest_xray_patient_029.dcm',
    similarity: 0.79,
    classification: 'Pneumonia - Bilateral',
    annotator: 'Dr. Michael Chen'
  }
];

const getStepIcon = (type: string, status: string) => {
  if (status === 'review-required') return AlertTriangle;
  if (status === 'success') return CheckCircle;
  
  switch (type) {
    case 'ai-agent': return Bot;
    case 'human-expert': return User;
    case 'system': return FileText;
    default: return FileText;
  }
};

const getStepColor = (type: string, status: string) => {
  if (status === 'review-required') return 'text-orange-500';
  if (status === 'success') return 'text-green-500';
  
  switch (type) {
    case 'ai-agent': return 'text-blue-500';
    case 'human-expert': return 'text-purple-500';
    case 'system': return 'text-gray-500';
    default: return 'text-gray-500';
  }
};

export default function DataProvenance() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStep, setSelectedStep] = useState(provenanceData.journey[3]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Data Provenance & Audit Trail</h2>
          <p className="text-muted-foreground">Complete transparency for data point lifecycle and quality assurance</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, file name, or agent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            View Full Dataset
          </Button>
        </div>
      </div>

      {/* Data Point Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Data Point: {provenanceData.dataPoint.id}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-6">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Original File</div>
              <div className="font-medium">{provenanceData.dataPoint.originalFile}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Final Classification</div>
              <div className="font-medium">{provenanceData.dataPoint.finalClassification}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Confidence</div>
              <Badge className="bg-green-500 text-white">
                {(provenanceData.dataPoint.confidence * 100).toFixed(0)}%
              </Badge>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Status</div>
              <Badge variant="default">
                {provenanceData.dataPoint.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-6">
        {/* Audit Trail */}
        <div className="col-span-2">
          <Card className="h-[600px]">
            <CardHeader>
              <CardTitle>Complete Audit Trail</CardTitle>
              <p className="text-sm text-muted-foreground">
                Every step of this data point's journey through the platform
              </p>
            </CardHeader>
            <CardContent className="h-full overflow-y-auto">
              <div className="space-y-4">
                {provenanceData.journey.map((step, index) => {
                  const Icon = getStepIcon(step.type, step.status);
                  const isLast = index === provenanceData.journey.length - 1;
                  
                  return (
                    <div key={step.step} className="relative">
                      {/* Timeline line */}
                      {!isLast && (
                        <div className="absolute left-6 top-12 w-0.5 h-16 bg-border" />
                      )}
                      
                      <div 
                        className={`flex items-start space-x-4 p-4 border rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                          selectedStep?.step === step.step ? 'ring-2 ring-primary' : ''
                        }`}
                        onClick={() => setSelectedStep(step)}
                      >
                        <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-background border-2 flex items-center justify-center ${getStepColor(step.type, step.status)}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-sm">{step.action}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="text-xs">
                                {step.duration}
                              </Badge>
                              <Badge className={
                                step.status === 'success' ? 'bg-green-500 text-white' :
                                step.status === 'review-required' ? 'bg-orange-500 text-white' :
                                'bg-gray-500 text-white'
                              }>
                                {step.status.replace('-', ' ')}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="text-sm text-muted-foreground mb-2">
                            {step.agent} • {step.timestamp}
                          </div>
                          
                          <p className="text-sm">{step.details}</p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <Badge variant="outline">
                              Confidence: {(step.confidence * 100).toFixed(0)}%
                            </Badge>
                            <div className="text-xs text-muted-foreground">
                              Step {step.step} of {provenanceData.journey.length}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Details Panel */}
        <div className="space-y-4">
          {selectedStep && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {(() => {
                    const Icon = getStepIcon(selectedStep.type, selectedStep.status);
                    return <Icon className={`h-5 w-5 ${getStepColor(selectedStep.type, selectedStep.status)}`} />;
                  })()}
                  <span>Step Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm font-medium mb-1">Agent/User</div>
                  <div className="text-sm">{selectedStep.agent}</div>
                </div>

                <div>
                  <div className="text-sm font-medium mb-1">Type</div>
                  <Badge variant="outline">{selectedStep.type.replace('-', ' ')}</Badge>
                </div>

                <div>
                  <div className="text-sm font-medium mb-1">Action</div>
                  <div className="text-sm">{selectedStep.action}</div>
                </div>

                <div>
                  <div className="text-sm font-medium mb-1">Details</div>
                  <div className="text-sm text-muted-foreground">{selectedStep.details}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium mb-1">Duration</div>
                    <Badge variant="outline">{selectedStep.duration}</Badge>
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-1">Confidence</div>
                    <Badge variant="outline">{(selectedStep.confidence * 100).toFixed(0)}%</Badge>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium mb-1">Timestamp</div>
                  <div className="text-sm text-muted-foreground flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {selectedStep.timestamp}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Related Data Points</CardTitle>
              <p className="text-sm text-muted-foreground">
                Similar cases processed by the platform
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {relatedDataPoints.map(point => (
                <div key={point.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-sm">{point.id}</div>
                    <Badge variant="outline">{(point.similarity * 100).toFixed(0)}% similar</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{point.file}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{point.classification}</span>
                    <span className="text-xs text-muted-foreground">{point.annotator}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quality Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Processing Time</span>
                <Badge variant="outline">12.2 min</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Human Review Time</span>
                <Badge variant="outline">8.3 min</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>AI Processing Time</span>
                <Badge variant="outline">3.9s</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Quality Score</span>
                <Badge className="bg-green-500 text-white">98%</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}