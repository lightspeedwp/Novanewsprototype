import React, { useState } from 'react';
import { Eye, EyeOff, Search, X, Check, AlertCircle, Mail, Phone, Lock, User } from 'lucide-react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outlined';
}

/**
 * Input - Enhanced text input with NovaNews branding
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      clearable = false,
      onClear,
      size = 'md',
      variant = 'default',
      className = '',
      value,
      onChange,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: 'text-sm px-3 py-1.5',
      md: 'text-base px-4 py-2',
      lg: 'text-lg px-5 py-3',
    };

    const variants = {
      default: 'bg-white dark:bg-card border border-gray-300 dark:border-border',
      filled: 'bg-gray-100 dark:bg-gray-800 border border-transparent',
      outlined: 'bg-transparent border-2 border-gray-300 dark:border-border',
    };

    const hasValue = value !== undefined && value !== '';

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {label}
            {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={`w-full ${sizes[size]} ${variants[variant]} ${
              leftIcon ? 'pl-10' : ''
            } ${rightIcon || clearable ? 'pr-10' : ''} ${
              error
                ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500'
                : 'focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20 dark:focus:ring-[#D70025]/20'
            } ${
              disabled
                ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60'
                : ''
            } rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 transition-all focus:outline-none ${className}`}
            {...props}
          />

          {clearable && hasValue && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X size={18} />
            </button>
          )}

          {rightIcon && !clearable && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {rightIcon}
            </div>
          )}

          {error && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
              <AlertCircle size={18} />
            </div>
          )}
        </div>

        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
            <AlertCircle size={14} />
            {error}
          </p>
        )}

        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * PasswordInput - Password input with visibility toggle
 */
export const PasswordInput = ({
  label = 'Password',
  showStrength = false,
  ...props
}: Omit<InputProps, 'type'> & { showStrength?: boolean }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);

  const calculateStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z\d]/.test(password)) score++;
    return score;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (showStrength) {
      setStrength(calculateStrength(e.target.value));
    }
    props.onChange?.(e);
  };

  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = [
    'bg-red-500',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-lime-500',
    'bg-green-500',
  ];

  return (
    <div>
      <Input
        {...props}
        label={label}
        type={showPassword ? 'text' : 'password'}
        leftIcon={<Lock size={18} />}
        rightIcon={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
        onChange={handleChange}
      />

      {showStrength && props.value && (
        <div className="mt-2">
          <div className="flex gap-1 mb-1">
            {[0, 1, 2, 3, 4].map((index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-all ${
                  index < strength ? strengthColors[strength - 1] : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
          {strength > 0 && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Password strength: {strengthLabels[strength - 1]}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * SearchInput - Search input with icon
 */
export const SearchInput = ({
  onSearch,
  placeholder = 'Search...',
  ...props
}: Omit<InputProps, 'leftIcon' | 'type'> & { onSearch?: (value: string) => void }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch((e.target as HTMLInputElement).value);
    }
  };

  return (
    <Input
      {...props}
      type="search"
      placeholder={placeholder}
      leftIcon={<Search size={18} />}
      onKeyDown={handleKeyDown}
      clearable
    />
  );
};

/**
 * EmailInput - Email input with validation icon
 */
export const EmailInput = ({
  label = 'Email',
  ...props
}: Omit<InputProps, 'type' | 'leftIcon'>) => {
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const showValidIcon = props.value && isValidEmail(props.value as string);

  return (
    <Input
      {...props}
      type="email"
      label={label}
      leftIcon={<Mail size={18} />}
      rightIcon={showValidIcon ? <Check size={18} className="text-green-600" /> : undefined}
    />
  );
};

/**
 * PhoneInput - Phone number input
 */
export const PhoneInput = ({
  label = 'Phone Number',
  ...props
}: Omit<InputProps, 'type' | 'leftIcon'>) => {
  return (
    <Input
      {...props}
      type="tel"
      label={label}
      leftIcon={<Phone size={18} />}
      placeholder="+27 12 345 6789"
    />
  );
};

/**
 * UsernameInput - Username input
 */
export const UsernameInput = ({
  label = 'Username',
  ...props
}: Omit<InputProps, 'leftIcon'>) => {
  return (
    <Input
      {...props}
      label={label}
      leftIcon={<User size={18} />}
      placeholder="johndoe"
    />
  );
};

/**
 * PrefixInput - Input with prefix text
 */
export const PrefixInput = ({
  prefix,
  ...props
}: InputProps & { prefix: string }) => {
  return (
    <div className="w-full">
      {props.label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {props.label}
          {props.required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <div className="flex">
        <span className="inline-flex items-center px-4 bg-gray-100 dark:bg-gray-800 border border-r-0 border-gray-300 dark:border-border rounded-l-lg text-gray-600 dark:text-gray-400 text-sm font-medium">
          {prefix}
        </span>
        <Input
          {...props}
          label={undefined}
          className="rounded-l-none"
        />
      </div>
    </div>
  );
};

/**
 * SuffixInput - Input with suffix text
 */
export const SuffixInput = ({
  suffix,
  ...props
}: InputProps & { suffix: string }) => {
  return (
    <div className="w-full">
      {props.label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {props.label}
          {props.required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <div className="flex">
        <Input
          {...props}
          label={undefined}
          className="rounded-r-none"
        />
        <span className="inline-flex items-center px-4 bg-gray-100 dark:bg-gray-800 border border-l-0 border-gray-300 dark:border-border rounded-r-lg text-gray-600 dark:text-gray-400 text-sm font-medium">
          {suffix}
        </span>
      </div>
    </div>
  );
};
