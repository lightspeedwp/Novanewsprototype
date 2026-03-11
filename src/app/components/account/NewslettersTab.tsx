import React from 'react';
import { Mail, Settings } from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { MOCK_USER } from '../../data/user';

export const NewslettersTab = () => {
  return (
    <div className="space-y-6 fade-in">
      <h3 className="text-xl font-normal text-brand-navy dark:text-foreground border-b border-gray-100 dark:border-border pb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>Nuusbriewe</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        Bestuur jou nuusbrief-voorkeure. Jy kan te eniger tyd in- of uitteken.
      </p>

      {/* Current subscription status */}
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-lg p-4 flex items-center gap-3">
        <div className="bg-green-100 dark:bg-green-900/40 rounded-full p-1.5">
          <Mail size={16} className="text-green-700 dark:text-green-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-green-800 dark:text-green-300">
            Jy is tans ingeteken op <strong><em>Nova News</em> Nuusbrief</strong>
          </p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">
            Ingeteken sedert 19 Desember 2025
          </p>
        </div>
      </div>

      {/* Newsletter info card */}
      <div className="border border-gray-200 dark:border-border rounded-lg overflow-hidden">
        <div className="bg-gray-50 dark:bg-background p-4 border-b border-gray-200 dark:border-border flex justify-between items-center">
          <span className="font-bold text-brand-navy-light dark:text-brand-navy-light"><em>Nova News</em> Nuusbrief</span>
          <span className="bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold uppercase">Aktief</span>
        </div>
        <div className="p-4 space-y-3">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Ontvang die jongste nuus, eksklusiewe stories en belangrike opdaterings direk in jou inkassie.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 dark:text-gray-400">E-posadres</p>
              <p className="font-medium dark:text-foreground">{MOCK_USER.email}</p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Frekwensie</p>
              <p className="font-medium dark:text-foreground">Weeklikse oorsig</p>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-background p-3 border-t border-gray-200 dark:border-border flex justify-between items-center">
          <button
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:underline transition-colors"
            onClick={() => toast.info('Uitskryf-versoek sal via e-pos bevestig word.')}
          >
            Skryf uit
          </button>
          <Link to="/bestuur-my-nuusbriewe" className="text-sm font-bold text-brand-red hover:underline">
            Bestuur voorkeure →
          </Link>
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-6 pt-6 border-t border-gray-100 dark:border-border">
        <h4 className="text-sm font-normal text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>Vinnige skakels</h4>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link
            to="/bestuur-my-nuusbriewe"
            className="text-sm text-brand-navy-light dark:text-brand-navy-light hover:text-brand-red flex items-center gap-2 p-3 rounded-lg border border-gray-100 dark:border-border hover:border-brand-red/20 transition-colors"
          >
            <Settings size={16} className="shrink-0" />
            Bestuur my nuusbriewe
          </Link>
          <Link
            to="/nuusbrief-inteken"
            className="text-sm text-brand-navy-light dark:text-brand-navy-light hover:text-brand-red flex items-center gap-2 p-3 rounded-lg border border-gray-100 dark:border-border hover:border-brand-red/20 transition-colors"
          >
            <Mail size={16} className="shrink-0" />
            Nuusbrief-inskrywing
          </Link>
        </div>
      </div>
    </div>
  );
};
