import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';

import { CheckoutForm } from '../components/checkout/CheckoutForm';
import { CheckoutSummary } from '../components/checkout/CheckoutSummary';

export const CheckoutPage = () => {
  const { items, total } = useCart();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState<'eft' | 'payfast' | 'cod'>('eft');
  // Mock login state - toggle this to see different views
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const mockUser = {
    firstName: "John",
    lastName: "Doe",
    company: "Nova News",
    address: "123 Church Street",
    city: "Cape Town",
    province: "wc",
    zip: "8001",
    phone: "+27 82 123 4567"
  };

  const handlePlaceOrder = () => {
    // In a real app, validate form here
    toast.success(t('checkout.orderPlaced'));
    navigate('/bestelling-bevestiging', { state: { isGuest: !isLoggedIn } });
  };

  if (items.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] font-inter">
            <h1 className="text-2xl font-normal mb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>{t('checkout.emptyCartTitle')}</h1>
            <Button onClick={() => navigate('/e-uitgawes')} className="bg-primary hover:bg-primary/90">{t('checkout.backToShop')}</Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 font-inter text-foreground dark:text-foreground">
      
      {/* Left Column - Checkout Form */}
      <CheckoutForm 
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        mockUser={mockUser}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        handlePlaceOrder={handlePlaceOrder}
      />

      {/* Right Column - Order Summary */}
      <CheckoutSummary items={items} total={total} />
      
    </div>
  );
};