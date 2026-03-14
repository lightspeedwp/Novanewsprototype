import React from 'react';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  animation?: 'pulse' | 'wave' | 'none';
  className?: string;
}

/**
 * Skeleton - Loading placeholder with NovaNews branding
 */
export const Skeleton = ({
  width = '100%',
  height = '1rem',
  variant = 'rectangular',
  animation = 'pulse',
  className = '',
}: SkeletonProps) => {
  const variants = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: '',
    rounded: 'rounded-lg',
  };

  const animations = {
    pulse: 'animate-pulse',
    wave: 'animate-shimmer',
    none: '',
  };

  const widthStyle = typeof width === 'number' ? `${width}px` : width;
  const heightStyle = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`bg-gray-200 dark:bg-gray-700 ${variants[variant]} ${animations[animation]} ${className}`}
      style={{ width: widthStyle, height: heightStyle }}
    />
  );
};

/**
 * SkeletonText - Text line skeleton
 */
export const SkeletonText = ({
  lines = 1,
  width = '100%',
  lastLineWidth = '70%',
}: {
  lines?: number;
  width?: string;
  lastLineWidth?: string;
}) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          width={index === lines - 1 && lines > 1 ? lastLineWidth : width}
          height="1rem"
          variant="text"
        />
      ))}
    </div>
  );
};

/**
 * SkeletonAvatar - Avatar skeleton
 */
export const SkeletonAvatar = ({
  size = 'md',
}: {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) => {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
  };

  return <Skeleton width={sizes[size]} height={sizes[size]} variant="circular" />;
};

/**
 * SkeletonButton - Button skeleton
 */
export const SkeletonButton = ({
  size = 'md',
  fullWidth = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}) => {
  const sizes = {
    sm: { width: '80px', height: '32px' },
    md: { width: '100px', height: '40px' },
    lg: { width: '120px', height: '48px' },
  };

  return (
    <Skeleton
      width={fullWidth ? '100%' : sizes[size].width}
      height={sizes[size].height}
      variant="rounded"
    />
  );
};

/**
 * SkeletonCard - Card skeleton
 */
export const SkeletonCard = ({
  hasImage = true,
  hasAvatar = false,
  lines = 3,
}: {
  hasImage?: boolean;
  hasAvatar?: boolean;
  lines?: number;
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden">
      {hasImage && <Skeleton height="200px" variant="rectangular" animation="wave" />}

      <div className="p-6 space-y-4">
        {hasAvatar && (
          <div className="flex items-center gap-3">
            <SkeletonAvatar size="md" />
            <div className="flex-1 space-y-2">
              <Skeleton width="120px" height="1rem" />
              <Skeleton width="80px" height="0.875rem" />
            </div>
          </div>
        )}

        <div className="space-y-3">
          <Skeleton width="60%" height="1.5rem" />
          <SkeletonText lines={lines} />
        </div>

        <div className="flex gap-2">
          <SkeletonButton size="md" />
          <SkeletonButton size="md" />
        </div>
      </div>
    </div>
  );
};

/**
 * SkeletonArticle - Article skeleton (NovaNews)
 */
