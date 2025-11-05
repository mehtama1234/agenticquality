import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { FileCode, Brain, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

interface QuickStartGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export function QuickStartGuide({ isOpen, onClose, onComplete }: QuickStartGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      type: 'welcome',
      title: 'Welcome to AI Code Checker',
      description: "Let's show you how to check if AI-written code works",
      content: null
    },
    {
      type: 'spotlight',
      title: 'Paste your code here',
      description: 'Drop in any AI-generated code to analyze',
      icon: FileCode,
      target: 'code-input'
    },
    {
      type: 'spotlight',
      title: 'Select an AI model',
      description: 'Choose which AI to test your code with',
      icon: Brain,
      target: 'model-select'
    },
    {
      type: 'spotlight',
      title: 'View your results',
      description: 'See what works, what failed, and why',
      icon: CheckCircle2,
      target: 'results-area'
    }
  ];

  // Handle escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentStepData = steps[currentStep];
  const isWelcomeStep = currentStepData.type === 'welcome';
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Semi-transparent backdrop */}
      <div 
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      
      {/* Content Card */}
      <Card className="relative bg-white border border-[#E5E7EB] shadow-lg w-[400px] max-w-[90vw] rounded-lg z-10">
        <CardContent className="p-8">
          {isWelcomeStep ? (
            // Welcome Step
            <div className="text-center space-y-6">
              <div className="space-y-3">
                <h2 className="text-[20px] font-normal text-[#1A1A1A]">
                  {currentStepData.title}
                </h2>
                <p className="text-[14px] font-normal text-[#6B7280]">
                  {currentStepData.description}
                </p>
              </div>
              
              {/* Progress Indicator */}
              <div className="flex justify-center gap-2 py-4">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentStep ? 'bg-[#0066CC]' : 'bg-[#E5E7EB]'
                    }`}
                  />
                ))}
              </div>
              
              {/* Actions */}
              <div className="flex justify-between items-center pt-2">
                <Button
                  variant="link"
                  onClick={handleSkip}
                  className="text-[#6B7280] p-0 h-auto text-[14px] font-normal"
                >
                  Skip tour
                </Button>
                <Button
                  onClick={handleNext}
                  className="bg-[#0066CC] hover:bg-[#0052A3] text-white px-6 text-[14px]"
                >
                  Start →
                </Button>
              </div>
            </div>
          ) : (
            // Spotlight Steps
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                {currentStepData.icon && (
                  <currentStepData.icon className="h-5 w-5 text-[#0066CC] flex-shrink-0 mt-1" />
                )}
                <div className="space-y-2 flex-1">
                  <h3 className="text-[18px] font-medium text-[#1A1A1A]">
                    {currentStepData.title}
                  </h3>
                  <p className="text-[14px] font-normal text-[#6B7280]">
                    {currentStepData.description}
                  </p>
                </div>
              </div>
              
              {/* Progress Indicator */}
              <div className="flex justify-center gap-2 py-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentStep ? 'bg-[#0066CC]' : 'bg-[#E5E7EB]'
                    }`}
                  />
                ))}
              </div>
              
              {/* Actions */}
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="text-[#6B7280] border-[#E5E7EB] hover:bg-[#F9FAFB] text-[14px]"
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  className="bg-[#0066CC] hover:bg-[#0052A3] text-white text-[14px]"
                >
                  {isLastStep ? (
                    'Done'
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}