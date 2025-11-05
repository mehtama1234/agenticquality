import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { ProblemDiscoveryPage } from './components/pages/ProblemDiscoveryPage';
import { WorkflowDesignerPage } from './components/pages/WorkflowDesignerPage';
import { AgentGenerationPage } from './components/pages/AgentGenerationPage';
import { TechnicalReviewPage } from './components/pages/TechnicalReviewPage';
import { HumanControlDashboard } from './components/pages/HumanControlDashboard';
import { AgentTestingPage } from './components/pages/AgentTestingPage';
import { CollaborationDemoPage } from './components/pages/CollaborationDemoPage';
import { KnowledgeGraphManagementPage } from './components/pages/KnowledgeGraphManagementPage';
import { MultiModalAnnotationInterface } from './components/pages/MultiModalAnnotationInterface';
import { RLHFFeedbackInterface } from './components/pages/RLHFFeedbackInterface';
import { MultiModalQualityDashboard } from './components/pages/MultiModalQualityDashboard';
import { ChainOfThoughtPage } from './components/pages/ChainOfThoughtPage';
import { CollaborationProvider } from './components/collaboration/CollaborationProvider';

export type UserRole = 'NAIVE_USER' | 'TECHNICAL_REVIEWER' | 'ADMIN';
export type ActiveRoute = 'discover' | 'workflow' | 'generate' | 'review' | 'control' | 'test' | 'collab-demo' | 'knowledge-graphs' | 'annotation-projects' | 'rlhf-feedback' | 'quality-dashboard' | 'chain-of-thought';

interface AppState {
  currentRoute: ActiveRoute;
  userRole: UserRole;
  sidebarOpen: boolean;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    currentRoute: 'discover',
    userRole: 'NAIVE_USER',
    sidebarOpen: true,
  });

  const handleRouteChange = (route: ActiveRoute) => {
    setAppState(prev => ({ ...prev, currentRoute: route }));
  };

  const handleRoleChange = (role: UserRole) => {
    // Switch to appropriate default route for role
    const defaultRoutes: Record<UserRole, ActiveRoute> = {
      NAIVE_USER: 'discover',
      TECHNICAL_REVIEWER: 'review',
      ADMIN: 'control',
    };
    
    setAppState(prev => ({
      ...prev,
      userRole: role,
      currentRoute: defaultRoutes[role],
    }));
  };

  const toggleSidebar = () => {
    setAppState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
  };

  const renderCurrentPage = () => {
    const roomType = appState.currentRoute === 'workflow' ? 'workflow' : 
                    appState.currentRoute === 'review' ? 'review' : 
                    appState.currentRoute === 'generate' ? 'agent' : 'project';
    
    const pageContent = (() => {
      switch (appState.currentRoute) {
        case 'discover':
          return <ProblemDiscoveryPage />;
        case 'workflow':
          return <WorkflowDesignerPage />;
        case 'generate':
          return <AgentGenerationPage />;
        case 'review':
          return <TechnicalReviewPage />;
        case 'control':
          return <HumanControlDashboard userRole={appState.userRole} />;
        case 'test':
          return <AgentTestingPage />;
        case 'collab-demo':
          return <CollaborationDemoPage />;
        case 'knowledge-graphs':
          return <KnowledgeGraphManagementPage projectId="current-project" />;
        case 'annotation-projects':
          return <MultiModalAnnotationInterface projectId="current-project" />;
        case 'rlhf-feedback':
          return <RLHFFeedbackInterface sessionId="current-session" feedbackType="PREFERENCE" />;
        case 'quality-dashboard':
          return <MultiModalQualityDashboard projectId="current-project" timeRange="24h" />;
        case 'chain-of-thought':
          return <ChainOfThoughtPage />;
        default:
          return <ProblemDiscoveryPage />;
      }
    })();

    // Wrap the page content in collaboration provider (disabled for now to fix issues)
    if (appState.currentRoute === 'collab-demo') {
      return (
        <CollaborationProvider
          roomId={`room-${appState.currentRoute}-${Date.now()}`}
          roomType={roomType}
          enableVoiceChat={true}
          enableActivityFeed={true}
          enableLiveCursors={true}
          className="size-full"
        >
          {pageContent}
        </CollaborationProvider>
      );
    }
    
    // Return page content without collaboration wrapper for other pages
    return pageContent;
  };

  return (
    <div className="size-full bg-background">
      <AppShell
        currentRoute={appState.currentRoute}
        userRole={appState.userRole}
        sidebarOpen={appState.sidebarOpen}
        onRouteChange={handleRouteChange}
        onRoleChange={handleRoleChange}
        onToggleSidebar={toggleSidebar}
      >
        {renderCurrentPage()}
      </AppShell>
    </div>
  );
}