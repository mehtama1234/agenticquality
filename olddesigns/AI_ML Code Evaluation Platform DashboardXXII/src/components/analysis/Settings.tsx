import React from 'react';
import { SettingsPage } from '../settings/SettingsPage';

/**
 * Settings - Wrapper component for application settings
 * 
 * This dashboard provides application settings including:
 * - User preferences and configuration
 * - System settings and options
 * - Account management
 * - Integration and API settings
 */
export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Configure your preferences, integrations, and system settings
        </p>
      </div>
      
      <SettingsPage />
    </div>
  );
}