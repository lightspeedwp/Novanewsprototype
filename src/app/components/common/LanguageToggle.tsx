import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'af' : 'en')}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white hover:text-yellow-300 transition-colors rounded-full border border-white/20 bg-white/10 hover:bg-white/20"
      aria-label="Toggle language"
    >
      <Globe size={16} />
      <span className="uppercase">{language}</span>
    </button>
  );
}
