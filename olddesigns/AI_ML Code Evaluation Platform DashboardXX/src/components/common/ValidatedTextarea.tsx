import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, AlertCircle, AlertTriangle } from 'lucide-react';
import { cn } from '../ui/utils';
import { ValidationResult, ValidationRule, useFormValidation } from './FormValidation';

interface ValidatedTextareaProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  validation?: ValidationResult;
  isDirty?: boolean;
  placeholder?: string;
  className?: string;
  rows?: number;
  maxLength?: number;
  showCharCount?: boolean;
  suggestions?: string[];
}

export function ValidatedTextarea({
  name,
  value,
  onChange,
  validation,
  isDirty,
  placeholder,
  className,
  rows = 4,
  maxLength,
  showCharCount = false,
  suggestions = []
}: ValidatedTextareaProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);

  // Show success state briefly when becoming valid
  useEffect(() => {
    if (validation?.level === 'success' && isDirty) {
      setSuccessVisible(true);
      const timer = setTimeout(() => setSuccessVisible(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [validation?.level, isDirty]);

  const getStatusIcon = () => {
    if (!isDirty || !validation) return null;
    
    switch (validation.level) {
      case 'success':
        return <Check className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-[#DC2626]" />;
      default:
        return null;
    }
  };

  const getBorderClass = () => {
    if (!isDirty || !validation) return 'border-border';
    
    switch (validation.level) {
      case 'success':
        return 'border-green-500 focus:ring-green-500/20';
      case 'warning':
        return 'border-yellow-500 focus:ring-yellow-500/20';
      case 'error':
        return 'border-[#DC2626] focus:ring-[#DC2626]/20';
      default:
        return 'border-border';
    }
  };

  const charCount = value.length;
  const isNearLimit = maxLength && charCount > maxLength * 0.8;
  const isOverLimit = maxLength && charCount > maxLength;

  return (
    <div className="space-y-2">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          maxLength={maxLength}
          className={cn(
            'w-full px-3 py-2 rounded-md border bg-background transition-all duration-200 resize-none',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            getBorderClass(),
            validation?.level === 'success' && successVisible && 'animate-pulse',
            className
          )}
          onFocus={() => setShowSuggestions(suggestions.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
        />
        
        {/* Status Icon */}
        <motion.div
          initial={false}
          animate={{ 
            opacity: isDirty && validation ? 1 : 0,
            scale: isDirty && validation ? 1 : 0.8
          }}
          className="absolute right-3 top-3"
        >
          {getStatusIcon()}
        </motion.div>

        {/* Character Count */}
        {(showCharCount || maxLength) && (
          <div className={cn(
            'absolute bottom-2 right-3 text-xs',
            isOverLimit ? 'text-[#DC2626]' :
            isNearLimit ? 'text-yellow-500' :
            'text-muted-foreground'
          )}>
            {maxLength ? `${charCount}/${maxLength}` : charCount}
          </div>
        )}
      </div>

      {/* Validation Messages */}
      <AnimatePresence mode="wait">
        {isDirty && validation && validation.message !== 'Valid' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              'flex items-center gap-2 text-sm',
              validation.level === 'error' ? 'text-[#DC2626]' :
              validation.level === 'warning' ? 'text-yellow-600' :
              'text-green-600'
            )}
          >
            {getStatusIcon()}
            <span>{validation.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Animation */}
      <AnimatePresence>
        {validation?.level === 'success' && successVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2 text-sm text-green-600"
          >
            <Check className="h-4 w-4" />
            <span>Well written! 📝</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 w-full mt-1 bg-background border border-border rounded-md shadow-lg max-h-40 overflow-y-auto"
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onChange(suggestion)}
                className="w-full px-3 py-2 text-left hover:bg-muted transition-colors text-sm"
              >
                {suggestion}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Quick validation helper for common textarea use cases
export function useTextareaValidation(minLength = 10, maxLength?: number) {
  const rules: ValidationRule[] = [
    { type: 'required', message: 'This field is required' },
    { type: 'minLength', value: minLength, message: `Please enter at least ${minLength} characters` }
  ];

  if (maxLength) {
    rules.push({ 
      type: 'maxLength', 
      value: maxLength, 
      message: `Please keep under ${maxLength} characters` 
    });
  }

  return rules;
}