export const SkeletonArticle = ({
  variant = 'default',
}: {
  variant?: 'default' | 'featured' | 'compact';
}) => {
  if (variant === 'featured') {
    return (
      <div className="space-y-6">
        <Skeleton height="400px" variant="rounded" animation="wave" />
        <div className="space-y-4">
          <Skeleton width="100px" height="1.25rem" />
          <Skeleton width="90%" height="2rem" />
          <SkeletonText lines={2} />
          <div className="flex items-center gap-3">
            <SkeletonAvatar size="sm" />
            <Skeleton width="150px" height="1rem" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex gap-4">
        <Skeleton width="120px" height="80px" variant="rounded" />
        <div className="flex-1 space-y-2">
          <Skeleton width="100%" height="1rem" />
          <Skeleton width="80%" height="1rem" />
          <Skeleton width="100px" height="0.875rem" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Skeleton height="240px" variant="rounded" animation="wave" />
      <div className="space-y-3">
        <Skeleton width="80px" height="1rem" />
        <Skeleton width="100%" height="1.5rem" />
        <SkeletonText lines={2} lastLineWidth="60%" />
        <div className="flex items-center gap-3 pt-2">
          <SkeletonAvatar size="sm" />
          <Skeleton width="120px" height="0.875rem" />
        </div>
      </div>
    </div>
  );
};

/**
 * SkeletonList - List of skeleton items
 */
export const SkeletonList = ({
  count = 3,
  spacing = 'md',
}: {
  count?: number;
  spacing?: 'sm' | 'md' | 'lg';
}) => {
  const spacings = {
    sm: 'space-y-2',
    md: 'space-y-4',
    lg: 'space-y-6',
  };

  return (
    <div className={spacings[spacing]}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          <SkeletonAvatar size="md" />
          <div className="flex-1 space-y-2">
            <Skeleton width="60%" height="1rem" />
            <Skeleton width="40%" height="0.875rem" />
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * SkeletonTable - Table skeleton
 */
export const SkeletonTable = ({
  rows = 5,
  columns = 4,
  hasHeader = true,
}: {
  rows?: number;
  columns?: number;
  hasHeader?: boolean;
}) => {
  return (
    <div className="space-y-4">
      {hasHeader && (
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, index) => (
            <Skeleton key={index} height="1rem" width="80%" />
          ))}
        </div>
      )}

      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="grid gap-4"
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton key={colIndex} height="1rem" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * SkeletonForm - Form skeleton
 */
export const SkeletonForm = ({
  fields = 3,
}: {
  fields?: number;
}) => {
  return (
    <div className="space-y-6">
      {Array.from({ length: fields }).map((_, index) => (
        <div key={index} className="space-y-2">
          <Skeleton width="120px" height="1rem" />
          <Skeleton height="2.5rem" variant="rounded" />
        </div>
      ))}

      <div className="flex gap-3">
        <SkeletonButton size="lg" />
        <SkeletonButton size="lg" />
      </div>
    </div>
  );
};

/**
 * SkeletonGrid - Grid of skeleton cards
 */
export const SkeletonGrid = ({
  count = 6,
  columns = 3,
}: {
  count?: number;
  columns?: 2 | 3 | 4;
}) => {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} hasImage={true} lines={2} />
      ))}
    </div>
  );
};

/**
 * SkeletonProfile - User profile skeleton
 */
export const SkeletonProfile = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-6">
        <Skeleton width={120} height={120} variant="circular" />
        <div className="flex-1 space-y-4">
          <Skeleton width="200px" height="2rem" />
          <SkeletonText lines={2} width="60%" />
          <div className="flex gap-3">
            <SkeletonButton size="md" />
            <SkeletonButton size="md" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="space-y-2 text-center">
            <Skeleton width="60px" height="2rem" className="mx-auto" />
            <Skeleton width="80px" height="1rem" className="mx-auto" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-4">
        <Skeleton width="150px" height="1.5rem" />
        <SkeletonText lines={4} />
      </div>
    </div>
  );
};

/**
 * SkeletonComment - Comment skeleton
 */
export const SkeletonComment = ({
  nested = false,
}: {
  nested?: boolean;
}) => {
  return (
    <div className={nested ? 'ml-12' : ''}>
      <div className="flex gap-3">
        <SkeletonAvatar size="md" />
        <div className="flex-1 space-y-3">
          <div className="space-y-2">
            <Skeleton width="150px" height="1rem" />
            <SkeletonText lines={2} />
          </div>
          <div className="flex gap-4">
            <Skeleton width="60px" height="0.875rem" />
            <Skeleton width="60px" height="0.875rem" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * SkeletonNewsFeed - News feed skeleton (NovaNews)
 */
export const SkeletonNewsFeed = ({
  count = 5,
}: {
  count?: number;
}) => {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonArticle key={index} variant={index === 0 ? 'featured' : 'default'} />
      ))}
    </div>
  );
};
