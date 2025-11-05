import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../ui/command';
import { Dialog, DialogContent } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { 
  Search,
  Plus,
  Hexagon,
  BarChart3,
  Download,
  Moon,
  Sun,
  Grid3X3,
  Beaker,
  ShieldCheck,
  BookOpen,
  Keyboard,
  History,
  Home,
  MessageSquare,
  Cpu,
  Box,
  Settings,
  Zap,
  TrendingUp,
  FileText,
  Eye,
  RefreshCw,
  Target,
  Database,
  Layers,
  GitBranch
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Command {
  id: string;
  title: string;
  description?: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string[];
  action: () => void;
  keywords?: string[];
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
  onToggleTheme: () => void;
  isDarkMode: boolean;
}

// Fuzzy search function
function fuzzyMatch(pattern: string, text: string): number {
  let score = 0;
  let patternIndex = 0;
  
  for (let i = 0; i < text.length && patternIndex < pattern.length; i++) {
    if (text[i].toLowerCase() === pattern[patternIndex].toLowerCase()) {
      score += 1;
      patternIndex++;
      
      // Bonus for consecutive matches
      if (i > 0 && text[i - 1].toLowerCase() === pattern[patternIndex - 2]?.toLowerCase()) {
        score += 0.5;
      }
      
      // Bonus for word boundary matches
      if (i === 0 || text[i - 1] === ' ') {
        score += 1;
      }
    }
  }
  
  // Only consider it a match if all pattern characters were found
  if (patternIndex === pattern.length) {
    return score / text.length;
  }
  
  return 0;
}

export function CommandPalette({ 
  isOpen, 
  onClose, 
  onNavigate, 
  onToggleTheme, 
  isDarkMode 
}: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentCommands, setRecentCommands] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent commands from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('commandPalette.recent');
    if (saved) {
      try {
        setRecentCommands(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load recent commands:', error);
      }
    }
  }, []);

  // Save recent commands to localStorage
  const addToRecent = useCallback((commandId: string) => {
    setRecentCommands(prev => {
      const updated = [commandId, ...prev.filter(id => id !== commandId)].slice(0, 5);
      localStorage.setItem('commandPalette.recent', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Define all available commands
  const commands: Command[] = [
    // Navigation Commands
    {
      id: 'nav-overview',
      title: 'Go to Overview',
      description: 'View dashboard and performance metrics',
      category: 'Navigation',
      icon: Home,
      shortcut: ['⌘', '1'],
      action: () => { onNavigate('overview'); onClose(); addToRecent('nav-overview'); },
      keywords: ['dashboard', 'home', 'main']
    },
    {
      id: 'nav-ask-ai',
      title: 'Ask AI',
      description: 'Submit questions for AI analysis',
      category: 'Navigation',
      icon: MessageSquare,
      shortcut: ['⌘', '2'],
      action: () => { onNavigate('ask-ai'); onClose(); addToRecent('nav-ask-ai'); },
      keywords: ['question', 'query', 'chat']
    },
    {
      id: 'nav-6d-analysis',
      title: 'View 6D Analysis',
      description: 'Explore 6-dimensional code evaluation',
      category: 'Navigation',
      icon: Hexagon,
      shortcut: ['⌘', '3'],
      action: () => { onNavigate('6d-analysis'); onClose(); addToRecent('nav-6d-analysis'); },
      keywords: ['dimensions', 'hexagon', 'evaluation']
    },
    {
      id: 'nav-patterns',
      title: 'View Pattern Intelligence',
      description: 'Explore coding patterns and insights',
      category: 'Navigation',
      icon: Grid3X3,
      shortcut: ['⌘', '4'],
      action: () => { onNavigate('pattern-intelligence'); onClose(); addToRecent('nav-patterns'); },
      keywords: ['patterns', 'insights', 'analysis']
    },
    {
      id: 'nav-models',
      title: 'Model Intelligence',
      description: 'Manage and compare AI models',
      category: 'Navigation',
      icon: Cpu,
      shortcut: ['⌘', '5'],
      action: () => { onNavigate('model-intelligence'); onClose(); addToRecent('nav-models'); },
      keywords: ['models', 'ai', 'comparison']
    },
    {
      id: 'nav-reality-check',
      title: 'Reality Check',
      description: 'View benchmark coverage analysis',
      category: 'Navigation',
      icon: ShieldCheck,
      shortcut: ['⌘', '6'],
      action: () => { onNavigate('reality-check'); onClose(); addToRecent('nav-reality-check'); },
      keywords: ['reality', 'benchmark', 'coverage']
    },
    {
      id: 'nav-visualizations',
      title: 'Advanced Visualizations',
      description: '3D evaluation spaces and routing flows',
      category: 'Navigation',
      icon: Box,
      shortcut: ['⌘', '7'],
      action: () => { onNavigate('advanced-viz'); onClose(); addToRecent('nav-visualizations'); },
      keywords: ['3d', 'visualization', 'charts']
    },
    {
      id: 'nav-settings',
      title: 'Settings',
      description: 'Configure application preferences',
      category: 'Navigation',
      icon: Settings,
      shortcut: ['⌘', ','],
      action: () => { onNavigate('settings'); onClose(); addToRecent('nav-settings'); },
      keywords: ['preferences', 'config']
    },

    // Analysis Commands
    {
      id: 'new-analysis',
      title: 'New Analysis',
      description: 'Start a new code evaluation',
      category: 'Analysis',
      icon: Plus,
      shortcut: ['⌘', 'N'],
      action: () => { onNavigate('ask-ai'); onClose(); addToRecent('new-analysis'); },
      keywords: ['create', 'start', 'evaluate']
    },
    {
      id: 'view-6d-scores',
      title: 'View 6D Scores',
      description: 'See detailed dimension breakdowns',
      category: 'Analysis',
      icon: Hexagon,
      action: () => { onNavigate('6d-analysis'); onClose(); addToRecent('view-6d-scores'); },
      keywords: ['scores', 'dimensions', 'breakdown']
    },
    {
      id: 'compare-models',
      title: 'Compare Models',
      description: 'Side-by-side model performance comparison',
      category: 'Analysis',
      icon: BarChart3,
      action: () => { onNavigate('model-intelligence'); onClose(); addToRecent('compare-models'); },
      keywords: ['compare', 'benchmark', 'performance']
    },
    {
      id: 'start-experiment',
      title: 'Start Experiment',
      description: 'Begin a new A/B testing experiment',
      category: 'Analysis',
      icon: Beaker,
      shortcut: ['⌘', 'E'],
      action: () => { 
        // In a real app, this might open an experiment designer modal
        alert('Experiment Designer would open here');
        onClose(); 
        addToRecent('start-experiment'); 
      },
      keywords: ['experiment', 'test', 'ab']
    },

    // Data & Export Commands
    {
      id: 'export-report',
      title: 'Export Report',
      description: 'Download comprehensive analysis report',
      category: 'Data',
      icon: Download,
      shortcut: ['⌘', 'S'],
      action: () => { 
        // In a real app, this would trigger an export
        alert('Export functionality would be triggered here');
        onClose(); 
        addToRecent('export-report'); 
      },
      keywords: ['download', 'save', 'pdf']
    },
    {
      id: 'view-database',
      title: 'View Database',
      description: 'Access stored evaluations and results',
      category: 'Data',
      icon: Database,
      action: () => { 
        alert('Database view would open here');
        onClose(); 
        addToRecent('view-database'); 
      },
      keywords: ['data', 'storage', 'history']
    },
    {
      id: 'refresh-data',
      title: 'Refresh Data',
      description: 'Reload all dashboard metrics',
      category: 'Data',
      icon: RefreshCw,
      shortcut: ['⌘', 'R'],
      action: () => { 
        window.location.reload();
        onClose(); 
        addToRecent('refresh-data'); 
      },
      keywords: ['reload', 'update', 'sync']
    },

    // System Commands
    {
      id: 'toggle-theme',
      title: 'Toggle Theme',
      description: `Switch to ${isDarkMode ? 'light' : 'dark'} mode`,
      category: 'System',
      icon: isDarkMode ? Sun : Moon,
      shortcut: ['⌘', 'T'],
      action: () => { onToggleTheme(); onClose(); addToRecent('toggle-theme'); },
      keywords: ['theme', 'dark', 'light', 'mode']
    },
    {
      id: 'keyboard-shortcuts',
      title: 'Keyboard Shortcuts',
      description: 'View all available keyboard shortcuts',
      category: 'System',
      icon: Keyboard,
      shortcut: ['⌘', '?'],
      action: () => { 
        alert('Keyboard shortcuts guide would open here');
        onClose(); 
        addToRecent('keyboard-shortcuts'); 
      },
      keywords: ['help', 'keys', 'hotkeys']
    },
    {
      id: 'view-documentation',
      title: 'View Documentation',
      description: 'Open help and documentation',
      category: 'System',
      icon: BookOpen,
      action: () => { 
        alert('Documentation would open here');
        onClose(); 
        addToRecent('view-documentation'); 
      },
      keywords: ['help', 'docs', 'guide']
    },

    // Quick Actions
    {
      id: 'quick-search',
      title: 'Quick Search',
      description: 'Search across all evaluations',
      category: 'Quick Actions',
      icon: Search,
      shortcut: ['⌘', 'F'],
      action: () => { 
        alert('Global search would open here');
        onClose(); 
        addToRecent('quick-search'); 
      },
      keywords: ['find', 'search', 'query']
    },
    {
      id: 'performance-overview',
      title: 'Performance Overview',
      description: 'Quick view of system performance',
      category: 'Quick Actions',
      icon: TrendingUp,
      action: () => { 
        onNavigate('overview'); 
        onClose(); 
        addToRecent('performance-overview'); 
        // Could scroll to performance section
      },
      keywords: ['performance', 'metrics', 'stats']
    },
    {
      id: 'recent-patterns',
      title: 'Recent Patterns',
      description: 'View recently discovered patterns',
      category: 'Quick Actions',
      icon: Target,
      action: () => { 
        onNavigate('pattern-intelligence'); 
        onClose(); 
        addToRecent('recent-patterns'); 
      },
      keywords: ['recent', 'latest', 'new']
    }
  ];

  // Filter and sort commands based on search
  const filteredCommands = search.trim() 
    ? commands
        .map(cmd => ({
          ...cmd,
          score: fuzzyMatch(search, `${cmd.title} ${cmd.description || ''} ${cmd.keywords?.join(' ') || ''}`)
        }))
        .filter(cmd => cmd.score > 0)
        .sort((a, b) => b.score - a.score)
    : commands;

  // Group commands by category
  const groupedCommands = filteredCommands.reduce((groups, cmd) => {
    const category = cmd.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(cmd);
    return groups;
  }, {} as Record<string, typeof filteredCommands>);

  // Get recent commands for display when no search
  const recentCommandObjects = !search.trim() 
    ? recentCommands
        .map(id => commands.find(cmd => cmd.id === id))
        .filter(Boolean) as Command[]
    : [];

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => {
            const maxIndex = search.trim() 
              ? filteredCommands.length - 1 
              : recentCommandObjects.length + Object.values(groupedCommands).flat().length - 1;
            return Math.min(prev + 1, maxIndex);
          });
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          const allCommands = search.trim() 
            ? filteredCommands 
            : [...recentCommandObjects, ...Object.values(groupedCommands).flat()];
          const selectedCommand = allCommands[selectedIndex];
          if (selectedCommand) {
            selectedCommand.action();
          }
          break;
        case 'Escape':
          onClose();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, search, selectedIndex, filteredCommands, recentCommandObjects, groupedCommands, onClose]);

  // Reset selected index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Reset search when closed
  useEffect(() => {
    if (!isOpen) {
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const renderCommand = (command: Command, index: number, globalIndex: number) => (
    <CommandItem
      key={command.id}
      value={command.id}
      onSelect={() => command.action()}
      className={`flex items-center justify-between px-3 py-2 cursor-pointer ${
        globalIndex === selectedIndex ? 'bg-accent' : ''
      }`}
    >
      <div className="flex items-center gap-3 flex-1">
        <command.icon className="h-4 w-4 text-muted-foreground" />
        <div className="flex-1">
          <div className="font-medium">{command.title}</div>
          {command.description && (
            <div className="text-sm text-muted-foreground">{command.description}</div>
          )}
        </div>
      </div>
      {command.shortcut && (
        <div className="flex items-center gap-1">
          {command.shortcut.map((key, i) => (
            <Badge key={i} variant="outline" className="text-xs px-1.5 py-0.5">
              {key}
            </Badge>
          ))}
        </div>
      )}
    </CommandItem>
  );

  if (!isOpen) return null;

  return createPortal(
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0 max-w-2xl top-[20%] translate-y-0">
        <Command className="rounded-lg border-0">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <CommandInput
              ref={inputRef}
              placeholder="Type a command or search..."
              value={search}
              onValueChange={setSearch}
              className="border-0 outline-none ring-0 focus:ring-0 focus:outline-none"
            />
          </div>
          
          <CommandList className="max-h-[400px] overflow-y-auto">
            <AnimatePresence mode="wait">
              {search.trim() ? (
                // Search results
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                >
                  {filteredCommands.length === 0 ? (
                    <CommandEmpty>No commands found.</CommandEmpty>
                  ) : (
                    Object.entries(groupedCommands).map(([category, categoryCommands]) => (
                      <CommandGroup key={category} heading={category}>
                        {categoryCommands.map((command, index) => {
                          const globalIndex = filteredCommands.findIndex(c => c.id === command.id);
                          return renderCommand(command, index, globalIndex);
                        })}
                      </CommandGroup>
                    ))
                  )}
                </motion.div>
              ) : (
                // Default view with recent commands and categories
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                >
                  {recentCommandObjects.length > 0 && (
                    <CommandGroup heading="Recent">
                      {recentCommandObjects.map((command, index) => 
                        renderCommand(command, index, index)
                      )}
                    </CommandGroup>
                  )}
                  
                  {Object.entries(groupedCommands).map(([category, categoryCommands]) => (
                    <CommandGroup key={category} heading={category}>
                      {categoryCommands.slice(0, 3).map((command, index) => {
                        const globalIndex = recentCommandObjects.length + 
                          Object.entries(groupedCommands)
                            .slice(0, Object.keys(groupedCommands).indexOf(category))
                            .reduce((acc, [, cmds]) => acc + Math.min(cmds.length, 3), 0) + 
                          index;
                        return renderCommand(command, index, globalIndex);
                      })}
                    </CommandGroup>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </CommandList>
          
          <div className="border-t px-3 py-2 bg-muted/50">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs px-1">↑↓</Badge>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs px-1">↵</Badge>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs px-1">Esc</Badge>
                  Close
                </span>
              </div>
              <span>{filteredCommands.length} commands</span>
            </div>
          </div>
        </Command>
      </DialogContent>
    </Dialog>,
    document.body
  );
}