import React from 'react';
import { Check, Minus } from 'lucide-react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'switch';
}

/**
 * Checkbox - Custom checkbox with NovaNews branding
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      error,
      indeterminate = false,
      size = 'md',
      variant = 'default',
      className = '',
      checked,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: { box: 'w-4 h-4', text: 'text-sm', icon: 14 },
      md: { box: 'w-5 h-5', text: 'text-base', icon: 16 },
      lg: { box: 'w-6 h-6', text: 'text-lg', icon: 18 },
    };

    const config = sizes[size];

    if (variant === 'switch') {
      return (
        <label
          className={`inline-flex items-center gap-3 cursor-pointer ${
            disabled ? 'opacity-60 cursor-not-allowed' : ''
          }`}
        >
          <div className="relative">
            <input
              ref={ref}
              type="checkbox"
              checked={checked}
              disabled={disabled}
              className="sr-only peer"
              {...props}
            />
            <div
              className={`${
                size === 'sm' ? 'w-9 h-5' : size === 'lg' ? 'w-14 h-7' : 'w-11 h-6'
              } bg-gray-200 dark:bg-gray-700 rounded-full peer-checked:bg-gradient-to-r peer-checked:from-[#D3000D] peer-checked:to-[#D70025] transition-all ${
                disabled ? '' : 'peer-focus:ring-2 peer-focus:ring-[#D3000D]/20 dark:peer-focus:ring-[#D70025]/20'
              }`}
            />
            <div
              className={`absolute ${
                size === 'sm' ? 'w-4 h-4 top-0.5 left-0.5' : 
                size === 'lg' ? 'w-6 h-6 top-0.5 left-0.5' : 
                'w-5 h-5 top-0.5 left-0.5'
              } bg-white rounded-full shadow transition-transform ${
                checked
                  ? size === 'sm' ? 'translate-x-4' : size === 'lg' ? 'translate-x-7' : 'translate-x-5'
                  : 'translate-x-0'
              }`}
            />
          </div>

          {label && (
            <div className="flex-1">
              <div className={`font-medium text-gray-900 dark:text-white ${config.text}`}>
                {label}
              </div>
              {description && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {description}
                </p>
              )}
            </div>
          )}
        </label>
      );
    }

    return (
      <label
        className={`inline-flex items-start gap-3 cursor-pointer ${
          disabled ? 'opacity-60 cursor-not-allowed' : ''
        } ${className}`}
      >
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            className="sr-only peer"
            {...props}
          />
          <div
            className={`${config.box} border-2 rounded ${
              checked || indeterminate
                ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] border-[#D3000D] dark:border-[#D70025]'
                : 'bg-white dark:bg-card border-gray-300 dark:border-border'
            } ${
              disabled
                ? ''
                : 'peer-focus:ring-2 peer-focus:ring-[#D3000D]/20 dark:peer-focus:ring-[#D70025]/20'
            } transition-all flex items-center justify-center`}
          >
            {checked && <Check size={config.icon} className="text-white" />}
            {indeterminate && !checked && <Minus size={config.icon} className="text-white" />}
          </div>
        </div>

        {label && (
          <div className="flex-1">
            <div className={`font-medium text-gray-900 dark:text-white ${config.text}`}>
              {label}
            </div>
            {description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {description}
              </p>
            )}
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

/**
 * CheckboxGroup - Group of checkboxes
 */
export const CheckboxGroup = ({
  label,
  options,
  value = [],
  onChange,
  error,
  required,
  disabled,
  size = 'md',
  variant = 'default',
}: {
  label?: string;
  options: Array<{ value: string; label: string; description?: string; disabled?: boolean }>;
  value?: string[];
  onChange: (value: string[]) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'switch';
}) => {
  const handleChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange([...value, optionValue]);
    } else {
      onChange(value.filter((v) => v !== optionValue));
    }
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <div className="space-y-2">
        {options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            description={option.description}
            checked={value.includes(option.value)}
            onChange={(e) => handleChange(option.value, e.target.checked)}
            disabled={disabled || option.disabled}
            size={size}
            variant={variant}
          />
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};

/**
 * Radio - Custom radio button
 */
export const Radio = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      error,
      size = 'md',
      className = '',
      checked,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: { box: 'w-4 h-4', dot: 'w-2 h-2', text: 'text-sm' },
      md: { box: 'w-5 h-5', dot: 'w-2.5 h-2.5', text: 'text-base' },
      lg: { box: 'w-6 h-6', dot: 'w-3 h-3', text: 'text-lg' },
    };

    const config = sizes[size];

    return (
      <label
        className={`inline-flex items-start gap-3 cursor-pointer ${
          disabled ? 'opacity-60 cursor-not-allowed' : ''
        } ${className}`}
      >
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            ref={ref}
            type="radio"
            checked={checked}
            disabled={disabled}
            className="sr-only peer"
            {...props}
          />
          <div
            className={`${config.box} border-2 rounded-full ${
              checked
                ? 'bg-white dark:bg-card border-[#D3000D] dark:border-[#D70025]'
                : 'bg-white dark:bg-card border-gray-300 dark:border-border'
            } ${
              disabled
                ? ''
                : 'peer-focus:ring-2 peer-focus:ring-[#D3000D]/20 dark:peer-focus:ring-[#D70025]/20'
            } transition-all flex items-center justify-center`}
          >
            {checked && (
              <div
                className={`${config.dot} bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full`}
              />
            )}
          </div>
        </div>

        {label && (
          <div className="flex-1">
            <div className={`font-medium text-gray-900 dark:text-white ${config.text}`}>
              {label}
            </div>
            {description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {description}
              </p>
            )}
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
        )}
      </label>
    );
  }
);

Radio.displayName = 'Radio';

/**
 * RadioGroup - Group of radio buttons
 */
export const RadioGroup = ({
  label,
  options,
  value,
  onChange,
  error,
  required,
  disabled,
  size = 'md',
  orientation = 'vertical',
}: {
  label?: string;
  options: Array<{ value: string; label: string; description?: string; disabled?: boolean }>;
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
}) => {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <div
        className={`${
          orientation === 'horizontal' ? 'flex flex-wrap gap-4' : 'space-y-2'
        }`}
      >
        {options.map((option) => (
          <Radio
            key={option.value}
            name={label}
            label={option.label}
            description={option.description}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            disabled={disabled || option.disabled}
            size={size}
          />
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 mt-2">{error}</p>
      )}
    </div>
  );
};
