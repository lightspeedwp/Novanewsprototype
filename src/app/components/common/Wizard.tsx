import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface WizardStep {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
  optional?: boolean;
}

interface WizardProps {
  steps: WizardStep[];
  onComplete: (data: any) => void;
  onCancel?: () => void;
  showStepNumbers?: boolean;
  allowSkip?: boolean;
  className?: string;
}

/**
 * Wizard - Multi-step wizard with NovaNews branding
 */
export const Wizard = ({
  steps,
  onComplete,
  onCancel,
  showStepNumbers = true,
  allowSkip = false,
  className = '',
}: WizardProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [wizardData, setWizardData] = useState<any>({});

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const isStepCompleted = (index: number) => completedSteps.has(index);

  const handleNext = () => {
    const newCompleted = new Set(completedSteps);
    newCompleted.add(currentStep);
    setCompletedSteps(newCompleted);

    if (isLastStep) {
      onComplete(wizardData);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    if (allowSkip && steps[currentStep].optional && !isLastStep) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStepClick = (index: number) => {
    // Only allow clicking on completed steps or the current step
    if (index <= currentStep || isStepCompleted(index - 1)) {
      setCurrentStep(index);
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <div className={`bg-white dark:bg-card rounded-lg shadow-lg ${className}`}>
      {/* Step indicators */}
      <div className="p-6 border-b border-gray-200 dark:border-border">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = isStepCompleted(index);
            const isAccessible = index <= currentStep || isCompleted;

            return (
              <React.Fragment key={step.id}>
                <button
                  onClick={() => handleStepClick(index)}
                  disabled={!isAccessible}
                  className={`flex flex-col items-center gap-2 transition-all ${
                    isAccessible ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                  }`}
                >
                  {/* Circle */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      isCompleted
                        ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                        : isActive
                        ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <Check size={20} />
                    ) : showStepNumbers ? (
                      index + 1
                    ) : (
                      step.icon
                    )}
                  </div>

                  {/* Label */}
                  <div className="text-center">
                    <p
                      className={`text-sm font-medium ${
                        isActive
                          ? 'text-gray-900 dark:text-white'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {step.title}
                    </p>
                    {step.optional && (
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Optional
                      </p>
                    )}
                  </div>
                </button>

                {/* Connector */}
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 transition-all ${
                      isStepCompleted(index)
                        ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025]'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {currentStepData.title}
          </h2>
          {currentStepData.description && (
            <p className="text-gray-600 dark:text-gray-400">
              {currentStepData.description}
            </p>
          )}
        </div>

        <div className="mb-6">{currentStepData.content}</div>
      </div>

      {/* Navigation */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-border flex items-center justify-between">
        <div>
          {!isFirstStep && (
            <button
              onClick={handlePrevious}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium inline-flex items-center gap-2"
            >
              <ChevronLeft size={18} />
              <span>Previous</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {onCancel && (
            <button
              onClick={onCancel}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium"
            >
              Cancel
            </button>
          )}

          {allowSkip && currentStepData.optional && !isLastStep && (
            <button
              onClick={handleSkip}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium"
            >
              Skip
            </button>
          )}

          <button
            onClick={handleNext}
            className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium inline-flex items-center gap-2"
          >
            <span>{isLastStep ? 'Complete' : 'Next'}</span>
            {!isLastStep && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * SimpleWizard - Minimal wizard
 */
export const SimpleWizard = ({
  steps,
  onComplete,
}: {
  steps: Array<{ title: string; content: React.ReactNode }>;
  onComplete: () => void;
}) => {
  const wizardSteps: WizardStep[] = steps.map((step, index) => ({
    id: `step-${index}`,
    title: step.title,
    content: step.content,
  }));

  return <Wizard steps={wizardSteps} onComplete={onComplete} showStepNumbers={true} />;
};

/**
 * ProgressWizard - Wizard with progress bar
 */
export const ProgressWizard = ({
  steps,
  currentStep,
  onStepChange,
}: {
  steps: WizardStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
}) => {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="text-sm font-medium text-[#D3000D] dark:text-[#D70025]">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step content */}
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          {steps[currentStep].title}
        </h3>
        {steps[currentStep].content}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onStepChange(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
        >
          <ChevronLeft size={18} />
          <span>Previous</span>
        </button>

        <button
          onClick={() => onStepChange(Math.min(steps.length - 1, currentStep + 1))}
          disabled={currentStep === steps.length - 1}
          className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
        >
          <span>Next</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

/**
 * VerticalWizard - Wizard with vertical step layout
 */
export const VerticalWizard = ({
  steps,
  currentStep,
  onStepChange,
}: {
  steps: WizardStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
}) => {
  return (
    <div className="grid md:grid-cols-[300px,1fr] gap-6">
      {/* Steps sidebar */}
      <div className="space-y-2">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <button
              key={step.id}
              onClick={() => onStepChange(index)}
              className={`w-full p-4 rounded-lg text-left transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-md'
                  : isCompleted
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                  : 'bg-white dark:bg-card border border-gray-200 dark:border-border text-gray-600 dark:text-gray-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    isActive || isCompleted
                      ? 'bg-white/20'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                >
                  {isCompleted ? <Check size={16} /> : index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-bold">{step.title}</p>
                  {step.description && (
                    <p className="text-xs opacity-80 mt-1">{step.description}</p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
        {steps[currentStep].content}
      </div>
    </div>
  );
};

/**
 * CompactWizard - Minimal wizard without visual steps
 */
export const CompactWizard = ({
  steps,
  currentStep,
  onNext,
  onPrevious,
}: {
  steps: React.ReactNode[];
  currentStep: number;
  onNext: () => void;
  onPrevious: () => void;
}) => {
  return (
    <div className="space-y-6">
      {/* Current step content */}
      <div>{steps[currentStep]}</div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-border">
        <button
          onClick={onPrevious}
          disabled={currentStep === 0}
          className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="text-sm text-gray-600 dark:text-gray-400">
          {currentStep + 1} / {steps.length}
        </div>

        <button
          onClick={onNext}
          disabled={currentStep === steps.length - 1}
          className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};
