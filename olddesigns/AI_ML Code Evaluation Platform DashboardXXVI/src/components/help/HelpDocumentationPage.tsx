import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  HelpCircle,
  Search,
  Book,
  MessageCircle,
  Video,
  Download,
  ExternalLink,
  Star,
  Clock,
  Users,
  Lightbulb,
  FileText,
  Play
} from 'lucide-react';

/**
 * HelpDocumentationPage - Comprehensive help and documentation center
 * 
 * This component provides help resources including:
 * - Searchable documentation and guides
 * - Video tutorials and walkthroughs
 * - FAQs and troubleshooting
 * - Community support and contact options
 */

interface HelpArticle {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  popularity: number;
  lastUpdated: string;
  tags: string[];
}

interface VideoTutorial {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  category: string;
  views: number;
}

const mockArticles: HelpArticle[] = [
  {
    id: '1',
    title: 'Getting Started with Code Analysis',
    description: 'Learn the basics of setting up and running your first code analysis',
    category: 'Getting Started',
    readTime: '5 min',
    popularity: 95,
    lastUpdated: '2 days ago',
    tags: ['beginners', 'setup', 'analysis']
  },
  {
    id: '2',
    title: 'Understanding Quality Metrics',
    description: 'Deep dive into how quality scores are calculated and what they mean',
    category: 'Features',
    readTime: '8 min',
    popularity: 87,
    lastUpdated: '1 week ago',
    tags: ['metrics', 'quality', 'scores']
  },
  {
    id: '3',
    title: 'Troubleshooting Common Issues',
    description: 'Solutions to frequently encountered problems and error messages',
    category: 'Troubleshooting',
    readTime: '6 min',
    popularity: 92,
    lastUpdated: '3 days ago',
    tags: ['errors', 'troubleshooting', 'fixes']
  }
];

const mockTutorials: VideoTutorial[] = [
  {
    id: '1',
    title: 'Platform Overview: 15-Minute Quick Tour',
    description: 'Complete walkthrough of all major features and capabilities',
    duration: '15:30',
    thumbnail: '🎬',
    category: 'Overview',
    views: 1240
  },
  {
    id: '2',
    title: 'Setting Up Your First Analysis',
    description: 'Step-by-step guide to configuring and running code analysis',
    duration: '8:45',
    thumbnail: '⚙️',
    category: 'Getting Started',
    views: 856
  },
  {
    id: '3',
    title: 'Advanced Quality Configuration',
    description: 'Fine-tuning quality thresholds and custom rules',
    duration: '12:20',
    thumbnail: '🔧',
    category: 'Advanced',
    views: 432
  }
];

const faqs = [
  {
    question: 'How do I interpret quality scores?',
    answer: 'Quality scores range from 0-100 and represent the overall health of your code. Scores above 80 are considered good, while scores below 60 may need attention.'
  },
  {
    question: 'Can I customize the analysis rules?',
    answer: 'Yes, you can create custom rule sets and adjust thresholds in the Settings > Analysis Configuration section.'
  },
  {
    question: 'How often should I run code analysis?',
    answer: 'We recommend running analysis on every commit for continuous monitoring, or at minimum once per sprint cycle.'
  },
  {
    question: 'What programming languages are supported?',
    answer: 'We support 15+ languages including JavaScript, TypeScript, Python, Java, Go, Rust, and more. Check our documentation for the complete list.'
  }
];

