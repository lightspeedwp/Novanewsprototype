import React from 'react';
import { Link } from './SafeLink';
import { ChevronRight } from 'lucide-react';
import { NovaStripe } from './NovaBadge';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllText?: string;
  variant?: 'default' | 'nova' | 'minimal';
  className?: string;
}

/**
 * SectionHeader - Enhanced section headers with NovaNews branding
 */
export const SectionHeader = ({ 
  title, 
  subtitle,
  viewAllHref,
  viewAllText = 'View All',
  variant = 'nova',
  className = '' 
}: SectionHeaderProps) => {
  
  return (
    <div className={`mb-6 ${className}`}>
      {/* Nova variant - with accent stripe */}
      {variant === 'nova' && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              {/* Vertical accent */}
              <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
              <div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#09082F] dark:text-white">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            
            {viewAllHref && (
              <Link 
                to={viewAllHref}
                className="flex items-center gap-1 text-sm font-medium text-[#D3000D] hover:text-[#D70025] dark:text-[#D70025] dark:hover:text-[#D3000D] transition-colors group"
              >
                <span>{viewAllText}</span>
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
          <NovaStripe className="opacity-30" />
        </div>
      )}

      {/* Default variant - clean and simple */}
      {variant === 'default' && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#09082F] dark:text-white mb-1">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {subtitle}
              </p>
            )}
          </div>
          
          {viewAllHref && (
            <Link 
              to={viewAllHref}
              className="flex items-center gap-1 text-sm font-medium text-[#D3000D] hover:text-[#D70025] dark:text-[#D70025] dark:hover:text-[#D3000D] transition-colors group"
            >
              <span>{viewAllText}</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      )}

      {/* Minimal variant - just text */}
      {variant === 'minimal' && (
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-[#09082F] dark:text-white">
            {title}
          </h2>
          
          {viewAllHref && (
            <Link 
              to={viewAllHref}
              className="text-sm font-medium text-[#D3000D] hover:underline dark:text-[#D70025]"
            >
              {viewAllText}
            </Link>
          )}
        </div>
      )}
    </div>
  );
};