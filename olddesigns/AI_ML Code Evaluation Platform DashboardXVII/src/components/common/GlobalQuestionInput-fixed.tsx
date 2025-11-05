import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Loader2, Sparkles, Check, AlertCircle } from 'lucide-react';
import { useFormValidation, ValidatedInput, ValidationRule } from './FormValidation';
import { cn } from '../ui/utils';

interface GlobalQuestionInputProps {
  onSubmit?: (question: string) => void;
  className?: string;
}

export function GlobalQuestionInput({ onSubmit, className = '' }: GlobalQuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { validations, isDirty, updateField } = useFormValidation();

  // Question validation rules
  const questionRules: ValidationRule[] = [
    { type: 'required', message: 'Please ask a question' },
    { type: 'minLength', value: 10, message: 'Question should be at least 10 characters for better analysis' },
    { 
      type: 'custom', 
      value: (value: string) => {
        if (value.length < 10) return true; // Let minLength handle short questions
        
        const hasQuestionWords = /\b(how|what|why|when|where|which|can|should|would|could|is|are|does|do|will)\b/i.test(value);
        const isVague = /\b(good|bad|better|best|help|issue|problem)\b/i.test(value) && value.length < 30;
        
        if (isVague) {
          return { isValid: false, level: 'warning' as const, message: 'Try being more specific about what you want to analyze' };
        }
        
        if (!hasQuestionWords && !value.includes('?')) {
          return { isValid: false, level: 'warning' as const, message: 'Consider phrasing as a question for better results' };
        }
        
        return true;
      },
      level: 'warning',
      message: 'Consider being more specific'
    }
  ];

  // Example questions for suggestions
  const suggestions = [
    "How secure is my authentication system?",
    "Compare GPT-4 and Claude for code analysis",
    "What performance issues exist in my API?",
    "Which model is most cost-effective for my use case?",
    "How can I improve my code quality metrics?",
    "What security vulnerabilities should I address first?"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    // Only submit if validation passes or is just a warning
    const validation = validations.question;
    if (validation && validation.level === 'error') return;

    setIsLoading(true);
    try {
      await onSubmit?.(question.trim());
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionChange = (value: string) => {
    setQuestion(value);
    updateField('question', value, questionRules);
  };

  const validation = validations.question;
  const isValid = validation?.isValid && isDirty.question;
  const canSubmit = question.trim() && (!validation || validation.level !== 'error');

  return (
    <div className={`w-full ${className}`}>
      <form onSubmit={handleSubmit} className="relative space-y-3">
        <div className="relative">
          {/* Gradient border container with validation colors */}
          <div 
            className={cn(
              "absolute inset-0 rounded-lg p-[1px] transition-all duration-300",
              validation?.level === 'success' && isDirty.question 
                ? "bg-gradient-to-r from-[#059669] via-[#059669] to-[#059669]"
                : validation?.level === 'error' && isDirty.question
                ? "bg-gradient-to-r from-[#DC2626] via-[#DC2626] to-[#DC2626]"  
                : validation?.level === 'warning' && isDirty.question
                ? "bg-gradient-to-r from-[#D97706] via-[#D97706] to-[#D97706]"
                : "bg-gradient-to-r from-[#0066CC] via-[#DC2626] via-[#059669] via-[#0066CC] via-[#D97706] to-[#0066CC]"
            )}
          >
            <div className="h-full w-full rounded-lg bg-background" />
          </div>
          
          {/* Input container */}
          <div className="relative flex items-center h-14 bg-background rounded-lg shadow-lg">
            {/* Icon with status */}
            <div className="flex items-center justify-center w-12 h-full">
              {validation?.level === 'success' && isDirty.question ? (
                <Check className="h-5 w-5 text-[#059669]" aria-label="Valid question" />
              ) : validation?.level === 'error' && isDirty.question ? (
                <AlertCircle className="h-5 w-5 text-[#DC2626]" aria-label="Invalid question" />
              ) : (
                <Sparkles className="h-5 w-5 text-[#6B7280]" aria-label="Ask a question" />
              )}
            </div>
            
            {/* Custom input with validation */}
            <div className="flex-1 px-3">
              <input
                value={question}
                onChange={(e) => handleQuestionChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && canSubmit) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Ask about your code: 'How secure is my authentication?' or 'Compare models for data processing'"
                className="w-full bg-transparent border-0 outline-none text-sm placeholder:text-[#6B7280] text-[#1A1A1A]"
                disabled={isLoading}
                aria-label="Ask a question about your code"
                aria-describedby={validation ? 'question-validation' : undefined}
                aria-invalid={validation?.level === 'error'}
              />
            </div>
            
            {/* Character count and submit button */}
            <div className="flex items-center gap-2 pr-2">
              {question.length > 0 && (
                <div
                  className={cn(
                    "text-xs px-2 py-1 rounded-full transition-colors",
                    question.length >= 10 
                      ? "bg-[#059669]/10 text-[#059669]"
                      : "bg-[#D97706]/10 text-[#D97706]"
                  )}
                >
                  {question.length}/10+
                </div>
              )}
              
              <Button
                type="submit"
                disabled={!canSubmit || isLoading}
                className={cn(
                  "h-10 px-6 gap-2 transition-all duration-200",
                  isValid && "bg-[#059669] hover:bg-[#059669]/90"
                )}
                aria-label={isLoading ? "Processing question" : "Submit question to AI"}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-label="Loading" />
                    Analyzing...
                  </>
                ) : isValid ? (
                  <>
                    <Check className="h-4 w-4" aria-label="Ready to submit" />
                    Ask AI
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" aria-label="Ask AI" />
                    Ask AI
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Validation Messages */}
        {isDirty.question && validation && validation.message !== 'Valid' && validation.level !== 'success' && (
          <div
            id="question-validation"
            className={cn(
              'flex items-center gap-2 text-sm px-3 transition-all duration-200',
              validation.level === 'error' ? 'text-[#DC2626]' : 'text-[#D97706]'
            )}
          >
            {validation.level === 'error' ? (
              <AlertCircle className="h-4 w-4" aria-label="Error" />
            ) : (
              <Sparkles className="h-4 w-4" aria-label="Suggestion" />
            )}
            <span>{validation.message}</span>
          </div>
        )}

        {/* Success Message */}
        {validation?.level === 'success' && isDirty.question && (
          <div className="flex items-center gap-2 text-sm text-[#059669] px-3 success-bounce">
            <Check className="h-4 w-4" aria-label="Success" />
            <span>Good question! This will provide detailed insights. 🎯</span>
          </div>
        )}

        {/* Quick Suggestions */}
        {question.length === 0 && (
          <div className="flex flex-wrap gap-2 px-3">
            <span className="text-xs text-[#6B7280] mr-2">Try:</span>
            {suggestions.slice(0, 3).map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleQuestionChange(suggestion)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleQuestionChange(suggestion);
                  }
                }}
                className="text-xs px-2 py-1 bg-[#E5E7EB] hover:bg-[#E5E7EB]/80 rounded-full transition-colors text-[#1A1A1A]"
                aria-label={`Use suggestion: ${suggestion}`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}