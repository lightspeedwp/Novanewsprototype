import React from 'react';
import { Link } from 'react-router';
import { Truck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const SidebarDeliveryCTA = () => {
  const { t } = useLanguage();
  
  return (
    <Link
      to="/inteken/aflewering"
      className="group block rounded-lg overflow-hidden border border-gray-200 dark:border-border shadow-sm dark:shadow-[var(--shadow-dark-200)] hover:shadow-md transition-shadow"
    >
      <div className="bg-gradient-to-br from-brand-red to-brand-red-hover px-5 py-5 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-shrink-0 w-10 h-10 bg-white/15 rounded-full flex items-center justify-center">
            <Truck size={20} className="text-white" />
          </div>
          <h4 className="text-lg">
            {t('home.sidebar.delivery.title')}
          </h4>
        </div>
        <p className="text-white/80 text-xs leading-relaxed mb-3">
          {t('home.sidebar.delivery.description')}
        </p>
        <span className="inline-flex items-center gap-2 bg-white text-brand-red font-bold text-sm px-4 py-2 rounded group-hover:bg-gray-100 transition-colors w-full justify-center">
          {t('home.sidebar.delivery.button')}
          <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
};