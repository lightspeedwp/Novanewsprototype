import React from 'react';
import { X, Check } from 'lucide-react';

interface ChipProps {
  label: string;
  variant?: 'filled' | 'outlined' | 'light';
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'gray';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onDelete?: () => void;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  avatar?: string;
}

/**
 * Chip - Compact element with NovaNews branding
 */
export const Chip = ({
  label,
  variant = 'filled',
  color = 'red',
  size = 'md',
  icon,
  onDelete,
  onClick,
  selected = false,
  disabled = false,
  avatar,
}: ChipProps) => {
  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-3 py-1 gap-1.5',
    lg: 'text-base px-4 py-1.5 gap-2',
  };

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16,
  };

  const avatarSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const colors = {
    filled: {
      red: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white',
      blue: 'bg-blue-600 text-white',
      green: 'bg-green-600 text-white',
      yellow: 'bg-yellow-600 text-white',
      purple: 'bg-purple-600 text-white',
      gray: 'bg-gray-600 text-white',
    },
    outlined: {
      red: 'border-2 border-[#D3000D] text-[#D3000D] dark:border-[#D70025] dark:text-[#D70025]',
      blue: 'border-2 border-blue-600 text-blue-600',
      green: 'border-2 border-green-600 text-green-600',
      yellow: 'border-2 border-yellow-600 text-yellow-600',
      purple: 'border-2 border-purple-600 text-purple-600',
      gray: 'border-2 border-gray-400 text-gray-600 dark:text-gray-400',
    },
    light: {
      red: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300',
      blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300',
      green: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300',
      yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300',
      purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300',
      gray: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    },
  };

  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center ${sizes[size]} font-medium rounded-full transition-all ${
        colors[variant][color]
      } ${onClick && !disabled ? 'cursor-pointer hover:shadow-md' : ''} ${
        disabled ? 'opacity-60 cursor-not-allowed' : ''
      } ${selected ? 'ring-2 ring-offset-2 ring-[#D3000D] dark:ring-[#D70025]' : ''}`}
    >
      {avatar && (
        <img
          src={avatar}
          alt=""
          className={`${avatarSizes[size]} rounded-full object-cover -ml-1`}
        />
      )}

      {icon && !avatar && (
        <span className="flex-shrink-0">{icon}</span>
      )}

      <span className="truncate">{label}</span>

      {selected && !onDelete && (
        <Check size={iconSizes[size]} className="flex-shrink-0" />
      )}

      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="flex-shrink-0 hover:opacity-80 transition-opacity"
          aria-label="Remove"
        >
          <X size={iconSizes[size]} />
        </button>
      )}
    </Component>
  );
};

/**
 * ChipGroup - Group of selectable chips
 */
export const ChipGroup = ({
  chips,
  selected,
  onChange,
  multiSelect = false,
  variant = 'light',
  color = 'red',
}: {
  chips: Array<{ value: string; label: string; icon?: React.ReactNode }>;
  selected?: string | string[];
  onChange?: (value: string | string[]) => void;
  multiSelect?: boolean;
  variant?: 'filled' | 'outlined' | 'light';
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'gray';
}) => {
  const handleClick = (value: string) => {
    if (!onChange) return;

    if (multiSelect) {
      const currentSelected = Array.isArray(selected) ? selected : [];
      const newSelected = currentSelected.includes(value)
        ? currentSelected.filter((v) => v !== value)
        : [...currentSelected, value];
      onChange(newSelected);
    } else {
      onChange(value);
    }
  };

  const isSelected = (value: string) => {
    if (Array.isArray(selected)) {
      return selected.includes(value);
    }
    return selected === value;
  };

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <Chip
          key={chip.value}
          label={chip.label}
          icon={chip.icon}
          variant={variant}
          color={color}
          selected={isSelected(chip.value)}
          onClick={() => handleClick(chip.value)}
        />
      ))}
    </div>
  );
};

/**
 * TagInput - Input with tag creation
 */
export const TagInput = ({
  tags,
  onAdd,
  onRemove,
  placeholder = 'Add tag...',
  maxTags,
}: {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  placeholder?: string;
  maxTags?: number;
}) => {
  const [inputValue, setInputValue] = React.useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      if (!maxTags || tags.length < maxTags) {
        onAdd(inputValue.trim());
        setInputValue('');
      }
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      onRemove(tags[tags.length - 1]);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-2 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg focus-within:border-[#D3000D] dark:focus-within:border-[#D70025] focus-within:ring-2 focus-within:ring-[#D3000D]/20 transition-all">
      {tags.map((tag, index) => (
        <Chip
          key={index}
          label={tag}
          variant="filled"
          size="sm"
          onDelete={() => onRemove(tag)}
        />
      ))}

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length === 0 ? placeholder : ''}
        disabled={maxTags ? tags.length >= maxTags : false}
        className="flex-1 min-w-[120px] px-2 py-1 bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
      />
    </div>
  );
};

/**
 * CategoryChip - Category tag for NovaNews
 */
export const CategoryChip = ({
  category,
  onClick,
  size = 'sm',
}: {
  category: string;
  onClick?: () => void;
  size?: 'sm' | 'md';
}) => {
  const categoryColors: Record<string, 'red' | 'blue' | 'green' | 'yellow' | 'purple'> = {
    Nuus: 'red',
    Sport: 'blue',
    Sake: 'green',
    Leefstyl: 'purple',
    Multimedia: 'yellow',
  };

  const color = categoryColors[category] || 'gray';

  return (
    <Chip
      label={category}
      variant="light"
      color={color}
      size={size}
      onClick={onClick}
    />
  );
};

/**
 * StatusChip - Status indicator chip
 */
export const StatusChip = ({
  status,
  size = 'sm',
}: {
  status: 'success' | 'error' | 'warning' | 'info' | 'pending';
  size?: 'sm' | 'md';
}) => {
  const statusConfig = {
    success: { label: 'Success', color: 'green' as const },
    error: { label: 'Error', color: 'red' as const },
    warning: { label: 'Warning', color: 'yellow' as const },
    info: { label: 'Info', color: 'blue' as const },
    pending: { label: 'Pending', color: 'gray' as const },
  };

  const config = statusConfig[status];

  return <Chip label={config.label} variant="light" color={config.color} size={size} />;
};

/**
 * CountChip - Chip with count/number
 */
export const CountChip = ({
  label,
  count,
  variant = 'filled',
  color = 'red',
}: {
  label?: string;
  count: number;
  variant?: 'filled' | 'outlined' | 'light';
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'gray';
}) => {
  return (
    <Chip
      label={label ? `${label} (${count})` : count.toString()}
      variant={variant}
      color={color}
      size="sm"
    />
  );
};

/**
 * FilterChip - Removable filter chip
 */
export const FilterChip = ({
  label,
  value,
  onRemove,
}: {
  label: string;
  value: string;
  onRemove: () => void;
}) => {
  return (
    <Chip
      label={`${label}: ${value}`}
      variant="light"
      color="gray"
      size="sm"
      onDelete={onRemove}
    />
  );
};

/**
 * FilterChipGroup - Group of active filters
 */
export const FilterChipGroup = ({
  filters,
  onClearAll,
}: {
  filters: Array<{ label: string; value: string; onRemove: () => void }>;
  onClearAll?: () => void;
}) => {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
      {filters.map((filter, index) => (
        <FilterChip key={index} {...filter} />
      ))}
      {onClearAll && filters.length > 1 && (
        <button
          onClick={onClearAll}
          className="text-sm text-[#D3000D] dark:text-[#D70025] hover:underline font-medium"
        >
          Clear all
        </button>
      )}
    </div>
  );
};
