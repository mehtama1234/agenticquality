/**
 * Navigation Search Demo - Test the enhanced search functionality
 */

import { useState } from 'react';
import { TooltipProvider } from '../components/ui/tooltip';
import { AppSidebar } from '../components/navigation/AppSidebar';

type View = 'overview' | 'unified-dashboard' | 'task-selector' | '6d-analysis' | 'pattern-intelligence' | 'model-intelligence' | 'cost-analysis' | 'error-analysis' | 'performance-monitor' | 'cost-optimization' | 'reality-check' | 'advanced-viz' | 'question-explorer' | 'pipeline-showcase' | 'deep-code-showcase' | 'failure-analysis' | 'model-gps' | 'performance-observatory' | 'settings' | 'settings-page' | 'help' | 'notification-demo' | 'analyzer-dashboard' | 'pattern-dashboard' | 'developer-productivity' | 'curation-pipeline' | 'predictive-quality' | 'benchmark-suite' | 'code-intelligence' | 'pattern-learning' | 'feedback-loop' | 'system-architecture' | 'analyzer-categories' | 'data-flow' | 'code-analysis-panel';

export default function NavigationSearchDemo() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-background">
        <AppSidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          isCollapsed={!sidebarOpen}
          onToggleCollapse={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <div className="flex-1 p-8">
          <div className="max-w-2xl">
            <h1 className="text-xl font-medium mb-6">Navigation Search Demo</h1>
            
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h2 className="font-medium mb-2">How to Test Search</h2>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Press <kbd className="bg-muted px-1 rounded text-xs">Cmd/Ctrl + K</kbd> to focus search</li>
                  <li>• Type to filter navigation items</li>
                  <li>• Click results to navigate</li>
                  <li>• Press <kbd className="bg-muted px-1 rounded text-xs">Escape</kbd> to clear search</li>
                </ul>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h2 className="font-medium mb-2">Search Features</h2>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Fuzzy matching on item names</li>
                  <li>• Search aliases (e.g., "ai" finds AI models)</li>
                  <li>• Route path matching</li>
                  <li>• Visual highlighting of matches</li>
                  <li>• Auto-expand groups with results</li>
                  <li>• Real-time result count</li>
                  <li>• "No results" state</li>
                </ul>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h2 className="font-medium mb-2">Try These Searches</h2>
                <div className="flex flex-wrap gap-2">
                  {[
                    'dashboard', 'costs', 'ai', 'patterns', 'analysis', 
                    'performance', 'models', 'settings', 'help', 'bench'
                  ].map(term => (
                    <code key={term} className="bg-muted px-2 py-1 rounded text-xs">
                      {term}
                    </code>
                  ))}
                </div>
              </div>
              
              <div className="p-4 border rounded-lg bg-muted/50">
                <h2 className="font-medium mb-2">Current View</h2>
                <p className="text-sm font-mono">{currentView}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}