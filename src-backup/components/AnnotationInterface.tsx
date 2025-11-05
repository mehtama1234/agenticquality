import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Brain, Flag } from 'lucide-react';
import ImageViewer from './annotation/ImageViewer';
import AIAssistantPanel from './annotation/AIAssistantPanel';
import AnnotationControls from './annotation/AnnotationControls';
import { currentTask, knowledgeGraphSuggestions, aiPrediction } from './annotation/constants';

export default function AnnotationInterface() {
  const [selectedRegions, setSelectedRegions] = useState(aiPrediction.regions);
  const [classification, setClassification] = useState('Pneumonia');
  const [confidence, setConfidence] = useState(0.85);
  const [notes, setNotes] = useState('');
  const [showAIAssistant, setShowAIAssistant] = useState(true);
  const [flagForReview, setFlagForReview] = useState(false);

  const handleRegionClick = (region: any) => {
    console.log('Region clicked:', region);
  };

  const handleSubmitAnnotation = () => {
    const annotation = {
      classification,
      confidence,
      regions: selectedRegions,
      notes,
      flaggedForReview: flagForReview
    };
    console.log('Submitting annotation:', annotation);
  };

  const handleFlagForReview = () => {
    setFlagForReview(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>AI-Assisted Annotation Interface</h2>
          <p className="text-muted-foreground">{currentTask.title}</p>
          <div className="flex items-center space-x-4 mt-2">
            <Badge variant="outline">
              Item {currentTask.currentItem} of {currentTask.totalItems}
            </Badge>
            <Badge>Medical Image</Badge>
          </div>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => setShowAIAssistant(!showAIAssistant)}>
            <Brain className="h-4 w-4 mr-2" />
            {showAIAssistant ? 'Hide' : 'Show'} AI Assistant
          </Button>
          <Button variant="outline" onClick={handleFlagForReview}>
            <Flag className="h-4 w-4 mr-2" />
            Flag for Review
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Image Panel */}
        <div className="col-span-8">
          <ImageViewer
            regions={selectedRegions}
            onRegionClick={handleRegionClick}
            aiConfidence={aiPrediction.confidence}
          />
        </div>

        {/* Side Panel */}
        <div className="col-span-4 space-y-6">
          {showAIAssistant && (
            <AIAssistantPanel
              suggestions={knowledgeGraphSuggestions}
              aiPrediction={aiPrediction}
            />
          )}

          <AnnotationControls
            classification={classification}
            confidence={confidence}
            notes={notes}
            flaggedForReview={flagForReview}
            onClassificationChange={setClassification}
            onConfidenceChange={setConfidence}
            onNotesChange={setNotes}
            onSubmit={handleSubmitAnnotation}
            onFlagForReview={handleFlagForReview}
          />
        </div>
      </div>
    </div>
  );
}