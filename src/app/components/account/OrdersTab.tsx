import React from 'react';
import { Button } from '../ui/button';
import { MOCK_ORDERS } from '../../data/user';

export const OrdersTab = () => {
  return (
    <div className="space-y-6 fade-in">
      <h3 className="text-xl font-normal text-brand-navy dark:text-foreground border-b border-gray-100 dark:border-border pb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>Bestellings</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-border text-gray-500 dark:text-gray-400">
              <th className="py-3 px-2">Bestelling</th>
              <th className="py-3 px-2">Datum</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2">Totaal</th>
              <th className="py-3 px-2 text-right">Aksies</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_ORDERS.map((order) => (
              <tr key={order.id} className="border-b border-gray-100 dark:border-border last:border-0 hover:bg-gray-50 dark:hover:bg-muted">
                <td className="py-3 px-2 font-medium text-brand-red">{order.id}</td>
                <td className="py-3 px-2 dark:text-gray-300">{order.date}</td>
                <td className="py-3 px-2"><span className="bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2 py-1 rounded-full text-xs font-bold">{order.status}</span></td>
                <td className="py-3 px-2 dark:text-gray-300">{order.total}</td>
                <td className="py-3 px-2 text-right">
                  <Button variant="outline" size="sm" className="h-8 text-xs">Bekyk</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
