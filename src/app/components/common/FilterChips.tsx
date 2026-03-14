import React from 'react';
import { X, Check } from 'lucide-react';

export interface FilterChip {
  id: string;
  label: string;
  count?: number;
  color?: string;
}

interface FilterChipsProps {
  chips: FilterChip[];
  selected: string[];
  onChange: (selected: string[]) => void;
  variant?: 'default' | 'checkbox' | 'radio' | 'tags';
  multiSelect?: boolean;
  showCount?: boolean;
}

/**
 * FilterChips - Interactive filter chips with NovaNews branding
 */
export const FilterChips = ({
  chips,
  selected,
  onChange,
  variant = 'default',
  multiSelect = true,
  showCount = false,
}: FilterChipsProps) => {
  const handleChipClick = (chipId: string) => {
    if (multiSelect) {
      // Multi-select mode
      if (selected.includes(chipId)) {
        onChange(selected.filter((id) => id !== chipId));
      } else {
        onChange([...selected, chipId]);
      }
    } else {
      // Single-select mode (radio behavior)
      onChange([chipId]);
    }
  };

  const handleClearAll = () => {
    onChange([]);
  };

  if (variant === 'tags') {
    return (
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => {
          const isSelected = selected.includes(chip.id);
          return (
            <button
              key={chip.id}
              onClick={() => handleChipClick(chip.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {chip.label}
              {showCount && chip.count !== undefined && (
                <span className={`text-xs ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                  ({chip.count})
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'checkbox') {
    return (
      <div className="space-y-2">
        {chips.map((chip) => {
          const isSelected = selected.includes(chip.id);
          return (
            <label
              key={chip.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-border hover:border-[#D3000D]/30 dark:hover:border-[#D70025]/30 cursor-pointer transition-all group"
            >
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                isSelected
                  ? 'bg-gradient-to-br from-[#D3000D] to-[#D70025] border-[#D3000D]'
                  : 'border-gray-300 dark:border-gray-600 group-hover:border-[#D3000D] dark:group-hover:border-[#D70025]'
              }`}>
                {isSelected && <Check size={14} className="text-white" />}
              </div>
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleChipClick(chip.id)}
                className="sr-only"
              />
              <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                {chip.label}
              </span>
              {showCount && chip.count !== undefined && (
                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {chip.count}
                </span>
              )}
            </label>
          );
        })}
      </div>
    );
  }

  if (variant === 'radio') {
    return (
      <div className="space-y-2">
        {chips.map((chip) => {
          const isSelected = selected.includes(chip.id);
          return (
            <label
              key={chip.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-border hover:border-[#D3000D]/30 dark:hover:border-[#D70025]/30 cursor-pointer transition-all group"
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                isSelected
                  ? 'border-[#D3000D] dark:border-[#D70025]'
                  : 'border-gray-300 dark:border-gray-600 group-hover:border-[#D3000D] dark:group-hover:border-[#D70025]'
              }`}>
                {isSelected && (
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025]"></div>
                )}
              </div>
              <input
                type="radio"
                checked={isSelected}
                onChange={() => handleChipClick(chip.id)}
                className="sr-only"
              />
              <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                {chip.label}
              </span>
              {showCount && chip.count !== undefined && (
                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {chip.count}
                </span>
              )}
            </label>
          );
        })}
      </div>
    );
  }

  // Default variant
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {chips.map((chip) => {
          const isSelected = selected.includes(chip.id);
          return (
            <button
              key={chip.id}
              onClick={() => handleChipClick(chip.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white border-transparent shadow-md'
                  : 'bg-white dark:bg-card text-gray-700 dark:text-gray-300 border-gray-200 dark:border-border hover:border-[#D3000D]/50 dark:hover:border-[#D70025]/50'
              }`}
            >
              {chip.label}
              {showCount && chip.count !== undefined && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  isSelected 
                    ? 'bg-white/20 text-white' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}>
                  {chip.count}
                </span>
              )}
              {isSelected && (
                <X size={14} className="hover:bg-white/20 rounded-full transition-colors" />
              )}
            </button>
          );
        })}
      </div>

      {/* Clear all button */}
      {multiSelect && selected.length > 0 && (
        <button
          onClick={handleClearAll}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
};

/**
 * FilterSection - Filter chips with header
 */
export const FilterSection = ({
  title,
  chips,
  selected,
  onChange,
  variant = 'default',
  multiSelect = true,
  showCount = false,
}: {
  title: string;
  chips: FilterChip[];
  selected: string[];
  onChange: (selected: string[]) => void;
  variant?: 'default' | 'checkbox' | 'radio' | 'tags';
  multiSelect?: boolean;
  showCount?: boolean;
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-1 h-6 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
        <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white">
          {title}
        </h3>
        {selected.length > 0 && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({selected.length} selected)
          </span>
        )}
      </div>
      <FilterChips
        chips={chips}
        selected={selected}
        onChange={onChange}
        variant={variant}
        multiSelect={multiSelect}
        showCount={showCount}
      />
    </div>
  );
};
