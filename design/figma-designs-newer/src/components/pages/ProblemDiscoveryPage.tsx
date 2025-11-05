import { useState } from 'react';
import { MessageSquare, Send, Mic, Paperclip, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';

interface Message {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
}

interface Requirement {
  id: string;
  text: string;
  status: 'extracted' | 'confirmed' | 'clarified';
  priority: 'high' | 'medium' | 'low';
}

export function ProblemDiscoveryPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! I'm here to help you transform your business challenge into an AI agent. Let's start by understanding what problem you're trying to solve. Can you describe the challenge you're facing in your own words?",
      timestamp: new Date(),
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [discoveryProgress, setDiscoveryProgress] = useState(15);
  const [isTyping, setIsTyping] = useState(false);

  const mockRequirements: Requirement[] = [
    {
      id: '1',
      text: 'Automate customer support ticket routing based on priority and category',
      status: 'extracted',
      priority: 'high',
    },
    {
      id: '2',
      text: 'Integrate with existing CRM system (Salesforce)',
      status: 'confirmed',
      priority: 'high',
    },
    {
      id: '3',
      text: 'Handle 500+ tickets per day during peak hours',
      status: 'clarified',
      priority: 'medium',
    },
    {
      id: '4',
      text: 'Support for multiple languages (English, Spanish, French)',
      status: 'extracted',
      priority: 'medium',
    },
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: "That's a great challenge to tackle! I can see you're dealing with customer support automation. Let me extract some key requirements from what you've shared. Can you tell me more about the current volume of tickets you handle and what systems you're currently using?",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      setRequirements(mockRequirements);
      setDiscoveryProgress(65);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getStatusIcon = (status: Requirement['status']) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'clarified':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
    }
  };

  const getPriorityColor = (priority: Requirement['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      default:
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
    }
  };

  return (
    <div className="h-full flex">
      {/* Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Progress Header */}
        <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Discovery Progress</h2>
              <span className="text-sm text-muted-foreground">{discoveryProgress}% Complete</span>
            </div>
            <Progress value={discoveryProgress} className="w-full" />
            <div className="flex gap-4 text-sm">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Problem Understood
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                Requirements Extraction
              </span>
              <span className="flex items-center gap-2 opacity-50">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                Validation Pending
              </span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : message.type === 'ai'
                    ? 'bg-card border border-border backdrop-blur-sm'
                    : 'bg-muted'
                }`}
              >
                {message.type === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-medium text-blue-500">AI Assistant</span>
                  </div>
                )}
                <p className="text-sm">{message.content}</p>
                <p className="text-xs opacity-60 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-card border border-border backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-blue-500">AI Assistant</span>
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-border bg-card/50 backdrop-blur-sm">
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="shrink-0">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="shrink-0">
              <Mic className="h-4 w-4" />
            </Button>
            <Textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe your business challenge, current processes, or ask questions..."
              className="resize-none min-h-[60px] bg-input-background border-border"
              rows={2}
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={!inputValue.trim()}
              size="sm"
              className="shrink-0 h-[60px]"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex justify-between items-center mt-3 text-xs text-muted-foreground">
            <span>Press Enter to send, Shift+Enter for new line</span>
            <span>Powered by GPT-4</span>
          </div>
        </div>
      </div>

      {/* Requirements Panel */}
      <div className="w-96 border-l border-border bg-card/30 backdrop-blur-sm">
        <Card className="h-full border-0 bg-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Extracted Requirements
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              AI-identified key requirements from your conversation
            </p>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {requirements.length > 0 ? (
              requirements.map((req) => (
                <div
                  key={req.id}
                  className="p-3 rounded-lg border border-border bg-card/50 backdrop-blur-sm space-y-2"
                >
                  <div className="flex items-start gap-2">
                    {getStatusIcon(req.status)}
                    <p className="text-sm flex-1">{req.text}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${getPriorityColor(req.priority)}`}
                    >
                      {req.priority} priority
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {req.status}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Requirements will appear here as you describe your challenge</p>
              </div>
            )}

            {requirements.length > 0 && (
              <>
                <Separator />
                <div className="space-y-2">
                  <Button variant="default" className="w-full">
                    Proceed to Workflow Design
                  </Button>
                  <Button variant="outline" className="w-full">
                    Refine Requirements
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}