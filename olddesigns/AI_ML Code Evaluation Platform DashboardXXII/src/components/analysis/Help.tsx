import React from 'react';
import { HelpDocumentationPage } from '../help/HelpDocumentationPage';

/**
 * Help - Wrapper component for help and documentation
 * 
 * This dashboard provides help and documentation including:
 * - User guides and tutorials
 * - API documentation
 * - Troubleshooting guides
 * - Support and contact information
 */
export default function Help() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Help & Docs</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Find answers, guides, and documentation to help you get the most out of the platform
        </p>
      </div>
      
      <HelpDocumentationPage />
    </div>
  );
}