import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { Slider } from '../ui/slider';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';
import { 
  User, 
  Key, 
  Bell, 
  Shield, 
  Palette, 
  Download, 
  Upload,
  Trash2,
  Eye,
  EyeOff,
  Copy,
  Check,
  AlertTriangle,
  Save,
  Target,
  Zap,
  DollarSign,
  Wrench,
  Activity,
  BarChart3,
  Settings as SettingsIcon,
  Brain,
  Filter,
  AlertCircle,
  Info,
  HelpCircle,
  RotateCcw,
  Gauge,
  TrendingUp,
  Code,
  Keyboard,
  Bug,
  Globe,
  Monitor,
  FileText,
  Sliders,
  GraduationCap,
  Users,
  Sparkles
} from 'lucide-react';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';

const apiKeys = [
  {
    id: 'openai-1',
    provider: 'OpenAI',
    name: 'Production Key',
    key: 'sk-...abc123',
    status: 'active',
    lastUsed: '2 hours ago',
    usage: 2847,
    limit: 10000
  },
  {
    id: 'anthropic-1',
    provider: 'Anthropic',
    name: 'Development Key',
    key: 'ant-...def456',
    status: 'active',
    lastUsed: '5 hours ago',
    usage: 1293,
    limit: 5000
  },
  {
    id: 'google-1',
    provider: 'Google',
    name: 'Test Key',
    key: 'goog-...ghi789',
    status: 'inactive',
    lastUsed: '2 days ago',
    usage: 156,
    limit: 1000
  }
];

interface SettingsProps {
  onRestartOnboarding?: () => void;
}

