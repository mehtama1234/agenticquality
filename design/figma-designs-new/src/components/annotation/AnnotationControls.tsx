import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CheckCircle, XCircle, MessageSquare, Flag } from 'lucide-react';

interface AnnotationControlsProps {
  classification: string;
  confidence: number;
  notes: string;
  flaggedForReview: boolean;
  onClassificationChange: (value: string) => void;
  onConfidenceChange: (value: number) => void;
  onNotesChange: (value: string) => void;
  onSubmit: () => void;
  onFlagForReview: () => void;
}

export default function AnnotationControls({
  classification,
  confidence,
  notes,
  flaggedForReview,
  onClassificationChange,
  onConfidenceChange,
  onNotesChange,
  onSubmit,
  onFlagForReview
}: AnnotationControlsProps) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Annotation Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Classification</label>
            <Select value={classification} onValueChange={onClassificationChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Normal">Normal</SelectItem>
                <SelectItem value="Pneumonia">Pneumonia</SelectItem>
                <SelectItem value="Other Pathology">Other Pathology</SelectItem>
                <SelectItem value="Uncertain">Uncertain</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Confidence</label>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={confidence}
                onChange={(e) => onConfidenceChange(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0%</span>
                <Badge variant="outline">{(confidence * 100).toFixed(0)}%</Badge>
                <span>100%</span>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Notes</label>
            <Textarea
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="Add any additional observations or notes..."
              rows={3}
            />
          </div>

          {flaggedForReview && (
            <div className="p-3 bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg">
              <div className="flex items-center space-x-2 text-orange-700 dark:text-orange-300">
                <Flag className="h-4 w-4" />
                <span className="text-sm font-medium">Flagged for Expert Review</span>
              </div>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                This case will be reviewed by a senior radiologist
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>Collaboration</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full" onClick={onFlagForReview}>
            <Flag className="h-4 w-4 mr-2" />
            Flag for Review
          </Button>
          <div className="text-xs text-muted-foreground">
            Need a second opinion? Flag this case for expert review by mentioning @alex or @senior-radiologist
          </div>
        </CardContent>
      </Card>

      <div className="flex space-x-3">
        <Button variant="outline" className="flex-1">
          <XCircle className="h-4 w-4 mr-2" />
          Skip
        </Button>
        <Button onClick={onSubmit} className="flex-1">
          <CheckCircle className="h-4 w-4 mr-2" />
          Submit
        </Button>
      </div>
    </div>
  );
}