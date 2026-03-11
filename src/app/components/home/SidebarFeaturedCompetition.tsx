import React from 'react';
import { Link } from 'react-router';
import { Trophy, Clock } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { getActiveCompetitions } from '../../data/competitions';
import { useLanguage } from '../../context/LanguageContext';

export const SidebarFeaturedCompetition = () => {
  const { t } = useLanguage();
  const competition = getActiveCompetitions()[0];
  if (!competition) return null;
  
  return (
    <>
      <Link 
        to={`/kompetisies/${competition.slug}`}
        className="group block rounded-lg overflow-hidden border border-gray-200 dark:border-border shadow-sm dark:shadow-[var(--shadow-dark-200)] hover:shadow-md transition-shadow"
      >
        <div className="relative h-36 overflow-hidden">
          <ImageWithFallback
            src={competition.imageUrl}
            alt={competition.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 bg-brand-red text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
            <Trophy size={10} />
            {t('home.sidebar.competitions.badge')}
          </span>
        </div>
        <div className="bg-white dark:bg-card px-4 py-3">
          <h4 className="is-style-card-compact text-brand-navy dark:text-foreground mb-1.5 group-hover:text-brand-red transition-colors">
            {competition.title}
          </h4>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1 mb-2.5">
            <Clock size={11} className="shrink-0" />
            {t('home.sidebar.competitions.closingPrefix')} {competition.closingDate}
          </p>
          <span className="block w-full text-center py-1.5 bg-brand-red text-white rounded text-xs font-bold group-hover:bg-brand-red-hover transition-colors">
            {t('home.sidebar.competitions.button')}
          </span>
        </div>
      </Link>
      <Link
        to="/kompetisies"
        className="block text-center text-brand-red text-sm font-bold hover:underline -mt-2"
      >
        {t('home.sidebar.competitions.viewAll')} →
      </Link>
    </>
  );
};