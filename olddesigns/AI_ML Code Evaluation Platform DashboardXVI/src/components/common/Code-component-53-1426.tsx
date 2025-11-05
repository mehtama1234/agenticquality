import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, AlertCircle, AlertTriangle, DollarSign, Clock, Zap } from 'lucide-react';
import { cn } from '../ui/utils';

export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  level?: 'error' | 'warning' | 'success';
}

export interface ValidationResult {
  isValid: boolean;
  level: 'error' | 'warning' | 'success' | 'neutral';
  message: string;
  progress?: number; // For things like password strength
}

export function useFormValidation() {
  const [fields, setFields] = useState<Record<string, any>>({});
  const [validations, setValidations] = useState<Record<string, ValidationResult>>({});
  const [isDirty, setIsDirty] = useState<Record<string, boolean>>({});

  const validateField = useCallback((
    fieldName: string, 
    value: any, 
    rules: ValidationRule[]
  ): ValidationResult => {
    // Check each rule in order
    for (const rule of rules) {
      switch (rule.type) {
        case 'required':
          if (!value || (typeof value === 'string' && value.trim() === '')) {
            return { isValid: false, level: 'error', message: rule.message };
          }
          break;
        
        case 'minLength':
          if (typeof value === 'string' && value.length < rule.value) {
            const progress = Math.min((value.length / rule.value) * 100, 100);
            return { 
              isValid: false, 
              level: 'error', 
              message: rule.message,
              progress 
            };
          }
          break;
        
        case 'maxLength':
          if (typeof value === 'string' && value.length > rule.value) {
            return { isValid: false, level: 'error', message: rule.message };
          }
          break;
        
        case 'pattern':
          if (typeof value === 'string' && !rule.value.test(value)) {
            return { isValid: false, level: rule.level || 'error', message: rule.message };
          }
          break;
        
        case 'custom':
          const customResult = rule.value(value);
          if (customResult !== true) {
            return typeof customResult === 'string' 
              ? { isValid: false, level: rule.level || 'error', message: customResult }
              : customResult;
          }
          break;
      }
    }
    
    return { isValid: true, level: 'success', message: 'Valid' };
  }, []);

  const updateField = useCallback((fieldName: string, value: any, rules: ValidationRule[] = []) => {
    setFields(prev => ({ ...prev, [fieldName]: value }));
    setIsDirty(prev => ({ ...prev, [fieldName]: true }));
    
    if (rules.length > 0) {
      const validation = validateField(fieldName, value, rules);
      setValidations(prev => ({ ...prev, [fieldName]: validation }));
    }
  }, [validateField]);

  const validateAllFields = useCallback((fieldRules: Record<string, ValidationRule[]>) => {
    const newValidations: Record<string, ValidationResult> = {};
    let allValid = true;

    Object.entries(fieldRules).forEach(([fieldName, rules]) => {
      const value = fields[fieldName];
      const validation = validateField(fieldName, value, rules);
      newValidations[fieldName] = validation;
      if (!validation.isValid) allValid = false;
    });

    setValidations(newValidations);
    return allValid;
  }, [fields, validateField]);

  return {
    fields,
    validations,
    isDirty,
    updateField,
    validateAllFields,
    setFields,
    resetValidation: () => {
      setValidations({});
      setIsDirty({});
    }
  };
}

interface ValidatedInputProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  validation?: ValidationResult;
  isDirty?: boolean;
  placeholder?: string;
  className?: string;
  type?: string;
  showProgress?: boolean;
  suggestions?: string[];
}

