import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  group?: string;
}

interface DropdownProps {
  options: Option[];
  value?: string | string[];
  onChange: (value: string | string[]) => void;
  placeholder?: string;
  searchable?: boolean;
  multiple?: boolean;
  disabled?: boolean;
  error?: string;
  label?: string;
  required?: boolean;
  clearable?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Dropdown - Custom dropdown/select with NovaNews branding
 */
export const Dropdown = ({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchable = false,
  multiple = false,
  disabled = false,
  error,
  label,
  required = false,
  clearable = false,
  size = 'md',
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-5 py-3',
  };

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (optionValue: string) => {
    if (multiple) {
      const currentValues = Array.isArray(value) ? value : [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter((v) => v !== optionValue)
        : [...currentValues, optionValue];
      onChange(newValues);
    } else {
      onChange(optionValue);
      setIsOpen(false);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(multiple ? [] : '');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, searchable]);

  const filteredOptions = searchable
    ? options.filter((option) =>
        option.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options;

  const selectedOptions = options.filter((option) =>
    multiple
      ? Array.isArray(value) && value.includes(option.value)
      : option.value === value
  );

  const displayText = selectedOptions.length > 0
    ? selectedOptions.map((o) => o.label).join(', ')
    : placeholder;

  const hasValue = multiple
    ? Array.isArray(value) && value.length > 0
    : value !== undefined && value !== '';

  return (
    <div ref={dropdownRef} className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <button
        onClick={handleToggle}
        disabled={disabled}
        className={`w-full ${sizes[size]} bg-white dark:bg-card border rounded-lg flex items-center justify-between transition-all ${
          disabled
            ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60'
            : isOpen
            ? 'border-[#D3000D] dark:border-[#D70025] ring-2 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
            : error
            ? 'border-red-500 dark:border-red-500'
            : 'border-gray-300 dark:border-border hover:border-gray-400 dark:hover:border-gray-600'
        }`}
      >
        <span className={hasValue ? 'text-gray-900 dark:text-white' : 'text-gray-400'}>
          {displayText}
        </span>
        <div className="flex items-center gap-2">
          {clearable && hasValue && !disabled && (
            <X
              size={16}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              onClick={handleClear}
            />
          )}
          <ChevronDown
            size={20}
            className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl dark:shadow-[var(--shadow-dark-400)] max-h-60 overflow-hidden animate-fade-in">
          {searchable && (
            <div className="p-2 border-b border-gray-200 dark:border-border">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-border rounded-lg text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025]"
                />
              </div>
            </div>
          )}

          <div className="overflow-y-auto max-h-48">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                No options found
              </div>
            ) : (
              filteredOptions.map((option) => {
                const isSelected = multiple
                  ? Array.isArray(value) && value.includes(option.value)
                  : option.value === value;

                return (
                  <button
                    key={option.value}
                    onClick={() => !option.disabled && handleSelect(option.value)}
                    disabled={option.disabled}
                    className={`w-full px-4 py-2 flex items-center gap-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#D3000D]/10 dark:bg-[#D70025]/10 text-[#D3000D] dark:text-[#D70025]'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                    } ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {multiple && (
                      <div
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] border-[#D3000D] dark:border-[#D70025]'
                            : 'border-gray-300 dark:border-border'
                        }`}
                      >
                        {isSelected && <Check size={12} className="text-white" />}
                      </div>
                    )}
                    {option.icon && <span>{option.icon}</span>}
                    <span className="flex-1">{option.label}</span>
                    {!multiple && isSelected && (
                      <Check size={18} className="text-[#D3000D] dark:text-[#D70025]" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * SimpleSelect - Native select with NovaNews styling
 */
export const SimpleSelect = ({
  options,
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  label,
  required = false,
  size = 'md',
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  label?: string;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) => {
  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-5 py-3',
  };

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`w-full ${sizes[size]} bg-white dark:bg-card border rounded-lg text-gray-900 dark:text-white transition-all ${
          disabled
            ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60'
            : error
            ? 'border-red-500 dark:border-red-500'
            : 'border-gray-300 dark:border-border hover:border-gray-400 dark:hover:border-gray-600 focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20 dark:focus:ring-[#D70025]/20'
        } focus:outline-none`}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};

/**
 * GroupedDropdown - Dropdown with option groups
 */
export const GroupedDropdown = ({
  groups,
  value,
  onChange,
  placeholder = 'Select...',
  searchable = false,
}: {
  groups: Array<{
    label: string;
    options: Array<{ value: string; label: string; icon?: React.ReactNode }>;
  }>;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchable?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allOptions = groups.flatMap((group) => group.options);
  const selectedOption = allOptions.find((opt) => opt.value === value);

  const filteredGroups = searchable
    ? groups
        .map((group) => ({
          ...group,
          options: group.options.filter((option) =>
            option.label.toLowerCase().includes(searchQuery.toLowerCase())
          ),
        }))
        .filter((group) => group.options.length > 0)
    : groups;

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-2 bg-white dark:bg-card border rounded-lg flex items-center justify-between transition-all ${
          isOpen
            ? 'border-[#D3000D] dark:border-[#D70025] ring-2 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
            : 'border-gray-300 dark:border-border hover:border-gray-400 dark:hover:border-gray-600'
        }`}
      >
        <span className={selectedOption ? 'text-gray-900 dark:text-white' : 'text-gray-400'}>
          {selectedOption?.label || placeholder}
        </span>
        <ChevronDown
          size={20}
          className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl dark:shadow-[var(--shadow-dark-400)] max-h-60 overflow-hidden animate-fade-in">
          {searchable && (
            <div className="p-2 border-b border-gray-200 dark:border-border">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-border rounded-lg text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025]"
                />
              </div>
            </div>
          )}

          <div className="overflow-y-auto max-h-48">
            {filteredGroups.map((group, groupIndex) => (
              <div key={groupIndex}>
                <div className="px-4 py-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide bg-gray-50 dark:bg-gray-800">
                  {group.label}
                </div>
                {group.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full px-4 py-2 flex items-center gap-3 text-left transition-colors ${
                      option.value === value
                        ? 'bg-[#D3000D]/10 dark:bg-[#D70025]/10 text-[#D3000D] dark:text-[#D70025]'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    {option.icon && <span>{option.icon}</span>}
                    <span className="flex-1">{option.label}</span>
                    {option.value === value && (
                      <Check size={18} className="text-[#D3000D] dark:text-[#D70025]" />
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
