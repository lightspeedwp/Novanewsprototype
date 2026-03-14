import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'gradient' | 'striped' | 'animated';
  color?: 'red' | 'green' | 'blue' | 'yellow';
}

/**
 * ProgressBar - Progress bar with NovaNews branding
 */
export const ProgressBar = ({
  value,
  max = 100,
  label,
  showPercentage = false,
  size = 'md',
  variant = 'gradient',
  color = 'red',
}: ProgressBarProps) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  const colors = {
    red: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
    green: 'bg-gradient-to-r from-[#10B981] to-[#059669]',
    blue: 'bg-gradient-to-r from-[#3B82F6] to-[#2563EB]',
    yellow: 'bg-gradient-to-r from-[#F59E0B] to-[#D97706]',
  };

  const solidColors = {
    red: 'bg-[#D3000D]',
    green: 'bg-green-600',
    blue: 'bg-blue-600',
    yellow: 'bg-yellow-600',
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-bold text-[#D3000D] dark:text-[#D70025]">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      <div className={`${sizes[size]} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
        <div
          className={`h-full transition-all duration-500 ${
            variant === 'gradient'
              ? colors[color]
              : variant === 'striped'
              ? `${solidColors[color]} bg-stripes`
              : variant === 'animated'
              ? `${colors[color]} animate-pulse`
              : solidColors[color]
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

/**
 * CircularProgress - Circular progress indicator
 */
export const CircularProgress = ({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  showPercentage = true,
  label,
  color = 'red',
}: {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  showPercentage?: boolean;
  label?: string;
  color?: 'red' | 'green' | 'blue' | 'yellow';
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const colors = {
    red: '#D3000D',
    green: '#10B981',
    blue: '#3B82F6',
    yellow: '#F59E0B',
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-gray-200 dark:text-gray-700"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors[color]}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showPercentage && (
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            {Math.round(percentage)}%
          </span>
        )}
        {label && (
          <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * StepProgress - Step-based progress indicator
 */
export const StepProgress = ({
  steps,
  currentStep,
  orientation = 'horizontal',
}: {
  steps: Array<{ label: string; description?: string }>;
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
}) => {
  if (orientation === 'vertical') {
    return (
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  index < currentStep
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                    : index === currentStep
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {index < currentStep ? <Check size={18} /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-0.5 h-12 mt-2 transition-all ${
                    index < currentStep
                      ? 'bg-gradient-to-b from-[#D3000D] to-[#D70025]'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )}
            </div>
            <div className="flex-1 pb-8">
              <h4
                className={`font-bold text-sm ${
                  index <= currentStep
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {step.label}
              </h4>
              {step.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {step.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <div className="flex flex-col items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                index < currentStep
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                  : index === currentStep
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
              }`}
            >
              {index < currentStep ? <Check size={18} /> : index + 1}
            </div>
            <p
              className={`text-xs mt-2 text-center ${
                index <= currentStep
                  ? 'text-gray-900 dark:text-white font-medium'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {step.label}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`h-0.5 flex-1 mx-2 transition-all ${
                index < currentStep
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
 * SkillBar - Skill level progress bar
 */
export const SkillBar = ({
  label,
  value,
  max = 100,
  color = 'red',
}: {
  label: string;
  value: number;
  max?: number;
  color?: 'red' | 'green' | 'blue' | 'yellow';
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </span>
        <span className="text-sm font-bold text-gray-900 dark:text-white">
          {value}/{max}
        </span>
      </div>
      <ProgressBar value={value} max={max} size="md" color={color} variant="gradient" />
    </div>
  );
};

/**
 * UploadProgress - File upload progress
 */
export const UploadProgress = ({
  fileName,
  progress,
  status = 'uploading',
}: {
  fileName: string;
  progress: number;
  status?: 'uploading' | 'success' | 'error';
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-900 dark:text-white truncate flex-1">
          {fileName}
        </p>
        <span
          className={`text-sm font-bold ${
            status === 'success'
              ? 'text-green-600 dark:text-green-400'
              : status === 'error'
              ? 'text-red-600 dark:text-red-400'
              : 'text-[#D3000D] dark:text-[#D70025]'
          }`}
        >
          {status === 'success' ? 'Complete' : status === 'error' ? 'Failed' : `${progress}%`}
        </span>
      </div>

      <ProgressBar
        value={progress}
        size="sm"
        variant={status === 'uploading' ? 'animated' : 'gradient'}
        color={status === 'success' ? 'green' : status === 'error' ? 'red' : 'red'}
      />

      {status === 'error' && (
        <p className="text-xs text-red-600 dark:text-red-400">
          Upload failed. Please try again.
        </p>
      )}
    </div>
  );
};

/**
 * Spinner - Loading spinner
 */
export const Spinner = ({
  size = 'md',
  color = 'red',
  label,
}: {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'red' | 'white' | 'gray';
  label?: string;
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colors = {
    red: 'border-[#D3000D] dark:border-[#D70025]',
    white: 'border-white',
    gray: 'border-gray-400',
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`${sizes[size]} border-4 ${colors[color]} border-t-transparent rounded-full animate-spin`}
      />
      {label && (
        <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      )}
    </div>
  );
};

/**
 * LoadingDots - Animated loading dots
 */
export const LoadingDots = ({
  size = 'md',
  color = 'red',
}: {
  size?: 'sm' | 'md' | 'lg';
  color?: 'red' | 'gray';
}) => {
  const sizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-3 h-3',
  };

  const colors = {
    red: 'bg-[#D3000D] dark:bg-[#D70025]',
    gray: 'bg-gray-400 dark:bg-gray-600',
  };

  return (
    <div className="flex items-center gap-1">
      <div className={`${sizes[size]} ${colors[color]} rounded-full animate-bounce`} style={{ animationDelay: '0ms' }} />
      <div className={`${sizes[size]} ${colors[color]} rounded-full animate-bounce`} style={{ animationDelay: '150ms' }} />
      <div className={`${sizes[size]} ${colors[color]} rounded-full animate-bounce`} style={{ animationDelay: '300ms' }} />
    </div>
  );
};

/**
 * ProgressRing - Compact circular progress
 */
export const ProgressRing = ({
  value,
  max = 100,
  size = 60,
  color = 'red',
}: {
  value: number;
  max?: number;
  size?: number;
  color?: 'red' | 'green' | 'blue';
}) => {
  return (
    <CircularProgress
      value={value}
      max={max}
      size={size}
      strokeWidth={6}
      showPercentage={false}
      color={color}
    />
  );
};
