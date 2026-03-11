import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../ui/button';
import { PageContainer } from '../common/PageContainer';
import { useLanguage } from '../../context/LanguageContext';

interface EmptyCartProps {
  h1Style: React.CSSProperties;
}

export const EmptyCart: React.FC<EmptyCartProps> = ({ h1Style }) => {
  const { t } = useLanguage();
  
  return (
    <div className="bg-white dark:bg-background min-h-screen pb-20">
      <PageContainer breadcrumbs={[{ label: t('cart.breadcrumb') }]}>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-gray-50 dark:bg-card rounded-full flex items-center justify-center mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-300 dark:text-gray-600" />
          </div>
          <h1
            className="text-3xl font-normal text-brand-navy dark:text-foreground mb-4 font-heading"
            style={h1Style}
          >{t('cart.emptyTitle')}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
            {t('cart.emptyDescription')}
          </p>
          <Link to="/e-uitgawes">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-8 text-lg">
              {t('cart.browseCta')}
            </Button>
          </Link>
        </div>
      </PageContainer>
    </div>
  );
};