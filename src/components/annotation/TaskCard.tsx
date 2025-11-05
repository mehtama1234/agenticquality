import React from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { Brain, TrendingUp, ChevronRight, Info } from 'lucide-react';
import { AnnotationTask } from './annotationQueueConstants';
import { 
  getPriorityColor, 
  getReasonColor, 
  getCategoryIcon, 
  getComplexityColor 
} from './annotationQueueHelpers';

interface TaskCardProps {
  task: AnnotationTask;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function TaskCard({ task, index, isSelected, onClick }: TaskCardProps) {
  const CategoryIcon = getCategoryIcon(task.category);

  return (
    <div
      className={`border rounded-lg p-5 cursor-pointer transition-all hover:bg-muted/50 hover:shadow-md ${
        isSelected ? 'ring-2 ring-primary shadow-md' : ''
      }`}
      onClick={onClick}
    >
      {/* Priority Indicator */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
            <div className={`w-1 h-8 rounded-full ${getComplexityColor(task.complexity)}`} />
          </div>
          <div className="flex-1">
            <h4 className="font-medium">{task.title}</h4>
            <div className="flex items-center space-x-3 mt-1">
              <Badge variant="outline">{task.type}</Badge>
              <Badge className={getPriorityColor(task.priority)}>
                {task.priority}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Learning Value: {(task.learningValue * 100).toFixed(0)}%
              </Badge>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">{task.assignedTime}</div>
          <Badge variant={task.status === 'pending' ? 'secondary' : 'default'}>
            {task.status.replace('-', ' ')}
          </Badge>
        </div>
      </div>

      {/* HITL Reason Badge - This is the key feature */}
      <div className="mb-4">
        <div className="flex items-center space-x-2">
          <Badge 
            className={`${getReasonColor(task.reason, task.category)} border flex items-center space-x-1`} 
            variant="outline"
          >
            <CategoryIcon className="h-3 w-3" />
            <span>{task.reason}</span>
          </Badge>
          <Tooltip>
            <TooltipTrigger>
              <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                Why you? <Info className="h-3 w-3 ml-1" />
              </Badge>
            </TooltipTrigger>
            <TooltipContent className="max-w-80">
              <p>{task.strategicReason}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* AI Explanation */}
      <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-start space-x-2">
          <Brain className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">AI Analysis</p>
            <p className="text-sm text-blue-700 dark:text-blue-200 mt-1">{task.aiExplanation}</p>
          </div>
        </div>
      </div>

      {/* Task Metrics */}
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
        <div className="flex items-center space-x-6">
          <span>Items: {task.dataItems}</span>
          <span>Est. Time: {task.estimatedTime}</span>
          <span>Similar Cases: {task.similarCases.toLocaleString()}</span>
          {task.previousFailures > 0 && (
            <span className="text-orange-600">Failed {task.previousFailures}x before</span>
          )}
        </div>
        <div className="flex space-x-2">
          <Button size="sm" variant="outline">
            Preview
          </Button>
          <Button size="sm">
            Start Task
            <ChevronRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>

      {/* Enhanced Confidence indicator */}
      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span className="flex items-center space-x-1">
            <span>AI Confidence</span>
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-3 w-3" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Lower confidence = higher learning value</p>
              </TooltipContent>
            </Tooltip>
          </span>
          <span className="font-medium">{(task.confidence * 100).toFixed(1)}%</span>
        </div>
        <Progress 
          value={task.confidence * 100} 
          className="h-2"
        />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-red-600">Needs Expert Review</span>
          <span className="text-xs text-green-600">AI Confident</span>
        </div>
      </div>

      {/* Learning Impact Indicator */}
      <div className="mt-3 pt-3 border-t border-muted">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">
              Expected Learning Impact
            </span>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-green-700">
              +{(task.learningValue * 100).toFixed(0)}% model performance
            </div>
            <div className="text-xs text-muted-foreground">
              on {task.similarCases} similar cases
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}