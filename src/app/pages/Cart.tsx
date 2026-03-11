import React, { useState } from 'react';
import { PageContainer } from '../components/common/PageContainer';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';

import { EmptyCart } from '../components/cart/EmptyCart';
import { CartItemList } from '../components/cart/CartItemList';
import { CartTotals } from '../components/cart/CartTotals';
import { CartFAQ } from '../components/cart/CartFAQ';

export const CartPage = () => {
  const { items, removeItem, updateQuantity, total } = useCart();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [couponCode, setCouponCode] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    toast.success(t('cart.couponApplied'));
    setCouponCode('');
  };

  const handleCheckout = () => {
    navigate('/betaal');
  };

  const faqs = [
    {
      question: t('cart.faq.q1'),
      answer: t('cart.faq.a1')
    },
    {
      question: t('cart.faq.q2'),
      answer: t('cart.faq.a2')
    },
    {
      question: t('cart.faq.q3'),
      answer: t('cart.faq.a3')
    }
  ];

  const h1Style = {
    fontVariationSettings: "var(--fvs-h1)",
    lineHeight: 'var(--lh-h1)',
    letterSpacing: 'var(--ls-h1)',
  };

  const h2Style = {
    fontVariationSettings: "var(--fvs-h2)",
    lineHeight: 'var(--lh-h2)',
    letterSpacing: 'var(--ls-h2)',
  };

  if (items.length === 0) {
    return <EmptyCart h1Style={h1Style} />;
  }

  return (
    <div className="bg-white dark:bg-background min-h-screen pb-20">
      <PageContainer breadcrumbs={[{ label: t('cart.breadcrumb') }]}>
        <h1
          className="text-4xl md:text-5xl font-normal text-brand-navy dark:text-foreground my-8 md:my-12 font-heading"
          style={h1Style}
        >{t('cart.title')}</h1>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <CartItemList 
            items={items} 
            updateQuantity={updateQuantity} 
            removeItem={removeItem} 
          />

          <CartTotals 
            total={total}
            couponCode={couponCode}
            setCouponCode={setCouponCode}
            handleApplyCoupon={handleApplyCoupon}
            handleCheckout={handleCheckout}
          />
        </div>

        <CartFAQ faqs={faqs} h2Style={h2Style} />
      </PageContainer>
    </div>
  );
};