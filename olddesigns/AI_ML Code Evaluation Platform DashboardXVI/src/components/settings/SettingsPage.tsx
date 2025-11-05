import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import {
  Key,
  Plus,
  CheckCircle2,
  XCircle,
  Download,
  Trash2,
  AlertTriangle
} from 'lucide-react';

interface ApiKey {
  id: string;
  name: string;
  provider: string;
  key: string;
  isConnected: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

export default function SettingsPage() {
  const [preferences, setPreferences] = useState({
    defaultModel: 'gpt-4',
    autoFixSecurity: true,
    emailNotifications: false,
    codeStyleChecking: true
  });

  const [budgetLimits, setBudgetLimits] = useState({
    dailyLimit: '30.00',
    alertThreshold: '80',
    approvalLimit: '1.00'
  });

  const [dataSettings, setDataSettings] = useState({
    codeRetention: '30'
  });

  const [apiKeys] = useState<ApiKey[]>([
    {
      id: '1',
      name: 'OpenAI API Key',
      provider: 'OpenAI',
      key: '••••••••••••••••••sk-1234',
      isConnected: true,
      icon: Key
    },
    {
      id: '2',
      name: 'Anthropic API Key',
      provider: 'Anthropic',
      key: '••••••••••••••••••ak-5678',
      isConnected: false,
      icon: Key
    }
  ]);

  const handlePreferenceChange = (key: string, value: boolean | string) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const handleBudgetChange = (key: string, value: string) => {
    setBudgetLimits(prev => ({ ...prev, [key]: value }));
  };

  const testConnection = (keyId: string) => {
    // Mock connection test
    console.log(`Testing connection for API key ${keyId}`);
  };

  const exportData = () => {
    // Mock data export
    console.log('Exporting data...');
  };

  const deleteAccount = () => {
    // Mock account deletion
    console.log('Account deletion requested...');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <div className="space-y-2">
        <h1 className="text-[24px] font-normal text-[#1A1A1A]">
          Settings
        </h1>
        <p className="text-[14px] font-normal text-[#6B7280]">
          Configure your AI code checker preferences
        </p>
      </div>

      {/* SECTION 1: API Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <div className="space-y-2">
          <h2 className="text-[18px] font-medium text-[#1A1A1A]">API Configuration</h2>
          <p className="text-[14px] text-[#6B7280]">Manage your AI model connections</p>
        </div>

        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              {apiKeys.map((apiKey) => {
                const Icon = apiKey.icon;
                return (
                  <div key={apiKey.id} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#6B7280]" />
                      <div className="flex-1">
                        <Label className="text-[14px] font-medium text-[#1A1A1A]">
                          {apiKey.name}
                        </Label>
                        <div className="mt-1 flex items-center gap-3">
                          <span className="text-[14px] text-[#6B7280] font-mono">
                            {apiKey.key}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F9FAFB] h-9"
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => testConnection(apiKey.id)}
                          className={`h-9 border-[#E5E7EB] ${
                            apiKey.isConnected 
                              ? 'text-[#059669] hover:bg-green-50' 
                              : 'text-[#DC2626] hover:bg-red-50'
                          }`}
                        >
                          {apiKey.isConnected ? (
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                          ) : (
                            <XCircle className="h-3 w-3 mr-1" />
                          )}
                          Test connection
                        </Button>
                      </div>
                    </div>
                    {apiKey.id !== apiKeys[apiKeys.length - 1].id && (
                      <Separator className="bg-[#E5E7EB]" />
                    )}
                  </div>
                );
              })}
              
              <div className="pt-2">
                <Button
                  variant="outline"
                  className="gap-2 border-[#E5E7EB] text-[#0066CC] hover:bg-[#F0F9FF] h-9"
                >
                  <Plus className="h-4 w-4" />
                  Add new API key
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 2: Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <div className="space-y-2">
          <h2 className="text-[18px] font-medium text-[#1A1A1A]">Preferences</h2>
          <p className="text-[14px] text-[#6B7280]">Code checking preferences</p>
        </div>

        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Default AI Model */}
              <div className="space-y-2">
                <Label className="text-[14px] font-medium text-[#1A1A1A]">
                  Default AI Model
                </Label>
                <Select
                  value={preferences.defaultModel}
                  onValueChange={(value) => handlePreferenceChange('defaultModel', value)}
                >
                  <SelectTrigger className="w-full h-10 border-[#E5E7EB] bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gpt-4">GPT-4</SelectItem>
                    <SelectItem value="gpt-3.5">GPT-3.5</SelectItem>
                    <SelectItem value="claude-3">Claude-3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Auto-fix security issues */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-[14px] font-medium text-[#1A1A1A]">
                    Auto-fix security issues
                  </Label>
                  <p className="text-[12px] text-[#6B7280]">
                    Automatically apply security patches
                  </p>
                </div>
                <Switch
                  checked={preferences.autoFixSecurity}
                  onCheckedChange={(checked) => handlePreferenceChange('autoFixSecurity', checked)}
                />
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Email notifications */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-[14px] font-medium text-[#1A1A1A]">
                    Email notifications
                  </Label>
                  <p className="text-[12px] text-[#6B7280]">
                    Send daily summary reports
                  </p>
                </div>
                <Switch
                  checked={preferences.emailNotifications}
                  onCheckedChange={(checked) => handlePreferenceChange('emailNotifications', checked)}
                />
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Code style checking */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-[14px] font-medium text-[#1A1A1A]">
                    Code style checking
                  </Label>
                  <p className="text-[12px] text-[#6B7280]">
                    Check for style violations
                  </p>
                </div>
                <Switch
                  checked={preferences.codeStyleChecking}
                  onCheckedChange={(checked) => handlePreferenceChange('codeStyleChecking', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 3: Budget & Limits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        <div className="space-y-2">
          <h2 className="text-[18px] font-medium text-[#1A1A1A]">Budget & Limits</h2>
          <p className="text-[14px] text-[#6B7280]">Spending controls</p>
        </div>

        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Daily spending limit */}
              <div className="space-y-2">
                <Label className="text-[14px] font-medium text-[#1A1A1A]">
                  Daily spending limit
                </Label>
                <div className="flex gap-3">
                  <div className="relative flex-1 max-w-[200px]">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[14px] text-[#6B7280]">
                      $
                    </span>
                    <Input
                      type="text"
                      value={budgetLimits.dailyLimit}
                      onChange={(e) => handleBudgetChange('dailyLimit', e.target.value)}
                      className="pl-6 h-10 border-[#E5E7EB] bg-white"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[#E5E7EB] text-[#0066CC] hover:bg-[#F0F9FF] h-10"
                  >
                    Save
                  </Button>
                </div>
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Alert threshold */}
              <div className="space-y-2">
                <Label className="text-[14px] font-medium text-[#1A1A1A]">
                  Alert when spending exceeds
                </Label>
                <div className="flex items-center gap-2 max-w-[200px]">
                  <Select
                    value={budgetLimits.alertThreshold}
                    onValueChange={(value) => handleBudgetChange('alertThreshold', value)}
                  >
                    <SelectTrigger className="h-10 border-[#E5E7EB] bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="50">50%</SelectItem>
                      <SelectItem value="60">60%</SelectItem>
                      <SelectItem value="70">70%</SelectItem>
                      <SelectItem value="80">80%</SelectItem>
                      <SelectItem value="90">90%</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-[14px] text-[#6B7280]">of daily limit</span>
                </div>
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Approval limit */}
              <div className="space-y-2">
                <Label className="text-[14px] font-medium text-[#1A1A1A]">
                  Require approval for costs above
                </Label>
                <div className="flex items-center gap-2">
                  <div className="relative max-w-[200px]">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[14px] text-[#6B7280]">
                      $
                    </span>
                    <Input
                      type="text"
                      value={budgetLimits.approvalLimit}
                      onChange={(e) => handleBudgetChange('approvalLimit', e.target.value)}
                      className="pl-6 h-10 border-[#E5E7EB] bg-white"
                    />
                  </div>
                  <span className="text-[14px] text-[#6B7280]">per request</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SECTION 4: Data & Privacy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-4"
      >
        <div className="space-y-2">
          <h2 className="text-[18px] font-medium text-[#1A1A1A]">Data & Privacy</h2>
          <p className="text-[14px] text-[#6B7280]">Your data</p>
        </div>

        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Code retention */}
              <div className="space-y-2">
                <Label className="text-[14px] font-medium text-[#1A1A1A]">
                  Code retention
                </Label>
                <div className="flex items-center gap-2 max-w-[200px]">
                  <Select
                    value={dataSettings.codeRetention}
                    onValueChange={(value) => setDataSettings(prev => ({ ...prev, codeRetention: value }))}
                  >
                    <SelectTrigger className="h-10 border-[#E5E7EB] bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-[14px] text-[#6B7280]">Keep analyzed code for</span>
                </div>
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Export data */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-[14px] font-medium text-[#1A1A1A]">
                    Export your data
                  </Label>
                  <p className="text-[12px] text-[#6B7280]">
                    Download all your code analysis history
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={exportData}
                  className="gap-2 border-[#E5E7EB] text-[#0066CC] hover:bg-[#F0F9FF] h-10"
                >
                  <Download className="h-4 w-4" />
                  Export as CSV
                </Button>
              </div>

              <Separator className="bg-[#E5E7EB]" />

              {/* Delete account */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-[14px] font-medium text-[#1A1A1A]">
                    Delete account
                  </Label>
                  <p className="text-[12px] text-[#6B7280]">
                    Permanently remove all data
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={deleteAccount}
                  className="gap-2 border-[#E5E7EB] text-[#DC2626] hover:bg-red-50 h-10"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete account
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}