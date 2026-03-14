import React from 'react';
import { Check, Circle } from 'lucide-react';

export interface Step {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

interface ProgressStepsProps {
  steps: Step[];
  currentStep: number;
  variant?: 'default' | 'compact' | 'vertical';
  onStepClick?: (stepIndex: number) => void;
  allowSkip?: boolean;
}

/**
 * ProgressSteps - Beautiful step indicator with NovaNews branding
 */
export const ProgressSteps = ({
  steps,
  currentStep,
  variant = 'default',
  onStepClick,
  allowSkip = false,
}: ProgressStepsProps) => {
  const handleStepClick = (index: number) => {
    if (allowSkip && onStepClick) {
      onStepClick(index);
    } else if (onStepClick && index <= currentStep) {
      // Only allow clicking on completed or current steps
      onStepClick(index);
    }
  };

  if (variant === 'vertical') {
    return (
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isUpcoming = index > currentStep;
          const isClickable = allowSkip || index <= currentStep;

          return (
            <div
              key={step.id}
              className={`flex gap-4 ${isClickable ? 'cursor-pointer' : ''}`}
              onClick={() => handleStepClick(index)}
            >
              {/* Step indicator */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-gradient-to-br from-[#D3000D] to-[#D70025] text-white shadow-md'
                      : isCurrent
                      ? 'bg-white dark:bg-card border-4 border-[#D3000D] dark:border-[#D70025] text-[#D3000D] dark:text-[#D70025]'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {isCompleted ? (
                    <Check size={20} />
                  ) : (
                    <span className="font-bold">{index + 1}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-0.5 h-12 mt-2 ${
                      isCompleted
                        ? 'bg-gradient-to-b from-[#D3000D] to-[#D70025]'
                        : 'bg-gray-300 dark:bg-gray-700'
                    }`}
                  />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pb-8">
                <h3
                  className={`font-heading font-bold mb-1 ${
                    isCurrent
                      ? 'text-[#09082F] dark:text-white'
                      : isCompleted
                      ? 'text-gray-700 dark:text-gray-300'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {step.title}
                </h3>
                {step.description && (
                  <p
                    className={`text-sm ${
                      isCurrent
                        ? 'text-gray-600 dark:text-gray-400'
                        : 'text-gray-500 dark:text-gray-500'
                    }`}
                  >
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <React.Fragment key={step.id}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  isCompleted
                    ? 'bg-gradient-to-br from-[#D3000D] to-[#D70025] text-white'
                    : isCurrent
                    ? 'bg-white dark:bg-card border-2 border-[#D3000D] dark:border-[#D70025] text-[#D3000D] dark:text-[#D70025]'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                }`}
                title={step.title}
              >
                {isCompleted ? <Check size={16} /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 ${
                    isCompleted
                      ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025]'
                      : 'bg-gray-300 dark:bg-gray-700'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  // Default variant
  return (
    <div className="relative">
      {/* Progress line */}
      <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700">
        <div
          className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all duration-300"
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />
      </div>

      {/* Steps */}
      <div className="relative flex justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isUpcoming = index > currentStep;
          const isClickable = allowSkip || index <= currentStep;

          return (
            <div
              key={step.id}
              className={`flex flex-col items-center ${isClickable ? 'cursor-pointer' : ''}`}
              onClick={() => handleStepClick(index)}
            >
              {/* Step circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  isCompleted
                    ? 'bg-gradient-to-br from-[#D3000D] to-[#D70025] text-white shadow-lg scale-110'
                    : isCurrent
                    ? 'bg-white dark:bg-card border-4 border-[#D3000D] dark:border-[#D70025] text-[#D3000D] dark:text-[#D70025] shadow-md scale-110'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                }`}
              >
                {isCompleted ? <Check size={20} /> : index + 1}
              </div>

              {/* Step label */}
              <div className="mt-3 text-center max-w-[120px]">
                <p
                  className={`text-sm font-bold mb-1 ${
                    isCurrent
                      ? 'text-[#09082F] dark:text-white'
                      : isCompleted
                      ? 'text-gray-700 dark:text-gray-300'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {step.title}
                </p>
                {step.description && (
                  <p
                    className={`text-xs ${
                      isCurrent
                        ? 'text-gray-600 dark:text-gray-400'
                        : 'text-gray-500 dark:text-gray-500'
                    }`}
                  >
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * ProgressBar - Simple linear progress bar
 */
export const ProgressBar = ({
  progress,
  label,
  showPercentage = true,
  variant = 'default',
}: {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  variant?: 'default' | 'thin' | 'thick';
}) => {
  const heights = {
    thin: 'h-1',
    default: 'h-2',
    thick: 'h-4',
  };

  return (
    <div className="space-y-2">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between">
          {label && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-bold text-[#D3000D] dark:text-[#D70025]">
              {Math.round(progress)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden ${heights[variant]}`}>
        <div
          className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all duration-300 rounded-full"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
};

/**
 * CircularProgress - Circular progress indicator
 */
export const CircularProgress = ({
  progress,
  size = 120,
  strokeWidth = 8,
  label,
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-gray-700"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D3000D" />
            <stop offset="100%" stopColor="#D70025" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <span className="text-2xl font-bold text-[#09082F] dark:text-white">
          {Math.round(progress)}%
        </span>
        {label && (
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{label}</p>
        )}
      </div>
    </div>
  );
};
