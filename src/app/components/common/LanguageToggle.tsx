import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'af' : 'en')}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-navy dark:text-white hover:text-primary dark:hover:text-yellow-300 transition-colors rounded-full border border-navy/20 dark:border-white/20 bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 shadow-sm dark:shadow-none"
      aria-label="Toggle language"
    >
      <Globe size={16} />
      <span className="uppercase">{language}</span>
    </button>
  );
}