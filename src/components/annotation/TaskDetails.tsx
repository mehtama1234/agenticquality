import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  Brain, 
  AlertTriangle, 
  TrendingUp, 
  Target, 
  BookOpen, 
  Star, 
  ShieldAlert, 
  ChevronRight 
} from 'lucide-react';
import { AnnotationTask } from './annotationQueueConstants';
import { getReasonColor, getComplexityColor } from './annotationQueueHelpers';

interface TaskDetailsProps {
  task: AnnotationTask;
  onClose: () => void;
}

export default function TaskDetails({ task, onClose }: TaskDetailsProps) {
  return (
    <Card className="mt-6 border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <span>Task Deep Dive: {task.title}</span>
          <Badge className={getReasonColor(task.reason, task.category)} variant="outline">
            {task.reason}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3 flex items-center space-x-2">
                <Brain className="h-4 w-4 text-blue-600" />
                <span>Why Your Expertise Matters</span>
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-3 p-3 bg-orange-50 dark:bg-orange-950 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-orange-900 dark:text-orange-100">{task.reason}</div>
                    <div className="text-orange-700 dark:text-orange-200 mt-1">
                      {task.aiExplanation}
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-purple-50 dark:bg-purple-950 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-purple-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-purple-900 dark:text-purple-100">Strategic Impact</div>
                    <div className="text-purple-700 dark:text-purple-200 mt-1">
                      {task.strategicReason}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Learning Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Learning Value</span>
                  <div className="flex items-center space-x-2">
                    <Progress value={task.learningValue * 100} className="w-20 h-2" />
                    <span className="text-sm font-medium">{(task.learningValue * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">AI Confidence</span>
                  <span className="text-sm">{(task.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Similar Cases</span>
                  <span className="text-sm">{task.similarCases.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Complexity</span>
                  <Badge variant="outline" className={`${getComplexityColor(task.complexity)} text-white border-none`}>
                    {task.complexity.replace('-', ' ')}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">Smart Annotation Guidelines</h4>
            <div className="text-sm text-muted-foreground space-y-2">
              <div className="flex items-start space-x-2">
                <Target className="h-4 w-4 text-blue-600 mt-0.5" />
                <span>Focus on areas flagged by AI uncertainty analysis</span>
              </div>
              <div className="flex items-start space-x-2">
                <BookOpen className="h-4 w-4 text-green-600 mt-0.5" />
                <span>Use knowledge graph context for consistent labeling</span>
              </div>
              <div className="flex items-start space-x-2">
                <Star className="h-4 w-4 text-purple-600 mt-0.5" />
                <span>Flag any additional edge cases for model improvement</span>
              </div>
              <div className="flex items-start space-x-2">
                <ShieldAlert className="h-4 w-4 text-orange-600 mt-0.5" />
                <span>Provide confidence ratings for your annotations</span>
              </div>
              <div className="flex items-start space-x-2">
                <Brain className="h-4 w-4 text-blue-600 mt-0.5" />
                <span>Consider why the AI struggled with this specific case</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 text-green-800 dark:text-green-200">
                <TrendingUp className="h-4 w-4" />
                <span className="font-medium">Expected Impact</span>
              </div>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                Your work on this task will improve AI performance on {task.similarCases} similar cases, 
                potentially increasing overall model accuracy by {(task.learningValue * 5).toFixed(1)}%.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
          <Button variant="outline" onClick={onClose}>
            Close Details
          </Button>
          <Button variant="outline">
            Preview Data
          </Button>
          <Button>
            Start Annotation
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}