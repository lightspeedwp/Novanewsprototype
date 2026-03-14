import React, { useState } from 'react';

interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  label?: string;
  showValue?: boolean;
  showLabels?: boolean;
  disabled?: boolean;
  error?: string;
  required?: boolean;
  formatValue?: (value: number) => string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Slider - Range slider with NovaNews branding
 */
export const Slider = ({
  min = 0,
  max = 100,
  step = 1,
  value: controlledValue,
  defaultValue = min,
  onChange,
  label,
  showValue = true,
  showLabels = false,
  disabled = false,
  error,
  required = false,
  formatValue = (val) => val.toString(),
  size = 'md',
}: SliderProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    setInternalValue(newValue);
    onChange?.(newValue);
  };

  const percentage = ((value - min) / (max - min)) * 100;

  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  const thumbSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
            {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
          </label>
          {showValue && (
            <span className="text-sm font-bold text-[#D3000D] dark:text-[#D70025]">
              {formatValue(value)}
            </span>
          )}
        </div>
      )}

      <div className="relative">
        {/* Track */}
        <div
          className={`relative ${sizes[size]} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}
        >
          {/* Fill */}
          <div
            className={`absolute inset-y-0 left-0 bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={`absolute inset-0 w-full h-full opacity-0 cursor-pointer ${
            disabled ? 'cursor-not-allowed' : ''
          }`}
        />

        {/* Thumb */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 ${thumbSizes[size]} bg-white border-2 border-[#D3000D] dark:border-[#D70025] rounded-full shadow-md transition-all pointer-events-none ${
            disabled ? 'opacity-50' : 'hover:scale-110'
          }`}
          style={{ left: `calc(${percentage}% - ${size === 'sm' ? '6px' : size === 'lg' ? '10px' : '8px'})` }}
        />
      </div>

      {showLabels && (
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatValue(min)}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatValue(max)}
          </span>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
      )}
    </div>
  );
};

/**
 * RangeSlider - Dual thumb range slider
 */
export const RangeSlider = ({
  min = 0,
  max = 100,
  step = 1,
  value: controlledValue = [min, max],
  onChange,
  label,
  showValues = true,
  disabled = false,
  formatValue = (val) => val.toString(),
}: {
  min?: number;
  max?: number;
  step?: number;
  value?: [number, number];
  onChange?: (value: [number, number]) => void;
  label?: string;
  showValues?: boolean;
  disabled?: boolean;
  formatValue?: (value: number) => string;
}) => {
  const [minValue, maxValue] = controlledValue;

  const handleMinChange = (newMin: number) => {
    if (newMin <= maxValue) {
      onChange?.([newMin, maxValue]);
    }
  };

  const handleMaxChange = (newMax: number) => {
    if (newMax >= minValue) {
      onChange?.([minValue, newMax]);
    }
  };

  const minPercentage = ((minValue - min) / (max - min)) * 100;
  const maxPercentage = ((maxValue - min) / (max - min)) * 100;

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
          {showValues && (
            <span className="text-sm font-bold text-[#D3000D] dark:text-[#D70025]">
              {formatValue(minValue)} - {formatValue(maxValue)}
            </span>
          )}
        </div>
      )}

      <div className="relative h-2">
        {/* Track */}
        <div className="absolute inset-0 h-2 bg-gray-200 dark:bg-gray-700 rounded-full" />

        {/* Fill */}
        <div
          className="absolute inset-y-0 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full"
          style={{
            left: `${minPercentage}%`,
            right: `${100 - maxPercentage}%`,
          }}
        />

        {/* Min Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minValue}
          onChange={(e) => handleMinChange(Number(e.target.value))}
          disabled={disabled}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer pointer-events-auto"
        />

        {/* Max Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
          disabled={disabled}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer pointer-events-auto"
        />

        {/* Min Thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#D3000D] dark:border-[#D70025] rounded-full shadow-md pointer-events-none"
          style={{ left: `calc(${minPercentage}% - 8px)` }}
        />

        {/* Max Thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#D3000D] dark:border-[#D70025] rounded-full shadow-md pointer-events-none"
          style={{ left: `calc(${maxPercentage}% - 8px)` }}
        />
      </div>

      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formatValue(min)}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formatValue(max)}
        </span>
      </div>
    </div>
  );
};

/**
 * SteppedSlider - Slider with discrete steps
 */
export const SteppedSlider = ({
  steps,
  value,
  onChange,
  label,
  disabled = false,
}: {
  steps: Array<{ value: number; label: string }>;
  value?: number;
  onChange?: (value: number) => void;
  label?: string;
  disabled?: boolean;
}) => {
  const currentIndex = steps.findIndex((step) => step.value === value) || 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const index = Number(e.target.value);
    onChange?.(steps[index].value);
  };

  const percentage = (currentIndex / (steps.length - 1)) * 100;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}

      <div className="relative pb-6">
        {/* Track */}
        <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          {/* Fill */}
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Input */}
        <input
          type="range"
          min={0}
          max={steps.length - 1}
          step={1}
          value={currentIndex}
          onChange={handleChange}
          disabled={disabled}
          className={`absolute inset-0 w-full h-2 opacity-0 cursor-pointer ${
            disabled ? 'cursor-not-allowed' : ''
          }`}
        />

        {/* Steps */}
        <div className="absolute top-0 left-0 right-0 flex justify-between">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-3 h-3 rounded-full border-2 transition-all ${
                  index <= currentIndex
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] border-[#D3000D] dark:border-[#D70025]'
                    : 'bg-white dark:bg-card border-gray-300 dark:border-border'
                }`}
              />
              <span
                className={`mt-2 text-xs whitespace-nowrap ${
                  index === currentIndex
                    ? 'font-bold text-[#D3000D] dark:text-[#D70025]'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
