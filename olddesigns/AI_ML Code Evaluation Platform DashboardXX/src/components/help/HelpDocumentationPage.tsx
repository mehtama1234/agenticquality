import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import {
  PlayCircle,
  BookOpen,
  MessageCircle,
  Search,
  ChevronDown,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

interface QuickLink {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  action: string;
  onClick: () => void;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  isExpanded: boolean;
}

export default function HelpDocumentationPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: '1',
      question: 'How do I choose the right AI model?',
      answer: 'Different models excel at different tasks. GPT-4 is best for complex code and security-sensitive tasks. GPT-3.5 works well for simple code generation and is more cost-effective.',
      isExpanded: true
    },
    {
      id: '2',
      question: 'Why did my code fail security checks?',
      answer: 'Security checks fail when the AI generates code with potential vulnerabilities like SQL injection, XSS attacks, or insecure authentication. Review the specific errors and use GPT-4 for better security awareness.',
      isExpanded: false
    },
    {
      id: '3',
      question: 'How can I reduce my AI costs?',
      answer: 'Use GPT-3.5 for simple tasks, set daily spending limits, enable auto-fix only for critical issues, and batch similar requests together to optimize API usage.',
      isExpanded: false
    },
    {
      id: '4',
      question: "What's the difference between auto-fix and manual fix?",
      answer: 'Auto-fix automatically applies suggested code changes, while manual fix shows you the suggestions for review before applying. Manual fix gives you more control but requires more time.',
      isExpanded: false
    }
  ]);

  const quickLinks: QuickLink[] = [
    {
      id: '1',
      title: 'Getting Started',
      description: '5 min video tutorial',
      icon: PlayCircle,
      action: 'Watch video →',
      onClick: () => console.log('Opening video tutorial')
    },
    {
      id: '2',
      title: 'User Guide',
      description: 'Complete documentation',
      icon: BookOpen,
      action: 'Read guide →',
      onClick: () => console.log('Opening user guide')
    },
    {
      id: '3',
      title: 'Contact Support',
      description: 'Get help from our team',
      icon: MessageCircle,
      action: 'Contact us →',
      onClick: () => console.log('Opening contact form')
    }
  ];

  const popularSearches = [
    'API key setup',
    'Reduce costs',
    'Security errors',
    'Model comparison'
  ];

  const toggleFAQ = (id: string) => {
    setFaqs(faqs.map(faq => 
      faq.id === id 
        ? { ...faq, isExpanded: !faq.isExpanded }
        : faq
    ));
  };

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <div className="space-y-2">
        <h1 className="text-[24px] font-normal text-[#1A1A1A]">
          Help & Documentation
        </h1>
        <p className="text-[14px] font-normal text-[#6B7280]">
          Everything you need to use AI Code Checker effectively
        </p>
      </div>

      {/* SECTION 1: Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-[18px] font-medium text-[#1A1A1A]">Quick Links</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Card 
                key={link.id} 
                className="bg-white border border-[#E5E7EB] shadow-none hover:shadow-sm transition-shadow cursor-pointer"
                onClick={link.onClick}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <Icon className="h-6 w-6 text-[#0066CC]" />
                    <div className="space-y-2">
                      <h3 className="text-[16px] font-medium text-[#1A1A1A]">
                        {link.title}
                      </h3>
                      <p className="text-[14px] text-[#6B7280]">
                        {link.description}
                      </p>
                    </div>
                    <Button
                      variant="link"
                      className="text-[#0066CC] p-0 h-auto font-normal gap-1"
                    >
                      {link.action}
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </motion.div>

      {/* SECTION 2: Common Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <h2 className="text-[18px] font-medium text-[#1A1A1A]">Common Questions</h2>
        
        <div className="space-y-2">
          {faqs.map((faq) => (
            <Collapsible
              key={faq.id}
              open={faq.isExpanded}
              onOpenChange={() => toggleFAQ(faq.id)}
            >
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-2 text-left font-normal p-4 h-auto bg-white border border-[#E5E7EB] hover:bg-[#F9FAFB]"
                >
                  {faq.isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-[#6B7280] flex-shrink-0" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#6B7280] flex-shrink-0" />
                  )}
                  <span className="text-[14px] text-[#1A1A1A]">{faq.question}</span>
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="bg-[#FAFAFA] p-4 border border-t-0 border-[#E5E7EB] rounded-b-lg">
                  <p className="text-[14px] text-[#1A1A1A] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </motion.div>

      {/* SECTION 3: Search Help */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-[18px] font-medium text-[#1A1A1A]">Search Help</h2>
        
        <Card className="bg-white border border-[#E5E7EB] shadow-none">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Search Input */}
              <div className="space-y-2">
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                    <Input
                      type="text"
                      placeholder="Search for help"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      className="pl-10 h-11 border-[#E5E7EB] bg-white"
                    />
                  </div>
                  <Button
                    onClick={handleSearch}
                    className="bg-[#0066CC] hover:bg-[#0052A3] text-white h-11 px-6"
                  >
                    Search
                  </Button>
                </div>
              </div>

              {/* Popular Searches */}
              <div className="space-y-3">
                <h3 className="text-[14px] font-medium text-[#1A1A1A]">
                  Popular searches:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchQuery(search)}
                      className="text-[12px] text-[#0066CC] hover:text-[#0052A3] bg-[#F0F9FF] hover:bg-[#E0F2FE] px-3 py-1 rounded-full border border-[#0066CC]/20 transition-colors"
                    >
                      • {search}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}