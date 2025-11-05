import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import CodeLensAnalyzer from '../src/components/codelens/CodeLensAnalyzer';
import { Code, Play, FileCode } from 'lucide-react';

const sampleCode = {
  javascript: `// Sample JavaScript code with various issues
const password = "admin123"; // Hardcoded password (Security Issue)

function inefficientSort(arr) {
  // O(n²) bubble sort (Performance Issue) 
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

// Missing documentation (Code Quality Issue)
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// SQL Injection vulnerability (Security Issue)
function getUser(userId) {
  const query = "SELECT * FROM users WHERE id = " + userId;
  return db.query(query);
}`,

  python: `# Sample Python code with various issues
import os

password = "admin123"  # Hardcoded password (Security Issue)

def inefficient_search(items, target):
    # O(n) search when could use binary search (Performance Issue)
    for i, item in enumerate(items):
        if item == target:
            return i
    return -1

class User:
    # Missing docstring (Code Quality Issue)
    def __init__(self, name, email):
        self.name = name
        self.email = email
    
    def get_by_id(self, user_id):
        # SQL Injection vulnerability (Security Issue)
        query = f"SELECT * FROM users WHERE id = {user_id}"
        return db.execute(query)`,

  typescript: `// Sample TypeScript code with various issues
interface User {
  id: number;
  name: string;
  email: string;
}

const API_KEY = "sk-1234567890abcdef"; // Hardcoded API key (Security Issue)

// Missing error handling (Code Quality Issue)
async function fetchUsers(): Promise<User[]> {
  const response = await fetch('/api/users');
  return response.json();
}

// Inefficient data processing (Performance Issue)
function processUsers(users: User[]): User[] {
  return users.filter(user => user.email.includes('@'))
              .map(user => ({ ...user, name: user.name.toUpperCase() }))
              .filter(user => user.name.length > 3);
}

// Missing input validation (Security Issue)
function updateUser(userId: string, userData: any): Promise<User> {
  return fetch(\`/api/users/\${userId}\`, {
    method: 'PUT',
    body: JSON.stringify(userData)
  }).then(res => res.json());
}`
};

export default function CodeLensDemo() {
  const [selectedLanguage, setSelectedLanguage] = useState<keyof typeof sampleCode>('javascript');
  const [code, setCode] = useState(sampleCode.javascript);
  const [showAnalyzer, setShowAnalyzer] = useState(false);

  const handleLanguageChange = (language: keyof typeof sampleCode) => {
    setSelectedLanguage(language);
    setCode(sampleCode[language]);
  };

  const handleStartAnalysis = () => {
    setShowAnalyzer(true);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-xl text-foreground">CodeLens Analyzer Demo</h1>
        <p className="text-sm text-muted-foreground">
          Interactive demonstration of the 22-analyzer CodeLens system
        </p>
      </div>

      {/* Code Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCode className="h-5 w-5" />
            Code Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Language:</span>
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="javascript">JavaScript</SelectItem>
                  <SelectItem value="python">Python</SelectItem>
                  <SelectItem value="typescript">TypeScript</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleStartAnalysis}
              className="gap-2"
              size="sm"
            >
              <Play className="h-4 w-4" />
              Analyze Code
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">
              Code to analyze (edit to see real-time changes):
            </label>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="font-mono text-sm min-h-[300px]"
              placeholder="Paste your code here..."
            />
          </div>

          <div className="text-xs text-muted-foreground">
            💡 The sample code contains intentional issues for demonstration:
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Security vulnerabilities (hardcoded secrets, SQL injection)</li>
              <li>Performance issues (inefficient algorithms)</li>
              <li>Code quality problems (missing documentation, poor error handling)</li>
              <li>Testing gaps (no test coverage indicators)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* CodeLens Analyzer Interface */}
      {showAnalyzer && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              CodeLens Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CodeLensAnalyzer
              code={code}
              language={selectedLanguage}
              onAnalysisComplete={(results) => {
                console.log('Demo: Analysis completed with', results.length, 'results');
              }}
              onIssueSelect={(issue) => {
                console.log('Demo: Issue selected:', issue.title);
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Integration Notes */}
      <Card className="bg-muted/20">
        <CardContent className="p-6">
          <h3 className="text-lg text-foreground mb-4">Integration Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-foreground mb-2">📊 Real-time Analysis</h4>
              <p className="text-muted-foreground">
                Progressive analysis with live updates as analyzers complete
              </p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">🔧 Auto-fix Actions</h4>
              <p className="text-muted-foreground">
                One-click fixes for common issues with preview and validation
              </p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">📚 Learning Mode</h4>
              <p className="text-muted-foreground">
                Detailed explanations and documentation links for each issue
              </p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">⚡ Performance Optimized</h4>
              <p className="text-muted-foreground">
                Lazy loading, optimistic updates, and efficient re-renders
              </p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">🎯 Category Filtering</h4>
              <p className="text-muted-foreground">
                Focus on specific types of issues with smart category grouping
              </p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">📱 Mobile Ready</h4>
              <p className="text-muted-foreground">
                Responsive design with touch-friendly controls and gestures
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}