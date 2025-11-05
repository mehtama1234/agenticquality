import { useState, useEffect, ReactNode } from 'react';
import { Card, CardContent } from './card';
import { Button } from './button';
import { ShieldAlert, Bug, X } from 'lucide-react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isVisible) return null;

  return (
    <div className="md:hidden">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Bottom Sheet */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <Card className="bg-white border-t border-[#E5E7EB] rounded-t-xl shadow-lg">
          <CardContent className="p-0">
            {/* Drag handle */}
            <div className="flex justify-center py-3">
              <div className="w-10 h-1 bg-[#E5E7EB] rounded-full" />
            </div>
            
            {/* Header */}
            <div className="px-6 pb-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[18px] font-medium text-[#1A1A1A]">
                  {title}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Content */}
            <div className="px-6 pb-6 max-h-[60vh] overflow-y-auto">
              {children}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Specific bottom sheet for fixing problems
interface ProblemAction {
  id: string;
  icon: typeof ShieldAlert | typeof Bug;
  title: string;
  description: string;
  type: 'security' | 'error';
  onAction: () => void;
}

interface ProblemFixBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  problems: ProblemAction[];
}

export function ProblemFixBottomSheet({ isOpen, onClose, problems }: ProblemFixBottomSheetProps) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Fix these problems"
    >
      <div className="space-y-4">
        {problems.map((problem) => {
          const Icon = problem.icon;
          return (
            <div
              key={problem.id}
              className="flex items-start gap-3 p-4 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F9FAFB] transition-colors"
              onClick={problem.onAction}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                problem.type === 'security' ? 'text-red-600' : 'text-yellow-600'
              }`} />
              <div className="flex-1 min-w-0">
                <h4 className="text-[16px] font-medium text-[#1A1A1A] mb-1">
                  {problem.title}
                </h4>
                <p className="text-[14px] text-[#6B7280]">
                  {problem.description}
                </p>
              </div>
            </div>
          );
        })}
        
        <Button
          variant="outline"
          onClick={onClose}
          className="w-full h-11 text-[14px] border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB] mt-6"
        >
          Cancel
        </Button>
      </div>
    </BottomSheet>
  );
}