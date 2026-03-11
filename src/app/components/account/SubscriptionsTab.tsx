import React from 'react';
import { Button } from '../ui/button';
import { Link } from 'react-router';
import { MOCK_SUBSCRIPTION } from '../../data/user';

export const SubscriptionsTab = () => {
  return (
    <div className="space-y-6 fade-in">
      <h3 className="text-xl font-normal text-brand-navy dark:text-foreground border-b border-gray-100 dark:border-border pb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>My intekeninge</h3>
      
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)] overflow-hidden">
          <div className="bg-gray-50 dark:bg-background p-4 border-b border-gray-200 dark:border-border flex justify-between items-center">
            <span className="font-bold text-brand-navy-light dark:text-brand-navy-light">{MOCK_SUBSCRIPTION.plan}</span>
            <span className="bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold uppercase">{MOCK_SUBSCRIPTION.status}</span>
          </div>
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400">Begin datum</p>
                <p className="font-medium dark:text-foreground">19 Desember 2025</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Volgende betaling</p>
                <p className="font-medium dark:text-foreground">{MOCK_SUBSCRIPTION.nextPayment}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Bedrag</p>
                <p className="font-medium dark:text-foreground">{MOCK_SUBSCRIPTION.amount} / week</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400">Aksies</p>
                <div className="flex gap-2">
                    <button className="text-brand-red text-xs hover:underline font-medium">Verander plan</button>
                    <button className="text-gray-500 dark:text-gray-400 text-xs hover:underline">Kanselleer</button>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-background p-3 border-t border-gray-200 dark:border-border text-center">
            <Link to="/e-uitgawes" className="text-sm font-bold text-brand-red hover:underline">
              Lees nuutste uitgawe →
            </Link>
          </div>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-100 dark:border-border text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">Wil jy 'n ander intekening byvoeg?</p>
        <Button onClick={() => window.location.href = '/subscribe/e-edition'}>
          Bekyk opsies
        </Button>
      </div>
    </div>
  );
};
