import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { ProblemDiscoveryPage } from './components/agentic-qm/ProblemDiscoveryPage';
import { WorkflowDesignerPage } from './components/agentic-qm/WorkflowDesignerPage';
import { AgentGenerationPage } from './components/agentic-qm/AgentGenerationPage';
import { TechnicalReviewPage } from './components/agentic-qm/TechnicalReviewPage';
import { HumanControlDashboard } from './components/agentic-qm/HumanControlDashboard';
import { AgentTestingPage } from './components/agentic-qm/AgentTestingPage';
import { CollaborationDemoPage } from './components/agentic-qm/CollaborationDemoPage';
import { KnowledgeGraphManagementPage } from './components/agentic-qm/KnowledgeGraphManagementPage';
import { MultiModalAnnotationInterface } from './components/agentic-qm/MultiModalAnnotationInterface';
import { RLHFFeedbackInterface } from './components/agentic-qm/RLHFFeedbackInterface';
import { MultiModalQualityDashboard } from './components/agentic-qm/MultiModalQualityDashboard';
import { ChainOfThoughtPage } from './components/agentic-qm/ChainOfThoughtPage';
import { CollaborationProvider } from './components/collaboration/CollaborationProvider';
import { AgentCreationHub } from './components/showcase/AgentCreationHub';
import { LiveAgentDevelopmentComplete } from './components/showcase/LiveAgentDevelopmentComplete';
import { InteractivePipelineShowcase } from './components/pipeline-showcase/InteractivePipelineShowcase';
import { EnhancedResultsDashboard } from './components/showcase/EnhancedResultsDashboard';
import { GuidelinesProvider, useGuidelines } from './contexts/GuidelinesContext';
import { IntuitiveEvaluationDashboard } from './components/evaluation/IntuitiveEvaluationDashboard';
import ShadcnMcpDemo from './components/demo/ShadcnMcpDemo';
import HumanInLoopPage from './components/agentic-qm/HumanInLoopPage';
import { ClientDataDemo } from './components/demo/ClientDataDemo';
import VideoAnnotationInterface from './components/VideoAnnotationInterface';

export type UserRole = 'NAIVE_USER' | 'TECHNICAL_REVIEWER' | 'ADMIN';
export type ActiveRoute = 'discover' | 'workflow' | 'generate' | 'review' | 'control' | 'test' | 'collab-demo' | 'knowledge-graphs' | 'annotation-projects' | 'rlhf-feedback' | 'quality-dashboard' | 'chain-of-thought' | 'agent-creation' | 'live-development' | 'guidelines' | 'results' | 'intuitive-eval' | 'shadcn-mcp' | 'test-route' | 'human-in-loop' | 'client-data-demo' | 'video-annotation';

interface AppState {
  currentRoute: ActiveRoute;
  userRole: UserRole;
  sidebarOpen: boolean;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    currentRoute: 'shadcn-mcp',
    userRole: 'ADMIN',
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
  
  // Listen for navigation events from GuidelinesIntelligence
  useEffect(() => {
    const handleNavigation = (event: any) => {
      const route = event.detail as ActiveRoute;
      handleRouteChange(route);
    };
    
    window.addEventListener('navigate', handleNavigation);
    return () => window.removeEventListener('navigate', handleNavigation);
  }, []);

  const handleShowLiveDevelopment = () => {
    setAppState(prev => ({ ...prev, currentRoute: 'live-development' }));
  };

  const renderCurrentPage = () => {
    const roomType = appState.currentRoute === 'workflow' ? 'workflow' : 
                    appState.currentRoute === 'review' ? 'review' : 
                    appState.currentRoute === 'generate' ? 'agent' : 'project';
    
    const pageContent = (() => {
      switch (appState.currentRoute) {
        case 'discover':
          return <ProblemDiscoveryPage />;
        case 'guidelines':
          return <InteractivePipelineShowcase />;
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
        case 'agent-creation':
          return <AgentCreationHub onShowLiveDevelopment={handleShowLiveDevelopment} />;
        case 'live-development':
          return (
            <div className="h-full bg-background">
              <div className="absolute top-4 right-4 z-50">
                <button
                  onClick={() => handleRouteChange('agent-creation')}
                  className="px-4 py-2 text-sm font-medium text-foreground bg-card border border-border rounded-md hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors"
                >
                  ← Back to Agent Creation
                </button>
              </div>
              <LiveAgentDevelopmentComplete />
            </div>
          );
        case 'results':
          return <EnhancedResultsDashboard />;
        case 'intuitive-eval':
          return <IntuitiveEvaluationDashboard />;
        case 'shadcn-mcp':
          return <ShadcnMcpDemo />;
        case 'human-in-loop':
          return <HumanInLoopPage />;
        case 'client-data-demo':
          return <ClientDataDemo />;
        case 'video-annotation':
          return <VideoAnnotationInterface />;
        default:
          return <ProblemDiscoveryPage />;
      }
    })();

    // Wrap collaboration features in provider when needed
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
    <GuidelinesProvider>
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
    </GuidelinesProvider>
  );
}