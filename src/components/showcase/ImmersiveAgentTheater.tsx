import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  Users, 
  Zap, 
  Brain, 
  Code, 
  TestTube, 
  Rocket, 
  CheckCircle,
  AlertTriangle,
  Clock,
  Star,
  Heart,
  Award,
  Target
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

interface AgentCharacter {
  id: string;
  name: string;
  role: string;
  personality: string;
  avatar: string;
  color: string;
  expertise: string[];
  mood: 'excited' | 'focused' | 'concerned' | 'proud' | 'curious';
  currentTask: string;
  progressLevel: number;
}

interface InteractionPoint {
  id: string;
  type: 'decision' | 'input' | 'review' | 'celebration';
  title: string;
  description: string;
  options?: string[];
  userChoice?: string;
  impact?: string;
}

interface TheaterStage {
  act: 'discovery' | 'research' | 'design' | 'implementation' | 'testing' | 'deployment';
  scene: string;
  title: string;
  description: string;
  characters: AgentCharacter[];
  narrative: string[];
  interactionPoints: InteractionPoint[];
  duration: number;
  progress: number;
}

interface TheaterState {
  currentStage: TheaterStage;
  isPlaying: boolean;
  playbackSpeed: number;
  volume: number;
  userChoices: Record<string, string>;
  storyProgress: number;
  emotionalInvestment: number;
  achievements: string[];
}

