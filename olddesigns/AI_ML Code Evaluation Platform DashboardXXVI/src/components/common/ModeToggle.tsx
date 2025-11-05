import { useExperienceMode } from './useExperienceMode';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { Badge } from '../ui/badge';
import { Sparkles, Settings, HelpCircle, ExternalLink } from 'lucide-react';

export function ModeToggle() {
  const { mode, toggleMode, isSimpleMode } = useExperienceMode();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleMode}
          className="h-9 px-3 gap-2 relative overflow-hidden transition-all duration-300 hover:scale-105"
        >
          <div className="flex items-center gap-2">
            {isSimpleMode ? (
              <Sparkles className="h-4 w-4 text-blue-500" />
            ) : (
              <Settings className="h-4 w-4 text-purple-500" />
            )}
            <span className="font-medium">
              {isSimpleMode ? 'Simple' : 'Advanced'}
            </span>
          </div>
          
          {/* Animated background */}
          <div className={`absolute inset-0 -z-10 transition-all duration-300 ${
            isSimpleMode 
              ? 'bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20' 
              : 'bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20'
          }`} />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant={isSimpleMode ? "default" : "secondary"}>
              {isSimpleMode ? 'Simple Mode' : 'Advanced Mode'}
            </Badge>
          </div>
          
          <div className="text-sm">
            {isSimpleMode ? (
              <>
                <p className="mb-2">You're in Simple Mode - perfect for getting started!</p>
                <p className="text-muted-foreground text-xs">
                  Click to switch to Advanced mode for more features and detailed controls.
                </p>
              </>
            ) : (
              <>
                <p className="mb-2">You're in Advanced Mode - all features unlocked!</p>
                <p className="text-muted-foreground text-xs">
                  Click to switch to Simple mode for a cleaner, focused experience.
                </p>
              </>
            )}
          </div>
          
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <HelpCircle className="h-3 w-3 text-muted-foreground" />
            <a 
              href="#"
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              onClick={(e) => {
                e.preventDefault();
                // Would open help documentation
                console.log('Opening mode documentation...');
              }}
            >
              Learn more about modes
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}