export function ValidatedInput({
  name,
  value,
  onChange,
  validation,
  isDirty,
  placeholder,
  className,
  type = 'text',
  showProgress = false,
  suggestions = []
}: ValidatedInputProps) {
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
        return <AlertCircle className="h-4 w-4 text-red-500" />;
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
        return 'border-red-500 focus:ring-red-500/20';
      default:
        return 'border-border';
    }
  };

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            'w-full px-3 py-2 rounded-md border bg-background transition-all duration-200',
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
          className="absolute right-3 top-1/2 -translate-y-1/2"
        >
          {getStatusIcon()}
        </motion.div>

        {/* Progress Bar for things like password strength */}
        {showProgress && validation?.progress !== undefined && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${validation.progress}%` }}
            className={cn(
              'absolute bottom-0 left-0 h-0.5 rounded-full transition-colors',
              validation.level === 'error' ? 'bg-red-500' :
              validation.level === 'warning' ? 'bg-yellow-500' :
              'bg-green-500'
            )}
          />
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
              validation.level === 'error' ? 'text-red-600' :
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
            <span>Good question! 🎯</span>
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
            className="absolute z-10 w-full mt-1 bg-background border border-border rounded-md shadow-lg"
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

interface PasswordStrengthMeterProps {
  password: string;
  requirements?: string[];
}

export function PasswordStrengthMeter({ password, requirements = [] }: PasswordStrengthMeterProps) {
  const getStrength = (pwd: string) => {
    let score = 0;
    const checks = [
      { test: pwd.length >= 8, label: 'At least 8 characters' },
      { test: /[a-z]/.test(pwd), label: 'Lowercase letter' },
      { test: /[A-Z]/.test(pwd), label: 'Uppercase letter' },
      { test: /\d/.test(pwd), label: 'Number' },
      { test: /[^a-zA-Z\d]/.test(pwd), label: 'Special character' }
    ];
    
    checks.forEach(check => { if (check.test) score++; });
    
    return {
      score,
      level: score < 2 ? 'weak' : score < 4 ? 'medium' : 'strong',
      checks: checks.map(check => ({ ...check, passed: check.test }))
    };
  };

  const strength = getStrength(password);

  return (
    <div className="space-y-3">
      {/* Strength Bar */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">Password strength:</span>
        <div className="flex-1 bg-muted rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(strength.score / 5) * 100}%` }}
            className={cn(
              'h-full rounded-full transition-colors',
              strength.level === 'weak' ? 'bg-red-500' :
              strength.level === 'medium' ? 'bg-yellow-500' :
              'bg-green-500'
            )}
          />
        </div>
        <span className={cn(
          'text-sm font-medium capitalize',
          strength.level === 'weak' ? 'text-red-600' :
          strength.level === 'medium' ? 'text-yellow-600' :
          'text-green-600'
        )}>
          {strength.level}
        </span>
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        {strength.checks.map((check, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={{ 
              opacity: password ? 1 : 0.5,
              color: check.passed ? '#059669' : '#6B7280'
            }}
            className="flex items-center gap-2 text-sm"
          >
            <div className={cn(
              'w-4 h-4 rounded-full border-2 flex items-center justify-center',
              check.passed ? 'bg-green-500 border-green-500' : 'border-muted-foreground'
            )}>
              {check.passed && <Check className="h-2.5 w-2.5 text-white" />}
            </div>
            <span>{check.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

interface CostEstimatorProps {
  selections: Record<string, any>;
  className?: string;
}

export function CostEstimator({ selections, className }: CostEstimatorProps) {
  const calculateCost = () => {
    // Mock cost calculation based on selections
    let monthlyCost = 0;
    let requestCost = 0;

    if (selections.models) {
      selections.models.forEach((model: string) => {
        switch (model) {
          case 'gpt-4':
            monthlyCost += 100;
            requestCost += 0.03;
            break;
          case 'gpt-3.5-turbo':
            monthlyCost += 20;
            requestCost += 0.002;
            break;
          case 'claude-3':
            monthlyCost += 80;
            requestCost += 0.025;
            break;
          default:
            monthlyCost += 50;
            requestCost += 0.01;
        }
      });
    }

    if (selections.frequency) {
      const multiplier = selections.frequency === 'high' ? 3 : selections.frequency === 'medium' ? 2 : 1;
      monthlyCost *= multiplier;
    }

    return { monthlyCost, requestCost };
  };

  const { monthlyCost, requestCost } = calculateCost();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg border',
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <DollarSign className="h-4 w-4 text-blue-600" />
        <span className="font-medium">Cost Estimate</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <div className="text-muted-foreground">Monthly</div>
          <div className="font-semibold text-lg">${monthlyCost.toFixed(0)}</div>
        </div>
        <div>
          <div className="text-muted-foreground">Per Request</div>
          <div className="font-semibold text-lg">${requestCost.toFixed(3)}</div>
        </div>
      </div>

      {monthlyCost > 200 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 flex items-center gap-2 text-sm text-yellow-600"
        >
          <AlertTriangle className="h-4 w-4" />
          <span>High cost configuration - consider optimizing</span>
        </motion.div>
      )}
    </motion.div>
  );
}

interface TimeEstimatorProps {
  selections: Record<string, any>;
  className?: string;
}

export function TimeEstimator({ selections, className }: TimeEstimatorProps) {
  const calculateTime = () => {
    let minutes = 5; // Base time
    
    if (selections.models?.length) {
      minutes += selections.models.length * 2;
    }
    
    if (selections.tests?.length) {
      minutes += selections.tests.length * 3;
    }
    
    if (selections.complexity === 'high') {
      minutes *= 2;
    } else if (selections.complexity === 'medium') {
      minutes *= 1.5;
    }
    
    return minutes;
  };

  const estimatedTime = calculateTime();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'p-4 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-950/20 dark:to-teal-950/20 rounded-lg border',
        className
      )}
    >
      <div className="flex items-center gap-2 mb-2">
        <Clock className="h-4 w-4 text-green-600" />
        <span className="font-medium">Estimated Time</span>
      </div>
      
      <div className="text-2xl font-semibold text-green-700 dark:text-green-400">
        {estimatedTime < 60 ? `${estimatedTime}m` : `${Math.round(estimatedTime / 60)}h ${estimatedTime % 60}m`}
      </div>
      
      <div className="text-sm text-muted-foreground mt-1">
        Complete evaluation time
      </div>
    </motion.div>
  );
}

interface ImpactIndicatorProps {
  changes: Record<string, { old: any; new: any; impact: string; savings?: number }>;
  className?: string;
}

export function ImpactIndicator({ changes, className }: ImpactIndicatorProps) {
  const totalSavings = Object.values(changes).reduce((sum, change) => 
    sum + (change.savings || 0), 0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 rounded-lg border',
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap className="h-4 w-4 text-orange-600" />
        <span className="font-medium">Impact Preview</span>
      </div>

      <div className="space-y-2">
        {Object.entries(changes).map(([key, change]) => (
          <div key={key} className="text-sm">
            <div className="font-medium">{key}</div>
            <div className="text-muted-foreground">{change.impact}</div>
            {change.savings && (
              <div className="text-green-600 font-medium">
                Save ~${change.savings}/month
              </div>
            )}
          </div>
        ))}
      </div>

      {totalSavings > 0 && (
        <div className="mt-3 pt-3 border-t">
          <div className="text-lg font-semibold text-green-600">
            Total savings: ~${totalSavings}/month
          </div>
        </div>
      )}
    </motion.div>
  );
}