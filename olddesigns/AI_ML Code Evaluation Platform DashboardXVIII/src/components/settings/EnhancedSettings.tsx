import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { 
  useFormValidation, 
  ValidatedInput, 
  ValidationRule,
  PasswordStrengthMeter,
  ImpactIndicator
} from '../common/FormValidation';
import { 
  User, 
  Key, 
  Bell, 
  Shield, 
  Eye,
  EyeOff,
  Copy,
  Check,
  AlertTriangle,
  Save,
  DollarSign,
  Settings as SettingsIcon,
  Info,
  RotateCcw,
  Monitor,
  Sliders,
  AlertCircle,
  Zap
} from 'lucide-react';
import { cn } from '../ui/utils';

interface SettingsProps {
  onRestartOnboarding: () => void;
}

export function EnhancedSettings({ onRestartOnboarding }: SettingsProps) {
  const { fields, validations, isDirty, updateField, resetValidation } = useFormValidation();
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [changes, setChanges] = useState<Record<string, any>>({});
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Form validation rules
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
        
        if (strength < 2) {
          return { isValid: false, level: 'error' as const, message: 'Password is too weak' };
        } else if (strength < 4) {
          return { isValid: false, level: 'warning' as const, message: 'Password could be stronger' };
        }
        
        return { isValid: true, level: 'success' as const, message: 'Strong password!' };
      },
      level: 'warning',
      message: 'Password should include uppercase, lowercase, numbers, and special characters'
    }
  ];

  const budgetRules: ValidationRule[] = [
    { type: 'required', message: 'Budget limit is required' },
    {
      type: 'custom',
      value: (value: number) => {
        if (value < 10) {
          return { isValid: false, level: 'warning' as const, message: 'Very low budget may limit functionality' };
        } else if (value > 1000) {
          return { isValid: false, level: 'warning' as const, message: 'High budget - consider setting alerts' };
        }
        return { isValid: true, level: 'success' as const, message: 'Good budget range' };
      },
      level: 'warning',
      message: 'Consider budget implications'
    }
  ];

  // Track changes for impact calculation
  useEffect(() => {
    const currentBudget = fields.budgetLimit || 200;
    const originalBudget = 200; // Assume this comes from saved settings
    
    if (currentBudget !== originalBudget) {
      const savings = originalBudget - currentBudget;
      setChanges({
        'Budget Limit': {
          old: originalBudget,
          new: currentBudget,
          impact: savings > 0 
            ? 'Reduce monthly costs and limit model usage'
            : 'Allow higher usage but increase costs',
          savings: savings > 0 ? savings : undefined
        }
      });
    } else {
      setChanges({});
    }
  }, [fields.budgetLimit]);

  const togglePasswordVisibility = (field: string) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Show success notification
  };

  const handleSave = async () => {
    try {
      // Simulate save
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLastSaved(new Date());
      resetValidation();
      console.log('Settings saved successfully');
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and application preferences
          </p>
        </div>
        
        {Object.keys(changes).length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </motion.div>
        )}
      </div>

      {/* Last Saved Indicator */}
      <AnimatePresence>
        {lastSaved && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-950/20 px-3 py-2 rounded-lg"
          >
            <Check className="h-4 w-4" />
            <span>Settings saved at {lastSaved.toLocaleTimeString()}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="account" className="gap-2">
            <User className="h-4 w-4" />
            Account
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="api-keys" className="gap-2">
            <Key className="h-4 w-4" />
            API Keys
          </TabsTrigger>
          <TabsTrigger value="budget" className="gap-2">
            <DollarSign className="h-4 w-4" />
            Budget
          </TabsTrigger>
          <TabsTrigger value="preferences" className="gap-2">
            <SettingsIcon className="h-4 w-4" />
            Preferences
          </TabsTrigger>
        </TabsList>

        {/* Account Settings */}
        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Update your personal information and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <ValidatedInput
                    name="fullName"
                    value={fields.fullName || 'Alex Johnson'}
                    onChange={(value) => updateField('fullName', value)}
                    validation={validations.fullName}
                    isDirty={isDirty.fullName}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label>Email Address</Label>
                  <ValidatedInput
                    name="email"
                    type="email"
                    value={fields.email || 'alex@company.com'}
                    onChange={(value) => updateField('email', value, emailRules)}
                    validation={validations.email}
                    isDirty={isDirty.email}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label>Organization</Label>
                <ValidatedInput
                  name="organization"
                  value={fields.organization || 'Tech Innovations Inc'}
                  onChange={(value) => updateField('organization', value)}
                  validation={validations.organization}
                  isDirty={isDirty.organization}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Role</Label>
                <Select value={fields.role || 'developer'} onValueChange={(value) => updateField('role', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="developer">Software Developer</SelectItem>
                    <SelectItem value="architect">Software Architect</SelectItem>
                    <SelectItem value="manager">Engineering Manager</SelectItem>
                    <SelectItem value="analyst">Data Analyst</SelectItem>
                    <SelectItem value="researcher">AI Researcher</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Password & Security</CardTitle>
              <CardDescription>Manage your password and security preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Current Password</Label>
                <div className="relative mt-1">
                  <ValidatedInput
                    name="currentPassword"
                    type={showPasswords.current ? 'text' : 'password'}
                    value={fields.currentPassword || ''}
                    onChange={(value) => updateField('currentPassword', value, passwordRules)}
                    validation={validations.currentPassword}
                    isDirty={isDirty.currentPassword}
                    placeholder="Enter current password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => togglePasswordVisibility('current')}
                  >
                    {showPasswords.current ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div>
                <Label>New Password</Label>
                <div className="relative mt-1">
                  <ValidatedInput
                    name="newPassword"
                    type={showPasswords.new ? 'text' : 'password'}
                    value={fields.newPassword || ''}
                    onChange={(value) => updateField('newPassword', value, passwordRules)}
                    validation={validations.newPassword}
                    isDirty={isDirty.newPassword}
                    placeholder="Enter new password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => togglePasswordVisibility('new')}
                  >
                    {showPasswords.new ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                
                {/* Password Strength Meter */}
                <AnimatePresence>
                  {fields.newPassword && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3"
                    >
                      <PasswordStrengthMeter password={fields.newPassword} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Security Options</h4>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-normal">Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-normal">Login Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified of new login attempts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Keys */}
        <TabsContent value="api-keys" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>API Keys</CardTitle>
              <CardDescription>Manage your API keys for different AI providers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: 'OpenAI', key: 'sk-proj-...', status: 'active' },
                { name: 'Anthropic', key: 'sk-ant-...', status: 'active' },
                { name: 'Google AI', key: '', status: 'not-configured' }
              ].map((provider, index) => (
                <div key={provider.name} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-3 h-3 rounded-full',
                      provider.status === 'active' ? 'bg-green-500' : 'bg-gray-300'
                    )} />
                    <div>
                      <p className="font-medium">{provider.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {provider.key || 'Not configured'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {provider.key && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(provider.key)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      {provider.key ? 'Update' : 'Configure'}
                    </Button>
                  </div>
                </div>
              ))}

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Info className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-900 dark:text-blue-100">
                    API Key Security
                  </span>
                </div>
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Your API keys are encrypted and stored securely. They are only used to make 
                  requests to AI providers on your behalf and are never shared with third parties.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Budget Settings */}
        <TabsContent value="budget" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Budget Controls</CardTitle>
                <CardDescription>Set spending limits and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Monthly Budget Limit</Label>
                  <div className="mt-2 space-y-3">
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="10"
                        max="1000"
                        step="10"
                        value={fields.budgetLimit || 200}
                        onChange={(e) => updateField('budgetLimit', Number(e.target.value), budgetRules)}
                        className="flex-1"
                      />
                      <div className="text-right min-w-[80px]">
                        <span className="text-lg font-semibold">${fields.budgetLimit || 200}</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>$10</span>
                      <span>$1000</span>
                    </div>

                    {/* Budget Input Alternative */}
                    <div>
                      <Label className="text-sm">Or enter exact amount:</Label>
                      <ValidatedInput
                        name="budgetExact"
                        type="number"
                        value={fields.budgetLimit?.toString() || '200'}
                        onChange={(value) => updateField('budgetLimit', Number(value), budgetRules)}
                        validation={validations.budgetLimit}
                        isDirty={isDirty.budgetLimit}
                        className="mt-1 max-w-32"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Alert Thresholds</h4>
                  
                  {[
                    { label: '50% of budget', value: 50 },
                    { label: '75% of budget', value: 75 },
                    { label: '90% of budget', value: 90 }
                  ].map((threshold) => (
                    <div key={threshold.value} className="flex items-center justify-between">
                      <Label className="font-normal">{threshold.label}</Label>
                      <Switch defaultChecked={threshold.value !== 50} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {/* Impact Indicator */}
              <AnimatePresence>
                {Object.keys(changes).length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                  >
                    <ImpactIndicator changes={changes} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Current Usage */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Current Month Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Spent</span>
                        <span className="text-sm font-medium">$67 / ${fields.budgetLimit || 200}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(67 / (fields.budgetLimit || 200)) * 100}%` }}
                          className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">This week</div>
                        <div className="font-medium">$18</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Avg. daily</div>
                        <div className="font-medium">$2.50</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Preferences */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Application Preferences</CardTitle>
              <CardDescription>Customize your experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-normal">Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Switch between light and dark themes
                    </p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-normal">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified about experiment results
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-normal">Auto-save Settings</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically save changes as you make them
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <Separator />

              <div>
                <Label>Default Analysis Depth</Label>
                <Select defaultValue="standard">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quick">Quick - Basic analysis only</SelectItem>
                    <SelectItem value="standard">Standard - Balanced depth</SelectItem>
                    <SelectItem value="deep">Deep - Comprehensive analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Reset Options</h4>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-normal">Restart Onboarding</Label>
                    <p className="text-sm text-muted-foreground">
                      Go through the welcome tutorial again
                    </p>
                  </div>
                  <Button variant="outline" onClick={onRestartOnboarding}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Restart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}