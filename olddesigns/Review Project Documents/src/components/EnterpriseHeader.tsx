import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Brain, 
  Settings, 
  Bell, 
  Search,
  BarChart3,
  Users,
  Activity,
  ChevronDown
} from "lucide-react";

export function EnterpriseHeader() {
  const [activeNotifications] = useState(3);

  const purplePalette = {
    primary: "#670945",
    secondary: "#8b2c7a", 
    success: "#14b8a6",
    warning: "#f59e0b"
  };

  return (
    <header className="bg-white border-b border-border">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Branding + Navigation */}
        <div className="flex items-center gap-8">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${purplePalette.primary} 0%, ${purplePalette.secondary} 100%)` 
              }}
            >
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold" style={{ color: purplePalette.primary }}>
                Intelligence Platform
              </h1>
              <p className="text-sm text-muted-foreground">AI Development Infrastructure</p>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav className="flex items-center gap-6">
            <Button variant="ghost" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </Button>
            <Button variant="ghost" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              AI Agents
            </Button>
            <Button variant="ghost" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Workflows
            </Button>
            <Button variant="ghost" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Quality
            </Button>
          </nav>
        </div>

        {/* Right: Status + Actions + Profile */}
        <div className="flex items-center gap-4">
          {/* AI System Status */}
          <div className="flex items-center gap-3">
            <Badge 
              className="flex items-center gap-2"
              style={{ 
                backgroundColor: `${purplePalette.success}15`,
                color: purplePalette.success,
                border: `1px solid ${purplePalette.success}30`
              }}
            >
              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
              8 Agents Active
            </Badge>
            
            <Badge 
              className="flex items-center gap-2"
              style={{ 
                backgroundColor: `${purplePalette.primary}15`,
                color: purplePalette.primary,
                border: `1px solid ${purplePalette.primary}30`
              }}
            >
              98.7% Accuracy
            </Badge>
          </div>

          {/* Search */}
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Search className="w-4 h-4" />
            Search
          </Button>

          {/* Notifications */}
          <div className="relative">
            <Button variant="outline" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              {activeNotifications > 0 && (
                <span 
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-medium flex items-center justify-center text-white"
                  style={{ backgroundColor: purplePalette.warning }}
                >
                  {activeNotifications}
                </span>
              )}
            </Button>
          </div>

          {/* Settings */}
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4" />
          </Button>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-medium">Sarah Chen</div>
              <div className="text-xs text-muted-foreground">AI Operations Lead</div>
            </div>
            <Avatar>
              <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b589?w=150&h=150&fit=crop&crop=face" />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
}