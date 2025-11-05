import { ReactNode } from 'react';
import { NavigationSidebar } from './navigation/NavigationSidebar';
import { TopHeader } from './navigation/TopHeader';
import { UserRole, ActiveRoute } from '../App';

interface AppShellProps {
  children: ReactNode;
  currentRoute: ActiveRoute;
  userRole: UserRole;
  sidebarOpen: boolean;
  onRouteChange: (route: ActiveRoute) => void;
  onRoleChange: (role: UserRole) => void;
  onToggleSidebar: () => void;
}

export function AppShell({
  children,
  currentRoute,
  userRole,
  sidebarOpen,
  onRouteChange,
  onRoleChange,
  onToggleSidebar,
}: AppShellProps) {
  return (
    <div className="flex h-screen bg-background">
      {/* Navigation Sidebar */}
      <NavigationSidebar
        isOpen={sidebarOpen}
        currentRoute={currentRoute}
        userRole={userRole}
        onRouteChange={onRouteChange}
        onRoleChange={onRoleChange}
        onToggle={onToggleSidebar}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <TopHeader
          currentRoute={currentRoute}
          userRole={userRole}
          onToggleSidebar={onToggleSidebar}
        />
        
        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}