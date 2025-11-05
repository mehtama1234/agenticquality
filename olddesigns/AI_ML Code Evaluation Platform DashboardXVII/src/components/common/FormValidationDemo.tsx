import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { 
  useFormValidation, 
  ValidatedInput, 
  ValidationRule,
  PasswordStrengthMeter,
  CostEstimator,
  TimeEstimator,
  ImpactIndicator
} from './FormValidation';
import { ValidatedTextarea, useTextareaValidation } from './ValidatedTextarea';
import { CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

export function FormValidationDemo() {
  const { fields, validations, isDirty, updateField, validateAllFields } = useFormValidation();
  const [submitted, setSubmitted] = useState(false);

  // Validation rules for different fields
  const nameRules: ValidationRule[] = [
    { type: 'required', message: 'Name is required' },
    { type: 'minLength', value: 2, message: 'Name should be at least 2 characters' }
  ];

  const emailRules: ValidationRule[] = [
    { type: 'required', message: 'Email is required' },
    { 
      type: 'pattern', 
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 
      message: 'Please enter a valid email address' 
    }
  ];

  const passwordRules: ValidationRule[] = [
    { type: 'required', message: 'Password is required' },
    { type: 'minLength', value: 8, message: 'Password must be at least 8 characters' },
    {
      type: 'custom',
      value: (value: string) => {
        const hasUpper = /[A-Z]/.test(value);
        const hasLower = /[a-z]/.test(value);
        const hasNumber = /\d/.test(value);
        const hasSpecial = /[^a-zA-Z\d]/.test(value);
        
        const strength = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
        
        if (strength >= 4) {
          return { isValid: true, level: 'success' as const, message: 'Strong password!' };
        } else if (strength >= 2) {
          return { isValid: false, level: 'warning' as const, message: 'Password could be stronger' };
        }
        
        return { isValid: false, level: 'error' as const, message: 'Password is too weak' };
      },
      level: 'warning',
      message: 'Use uppercase, lowercase, numbers, and special characters'
    }
  ];

  const descriptionRules = useTextareaValidation(10, 200);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const fieldRules = {
      name: nameRules,
      email: emailRules,
      password: passwordRules,
      description: descriptionRules
    };

    const isValid = validateAllFields(fieldRules);
    
    if (isValid) {
      setSubmitted(true);
      console.log('Form submitted successfully!', fields);
    }
  };

  // Mock selections for estimators
  const selections = {
    models: ['gpt-4', 'claude-3'],
    complexity: 'medium',
    tests: ['security', 'performance'],
    frequency: 'high'
  };

  const changes = {
    'Email Updates': {
      old: 'Daily',
      new: 'Weekly',
      impact: 'Reduce notification frequency',
      savings: 0
    },
    'Analysis Depth': {
      old: 'Basic',
      new: 'Advanced',
      impact: 'More comprehensive results but higher cost',
      savings: -50
    }
  };

  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-4"
          >
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold">Form Submitted Successfully!</h2>
            <p className="text-muted-foreground">
              All validations passed and your data has been processed.
            </p>
            <Button onClick={() => setSubmitted(false)}>
              Try Again
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-semibold mb-2">Form Validation Demo</h1>
        <p className="text-muted-foreground">
          Comprehensive real-time validation with visual feedback
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Form */}
        <Card>
          <CardHeader>
            <CardTitle>Enhanced Form Validation</CardTitle>
            <CardDescription>
              Real-time validation with visual feedback and helpful suggestions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <Label htmlFor="name">Full Name</Label>
                <ValidatedInput
                  name="name"
                  value={fields.name || ''}
                  onChange={(value) => updateField('name', value, nameRules)}
                  validation={validations.name}
                  isDirty={isDirty.name}
                  placeholder="Enter your full name"
                  className="mt-1"
                />
              </div>

              {/* Email Field */}
              <div>
                <Label htmlFor="email">Email Address</Label>
                <ValidatedInput
                  name="email"
                  type="email"
                  value={fields.email || ''}
                  onChange={(value) => updateField('email', value, emailRules)}
                  validation={validations.email}
                  isDirty={isDirty.email}
                  placeholder="your.email@example.com"
                  className="mt-1"
                />
              </div>

              {/* Password Field */}
              <div>
                <Label htmlFor="password">Password</Label>
                <ValidatedInput
                  name="password"
                  type="password"
                  value={fields.password || ''}
                  onChange={(value) => updateField('password', value, passwordRules)}
                  validation={validations.password}
                  isDirty={isDirty.password}
                  placeholder="Create a strong password"
                  className="mt-1"
                />
                
                {/* Password Strength Meter */}
                {fields.password && (
                  <div className="mt-3">
                    <PasswordStrengthMeter password={fields.password} />
                  </div>
                )}
              </div>

              {/* Description Field */}
              <div>
                <Label htmlFor="description">Description</Label>
                <ValidatedTextarea
                  name="description"
                  value={fields.description || ''}
                  onChange={(value) => updateField('description', value, descriptionRules)}
                  validation={validations.description}
                  isDirty={isDirty.description}
                  placeholder="Tell us about yourself..."
                  maxLength={200}
                  showCharCount={true}
                  className="mt-1"
                />
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button type="submit" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Submit Form
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Advanced Components */}
        <div className="space-y-6">
          {/* Cost Estimator */}
          <CostEstimator selections={selections} />
          
          {/* Time Estimator */}
          <TimeEstimator selections={selections} />
          
          {/* Impact Indicator */}
          <ImpactIndicator changes={changes} />
          
          {/* Form Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Form Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {['name', 'email', 'password', 'description'].map((field) => {
                  const validation = validations[field];
                  const dirty = isDirty[field];
                  
                  return (
                    <div key={field} className="flex items-center justify-between">
                      <span className="text-sm capitalize">{field}</span>
                      <div className="flex items-center gap-2">
                        {dirty ? (
                          validation?.isValid ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-[#DC2626]" />
                          )
                        ) : (
                          <div className="h-4 w-4 rounded-full bg-muted" />
                        )}
                        <span className="text-xs text-muted-foreground">
                          {dirty ? (validation?.isValid ? 'Valid' : 'Invalid') : 'Untouched'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}