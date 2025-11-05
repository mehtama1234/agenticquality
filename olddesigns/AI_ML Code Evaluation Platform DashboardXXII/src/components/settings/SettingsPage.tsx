import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import {
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Save,
  RefreshCw,
  Key,
  Database,
  Zap
} from 'lucide-react';

/**
 * SettingsPage - Comprehensive application settings interface
 * 
 * This component provides settings management including:
 * - User preferences and account settings
 * - Notification and alert configurations
 * - Security and privacy controls
 * - Integration and API management
 */

interface UserSettings {
  name: string;
  email: string;
  timezone: string;
  language: string;
  theme: 'light' | 'dark' | 'auto';
  notifications: {
    email: boolean;
    push: boolean;
    digest: boolean;
  };
  privacy: {
    analytics: boolean;
    errorReporting: boolean;
    dataSharing: boolean;
  };
}

export function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    name: 'Alex Chen',
    email: 'alex.chen@company.com',
    timezone: 'UTC-8',
    language: 'en',
    theme: 'auto',
    notifications: {
      email: true,
      push: true,
      digest: false
    },
    privacy: {
      analytics: true,
      errorReporting: true,
      dataSharing: false
    }
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [selectedTab, setSelectedTab] = useState('account');

  const updateSetting = (path: string, value: any) => {
    const keys = path.split('.');
    const newSettings = { ...settings };
    let current: any = newSettings;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setSettings(newSettings);
    setHasChanges(true);
  };

  const saveSettings = () => {
    console.log('Saving settings:', settings);
    setHasChanges(false);
    // Here you would typically call an API to save settings
  };

  const resetSettings = () => {
    setSettings({
      name: 'Alex Chen',
      email: 'alex.chen@company.com',
      timezone: 'UTC-8',
      language: 'en',
      theme: 'auto',
      notifications: {
        email: true,
        push: true,
        digest: false
      },
      privacy: {
        analytics: true,
        errorReporting: true,
        dataSharing: false
      }
    });
    setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-[#1A1A1A]">Settings</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Manage your account preferences and application settings
          </p>
        </div>
        <div className="flex items-center gap-3">
          {hasChanges && (
            <Badge variant="outline" className="text-[#F59E0B] border-[#F59E0B]">
              Unsaved Changes
            </Badge>
          )}
          <Button variant="outline" onClick={resetSettings} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Reset
          </Button>
          <Button 
            onClick={saveSettings}
            disabled={!hasChanges}
            className="gap-2 bg-[#0066CC] text-white"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-6">
          {/* Profile Settings */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Information
              </CardTitle>
              <CardDescription>
                Update your account details and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input
                    value={settings.name}
                    onChange={(e) => updateSetting('name', e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    value={settings.email}
                    onChange={(e) => updateSetting('email', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select value={settings.timezone} onValueChange={(value) => updateSetting('timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                      <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                      <SelectItem value="UTC+0">Greenwich Mean Time (UTC+0)</SelectItem>
                      <SelectItem value="UTC+1">Central European Time (UTC+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={settings.language} onValueChange={(value) => updateSetting('language', value)}>
                    <SelectTrigger>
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
              </div>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance
              </CardTitle>
              <CardDescription>
                Customize the look and feel of the application
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Theme</Label>
                  <Select value={settings.theme} onValueChange={(value: any) => updateSetting('theme', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto (System)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Configure how and when you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">Email Notifications</div>
                    <div className="text-xs text-[#6B7280]">Receive important updates via email</div>
                  </div>
                  <Switch
                    checked={settings.notifications.email}
                    onCheckedChange={(checked) => updateSetting('notifications.email', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">Push Notifications</div>
                    <div className="text-xs text-[#6B7280]">Real-time alerts in your browser</div>
                  </div>
                  <Switch
                    checked={settings.notifications.push}
                    onCheckedChange={(checked) => updateSetting('notifications.push', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">Weekly Digest</div>
                    <div className="text-xs text-[#6B7280]">Summary of your activity and insights</div>
                  </div>
                  <Switch
                    checked={settings.notifications.digest}
                    onCheckedChange={(checked) => updateSetting('notifications.digest', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Data
              </CardTitle>
              <CardDescription>
                Control how your data is used and shared
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">Analytics Data</div>
                    <div className="text-xs text-[#6B7280]">Help improve the app with usage analytics</div>
                  </div>
                  <Switch
                    checked={settings.privacy.analytics}
                    onCheckedChange={(checked) => updateSetting('privacy.analytics', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">Error Reporting</div>
                    <div className="text-xs text-[#6B7280]">Automatically report crashes and errors</div>
                  </div>
                  <Switch
                    checked={settings.privacy.errorReporting}
                    onCheckedChange={(checked) => updateSetting('privacy.errorReporting', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">Data Sharing</div>
                    <div className="text-xs text-[#6B7280]">Share anonymized data with research partners</div>
                  </div>
                  <Switch
                    checked={settings.privacy.dataSharing}
                    onCheckedChange={(checked) => updateSetting('privacy.dataSharing', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                API Integrations
              </CardTitle>
              <CardDescription>
                Manage external service connections and API keys
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Key className="h-5 w-5 text-[#0066CC]" />
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">OpenAI API</div>
                      <div className="text-xs text-[#6B7280]">Connected</div>
                    </div>
                  </div>
                  <Badge className="text-[#22C55E] bg-green-50 border-green-200">
                    Active
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Database className="h-5 w-5 text-[#6B7280]" />
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">GitHub Integration</div>
                      <div className="text-xs text-[#6B7280]">Not connected</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Connect
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-[#F59E0B]" />
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">Slack Notifications</div>
                      <div className="text-xs text-[#6B7280]">Configured</div>
                    </div>
                  </div>
                  <Badge className="text-[#F59E0B] bg-yellow-50 border-yellow-200">
                    Paused
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle>Danger Zone</CardTitle>
              <CardDescription>
                Irreversible actions that affect your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button variant="outline" className="w-full border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626]/10">
                  Delete Account
                </Button>
                <p className="text-xs text-[#6B7280]">
                  This action cannot be undone. All your data will be permanently deleted.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}