import React from 'react';
import { Link } from '../common/SafeLink';
import { Download, FileText } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../ui/button';

/**
 * SidebarEEditionPromo - Promotes free e-edition downloads
 * 
 * Strategy: Emphasize "Free Digital Archive"
 * - No subscription required
 * - Direct download access
 * - Latest edition showcase
 */
export const SidebarEEditionPromo = () => {
  const { t } = useLanguage();
  
  return (
    <div className="flex flex-col overflow-hidden shadow-sm dark:shadow-[var(--shadow-dark-200)] border border-gray-200 dark:border-border rounded-xl">
      {/* Free Badge Overlay */}
      <div className="relative">
        <div className="absolute top-3 right-3 z-10 bg-brand-red text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
          <FileText size={12} />
          {t('home.sidebar.eEdition.freeBadge')}
        </div>
        
        {/* Newspaper Cover Image - Portrait */}
        <div className="w-full h-80 overflow-hidden bg-gray-100 dark:bg-card">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1722096314740-53439a68d9ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzcGFwZXIlMjBjb3ZlciUyMG1vY2t1cHxlbnwxfHx8fDE3Njg5MjgxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="E-uitgawe voorblad"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-brand-navy to-brand-navy-light px-4 py-5">
        <h2 className="text-white mb-1 font-heading font-normal">
          {t('home.sidebar.eEdition.title')}
        </h2>
        <p className="text-gray-200 text-xs mb-4">{t('home.sidebar.eEdition.subtitle')}</p>
        
        <div className="space-y-2">
          <Button asChild className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-bold">
            <Link to="/e-uitgawes">
              <Download size={16} />
              {t('home.sidebar.eEdition.downloadButton')}
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="w-full border-white/30 text-white hover:bg-white/10">
            <Link to="/e-uitgawes">
              {t('home.sidebar.eEdition.viewArchiveButton')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};