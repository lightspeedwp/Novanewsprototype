import React from 'react';
import { Check, Circle, ChevronRight } from 'lucide-react';

interface Step {
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'dots' | 'numbers' | 'icons';
  clickable?: boolean;
  onStepClick?: (step: number) => void;
  showConnector?: boolean;
}

/**
 * Stepper - Step indicator with NovaNews branding
 */
export const Stepper = ({
  steps,
  currentStep,
  orientation = 'horizontal',
  variant = 'default',
  clickable = false,
  onStepClick,
  showConnector = true,
}: StepperProps) => {
  const isCompleted = (index: number) => index < currentStep;
  const isCurrent = (index: number) => index === currentStep;

  const handleStepClick = (index: number) => {
    if (clickable && onStepClick && (isCompleted(index) || isCurrent(index))) {
      onStepClick(index);
    }
  };

  if (orientation === 'vertical') {
    return (
      <div className="space-y-1">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-4">
            {/* Step Indicator */}
            <div className="flex flex-col items-center">
              <button
                onClick={() => handleStepClick(index)}
                disabled={!clickable || (!isCompleted(index) && !isCurrent(index))}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  isCompleted(index)
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                    : isCurrent(index)
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                } ${
                  clickable && (isCompleted(index) || isCurrent(index))
                    ? 'cursor-pointer hover:shadow-md'
                    : 'cursor-default'
                }`}
              >
                {variant === 'icons' && step.icon ? (
                  step.icon
                ) : isCompleted(index) ? (
                  <Check size={18} />
                ) : (
                  index + 1
                )}
              </button>

              {/* Connector Line */}
              {showConnector && index < steps.length - 1 && (
                <div
                  className={`w-0.5 h-16 mt-2 transition-all ${
                    isCompleted(index)
                      ? 'bg-gradient-to-b from-[#D3000D] to-[#D70025]'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )}
            </div>

            {/* Step Content */}
            <div className="flex-1 pb-16 last:pb-0">
              <h4
                className={`font-bold text-sm mb-1 ${
                  isCurrent(index)
                    ? 'text-gray-900 dark:text-white'
                    : isCompleted(index)
                    ? 'text-gray-700 dark:text-gray-300'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {step.label}
              </h4>
              {step.description && (
                <p
                  className={`text-sm ${
                    isCurrent(index) || isCompleted(index)
                      ? 'text-gray-600 dark:text-gray-400'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {step.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Horizontal orientation
  if (variant === 'dots') {
    return (
      <div className="flex items-center justify-center gap-2">
        {steps.map((step, index) => (
          <button
            key={index}
            onClick={() => handleStepClick(index)}
            disabled={!clickable || (!isCompleted(index) && !isCurrent(index))}
            className={`transition-all ${
              isCurrent(index)
                ? 'w-8 h-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full'
                : isCompleted(index)
                ? 'w-2 h-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full'
                : 'w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full'
            } ${
              clickable && (isCompleted(index) || isCurrent(index))
                ? 'cursor-pointer hover:scale-125'
                : 'cursor-default'
            }`}
            title={step.label}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between w-full">
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <div className="flex flex-col items-center flex-1">
            {/* Step Circle */}
            <button
              onClick={() => handleStepClick(index)}
              disabled={!clickable || (!isCompleted(index) && !isCurrent(index))}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                isCompleted(index)
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                  : isCurrent(index)
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
              } ${
                clickable && (isCompleted(index) || isCurrent(index))
                  ? 'cursor-pointer hover:shadow-md'
                  : 'cursor-default'
              }`}
            >
              {variant === 'icons' && step.icon ? (
                step.icon
              ) : isCompleted(index) ? (
                <Check size={18} />
              ) : (
                index + 1
              )}
            </button>

            {/* Step Label */}
            <div className="mt-2 text-center">
              <p
                className={`text-xs font-medium ${
                  isCurrent(index)
                    ? 'text-gray-900 dark:text-white'
                    : isCompleted(index)
                    ? 'text-gray-700 dark:text-gray-300'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {step.label}
              </p>
              {step.description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 hidden md:block">
                  {step.description}
                </p>
              )}
            </div>
          </div>

          {/* Connector Line */}
          {showConnector && index < steps.length - 1 && (
            <div
              className={`h-0.5 flex-1 mx-2 transition-all ${
                isCompleted(index)
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025]'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * SimpleStepper - Minimal step indicator
 */
export const SimpleStepper = ({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) => {
  return (
    <div className="flex items-center gap-2 text-sm">
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <span
            className={`${
              index === currentStep
                ? 'text-[#D3000D] dark:text-[#D70025] font-bold'
                : index < currentStep
                ? 'text-gray-600 dark:text-gray-400'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            {step}
          </span>
          {index < steps.length - 1 && (
            <ChevronRight size={14} className="text-gray-400" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * DotStepper - Compact dot indicator
 */
export const DotStepper = ({
  total,
  current,
  onDotClick,
}: {
  total: number;
  current: number;
  onDotClick?: (index: number) => void;
}) => {
  return (
    <Stepper
      steps={Array.from({ length: total }, (_, i) => ({ label: `Step ${i + 1}` }))}
      currentStep={current}
      variant="dots"
      clickable={!!onDotClick}
      onStepClick={onDotClick}
      showConnector={false}
    />
  );
};

/**
 * ProgressStepper - Stepper with progress percentage
 */
export const ProgressStepper = ({
  steps,
  currentStep,
}: {
  steps: Step[];
  currentStep: number;
}) => {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-bold text-[#D3000D] dark:text-[#D70025] min-w-[3rem] text-right">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Stepper */}
      <Stepper steps={steps} currentStep={currentStep} />
    </div>
  );
};

/**
 * CompactStepper - Compact step indicator
 */
export const CompactStepper = ({
  current,
  total,
}: {
  current: number;
  total: number;
}) => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
      <span className="font-bold text-[#D3000D] dark:text-[#D70025]">
        {current + 1}
      </span>
      <span className="text-gray-400">/</span>
      <span className="text-gray-600 dark:text-gray-400">{total}</span>
    </div>
  );
};

/**
 * NavigationStepper - Stepper with navigation buttons
 */
export const NavigationStepper = ({
  steps,
  currentStep,
  onNext,
  onPrevious,
  onStepChange,
}: {
  steps: Step[];
  currentStep: number;
  onNext?: () => void;
  onPrevious?: () => void;
  onStepChange?: (step: number) => void;
}) => {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="space-y-6">
      <Stepper
        steps={steps}
        currentStep={currentStep}
        clickable={!!onStepChange}
        onStepClick={onStepChange}
      />

      <div className="flex items-center justify-between">
        <button
          onClick={onPrevious}
          disabled={isFirstStep}
          className="px-6 py-3 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        <CompactStepper current={currentStep} total={steps.length} />

        <button
          onClick={onNext}
          disabled={isLastStep}
          className="px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-shadow"
        >
          {isLastStep ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};