const ImmersiveAgentTheater: React.FC = () => {
  const [theaterState, setTheaterState] = useState<TheaterState>({
    currentStage: {} as TheaterStage,
    isPlaying: false,
    playbackSpeed: 1.0,
    volume: 0.8,
    userChoices: {},
    storyProgress: 0,
    emotionalInvestment: 75,
    achievements: ['First Agent Created', 'Research Master', 'Bug Squasher']
  });

  const [characters, setCharacters] = useState<AgentCharacter[]>([
    {
      id: 'alice',
      name: 'Alice',
      role: 'Research Specialist',
      personality: 'Curious and methodical',
      avatar: '👩‍🔬',
      color: 'bg-purple-500',
      expertise: ['Academic Papers', 'Algorithm Analysis', 'Best Practices'],
      mood: 'curious',
      currentTask: 'Analyzing latest transformer architectures',
      progressLevel: 85
    },
    {
      id: 'bob',
      name: 'Bob',
      role: 'Code Architect',
      personality: 'Pragmatic and efficient',
      avatar: '👨‍💻',
      color: 'bg-blue-500',
      expertise: ['System Design', 'Performance', 'Scalability'],
      mood: 'focused',
      currentTask: 'Designing agent communication protocols',
      progressLevel: 72
    },
    {
      id: 'carol',
      name: 'Carol',
      role: 'Quality Guardian',
      personality: 'Detail-oriented and caring',
      avatar: '👩‍🎯',
      color: 'bg-green-500',
      expertise: ['Testing', 'Validation', 'User Experience'],
      mood: 'concerned',
      currentTask: 'Running comprehensive test suites',
      progressLevel: 91
    },
    {
      id: 'dave',
      name: 'Dave',
      role: 'Deployment Expert',
      personality: 'Confident and reliable',
      avatar: '👨‍🚀',
      color: 'bg-orange-500',
      expertise: ['DevOps', 'Monitoring', 'Infrastructure'],
      mood: 'excited',
      currentTask: 'Preparing production environment',
      progressLevel: 68
    }
  ]);

  const stages: TheaterStage[] = [
    {
      act: 'discovery',
      scene: 'The Beginning',
      title: 'A New Challenge Appears',
      description: 'Your team discovers a complex annotation problem that needs an intelligent solution.',
      characters: characters.filter(c => ['alice', 'bob'].includes(c.id)),
      narrative: [
        'Alice: "I\'ve been analyzing the annotation guidelines... this is fascinating!"',
        'Bob: "The complexity is significant. We\'ll need multiple specialized agents."',
        'Alice: "I found 23 research papers that could inform our approach."',
        'Bob: "Let\'s start with the core requirements. What\'s the primary challenge?"'
      ],
      interactionPoints: [
        {
          id: 'challenge-type',
          type: 'decision',
          title: 'What type of challenge are you solving?',
          description: 'This will determine your agent development path',
          options: ['Document Classification', 'Image Analysis', 'Multi-Modal Processing', 'Quality Assurance'],
          impact: 'Shapes the entire development narrative'
        }
      ],
      duration: 30,
      progress: 0
    },
    {
      act: 'research',
      scene: 'Deep Investigation',
      title: 'Uncovering the Science',
      description: 'Alice leads the team through cutting-edge research to find the best approach.',
      characters: characters.filter(c => ['alice'].includes(c.id)),
      narrative: [
        'Alice: "I\'ve found something incredible! This new attention mechanism could improve accuracy by 34%."',
        'Alice: "There\'s also this active learning approach that reduces annotation needs by 67%."',
        'Alice: "Wait... look at this repository. It has exactly what we need, with 2.3k stars!"',
        'Alice: "The research is clear - we should combine transformer attention with uncertainty sampling."'
      ],
      interactionPoints: [
        {
          id: 'research-depth',
          type: 'input',
          title: 'How deep should we go?',
          description: 'Balance thoroughness with speed',
          options: ['Quick Overview', 'Standard Research', 'Deep Dive', 'Exhaustive Analysis']
        },
        {
          id: 'research-celebration',
          type: 'celebration',
          title: 'Breakthrough Moment!',
          description: 'Alice has found the perfect solution architecture'
        }
      ],
      duration: 45,
      progress: 25
    },
    {
      act: 'design',
      scene: 'Architectural Vision',
      title: 'Crafting the Blueprint',
      description: 'Bob translates research insights into elegant system architecture.',
      characters: characters.filter(c => ['bob', 'alice'].includes(c.id)),
      narrative: [
        'Bob: "Based on Alice\'s research, I\'m designing a modular architecture."',
        'Alice: "The attention mechanism goes here, and the active learning module here."',
        'Bob: "We\'ll need 4 specialized agents: Preprocessor, Classifier, Validator, and Optimizer."',
        'Bob: "Each agent will have clear interfaces and can be developed independently."',
        'Alice: "This design will allow us to implement the latest research findings effectively."'
      ],
      interactionPoints: [
        {
          id: 'architecture-review',
          type: 'review',
          title: 'Review the Architecture',
          description: 'Bob has created a comprehensive system design. What do you think?',
          options: ['Approve Design', 'Suggest Changes', 'Request Simplification', 'Add More Features']
        }
      ],
      duration: 35,
      progress: 50
    },
    {
      act: 'implementation',
      scene: 'Bringing Ideas to Life',
      title: 'Code Comes Alive',
      description: 'The team collaborates to implement the vision with precision and care.',
      characters: characters,
      narrative: [
        'Bob: "Starting with the core agent interfaces..."',
        'Alice: "I\'m implementing the research-backed algorithms."',
        'Carol: "I\'m writing tests as we go - quality first approach!"',
        'Dave: "Preparing the infrastructure for our agents."',
        'Bob: "The preprocessor agent is complete and performing beautifully."',
        'Alice: "Classification accuracy is already at 94% - better than expected!"'
      ],
      interactionPoints: [
        {
          id: 'implementation-pace',
          type: 'decision',
          title: 'Development Approach',
          description: 'How should the team proceed?',
          options: ['Fast Prototyping', 'Methodical Development', 'Test-Driven Development', 'Research-First Approach']
        },
        {
          id: 'first-success',
          type: 'celebration',
          title: 'First Agent Success!',
          description: 'Your first agent is working perfectly!'
        }
      ],
      duration: 60,
      progress: 75
    },
    {
      act: 'testing',
      scene: 'Quality Assurance',
      title: 'Ensuring Excellence',
      description: 'Carol leads comprehensive testing to ensure everything works flawlessly.',
      characters: characters.filter(c => ['carol', 'bob'].includes(c.id)),
      narrative: [
        'Carol: "Running the full test suite... all 247 tests passing!"',
        'Carol: "Edge case testing reveals some interesting scenarios."',
        'Bob: "I\'ll fix that edge case in the validator agent."',
        'Carol: "Performance tests show 23% better than requirements."',
        'Carol: "Security scans are clean. This system is robust!"',
        'Carol: "Quality score: 96/100. Ready for production!"'
      ],
      interactionPoints: [
        {
          id: 'quality-standards',
          type: 'decision',
          title: 'Quality Standards',
          description: 'Set the bar for quality acceptance',
          options: ['Good Enough (85%)', 'High Quality (90%)', 'Exceptional (95%)', 'Perfect (99%)']
        }
      ],
      duration: 40,
      progress: 90
    },
    {
      act: 'deployment',
      scene: 'Launch Day',
      title: 'Into the World',
      description: 'Dave orchestrates a smooth deployment as your agents go live.',
      characters: characters,
      narrative: [
        'Dave: "All systems green! Deploying to production..."',
        'Bob: "Monitoring dashboards are active."',
        'Alice: "The agents are learning from real data!"',
        'Carol: "Quality metrics are stable and strong."',
        'Dave: "Deployment complete! Your agents are now helping users worldwide."',
        'Everyone: "🎉 Success! Another amazing agent system is born!"'
      ],
      interactionPoints: [
        {
          id: 'deployment-celebration',
          type: 'celebration',
          title: 'Mission Accomplished!',
          description: 'Your agents are now live and helping users!'
        }
      ],
      duration: 25,
      progress: 100
    }
  ];

  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    setTheaterState(prev => ({
      ...prev,
      currentStage: stages[currentStageIndex]
    }));
  }, [currentStageIndex]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (theaterState.isPlaying) {
      interval = setInterval(() => {
        setTheaterState(prev => {
          const newProgress = Math.min(prev.currentStage.progress + (prev.playbackSpeed * 2), 100);
          const updatedStage = { ...prev.currentStage, progress: newProgress };
          
          // Auto-advance to next stage when current stage completes
          if (newProgress >= 100 && currentStageIndex < stages.length - 1) {
            setTimeout(() => {
              setCurrentStageIndex(prev => prev + 1);
              setTheaterState(prev => ({ ...prev, storyProgress: prev.storyProgress + (100 / stages.length) }));
            }, 2000);
          }
          
          return {
            ...prev,
            currentStage: updatedStage
          };
        });
      }, 500);
    }

    return () => clearInterval(interval);
  }, [theaterState.isPlaying, theaterState.playbackSpeed, currentStageIndex]);

  const handleInteractionChoice = (interactionId: string, choice: string) => {
    setTheaterState(prev => ({
      ...prev,
      userChoices: {
        ...prev.userChoices,
        [interactionId]: choice
      },
      emotionalInvestment: Math.min(prev.emotionalInvestment + 5, 100)
    }));

    // Update character moods based on choices
    if (choice && characters.length > 0) {
      setCharacters(prev => prev.map(char => ({
        ...char,
        mood: Math.random() > 0.5 ? 'excited' : 'proud'
      })));
    }
  };

  const togglePlayback = () => {
    setTheaterState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const changeStage = (direction: 'next' | 'prev') => {
    if (direction === 'next' && currentStageIndex < stages.length - 1) {
      setCurrentStageIndex(prev => prev + 1);
    } else if (direction === 'prev' && currentStageIndex > 0) {
      setCurrentStageIndex(prev => prev - 1);
    }
  };

  const getMoodEmoji = (mood: AgentCharacter['mood']) => {
    switch (mood) {
      case 'excited': return '🎉';
      case 'focused': return '🎯';
      case 'concerned': return '🤔';
      case 'proud': return '😊';
      case 'curious': return '🧐';
    }
  };

  const getActIcon = (act: TheaterStage['act']) => {
    switch (act) {
      case 'discovery': return <Target className="h-5 w-5" />;
      case 'research': return <Brain className="h-5 w-5" />;
      case 'design': return <Code className="h-5 w-5" />;
      case 'implementation': return <Zap className="h-5 w-5" />;
      case 'testing': return <TestTube className="h-5 w-5" />;
      case 'deployment': return <Rocket className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      {/* Theater Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              {getActIcon(theaterState.currentStage.act)}
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Agent Creation Theater
              </h1>
              <p className="text-purple-200">Experience the journey of bringing AI agents to life</p>
            </div>
          </div>
          
          {/* Playback Controls */}
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => changeStage('prev')}>
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={togglePlayback}>
              {theaterState.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={() => changeStage('next')}>
              <SkipForward className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 ml-4">
              <Volume2 className="h-4 w-4 text-purple-300" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={theaterState.volume}
                onChange={(e) => setTheaterState(prev => ({ ...prev, volume: parseFloat(e.target.value) }))}
                className="w-20"
              />
            </div>
          </div>
        </div>

        {/* Progress and Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-purple-300">Story Progress</div>
                  <div className="text-xl font-bold text-white">{Math.round(theaterState.storyProgress)}%</div>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
              <Progress value={theaterState.storyProgress} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-purple-300">Emotional Investment</div>
                  <div className="text-xl font-bold text-white">{theaterState.emotionalInvestment}%</div>
                </div>
                <Heart className="h-8 w-8 text-red-500" />
              </div>
              <Progress value={theaterState.emotionalInvestment} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-purple-300">Current Act</div>
                  <div className="text-lg font-bold text-white capitalize">{theaterState.currentStage.act}</div>
                </div>
                <div className="text-2xl">{currentStageIndex + 1}/6</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-purple-300">Achievements</div>
                  <div className="text-xl font-bold text-white">{theaterState.achievements.length}</div>
                </div>
                <Award className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Stage */}
        <div className="lg:col-span-2">
          <Card className="bg-slate-800/50 border-purple-500/20 mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-white mb-2">
                    {theaterState.currentStage.title}
                  </CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                    Act {currentStageIndex + 1}: {theaterState.currentStage.scene}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-purple-300">
                    {Math.round(theaterState.currentStage.progress)}%
                  </div>
                  <div className="text-sm text-slate-400">Complete</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-purple-100 mb-4">{theaterState.currentStage.description}</p>
              <Progress value={theaterState.currentStage.progress} className="mb-4" />
              
              {/* Characters in Scene */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Characters in Scene
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {theaterState.currentStage.characters?.map((character) => (
                    <div key={character.id} className={`p-3 rounded-lg ${character.color}/20 border ${character.color}/30`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{character.avatar}</span>
                        <div>
                          <div className="font-semibold text-white text-sm">{character.name}</div>
                          <div className="text-xs text-purple-200">{character.role}</div>
                        </div>
                      </div>
                      <div className="text-xs text-slate-300 mb-2">{character.currentTask}</div>
                      <div className="flex items-center justify-between">
                        <Progress value={character.progressLevel} className="flex-1 mr-2 h-2" />
                        <span className="text-xs text-purple-300">{getMoodEmoji(character.mood)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Narrative */}
              {theaterState.currentStage.narrative && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Dialogue</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {theaterState.currentStage.narrative.map((line, index) => (
                      <div key={index} className="bg-slate-700/30 rounded-lg p-3">
                        <p className="text-purple-100 text-sm">{line}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interaction Points */}
              {theaterState.currentStage.interactionPoints?.map((interaction) => (
                <Card key={interaction.id} className="bg-slate-700/30 border-yellow-500/30 mb-4">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      {interaction.type === 'decision' && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                      {interaction.type === 'celebration' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {interaction.type === 'input' && <Clock className="h-4 w-4 text-blue-500" />}
                      <h4 className="font-semibold text-white">{interaction.title}</h4>
                    </div>
                    <p className="text-purple-200 text-sm mb-3">{interaction.description}</p>
                    
                    {interaction.options && (
                      <div className="grid grid-cols-2 gap-2">
                        {interaction.options.map((option, index) => (
                          <Button
                            key={index}
                            variant={theaterState.userChoices[interaction.id] === option ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleInteractionChoice(interaction.id, option)}
                            className="text-left justify-start"
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    )}
                    
                    {interaction.type === 'celebration' && (
                      <div className="text-center py-4">
                        <div className="text-4xl mb-2">🎉</div>
                        <Button 
                          onClick={() => handleInteractionChoice(interaction.id, 'celebrated')}
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                        >
                          Celebrate!
                        </Button>
                      </div>
                    )}
                    
                    {interaction.impact && theaterState.userChoices[interaction.id] && (
                      <div className="mt-3 p-2 bg-blue-500/20 rounded border border-blue-500/30">
                        <p className="text-xs text-blue-200">Impact: {interaction.impact}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div>
          {/* Character Details */}
          <Card className="bg-slate-800/50 border-purple-500/20 mb-4">
            <CardHeader>
              <CardTitle className="text-white">Your Team</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {characters.map((character) => (
                  <div key={character.id} className="border-l-4 border-purple-500 pl-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{character.avatar}</span>
                      <div>
                        <div className="font-semibold text-white text-sm">{character.name}</div>
                        <div className="text-xs text-purple-300">{character.role}</div>
                      </div>
                      <span className="ml-auto text-sm">{getMoodEmoji(character.mood)}</span>
                    </div>
                    <div className="text-xs text-slate-300 mb-2">{character.personality}</div>
                    <Progress value={character.progressLevel} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {theaterState.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-slate-700/30 rounded">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-purple-100 text-sm">{achievement}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ImmersiveAgentTheater;