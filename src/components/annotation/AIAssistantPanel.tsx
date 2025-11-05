import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Brain, Lightbulb } from 'lucide-react';
import { KnowledgeGraphSuggestion, AIPrediction } from './constants';

interface AIAssistantPanelProps {
  suggestions: KnowledgeGraphSuggestion[];
  aiPrediction: AIPrediction;
}

export default function AIAssistantPanel({ suggestions, aiPrediction }: AIAssistantPanelProps) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-blue-500" />
            <span>AI Prediction</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{aiPrediction.classification}</span>
              <Badge className={aiPrediction.confidence > 0.7 ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}>
                {(aiPrediction.confidence * 100).toFixed(0)}%
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{aiPrediction.reasoning}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-orange-500" />
            <span>Knowledge Graph Context</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <div key={index} className="p-3 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{suggestion.concept}</span>
                <Badge variant="outline">{(suggestion.confidence * 100).toFixed(0)}%</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{suggestion.details}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}