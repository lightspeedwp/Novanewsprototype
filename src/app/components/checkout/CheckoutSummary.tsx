import React from 'react';
import { ChevronDown } from 'lucide-react';

interface CartItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  type: string;
  image?: string;
}

interface CheckoutSummaryProps {
  items: CartItem[];
  total: number;
}

export const CheckoutSummary: React.FC<CheckoutSummaryProps> = ({ items, total }) => {
  return (
    <div className="lg:w-[400px] flex-shrink-0">
      <div className="sticky top-24 border border-gray-200 dark:border-border p-6 lg:p-8 shadow-sm dark:shadow-[var(--shadow-dark-100)] bg-white dark:bg-card">
        <h2 className="font-heading font-normal text-3xl text-brand-navy dark:text-foreground mb-6">Bestellingopsomming</h2>

        <div className="space-y-6 mb-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {items.map((item) => (
            <div key={item.productId} className="flex gap-4">
              <div className="w-16 h-16 bg-gray-100 dark:bg-muted flex-shrink-0 overflow-hidden relative">
                {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                ) : (
                    <div className="w-full h-full bg-gray-200 dark:bg-muted" />
                )}
                <div className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {item.quantity}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-medium text-foreground dark:text-foreground text-sm line-clamp-2 leading-tight">{item.title}</h4>
                  <span className="font-bold text-foreground dark:text-foreground text-sm ml-2">R {(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{item.type === 'subscription' ? 'Intekening' : 'Produk'}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 dark:border-border pt-4 mb-4">
            <button className="flex justify-between items-center w-full text-left text-sm text-foreground dark:text-foreground hover:text-primary dark:hover:text-primary">
              <span>Voeg koepon by</span>
              <ChevronDown size={16} />
            </button>
        </div>

        <div className="border-t border-gray-100 dark:border-border pt-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Subtotaal</span>
            <span className="font-bold text-foreground dark:text-foreground">R {total.toFixed(2)}</span>
          </div>
          {/* Shipping removed or shown as Free/Digital */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Aflewering</span>
            <span className="font-bold text-foreground dark:text-foreground">GRATIS (Digitaal)</span>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-border mt-6 pt-6 flex justify-between items-end">
          <span className="text-xl font-bold text-foreground dark:text-foreground">Totaal</span>
          <span className="text-2xl font-bold text-foreground dark:text-foreground">
              R {total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};
