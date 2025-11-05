import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Upload, FileText, CheckCircle2, AlertCircle, Clock, Brain, Settings, Users, Zap, Shield } from 'lucide-react';

interface ExtractionCategory {
  id: string;
  question: string;
  icon: React.ReactNode;
  importance: 'critical' | 'high' | 'medium';
  extractions: Extraction[];
  completeness: number;
}

interface Extraction {
  id: string;
  value: string;
  confidence: number;
  source: {
    page: number;
    type: 'direct_quote' | 'inferred';
    text: string;
  };
  businessImpact: string;
}

const mockCategories: ExtractionCategory[] = [
  {
    id: 'goals',
    question: "What's the Goal?",
    icon: <CheckCircle2 className="w-5 h-5" />,
    importance: 'critical',
    completeness: 85,
    extractions: [
      {
        id: '1',
        value: '95% accuracy required for all medical image classifications',
        confidence: 94,
        source: {
          page: 3,
          type: 'direct_quote',
          text: 'All medical image classifications must achieve minimum 95% accuracy'
        },
        businessImpact: 'Ensures diagnostic reliability and regulatory compliance'
      },
      {
        id: '2',
        value: 'HIPAA compliance mandatory for all patient data',
        confidence: 98,
        source: {
          page: 5,
          type: 'direct_quote',
          text: 'Patient data handling must comply with HIPAA regulations'
        },
        businessImpact: 'Avoids regulatory fines and maintains trust'
      }
    ]
  },
  {
    id: 'process',
    question: "How Do We Do It?",
    icon: <Settings className="w-5 h-5" />,
    importance: 'critical',
    completeness: 72,
    extractions: [
      {
        id: '3',
        value: '3-step annotation workflow: Initial review, Expert validation, Quality check',
        confidence: 89,
        source: {
          page: 7,
          type: 'inferred',
          text: 'Process involves multiple validation stages...'
        },
        businessImpact: 'Ensures consistent quality and reduces errors'
      }
    ]
  },
  {
    id: 'tools',
    question: "What Tools Do We Need?",
    icon: <Brain className="w-5 h-5" />,
    importance: 'high',
    completeness: 60,
    extractions: [
      {
        id: '4',
        value: 'AI pre-screening to reduce human workload by 60%',
        confidence: 76,
        source: {
          page: 12,
          type: 'direct_quote',
          text: 'AI assistance should reduce manual review time by approximately 60%'
        },
        businessImpact: 'Significant cost savings and faster turnaround'
      }
    ]
  },
  {
    id: 'people',
    question: "Who Does the Work?",
    icon: <Users className="w-5 h-5" />,
    importance: 'high',
    completeness: 45,
    extractions: [
      {
        id: '5',
        value: 'Board-certified radiologists required for final validation',
        confidence: 92,
        source: {
          page: 9,
          type: 'direct_quote',
          text: 'Final validation must be performed by board-certified radiologists'
        },
        businessImpact: 'Ensures clinical expertise and legal compliance'
      }
    ]
  },
  {
    id: 'performance',
    question: "How Fast & How Good?",
    icon: <Zap className="w-5 h-5" />,
    importance: 'high',
    completeness: 80,
    extractions: [
      {
        id: '6',
        value: '4-hour turnaround time for critical cases',
        confidence: 85,
        source: {
          page: 14,
          type: 'inferred',
          text: 'Critical cases need same-day completion within shift hours'
        },
        businessImpact: 'Meets clinical workflow requirements'
      }
    ]
  },
  {
    id: 'exceptions',
    question: "What If Something's Different?",
    icon: <Shield className="w-5 h-5" />,
    importance: 'medium',
    completeness: 30,
    extractions: [
      {
        id: '7',
        value: 'Escalation protocol for unclear or ambiguous cases',
        confidence: 68,
        source: {
          page: 18,
          type: 'inferred',
          text: 'Complex cases should be flagged for senior review'
        },
        businessImpact: 'Prevents errors in difficult edge cases'
      }
    ]
  }
];

