import React, { useState } from 'react';
import { Search, X, Filter, Calendar, Tag, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  variant?: 'default' | 'compact' | 'hero' | 'inline';
  showFilters?: boolean;
  filters?: {
    categories?: string[];
    dateRanges?: string[];
    tags?: string[];
  };
  onFilterChange?: (filters: any) => void;
}

/**
 * SearchBar - Advanced search component with NovaNews branding
 */
export const SearchBar = ({
  placeholder = 'Search articles...',
  onSearch,
  variant = 'default',
  showFilters = false,
  filters,
  onFilterChange,
}: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<any>({
    category: '',
    dateRange: '',
    tags: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch?.('');
  };

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...selectedFilters, [key]: value };
    setSelectedFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  if (variant === 'hero') {
    return (
      <div className="w-full">
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-2xl blur-xl opacity-20"></div>
            <div className="relative bg-white dark:bg-card rounded-2xl shadow-2xl dark:shadow-[var(--shadow-dark-500)] border border-gray-200 dark:border-border overflow-hidden">
              <div className="flex items-center gap-3 p-4">
                <Search size={24} className="text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={placeholder}
                  className="flex-1 bg-transparent text-lg text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    <X size={20} />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-xl hover:shadow-lg transition-shadow"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-10 pr-10 py-2 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025] transition-shadow"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
        {showFilters && (
          <button
            type="button"
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            className="px-4 py-2 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg text-gray-700 dark:text-gray-300 hover:border-[#D3000D]/50 dark:hover:border-[#D70025]/50 transition-colors"
          >
            <SlidersHorizontal size={18} />
          </button>
        )}
      </form>
    );
  }

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="relative w-full max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025] transition-shadow"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </form>
    );
  }

  // Default variant
  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative bg-white dark:bg-card rounded-lg shadow-md dark:shadow-[var(--shadow-dark-300)] border border-gray-200 dark:border-border overflow-hidden">
          <div className="flex items-center gap-3 p-4">
            <Search size={20} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X size={18} />
              </button>
            )}
            {showFilters && (
              <button
                type="button"
                onClick={() => setShowFilterPanel(!showFilterPanel)}
                className={`p-2 rounded-lg transition-colors ${
                  showFilterPanel
                    ? 'bg-[#D3000D] dark:bg-[#D70025] text-white'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                <Filter size={18} />
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-lg transition-shadow"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Filter Panel */}
      {showFilters && showFilterPanel && (
        <div className="mt-4 bg-white dark:bg-card rounded-lg shadow-md dark:shadow-[var(--shadow-dark-300)] border border-gray-200 dark:border-border p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category Filter */}
            {filters?.categories && (
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                  <Tag size={16} className="text-[#D3000D] dark:text-[#D70025]" />
                  Category
                </label>
                <select
                  value={selectedFilters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-background border border-gray-300 dark:border-border rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025]"
                >
                  <option value="">All Categories</option>
                  {filters.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Date Range Filter */}
            {filters?.dateRanges && (
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                  <Calendar size={16} className="text-[#D3000D] dark:text-[#D70025]" />
                  Date Range
                </label>
                <select
                  value={selectedFilters.dateRange}
                  onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-background border border-gray-300 dark:border-border rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025]"
                >
                  <option value="">All Time</option>
                  {filters.dateRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Tags Filter */}
            {filters?.tags && (
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                  <SlidersHorizontal size={16} className="text-[#D3000D] dark:text-[#D70025]" />
                  Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {filters.tags.map((tag) => {
                    const isSelected = selectedFilters.tags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          const newTags = isSelected
                            ? selectedFilters.tags.filter((t: string) => t !== tag)
                            : [...selectedFilters.tags, tag];
                          handleFilterChange('tags', newTags);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Clear Filters */}
          <button
            type="button"
            onClick={() => {
              setSelectedFilters({ category: '', dateRange: '', tags: [] });
              onFilterChange?.({ category: '', dateRange: '', tags: [] });
            }}
            className="mt-4 text-sm text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
