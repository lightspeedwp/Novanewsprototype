import React from 'react';
import { TrendingUp } from 'lucide-react';
import { Link } from '../common/SafeLink';
import { useLanguage } from '../../context/LanguageContext';

/**
 * BreakingNews - Nova News branded breaking news banner
 * Can be activated by passing breaking news data
 */
interface BreakingNewsProps {
  title?: string;
  href?: string;
  active?: boolean;
}

export const BreakingNews = ({ title, href, active = false }: BreakingNewsProps) => {
  const { t } = useLanguage();
  
  // Return null if not active or no content
  if (!active || !title) return null;

  const content = (
    <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
      {/* Breaking Badge */}
      <div className="flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm flex-shrink-0">
        <TrendingUp size={16} className="text-white" />
        <span className="font-heading font-bold text-sm uppercase tracking-wider text-white">
          {t('home.breaking') || 'Breaking'}
        </span>
      </div>
      
      {/* Breaking News Text */}
      <p className="font-medium text-white text-sm md:text-base truncate animate-fade-in">
        {title}
      </p>
    </div>
  );

  return (
    <div className="bg-gradient-to-r from-[#D3000D] to-[#D70025] border-b-2 border-[#09082F] shadow-md">
      <div className="alignwide">
        {href ? (
          <Link 
            to={href} 
            className="block py-3 hover:bg-black/10 transition-colors"
          >
            {content}
          </Link>
        ) : (
          <div className="py-3">
            {content}
          </div>
        )}
      </div>
    </div>
  );
};