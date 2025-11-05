import { HelpCircle, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { useExperienceMode } from './useExperienceMode';

interface ContextualHelpProps {
  title: string;
  description: string;
  learnMoreUrl?: string;
  showInSimpleMode?: boolean;
}

export function ContextualHelp({ 
  title, 
  description, 
  learnMoreUrl, 
  showInSimpleMode = false 
}: ContextualHelpProps) {
  const { isSimpleMode } = useExperienceMode();

  // Don't show help in simple mode unless explicitly requested
  if (isSimpleMode && !showInSimpleMode) {
    return null;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-5 w-5 p-0 rounded-full text-muted-foreground hover:text-foreground transition-colors"
        >
          <HelpCircle className="h-4 w-4" />
          <span className="sr-only">Help for {title}</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <div className="space-y-2">
          <div className="font-medium text-sm">{title}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
          {learnMoreUrl && (
            <div className="pt-2 border-t border-border">
              <a
                href={learnMoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                Learn more
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
}