function HelpArticleCard({ article }: { article: HelpArticle }) {
  return (
    <Card className="border-[#E5E7EB] hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">{article.title}</CardTitle>
            <CardDescription className="mt-1">
              {article.description}
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">
            {article.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime}
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3" />
              {article.popularity}% helpful
            </div>
            <span>Updated {article.lastUpdated}</span>
          </div>
          <Button variant="ghost" size="sm" className="text-xs">
            Read More
          </Button>
        </div>
        <div className="flex flex-wrap gap-1 mt-3">
          {article.tags.map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function VideoTutorialCard({ tutorial }: { tutorial: VideoTutorial }) {
  return (
    <Card className="border-[#E5E7EB] hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className="w-16 h-12 bg-[#F9FAFB] rounded-lg flex items-center justify-center text-2xl">
            {tutorial.thumbnail}
          </div>
          <div className="flex-1">
            <CardTitle className="text-base">{tutorial.title}</CardTitle>
            <CardDescription className="mt-1">
              {tutorial.description}
            </CardDescription>
          </div>
          <Play className="h-5 w-5 text-[#0066CC]" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
            <span>{tutorial.duration}</span>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {tutorial.views.toLocaleString()} views
            </div>
            <Badge variant="outline" className="text-xs">
              {tutorial.category}
            </Badge>
          </div>
          <Button size="sm" className="bg-[#0066CC] text-white gap-1">
            <Play className="h-3 w-3" />
            Watch
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function HelpDocumentationPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('articles');

  const filteredArticles = mockArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredTutorials = mockTutorials.filter(tutorial =>
    tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tutorial.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-[#0066CC]/10 rounded-full flex items-center justify-center mx-auto">
          <HelpCircle className="h-8 w-8 text-[#0066CC]" />
        </div>
        <div>
          <h1 className="text-xl font-medium text-[#1A1A1A]">Help & Documentation</h1>
          <p className="text-sm text-[#6B7280] mt-2">
            Find answers, learn new features, and get the most out of the platform
          </p>
        </div>
      </div>

      {/* Search */}
      <Card className="border-[#E5E7EB]">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
            <Input
              placeholder="Search documentation, tutorials, and FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Button variant="outline" className="h-auto p-4 gap-3">
          <Book className="h-5 w-5 text-[#0066CC]" />
          <div className="text-left">
            <div className="font-medium">Getting Started</div>
            <div className="text-xs text-[#6B7280]">Setup guides</div>
          </div>
        </Button>
        
        <Button variant="outline" className="h-auto p-4 gap-3">
          <Video className="h-5 w-5 text-[#22C55E]" />
          <div className="text-left">
            <div className="font-medium">Video Tutorials</div>
            <div className="text-xs text-[#6B7280]">Watch & learn</div>
          </div>
        </Button>
        
        <Button variant="outline" className="h-auto p-4 gap-3">
          <MessageCircle className="h-5 w-5 text-[#F59E0B]" />
          <div className="text-left">
            <div className="font-medium">Community</div>
            <div className="text-xs text-[#6B7280]">Ask questions</div>
          </div>
        </Button>
        
        <Button variant="outline" className="h-auto p-4 gap-3">
          <Download className="h-5 w-5 text-[#6B7280]" />
          <div className="text-left">
            <div className="font-medium">API Docs</div>
            <div className="text-xs text-[#6B7280]">Download PDF</div>
          </div>
        </Button>
      </div>

      {/* Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="tutorials">Tutorials</TabsTrigger>
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="space-y-6">
          {/* Popular Categories */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle>Popular Categories</CardTitle>
              <CardDescription>
                Browse documentation by topic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { name: 'Getting Started', count: 12 },
                  { name: 'Features', count: 28 },
                  { name: 'API Reference', count: 45 },
                  { name: 'Troubleshooting', count: 18 }
                ].map((category) => (
                  <Button key={category.name} variant="outline" className="h-auto p-3">
                    <div className="text-center">
                      <div className="font-medium text-sm">{category.name}</div>
                      <div className="text-xs text-[#6B7280]">{category.count} articles</div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Articles */}
          <div className="space-y-4">
            {filteredArticles.length === 0 ? (
              <Card className="border-[#E5E7EB]">
                <CardContent className="p-12 text-center">
                  <Search className="h-12 w-12 text-[#6B7280] mx-auto mb-4" />
                  <h3 className="text-base font-medium text-[#1A1A1A] mb-2">No articles found</h3>
                  <p className="text-sm text-[#6B7280]">Try adjusting your search terms or browse by category</p>
                </CardContent>
              </Card>
            ) : (
              filteredArticles.map((article) => (
                <HelpArticleCard key={article.id} article={article} />
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="tutorials" className="space-y-6">
          <div className="space-y-4">
            {filteredTutorials.length === 0 ? (
              <Card className="border-[#E5E7EB]">
                <CardContent className="p-12 text-center">
                  <Video className="h-12 w-12 text-[#6B7280] mx-auto mb-4" />
                  <h3 className="text-base font-medium text-[#1A1A1A] mb-2">No tutorials found</h3>
                  <p className="text-sm text-[#6B7280]">Try different search terms or browse all tutorials</p>
                </CardContent>
              </Card>
            ) : (
              filteredTutorials.map((tutorial) => (
                <VideoTutorialCard key={tutorial.id} tutorial={tutorial} />
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="faqs" className="space-y-6">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-[#E5E7EB]">
                <CardHeader>
                  <CardTitle className="text-base">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#6B7280]">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-[#E5E7EB]">
            <CardContent className="p-6 text-center">
              <Lightbulb className="h-12 w-12 text-[#F59E0B] mx-auto mb-4" />
              <h3 className="text-base font-medium text-[#1A1A1A] mb-2">
                Didn't find what you're looking for?
              </h3>
              <p className="text-sm text-[#6B7280] mb-4">
                Our support team is here to help with any questions you might have.
              </p>
              <Button className="gap-2 bg-[#0066CC] text-white">
                <MessageCircle className="h-4 w-4" />
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Support Channels
                </CardTitle>
                <CardDescription>
                  Get help through multiple channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Live Chat Support
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <FileText className="h-4 w-4" />
                  Submit Ticket
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Community Forum
                </Button>
              </CardContent>
            </Card>

            <Card className="border-[#E5E7EB]">
              <CardHeader>
                <CardTitle>Response Times</CardTitle>
                <CardDescription>
                  Expected response times by support tier
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Live Chat</span>
                  <span className="text-sm font-medium">&lt; 5 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Email Support</span>
                  <span className="text-sm font-medium">&lt; 4 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Feature Requests</span>
                  <span className="text-sm font-medium">&lt; 2 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Bug Reports</span>
                  <span className="text-sm font-medium">&lt; 1 day</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle>Before Contacting Support</CardTitle>
              <CardDescription>
                Help us help you faster with these tips
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-[#6B7280]">
                <li>• Check the FAQ section for common issues</li>
                <li>• Include your browser version and operating system</li>
                <li>• Provide steps to reproduce the issue</li>
                <li>• Include screenshots or error messages when possible</li>
                <li>• Mention your account email or organization name</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}