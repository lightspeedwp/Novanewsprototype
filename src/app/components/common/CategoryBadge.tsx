import React from 'react';
import { Link } from './SafeLink';

interface CategoryBadgeProps {
  category: string;
  variant?: 'default' | 'nova' | 'outline' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
}

/**
 * CategoryBadge - Enhanced category badges with NovaNews styling
 */
export const CategoryBadge = ({ 
  category, 
  variant = 'nova',
  size = 'md',
  href,
  className = '' 
}: CategoryBadgeProps) => {
  
  // Size classes
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  // Variant classes
  const variantClasses = {
    default: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100',
    nova: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-medium shadow-sm hover:shadow-md',
    outline: 'border-2 border-[#D3000D] text-[#D3000D] dark:border-[#D70025] dark:text-[#D70025] hover:bg-[#D3000D] hover:text-white dark:hover:bg-[#D70025]',
    minimal: 'text-[#D3000D] dark:text-[#D70025] font-medium hover:underline',
  };

  const baseClasses = `inline-flex items-center font-heading uppercase tracking-wide transition-all duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  // Add rounded corners for non-minimal variants
  const roundedClass = variant !== 'minimal' ? 'rounded-md' : '';

  const content = (
    <span className={`${baseClasses} ${roundedClass}`}>
      {category}
    </span>
  );

  if (href) {
    return (
      <Link to={href} className="inline-block">
        {content}
      </Link>
    );
  }

  return content;
};

/**
 * FeaturedCategoryBadge - Special badge for featured content
 */
export const FeaturedCategoryBadge = ({ 
  category, 
  className = '' 
}: { category: string; className?: string }) => {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {/* Nova accent dot */}
      <div className="w-2 h-2 rounded-full bg-[#D3000D] animate-pulse"></div>
      <span className="text-sm font-heading font-bold uppercase tracking-wider text-[#D3000D] dark:text-[#D70025]">
        {category}
      </span>
    </div>
  );
};