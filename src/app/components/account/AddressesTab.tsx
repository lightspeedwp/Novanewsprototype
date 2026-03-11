import React from 'react';
import { MOCK_USER } from '../../data/user';

export const AddressesTab = () => {
  return (
    <div className="space-y-6 fade-in">
      <h3 className="text-xl font-normal text-brand-navy dark:text-foreground border-b border-gray-100 dark:border-border pb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>Adresse</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">Die volgende adresse sal by verstek gebruik word op die afrekenbladsy.</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-gray-200 dark:border-border rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <h4 className="font-normal text-lg dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>Faktuuradres</h4>
            <button className="text-brand-red text-sm hover:underline">Wysig</button>
          </div>
          <address className="not-italic text-sm text-gray-600 dark:text-gray-400 space-y-1">
            {MOCK_USER.name} Van Der Merwe<br/>
            123 Hoofstraat<br/>
            Paarl<br/>
            7646<br/>
            Wes-Kaap
          </address>
        </div>
        
        <div className="border border-gray-200 dark:border-border rounded-lg p-6 bg-gray-50 dark:bg-background opacity-75">
          <div className="flex justify-between items-start mb-4">
            <h4 className="font-normal text-lg dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>Versendingsadres</h4>
            <button className="text-brand-red text-sm hover:underline">Wysig</button>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">Jy het nog nie hierdie adres tipe opgestel nie.</p>
        </div>
      </div>
    </div>
  );
};
