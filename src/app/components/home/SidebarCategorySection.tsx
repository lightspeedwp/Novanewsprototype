import { NewsCard } from './NewsCard';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { Article } from '../../types';

interface SidebarCategorySectionProps {
    title: string;
    link: string;
    articles: Article[];
    adSize?: 'half-page' | 'medium-rect';
}

export const SidebarCategorySection = ({ title, link, articles, adSize = 'half-page' }: SidebarCategorySectionProps) => {
  return (
    <section className="p-6 bg-white dark:bg-custom-base rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)]">
      <div className="alignwide">
        {/* Section Header - Newspaper style */}
        <div className="flex justify-between items-center mb-4 pb-2 border-b-2 border-brand-navy dark:border-brand-navy-light">
          {/* V2: uppercase section label → Inter SemiBold, H6 token scale */}
          <h2 className="font-inter font-semibold text-brand-navy dark:text-custom-contrast uppercase is-style-section-title">{title}</h2>
          <Link to={link} className="text-brand-red font-bold text-sm hover:underline flex items-center gap-1 whitespace-nowrap">
            Sien alles <ChevronRight size={16} />
          </Link>
        </div>
        
        {/* Compact 2-column grid for variety */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.slice(0, 4).map((article) => (
            <NewsCard key={article.id} article={article} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
};