export function GuidelineExtractionDemo() {
  const [isUploaded, setIsUploaded] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleUpload = () => {
    setIsExtracting(true);
    setTimeout(() => {
      setIsExtracting(false);
      setIsUploaded(true);
    }, 2000);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'confidence-high';
    if (confidence >= 70) return 'confidence-medium';
    return 'confidence-low';
  };

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'critical': return 'border-destructive text-destructive';
      case 'high': return 'border-warning text-warning';
      default: return 'border-muted-foreground text-muted-foreground';
    }
  };

  if (!isUploaded) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-heading-section text-foreground">Guideline Extraction System</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform unstructured annotation guidelines into structured, traceable intelligence. 
            Upload a PDF and watch AI extract 20+ categories of requirements with full source traceability.
          </p>
        </div>

        <Card className="glass-morphism-card p-12 text-center space-y-6 max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-heading-subsection">Upload Guideline Document</h3>
            <p className="text-muted-foreground">
              Supports PDF, Word, and text files up to 50MB
            </p>
          </div>

          {isExtracting ? (
            <div className="space-y-4">
              <div className="w-8 h-8 mx-auto">
                <div className="w-full h-full border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              </div>
              <p className="text-primary font-medium">Extracting guidelines...</p>
              <Progress value={65} className="h-2" />
            </div>
          ) : (
            <Button 
              onClick={handleUpload} 
              className="button-primary-sophisticated"
              size="lg"
            >
              <FileText className="w-5 h-5 mr-2" />
              Upload Medical Imaging Guidelines.pdf
            </Button>
          )}

          <div className="text-caption space-y-2">
            <p><strong>Time Savings:</strong> 2 days → 30 minutes</p>
            <p><strong>Extraction Accuracy:</strong> 95% completeness</p>
            <p><strong>Source Traceability:</strong> 100% linked to source</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading-section text-foreground">Extracted Guidelines</h2>
          <p className="text-muted-foreground">Medical Imaging Guidelines.pdf • 6 categories • 85% complete</p>
        </div>
        <Badge variant="secondary" className="status-completed">
          <CheckCircle2 className="w-4 h-4" />
          Ready for Review
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category List */}
        <div className="space-y-4">
          <h3 className="text-heading-subsection">Question Categories</h3>
          {mockCategories.map((category) => (
            <Card 
              key={category.id}
              className={`glass-morphism-card p-4 cursor-pointer transition-all duration-300 ${
                selectedCategory === category.id ? 'ring-2 ring-primary' : 'hover-sophisticated'
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`icon-container icon-container-sm ${
                  category.importance === 'critical' ? 'icon-confidence-low' :
                  category.importance === 'high' ? 'icon-confidence-medium' : 'icon-confidence-high'
                }`}>
                  {category.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-label truncate">{category.question}</h4>
                    <Badge variant="outline" className={`text-2xs ${getImportanceColor(category.importance)}`}>
                      {category.importance}
                    </Badge>
                  </div>
                  <Progress value={category.completeness} className="h-2 mb-2" />
                  <p className="text-caption">{category.extractions.length} extractions • {category.completeness}% complete</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Extraction Details */}
        <div className="lg:col-span-2">
          {selectedCategory ? (
            <div className="space-y-4">
              {(() => {
                const category = mockCategories.find(c => c.id === selectedCategory);
                if (!category) return null;

                return (
                  <>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="icon-container icon-container-md icon-confidence-high">
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="text-heading-subsection">{category.question}</h3>
                        <p className="text-body-small text-muted-foreground">
                          {category.extractions.length} requirements extracted
                        </p>
                      </div>
                    </div>

                    {category.extractions.map((extraction) => (
                      <Card key={extraction.id} className={`glass-gradient-${getConfidenceColor(extraction.confidence)} p-6 space-y-4`}>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-3">
                            <p className="text-body-small font-medium">{extraction.value}</p>
                            <p className="text-caption text-muted-foreground">{extraction.businessImpact}</p>
                          </div>
                          <Badge 
                            variant="secondary" 
                            className={`${
                              extraction.confidence >= 85 ? 'bg-confidence-high-subtle text-confidence-high' :
                              extraction.confidence >= 70 ? 'bg-confidence-medium-subtle text-confidence-medium' :
                              'bg-confidence-low-subtle text-confidence-low'
                            }`}
                          >
                            {extraction.confidence}% confidence
                          </Badge>
                        </div>

                        <div className="border-t border-border-subtle pt-3 space-y-2">
                          <div className="flex items-center gap-2 text-caption text-muted-foreground">
                            <FileText className="w-3 h-3" />
                            Page {extraction.source.page} • 
                            {extraction.source.type === 'direct_quote' ? (
                              <span className="text-confidence-high">Direct Quote</span>
                            ) : (
                              <span className="text-confidence-medium">Inferred</span>
                            )}
                          </div>
                          <p className="text-caption italic bg-muted/30 p-2 rounded border-l-2 border-muted">
                            "{extraction.source.text}..."
                          </p>
                        </div>
                      </Card>
                    ))}
                  </>
                );
              })()}
            </div>
          ) : (
            <Card className="glass-morphism-card p-12 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-muted/20 flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-heading-subsection mb-2">Select a Category</h3>
              <p className="text-muted-foreground">
                Choose a question category to view extracted requirements with source traceability
              </p>
            </Card>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <Card className="glass-morphism-card p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="metric-primary">17</div>
            <p className="text-caption text-muted-foreground">Total Extractions</p>
          </div>
          <div className="text-center">
            <div className="metric-success">95%</div>
            <p className="text-caption text-muted-foreground">Avg Confidence</p>
          </div>
          <div className="text-center">
            <div className="metric-insight">6/6</div>
            <p className="text-caption text-muted-foreground">Categories Complete</p>
          </div>
          <div className="text-center">
            <div className="metric-warning">30min</div>
            <p className="text-caption text-muted-foreground">Processing Time</p>
          </div>
        </div>
      </Card>
    </div>
  );
}