export function Settings({ onRestartOnboarding }: SettingsProps = {}) {
  const [activeTab, setActiveTab] = useState('profile');
  const [showApiKeys, setShowApiKeys] = useState<{[key: string]: boolean}>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [profile, setProfile] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex@company.com',
    company: 'AI Research Corp',
    role: 'ML Engineer',
    bio: 'Passionate about AI model evaluation and benchmarking.'
  });
  const [preferences, setPreferences] = useState({
    theme: 'system',
    language: 'en',
    timezone: 'UTC-8',
    notifications: {
      email: true,
      push: true,
      evaluationComplete: true,
      systemUpdates: false,
      marketing: false
    },
    privacy: {
      shareUsageData: true,
      publicProfile: false,
      showActivity: true
    }
  });

  // 6D Analysis Preferences
  const [sixDPreferences, setSixDPreferences] = useState({
    weights: {
      correctness: [85],
      security: [80],
      performance: [75],
      maintainability: [70],
      cost: [60],
      scalability: [65]
    },
    preset: 'balanced'
  });

  // Reality Check Settings
  const [realityCheckSettings, setRealityCheckSettings] = useState({
    honestyLevel: 'balanced',
    showDisclaimers: 'always',
    benchmarkTrustLevel: [75]
  });

  // Pattern Detection Settings
  const [patternSettings, setPatternSettings] = useState({
    autoDetect: true,
    minimumFrequency: [5],
    severityLevels: ['high', 'critical'],
    monitoredCategories: ['security', 'performance', 'maintainability']
  });

  // Cost Management Settings
  const [costSettings, setCostSettings] = useState({
    monthlyBudget: '500',
    alertThresholds: {
      threshold50: true,
      threshold80: true,
      threshold90: true
    },
    preferredModels: ['gemini-pro', 'gpt-3.5-turbo'],
    autoSwitch: true
  });

  // Developer Options
  const [developerSettings, setDeveloperSettings] = useState({
    apiEndpoint: 'https://api.eval-platform.com/v1',
    exportFormat: 'json',
    keyboardShortcuts: {
      quickAnalysis: 'Ctrl+Shift+A',
      commandPalette: 'Ctrl+K',
      exportResults: 'Ctrl+E',
      newEvaluation: 'Ctrl+N'
    },
    debugMode: false
  });

  const toggleApiKeyVisibility = (keyId: string) => {
    setShowApiKeys(prev => ({ ...prev, [keyId]: !prev[keyId] }));
  };

  const copyToClipboard = (text: string, keyId: string) => {
    navigator.clipboard.writeText(text);
    setCopied(keyId);
    setTimeout(() => setCopied(null), 2000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20">Inactive</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="overflow-x-auto">
          <TabsList className="grid w-full min-w-max grid-cols-11 lg:grid-cols-11">
            <TabsTrigger value="profile" className="gap-2 text-xs px-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="6d-preferences" className="gap-2 text-xs px-2">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">6D Prefs</span>
            </TabsTrigger>
            <TabsTrigger value="reality-check" className="gap-2 text-xs px-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Reality</span>
            </TabsTrigger>
            <TabsTrigger value="patterns" className="gap-2 text-xs px-2">
              <Brain className="h-4 w-4" />
              <span className="hidden sm:inline">Patterns</span>
            </TabsTrigger>
            <TabsTrigger value="cost-mgmt" className="gap-2 text-xs px-2">
              <DollarSign className="h-4 w-4" />
              <span className="hidden sm:inline">Cost</span>
            </TabsTrigger>
            <TabsTrigger value="developer" className="gap-2 text-xs px-2">
              <Code className="h-4 w-4" />
              <span className="hidden sm:inline">Developer</span>
            </TabsTrigger>
            <TabsTrigger value="api-keys" className="gap-2 text-xs px-2">
              <Key className="h-4 w-4" />
              <span className="hidden sm:inline">API Keys</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2 text-xs px-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="privacy" className="gap-2 text-xs px-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Privacy</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2 text-xs px-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="help" className="gap-2 text-xs px-2">
              <GraduationCap className="h-4 w-4" />
              <span className="hidden sm:inline">Help</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Update your personal information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={profile.company}
                    onChange={(e) => setProfile({...profile, company: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    value={profile.role}
                    onChange={(e) => setProfile({...profile, role: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  rows={3}
                />
              </div>

              <Button className="gap-2" onClick={() => console.log('Saving profile changes:', profile)}>
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Security</CardTitle>
              <CardDescription>
                Manage your account security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Password</h4>
                  <p className="text-sm text-muted-foreground">
                    Last changed 3 months ago
                  </p>
                </div>
                <Button variant="outline" onClick={() => console.log('Opening change password modal')}>Change Password</Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Two-Factor Authentication</h4>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <Button variant="outline" onClick={() => console.log('Opening 2FA setup modal')}>Enable 2FA</Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Active Sessions</h4>
                  <p className="text-sm text-muted-foreground">
                    Manage devices that are signed in to your account
                  </p>
                </div>
                <Button variant="outline" onClick={() => console.log('Opening active sessions management')}>Manage Sessions</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="6d-preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                6D Analysis Preferences
              </CardTitle>
              <CardDescription>
                Configure dimension weights and analysis presets for optimal evaluations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Preset Configurations */}
              <div className="space-y-4">
                <Label>Analysis Presets</Label>
                <RadioGroup 
                  value={sixDPreferences.preset} 
                  onValueChange={(value) => setSixDPreferences({...sixDPreferences, preset: value})}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="balanced" id="balanced" />
                    <div>
                      <Label htmlFor="balanced" className="font-medium">Balanced</Label>
                      <p className="text-sm text-muted-foreground">Equal weight across all dimensions</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="security-first" id="security-first" />
                    <div>
                      <Label htmlFor="security-first" className="font-medium">Security-First</Label>
                      <p className="text-sm text-muted-foreground">Prioritizes security and correctness</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="cost-optimized" id="cost-optimized" />
                    <div>
                      <Label htmlFor="cost-optimized" className="font-medium">Cost-Optimized</Label>
                      <p className="text-sm text-muted-foreground">Emphasizes cost efficiency and performance</p>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* Dimension Weights */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label>Dimension Weights</Label>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSixDPreferences({
                      ...sixDPreferences,
                      weights: {
                        correctness: [85],
                        security: [80],
                        performance: [75],
                        maintainability: [70],
                        cost: [60],
                        scalability: [65]
                      }
                    })}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset to Defaults
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { key: 'correctness', label: 'Correctness', icon: Target, color: 'text-blue-600' },
                    { key: 'security', label: 'Security', icon: Shield, color: 'text-red-600' },
                    { key: 'performance', label: 'Performance', icon: Zap, color: 'text-green-600' },
                    { key: 'maintainability', label: 'Maintainability', icon: Wrench, color: 'text-purple-600' },
                    { key: 'cost', label: 'Cost Efficiency', icon: DollarSign, color: 'text-orange-600' },
                    { key: 'scalability', label: 'Scalability', icon: Activity, color: 'text-cyan-600' }
                  ].map((dimension) => (
                    <div key={dimension.key} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <dimension.icon className={`h-4 w-4 ${dimension.color}`} />
                          <Label>{dimension.label}</Label>
                        </div>
                        <span className="text-sm font-medium">
                          {sixDPreferences.weights[dimension.key as keyof typeof sixDPreferences.weights][0]}%
                        </span>
                      </div>
                      <Slider
                        value={sixDPreferences.weights[dimension.key as keyof typeof sixDPreferences.weights]}
                        onValueChange={(value) => setSixDPreferences({
                          ...sixDPreferences,
                          weights: {
                            ...sixDPreferences.weights,
                            [dimension.key]: value
                          }
                        })}
                        min={0}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Higher weights give more importance to that dimension in overall scoring. Balanced weights are recommended for general use.
                </AlertDescription>
              </Alert>

              <Button className="gap-2" onClick={() => console.log('Saving 6D preferences:', sixDPreferences)}>
                <Save className="h-4 w-4" />
                Save 6D Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reality-check" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Reality Check Settings
              </CardTitle>
              <CardDescription>
                Configure how realistic and conservative your analysis results should be
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Honesty Level */}
              <div className="space-y-4">
                <Label>Honesty Level</Label>
                <RadioGroup 
                  value={realityCheckSettings.honestyLevel} 
                  onValueChange={(value) => setRealityCheckSettings({...realityCheckSettings, honestyLevel: value})}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="conservative" id="conservative" />
                    <div>
                      <Label htmlFor="conservative" className="font-medium">Conservative</Label>
                      <p className="text-sm text-muted-foreground">Lower confidence, more cautious results</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="balanced" id="balanced-reality" />
                    <div>
                      <Label htmlFor="balanced-reality" className="font-medium">Balanced</Label>
                      <p className="text-sm text-muted-foreground">Standard confidence and reporting</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="optimistic" id="optimistic" />
                    <div>
                      <Label htmlFor="optimistic" className="font-medium">Optimistic</Label>
                      <p className="text-sm text-muted-foreground">Higher confidence, more positive framing</p>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* Show Disclaimers */}
              <div className="space-y-4">
                <Label>Show Disclaimers</Label>
                <RadioGroup 
                  value={realityCheckSettings.showDisclaimers} 
                  onValueChange={(value) => setRealityCheckSettings({...realityCheckSettings, showDisclaimers: value})}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="always" id="always" />
                    <Label htmlFor="always">Always - Show disclaimers on all results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hover" id="hover" />
                    <Label htmlFor="hover">On Hover - Show disclaimers when hovering over results</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="never" id="never" />
                    <Label htmlFor="never">Never - Hide disclaimers (not recommended)</Label>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              {/* Benchmark Trust Level */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Benchmark Trust Level</Label>
                  <span className="text-sm font-medium">{realityCheckSettings.benchmarkTrustLevel[0]}%</span>
                </div>
                <Slider
                  value={realityCheckSettings.benchmarkTrustLevel}
                  onValueChange={(value) => setRealityCheckSettings({...realityCheckSettings, benchmarkTrustLevel: value})}
                  min={0}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground">
                  How much to trust benchmark results vs. real-world performance. Lower values apply more skepticism to benchmark scores.
                </p>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Conservative settings provide more realistic expectations but may underestimate actual performance. Adjust based on your risk tolerance.
                </AlertDescription>
              </Alert>

              <Button className="gap-2" onClick={() => console.log('Saving reality check settings:', realityCheckSettings)}>
                <Save className="h-4 w-4" />
                Save Reality Check Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Pattern Detection Settings
              </CardTitle>
              <CardDescription>
                Configure automatic pattern detection and monitoring preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Auto-detect Patterns */}
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-detect">Auto-detect Patterns</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically identify and highlight code patterns during analysis
                  </p>
                </div>
                <Switch
                  id="auto-detect"
                  checked={patternSettings.autoDetect}
                  onCheckedChange={(checked) => setPatternSettings({...patternSettings, autoDetect: checked})}
                />
              </div>

              <Separator />

              {/* Minimum Frequency Threshold */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Minimum Frequency Threshold</Label>
                  <span className="text-sm font-medium">{patternSettings.minimumFrequency[0]} occurrences</span>
                </div>
                <Slider
                  value={patternSettings.minimumFrequency}
                  onValueChange={(value) => setPatternSettings({...patternSettings, minimumFrequency: value})}
                  min={1}
                  max={20}
                  step={1}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground">
                  Minimum number of occurrences before a pattern is considered significant
                </p>
              </div>

              <Separator />

              {/* Severity Levels to Highlight */}
              <div className="space-y-4">
                <Label>Severity Levels to Highlight</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { id: 'info', label: 'Info', color: 'text-blue-600' },
                    { id: 'low', label: 'Low', color: 'text-green-600' },
                    { id: 'medium', label: 'Medium', color: 'text-orange-600' },
                    { id: 'high', label: 'High', color: 'text-red-600' },
                    { id: 'critical', label: 'Critical', color: 'text-red-800' }
                  ].map((severity) => (
                    <div key={severity.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={severity.id}
                        checked={patternSettings.severityLevels.includes(severity.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setPatternSettings({
                              ...patternSettings,
                              severityLevels: [...patternSettings.severityLevels, severity.id]
                            });
                          } else {
                            setPatternSettings({
                              ...patternSettings,
                              severityLevels: patternSettings.severityLevels.filter(s => s !== severity.id)
                            });
                          }
                        }}
                      />
                      <Label htmlFor={severity.id} className={severity.color}>{severity.label}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Categories to Monitor */}
              <div className="space-y-4">
                <Label>Categories to Monitor</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'security', label: 'Security Patterns', icon: Shield },
                    { id: 'performance', label: 'Performance Patterns', icon: Zap },
                    { id: 'maintainability', label: 'Maintainability Patterns', icon: Wrench },
                    { id: 'correctness', label: 'Correctness Patterns', icon: Target },
                    { id: 'scalability', label: 'Scalability Patterns', icon: Activity },
                    { id: 'cost', label: 'Cost Impact Patterns', icon: DollarSign },
                    { id: 'antipatterns', label: 'Anti-patterns', icon: AlertTriangle },
                    { id: 'bestpractices', label: 'Best Practices', icon: Check },
                    { id: 'complexity', label: 'Complexity Patterns', icon: Brain }
                  ].map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={patternSettings.monitoredCategories.includes(category.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setPatternSettings({
                              ...patternSettings,
                              monitoredCategories: [...patternSettings.monitoredCategories, category.id]
                            });
                          } else {
                            setPatternSettings({
                              ...patternSettings,
                              monitoredCategories: patternSettings.monitoredCategories.filter(c => c !== category.id)
                            });
                          }
                        }}
                      />
                      <Label htmlFor={category.id} className="flex items-center gap-2">
                        <category.icon className="h-4 w-4" />
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Pattern Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cost-mgmt" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Cost Management
              </CardTitle>
              <CardDescription>
                Set budget limits, alerts, and cost optimization preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Monthly Budget Limit */}
              <div className="space-y-2">
                <Label htmlFor="monthly-budget">Monthly Budget Limit</Label>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">$</span>
                  <Input
                    id="monthly-budget"
                    type="number"
                    value={costSettings.monthlyBudget}
                    onChange={(e) => setCostSettings({...costSettings, monthlyBudget: e.target.value})}
                    className="w-32"
                  />
                  <span className="text-muted-foreground">per month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Set your maximum monthly spending limit for AI model evaluations
                </p>
              </div>

              <Separator />

              {/* Alert Thresholds */}
              <div className="space-y-4">
                <Label>Alert Thresholds</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="threshold-50"
                        checked={costSettings.alertThresholds.threshold50}
                        onCheckedChange={(checked) => setCostSettings({
                          ...costSettings,
                          alertThresholds: {...costSettings.alertThresholds, threshold50: checked}
                        })}
                      />
                      <Label htmlFor="threshold-50">50% of budget reached</Label>
                    </div>
                    <Badge variant="outline" className="text-orange-600">Early Warning</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="threshold-80"
                        checked={costSettings.alertThresholds.threshold80}
                        onCheckedChange={(checked) => setCostSettings({
                          ...costSettings,
                          alertThresholds: {...costSettings.alertThresholds, threshold80: checked}
                        })}
                      />
                      <Label htmlFor="threshold-80">80% of budget reached</Label>
                    </div>
                    <Badge variant="outline" className="text-red-600">High Usage</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="threshold-90"
                        checked={costSettings.alertThresholds.threshold90}
                        onCheckedChange={(checked) => setCostSettings({
                          ...costSettings,
                          alertThresholds: {...costSettings.alertThresholds, threshold90: checked}
                        })}
                      />
                      <Label htmlFor="threshold-90">90% of budget reached</Label>
                    </div>
                    <Badge variant="outline" className="text-red-800">Critical</Badge>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Preferred Models for Cost Saving */}
              <div className="space-y-4">
                <Label>Preferred Models for Cost Saving</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo', cost: '$0.002/1K' },
                    { id: 'gemini-pro', label: 'Gemini Pro', cost: '$0.0005/1K' },
                    { id: 'claude-3-haiku', label: 'Claude-3 Haiku', cost: '$0.0008/1K' },
                    { id: 'gpt-4-turbo', label: 'GPT-4 Turbo', cost: '$0.01/1K' }
                  ].map((model) => (
                    <div key={model.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={model.id}
                        checked={costSettings.preferredModels.includes(model.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setCostSettings({
                              ...costSettings,
                              preferredModels: [...costSettings.preferredModels, model.id]
                            });
                          } else {
                            setCostSettings({
                              ...costSettings,
                              preferredModels: costSettings.preferredModels.filter(m => m !== model.id)
                            });
                          }
                        }}
                      />
                      <Label htmlFor={model.id} className="flex-1">{model.label}</Label>
                      <span className="text-sm text-muted-foreground">{model.cost}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Auto-switch when over budget */}
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-switch">Auto-switch when over budget</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically use cost-effective models when approaching budget limits
                  </p>
                </div>
                <Switch
                  id="auto-switch"
                  checked={costSettings.autoSwitch}
                  onCheckedChange={(checked) => setCostSettings({...costSettings, autoSwitch: checked})}
                />
              </div>

              <Alert>
                <DollarSign className="h-4 w-4" />
                <AlertDescription>
                  Current month usage: $127.50 / ${costSettings.monthlyBudget} (25.5% of budget)
                </AlertDescription>
              </Alert>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Cost Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="developer" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Developer Options
              </CardTitle>
              <CardDescription>
                Advanced settings for developers and power users
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* API Endpoint Configuration */}
              <div className="space-y-2">
                <Label htmlFor="api-endpoint">API Endpoint</Label>
                <Input
                  id="api-endpoint"
                  value={developerSettings.apiEndpoint}
                  onChange={(e) => setDeveloperSettings({...developerSettings, apiEndpoint: e.target.value})}
                  placeholder="https://api.eval-platform.com/v1"
                />
                <p className="text-sm text-muted-foreground">
                  Custom API endpoint for advanced integrations
                </p>
              </div>

              <Separator />

              {/* Export Format Preferences */}
              <div className="space-y-2">
                <Label>Export Format Preferences</Label>
                <Select 
                  value={developerSettings.exportFormat} 
                  onValueChange={(value) => setDeveloperSettings({...developerSettings, exportFormat: value})}
                >
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="yaml">YAML</SelectItem>
                    <SelectItem value="xml">XML</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Keyboard Shortcut Customization */}
              <div className="space-y-4">
                <Label>Keyboard Shortcuts</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'quickAnalysis', label: 'Quick Analysis', current: developerSettings.keyboardShortcuts.quickAnalysis },
                    { key: 'commandPalette', label: 'Command Palette', current: developerSettings.keyboardShortcuts.commandPalette },
                    { key: 'exportResults', label: 'Export Results', current: developerSettings.keyboardShortcuts.exportResults },
                    { key: 'newEvaluation', label: 'New Evaluation', current: developerSettings.keyboardShortcuts.newEvaluation }
                  ].map((shortcut) => (
                    <div key={shortcut.key} className="space-y-2">
                      <Label>{shortcut.label}</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          value={shortcut.current}
                          onChange={(e) => setDeveloperSettings({
                            ...developerSettings,
                            keyboardShortcuts: {
                              ...developerSettings.keyboardShortcuts,
                              [shortcut.key]: e.target.value
                            }
                          })}
                          className="font-mono text-sm"
                        />
                        <Button variant="outline" size="sm">
                          <Keyboard className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Debug Mode */}
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="debug-mode">Debug Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable detailed logging and debug information
                  </p>
                </div>
                <Switch
                  id="debug-mode"
                  checked={developerSettings.debugMode}
                  onCheckedChange={(checked) => setDeveloperSettings({...developerSettings, debugMode: checked})}
                />
              </div>

              <Alert>
                <Bug className="h-4 w-4" />
                <AlertDescription>
                  Debug mode may impact performance and should only be enabled when troubleshooting issues.
                </AlertDescription>
              </Alert>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Developer Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api-keys" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>
                    Manage your API keys for different AI providers
                  </CardDescription>
                </div>
                <Button className="gap-2">
                  <Key className="h-4 w-4" />
                  Add API Key
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiKeys.map((apiKey) => (
                  <Card key={apiKey.id} className="border-l-4 border-l-primary/20">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{apiKey.provider}</h4>
                            {getStatusBadge(apiKey.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">{apiKey.name}</p>
                          <div className="flex items-center gap-2">
                            <code className="text-sm bg-muted px-2 py-1 rounded">
                              {showApiKeys[apiKey.id] ? apiKey.key : '••••••••••••••••'}
                            </code>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => toggleApiKeyVisibility(apiKey.id)}
                            >
                              {showApiKeys[apiKey.id] ? 
                                <EyeOff className="h-3 w-3" /> : 
                                <Eye className="h-3 w-3" />
                              }
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => copyToClipboard(apiKey.key, apiKey.id)}
                            >
                              {copied === apiKey.id ? 
                                <Check className="h-3 w-3 text-green-600" /> : 
                                <Copy className="h-3 w-3" />
                              }
                            </Button>
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <p className="text-sm text-muted-foreground">
                            Last used: {apiKey.lastUsed}
                          </p>
                          <div className="text-sm">
                            <span className="font-medium">{apiKey.usage.toLocaleString()}</span>
                            <span className="text-muted-foreground"> / {apiKey.limit.toLocaleString()}</span>
                          </div>
                          <div className="w-32 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${(apiKey.usage / apiKey.limit) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Test Connection</Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Alert className="mt-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Keep your API keys secure and never share them publicly. If you suspect a key has been compromised, revoke it immediately.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose how you want to be notified about platform activities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Delivery Methods</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications via email
                      </p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={preferences.notifications.email}
                      onCheckedChange={(checked) => 
                        setPreferences({
                          ...preferences, 
                          notifications: {...preferences.notifications, email: checked}
                        })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-notifications">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive browser push notifications
                      </p>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={preferences.notifications.push}
                      onCheckedChange={(checked) => 
                        setPreferences({
                          ...preferences, 
                          notifications: {...preferences.notifications, push: checked}
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Notification Types</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="evaluation-complete">Evaluation Complete</Label>
                      <p className="text-sm text-muted-foreground">
                        When evaluations finish running
                      </p>
                    </div>
                    <Switch
                      id="evaluation-complete"
                      checked={preferences.notifications.evaluationComplete}
                      onCheckedChange={(checked) => 
                        setPreferences({
                          ...preferences, 
                          notifications: {...preferences.notifications, evaluationComplete: checked}
                        })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="system-updates">System Updates</Label>
                      <p className="text-sm text-muted-foreground">
                        Platform updates and maintenance notices
                      </p>
                    </div>
                    <Switch
                      id="system-updates"
                      checked={preferences.notifications.systemUpdates}
                      onCheckedChange={(checked) => 
                        setPreferences({
                          ...preferences, 
                          notifications: {...preferences.notifications, systemUpdates: checked}
                        })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="marketing">Marketing & Tips</Label>
                      <p className="text-sm text-muted-foreground">
                        Product updates and helpful tips
                      </p>
                    </div>
                    <Switch
                      id="marketing"
                      checked={preferences.notifications.marketing}
                      onCheckedChange={(checked) => 
                        setPreferences({
                          ...preferences, 
                          notifications: {...preferences.notifications, marketing: checked}
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>
                Control your data privacy and visibility settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="share-usage">Share Usage Data</Label>
                    <p className="text-sm text-muted-foreground">
                      Help improve the platform by sharing anonymous usage data
                    </p>
                  </div>
                  <Switch
                    id="share-usage"
                    checked={preferences.privacy.shareUsageData}
                    onCheckedChange={(checked) => 
                      setPreferences({
                        ...preferences, 
                        privacy: {...preferences.privacy, shareUsageData: checked}
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="public-profile">Public Profile</Label>
                    <p className="text-sm text-muted-foreground">
                      Make your profile visible to other users
                    </p>
                  </div>
                  <Switch
                    id="public-profile"
                    checked={preferences.privacy.publicProfile}
                    onCheckedChange={(checked) => 
                      setPreferences({
                        ...preferences, 
                        privacy: {...preferences.privacy, publicProfile: checked}
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-activity">Show Activity</Label>
                    <p className="text-sm text-muted-foreground">
                      Display your recent evaluation activity
                    </p>
                  </div>
                  <Switch
                    id="show-activity"
                    checked={preferences.privacy.showActivity}
                    onCheckedChange={(checked) => 
                      setPreferences({
                        ...preferences, 
                        privacy: {...preferences.privacy, showActivity: checked}
                      })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Data Management</h4>
                <div className="flex items-center gap-4">
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export Data
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Upload className="h-4 w-4" />
                    Import Data
                  </Button>
                  <Button variant="destructive" className="gap-2">
                    <Trash2 className="h-4 w-4" />
                    Delete Account
                  </Button>
                </div>
              </div>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>
                Customize the look and feel of your workspace
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Theme</Label>
                  <Select 
                    value={preferences.theme} 
                    onValueChange={(value) => setPreferences({...preferences, theme: value})}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred color scheme
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select 
                    value={preferences.language} 
                    onValueChange={(value) => setPreferences({...preferences, language: value})}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select 
                    value={preferences.timezone} 
                    onValueChange={(value) => setPreferences({...preferences, timezone: value})}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                      <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                      <SelectItem value="UTC+0">UTC</SelectItem>
                      <SelectItem value="UTC+1">Central European Time (UTC+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="help" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Help & Onboarding
              </CardTitle>
              <CardDescription>
                Get help with the platform and retake the onboarding tour
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Platform Tour */}
              <div className="space-y-4">
                <h4 className="font-medium">Platform Tour</h4>
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium mb-2">Take the Onboarding Tour Again</h5>
                      <p className="text-sm text-muted-foreground mb-4">
                        Refresh your knowledge of the 6D Intelligence Platform with our interactive tour. 
                        Perfect for exploring new features or sharing with team members.
                      </p>
                      <Button 
                        onClick={onRestartOnboarding}
                        className="gap-2"
                        disabled={!onRestartOnboarding}
                      >
                        <RotateCcw className="h-4 w-4" />
                        Start Tour
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Quick Help */}
              <div className="space-y-4">
                <h4 className="font-medium">Quick Help</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <h5 className="font-medium">6D Analysis</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Understand how we evaluate AI across six dimensions: Correctness, Security, Performance, Maintainability, Cost, and Scalability.
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-orange-600" />
                      <h5 className="font-medium">Reality Check</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Our unique feature that shows honest assessments versus marketing claims, revealing true AI performance.
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-purple-600" />
                      <h5 className="font-medium">Pattern Intelligence</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Discover recurring patterns and insights across your codebase with AI-powered analysis.
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                      <Keyboard className="h-4 w-4 text-green-600" />
                      <h5 className="font-medium">Keyboard Shortcuts</h5>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Use ⌘K (Ctrl+K) to open the command palette and navigate quickly throughout the platform.
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Support Resources */}
              <div className="space-y-4">
                <h4 className="font-medium">Support Resources</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="font-medium">Documentation</p>
                        <p className="text-sm text-muted-foreground">Complete platform documentation</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Docs
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <HelpCircle className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="font-medium">FAQs</p>
                        <p className="text-sm text-muted-foreground">Frequently asked questions</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View FAQs
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 text-purple-600" />
                      <div>
                        <p className="font-medium">Community</p>
                        <p className="text-sm text-muted-foreground">Join our community discussions</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Join Community
                    </Button>
                  </div>
                </div>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Need more help?</strong> Contact our support team at support@6dintelligence.com or use the chat widget in the bottom right corner.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Export as default for lazy loading
export default Settings;