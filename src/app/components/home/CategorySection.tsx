import React from 'react';
import { NewsCard } from './NewsCard';
import { ChevronRight } from 'lucide-react';
import { Link } from '../common/SafeLink';
import { Article } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { NovaStripe } from '../common/NovaBadge';

interface CategorySectionProps {
    title: string;
    link: string;
    articles: Article[];
    bgColor?: string;
}

export const CategorySection = React.memo(({ title, link, articles, bgColor = "bg-white" }: CategorySectionProps) => {
  const { t } = useLanguage();
  
  return (
    <section className="p-6 bg-white dark:bg-custom-base shadow-sm dark:shadow-[var(--shadow-dark-200)] overflow-hidden">
      <div>
        {/* Section Header - NovaNews branded with accent stripe */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-3">
              {/* Nova vertical accent */}
              <div className="w-1 h-7 bg-gradient-to-b from-[#D3000D] to-[#D70025]"></div>
              <h2 className="font-heading font-bold text-[#09082F] dark:text-white text-xl md:text-2xl uppercase tracking-wide">
                {title}
              </h2>
            </div>
            <Link 
              to={link} 
              className="text-[#D3000D] hover:text-[#D70025] dark:text-[#D70025] dark:hover:text-[#D3000D] font-medium text-sm hover:underline flex items-center gap-1 whitespace-nowrap transition-colors group"
            >
              {t('common.viewAll')} 
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          {/* Accent stripe */}
          <NovaStripe className="opacity-30" />
        </div>
        
        {/* Compact 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((article) => (
            <NewsCard key={article.id} article={article} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
});

CategorySection.displayName = 'CategorySection';