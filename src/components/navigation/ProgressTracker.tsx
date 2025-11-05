import { CheckCircle, Circle, FileText, Bot, GitBranch, TestTube, Rocket } from 'lucide-react';
import { useGuidelines } from '../../contexts/GuidelinesContext';
import { Badge } from '../ui/badge';
import { cn } from '../../lib/utils';

export function ProgressTracker() {
  const { guidelinesData, selectedAgents, workflowDesign, currentStep } = useGuidelines();

  const steps = [
    {
      id: 'guidelines',
      name: 'Guidelines',
      icon: FileText,
      completed: !!guidelinesData && guidelinesData.fromGuidelines,
      description: 'Extract requirements'
    },
    {
      id: 'agents',
      name: 'Agents',
      icon: Bot,
      completed: selectedAgents.length > 0 && 
        (!guidelinesData || selectedAgents.length === guidelinesData.agentRequirements.length),
      description: 'Select AI agents'
    },
    {
      id: 'workflow',
      name: 'Workflow',
      icon: GitBranch,
      completed: !!workflowDesign,
      description: 'Design workflow'
    },
    {
      id: 'test',
      name: 'Test',
      icon: TestTube,
      completed: currentStep === 'deploy',
      description: 'Validate & test'
    },
    {
      id: 'deploy',
      name: 'Deploy',
      icon: Rocket,
      completed: false,
      description: 'Production ready'
    }
  ];

  // Only show progress tracker if we're in a guidelines-driven flow
  if (!guidelinesData) {
    return null;
  }

  const completedCount = steps.filter(step => step.completed).length;
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <div className="flex items-center gap-1">
      {/* Progress indicator */}
      <div className="flex items-center gap-1 px-2 py-1 bg-card/50 rounded-md border">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStepIndex;
          const isCompleted = step.completed;
          const isNext = index === currentStepIndex + 1;
          
          return (
            <div key={step.id} className="flex items-center">
              <div
                className={cn(
                  'flex items-center gap-1 px-2 py-1 rounded-sm text-xs transition-all',
                  isCompleted && 'text-green-600 bg-green-50 dark:bg-green-950/50',
                  isActive && 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 font-medium',
                  isNext && 'text-orange-600',
                  !isCompleted && !isActive && !isNext && 'text-muted-foreground'
                )}
                title={`${step.name}: ${step.description}`}
              >
                {isCompleted ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <Icon className="h-3 w-3" />
                )}
                <span className="hidden sm:inline">{step.name}</span>
              </div>
              
              {index < steps.length - 1 && (
                <div className={cn(
                  'w-2 h-px mx-0.5',
                  isCompleted ? 'bg-green-400' : 'bg-border'
                )} />
              )}
            </div>
          );
        })}
      </div>

      {/* Completion badge */}
      <Badge variant="outline" className="text-xs ml-2">
        {completedCount}/{steps.length}
      </Badge>
    </div>
  );
}