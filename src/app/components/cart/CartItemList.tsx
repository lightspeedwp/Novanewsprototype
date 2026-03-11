import React from 'react';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface CartItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  type: string;
  image?: string;
}

interface CartItemListProps {
  items: CartItem[];
  updateQuantity: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
}

export const CartItemList: React.FC<CartItemListProps> = ({ items, updateQuantity, removeItem }) => {
  const { t } = useLanguage();
  
  return (
    <div className="flex-1">
      {/* Header Row (Hidden on mobile) */}
      <div className="hidden md:flex justify-between border-b border-gray-200 dark:border-border pb-4 mb-6">
        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wider">PRODUCT</span>
        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wider">TOTAL</span>
      </div>

      <div className="space-y-8 md:space-y-10">
        {items.map((item) => (
          <div key={item.productId} className="flex flex-col md:flex-row gap-6 border-b border-gray-100 dark:border-border pb-8 md:border-none md:pb-0">
            {/* Image */}
            <div className="w-full md:w-32 h-32 bg-gray-50 dark:bg-card rounded-lg overflow-hidden flex-shrink-0">
              {item.image ? (
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300 dark:text-gray-600">
                  <ShoppingCart size={24} />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col md:flex-row justify-between">
              <div className="flex-1 pr-4">
                <div className="flex justify-between md:block mb-4 md:mb-0">
                  <h3 className="text-lg font-normal text-brand-navy dark:text-foreground mb-1 font-heading">
                    {item.title}
                  </h3>
                  {/* Mobile Price */}
                  <div className="md:hidden font-medium text-brand-navy dark:text-foreground">
                    R {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
                
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-medium text-brand-navy dark:text-foreground">R {item.price.toFixed(2)}</span>
                </div>
                
                <div className="flex items-center gap-2 mb-6">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${item.type === 'subscription' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300' : 'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/50'}`}>
                    {item.type === 'subscription' ? t('cart.itemLabelSubscription') : t('cart.itemLabelSingle')}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    {item.type === 'subscription' ? 'Digital Subscription' : 'Single Edition'}
                  </span>
                </div>

                {/* Quantity & Remove Row */}
                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-gray-200 dark:border-input rounded px-2 h-10 w-32">
                    <button 
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                      className="p-1 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <input 
                      type="text" 
                      value={item.quantity}
                      readOnly
                      className="flex-1 w-full text-center border-none focus:ring-0 p-0 text-sm font-medium text-brand-navy dark:text-foreground bg-transparent"
                    />
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="p-1 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeItem(item.productId)}
                    className="text-sm text-gray-500 dark:text-gray-400 underline hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {t('cart.remove')}
                  </button>
                </div>
              </div>

              {/* Desktop Total */}
              <div className="hidden md:block text-right font-medium text-lg text-brand-navy dark:text-foreground">
                R {(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};