import React, { useState, useEffect, useCallback } from 'react';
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
        return <Check className="h-4 w-4 text-[#059669]" aria-label="Success" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-[#D97706]" aria-label="Warning" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-[#DC2626]" aria-label="Error" />;
      default:
        return null;
    }
  };

  const getBorderClass = () => {
    if (!isDirty || !validation) return 'border-[#E5E7EB]';
    
    switch (validation.level) {
      case 'success':
        return 'border-[#059669] focus:ring-[#059669]/20';
      case 'warning':
        return 'border-[#D97706] focus:ring-[#D97706]/20';
      case 'error':
        return 'border-[#DC2626] focus:ring-[#DC2626]/20';
      default:
        return 'border-[#E5E7EB]';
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
            validation?.level === 'success' && successVisible && 'success-bounce',
            className
          )}
          onFocus={() => setShowSuggestions(suggestions.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
          aria-invalid={validation?.level === 'error'}
          aria-describedby={validation ? `${name}-validation` : undefined}
        />
        
        {/* Status Icon */}
        <div
          className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-200 ${
            isDirty && validation ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {getStatusIcon()}
        </div>

        {/* Progress Bar for things like password strength */}
        {showProgress && validation?.progress !== undefined && (
          <div
            className={cn(
              'absolute bottom-0 left-0 h-0.5 rounded-full transition-all duration-300',
              validation.level === 'error' ? 'bg-[#DC2626]' :
              validation.level === 'warning' ? 'bg-[#D97706]' :
              'bg-[#059669]'
            )}
            style={{ width: `${validation.progress}%` }}
          />
        )}
      </div>

      {/* Validation Messages */}
      {isDirty && validation && validation.message !== 'Valid' && (
        <div
          id={`${name}-validation`}
          className={cn(
            'flex items-center gap-2 text-sm transition-all duration-200',
            validation.level === 'error' ? 'text-[#DC2626]' :
            validation.level === 'warning' ? 'text-[#D97706]' :
            'text-[#059669]'
          )}
        >
          {getStatusIcon()}
          <span>{validation.message}</span>
        </div>
      )}

      {/* Success Animation */}
      {validation?.level === 'success' && successVisible && (
        <div className="flex items-center gap-2 text-sm text-[#059669] success-bounce">
          <Check className="h-4 w-4" aria-label="Success" />
          <span>Good question! 🎯</span>
        </div>
      )}

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-background border border-[#E5E7EB] rounded-md shadow-lg">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onChange(suggestion)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onChange(suggestion);
                }
              }}
              className="w-full px-3 py-2 text-left hover:bg-[#E5E7EB]/50 transition-colors text-sm"
              aria-label={`Select suggestion: ${suggestion}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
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
        <span className="text-sm font-medium text-[#1A1A1A]">Password strength:</span>
        <div className="flex-1 bg-[#E5E7EB] rounded-full h-2">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-300',
              strength.level === 'weak' ? 'bg-[#DC2626]' :
              strength.level === 'medium' ? 'bg-[#D97706]' :
              'bg-[#059669]'
            )}
            style={{ width: `${(strength.score / 5) * 100}%` }}
          />
        </div>
        <span className={cn(
          'text-sm font-medium capitalize',
          strength.level === 'weak' ? 'text-[#DC2626]' :
          strength.level === 'medium' ? 'text-[#D97706]' :
          'text-[#059669]'
        )}>
          {strength.level}
        </span>
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        {strength.checks.map((check, index) => (
          <div
            key={index}
            className={`flex items-center gap-2 text-sm transition-all duration-200 ${
              password ? 'opacity-100' : 'opacity-50'
            } ${check.passed ? 'text-[#059669]' : 'text-[#6B7280]'}`}
          >
            <div className={cn(
              'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200',
              check.passed ? 'bg-[#059669] border-[#059669]' : 'border-[#6B7280]'
            )}>
              {check.passed && <Check className="h-2.5 w-2.5 text-[#FFFFFF]" aria-label="Requirement met" />}
            </div>
            <span>{check.label}</span>
          </div>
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
    <div
      className={cn(
        'p-4 bg-gradient-to-r from-[#0066CC]/5 to-[#0066CC]/10 rounded-lg border border-[#E5E7EB]',
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <DollarSign className="h-4 w-4 text-[#0066CC]" aria-label="Cost estimate" />
        <span className="font-medium text-[#1A1A1A]">Cost Estimate</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <div className="text-[#6B7280]">Monthly</div>
          <div className="font-medium text-lg text-[#1A1A1A]">${monthlyCost.toFixed(0)}</div>
        </div>
        <div>
          <div className="text-[#6B7280]">Per Request</div>
          <div className="font-medium text-lg text-[#1A1A1A]">${requestCost.toFixed(3)}</div>
        </div>
      </div>

      {monthlyCost > 200 && (
        <div className="mt-3 flex items-center gap-2 text-sm text-[#D97706]">
          <AlertTriangle className="h-4 w-4" aria-label="Warning" />
          <span>High cost configuration - consider optimizing</span>
        </div>
      )}
    </div>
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
    <div
      className={cn(
        'p-4 bg-gradient-to-r from-[#059669]/5 to-[#059669]/10 rounded-lg border border-[#E5E7EB]',
        className
      )}
    >
      <div className="flex items-center gap-2 mb-2">
        <Clock className="h-4 w-4 text-[#059669]" aria-label="Time estimate" />
        <span className="font-medium text-[#1A1A1A]">Estimated Time</span>
      </div>
      
      <div className="text-lg font-medium text-[#059669]">
        {estimatedTime < 60 ? `${estimatedTime}m` : `${Math.round(estimatedTime / 60)}h ${estimatedTime % 60}m`}
      </div>
      
      <div className="text-sm text-[#6B7280] mt-1">
        Complete evaluation time
      </div>
    </div>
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
    <div
      className={cn(
        'p-4 bg-gradient-to-r from-[#D97706]/5 to-[#DC2626]/5 rounded-lg border border-[#E5E7EB]',
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap className="h-4 w-4 text-[#D97706]" aria-label="Impact indicator" />
        <span className="font-medium text-[#1A1A1A]">Impact Preview</span>
      </div>

      <div className="space-y-2">
        {Object.entries(changes).map(([key, change]) => (
          <div key={key} className="text-sm">
            <div className="font-medium text-[#1A1A1A]">{key}</div>
            <div className="text-[#6B7280]">{change.impact}</div>
            {change.savings && (
              <div className="text-[#059669] font-medium">
                Save ~${change.savings}/month
              </div>
            )}
          </div>
        ))}
      </div>

      {totalSavings > 0 && (
        <div className="mt-3 pt-3 border-t border-[#E5E7EB]">
          <div className="text-base font-medium text-[#059669]">
            Total savings: ~${totalSavings}/month
          </div>
        </div>
      )}
    </div>
  );
}