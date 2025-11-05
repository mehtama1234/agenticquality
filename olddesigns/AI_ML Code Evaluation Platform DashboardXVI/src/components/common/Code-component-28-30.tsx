import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Loader2, Sparkles } from 'lucide-react';

interface GlobalQuestionInputProps {
  onSubmit?: (question: string) => void;
  className?: string;
}

export function GlobalQuestionInput({ onSubmit, className = '' }: GlobalQuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    try {
      await onSubmit?.(question.trim());
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          {/* Gradient border container */}
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#3B82F6] via-[#EF4444] via-[#10B981] via-[#8B5CF6] via-[#F59E0B] to-[#06B6D4] p-[1px]">
            <div className="h-full w-full rounded-lg bg-background" />
          </div>
          
          {/* Input container */}
          <div className="relative flex items-center h-14 bg-background rounded-lg shadow-lg">
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-full">
              <Sparkles className="h-5 w-5 text-muted-foreground" />
            </div>
            
            {/* Input field */}
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your code: 'How secure is my authentication?' or 'Compare models for data processing'"
              className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-full text-sm placeholder:text-muted-foreground"
              disabled={isLoading}
            />
            
            {/* Submit button */}
            <div className="pr-2">
              <Button
                type="submit"
                disabled={!question.trim() || isLoading}
                className="h-10 px-6 gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Ask AI
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}