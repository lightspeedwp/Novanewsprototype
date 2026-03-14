import React, { useMemo } from 'react';
import { TOP_STORIES } from '../../data/articles';
import { NewsCard } from './NewsCard';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Link } from '../common/SafeLink';
import { LeaderboardAd } from '../ads';
import { useLanguage } from '../../context/LanguageContext';
import { NovaStripe } from '../common/NovaBadge';

export const FeatureGrid = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  // Memoize featured articles
  const featuredStory = useMemo(() => TOP_STORIES[0], []);
  const secondaryStories = useMemo(() => TOP_STORIES.slice(1, 7), []);

  return (
    <section className="p-6 bg-white dark:bg-custom-base shadow-sm dark:shadow-[var(--shadow-dark-200)] overflow-hidden">
      {/* Section Header - NovaNews branded */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-3">
            {/* Nova vertical accent */}
            <div className="w-1 h-7 bg-gradient-to-b from-[#D3000D] to-[#D70025]"></div>
            <h2 className="font-heading font-bold text-[#09082F] dark:text-white text-xl md:text-2xl uppercase tracking-wide">
              {t('home.featureGrid.title')}
            </h2>
          </div>
          <Link 
            to="/nuus" 
            className="text-[#D3000D] hover:text-[#D70025] dark:text-[#D70025] dark:hover:text-[#D3000D] font-medium text-sm hover:underline flex items-center gap-1 whitespace-nowrap transition-colors group"
          >
            {t('home.featureGrid.viewAll')} 
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        {/* Accent stripe */}
        <NovaStripe className="opacity-30" />
      </div>
      
      {/* Grid Layout: 1 large featured + 6 compact stories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Featured Story - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <NewsCard article={featuredStory} variant="featured" />
        </div>
        
        {/* Right Column - 3 compact stories stacked */}
        <div className="space-y-6 border-l-0 lg:border-l lg:border-gray-200 dark:lg:border-custom-base-3 lg:pl-6">
          {secondaryStories.slice(0, 3).map((article) => (
            <NewsCard key={article.id} article={article} variant="list" />
          ))}
        </div>
      </div>

      {/* Bottom Row - 3 compact cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200 dark:border-custom-base-3">
        {secondaryStories.slice(3, 6).map((article) => (
          <NewsCard key={article.id} article={article} variant="compact" />
        ))}
      </div>
    </section>
  );
};