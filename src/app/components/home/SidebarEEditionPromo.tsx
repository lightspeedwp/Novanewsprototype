import React from 'react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useLanguage } from '../../context/LanguageContext';

export const SidebarEEditionPromo = () => {
  const { t } = useLanguage();
  
  return (
    <div className="flex flex-col rounded-lg overflow-hidden shadow-sm dark:shadow-[var(--shadow-dark-200)] border border-gray-200 dark:border-border">
      {/* Newspaper Cover Image - Portrait */}
      <div className="w-full h-80 overflow-hidden bg-gray-100 dark:bg-card">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1722096314740-53439a68d9ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzcGFwZXIlMjBjb3ZlciUyMG1vY2t1cHxlbnwxfHx8fDE3Njg5MjgxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="E-uitgawe voorblad"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="bg-brand-navy dark:bg-brand-navy px-4 py-4">
        <h2 className="text-white mb-1">
          {t('home.sidebar.eEdition.title')}
        </h2>
        <p className="text-gray-300 text-xs mb-3">{t('home.sidebar.eEdition.subtitle')}</p>
        
        <Link to="/e-uitgawes" className="block w-full bg-brand-red text-white hover:bg-brand-red-hover py-2 rounded text-center font-bold transition-colors text-sm">
          {t('home.sidebar.eEdition.button')}
        </Link>
      </div>
    </div>
  );
};