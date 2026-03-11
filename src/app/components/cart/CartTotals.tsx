import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useLanguage } from '../../context/LanguageContext';
import imgImageVisa from "figma:asset/db9cbf487da66aa5710e8224c4c9e167912aa34f.png";
import imgImageMastercard from "figma:asset/6abb5f49639c1cdb9b36421f5ddf7e534a863efd.png";

interface CartTotalsProps {
  total: number;
  couponCode: string;
  setCouponCode: (code: string) => void;
  handleApplyCoupon: (e: React.FormEvent) => void;
  handleCheckout: () => void;
}

export const CartTotals: React.FC<CartTotalsProps> = ({ 
  total, 
  couponCode, 
  setCouponCode, 
  handleApplyCoupon, 
  handleCheckout 
}) => {
  const { t } = useLanguage();
  
  return (
    <div className="w-full lg:w-[400px] flex-shrink-0">
      <h2 className="text-xs font-normal text-gray-500 dark:text-gray-400 tracking-wider uppercase mb-6 font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>{t('cart.totalsHeading')}</h2>
      
      <div className="bg-gray-50 dark:bg-card rounded-lg p-6 md:p-8">
        {/* Coupon */}
        <div className="border-b border-gray-200 dark:border-border pb-6 mb-6">
          <form onSubmit={handleApplyCoupon} className="relative">
            <Input 
              type="text" 
              placeholder={t('cart.couponPlaceholder')}
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="bg-transparent border-none px-0 text-lg placeholder:text-brand-navy dark:placeholder:text-foreground focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none dark:text-foreground"
            />
            <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary">
              <ChevronDown size={20} />
            </button>
          </form>
        </div>

        {/* Subtotals */}
        <div className="space-y-4 mb-6 border-b border-gray-200 dark:border-border pb-6">
          <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
            <span>{t('cart.subtotal')}</span>
            <span className="font-medium text-brand-navy dark:text-foreground">R {total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
            <span>{t('cart.delivery')}</span>
            <span className="font-medium text-brand-navy dark:text-foreground">{t('cart.deliveryFree')}</span>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-start mb-8">
          <span className="text-xl font-bold text-brand-navy dark:text-foreground">{t('cart.estimatedTotal')}</span>
          <span className="text-2xl font-bold text-brand-navy dark:text-foreground">R {total.toFixed(2)}</span>
        </div>

        {/* Checkout Button */}
        <Button 
          onClick={handleCheckout}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-7 text-lg rounded-none"
        >
          {t('cart.checkoutButton')}
        </Button>

        {/* Payment Methods */}
        <div className="mt-8 flex flex-col items-center border-t border-gray-200 dark:border-border pt-6">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-4">{t('cart.securePayment')}</p>
          <div className="flex items-center justify-center gap-4">
            <img src={imgImageVisa} alt="Visa" className="h-6 object-contain opacity-60" loading="lazy" decoding="async" />
            <img src={imgImageMastercard} alt="Mastercard" className="h-6 object-contain opacity-60" loading="lazy" decoding="async" />
            <span className="font-bold italic text-gray-500 dark:text-gray-400 text-sm">PayFast</span>
            <span className="font-bold text-blue-500 text-sm">SnapScan</span>
          </div>
        </div>
      </div>
    </div>
  );
};