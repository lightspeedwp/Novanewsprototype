import React from 'react';

/**
 * LoadingSkeleton - Animated loading placeholders with NovaNews branding
 */
export const LoadingSkeleton = ({ 
  variant = 'card',
  count = 1,
  className = ''
}: { 
  variant?: 'card' | 'article' | 'list' | 'hero';
  count?: number;
  className?: string;
}) => {
  
  const CardSkeleton = () => (
    <div className="bg-white dark:bg-card rounded-lg overflow-hidden shadow-sm dark:shadow-[var(--shadow-dark-200)] animate-pulse">
      {/* Image placeholder */}
      <div className="w-full h-40 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-[length:200%_100%] animate-shimmer" />
      
      <div className="p-4 space-y-3">
        {/* Category badge */}
        <div className="h-4 w-16 bg-gradient-to-r from-[#D3000D]/20 to-[#D70025]/20 rounded" />
        
        {/* Title */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        </div>
        
        {/* Excerpt */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-full" />
          <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-5/6" />
        </div>
        
        {/* Meta */}
        <div className="h-3 w-24 bg-gray-100 dark:bg-gray-800 rounded" />
      </div>
    </div>
  );

  const ArticleSkeleton = () => (
    <div className="bg-white dark:bg-card rounded-lg p-8 shadow-sm dark:shadow-[var(--shadow-dark-200)] animate-pulse">
      {/* Title */}
      <div className="space-y-3 mb-6">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-full" />
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-4/5" />
      </div>
      
      {/* Meta */}
      <div className="flex gap-4 mb-6">
        <div className="h-4 w-32 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-4 w-24 bg-gray-100 dark:bg-gray-800 rounded" />
      </div>
      
      {/* Content lines */}
      <div className="space-y-3">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="h-4 bg-gray-100 dark:bg-gray-800 rounded" 
            style={{ width: i % 3 === 0 ? '95%' : '100%' }}
          />
        ))}
      </div>
    </div>
  );

  const ListSkeleton = () => (
    <div className="flex gap-3 py-3 border-b border-gray-200 dark:border-border animate-pulse">
      {/* Thumbnail */}
      <div className="w-20 h-20 flex-shrink-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded" />
      
      <div className="flex-1 space-y-2">
        {/* Category */}
        <div className="h-3 w-12 bg-[#D3000D]/20 rounded" />
        
        {/* Title */}
        <div className="space-y-1">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-4/5" />
        </div>
        
        {/* Meta */}
        <div className="h-2 w-20 bg-gray-100 dark:bg-gray-800 rounded" />
      </div>
    </div>
  );

  const HeroSkeleton = () => (
    <div className="relative w-full h-[440px] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-[length:200%_100%] animate-shimmer rounded-lg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
        {/* Category badge */}
        <div className="h-5 w-20 bg-white/20 rounded" />
        
        {/* Title */}
        <div className="space-y-2">
          <div className="h-8 bg-white/30 rounded w-3/4" />
          <div className="h-8 bg-white/30 rounded w-1/2" />
        </div>
        
        {/* Meta */}
        <div className="h-4 w-40 bg-white/20 rounded" />
      </div>
    </div>
  );

  const skeletonMap = {
    card: CardSkeleton,
    article: ArticleSkeleton,
    list: ListSkeleton,
    hero: HeroSkeleton,
  };

  const SkeletonComponent = skeletonMap[variant];

  return (
    <div className={className}>
      {[...Array(count)].map((_, i) => (
        <SkeletonComponent key={i} />
      ))}
    </div>
  );
};

/**
 * LoadingSpinner - Branded loading spinner with NovaNews colors
 */
export const LoadingSpinner = ({ 
  size = 'md',
  className = '' 
}: { 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        className="animate-spin"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="url(#nova-gradient)"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
        <defs>
          <linearGradient id="nova-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D3000D" />
            <stop offset="100%" stopColor="#D70025" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
