# Unified Main App Design System

## 🎨 Design Principles
All components follow the main app's clean, professional design using:
- **shadcn/ui components** (Card, Button, Badge, Separator, etc.)
- **Consistent color scheme** (--primary, --secondary, --muted)
- **Professional layout** with proper spacing and hierarchy
- **No flashy animations** - subtle, professional transitions only

---

## 📐 Standard Page Layout

```typescript
// Every page follows this structure:
export function PageName() {
  return (
    <div className="h-full flex flex-col">
      {/* Page Header */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Page Title</h1>
            <p className="text-muted-foreground">Description</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Secondary Action</Button>
            <Button>Primary Action</Button>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Content cards */}
        </div>
      </div>
    </div>
  );
}
```

---

## 🔧 Guidelines Intelligence Page (Main App Style)

```typescript
export function GuidelinesIntelligencePage() {
  return (
    <div className="h-full flex">
      {/* Left Panel - Upload & Progress */}
      <div className="w-80 border-r">
        <div className="p-4 border-b">
          <h2 className="font-medium">Guidelines Upload</h2>
        </div>
        <div className="p-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Upload Document</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <FileText className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Drop guidelines here or click to browse
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Extraction Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Extraction Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Workflow Steps</span>
                <Badge variant="secondary">12 found</Badge>
              </div>
              <Progress value={100} className="h-1" />
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Quality Requirements</span>
                <Badge variant="secondary">8 found</Badge>
              </div>
              <Progress value={100} className="h-1" />
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Agent Needs</span>
                <Badge variant="secondary">5 identified</Badge>
              </div>
              <Progress value={60} className="h-1" />
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Center - Extracted Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Extracted Workflow Steps</CardTitle>
                <Badge>Needs Review</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {workflowSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg border">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-medium">{i + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{step.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">Source: Page {step.page}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost">Edit</Button>
                    <Button size="sm" variant="ghost">Remove</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Right Panel - Actions */}
      <div className="w-80 border-l">
        <div className="p-4 border-b">
          <h2 className="font-medium">Validation Summary</h2>
        </div>
        <div className="p-4 space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Completeness</span>
                  <span className="font-medium">94%</span>
                </div>
                <Progress value={94} />
                <p className="text-xs text-muted-foreground">
                  Missing: Secondary review protocols
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Separator />
          
          <div className="space-y-2">
            <Button className="w-full" size="sm">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve & Continue
            </Button>
            <Button variant="outline" className="w-full" size="sm">
              Add Missing Requirements
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 🤖 Agent Creation Hub (Main App Style)

```typescript
export function AgentCreationPage() {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Create AI Agents</h1>
            <p className="text-muted-foreground">
              Based on your guidelines, 5 agents are needed
            </p>
          </div>
          <Badge variant="secondary" className="text-sm">
            3 from library • 2 custom needed
          </Badge>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Recommended Agents Section */}
          <div>
            <h2 className="text-lg font-medium mb-4">Recommended from Guidelines</h2>
            <div className="grid gap-4">
              {recommendedAgents.map(agent => (
                <Card key={agent.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{agent.requirement}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          From guideline page {agent.sourcePage}
                        </p>
                      </div>
                      {agent.matchFound ? (
                        <Badge variant="secondary">Match Found</Badge>
                      ) : (
                        <Badge variant="outline">Custom Needed</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {agent.matchFound ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Brain className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{agent.suggestedAgent.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {agent.suggestedAgent.accuracy}% accuracy • {agent.matchScore}% match
                              </p>
                            </div>
                          </div>
                          <Button size="sm">Use This</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Code className="mr-2 h-4 w-4" />
                          Write Custom Code
                        </Button>
                        <Button size="sm">
                          <Sparkles className="mr-2 h-4 w-4" />
                          Create with AI
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <Separator />
          
          {/* Library Agents Section */}
          <div>
            <h2 className="text-lg font-medium mb-4">Additional Agents from Library</h2>
            <div className="grid grid-cols-3 gap-4">
              {libraryAgents.map(agent => (
                <Card key={agent.id} className="cursor-pointer hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                        <agent.icon className="w-4 h-4" />
                      </div>
                      <CardTitle className="text-sm">{agent.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">{agent.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <Badge variant="secondary" className="text-xs">
                        {agent.accuracy}% accurate
                      </Badge>
                      <Button size="sm" variant="ghost">Add</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Action Bar */}
      <div className="border-t px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Selected: 4 agents (3 library, 1 custom)
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Back</Button>
            <Button>
              Continue to Workflow
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 🎭 Mode Switcher (Integrated in Header)

```typescript
// In AppShell header
<div className="flex items-center gap-2 px-2 py-1 bg-muted/50 rounded-lg">
  <Button
    variant={mode === 'demo' ? 'secondary' : 'ghost'}
    size="sm"
    onClick={() => setMode('demo')}
  >
    <PlayCircle className="mr-2 h-4 w-4" />
    Demo
  </Button>
  <Button
    variant={mode === 'production' ? 'secondary' : 'ghost'}
    size="sm"
    onClick={() => setMode('production')}
  >
    <Briefcase className="mr-2 h-4 w-4" />
    Production
  </Button>
</div>
```

---

## 🎨 Component Patterns

### Cards for Content Sections
```typescript
<Card>
  <CardHeader>
    <CardTitle>Section Title</CardTitle>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

### Status Indicators
```typescript
<Badge variant="secondary">In Progress</Badge>
<Badge variant="outline">Pending</Badge>
<Badge>Complete</Badge>
<Badge variant="destructive">Error</Badge>
```

### Action Buttons
```typescript
<Button>Primary Action</Button>
<Button variant="outline">Secondary</Button>
<Button variant="ghost">Tertiary</Button>
<Button variant="destructive">Danger</Button>
```

### Form Inputs
```typescript
<div className="space-y-2">
  <Label>Field Label</Label>
  <Input placeholder="Enter value..." />
  <p className="text-sm text-muted-foreground">Helper text</p>
</div>
```

---

## 🚫 What NOT to Include

- ❌ Gradient backgrounds (except subtle overlays)
- ❌ Animated transitions beyond 200ms
- ❌ Custom fonts (use Inter only)
- ❌ Bright colors (use muted palette)
- ❌ 3D effects or shadows beyond subtle borders
- ❌ Auto-playing animations
- ❌ Non-standard components

---

## ✅ Consistency Checklist

- [ ] Uses shadcn/ui components exclusively
- [ ] Follows main app color scheme
- [ ] Consistent spacing (p-4, p-6, gap-2, gap-4)
- [ ] Professional typography (text-sm, font-medium)
- [ ] Proper hierarchy with Cards
- [ ] Status shown with Badges
- [ ] Actions use Button variants
- [ ] Borders use border-border color
- [ ] Muted text uses text-muted-foreground