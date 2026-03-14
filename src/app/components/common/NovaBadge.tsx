import React from 'react';

interface NovaBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * NovaBadge - A decorative brand element using NovaNews colors
 * Can be used as a visual accent throughout the site
 */
export const NovaBadge = ({ size = 'md', className = '' }: NovaBadgeProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      {/* Diamond shape with gradient */}
      <div className="absolute inset-0 rotate-45 rounded-sm bg-gradient-to-br from-[#D3000D] to-[#D70025] shadow-md"></div>
      {/* Navy accent dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 rounded-full bg-[#09082F]"></div>
    </div>
  );
};

/**
 * NovaStripe - A horizontal brand accent stripe
 */
export const NovaStripe = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`h-1 bg-gradient-to-r from-[#D3000D] via-[#D70025] to-[#09082F] ${className}`} />
  );
};

/**
 * NovaCorner - A corner accent for cards/sections
 */
export const NovaCorner = ({ position = 'top-left', className = '' }: { position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; className?: string }) => {
  const positionClasses = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-right': 'bottom-0 right-0',
  };

  return (
    <div className={`absolute ${positionClasses[position]} w-12 h-12 ${className}`}>
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        {position === 'top-left' && (
          <>
            <path d="M0 0 L48 0 L0 48 Z" fill="#D3000D" opacity="0.1" />
            <path d="M0 0 L12 0 L0 12 Z" fill="#D3000D" />
          </>
        )}
        {position === 'top-right' && (
          <>
            <path d="M48 0 L0 0 L48 48 Z" fill="#D3000D" opacity="0.1" />
            <path d="M48 0 L36 0 L48 12 Z" fill="#D3000D" />
          </>
        )}
        {position === 'bottom-left' && (
          <>
            <path d="M0 48 L48 48 L0 0 Z" fill="#09082F" opacity="0.1" />
            <path d="M0 48 L12 48 L0 36 Z" fill="#09082F" />
          </>
        )}
        {position === 'bottom-right' && (
          <>
            <path d="M48 48 L0 48 L48 0 Z" fill="#09082F" opacity="0.1" />
            <path d="M48 48 L36 48 L48 36 Z" fill="#09082F" />
          </>
        )}
      </svg>
    </div>
  );
};
